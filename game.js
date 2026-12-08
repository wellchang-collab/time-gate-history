'use strict';

const sources = {
  curriculum: ['國家教育研究院｜社會領域課綱', 'https://stv.naer.edu.tw/data/course_outline/pta_18535_6408773_60398.pdf'],
  textbook: ['康軒版九上課程目錄｜4-1 文藝復興', 'https://www.ehanlin.com.tw/products/course/list.html?salesPlan=y105_g9_s1_so_et&version=%E5%BA%B7%E8%BB%92'],
  commission: ['佛羅倫斯大教堂工程處｜委託與大理石', 'https://duomo.firenze.it/it/opera-magazine/post/4456/a-giant-on-the-move-michelangelo-s-david-part-1'],
  move: ['佛羅倫斯大教堂工程處｜1504 年搬運路線', 'https://duomo.firenze.it/en/opera-magazine/post/4458/a-giant-on-the-move-michelangelo-s-david-part-2'],
  council: ['哥倫比亞大學史料選讀｜1504 年會議紀錄與搬運日記', 'https://projects.mcah.columbia.edu/arthumanities/pdfs/arthum_michel_reader.pdf'],
  calendar: ['佛羅倫斯市政府｜舊曆的新年起算日', 'https://cultura.comune.fi.it/tradizioni-popolari/festivita-fiorentine/capodanno-fiorentino'],
  guild: ['佛羅倫斯大教堂工程處｜行會與藝術委託', 'https://duomo.firenze.it/en/about-us/history/art'],
  artwork: ['佛羅倫斯學院美術館｜《大衛像》原作館藏', 'https://www.galleriaaccademiafirenze.it/en/artworks/david-michelangelo/'],
  body: ['佛羅倫斯大教堂工程處｜文藝復興雕塑中的人體', 'https://duomo.firenze.it/en/opera-magazine/post/11837/the-divine-beauty-of-the-body'],
  context: ['大都會藝術博物館｜佛羅倫斯的文藝復興背景', 'https://www.metmuseum.org/toah/ht/08/eustc'],
  conservation: ['佛羅倫斯學院美術館｜1873 年原作遷移與保存', 'https://www.galleriaaccademiafirenze.it/wp-content/uploads/2024/09/EHD-2024-information-leaflet.pdf'],
  replica: ['佛羅倫斯學院美術館｜佛羅倫斯的多座《大衛像》', 'https://www.galleriaaccademiafirenze.it/en/events/le-sculture-di-david-a-firenze-tra-storia-e-simbolo/'],
  image: ['《大衛像》原作照片｜Jörg Bittner Unna', 'https://commons.wikimedia.org/wiki/File:%27David%27_by_Michelangelo_JBU01.jpg'],
  imageLicense: ['CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0/'],
  print: ['《紐倫堡編年史》佛羅倫斯木刻，1493 年刊', 'https://commons.wikimedia.org/wiki/File:Florence1493.png'],
  printLicense: ['公有領域', 'https://creativecommons.org/publicdomain/mark/1.0/'],
  expert: ['Smarthistory｜《大衛像》作品解說與英文影片', 'https://smarthistory.org/michelangelo-david/']
};

const florenceImage = 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Florence1493.png';
const davidImage = 'https://upload.wikimedia.org/wikipedia/commons/0/00/%27David%27_by_Michelangelo_JBU01.jpg';
const mediaFiles = {
  video: {path: 'assets/briefing-cinematic.mp4?v=20261119', type: 'video/mp4'},
  poster: {path: 'assets/briefing-cinematic-poster.webp', type: 'image/webp'},
  captions: {path: 'assets/briefing.vtt', type: 'text/vtt'},
  transcript: {path: 'assets/briefing-transcript.md', type: 'text/plain;charset=utf-8'}
};
const packagedMedia = document.getElementById('embedded-media');
const objectUrls = new Map();
let mediaData;

function mediaPath(key) {
  const file = mediaFiles[key];
  if (!packagedMedia) return file.path;
  if (!objectUrls.has(key)) {
    mediaData ??= JSON.parse(packagedMedia.textContent);
    const bytes = Uint8Array.from(atob(mediaData[key]), character => character.charCodeAt(0));
    objectUrls.set(key, URL.createObjectURL(new Blob([bytes], {type: file.type})));
  }
  return objectUrls.get(key);
}

