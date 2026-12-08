(() => {
  "use strict";

  const book = window.timeGateCasebook;
  const storageKey = "time-gate.casebook.1";
  const saved = load();
  const completed = new Set(saved.completed);
  const readings = new Map(Object.entries(saved.read || {}).filter(([id, value]) =>
    book.events.get(id)?.clues && Array.isArray(value)).map(([id, value]) => [
    id, new Set(value.filter(index => Number.isInteger(index) && index >= 0 && index < book.events.get(id).clues.length))
  ]));
  let lastVisited = saved.last;

  function escape(value) {
    const chars = {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"};
    return String(value ?? "").replace(/[&<>"']/g, char => chars[char]);
  }

  function load() {
    try {
      const record = JSON.parse(localStorage.getItem(storageKey));
      return {
        completed: Array.isArray(record?.completed) ? record.completed.filter(id => book.events.has(id)) : [],
        read: record?.read,
        last: book.events.has(record?.last) ? record.last : ""
      };
    } catch {
      return {completed: [], last: ""};
    }
  }

  function persist() {
    const record = {completed: [...completed], read: Object.fromEntries([...readings].map(([id, read]) => [id, [...read]])), last: lastVisited};
    try { localStorage.setItem(storageKey, JSON.stringify(record)); }
    catch { /* A private browser can still hold progress until the page closes. */ }
  }

  function visit(id) {
    if (lastVisited === id) return;
    lastVisited = id;
    persist();
  }

  function finish(id) {
    if (completed.has(id)) return;
    completed.add(id);
    persist();
  }

  function sourceLink(id) {
    const [label, url] = book.sources[id];
    return '<a href="' + escape(url) + '" target="_blank" rel="noopener noreferrer">' + escape(label) + '</a>';
  }

  function fragment(id, title, acquired) {
    return '<li id="' + id + '" class="case-fragment' + (acquired ? " collected" : "") +
      '"><span class="fragment-icon" aria-hidden="true"></span><span>' + title +
      '</span><span class="sr-only">，' + (acquired ? "已取得" : "待取得") + "</span></li>";
  }

  function render(hub, item, date, nextRoutes) {
    const read = readings.get(item.id) || new Set();
    const passed = completed.has(item.id);
    const observed = () => read.size === item.clues.length;
    let selection = [];
    const choiceLabels = item.order ? item.clues.map(clue => clue[0]) : item.choices;
    const offset = item.order ? 1 : [...item.id].reduce((sum, char) => sum + char.codePointAt(0), 0) % choiceLabels.length;
    const displayOrder = choiceLabels.map((_, index) => (index + offset) % choiceLabels.length);

    hub.innerHTML = '<article class="case-mission">' +
      '<header class="case-arrival"><p class="case-coordinate"><span class="watch-icon" aria-hidden="true"></span><span>' +
      escape(date) + ' · ' + escape(item.place) + '</span></p><p class="tunnel-date">' + escape(book.label(item)) + '</p>' +
      '<h1 tabindex="-1">' + escape(item.title) + '</h1><p class="visit-question">' + escape(item.hook) + '</p>' +
      '<p class="case-scene">' + escape(item.scene) + '</p><p class="case-note">情境重建 · 史料以中文摘要呈現</p></header>' +
      '<div class="case-checkpoint" aria-label="任務進度"><p class="case-progress" role="status"></p><ol class="case-fragments">' +
      fragment("case-evidence-fragment", "史料碎片", observed()) + fragment("case-inference-fragment", "推理碎片", passed) +
      '</ol></div>' +
      '<section class="case-lab" aria-labelledby="case-clue-heading"><h2 id="case-clue-heading">打開史料線索</h2>' +
      '<div class="case-clues">' + item.clues.map(([title, description, source], index) =>
        '<details class="case-clue" data-clue="' + index + '"><summary><span>' + escape(title) +
        '</span><span class="case-read">' + (read.has(index) ? "已讀" : "查看") + '</span></summary><p>' +
        escape(description) + '</p><p class="case-reference">' + sourceLink(source) + '</p></details>'
      ).join("") + '</div><p class="case-note">資料查核日期 ' + book.checked + '。</p></section>' +
      '<section class="case-puzzle case-lab" aria-labelledby="case-prompt"' + (passed ? " hidden" : "") + '>' +
      '<h2 id="case-prompt">' + escape(item.prompt) + '</h2>' +
      '<p class="case-unlock"' + (observed() ? " hidden" : "") + '>閱讀全部史料後，手錶會開啟這道鎖。</p>' +
      '<div class="case-puzzle-body"' + (observed() ? "" : " hidden") + '>' +
      (item.order ? '<p class="case-note">依先後點選三張紀錄。再次點選可移除。</p>' : "") +
      '<div class="case-choices" role="group" aria-labelledby="case-prompt">' + displayOrder.map(index =>
        '<button class="case-choice" type="button" data-case-choice="' + index + '" aria-pressed="false">' +
        '<span class="choice-number" aria-hidden="true"></span><span>' + escape(choiceLabels[index]) + '</span></button>'
      ).join("") + '</div><p class="case-answer-feedback" role="status" aria-live="polite"></p>' +
      '<div class="actions"><button type="button" class="button primary" data-case-check>確認' +
      (item.order ? "順序" : "證據") + '</button>' +
      (item.order ? '<button type="button" class="button secondary" data-case-clear>清空順序</button>' : "") +
      '</div></div></section>' +
      '<section class="case-result case-lab" aria-labelledby="case-result-heading" tabindex="-1"' + (passed ? "" : " hidden") +
      '><h2 id="case-result-heading">返航座標已解鎖</h2><p>' + escape(item.answer) + '</p>' +
      nextRoutes + '</section></article>';

    const article = hub.firstElementChild;
    const progress = article.querySelector(".case-progress");
    const puzzle = article.querySelector(".case-puzzle");
    const body = article.querySelector(".case-puzzle-body");
    const unlock = article.querySelector(".case-unlock");
    const feedback = article.querySelector(".case-answer-feedback");
    const results = article.querySelector(".case-result");
    const choices = [...article.querySelectorAll("[data-case-choice]")];

    function syncProgress() {
      const complete = completed.has(item.id);
      const count = Number(observed()) + Number(complete);
      progress.textContent = count + "／2 枚時光碎片 · " + (complete ? "返航門開啟" : "已讀史料 " + read.size + "／" + item.clues.length);
      article.querySelector(".case-fragments").innerHTML =
        fragment("case-evidence-fragment", "史料碎片", observed()) + fragment("case-inference-fragment", "推理碎片", complete);
      unlock.hidden = observed();
      body.hidden = !observed();
    }

    function syncChoices() {
      for (const button of choices) {
        const index = selection.indexOf(Number(button.dataset.caseChoice));
        const selected = index >= 0;
        button.setAttribute("aria-pressed", String(selected));
        button.querySelector(".choice-number").textContent = item.order && selected ? String(index + 1) : "";
      }
      feedback.textContent = item.order && selection.length ? "目前順序：" + selection.map(index => choiceLabels[index]).join(" → ") : "";
    }

    article.addEventListener("toggle", event => {
      const clue = event.target;
      if (!clue.matches(".case-clue") || !clue.open) return;
      const index = Number(clue.dataset.clue);
      if (read.has(index)) return;
      read.add(index);
      readings.set(item.id, read);
      clue.querySelector(".case-read").textContent = "已讀";
      persist();
      syncProgress();
    }, true);

    article.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button || !observed() || completed.has(item.id)) return;
      if (button.hasAttribute("data-case-choice")) {
        const value = Number(button.dataset.caseChoice);
        if (item.order) selection = selection.includes(value) ? selection.filter(index => index !== value) : [...selection, value];
        else selection = [value];
        syncChoices();
      }
      if (button.hasAttribute("data-case-clear")) {
        selection = [];
        syncChoices();
        choices[0].focus({preventScroll: true});
      }
      if (!button.hasAttribute("data-case-check")) return;
      if (selection.length !== (item.order ? choiceLabels.length : 1)) {
        feedback.textContent = item.order ? "請先排入全部三張紀錄。" : "請先選出一個有史料支持的說法。";
        return;
      }
      if (!selection.every((value, index) => value === index)) {
        feedback.textContent = item.order ? "手錶比對到時間差。回看史料中的年份與「之前、之後」，再調整順序。"
          : "這個推論還需要不同的證據。回看「" + item.clues[1][0] + "」和「" + item.clues[2][0] + "」再試一次。";
        return;
      }
      finish(item.id);
      syncProgress();
      puzzle.hidden = true;
      results.hidden = false;
      results.focus();
    });

    syncProgress();
  }

  window.timeGateCasePlay = {
    escape, render, visit, finish,
    done: id => completed.has(id),
    started: id => readings.has(id),
    get recent() { return lastVisited; },
    get total() { return completed.size; }
  };
})();
