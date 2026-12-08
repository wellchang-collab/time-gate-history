(() => {
  "use strict";

  const publisher = "https://digitalmaster.knsh.com.tw/all/video/j/history.html";
  const crosswalk = "https://www.go100.com.tw/file/108_comparison_table/junior/";
  const terms = [
    {id: "7-up", label: "七年級上學期", edition: "113 上", theme: "臺灣｜從考古遺址到清帝國", reference: publisher,
      lessons: ["史前文化與原住民族", "大航海時代各方勢力在臺灣", "大航海時代臺灣原住民與外來者", "清帝國時期的行政治理", "清帝國時期的農商發展", "清帝國時期的社會與文化"]},
    {id: "7-down", label: "七年級下學期", edition: "113 下", theme: "臺灣｜殖民、戰後與民主", reference: publisher,
      lessons: ["日治時期的統治", "日治時期的經濟發展", "日治時期的社會與文化", "戰後臺灣的政治變遷", "戰後臺灣的兩岸關係與外交", "戰後臺灣的經濟與社會發展"]},
    {id: "8-up", label: "八年級上學期", edition: "114 上", theme: "東亞｜帝國、交流與晚清變局", reference: crosswalk + "8-1_comparison_history_114.pdf?v=20250901",
      lessons: ["商周至隋唐的國家與社會", "商周至隋唐的民族與文化", "宋元時期的民族互動", "明清帝國與天朝體制", "西力衝擊下的晚清變革", "晚清的社會文化變遷"]},
    {id: "8-down", label: "八年級下學期", edition: "114 下", theme: "東亞｜民國、戰爭與戰後區域", reference: crosswalk + "8-2_comparison_history_114.pdf?v=20260224",
      lessons: ["中華民國的早期發展", "舊傳統與新思潮", "現代國家的挑戰", "中日戰爭與國共內戰", "中華人民共和國的建立與發展", "當代東亞與東南亞的發展"]},
    {id: "9-up", label: "九年級上學期", edition: "115 上", theme: "世界｜古代文明到民主革命", reference: "https://www.efficient.com.tw/?product_id=2288&route=product%2Fproduct",
      lessons: ["西亞與非洲的古代文明", "古希臘與古羅馬的政治及文化", "普世宗教的起源與發展", "近代歐洲與多元世界", "近代歐洲的變革", "美國與法國的民主革命"]},
    {id: "9-down", label: "九年級下學期", edition: "115 下", theme: "世界｜民族國家、世界大戰與冷戰", reference: crosswalk + "9-2_comparison_history_114.pdf?v=20260224",
      note: "本冊遊戲依 108 課綱與康軒 114 九下公開章目製作，供 115 九下銜接使用。115 下正式章名、課次和頁碼待用書核對。",
      lessons: ["現代國家的建立", "帝國主義與第一次世界大戰", "戰間期與第二次世界大戰", "戰後世界的局勢"]}
  ];

  const locations = {
    taitung: ["臺東", "taiwan"],
    tainan: ["臺南", "taiwan"],
    taipei: ["臺北與淡水河流域", "taiwan"],
    taiwan: ["臺灣各地", "taiwan"],
    kaohsiung: ["高雄", "taiwan"],
    xianyang: ["咸陽", "east-asia"],
    changan: ["長安／洛陽", "east-asia"],
    luoyang: ["洛陽", "east-asia"],
    quanzhou: ["泉州", "east-asia"],
    nanjing: ["南京", "east-asia"],
    shanghai: ["上海", "east-asia"],
    wuchang: ["武昌", "east-asia"],
    beijing: ["北京", "east-asia"],
    xian: ["西安", "east-asia"],
    shenzhen: ["深圳", "east-asia"],
    asuka: ["飛鳥", "east-asia"],
    tokyo: ["江戶／東京", "east-asia"],
    korea: ["朝鮮半島", "east-asia"],
    bangkok: ["曼谷", "southeast-asia"],
    uruk: ["烏魯克", "west-asia"],
    medina: ["麥加與麥地那", "west-asia"],
    giza: ["吉薩", "africa"],
    ashoka: ["印度半島", "south-asia"],
    delhi: ["德里", "south-asia"],
    athens: ["雅典", "europe-americas"],
    rome: ["羅馬", "europe-americas"],
    milan: ["米蘭", "europe-americas"],
    clermont: ["法國克萊蒙與東地中海", "europe-americas"],
    verona: ["維羅納", "europe-americas"],
    italy: ["義大利半島", "europe-americas"],
    florence: ["佛羅倫斯", "europe-americas"],
    mainz: ["馬因茲", "europe-americas"],
    wittenberg: ["威登堡", "europe-americas"],
    padua: ["帕多瓦", "europe-americas"],
    paris: ["巴黎", "europe-americas"],
    caribbean: ["加勒比海", "europe-americas"],
    philadelphia: ["費城", "europe-americas"],
    darlington: ["斯托克頓與達靈頓", "europe-americas"],
    versailles: ["凡爾賽", "europe-americas"],
    berlin: ["柏林", "europe-americas"],
    sarajevo: ["塞拉耶佛", "europe-americas"],
    poland: ["波蘭", "europe-americas"],
    sanfrancisco: ["舊金山", "europe-americas"]
  };
  const regions = [
    ...window.historyRoutes.regions.map(region => region.id === "europe-americas" ? {...region, name: "歐洲與美洲"} : region),
    {id: "southeast-asia", name: "東南亞"}, {id: "south-asia", name: "南亞"},
    {id: "west-asia", name: "西亞"}, {id: "africa", name: "非洲"}
  ];
  const originalEvents = new Map(window.historyRoutes.events.map(event => [event.id, event]));
  const events = new Map();
  const sources = {};

  function add(references, incidents) {
    Object.assign(sources, references);
    for (const incident of incidents) {
      const [place, region] = locations[incident.site];
      const previous = originalEvents.get(incident.id);
      events.set(incident.id, {place, ...previous, region, ...incident});
    }
  }

  function label(item) {
    const term = terms.find(entry => entry.id === item.term);
    return term.label + "・第 " + item.lesson + " 課" + (item.supplementary ? "（補充事件）" : "");
  }

  window.timeGateCasebook = {terms, locations, regions, events, sources, add, label, checked: "2026-12-02"};

  add({}, [
    {id: "beinan", term: "7-up", lesson: 1, site: "taitung"},
    {id: "austronesian-roots", term: "7-up", lesson: 1, site: "taiwan"},
    {id: "tayouan", term: "7-up", lesson: 2, site: "tainan"},
    {id: "zeelandia", term: "7-up", lesson: 2, site: "tainan"},
    {id: "sinkang", term: "7-up", lesson: 3, site: "tainan"},
    {id: "middag-resistance", term: "7-up", lesson: 3, site: "taiwan"},
    {id: "qing-prefecture", term: "7-up", lesson: 4, site: "tainan"},
    {id: "qing-reform-1874", term: "7-up", lesson: 4, site: "taipei"},
    {id: "qing-waterways", term: "7-up", lesson: 5, site: "taiwan"},
    {id: "tea-port", term: "7-up", lesson: 5, site: "taipei"},
    {id: "longshan", term: "7-up", lesson: 6, site: "taipei"},
    {id: "qing-indigenous-change", term: "7-up", lesson: 6, site: "taiwan"},
    {id: "taiwan-1895", term: "7-down", lesson: 1, site: "taiwan"},
    {id: "wushe-1930", term: "7-down", lesson: 1, site: "taiwan"},
    {id: "rail-1908", term: "7-down", lesson: 2, site: "taiwan"},
    {id: "jianan-industry", term: "7-down", lesson: 2, site: "taiwan"},
    {id: "culture-association", term: "7-down", lesson: 3, site: "taipei"},
    {id: "modern-life-1930s", term: "7-down", lesson: 3, site: "taipei"},
    {id: "february-28", term: "7-down", lesson: 4, site: "taipei"},
    {id: "taiwan-martial-law", term: "7-down", lesson: 4, site: "taiwan"},
    {id: "first-presidential-election", term: "7-down", lesson: 4, site: "taiwan"},
    {id: "cross-strait-1987", term: "7-down", lesson: 5, site: "taiwan"},
    {id: "taiwan-diplomacy", term: "7-down", lesson: 5, site: "taiwan"},
    {id: "export-zone", term: "7-down", lesson: 6, site: "kaohsiung"},
    {id: "taiwan-multiculture", term: "7-down", lesson: 6, site: "taiwan"},
    {id: "qin-unification", term: "8-up", lesson: 1, site: "xianyang"},
    {id: "selection-system", term: "8-up", lesson: 1, site: "changan"},
    {id: "longmen", term: "8-up", lesson: 2, site: "luoyang"},
    {id: "taika", term: "8-up", lesson: 2, site: "asuka"},
    {id: "mongol-empire", term: "8-up", lesson: 3, site: "beijing"},
    {id: "quanzhou", term: "8-up", lesson: 3, site: "quanzhou"},
    {id: "zheng-he", term: "8-up", lesson: 4, site: "nanjing"},
    {id: "euclid-ming", term: "8-up", lesson: 4, site: "beijing"},
    {id: "nanjing-treaty", term: "8-up", lesson: 5, site: "nanjing"},
    {id: "late-qing-reform", term: "8-up", lesson: 5, site: "beijing"},
    {id: "shenbao", term: "8-up", lesson: 6, site: "shanghai"},
    {id: "qiu-jin", term: "8-up", lesson: 6, site: "shanghai"},
    {id: "wuchang", term: "8-down", lesson: 1, site: "wuchang"},
    {id: "beiyang-warlords", term: "8-down", lesson: 1, site: "beijing"},
    {id: "new-culture", term: "8-down", lesson: 2, site: "beijing"},
    {id: "may-fourth", term: "8-down", lesson: 2, site: "beijing"},
    {id: "nanjing-1928", term: "8-down", lesson: 3, site: "nanjing"},
    {id: "xian-incident", term: "8-down", lesson: 3, site: "xian"},
    {id: "marco-polo-bridge", term: "8-down", lesson: 4, site: "beijing"},
    {id: "civil-war-1949", term: "8-down", lesson: 4, site: "nanjing"},
    {id: "prc-mao", term: "8-down", lesson: 5, site: "beijing"},
    {id: "shenzhen", term: "8-down", lesson: 5, site: "shenzhen"},
    {id: "korea-war", term: "8-down", lesson: 6, site: "korea"},
    {id: "asean", term: "8-down", lesson: 6, site: "bangkok"},
    {id: "uruk", term: "9-up", lesson: 1, site: "uruk"},
    {id: "giza", term: "9-up", lesson: 1, site: "giza"},
    {id: "athenian-reforms", term: "9-up", lesson: 2, site: "athens"},
    {id: "twelve-tables", term: "9-up", lesson: 2, site: "rome"},
    {id: "ashoka", term: "9-up", lesson: 3, site: "ashoka"},
    {id: "milan-edict", term: "9-up", lesson: 3, site: "milan"},
    {id: "hijra", term: "9-up", lesson: 3, site: "medina"},
    {id: "crusades", term: "9-up", lesson: 3, site: "clermont", supplementary: true},
    {id: "dante", term: "9-up", lesson: 4, site: "italy"},
    {id: "petrarch", term: "9-up", lesson: 4, site: "verona"},
    {id: "florence-doors", term: "9-up", lesson: 4, site: "florence"},
    {id: "gutenberg", term: "9-up", lesson: 4, site: "mainz"},
    {id: "david", term: "9-up", lesson: 4, site: "florence"},
    {id: "caribbean-1492", term: "9-up", lesson: 4, site: "caribbean"},
    {id: "luther", term: "9-up", lesson: 5, site: "wittenberg"},
    {id: "galileo", term: "9-up", lesson: 5, site: "padua"},
    {id: "encyclopedie", term: "9-up", lesson: 5, site: "paris"},
    {id: "us-independence", term: "9-up", lesson: 6, site: "philadelphia"},
    {id: "bastille", term: "9-up", lesson: 6, site: "paris"}
  ]);
})();