const stages = {
  gate: {
    title: '大衛像，<br>為何轉了彎？',
    coordinate: '文藝復興 · 佛羅倫斯',
    lead: '一座為大教堂製作的石像，正在被運往另一個地方。手錶偵測到一筆異動，等你穿過時光隧道，追上那支搬運隊。'
  },
  street: {
    century: '16', date: '1504 年 5 月', shortDate: '1504.05', place: '佛羅倫斯街道', label: '搬運現場',
    title: '跟上搬運隊',
    lead: '繩索繃緊，巨大的木架沿石板路前進。你的手錶連上當年的搬運紀錄。'
  },
  stone: {
    century: '15', date: '1464 年', shortDate: '1464', place: '大教堂工程處', label: '大理石',
    title: '一塊沒刻完的石頭',
    lead: '你回到雕像還未成形的年代。這塊大理石在米開朗基羅接手以前，就留下了鑿刻痕跡。'
  },
  commission: {
    century: '16', date: '1501 年', shortDate: '1501', place: '大教堂工坊', label: '原始委託',
    title: '誰訂了這座雕像？',
    lead: '石屑堆在工作臺旁。查閱工程處的紀錄，找出雕像原本要去的地方。'
  },
  council: {
    century: '16', date: '1504 年 1 月', shortDate: '1504.01', place: '工程處議事室', label: '選址會議',
    title: '一座雕像，兩種擺法',
    lead: '佛羅倫斯請來藝術家、工匠和市政代表討論位置。你會先聽誰的理由？'
  },
  square: {
    century: '16', date: '1504 年 9 月', shortDate: '1504.09', place: '維奇奧宮前廣場', label: '公開展示',
    title: '廣場上的大衛',
    lead: '人群在市政廳入口前停下腳步。你抬頭，看見握著投石索的大衛。它站的位置和原先計畫不同。'
  },
  museum: {
    century: '19', date: '1873 年', shortDate: '1873', place: '學院美術館', label: '原作遷移',
    title: '大衛再次出發',
    lead: '三百多年過去，木架又一次包覆了大衛。這回，原雕像要離開廣場。'
  }
};

const evidence = {
  street: {
    title: '街道上的搬運紀錄',
    text: '1504 年 5 月，工人用木架將雕像移出工坊，四天後抵達維奇奧宮。日記留下了沿街搬運的經過。這次搬運與 9 月的公開亮相是同一件作品旅程中的兩站。',
    references: ['move', 'council']
  },
  stone: {
    title: '先前的雕刻委託',
    text: '1464 年，雕刻家阿戈斯蒂諾開始雕鑿這塊大理石，計畫後來停了下來。1501 年，米開朗基羅接手的是一塊曾經加工過的大理石。',
    references: ['commission']
  },
  commission: {
    title: '大教堂工程處的委託',
    text: '1501 年，大教堂工程處委託米開朗基羅完成《大衛像》。它原先預定放在大教堂外側的扶壁上。扶壁是用來支撐牆面的結構。管理工程處的毛織業行會也參與了城市的藝術委託。',
    references: ['commission', 'guild']
  },
  loggia: {
    title: '建築師桑加洛｜有屋頂的涼廊',
    text: '桑加洛擔心大理石暴露在戶外會受損。他建議將雕像放在廣場旁有屋頂的涼廊，保護作品，也讓人可以近距離觀賞。',
    references: ['council']
  },
  palace: {
    title: '市政廳傳令官｜維奇奧宮門前',
    text: '傳令官弗朗切斯科提出在市政廳門前用大衛取代《茱蒂絲像》，也提出院內的一處位置。他談到市政廳前的雕像能否適當代表城市。',
    references: ['council']
  },
  position: {
    title: '觀察大衛的動作',
    text: '仔細看身體的重心。一條腿承重，另一腿放鬆，肩和臀微微轉動。這種站姿讓人想起古希臘、羅馬雕塑。文藝復興的人文主義者也研讀古典著作，重新關注人的能力與經驗。',
    references: ['artwork', 'body', 'context']
  },
  identity: {
    title: '找出大衛是誰',
    text: '投石索指向《聖經》裡的故事。少年大衛準備迎戰比他強大的巨人歌利亞。米開朗基羅透過肌肉、手部和神情表現他行動前的緊張與專注。',
    references: ['artwork', 'expert']
  },
  location: {
    title: '辨認雕像最後的落點',
    text: '1504 年 9 月，《大衛像》在維奇奧宮前公開。維奇奧宮是佛羅倫斯的市政廳。作品的擺放地點讓城市居民有了新的理解方式。',
    references: ['artwork', 'council']
  },
  museum: {
    title: '學院美術館的保存紀錄',
    text: '原作經過數百年戶外展示，石材已變得脆弱。1873 年，佛羅倫斯為了保護原作，將它移入學院美術館。今天在維奇奧宮前看到的是複製品。',
    references: ['conservation', 'replica']
  }
};

