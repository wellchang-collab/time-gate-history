window.timeGateCasebook.add({
  qin: ["大都會藝術博物館｜秦朝與制度統一", "https://www.metmuseum.org/essays/qin-dynasty-221-206-b-c"],
  longmen: ["聯合國教科文組織世界遺產中心｜龍門石窟", "https://whc.unesco.org/en/list/1003"],
  silkRoads: ["聯合國教科文組織世界遺產中心｜絲路長安－天山廊道", "https://whc.unesco.org/en/list/1442"],
  quanzhou: ["聯合國教科文組織世界遺產中心｜宋元泉州的世界海洋商貿", "https://whc.unesco.org/zh/list/1561"],
  maritimeOffice: ["泉州市政府｜泉州市舶司遺址", "https://www.quanzhou.gov.cn/gastronomy/en/about/unesco-heritage/202412/t20241228_3123995.htm"],
  zheng: ["美國國會圖書館典藏｜明代海外航行研究", "https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/20/71/93/50/2020719350/2020719350.pdf"],
  geometry: ["《清華學報》｜徐光啟與利瑪竇的數學交流", "https://thjcs.site.nthu.edu.tw/var/file/452/1452/img/1301/THJCS383-3.pdf"],
  nanjingTreaty: ["英國國家陸軍博物館｜第一次鴉片戰爭", "https://www.nam.ac.uk/explore/first-china-war-1839-1842"],
  shenbao: ["文化部國家文化記憶庫｜《上海申報》藏品", "https://tcmb.culture.tw/zh-tw/detail?id=144000001530&indexCode=MOCCOLLECTIONS"],
  shenbaoLibrary: ["香港都會大學圖書館｜《申報》資料庫指南", "https://libguides.lib.hkmu.edu.hk/newsarticles/database-guide-shenbao"],
  taika: ["哥倫比亞大學亞洲教育資源｜大化改新詔書節錄", "https://afe.easia.columbia.edu/main_pop/ps/ps_japan-taika.htm"],
  edo: ["日本國立國會圖書館典藏｜江戶時代概說", "https://dl.ndl.go.jp/view/prepareDownload?itemId=info%3Andljp%2Fpid%2F14579796"],
  meiji: ["日本國立國會圖書館｜《五條誓文》與政治改革", "https://www.ndl.go.jp/modern/e/cha1/index.html"],
  wuchang: ["新加坡國家文物局｜辛亥革命展覽", "https://www.nhb.gov.sg/~/media/nhb/files/media/releases/new%20releases/media%20release%20special%20exhibition%20on%201911%20revolution%20launched%20in%20commemoration%20of%20sun%20yat%20sens%20150th%20birth%20anniversary.pdf"],
  mayFourth: ["哥倫比亞大學亞洲教育資源｜五四運動前後", "https://www-1.gsb.columbia.edu/special/china_1750_mayfourth.htm"],
  northernExpedition: ["夏威夷大學出版社｜1926–1928 北伐研究", "https://www.jstor.org/stable/j.ctv9zck3k"],
  chinaStudy: ["美國國會圖書館｜中國國別研究", "https://tile.loc.gov/storage-services/master/frd/frdcstdy/ch/chinacountrystud00word/chinacountrystud00word.pdf"],
  bridge: ["美國國務院歷史辦公室｜1937 年華北事件外交電報", "https://history.state.gov/historicaldocuments/frus1937v03/d484"],
  civilWar: ["美國國務院歷史辦公室｜1949 年中國革命", "https://history.state.gov/milestones/1945-1952/chinese-rev"],
  shenzhen: ["世界銀行｜中國經濟特區與產業聚落研究", "https://documents1.worldbank.org/curated/en/310891468018256346/pdf/wps5583.pdf"],
  koreanArmistice: ["美國國家檔案館｜1953 年朝鮮停戰協定", "https://www.archives.gov/milestone-documents/armistice-agreement-restoration-south-korean-state"],
  koreanWar: ["美國國家檔案館｜韓戰爆發與國際介入", "https://www.archives.gov/education/lessons/korean-conflict"],
  bangkok: ["東南亞國家協會｜創始國與《曼谷宣言》", "https://asean.org/the-founding-of-asean/"]
}, [
  {
    id: "edo", term: "8-up", lesson: 4, site: "tokyo",
    scene: "江戶城周圍聚集各藩的使者。手錶請你為三種身分分配權力，才能看懂這座城市正在形成的政治秩序。",
    clues: [
      ["任命將軍", "1603 年，德川家康獲天皇任命為征夷大將軍。", "edo"],
      ["幕府的政治中心", "德川家康以江戶為據點建立幕府，德川家的將軍在江戶掌握重要政務。", "edo"],
      ["大名的領地", "各藩由各自大名治理，仍受幕府安排與約束。", "edo"]
    ],
    prompt: "收到藩內日常治理文書，哪種身分最直接負責處理？",
    choices: ["治理該藩的大名及藩內官員。", "海外航線的明朝船隊。", "在京都的天皇親自處理每一藩的所有行政。"],
    answer: "理解幕藩體制，要分辨朝廷、幕府與各藩。江戶的幕府及地方大名在不同層級上行使權力。"
  },
  {
    id: "meiji", term: "8-up", lesson: 5, site: "tokyo",
    scene: "手錶回到江戶所在的城市，將新政權文件和舊幕府的權力分布疊在一起。你要找出一份宣示新治理方向的文本。",
    clues: [
      ["江戶幕府的權力", "幕府長期以江戶為政治中心，由將軍掌握政務，各藩有大名治理。", "edo"],
      ["宣示新方向", "1868 年的《五條誓文》提出使重大事務經過公開討論等方針。", "meiji"],
      ["改革逐步推行", "明治新政府成立後，中央與地方制度陸續改革。舊江戶也改稱東京。", "meiji"]
    ],
    prompt: "從《五條誓文》可以直接判斷什麼？",
    choices: ["新政府宣告重大事務的決策方向包含廣泛商議。", "1868 年所有居民立即取得同等政治權利。", "誓文證明德川幕府仍在江戶掌握新政府的一切決策。"],
    answer: "《五條誓文》呈現改革方向。把它和幕府的行政資料比較，可以看見同一政治中心的權力安排如何變化。"
  }
]);
