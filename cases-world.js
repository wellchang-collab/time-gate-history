window.timeGateCasebook.add({
  grainTablet: ["大都會藝術博物館｜分配大麥與小麥的泥板帳冊", "https://www.metmuseum.org/art/collection/search/327384"],
  maltTablet: ["大都會藝術博物館｜穀物與麥芽帳冊", "https://www.metmuseum.org/art/collection/search/327385"],
  pyramids: ["聯合國教科文組織世界遺產中心｜孟斐斯與金字塔墓地", "https://whc.unesco.org/en/list/86/"],
  athens: ["耶魯法學院阿瓦隆計畫｜《雅典政制》", "https://avalon.law.yale.edu/ancient/athe3.asp"],
  classical: ["大都會藝術博物館｜古希臘教學資源", "https://www.metmuseum.org/de/-/media/files/learn/for-educators/publications-for-educators/greek.pdf"],
  romanTables: ["耶魯法學院阿瓦隆計畫｜羅馬《十二表法》英譯", "https://avalon.law.yale.edu/ancient/twelve_tables.asp"],
  ashoka: ["聯合國教科文組織世界遺產中心｜阿育王石刻詔令資料", "https://whc.unesco.org/en/tentativelists/6803/"],
  christianity: ["聖安德魯斯大學神學百科｜基督教與希臘羅馬的信仰", "https://www.saet.ac.uk/Christianity/ChristianityandGraecoRomanPaganism"],
  hijra: ["大都會藝術博物館｜伊斯蘭教的起源", "https://www.metmuseum.org/essays/the-birth-of-islam"],
  taino: ["美國國會圖書館｜哥倫布與泰諾人", "https://www.loc.gov/exhibits/exploring-the-early-americas/columbus-and-the-taino"],
  atlantic1492: ["美國國會圖書館｜1492：旅程的延續", "https://www.loc.gov/exhibits/1492/"],
  declaration: ["美國國家檔案館｜《獨立宣言》原件與全文", "https://www.archives.gov/milestone-documents/declaration-of-independence"],
  usConstitution: ["美國國家檔案館｜美國憲法原件與全文", "https://www.archives.gov/founding-docs/constitution"],
  bastille: ["法國總統府｜巴士底堡與 7 月 14 日", "https://www.elysee.fr/en/french-presidency/bastille-day-14-july"],
  frenchRights: ["法國總統府｜《人權與公民權宣言》", "https://www.elysee.fr/en/french-presidency/the-declaration-of-the-rights-of-man-and-of-the-citizen"],
  industrialRail: ["英國國家鐵路博物館｜蒸汽機車與斯托克頓—達靈頓鐵路", "https://www.railwaymuseum.org.uk/sites/default/files/2024-06/Pages%20from%20LOCOMOTION%20report%20part%201.pdf"],
  unification: ["德國歷史研究院｜德意志帝國建立", "https://germanhistorydocs.org/en/forging-an-empire-bismarckian-germany-1866-1890/creation-of-the-german-empire-1866-1871"],
  berlinConference: ["美國國務院歷史辦公室｜1885 年柏林會議外交文件", "https://history.state.gov/historicaldocuments/frus1885/message"],
  colonialClaim: ["美國國務院歷史辦公室｜法國據柏林會議文件提出通知", "https://history.state.gov/historicaldocuments/frus1885/d283"],
  greatWar: ["英國帝國戰爭博物館｜第一次世界大戰展覽導覽", "https://www.iwm.org.uk/sites/default/files/files/2023-10/first_world_war_large_print_guide.pdf"],
  versailles: ["美國國務院歷史辦公室｜巴黎和會與凡爾賽條約", "https://history.state.gov/milestones/1914-1920/paris-peace"],
  poland: ["美國大屠殺紀念館｜1939 年德國入侵波蘭", "https://encyclopedia.ushmm.org/content/en/timeline-event/holocaust/1939-1941/german-invasion-of-poland"],
  unCharter: ["聯合國｜《聯合國憲章》", "https://www.un.org/en/about-us/un-charter/"],
  unConference: ["聯合國｜舊金山會議", "https://www.un.org/en/about-us/history-of-the-un/san-francisco-conference"],
  partition: ["英國國家檔案館｜英屬印度的分治", "https://www.nationalarchives.gov.uk/education/teaching-resources/partition-of-british-india/"],
  berlinWall: ["德國聯邦政府｜1989 年柏林圍牆開放", "https://www.bundesregierung.de/breg-en/service/the-day-the-berlin-wall-fell-in-november-1989-404490"]
}, [
  {
    id: "steam-rail", term: "9-down", lesson: 1, site: "darlington",
    scene: "蒸汽機車的煙在軌道上拉出長線。你的手錶攤開煤礦、鐵路與河港的示意圖，要你找出工業運輸的關聯。",
    clues: [
      ["通車的鐵路", "1825 年斯托克頓與達靈頓鐵路開通，蒸汽機車在開通日牽引列車。", "industrialRail"],
      ["運煤需要交通", "鐵路將礦區與對外運輸的地點連起來，方便煤炭及其他物資運送。", "industrialRail"],
      ["蒸汽力擴大用途", "蒸汽動力可用於鐵道運輸，為運輸速度、容量與可及範圍的變化提供條件。", "industrialRail"]
    ],
    prompt: "哪個推論比較貼近鐵路開通的經濟影響？",
    choices: ["煤礦與市場連接改善，有助能源和貨物更有效率地流動。", "鐵路通車表示所有生產都回到家庭作坊。", "機車只影響司機，和原料供應或市場沒有關係。"],
    answer: "技術改變可透過交通與市場影響工業。比較臺灣縱貫鐵路時，也可以問兩地的興建目的和受益者有何差異。"
  },
  {
    id: "german-unification", term: "9-down", lesson: 1, site: "versailles", year: 1871, date: "1871 年 1 月 18 日",
    title: "德意志帝國建立｜為什麼在法國的宮殿宣布？", place: "法國・凡爾賽",
    hook: "國家的建立，一定只在自己首都發生嗎？",
    scene: "你站在凡爾賽宮的鏡廳外。手錶標出德意志各邦和法國的地圖，問你德意志統一為何留下凡爾賽這個座標。",
    clues: [
      ["普魯士居於主導", "普魯士擴大影響，北德諸邦組成北德意志邦聯。", "unification"],
      ["戰爭改變各邦關係", "1870 年普法戰爭爆發。若干南德邦國在戰爭與協商的背景下同意加入新帝國。", "unification"],
      ["凡爾賽宣告", "1871 年，德意志帝國在法國凡爾賽宮宣告成立，普魯士國王成為德意志皇帝。", "unification"]
    ],
    order: true, prompt: "從各邦組織到戰爭再到宣布建國，排出發展先後。",
    answer: "德意志統一涉及邦國政治、協商與戰爭。凡爾賽的位置本身也說明統一和與法國的關係密不可分。"
  },
  {
    id: "berlin-conference", term: "9-down", lesson: 2, site: "berlin", year: 1884, date: "1884–1885 年",
    title: "柏林會議｜誰能在非洲版圖上作決定？", place: "德意志帝國・柏林",
    hook: "文件談到非洲領土，在會議桌上有哪些人的聲音？",
    scene: "會議桌上只有參會國的席位標記。手錶顯示地圖上還有許多非洲政權與社群，你要查誰制定規則、誰承擔影響。",
    clues: [
      ["在柏林談非洲", "1884–1885 年，多國列強在柏林談判非洲部分區域的通商、航行與殖民主張。非洲政權未以代表身分參與會議。", "berlinConference"],
      ["通知其他列強", "總議定書中的安排包括對新的沿海占領或保護關係通知其他締約國。", "berlinConference"],
      ["文件走出會場", "外交文書可見法國在會後援引議定書，通知其他國家它所宣稱的西非權力。各列強後來又以協定和征服擴張。", "colonialClaim"]
    ],
    prompt: "哪句話能同時解釋會議的作用與侷限？",
    choices: ["會議規範列強主張的部分程序，殖民擴張仍在之後逐步進行，受影響的非洲政權沒有會議代表。", "非洲所有邊界在會議當日由非洲各國投票確定。", "文件中的每個地名都屬歐洲，與非洲沿岸的擴張無關。"],
    answer: "今天的邊界不能只由單一會議解釋。追蹤會後的協定和在地抵抗，才能進一步理解權力如何實際改變。"
  },
  {
    id: "sarajevo", term: "9-down", lesson: 2, site: "sarajevo", year: 1914, date: "1914 年 6 月 28 日起",
    title: "塞拉耶佛｜一場事件為什麼引出世界大戰？", place: "奧匈帝國・塞拉耶佛",
    hook: "如果只知道一件刺殺事件，能不能解釋各國為何參戰？",
    scene: "一則消息透過電報傳到各國首都。手錶請你用三張卡還原既有外交危機、直接觸發與各國參戰。",
    clues: [
      ["長期緊張的歐洲", "列強之間有帝國競爭、軍事準備與聯盟安排。巴爾幹民族與政治問題也長期牽動外交。", "greatWar"],
      ["直接危機", "1914 年 6 月，奧匈帝國皇位繼承人在塞拉耶佛遇刺，危機隨即擴大。", "greatWar"],
      ["各國陸續投入", "奧匈對塞爾維亞宣戰後，其他國家相繼採取動員、宣戰或參戰等行動，戰事擴大。", "greatWar"]
    ],
    order: true, prompt: "依序放回長期局勢、直接危機與戰事擴大的紀錄。",
    answer: "刺殺引發危機，聯盟、帝國競爭、各國選擇和外交失敗讓危機升級。可以接著追查戰後的國際安排。"
  },
  {
    id: "versailles-1919", term: "9-down", lesson: 2, site: "versailles", year: 1919,
    title: "凡爾賽條約｜戰後的決定傳到了哪裡？", place: "法國・凡爾賽與巴黎和會",
    hook: "和會上一次關於海外權益的決定，如何影響東亞？",
    scene: "手錶把 1871 年建國儀式與 1919 年簽約座標重疊。這次要追蹤的不只歐洲國境，還有傳回北京的消息。",
    clues: [
      ["一戰後的談判", "1919 年各國在巴黎和會協商戰後安排，對德和約於凡爾賽簽署。", "versailles"],
      ["新的國際組織", "國際聯盟盟約納入凡爾賽條約，以跨國協作處理戰後秩序。", "versailles"],
      ["山東權益引起反對", "和會決定將德國在山東的權益移給日本，引發中國的強烈反對與五四運動。", "mayFourth"]
    ],
    prompt: "哪條路線最能解釋和會的跨區影響？",
    choices: ["巴黎和會處理山東權益，消息傳到北京後引起抗議。", "凡爾賽條約只影響凡爾賽宮一棟建築。", "五四運動發生後，1914 年一戰才爆發。"],
    answer: "戰後國際安排能跨越地區，影響未能左右談判結果的人。沿北京座標，可以看見地方如何回應。"
  },
  {
    id: "poland-1939", term: "9-down", lesson: 3, site: "poland", year: 1939, date: "1939 年 9 月",
    title: "波蘭 1939｜歐洲戰事怎麼擴大？", place: "歐洲・波蘭",
    hook: "哪一張史料是長期背景，哪一張能指出歐洲戰事爆發的轉折？",
    scene: "檔案桌有三則日期相近的紀錄。手錶請你判斷，為什麼研究戰爭爆發時要分辨地區和日期。",
    clues: [
      ["入侵之前", "1930 年代納粹德國擴張，在出兵波蘭前，與蘇聯簽下互不侵犯條約和秘密議定安排。", "poland"],
      ["德國入侵波蘭", "1939 年 9 月 1 日德國入侵波蘭。歐洲的第二次世界大戰由此爆發。", "poland"],
      ["他國參戰與占領", "英國、法國對德宣戰。9 月稍後，蘇軍也由東側進入波蘭。", "poland"]
    ],
    order: true, prompt: "把戰事擴大前後的檔案排回時間，先辨認歐洲的轉折。",
    answer: "1939 年是歐洲戰事的關鍵節點。跨到東亞的 1937 年，會看到該區的中日戰爭已先擴大，全球戰事有多條時間線。"
  },
  {
    id: "un-charter", term: "9-down", lesson: 4, site: "sanfrancisco", year: 1945,
    title: "聯合國憲章｜戰後怎樣避免重蹈覆轍？", place: "美國・舊金山",
    hook: "戰爭將結束時，新的國際組織設計了哪些共同規則？",
    scene: "舊金山會議的文件寫著和平、安全與合作。手錶請你查清「簽署」「生效」和「組織如何行動」三件事。",
    clues: [
      ["會議與簽署", "1945 年各國代表在舊金山開會，簽署《聯合國憲章》。", "unConference"],
      ["憲章生效", "憲章於 1945 年 10 月 24 日生效，聯合國正式成立。", "unCharter"],
      ["和平與共同機構", "憲章以維護國際和平、安全與合作為宗旨，並規定安全理事會等機構的職權。", "unCharter"]
    ],
    prompt: "文件最能證明各國在做哪一種改變？",
    choices: ["以憲章建立組織及處理國際問題的共同程序。", "國家一簽字就放棄所有不同的外交利益。", "聯合國成立當天，世界各地的衝突已全數解決。"],
    answer: "建立組織提供談判和採取行動的程序。要判斷如何運作，可再查聯合國介入不同事件時的紀錄。"
  },
  {
    id: "india-partition", term: "9-down", lesson: 4, site: "delhi", year: 1947,
    title: "英屬印度的分治｜獨立為什麼也帶來遷徙？", place: "南亞・印度與巴基斯坦",
    hook: "同一天是新國家的開端，為什麼有人必須離開家？",
    scene: "時空門另一端，桌上的地圖多出新線條。手錶收到法律文件和遷徙資料，請你分別讀出國家與居民的變化。",
    clues: [
      ["殖民統治結束", "1947 年英國殖民統治結束。原英屬印度的主要區域分成印度與巴基斯坦兩個獨立國家。", "partition"],
      ["新邊界同時出現", "分治劃出新的邊界。不同宗教群體與地方社群分布複雜，邊界並不等於清楚分開所有人。", "partition"],
      ["遷徙與暴力", "分治期間和之後發生大規模人口移動及群體暴力，許多家庭被迫離家。", "partition"]
    ],
    prompt: "哪一句能同時說明去殖民化與居民的經歷？",
    choices: ["獨立結束英國殖民統治，新邊界和暴力亦使許多人面對遷徙。", "新國家一成立，原先所有居民都立刻安居原處。", "分治劃界只改了地圖顏色，和居民的生活無關。"],
    answer: "去殖民化涉及政治自主，也會影響邊界、社群和家庭。搭配居民見證，可看見國家文件未能呈現的經驗。"
  },
  {
    id: "berlin-wall", term: "9-down", lesson: 4, site: "berlin",
    scene: "同一座柏林，分隔城市的關卡外已經擠滿人。手錶請你從長期變局和當晚的消息，找出圍牆開放的經過。",
    clues: [
      ["城市被分隔", "1961 年東德築起柏林圍牆，分隔東、西柏林，民眾通行受嚴格限制。", "berlinWall"],
      ["改革訴求增加", "1989 年東德的抗議和要求改革持續增加，政府開始面對放寬旅行的壓力。", "berlinWall"],
      ["當晚邊界開放", "11 月 9 日，新的旅行規定在記者會上發布。民眾湧向關卡，部分關卡守衛最後開放通行。", "berlinWall"]
    ],
    order: true, prompt: "排出分隔、改革壓力與關卡開放三個環節。",
    answer: "開放既受長期改革壓力影響，也有當晚發布、民眾聚集和守衛採取行動的直接轉折。"
  }
]);