const chronology = [
  {id: 'commission', label: '工程處委託製作雕像', date: '1501 年'},
  {id: 'council', label: '各方討論雕像的新位置', date: '1504 年 1 月'},
  {id: 'square', label: '雕像在市政廳入口公開', date: '1504 年 9 月'}
];
const chronologyById = Object.fromEntries(chronology.map(item => [item.id, item]));
const evidenceOptions = [
  {id: 'stone', text: '材料用的是大理石。'},
  {id: 'hero', text: '大衛在《聖經》的故事裡迎戰強敵。'},
  {id: 'transport', text: '雕像在路上搬運了四天。'},
  {id: 'city', text: '作品站在佛羅倫斯共和國的市政廳入口。'}
];
const storageKey = 'time-gate.firenze.david.v1';

function emptyState() {
  return {scene: 'gate', visited: [], read: [], firstWitness: '', commissionSolved: false, orderSolved: false, complete: false};
}

function hasOwn(object, key) {
  return typeof key === 'string' && Object.hasOwn(object, key);
}

function hasAll(state, keys) {
  return keys.every(key => state.read.includes(key));
}

function hasDiscussion(state) {
  return hasAll(state, ['loggia', 'palace']);
}

function hasSquareNotes(state) {
  return hasAll(state, ['position', 'identity', 'location']);
}

function unlocked(state, key) {
  if (!hasOwn(stages, key)) return false;
  if (key === 'council') return state.commissionSolved;
  if (key === 'square') return state.commissionSolved && hasDiscussion(state);
  if (key === 'museum') return state.complete;
  return true;
}

function load() {
  const fresh = emptyState();
  try {
    const record = JSON.parse(localStorage.getItem(storageKey));
    if (!record || !Array.isArray(record.read) || !Array.isArray(record.visited)) return fresh;
    const state = { ...fresh };
    state.read = [...new Set(record.read.filter(key => hasOwn(evidence, key)))];
    state.commissionSolved = record.commissionSolved === true && state.read.includes('commission');
    state.orderSolved = record.orderSolved === true && state.commissionSolved && hasDiscussion(state) && hasSquareNotes(state);
    state.complete = record.complete === true && state.orderSolved;
    state.firstWitness = ['loggia', 'palace'].includes(record.firstWitness) && state.read.includes(record.firstWitness) ? record.firstWitness : '';
    state.visited = [...new Set(record.visited.filter(key => key !== 'gate' && unlocked(state, key)))];
    state.scene = unlocked(state, record.scene) ? record.scene : 'gate';
    return state;
  } catch {
    return fresh;
  }
}

const page = Object.fromEntries([
  'scene-hero', 'scene-coordinate', 'scene-title', 'scene-lead', 'hero-actions',
  'scene-body', 'hero-credit', 'florence-picture', 'visited', 'watch-message',
  'travel-form', 'travel-century', 'travel-place', 'travel-submit', 'clue-list',
  'clue-counter', 'return-button', 'notice', 'overlay', 'overlay-title',
  'overlay-content', 'tunnel', 'tunnel-coordinate'
].map(id => [id, document.getElementById(id)]));

let state = load();
let openNote = '';
let sortAttempt = [];
let evidenceAttempt = new Set();
let feedback = '';
let moving = false;

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // The current session can continue if browser storage is disabled.
  }
}

function link(key) {
  const [label, url] = sources[key];
  return '<a href="' + url.replaceAll('&', '&amp;') + '" target="_blank" rel="noopener noreferrer">' + label + '</a>';
}

function linkedList(keys) {
  return '<ul class="source-list">' + keys.map(key => '<li>' + link(key) + '</li>').join('') + '</ul>';
}

