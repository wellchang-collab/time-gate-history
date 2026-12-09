(() => {
  "use strict";

  const book = window.timeGateCasebook;
  const progress = window.timeGateCasePlay;
  const escapeRoom = window.timeGateEscape;
  const course = window.renaissanceCourse;
  const events = [...book.events.values()].sort((first, second) => first.year - second.year);
  const eventById = book.events;
  const regions = new Map(window.historyRoutes.regions.map(({id, name}) => [id, name]));
  const termById = new Map(book.terms.map(term => [term.id, term]));
  const journeys = new Map(course.journeys.map(journey => [journey.event, journey]));
  const stationIds = new Set(course.chapters.flatMap(chapter => chapter.steps.map(step => step.id)));
  const centuryOf = year => Math.sign(year) * Math.ceil(Math.abs(year) / 100);
  const centuries = [...new Set(events.map(item => centuryOf(item.year)))];
  const watchPicks = ["beinan", "tayouan", "david", "sarajevo"];
  const jumpLabels = {before: "回看前因", after: "追蹤後續", place: "同地對照", contrast: "跨區比較", west: "同時間・西方世界（西亞／歐美）"};
  const cell = id => document.getElementById(id);
  const homeTitle = document.title;
  const gameName = cell("game-title").textContent;
  const intro = cell("game-intro");
  const hub = cell("history-hub");
  const unit = cell("renaissance-view");
  const unitNav = cell("unit-navigation");
  const returnControl = unitNav.querySelector("button");
  const followup = cell("journey-followup");
  const unitContinue = cell("unit-continue");
  const escape = progress.escape;
  let screen;

  function centuryLabel(century) {
    return (century < 0 ? "西元前 " : "") + Math.abs(century) + " 世紀";
  }

  function eventDate(item) {
    return item.date || (item.year < 0 ? "西元前 " : "") + Math.abs(item.year) + " 年";
  }

  function eventScreen(item, station = item.station) {
    return {
      view: item.station ? "unit" : "event", event: item.id, station,
      century: centuryOf(item.year), region: regions.has(item.region) ? item.region : "", term: item.term
    };
  }

  function fromURL(query = new URLSearchParams(location.search)) {
    const time = Number(query.get("century"));
    const century = centuries.includes(time) ? time : null;
    const oldTrack = query.get("track");
    const siteRegion = book.locations[query.get("site")]?.[1];
    const area = query.get("region") || siteRegion || (oldTrack === "world" ? "europe-americas" : oldTrack);
    const region = regions.has(area) ? area : "";
    const term = termById.has(query.get("term")) ? query.get("term") : undefined;
    const station = query.get("station");
    const item = eventById.get(query.get("event"));

    if (item && journeys.has(item.id)) return eventScreen(item);
    if (query.get("unit") === "renaissance" || query.get("route") === "renaissance" ||
        query.get("film") === "cinematic" || stationIds.has(station)) {
      const entry = stationIds.has(station) ? station : item?.station || "overview";
      const match = item?.station ? item : events.find(event => event.station === entry) || eventById.get("david");
      return eventScreen(match, entry);
    }
    if (item) return eventScreen(item);
    const view = query.get("view");
    if (view === "journal") return {view, term};
    if (view === "atlas" || view === "tracks" || term) return {view: "atlas", term};
    if (century || region || view === "watch") return {view: "watch", century, region};
    return {view: "intro"};
  }

  function writeLocation(next, replace = false) {
    const url = new URL(location.href);
    const routeParameters = ["view", "century", "region", "site", "event", "unit", "station", "track", "term", "route", "film"];
    for (const name of routeParameters) url.searchParams.delete(name);
    if (next.event) url.searchParams.set("event", next.event);
    if (next.view === "unit") {
      url.searchParams.set("unit", journeys.has(next.event) ? "europe" : "renaissance");
      if (next.station !== "overview") url.searchParams.set("station", next.station);
    }
    if (["watch", "atlas", "journal"].includes(next.view)) url.searchParams.set("view", next.view);
    if (next.view === "atlas" && next.term) url.searchParams.set("term", next.term);
    if (next.view === "watch") {
      if (next.century) url.searchParams.set("century", next.century);
      if (next.region) url.searchParams.set("region", next.region);
    }
    try {
      if (replace) history.replaceState(null, "", url);
      else history.pushState(null, "", url);
    } catch {
      // Some local file viewers restrict URL changes.
    }
  }

  function action(label, name, value = "", classes = "button secondary") {
    return '<button type="button" class="' + classes + '" data-hub-action="' + name +
      '" data-hub-value="' + escape(value) + '">' + escape(label) + '</button>';
  }

  function tabs() {
    const pages = [["watch", "設定座標"], ["atlas", "按教材找關卡"], ["journal", "時空手記"]];
    return '<nav class="hub-tabs" aria-label="時空手錶功能">' + pages.map(([view, label]) =>
      '<button type="button" data-hub-action="' + view + '"' + (view === screen.view ? ' aria-current="page"' : "") +
      '>' + label + '</button>').join("") + '</nav>';
  }

  function tunnelCard(item) {
    const room = course.escapeRooms[item.id];
    const mark = progress.done(item.id) ? "已完成・回訪"
      : progress.started(item.id) ? "繼續調查"
      : room ? "密室逃脫・" + room.fragments.length + " 枚碎片" : "史料任務・2 枚碎片";
    const badge = item.supplementary ? '<span class="tunnel-badge">補充事件</span>' : "";
    return '<button type="button" class="tunnel-card" aria-labelledby="tunnel-' + item.id +
      '" aria-describedby="tunnel-action-' + item.id + '" data-hub-action="event" data-hub-value="' + item.id + '">' +
      '<span class="tunnel-ring" aria-hidden="true"></span><span class="tunnel-copy">' +
      '<span class="tunnel-date">' + escape(eventDate(item)) + ' · ' + escape(item.place) + badge + '</span>' +
      '<span class="tunnel-title" id="tunnel-' + item.id + '">' + escape(item.title) + '</span>' +
      '<span class="tunnel-hook">' + escape(item.hook) + '</span>' +
      '<span class="tunnel-enter" id="tunnel-action-' + item.id + '">' + escape(mark) +
      ' <span aria-hidden="true">→</span></span></span></button>';
  }

  function renderTunnels() {
    const {century, region = ""} = screen;
    const status = cell("tunnel-status");
    const options = cell("tunnel-options");
    hub.dataset.region = region;
    if (!century && !region) {
      status.textContent = "選擇世紀和地區，或從下列座標開始。";
      options.innerHTML = watchPicks.map(id => tunnelCard(eventById.get(id))).join("");
      return;
    }

    const local = events.filter(item => !region || item.region === region);
    const matches = local.filter(item => !century || centuryOf(item.year) === century);
    const labels = [century ? centuryLabel(century) : "", regions.get(region)].filter(Boolean);
    options.innerHTML = matches.map(tunnelCard).join("");
    status.textContent = labels.join("・") + "｜" + (matches.length ? "找到 " + matches.length + " 條隧道"
      : "尚無這組座標。這個地區可前往 " + [...new Set(local.map(item => centuryOf(item.year)))].map(centuryLabel).join("、") + "。");
  }

  function watchPage() {
    hub.innerHTML = tabs();
    hub.append(cell("watch-template").content.cloneNode(true));
    const century = cell("watch-century");
    const region = cell("watch-region");
    for (const value of centuries) century.add(new Option(centuryLabel(value), value));
    for (const [id, name] of regions) region.add(new Option(name, id));
    century.value = screen.century || "";
    region.value = screen.region || "";
    renderTunnels();
  }

  function atlasPage() {
    const term = termById.get(screen.term) || book.terms[0];
    const items = events.filter(item => item.term === term.id);
    hub.dataset.region = term.id.startsWith("7") ? "taiwan" : term.id.startsWith("8") ? "east-asia" : "europe-americas";
    hub.innerHTML = tabs() + '<h1 tabindex="-1">教材關卡</h1><p class="tunnel-status">國中歷史｜113–115 學年度</p>' +
      '<div class="term-switch" aria-label="選擇學期">' + book.terms.map(entry =>
        '<button type="button" data-hub-action="term" data-hub-value="' + entry.id + '"' +
        (entry === term ? ' aria-current="true"' : "") + '>' + entry.label + '</button>').join("") + '</div>' +
      '<section class="atlas-term"><div class="atlas-heading"><p class="tunnel-date">' + term.edition +
      '</p><h2>' + term.theme + '</h2>' + (term.note ? '<p class="tunnel-status">' + escape(term.note) + '</p>' : "") +
      '<a href="' + escape(term.reference) + '" target="_blank" rel="noopener noreferrer">章目參考 ↗</a></div>' +
      term.lessons.map((lesson, index) =>
        '<section class="atlas-lesson"><h3>第 ' + (index + 1) + ' 課｜' + escape(lesson) + '</h3><div class="tunnel-grid">' +
        items.filter(item => item.lesson === index + 1).map(tunnelCard).join("") + '</div></section>').join("") + '</section>';
  }

  function journalPage() {
    const visited = events.filter(item => progress.done(item.id) || progress.started(item.id));
    hub.dataset.region = "";
    hub.innerHTML = tabs() + '<h1 tabindex="-1">時空手記</h1><p class="tunnel-status">' + progress.total +
      '／' + events.length + ' 個事件完成 · 進度保存在這個瀏覽器</p>' +
      (progress.recent ? '<div class="actions">' + action("回到上次的事件", "event", progress.recent) + '</div>' : "") +
      (visited.length ? '<div class="tunnel-grid">' + visited.map(tunnelCard).join("") + '</div>'
        : '<p class="tunnel-status">打開第一份線索後，就能從這裡回到調查。</p>');
  }

  function onward(item, withReturn) {
    const routes = window.timeGateCaseRoutes[item.id];
    return '<div class="navigator"><h3><span class="watch-icon" aria-hidden="true"></span>手錶導航</h3>' +
      '<div class="jump-choices">' + routes.map(([id, mode, message]) => {
        const destination = eventById.get(id);
        return '<button type="button" class="jump-card" data-jump-mode="' + escape(mode) + '" data-hub-action="event" data-hub-value="' + id + '">' +
          '<span class="tunnel-date">' + jumpLabels[mode] + ' · ' + escape(eventDate(destination)) + ' · ' +
          escape(destination.place) + '</span><strong>' + escape(destination.title) + '</strong><span>' +
          escape(message) + '</span></button>';
      }).join("") + '</div>' + (withReturn ? '<div class="actions">' +
      action("結束這趟旅行・返回均一校園", "home", "", "button primary") + '</div>' : "") + '</div>';
  }

  function renderFollowup() {
    const recent = eventById.get(progress.recent);
    followup.hidden = !recent;
    if (!recent) return;
    const complete = progress.done(recent.id);
    const next = complete ? eventById.get(window.timeGateCaseRoutes[recent.id][0][0]) : recent;
    followup.innerHTML = '<p>' + (complete ? "上趟完成・" : "上次抵達・") + escape(recent.title) + '</p>' +
      action(complete ? "接續導航｜" + next.title : "回到上次的調查", "event", next.id);
  }

  function syncReturnControl() {
    const active = escapeRoom.active;
    const ready = escapeRoom.ready();
    const locked = Boolean(active) && !ready;
    returnControl.dataset.hubAction = active ? "home" : "watch";
    returnControl.classList.toggle("escape-exit-locked", locked);
    returnControl.textContent = locked ? "返校門鎖定" : ready ? "返回均一校園" : "← 返回時空座標";
    unitContinue.hidden = !ready;
    if (ready) {
      progress.finish(active.event);
      if (unitContinue.dataset.event !== active.event) {
        unitContinue.innerHTML = onward(eventById.get(active.event), false);
        unitContinue.dataset.event = active.event;
      }
    }
  }

  function render(next, focus = false) {
    const previous = screen;
    screen = next;
    const inUnit = next.view === "unit";
    const item = eventById.get(next.event);
    const atEntrance = next.view === "intro";
    if (item) progress.visit(item.id);
    if (inUnit) escapeRoom.enter(next.event, next.station);
    if (!inUnit) {
      unit.querySelector("video")?.pause();
      cell("story-map").open = false;
      if (previous?.view === "unit") document.dispatchEvent(new Event("timegate:leave-unit"));
    }
    document.body.classList.toggle("at-game-intro", atEntrance);
    document.body.classList.toggle("at-watch-hub", !atEntrance && !inUnit);
    intro.hidden = !atEntrance;
    hub.hidden = atEntrance || inUnit;
    unit.hidden = !inUnit;
    unit.dataset.journey = inUnit ? journeys.get(next.event)?.event || "" : "";
    unitNav.hidden = !item;
    syncReturnControl();
    cell("unit-source-button").hidden = !inUnit;
    cell("footer-course").textContent = item ? book.label(item) + " · 時空旅行" : "國中歷史 · 時空旅行";
    const screenTitle = item?.title || ({watch: "設定時空座標", atlas: "教材關卡", journal: "時空手記"})[next.view];
    document.title = atEntrance ? homeTitle : gameName + "｜" + screenTitle;

    if (atEntrance) renderFollowup();
    else if (inUnit && previous) document.dispatchEvent(new CustomEvent("timegate:enter-unit", {detail: next.station}));
    else if (next.view === "event") {
      hub.dataset.region = item.region;
      progress.render(hub, item, eventDate(item), onward(item, true));
    } else if (next.view === "watch") watchPage();
    else if (next.view === "atlas") atlasPage();
    else if (next.view === "journal") journalPage();

    if (focus) {
      const destination = atEntrance ? intro : inUnit ? cell("lesson") : hub.querySelector("h1");
      destination.focus({preventScroll: true});
      window.scrollTo(0, 0);
      if (item && previous?.event !== next.event && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        destination.animate([{opacity: .4, transform: "translateY(7px)"}, {opacity: 1, transform: "translateY(0)"}],
          {duration: 290, easing: "ease-out"});
      }
    }
  }

  function go(next) {
    if (escapeRoom.active && !escapeRoom.leave()) {
      document.dispatchEvent(new CustomEvent("timegate:escape-denied", {detail: {focus: true}}));
      return;
    }
    writeLocation(next);
    render(next, true);
  }

  hub.addEventListener("change", event => {
    if (screen.view !== "watch") return;
    if (event.target.id === "watch-century") screen.century = Number(event.target.value) || null;
    else if (event.target.id === "watch-region") screen.region = event.target.value;
    else return;
    writeLocation(screen, true);
    renderTunnels();
  });

  document.addEventListener("click", event => {
    const control = event.target.closest("[data-hub-action]");
    if (!control) return;
    const {hubAction, hubValue} = control.dataset;
    if (hubAction === "home") go({view: "intro"});
    if (hubAction === "watch") go({view: "watch", century: screen.century, region: screen.region});
    if (hubAction === "atlas" || hubAction === "journal") go({view: hubAction, term: screen.term});
    if (hubAction === "term" && termById.has(hubValue)) go({view: "atlas", term: hubValue});
    if (hubAction === "event" && eventById.has(hubValue)) go(eventScreen(eventById.get(hubValue)));
  });

  document.addEventListener("timegate:escape-progress", syncReturnControl);
  document.addEventListener("timegate:journey-step", event => {
    if (!journeys.has(screen.event)) return;
    screen = {...screen, station: event.detail};
    writeLocation(screen, true);
  });
  window.addEventListener("popstate", () => {
    const active = escapeRoom.active;
    if (!active) return render(fromURL(), true);
    if (new URLSearchParams(location.search).get("event") === active.event) return;
    if (escapeRoom.leave()) return render(fromURL(), true);
    writeLocation(eventScreen(eventById.get(active.event), active.step));
    document.dispatchEvent(new CustomEvent("timegate:escape-denied", {detail: {focus: false}}));
  });

  const active = escapeRoom.active;
  const query = new URLSearchParams(location.search);
  let landing = fromURL(query);
  if (active) {
    const entry = escapeRoom.room.entry;
    if (landing.event === active.event && query.get("station") === entry) escapeRoom.visit(entry);
    landing = eventScreen(eventById.get(active.event), active.step);
  }
  if (landing.view === "unit") writeLocation(landing, true);
  render(landing);
})();
