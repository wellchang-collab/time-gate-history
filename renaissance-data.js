window.renaissanceCourse = {
  checked: "2026-11-19",
  escapeRooms: {
    david: {
      fragments: [
        ["佛羅倫斯的條件", ["origin"]],
        ["以人為本", ["art", "humanism", "literature"]],
        ["方法與變革", ["printing", "reform", "science", "enlightenment", "report"]]
      ]
    },
    dante: {
      fragments: [["方言手稿", ["literature"]], ["讀者的線索", ["puzzle"]]],
      puzzle: {
        prompt: "《神曲》讓古羅馬詩人維吉爾登場，整部作品又使用托斯卡尼俗語。哪個說法能同時解釋這兩條線索？",
        options: [
          ["latin", "古羅馬人物登場，表示讀者必須懂拉丁文。"],
          ["readers", "作者把古典人物寫進新故事，讓熟悉當地方言的人能讀這部作品。"],
          ["daily", "作者只寫了身邊的日常生活，因此使用當地方言。"]
        ],
        answer: "readers",
        hint: "再讀《神曲》的史料卡。維吉爾的身分與但丁寫作的語言，各能說明什麼？",
        explanation: "同一部作品可以借用古典人物，也可以用當地讀者熟悉的語言寫成。"
      }
    },
    petrarch: {
      fragments: [["古典書信", ["humanism"]], ["自己的判斷", ["puzzle"]]],
      puzzle: {
        prompt: "你收到兩封對同一事件說法不同的古信。哪種處理方式最像彼特拉克讀西塞羅的方法？",
        options: [
          ["oldest", "只抄年代最早的一封，照它的結論回答。"],
          ["modern", "只用今天的想法評斷，省略原信的內容。"],
          ["compare", "比對信中的說法與作者的行動，引用信件內容說明自己的判斷。"]
        ],
        answer: "compare",
        hint: "彼特拉克讀完書信後，留意了西塞羅所說的道德和實際行動。",
        explanation: "重讀原文、檢查作者的言行，再提出有理由的判斷，是你從這封信找到的方法。"
      }
    },
    "florence-doors": {
      fragments: [["城市的資源", ["origin"]], ["行會的委託", ["puzzle"]]],
      puzzle: {
        prompt: "要找出商業團體直接支持公共藝術的證據，你會把哪張史料卡交給隊友？",
        options: [
          ["doors", "1401 年的銅門委託。布商行會主辦洗禮堂的藝術競賽。"],
          ["trade", "布匹、商路與銀行。佛羅倫斯出現有財力的商人與銀行家。"],
          ["exchange", "希臘文怎麼來到佛羅倫斯？拜占庭學者到義大利教授希臘文。"]
        ],
        answer: "doors",
        hint: "找同時說明「誰出面委託」和「具體委託什麼」的史料卡。",
        explanation: "銅門委託記載了主辦者和作品，能把行會的財力與公共藝術直接連起來。"
      }
    },
    gutenberg: {
      fragments: [["排印的順序", ["printing"]], ["跨城的副本", ["puzzle"]]],
      puzzle: {
        prompt: "一本用當地方言寫的作品，經印刷後被送到別城。哪個說法對應了語言與印刷各自的作用？",
        options: [
          ["press", "印刷決定讀者看不看得懂，語言決定副本的數量。"],
          ["both", "熟悉的語言使讀者看得懂，同版多印使更多地方拿得到。"],
          ["type", "只要活字排成一頁，各地讀者就能讀懂同一種語言。"]
        ],
        answer: "both",
        hint: "回看《神曲》怎麼跨城流通。分別找出什麼影響理解、什麼影響書的數量。",
        explanation: "讀得懂與拿得到是兩件事。方言寫作與印刷流通一起改變了作品能接觸的讀者。"
      }
    },
    luther: {
      fragments: [["爭議與工具", ["reform"]], ["事件的先後", ["puzzle"]]],
      puzzle: {
        prompt: "把贖罪券之爭和德文《新約》放回時間軸。哪項敘述同時符合兩張史料上的年代和用途？",
        options: [
          ["first", "德文《新約》先出版，才出現《九十五條論綱》。"],
          ["same", "兩件事都發生在 1517 年，兩份文件都在翻譯經文。"],
          ["order", "先有贖罪券爭議，後來的德文印本讓能讀德文的人更容易接觸經文。"]
        ],
        answer: "order",
        hint: "比對兩張卡的 1517 年與 1522 年，再看哪個文件用來討論爭議、哪個用來譯經。",
        explanation: "1517 年的論綱引起辯論，1522 年出版的德文《新約》擴大了經文的讀者。兩者各有作用。"
      }
    },
    galileo: {
      fragments: [["木星旁的光點", ["science"]], ["可核對的紀錄", ["puzzle"]]],
      puzzle: {
        prompt: "隊友想核對光點是否在木星周圍移動。哪份觀察資料最有用？",
        options: [
          ["nights", "附上各晚的日期，依序畫出木星與光點的相對位置。"],
          ["single", "只保留光線最亮的一晚，放大這一張圖。"],
          ["conclusion", "只交出結論，請隊友憑記憶找出觀看過的夜晚。"]
        ],
        answer: "nights",
        hint: "回看三個觀察夜晚。想想別人要怎麼查出光點的位置確實發生變化。",
        explanation: "保存連續的、有日期的位置紀錄，別人就能比較變化，並檢查推論是否合理。"
      }
    },
    encyclopedie: {
      fragments: [["公開討論的知識", ["enlightenment"]], ["檢查制度的證據", ["puzzle"]]],
      puzzle: {
        prompt: "一個假想的城鎮由同一群人訂規則、執行和判定爭議。哪一項最能把兩張啟蒙史料的做法用在這裡？",
        options: [
          ["copy", "找一部最有名的古書，直接按書裡的制度管理。"],
          ["private", "由掌權的人決定改革，事後才通知民眾。"],
          ["evidence", "整理可查證的案例供居民討論，評估分開制定、執行與裁判權力的做法。"]
        ],
        answer: "evidence",
        hint: "把《百科全書》的知識公開，與《論法的精神》對權力集中的提問放在一起看。",
        explanation: "用可比較的材料公開討論，再用理由檢查制度的安排，是兩張史料提供的做法。"
      }
    }
  },
  sources: {
    scope: ["九上公開課程對照目錄", "https://www.ehanlin.com.tw/products/course/list.html?salesPlan=y105_g9_s1_so_et&version=%E5%BA%B7%E8%BB%92"],
    met: ["大都會藝術博物館｜佛羅倫斯與義大利中部，1400–1600", "https://www.metmuseum.org/zh/toah/ht/08/eustc"],
    doors: ["佛羅倫斯大教堂工程處｜洗禮堂北門館藏與競賽", "https://catalogo.duomo.firenze.it/operedarte/3618"],
    byzantium: ["大都會藝術博物館｜巴爾幹與拜占庭學者交流年表", "https://artistproject.metmuseum.org/toah/ht/08/eusb.html"],
    petrarch: ["倫敦大學瓦爾堡研究院｜彼特拉克致西塞羅書信選", "https://resources.warburg.sas.ac.uk/pdf/enh202b2446920.pdf"],
    humanism: ["美國國會圖書館｜梵蒂岡圖書館與人文主義", "https://www.loc.gov/exhibits/vatican/humanism.html"],
    david: ["佛羅倫斯學院美術館｜米開朗基羅《大衛像》", "https://www.galleriaaccademiafirenze.it/en/artworks/david-michelangelo/"],
    move: ["佛羅倫斯大教堂工程處｜《大衛像》的搬運與落點", "https://duomo.firenze.it/en/opera-magazine/post/4458/a-giant-on-the-move-michelangelo-s-david-part-2"],
    council: ["哥倫比亞大學｜《大衛像》選址會議史料選讀", "https://projects.mcah.columbia.edu/arthumanities/pdfs/arthum_michel_reader.pdf"],
    athens: ["梵蒂岡博物館｜拉斐爾《雅典學院》", "https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/stanze-di-raffaello/stanza-della-segnatura/scuola-di-atene.html"],
    room: ["梵蒂岡博物館｜簽字廳的兩面壁畫", "https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/stanze-di-raffaello/stanza-della-segnatura/stanza-della-segnatura.html"],
    bible: ["美國國會圖書館｜馬因茲《古騰堡聖經》指南", "https://guides.loc.gov/gutenberg"],
    bibleScan: ["美國國會圖書館｜《古騰堡聖經》原書影像", "https://www.loc.gov/item/2021666734/"],
    printHistory: ["美國國會圖書館｜印刷聖經與活字印刷", "https://www.loc.gov/exhibits/bibles/interactives/gutenberg/index.html"],
    dante: ["美國國會圖書館｜1481 年佛羅倫斯版但丁《神曲》", "https://www.loc.gov/item/2021667068/"],
    canto: ["普林斯頓大學但丁計畫｜《神曲》〈地獄篇〉原文", "https://dante.princeton.edu/cgi-bin/dante/campuscgi/mpb/GetCantoSection.pl?INP_LEN=7&INP_POEM=Inf&INP_SECT=1&INP_START=1&LANG=2"],
    canzoniere: ["曼徹斯特大學圖書館｜彼特拉克《歌集》手稿", "https://www.digitalcollections.manchester.ac.uk/view/MS-ITALIAN-00001/309"],
    decameron: ["布朗大學｜薄伽丘《十日談》原文與背景", "https://cds.lib.brown.edu/cds-project/decameron-web"],
    hamlet: ["福爾傑莎士比亞圖書館｜《哈姆雷特》與 1603 年初版", "https://www.folger.edu/explore/shakespeares-works/hamlet/"],
    hamletSpeech: ["福爾傑莎士比亞圖書館｜《哈姆雷特》第三幕第一景", "https://www.folger.edu/explore/shakespeares-works/hamlet/read/3/1/"],
    quixote: ["西班牙國家圖書館｜《唐吉訶德》1605 年馬德里初版", "https://cervantes.bne.es/es/exposicion/obras/ingenioso-hidalgo-don-quijote-mancha"],
    quixoteText: ["米格爾・德・塞萬提斯數位圖書館｜《唐吉訶德》第一章原文", "https://www.cervantesvirtual.com/obra-visor/el-ingenioso-hidalgo-don-quijote-de-la-mancha--10/html/fefcf8b4-82b1-11df-acc7-002185ce6064_28.html"],
    erasmus: ["加州大學洛杉磯分校克拉克圖書館｜伊拉斯謨 1516 年《新約》", "https://clarklibrary.ucla.edu/collections/tudor/chrzanowski/title-list/1516b/"],
    theses: ["德國歷史研究院｜1517 年路德《九十五條論綱》", "https://germanhistorydocs.org/en/from-the-reformations-to-the-thirty-years-war-1500-1648/martin-luther-ninety-five-theses-october-31-1517"],
    luther: ["芝加哥路德宗神學院圖書館｜1522 年德文《新約》", "https://gruber.lstc.edu/luthers_bible/1522.php"],
    copernicusBook: ["牛津大學科學史博物館｜1543 年《天體運行論》", "https://www.mhs.ox.ac.uk/exhibits/the-renaissance-in-astronomy/objects/15-copernicus-de-revolutionibus-orbium-coelestium-1543/index.html"],
    copernicus: ["達特茅斯學院｜《天體運行論》序文英譯", "https://math.dartmouth.edu/~matc/Readers/renaissance.astro/1.1.Revol.html"],
    galileo: ["Linda Hall 圖書館｜伽利略《星際信使》原書與觀察圖", "https://www.lindahall.org/experience/digital-exhibitions/sun-in-early-modernity/01-the-copernican-revolution/sidereus-nuncius/"],
    encyclopedia: ["麻省理工學院圖書館｜狄德羅、達朗貝爾《百科全書》", "https://libraries.mit.edu/exhibits/diderots-encyclopedia-exhibit-preview/introduction/"],
    discourse: ["芝加哥大學 ARTFL｜1751 年《百科全書》序言", "https://encyclopedie.uchicago.edu/front-matter/Discours%20Pr%C3%A9liminaire"],
    laws: ["瑞士數位古籍 e-rara｜孟德斯鳩 1748 年《論法的精神》初版", "https://www.e-rara.ch/gep_r/doi/10.3931/e-rara-86341"],
    powers: ["Liberty Fund 原文集｜《論法的精神》第十一卷第六章", "https://files.libertyfund.org/files/2535/Montesquieu_England1748.pdf"]
  },
  chapters: [
    {
      title: "街頭搬運",
      steps: [
        {
          id: "overview",
          label: "觀看開場影片",
          coordinate: "1504 年 5 月｜佛羅倫斯街道",
          nextLabel: "前往佛羅倫斯查訪贊助者",
          nextGuide: "影片留下了兩個可能的目的地。先查雕像為什麼能在這裡誕生。把手錶調到 1401 年，從一扇銅門找出誰能出資支持藝術創作。"
        }
      ]
    },
    {
      title: "佛羅倫斯的贊助者",
      steps: [
        {
          id: "origin",
          label: "商人與銅門競賽",
          nextLabel: "走進米開朗基羅的工坊",
          nextGuide: "商人和行會的財力給了藝術家創作的機會。回到《大衛像》完工的年代，看看藝術家如何表現故事裡的人。"
        }
      ]
    },
    {
      title: "雕刻工坊與人文主義",
      steps: [
        {
          id: "art",
          label: "雕像的姿勢與神情",
          nextLabel: "追查一封寫給古人的信",
          nextGuide: "你已經用雕像的姿態和神情推想人物的處境。再往前跳，看看人文學者怎麼從古典書信練習判斷人的選擇。"
        },
        {
          id: "humanism",
          label: "彼特拉克的書信",
          nextLabel: "走進方言文學",
          nextGuide: "學者從古典作品學習，也用自己的理由評估古人的行動。作家又會用什麼語言來寫當時人們的感受和選擇？"
        }
      ]
    },
    {
      title: "從文學走到書坊",
      steps: [
        {
          id: "literature",
          label: "讀者熟悉的語言",
          nextLabel: "到書坊追查作品如何傳開",
          nextGuide: "地方語言讓熟悉這些語言的人能接近作品。下一次跳躍要找的是，一本書怎麼到更多城市的讀者手上。"
        },
        {
          id: "printing",
          label: "印刷和書籍流通",
          nextLabel: "追蹤一本德文《新約》",
          nextGuide: "學者整理原文，書坊能把同一本書印給更多讀者。當印出來的是人們讀得懂的經文，信仰討論會有什麼改變？"
        }
      ]
    },
    {
      title: "近代歐洲的變革",
      steps: [
        {
          id: "reform",
          label: "宗教改革",
          nextLabel: "去看伽利略的觀察紀錄",
          nextGuide: "你剛查到路德如何參考原文，以及德文譯本怎麼擴大閱讀。接下來看研究自然的人，如何用觀察檢查既有的解釋。"
        },
        {
          id: "science",
          label: "科學革命",
          nextLabel: "追查人們如何檢討制度",
          nextGuide: "天文學家把觀察和理由拿給別人核對。再往後看，人們如何公開分享知識、用理由討論政治制度。"
        },
        {
          id: "enlightenment",
          label: "啟蒙運動",
          nextLabel: "比較三場變革的證據",
          nextGuide: "把讀經、觀察自然與討論政治放在一起，找出哪些做法延續了下來，以及每場變革各有哪些推動條件。"
        },
        {
          id: "impact",
          label: "比較影響與條件",
          coordinate: "15 至 18 世紀｜歐洲",
          nextLabel: "回到大衛像前",
          nextGuide: "你已追查過人們如何閱讀、觀察和判斷。帶著這些線索回到 1504 年的佛羅倫斯，看看工人最後把雕像運到哪裡。"
        }
      ]
    },
    {
      title: "回到大衛像前",
      steps: [
        {
          id: "finale",
          label: "揭曉雕像的落點",
          coordinate: "1504 年 5 月｜佛羅倫斯市政廳前",
          nextLabel: "打開我的調查紀錄",
          nextGuide: "回想你在哪一幕找到委託、人物的處境或印刷的證據。用這些線索說明，這尊雕像和它所處的時代有什麼關係。"
        },
        {
          id: "report",
          label: "撰寫調查紀錄",
          coordinate: "佛羅倫斯市政廳前｜整理證據"
        }
      ]
    }
  ],
  davidViews: [
    {
      id: "person",
      label: "人的處境",
      question: "面對比自己強的對手，大衛在準備什麼？",
      detail: "看他轉向一側的頭、專注的眼神和手握的投石帶。從人的處境出發，你會用哪個細節推想他出手前的心情或打算？",
      sources: ["david"]
    },
    {
      id: "story",
      label: "宗教故事",
      question: "大教堂為什麼委託雕刻大衛？",
      detail: "大衛是《聖經》中以投石擊倒歌利亞的人。這尊雕像原為佛羅倫斯大教堂雕製，也讓人想起這個信仰故事。",
      sources: ["david"]
    },
    {
      id: "city",
      label: "城市的意義",
      question: "同一尊雕像，搬到市政廳前有了什麼新意義？",
      detail: "大衛敢迎戰強敵的形象，成為佛羅倫斯人捍衛城市自由的象徵。把雕像放在市政廳前，也讓公共藝術成為城市表達自己重視什麼的一種方式。",
      sources: ["move", "council"]
    }
  ],
  stations: [
    {
      id: "origin",
      unit: "4-1 文藝復興",
      theme: "背景與起點",
      year: "1401 年",
      place: "義大利半島 · 佛羅倫斯",
      century: "15 世紀",
      title: "商人為何要辦藝術競賽？",
      lead: "為了追查《大衛像》在哪種城市環境中誕生，我們回到一個世紀前的佛羅倫斯。洗禮堂需要一扇銅門。找出誰能出資，學者和藝術家又能在哪裡取得靈感。",
      clues: [
        {
          id: "trade",
          title: "布匹、商路與銀行",
          note: "商業與金融讓佛羅倫斯的商人、行會與銀行家能累積財富。15 世紀的美第奇家族經營銀行，也資助學者和藝術家。義大利半島有多個政治中心，佛羅倫斯、威尼斯與羅馬等地各有文化網絡，城市可以用建築與作品展現自己的地位。",
          sources: ["met"]
        },
        {
          id: "doors",
          title: "1401 年的銅門委託",
          note: "佛羅倫斯的卡利馬拉布商行會舉辦洗禮堂銅門競賽。藝術家必須用青銅呈現《聖經》故事。展出的北門由吉貝爾蒂在 1403 至 1424 年間完成。行會的財力讓大規模的公共藝術有機會實現。",
          sources: ["doors"]
        },
        {
          id: "exchange",
          title: "希臘文怎麼來到佛羅倫斯？",
          note: "1390 年代，拜占庭學者已到義大利教希臘文、翻譯古典作品。義大利對希臘羅馬遺址、手稿與學問的接觸，加上跨地區的學術往來，讓重新研究古典典籍有材料也有人能讀。",
          sources: ["byzantium", "met"]
        }
      ],
      task: {
        kind: "choice",
        prompt: "哪兩條線索最能說明義大利城市為何能形成文藝復興的環境？",
        pick: 2,
        options: [
          ["money", "商業與銀行業累積財富，行會能委託大型作品。"],
          ["empire", "半島已由同一位國王統一，城市依同一政令創作。"],
          ["books", "古典遺產與跨地區交流，讓研究者能接觸典籍。"],
          ["only1453", "1453 年後，義大利人才第一次讀到古典文獻。"]
        ],
        answer: ["money", "books"],
        hint: "比較「誰能支持創作」與「新想法從哪裡來」。線索中的 1390 年代也能用來核對 1453 年的說法。"
      },
      seal: "義大利半島的城市財富、贊助與古典交流，讓 14 至 16 世紀的文藝復興逐步形成。佛羅倫斯是重要早期中心。"
    },
    {
      id: "humanism",
      unit: "4-1 文藝復興",
      theme: "人文主義與以人為本",
      year: "1345 年",
      place: "義大利半島 · 維羅納",
      century: "14 世紀",
      title: "為什麼要寫信給古人？",
      lead: "在工坊裡，我們看見藝術家借用古典造形來表現人。現在跳到維羅納，讀彼特拉克寫給古羅馬人西塞羅的信，找出學者怎麼向古人學習，又怎麼作出自己的判斷。",
      question: "讀到自己敬佩的古人，彼特拉克用什麼理由評估他的選擇？",
      clues: [
        {
          id: "letter",
          title: "彼特拉克讀西塞羅",
          note: "1345 年，彼特拉克在維羅納讀到西塞羅的書信。他欣賞這位古羅馬作者的文字，也在回信中質疑作者的政治生活與所談德行是否一致。讀古人可以是對話，也能練習用理由作判斷。",
          sources: ["petrarch"]
        },
        {
          id: "school",
          title: "人文學者的功課",
          note: "人文學者重讀希臘、羅馬的語言、典籍與藝術資源，尤其重視文法、修辭、詩歌、歷史和倫理。他們校對舊文本，練習表達與道德判斷，也把古典學問用在教育和當時的公共生活。",
          sources: ["humanism", "met"]
        }
      ],
      task: {
        kind: "choice",
        prompt: "彼特拉克的讀法，哪裡表現了「以人為本」？",
        pick: 1,
        options: [
          ["government", "照古羅馬的制度恢復帝國，典籍的用途是證明帝國應該重建。"],
          ["human", "從古典作品學習，也檢視古人的想法，培養自己的表達與判斷能力。"],
          ["copy", "古書越古越可靠，把作者所說的結論原封不動傳下去。"]
        ],
        answer: ["human"],
        hint: "讀回那封信。彼特拉克欣賞西塞羅，也追問他為何如此行動。"
      },
      seal: "文藝復興重新研究古希臘、羅馬文化。人文主義重視人的能力，透過古典作品練習表達，也用理由判斷人在現實中如何行動。這是「以人為本」的一種做法。"
    },
    {
      id: "art",
      unit: "4-1 文藝復興",
      theme: "人文精神的藝術表現",
      year: "1504 至 1511 年",
      place: "佛羅倫斯與羅馬",
      century: "16 世紀",
      title: "藝術家怎麼刻出人的神情？",
      lead: "先看米開朗基羅怎麼處理大衛的站姿、眼神和動作，再到教宗的書房找《雅典學院》。比較兩件作品怎麼運用古典文化，表現當時的人如何看待身體、思想與信仰。",
      question: "從人物的姿勢、表情或動作，我們可以推想他在做什麼、面對什麼？",
      clues: [
        {
          id: "david",
          title: "1504 年｜《大衛像》",
          note: "米開朗基羅用古典雕塑的站姿和對人體的觀察，塑造《聖經》中的大衛。看他轉頭的方向、手裡的投石帶和一腳承重的姿勢，推想他出手前的處境。這是佛羅倫斯大教堂原先委託的作品。",
          sources: ["david"],
          image: {
            url: "https://upload.wikimedia.org/wikipedia/commons/0/00/%27David%27_by_Michelangelo_JBU01.jpg",
            alt: "佛羅倫斯學院美術館館藏的大衛像，全身立像",
            credit: "Jörg Bittner Unna 攝影 · CC BY 3.0",
            page: "https://commons.wikimedia.org/wiki/File:%27David%27_by_Michelangelo_JBU01.jpg"
          }
        },
        {
          id: "athens",
          title: "1508–1511 年｜《雅典學院》",
          note: "拉斐爾在梵蒂岡教宗猶利二世的私人書房創作壁畫。《雅典學院》中央是柏拉圖與亞里斯多德，對面牆上是描寫基督教神學的《聖禮之辯》。同一個房間容納了古典哲學和宗教信仰。",
          sources: ["athens", "room"],
          image: {
            url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Raphael_School_of_Athens.jpg/960px-Raphael_School_of_Athens.jpg",
            alt: "拉斐爾《雅典學院》，柏拉圖和亞里斯多德位於畫面中央",
            credit: "拉斐爾壁畫圖像 · 公有領域",
            page: "https://commons.wikimedia.org/wiki/File:Raphael_School_of_Athens.jpg"
          }
        }
      ],
      task: {
        kind: "choice",
        prompt: "兩件作品一起看，哪種解釋最有證據支持？",
        pick: 1,
        options: [
          ["split", "古典題材出現後，教會停止贊助，也只剩古典神話可入畫。"],
          ["style", "古典人體或哲學提供新的表現方式，與基督教題材和城市生活相互結合。"],
          ["same", "只要作品描寫人的身體，作品的用途就一定是宗教改革。"]
        ],
        answer: ["style"],
        hint: "把作品的造形、故事來源和展示空間分開看。《雅典學院》旁邊的牆也是一條證據。"
      },
      seal: "從眼神、姿勢和動作推想大衛的處境，是用『以人為本』的角度看藝術。藝術家向古典作品學習，也讓觀眾留意人物的感受、選擇與能力。"
    },
    {
      id: "literature",
      unit: "4-1 文藝復興",
      theme: "方言文學",
      year: "14 世紀初至 17 世紀初",
      place: "義大利半島、倫敦與馬德里",
      century: "14 至 17 世紀",
      title: "為什麼用人們熟悉的語言寫故事？",
      lead: "當時拉丁文常用於西歐的教會與學術寫作。這裡的「方言」指各地日常使用的語言，如義大利俗語、英語和西班牙語。讀三段原文，找出作家使用的語言與想探討的問題。",
      question: "誰能讀懂或聽懂故事？我們又能透過故事理解哪些人的情感和選擇？",
      clues: [
        {
          id: "dante",
          title: "義大利半島｜但丁《神曲》",
          excerpt: ["it", "Nel mezzo del cammin di nostra vita", "在我們人生旅途的中途。"],
          note: "但丁用托斯卡尼俗語寫長詩《神曲》。旅人跟隨古羅馬詩人維吉爾走過《地獄篇》和《煉獄篇》，在基督教的來世想像中思考人的選擇。熟悉當地語言的讀者也能接近這些題材。",
          sources: ["canto", "dante"]
        },
        {
          id: "italian",
          title: "義大利半島｜《歌集》與《十日談》",
          note: "彼特拉克（佩脫拉克）用義大利俗語寫《歌集》裡的抒情詩，也會用拉丁文和古典作者通信。薄伽丘的《十日談》則用義大利語寫佛羅倫斯疫病期間的故事，讓十位年輕人輪流說故事，呈現當時人們的生活。",
          sources: ["canzoniere", "petrarch", "decameron"]
        },
        {
          id: "shakespeare",
          title: "英格蘭｜莎士比亞《哈姆雷特》",
          excerpt: ["en", "Thus conscience does make cowards of us all", "人的思慮會讓自己在行動前退縮。"],
          note: "莎士比亞用英語寫戲劇。《哈姆雷特》在 1603 年已有印本。王子在舞台上獨白，觀眾可以聽見他面對責任、恐懼和行動的掙扎。戲劇透過演出接觸觀眾，也能透過印本流傳。",
          sources: ["hamlet", "hamletSpeech"]
        },
        {
          id: "cervantes",
          title: "西班牙｜塞萬提斯《唐吉訶德》",
          excerpt: ["es", "En un lugar de la Mancha", "在拉曼查的某個地方。"],
          note: "塞萬提斯（塞凡提斯）以西班牙語寫《唐吉訶德》，第一部於 1605 年在馬德里出版。主角把風車看成巨人，把騎士故事帶進日常生活。讀者可從他的幻想與現實處境思考，人怎麼被讀過的故事影響。",
          sources: ["quixote", "quixoteText"]
        }
      ],
      task: {
        kind: "pair",
        prompt: "把作品配回原來使用的語言。哪一種讀者或觀眾較能接近它？",
        rows: [
          ["dante-book", "但丁《神曲》"],
          ["hamlet-play", "莎士比亞《哈姆雷特》"],
          ["quixote-book", "塞萬提斯《唐吉訶德》"]
        ],
        options: [
          ["en", "英語"],
          ["es", "西班牙語（卡斯提亞語）"],
          ["it", "義大利俗語（托斯卡尼俗語）"],
          ["la", "拉丁文"]
        ],
        answer: ["it", "en", "es"],
        hint: "回看三段原文及作者使用的語言。想想當地讀者可以讀什麼，劇場觀眾又能直接聽懂什麼。"
      },
      seal: "地方語言成為詩歌、戲劇與小說的創作語言。熟悉這些語言的讀者和觀眾更容易接近作品，文學也能描寫人的情感、判斷和日常生活。下一站追查印刷如何帶著這些作品走到別城。"
    },
    {
      id: "printing",
      unit: "4-1 文藝復興",
      theme: "傳播與文化影響",
      year: "約 1454–1455 年至 1516 年",
      place: "馬因茲與巴塞爾",
      century: "15 至 16 世紀",
      title: "一份稿子怎麼走到另一座城？",
      lead: "離開義大利，看看歐洲其他地區的書坊。手錶找到兩部印刷書，請還原學問走出一座城市的過程。",
      question: "當不同城市的讀者能拿到同一部書，他們可以如何比較、討論各自的理解？",
      clues: [
        {
          id: "gutenberg",
          title: "馬因茲的《古騰堡聖經》",
          note: "約 1454–1455 年，馬因茲書坊以金屬活字排印大型拉丁文聖經。活字組成一頁後，同一版面能壓印許多張，再拆開重排。這裡追蹤的是 15 世紀歐洲的印刷發展。",
          sources: ["bible", "bibleScan", "printHistory"]
        },
        {
          id: "erasmus",
          title: "巴塞爾的希臘文《新約》",
          note: "來自尼德蘭的人文學者伊拉斯謨比較不同稿本，1516 年在巴塞爾出版希臘文《新約》，同時印出他校訂的拉丁文和註解。印本讓不同城市的讀者能對照同一套材料並交換意見。",
          sources: ["erasmus"]
        },
        {
          id: "vernacular",
          title: "《神曲》怎麼走到不同城市？",
          note: "上一站讀過的《神曲》，先在福利尼奧等城市印行，佛羅倫斯在 1481 年也出版附註解的版本。用當地語言寫作影響誰看得懂，印刷則讓同一部作品能增加副本、跨城流通。",
          sources: ["dante"]
        }
      ],
      task: {
        kind: "order",
        prompt: "依順序點選，讓新校訂的《新約》從書坊送到另一座城市。",
        options: [
          ["readers", "書商把成書運往別城，讀者比較版本並討論。"],
          ["copies", "同一個版面重複印刷，集成許多副本。"],
          ["type", "把校訂完成的譯文和註解用活字排成版。"]
        ],
        answer: ["type", "copies", "readers"],
        hint: "先要有能印的版面，才有多份副本可以流通。"
      },
      seal: "印刷擴大書籍的流通與跨城討論，讓文學作品和宗教、學術觀念能傳得更廣。閱讀書籍的機會仍受識字與資源影響。"
    },
    {
      id: "reform",
      unit: "5-1 宗教改革",
      theme: "譯經、印刷與信仰",
      year: "1517 年與 1522 年",
      place: "德意志地區 · 威登堡",
      century: "16 世紀",
      title: "讀回原文，會改變誰能讀經嗎？",
      lead: "兩份文件抵達威登堡。一份討論贖罪券，另一份是印成德文的新約。查出事件的直接爭議與使它能傳開的方法。",
      question: "誰有機會自己閱讀經文，並參與信仰討論？",
      clues: [
        {
          id: "debate",
          title: "1517 年｜贖罪券之爭",
          note: "路德的《九十五條論綱》批評當時推銷贖罪券的作法，並引發憂關悔罪、赦免與教會權威的辯論。地方統治者的選擇、教會的回應與信仰分歧也推動了後續發展。",
          sources: ["theses"]
        },
        {
          id: "translation",
          title: "1522 年｜德文《新約》",
          note: "路德參考伊拉斯謨 1519 年的希臘文《新約》第二版，譯成德文並於 1522 年印行。人文學者比對原文的工作提供譯經資源，母語印本讓能讀德文的讀者更容易直接接觸經文。",
          sources: ["erasmus", "luther"]
        }
      ],
      task: {
        kind: "pair",
        prompt: "把延續的方法與當時的爭議放到正確的位置。",
        rows: [
          ["tools", "文藝復興提供的工具"],
          ["trigger", "1517 年的直接爭議"]
        ],
        options: [
          ["spirit", "古典語文校勘與印刷流通"],
          ["indulgences", "兜售贖罪券與教會權威的爭論"],
          ["laws", "立法、行政與司法如何分配"],
          ["jupiter", "木星旁光點的逐夜變化"]
        ],
        answer: ["spirit", "indulgences"],
        hint: "問兩件事。校好的原文讓路德可以做什麼？他在 1517 年具體批評的是什麼？"
      },
      seal: "讀回原文、母語翻譯與印刷可擴大信仰辯論。宗教改革還受到贖罪券爭議、神學觀點及地方政治左右，歐洲基督教形成多個教派。"
    },
    {
      id: "science",
      unit: "5-2 科學革命",
      theme: "古典問題與新證據",
      year: "1543 年與 1610 年",
      place: "紐倫堡、帕多瓦與威尼斯",
      century: "16 至 17 世紀",
      title: "看見木星旁的光點，能證明什麼？",
      lead: "把哥白尼的書和伽利略的觀察放在一起。回看古人提出的問題，是開展研究的一步，望遠鏡則帶來新的證據。",
      question: "人的觀察支持哪一種解釋？其他人如何核對？",
      experiment: true,
      clues: [
        {
          id: "model",
          title: "1543 年｜哥白尼重問古人的問題",
          note: "哥白尼在《天體運行論》序文回憶，他從古典作者的記載得知早有人思考地球是不是會動。他重新安排地球與行星，用數學提出日心模型，著作於 1543 年在紐倫堡刊行。",
          sources: ["copernicus", "copernicusBook"]
        },
        {
          id: "observe",
          title: "1610 年｜伽利略觀察木星",
          note: "伽利略在帕多瓦用望遠鏡連夜觀察木星旁的光點，發現有四顆衛星繞木星運行，再把記錄寫進在威尼斯出版的《星際信使》。其他人可以對照出版的圖文來檢查他的解釋。",
          sources: ["galileo"]
        }
      ],
      task: {
        kind: "choice",
        prompt: "木星附近的連夜觀察，直接支持哪一個推論？",
        pick: 1,
        options: [
          ["all", "一次觀察就能證實日心模型的每一個細節。"],
          ["moon", "木星也是天體的運動中心，有衛星繞它運行。"],
          ["past", "只要古典著作提出過這個問題，就能用來證明衛星存在。"]
        ],
        answer: ["moon"],
        hint: "科學證據能支持與其觀察範圍相符的推論。在這裡儀器看見的是木星附近的變化。"
      },
      seal: "重新閱讀古典能帶來問題，儀器、觀察、數學模型與公開驗證則改變歐洲人建立自然知識的方式。"
    },
    {
      id: "enlightenment",
      unit: "5-3 啟蒙運動",
      theme: "公開知識與制度批判",
      year: "1748 年與 1751 年",
      place: "日內瓦與巴黎",
      century: "18 世紀",
      title: "用理由檢討制度，會提出什麼問題？",
      lead: "一部書把工藝和科學整理成可查詢的條目，另一部書問政治權力該怎麼安排。請找出這兩種思想作法共同在練習什麼。",
      question: "制度怎樣保障人的政治自由？人們能用什麼理由檢討它？",
      clues: [
        {
          id: "encyclopedia",
          title: "1751 年｜巴黎《百科全書》",
          note: "狄德羅、達朗貝爾編的《百科全書》整理科學、哲學與工藝。序言回顧文藝復興後的知識發展，也推崇觀察、事實與比較。把知識印出來，讓讀者有共同材料可以查閱、討論和批判。",
          sources: ["encyclopedia", "discourse"]
        },
        {
          id: "power",
          title: "1748 年｜《論法的精神》",
          note: "孟德斯鳩在《論法的精神》討論怎樣保障政治自由。他從制度安排著手，說明制定法律、執行法律與裁判的權力宜分開，避免權力集中。",
          sources: ["laws", "powers"]
        }
      ],
      task: {
        kind: "choice",
        prompt: "下面哪種說法最能連接文藝復興、科學革命與啟蒙運動？",
        pick: 1,
        options: [
          ["debate", "重視學習、檢查和公開討論的做法延續下來，也用來評估制度如何保障自由。"],
          ["copy", "只要古典哲學家講過某種統治方式，制度就不需要再比較。"],
          ["cause", "只要印出《百科全書》，所有國家就會在同一年完成政治改革。"]
        ],
        answer: ["debate"],
        hint: "對照這兩部書的作用。一本整理可查的知識，另一本用理由檢討權力集中可能帶來的問題。"
      },
      seal: "人文教育、出版交流與科學思考提供了討論的資源。啟蒙思想家用理由與比較檢討當時的制度，重新討論政治自由與權力的界限。"
    }
  ],
  impact: [
    {
      name: "藝術與文化",
      link: "借用古典藝術的造形，也仔細觀察人體。",
      change: "即使描繪熟悉的宗教故事，也能讓觀眾留意人物的處境與情感。",
      cause: "古典作品的流傳、教會和城市的贊助。",
      source: "art"
    },
    {
      name: "方言文學",
      link: "用各地讀者和觀眾熟悉的語言寫詩、戲劇與小說。",
      change: "更多人能透過閱讀或聽劇接觸作品，從角色看見日常生活、情感與抉擇。",
      cause: "識字、劇場演出、印刷與書籍流通影響作品能接觸哪些人。",
      source: "literature"
    },
    {
      name: "5-1 宗教改革",
      link: "校勘希臘文《新約》，供路德譯經參考，德文印本擴大閱讀。",
      change: "能讀德文的人更容易直接接觸經文。宗教爭論與改革也促成不同教派的形成。",
      cause: "贖罪券爭議、神學歧見與地方政治也推動改革。",
      source: "reform"
    },
    {
      name: "5-2 科學革命",
      link: "哥白尼從古典記載重問地球能否移動。",
      change: "伽利略等人公開觀察紀錄，讓自然現象的解釋可以用共享的證據核對。",
      cause: "數學模型、望遠鏡等儀器與可反覆檢查的觀察。",
      source: "science"
    },
    {
      name: "5-3 啟蒙運動",
      link: "人文學習、科學思考與公開出版擴大可討論的知識。",
      change: "運用理由比較制度，追問如何保障自由、限制權力。",
      cause: "當時的統治、社會差異與權力問題提供檢討的對象。",
      source: "enlightenment"
    }
  ],
  report: [
    ["background", "背景與地點", "文藝復興早期興起於……，因為……。我從……看見……。"],
    ["revival", "復興什麼？什麼是以人為本？", "說出重讀的古典文化，再用一條史料說明當時的人怎樣運用自己的學習、觀察或判斷能力。"],
    ["effects", "以人為本怎麼改變人們的視角？", "選一件藝術或方言文學作品。當我從人的處境來看，我會問……。作品中的……可以幫我回答。"],
    ["bridge", "調查結論", "選第五課的一場變革。用你讀過的一條證據，說清楚文藝復興提供了什麼方法、這個方法怎麼影響變革，以及當時還有哪些因素推動改變。"]
  ],
  reportExamples: {
    background: {
      text: "文藝復興早期興起於義大利半島，像佛羅倫斯這樣的城市從商業和銀行業累積財富，學者也能透過交流接觸古希臘和羅馬的典籍。我從 1401 年佛羅倫斯布商行會舉辦的洗禮堂銅門競賽看到，商人的財力讓藝術家有機會創作大型作品。",
      sources: ["met", "doors"]
    },
    revival: {
      text: "文藝復興的人文學者重新研究古希臘和古羅馬的文學、歷史與哲學，重視人的價值，也相信人能從閱讀和思考中培養判斷能力。彼特拉克讀到古羅馬作家西塞羅的書信後，追問西塞羅在政治上的做法是否符合他自己主張的品德，讓我看到「以人為本」如何體現在用理由判斷人的行動。",
      sources: ["humanism", "petrarch"]
    },
    effects: {
      text: "從人的處境看薄伽丘的《十日談》，我會問，瘟疫改變了日常生活，故事裡的年輕人會怎麼安排自己的日子？作品用當地的義大利語寫十位年輕人離開佛羅倫斯、到鄉間輪流說故事的經過，讓我看到他們如何作出選擇，一起度過困難。",
      sources: ["decameron"]
    },
    bridge: {
      title: "調查結論｜以宗教改革為例",
      text: "我選擇宗教改革。文藝復興的人文學者整理古書時，會把幾份手抄本放在一起，找出字句不同的地方，再根據線索判斷哪種寫法比較接近原文。這種回到原文、比對抄本的方法叫作「校勘」。" +
        "我引用宗教改革站的 1522 年德文《新約》館藏資料。資料指出，路德翻譯時參考了伊拉斯謨在 1519 年出版的希臘文《新約》第二版。這顯示人文學者整理的希臘文版本，能讓譯者在翻譯時查對字句。德文譯本也讓會讀德文的人能用熟悉的語言閱讀經文，再用自己讀到的內容參與信仰討論。" +
        "當時的贖罪券爭議也推動了改革。1517 年，路德批評把贖罪券宣傳成付錢就能減免罪罰的做法，引起人們討論信徒該如何悔改、教會有什麼權力。印刷讓他的批評和後來的德文譯本傳到更多地方，讓更多人有機會參與這場討論。",
      review: "回看你的結論。你用了哪條證據？證據顯示了什麼方法？這個方法帶來什麼改變？當時還有哪些因素推動變革？",
      sources: ["erasmus", "luther", "theses"]
    }
  }
};