function action(label, name, key = '', options = {}) {
  const style = options.primary ? ' primary' : '';
  const extra = options.className ? ' ' + options.className : '';
  const pressed = options.pressed === undefined ? '' : ' aria-pressed="' + options.pressed + '"';
  const disabled = options.disabled ? ' disabled' : '';
  return '<button type="button" class="button' + style + extra + '" data-do="' + name + '" data-key="' + key + '"' +
    pressed + disabled + '>' + label + '</button>';
}

function actions(...items) {
  return '<div class="actions">' + items.filter(Boolean).join('') + '</div>';
}

function trip(label, key, primary = true) {
  return action(label, 'travel', key, {primary});
}

function readButton(label, key) {
  const status = state.read.includes(key) ? ' ✓' : '';
  return action(label + status, 'read', key, {pressed: openNote === key});
}

function evidenceCard(key) {
  if (!key) return '';
  const note = evidence[key];
  return '<section class="field-note"><p class="note">史料摘要</p><h3>' + note.title +
    '</h3><p>' + note.text + '</p><p class="note">' + note.references.map(link).join('　') + '</p></section>';
}

function reply(text, retry = false) {
  if (!text) return '';
  return '<p class="feedback" data-kind="' + (retry ? 'retry' : 'success') + '" role="status">' + text + '</p>';
}

function filmButton() {
  return action('<span class="play-icon" aria-hidden="true"></span>播放任務短片', 'film', '', {className: 'film-button'});
}

function homeMarkup() {
  if (state.complete) return '<h2>你已完成這段調查</h2>' +
    '<p class="muted">手錶保留了你的線索。可以續追原作、回訪場景，或開啟旅程紀錄。</p>' +
    actions(trip('續追 1873 年', 'museum'), action('回看調查結論', 'travel', 'square'));
  return '<h2>追查雕像的去向</h2><p class="muted">先去 1504 年的街道。一路收錄原始委託、選址意見和作品線索，回頭重排事情發生的先後。</p>';
}

function commissionMarkup() {
  const read = state.read.includes('commission');
  const question = state.commissionSolved
    ? reply('已確認原始委託。大教堂的扶壁是最初指定的位置。') + actions(trip('進入 1504 年選址會議', 'council'))
    : '<section class="question"><h3>委託書原定把雕像放在哪裡？</h3>' +
      '<div class="choices">' +
      action('維奇奧宮門前', 'commission-answer', 'city') +
      action('大教堂外側的扶壁', 'commission-answer', 'church') +
      action('佛羅倫斯學院美術館', 'commission-answer', 'museum') +
      '</div>' + reply(feedback, true) + '</section>';
  return actions(readButton('讀取委託紀錄', 'commission')) + evidenceCard(openNote) + (read ? question : '');
}

function witness(key, name, where) {
  return '<button type="button" class="witness" data-do="read" data-key="' + key + '" aria-pressed="' + (openNote === key) +
    '"><strong>' + name + (state.read.includes(key) ? ' ✓' : '') + '</strong><span>' + where + '</span></button>';
}

function councilMarkup() {
  return '<h2>比較兩份提案</h2><p class="muted">點選人物，查閱手錶整理的會議紀錄。</p>' +
    '<div class="council-choices">' +
    witness('loggia', '建築師桑加洛', '有屋頂的涼廊') +
    witness('palace', '市政廳傳令官弗朗切斯科', '維奇奧宮門前') +
    '</div>' + evidenceCard(openNote) +
    (openNote ? '<p class="note">會議紀錄寫作 1503 年 1 月。佛羅倫斯舊曆以 3 月 25 日為新年起點，這一天換算為現行年分是 1504 年。' + link('calendar') + '</p>' : '') +
    (hasDiscussion(state) ? actions(trip('前往 1504 年 9 月廣場', 'square')) : '');
}

function endingActions() {
  return actions(action('結束旅程，返回時空門', 'home', '', {primary: true}), trip('續追 1873 年原作去向', 'museum', false));
}

function completedReport() {
  const sequence = chronology.map(item => '<li><time>' + item.date + '</time>' + item.label + '</li>').join('');
  return '<section class="record done-record"><h3>調查完成</h3><ol class="sequence">' + sequence +
    '</ol><blockquote>大衛迎戰強敵的故事，本來取自《聖經》。雕像放到共和國的市政廳入口後，佛羅倫斯人也用大衛象徵城市的防衛與自主。</blockquote>' +
    '<p>這件作品用古典雕塑的人體造形表現宗教人物，也進入了佛羅倫斯的城市政治生活。</p>' +
    endingActions() + '</section>';
}

function resolveMarkup() {
  if (state.complete) return completedReport();
  if (!hasSquareNotes(state)) return '<p class="note">看完站姿、故事和擺放地點，就能整理事件。</p>';
  if (!state.orderSolved) {
    const choices = ['square', 'commission', 'council'].map(key =>
      action(chronologyById[key].label, 'sort', key, {disabled: sortAttempt.includes(key)})).join('');
    const order = sortAttempt.length
      ? '<ol class="sequence">' + sortAttempt.map(key => '<li>' + chronologyById[key].label + '</li>').join('') + '</ol>' : '';
    return '<section class="question"><h3>依事件發生的順序點入三張卡</h3>' +
      '<div class="choices">' + choices + '</div>' + order + reply(feedback, true) +
      (sortAttempt.length ? actions(action('重排', 'undo-sort')) : '') + '</section>';
  }
  const choices = evidenceOptions.map(option => action(option.text, 'choose', option.id,
    {pressed: evidenceAttempt.has(option.id)})).join('');
  return '<section class="question"><h3>哪兩條證據能解釋大衛為何成為城市象徵？</h3>' +
    '<p class="note">選兩條線索，再提交你的解釋。</p><div class="choices">' + choices + '</div>' +
    reply(feedback, true) +
    actions(action('核對證據（' + evidenceAttempt.size + '／2）', 'check-explanation', '', {primary: true, disabled: evidenceAttempt.size !== 2})) +
    '</section>';
}

function squareMarkup() {
  return '<h2>在作品上找線索</h2><div class="square-materials">' +
    '<figure class="art-frame"><img id="david-photo" alt="佛羅倫斯學院美術館收藏的米開朗基羅大衛像全身" width="1164" height="1658" referrerpolicy="no-referrer">' +
    '<p id="david-photo-fallback" class="image-fallback" hidden>照片暫時無法載入。可開啟下方的原圖，並閱讀站姿摘要。</p>' +
    '<figcaption>' + link('image') + '，' + link('imageLicense') + '</figcaption></figure>' +
    '<div>' + actions(readButton('看站姿', 'position'), readButton('看身分線索', 'identity'), readButton('看擺放地點', 'location')) +
    evidenceCard(openNote) + '</div></div>' + resolveMarkup();
}

function sceneMarkup() {
  if (state.scene === 'gate') return homeMarkup();
  if (state.scene === 'street') {
    return actions(readButton('查閱搬運紀錄', 'street'), trip('跳回 1501 年工坊', 'commission')) + evidenceCard(openNote);
  }
  if (state.scene === 'stone') {
    return actions(readButton('追查這塊大理石', 'stone'), trip('接著去 1501 年工坊', 'commission')) + evidenceCard(openNote);
  }
  if (state.scene === 'commission') return commissionMarkup();
  if (state.scene === 'council') return councilMarkup();
  if (state.scene === 'square') return squareMarkup();
  return actions(readButton('查閱遷移紀錄', 'museum')) + evidenceCard(openNote) +
    (state.read.includes('museum') ? '<section class="record"><h3>回看兩次選址</h3>' +
      '<p>1504 年，桑加洛已提出戶外展示可能傷害石材。1873 年，人們為保存原作再度搬運雕像。</p>' +
      actions(trip('回看選址會議', 'council', false), action('結束旅程，返回時空門', 'home', '', {primary: true})) +
      '</section>' : '');
}

function suggestedDestination() {
  if (state.scene === 'gate') return state.complete ? 'museum' : 'street';
  if (state.scene === 'street' || state.scene === 'stone') return 'commission';
  if (state.scene === 'commission' && state.commissionSolved) return 'council';
  if (state.scene === 'council' && hasDiscussion(state)) return 'square';
  if (state.scene === 'square' && state.complete) return 'museum';
  return state.scene;
}

function watchPrompt() {
  switch (state.scene) {
    case 'gate': return state.complete ? '調查已完成，沿用座標就能續追或回訪。' : '座標已收到。先到 1504 年的佛羅倫斯街道。';
    case 'street': return '先看看搬運去哪裡，再跳回去找第一張委託。';
    case 'stone': return '這塊大理石有前一段故事。跳到 1501 年找接手的人。';
    case 'commission': return state.commissionSolved ? '原定地點找到了。去聽聽人們怎麼討論它的落點。' : '用委託紀錄核對原先的擺放地點。';
    case 'council': return hasDiscussion(state) ? '兩份意見都收錄了。去看最後的結果。' : '一方重視保存，另一方關心公共空間。兩份都可以查。';
    case 'square': return state.complete ? '事件已結案。可以返航，也有一個後來的座標可追。' : '把作品、地點和故事連起來，再解開影響。';
    case 'museum': return state.firstWitness === 'loggia'
      ? '還記得你先聽的保存疑慮嗎？看看佛羅倫斯最後怎麼照顧原作。'
      : '原作搬開後，廣場上還看得到大衛嗎？';
  }
}

function syncTravelButton() {
  const samePlace = page['travel-place'].value === state.scene;
  page['travel-submit'].disabled = moving || samePlace || !page['travel-place'].value;
  page['travel-submit'].textContent = state.scene === 'gate' ? '開啟時空門' : samePlace ? '已在此座標' : '穿越時光隧道';
}

function travelPlaces(requested = '') {
  const selectedCentury = page['travel-century'].value;
  const stations = Object.entries(stages).filter(([key, value]) => value.century === selectedCentury && unlocked(state, key));
  page['travel-place'].replaceChildren(...stations.map(([key, value]) =>
    new Option(value.place + ' · ' + value.date.replaceAll(' ', ''), key)));
  if (stations.some(([key]) => key === requested)) page['travel-place'].value = requested;
  syncTravelButton();
}

function notesStatus() {
  return [
    {title: '原始委託', found: state.commissionSolved},
    {title: '選址爭論', found: hasDiscussion(state)},
    {title: '作品與落點', found: hasSquareNotes(state)}
  ];
}

function syncWatch(preferredPlace) {
  const recommendation = unlocked(state, preferredPlace) && preferredPlace !== 'gate' ? preferredPlace : suggestedDestination();
  const latePeriod = page['travel-century'].querySelector('[value="19"]');
  latePeriod.disabled = !state.complete;
  latePeriod.textContent = state.complete ? '19 世紀' : '19 世紀（待解鎖）';
  page['travel-century'].value = stages[recommendation].century;
  travelPlaces(recommendation);
  page['watch-message'].textContent = watchPrompt();
  const status = notesStatus();
  page['clue-counter'].textContent = status.filter(item => item.found).length + '／3';
  page['clue-list'].innerHTML = status.map(item => '<li data-found="' + item.found +
    '"><span class="sr-only">' + (item.found ? '已收錄，' : '待收錄，') + '</span>' + item.title + '</li>').join('');
  page['return-button'].hidden = state.scene === 'gate';
}

function renderVisited() {
  page.visited.innerHTML = state.visited.length
    ? state.visited.map(key => {
      const station = stages[key];
      const label = '<time>' + station.shortDate + '</time><span>' + station.label + '</span>';
      const button = '<button type="button" class="stamp" data-do="travel" data-key="' + key + '">' + label + '</button>';
      return '<li>' + (key === state.scene ? '<span class="stamp" aria-current="step">' + label + '</span>' : button) + '</li>';
    }).join('')
    : '<li class="note">穿過時空門後，這裡會記下你去過的年代。</li>';
}

function render(preferredPlace = '') {
  const stage = stages[state.scene];
  page['scene-hero'].dataset.scene = state.scene;
  page['scene-coordinate'].textContent = state.scene === 'gate' ? stage.coordinate : stage.date + ' · ' + stage.place + ' · 情境重建';
  page['scene-title'].innerHTML = stage.title;
  page['scene-lead'].textContent = stage.lead;
  page['hero-actions'].innerHTML = state.scene === 'gate'
    ? action('設定旅行座標', 'focus-watch', '', {primary: true}) + filmButton()
    : '';
  page['hero-credit'].hidden = !page['florence-picture'].hasAttribute('src');
  page['scene-body'].innerHTML = sceneMarkup();
  const art = document.getElementById('david-photo');
  if (art) {
    art.addEventListener('error', () => {
      art.hidden = true;
      document.getElementById('david-photo-fallback')?.removeAttribute('hidden');
    }, {once: true});
    art.src = davidImage;
  }
  renderVisited();
  syncWatch(preferredPlace);
}

function travel(next) {
  if (moving || !unlocked(state, next) || next === state.scene) return;
  function arrive() {
    state.scene = next;
    if (next !== 'gate' && !state.visited.includes(next)) state.visited.push(next);
    openNote = '';
    feedback = '';
    moving = false;
    page.tunnel.classList.remove('active');
    save();
    render();
    page['notice'].textContent = next === 'gate' ? '已返回時空門' : '已抵達' + stages[next].date + stages[next].place;
    window.scrollTo({top: 0, behavior: 'instant'});
    page['scene-title'].focus({preventScroll: true});
  }
  if (next === 'gate' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    arrive();
    return;
  }
  moving = true;
  syncTravelButton();
  page['tunnel-coordinate'].textContent = stages[next].date + ' · ' + stages[next].place;
  page.tunnel.classList.add('active');
  window.setTimeout(arrive, 420);
}

function openOverlay(title, markup) {
  page['overlay-title'].textContent = title;
  page['overlay-content'].innerHTML = markup;
  page.overlay.scrollTop = 0;
  if (!page.overlay.open) page.overlay.showModal();
}

function showFilm() {
  const url = mediaPath('video');
  openOverlay('任務短片｜大衛像移動事件',
    '<video controls playsinline preload="metadata" poster="' + mediaPath('poster') + '">' +
    '<source src="' + url + '" type="video/mp4"><track kind="captions" label="繁體中文字幕" srclang="zh-Hant" src="' + mediaPath('captions') + '">' +
    '瀏覽器可用下方連結開啟影片。</video>' +
    '<p class="note">佛羅倫斯的寫實情境重建，附臺灣國語旁白與繁中字幕。 <a href="' + url + '" target="_blank" rel="noopener">開啟影片檔</a></p>' +
    '<details><summary>讀影片重點</summary><p>1504 年佛羅倫斯，一座大理石雕像穿過街道。你要沿著原始委託、選址意見與最後落點，找出這次搬運的前因與後果。</p><p><a href="' + mediaPath('transcript') + '" target="_blank" rel="noopener">影片文字稿與來源</a></p></details>');
  const video = page['overlay-content'].querySelector('video');
  video.play().catch(() => {});
}

function showJournal() {
  const notes = Object.entries(evidence).filter(([key]) => state.read.includes(key));
  const items = notes.map(([, item]) => '<p class="journal-line"><strong>' + item.title + '</strong><br>' + item.text + '</p>');
  const first = state.firstWitness ? '<p class="note">你先查閱的是' +
    (state.firstWitness === 'loggia' ? '桑加洛對保存的意見。' : '傳令官對市政廳位置的意見。') + '</p>' : '';
  openOverlay('旅程紀錄', '<p>' + (state.complete ? '已完成《大衛像》改址調查。' :
    '核心紀錄 ' + notesStatus().filter(item => item.found).length + '／3') + '</p>' + first +
    (items.length ? items.join('') : '<p class="muted">讀取現場線索後，手錶會把資料保存在這裡。</p>') +
    (state.visited.length ? actions(action('重新開始這段旅程', 'ask-reset', '', {className: 'clear-button'})) : ''));
}

function showSources() {
  openOverlay('史料與教學',
    '<section><h3>教材與任務</h3><p>依公開目錄對應康軒 115 學年九上歷史第 4 課〈近代歐洲與多元世界〉的 4-1〈文藝復興〉，課綱學習內容為歷 Oa-Ⅳ-1。用會議紀錄、作品與展示地點作因果分析，對應歷 1b-Ⅳ-2。</p>' +
    linkedList(['textbook', 'curriculum']) + '</section>' +
    '<section><h3>史料查核</h3><p>關卡對話與動畫是情境重建，證據卡是館藏及史料的中文摘要。查核日期為 2026 年 11 月 16 日。</p>' +
    linkedList(['commission', 'guild', 'move', 'council', 'calendar', 'artwork', 'body', 'context', 'conservation', 'replica', 'expert']) + '</section>' +
    '<section><h3>圖像與影片</h3><p>' + link('print') + '，' + link('printLicense') + '。用於場景襯底，經版面裁切與色彩處理。</p>' +
    '<p>' + link('image') + '，2011 年攝於佛羅倫斯學院美術館，' + link('imageLicense') + '。依畫面尺寸縮放。</p>' +
    '<p>任務短片以寫實情境重建呈現搬運、雕刻工坊與選址討論，附臺灣國語合成旁白、繁中字幕與原創音景。</p></section>' +
    '<section><h3>課堂討論</h3><p>同一件作品換了位置，哪些意義保留下來，哪些加入了？請學生各選一條作品線索與一條史料證據來支持說法。</p></section>');
}

function openRecord(key) {
  if (!hasOwn(evidence, key)) return;
  openNote = key;
  if (!state.read.includes(key)) state.read.push(key);
  if (!state.firstWitness && (key === 'loggia' || key === 'palace')) state.firstWitness = key;
}

function solveCommission(choice) {
  if (choice === 'church') {
    state.commissionSolved = true;
    feedback = '';
  } else {
    feedback = '再讀工程處的委託摘要，找出原定安放的建築和位置。';
  }
}

function addTimeCard(key) {
  if (sortAttempt.includes(key) || sortAttempt.length >= chronology.length) return;
  sortAttempt.push(key);
  if (sortAttempt.length !== chronology.length) return;
  state.orderSolved = sortAttempt.every((id, index) => id === chronology[index].id);
  feedback = state.orderSolved ? '' : '先找最早的委託，再比對會議與公開展示的月份。可按重排。';
}

function selectEvidence(key) {
  if (evidenceAttempt.has(key)) {
    evidenceAttempt.delete(key);
  } else if (evidenceAttempt.size < 2) {
    evidenceAttempt.add(key);
  } else {
    feedback = '已選兩條。先取消一條，才能換選。';
    return;
  }
  feedback = '';
}

function explain() {
  if (evidenceAttempt.size !== 2) return;
  if (evidenceAttempt.has('hero') && evidenceAttempt.has('city')) {
    state.complete = true;
    feedback = '';
    return;
  }
  feedback = '材料和天數能說明雕刻或運送。請找出誰在故事中迎戰強敵，以及哪個地點有城市政治的意義。';
}

function focusUpdatedAction(name, key) {
  const controls = Array.from(page['scene-body'].querySelectorAll('button:not(:disabled)'));
  const same = controls.find(button => button.dataset.do === name && button.dataset.key === key);
  const relevant = controls.find(button => button.closest('.question, .done-record'));
  (same || relevant || controls[0])?.focus({preventScroll: true});
}

page['travel-century'].addEventListener('change', () => travelPlaces());
page['travel-place'].addEventListener('change', syncTravelButton);
page['travel-form'].addEventListener('submit', event => {
  event.preventDefault();
  travel(page['travel-place'].value);
});

page.overlay.addEventListener('close', () => {
  page['overlay-content'].querySelector('video')?.pause();
  page['overlay-content'].replaceChildren();
});

document.addEventListener('click', event => {
  const control = event.target.closest('button[data-do]');
  if (!control || control.disabled || moving) return;
  const {do: name, key = ''} = control.dataset;
  if (name === 'home') return travel('gate');
  if (name === 'travel') return travel(key);
  if (name === 'focus-watch') {
    page['travel-century'].focus();
    return;
  }
  if (name === 'film') return showFilm();
  if (name === 'journal') return showJournal();
  if (name === 'sources') return showSources();
  if (name === 'close') return page.overlay.close();
  if (name === 'ask-reset') {
    return openOverlay('重新開始旅程', '<p>這會清除這個瀏覽器上的調查進度。</p>' +
      actions(action('重新開始', 'reset', '', {primary: true}), action('保留進度', 'journal')));
  }
  if (name === 'reset') {
    state = emptyState();
    openNote = '';
    sortAttempt = [];
    evidenceAttempt = new Set();
    feedback = '';
    save();
    page.overlay.close();
    render();
    page['scene-title'].focus({preventScroll: true});
    return;
  }
  if (name === 'read') openRecord(key);
  if (name === 'commission-answer') solveCommission(key);
  if (name === 'sort') addTimeCard(key);
  if (name === 'undo-sort') {
    sortAttempt = [];
    feedback = '';
  }
  if (name === 'choose') selectEvidence(key);
  if (name === 'check-explanation') explain();
  save();
  const pending = page['travel-place'].value;
  render(name === 'read' && pending !== state.scene ? pending : '');
  focusUpdatedAction(name, key);
});

page['florence-picture'].addEventListener('error', () => {
  page['florence-picture'].removeAttribute('src');
  page['hero-credit'].hidden = true;
}, {once: true});
page['florence-picture'].src = florenceImage;
render();
