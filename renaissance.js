(() => {
  "use strict";

  const course = window.renaissanceCourse;
  const escapeRoom = window.timeGateEscape;
  const stations = course.stations;
  const byId = new Map(stations.map(station => [station.id, station]));
  const originalSteps = course.chapters.flatMap((chapter, index) =>
    chapter.steps.map(step => ({...step, chapter: chapter.title, number: index + 1})));
  const steps = [...originalSteps, ...course.journeys.flatMap(journey => journey.route)];
  const stepIndexes = new Map(steps.map((step, index) => [step.id, index]));
  const journeyByEvent = new Map(course.journeys.map(journey => [journey.event, journey]));
  const currentJourney = () => journeyByEvent.get(escapeRoom.active?.event);
  const originalStationIds = new Set(originalSteps.filter(step => byId.has(step.id)).map(step => step.id));
  const storageKey = "time-gate.renaissance.course.1";
  const groups = [
    ["14", "14 世紀", ["humanism", "literature"]],
    ["15", "15 世紀", ["origin", "printing"]],
    ["16", "16 世紀", ["art", "printing", "reform", "science"]],
    ["17", "17 世紀", ["literature", "science"]],
    ["18", "18 世紀", ["enlightenment"]]
  ];
  const initialEra = {
    origin: "15", humanism: "14", art: "16", literature: "14", printing: "15",
    reform: "16", science: "17", enlightenment: "18"
  };
  const nights = [
    {id: "one", label: "第一夜", left: 3, right: 1},
    {id: "two", label: "第二夜", left: 1, right: 3},
    {id: "three", label: "第三夜", left: 2, right: 2}
  ];
  const mediaFiles = {
    video: ["assets/briefing-cinematic.mp4?v=20261119", "video/mp4"],
    poster: ["assets/briefing-cinematic-poster.webp", "image/webp"],
    transcript: ["assets/briefing-transcript.md?v=20261119", "text/plain;charset=utf-8"],
    reformVideo: ["assets/reformation-opening.mp4?v=20261125", "video/mp4"],
    reformPoster: ["assets/reformation-opening.webp", "image/webp"],
    reformTranscript: ["assets/reformation-opening.md?v=20261125", "text/plain;charset=utf-8"],
    reformStreet: ["assets/reformation-wittenberg.webp", "image/webp"],
    reformTheses: ["assets/reformation-95-theses.webp", "image/webp"],
    reformPrintShop: ["assets/reformation-print-shop.webp", "image/webp"],
    reformNewTestament: ["assets/reformation-september-testament.webp", "image/webp"],
    reformArchiveRoom: ["assets/reformation-archive-room.webp", "image/webp"],
    scienceVideo: ["assets/science-opening.mp4?v=20261127-hsiaochen", "video/mp4"],
    sciencePoster: ["assets/science-opening.webp", "image/webp"],
    scienceTranscript: ["assets/science-opening.md", "text/plain;charset=utf-8"],
    scienceModels: ["assets/science-models.webp", "image/webp"],
    scienceObservatory: ["assets/science-observatory.webp", "image/webp"],
    scienceStudy: ["assets/science-study.webp", "image/webp"],
    scienceCopernicus: ["assets/science-copernicus.webp", "image/webp"],
    scienceSidereus: ["assets/science-sidereus.webp", "image/webp"],
    lightVideo: ["assets/enlightenment-opening.mp4?v=20261127-hsiaochen", "video/mp4"],
    lightTranscript: ["assets/enlightenment-opening.md", "text/plain;charset=utf-8"],
    lightBookshop: ["assets/enlightenment-bookshop.webp", "image/webp"],
    lightReadingRoom: ["assets/enlightenment-reading-room.webp", "image/webp"],
    lightArchive: ["assets/enlightenment-archive.webp", "image/webp"],
    lightEncyclopediaTitle: ["assets/enlightenment-encyclopedia-title.webp", "image/webp"],
    lightAmericanDeclaration: ["assets/enlightenment-american-declaration.webp", "image/webp"],
    crusadesVideo: ["assets/crusades-opening.mp4?v=20261202", "video/mp4"],
    crusadesOpening: ["assets/crusades-opening.jpg", "image/jpeg"],
    crusadesTranscript: ["assets/crusades-opening.md", "text/plain;charset=utf-8"],
    crusadesClermont: ["assets/crusades-clermont.jpg", "image/jpeg"],
    crusadesCampaign: ["assets/crusades-campaign.jpg", "image/jpeg"],
    crusadesVenice: ["assets/crusades-venice.jpg", "image/jpeg"],
    crusadesClermontManuscript: ["assets/crusades-clermont-manuscript.webp", "image/webp"],
    crusadesSaladinManuscript: ["assets/crusades-saladin-manuscript.webp", "image/webp"],
    crusadesCartaPisana: ["assets/crusades-carta-pisana.webp", "image/webp"],
    westAsiaOpening: ["assets/west-asia-opening.jpg", "image/jpeg"],
    westAsiaTranscript: ["assets/west-asia-opening.md", "text/plain;charset=utf-8"],
    westAsiaSumer: ["assets/west-asia-sumer.jpg", "image/jpeg"],
    westAsiaHammurabi: ["assets/west-asia-hammurabi.jpg", "image/jpeg"],
    westAsiaEmpires: ["assets/west-asia-empires.jpg", "image/jpeg"],
    westAsiaCuneiform: ["assets/west-asia-cuneiform.webp", "image/webp"],
    westAsiaHammurabiStele: ["assets/west-asia-hammurabi.webp", "image/webp"],
    westAsiaPersia: ["assets/west-asia-persia.webp", "image/webp"],
    egyptOpening: ["assets/egypt-opening.jpg", "image/jpeg"],
    egyptTranscript: ["assets/egypt-opening.md", "text/plain;charset=utf-8"],
    egyptNile: ["assets/egypt-nile.jpg", "image/jpeg"],
    egyptAfterlife: ["assets/egypt-afterlife.jpg", "image/jpeg"],
    egyptScience: ["assets/egypt-science.jpg", "image/jpeg"],
    egyptGizaPhoto: ["assets/egypt-giza.webp", "image/webp"],
    egyptBookOfDead: ["assets/egypt-book-of-dead.webp", "image/webp"],
    egyptHieroglyphs: ["assets/egypt-hieroglyphs.webp", "image/webp"],
    greeceOpening: ["assets/greece-opening.jpg", "image/jpeg"],
    greeceTranscript: ["assets/greece-opening.md", "text/plain;charset=utf-8"],
    greecePolis: ["assets/greece-polis.jpg", "image/jpeg"],
    greeceCulture: ["assets/greece-culture.jpg", "image/jpeg"],
    greeceHellenistic: ["assets/greece-hellenistic.jpg", "image/jpeg"],
    greeceOstrakon: ["assets/greece-ostrakon.webp", "image/webp"],
    greeceParthenon: ["assets/greece-parthenon.webp", "image/webp"],
    greeceAlexanderMosaic: ["assets/greece-alexander-mosaic.webp", "image/webp"],
    romeOpening: ["assets/rome-opening.jpg", "image/jpeg"],
    romeTranscript: ["assets/rome-opening.md", "text/plain;charset=utf-8"],
    romePolitics: ["assets/rome-politics.jpg", "image/jpeg"],
    romeLaw: ["assets/rome-law.jpg", "image/jpeg"],
    romeEngineering: ["assets/rome-engineering.jpg", "image/jpeg"],
    romeAugustusArch: ["assets/rome-augustus-arch.webp", "image/webp"],
    romeLatinInscription: ["assets/rome-latin-inscription.webp", "image/webp"],
    romePontDuGard: ["assets/rome-pont-du-gard.webp", "image/webp"],
    buddhismOpening: ["assets/buddhism-opening.jpg", "image/jpeg"],
    buddhismTranscript: ["assets/buddhism-opening.md", "text/plain;charset=utf-8"],
    buddhismCaste: ["assets/buddhism-caste.jpg", "image/jpeg"],
    buddhismDharma: ["assets/buddhism-dharma.jpg", "image/jpeg"],
    buddhismSpread: ["assets/buddhism-spread.jpg", "image/jpeg"],
    buddhismAshokaPillar: ["assets/buddhism-ashoka-pillar.webp", "image/webp"],
    buddhismSarnath: ["assets/buddhism-sarnath.webp", "image/webp"],
    buddhismTodaiji: ["assets/buddhism-todaiji.webp", "image/webp"],
    christianityOpening: ["assets/christianity-opening.jpg", "image/jpeg"],
    christianityTranscript: ["assets/christianity-opening.md", "text/plain;charset=utf-8"],
    christianityRome: ["assets/christianity-rome.jpg", "image/jpeg"],
    christianityMedieval: ["assets/christianity-medieval.jpg", "image/jpeg"],
    christianitySchism: ["assets/christianity-schism.jpg", "image/jpeg"],
    christianityConstantineArch: ["assets/christianity-constantine-arch.webp", "image/webp"],
    christianityMedievalMs: ["assets/christianity-medieval-ms.webp", "image/webp"],
    christianityHagiaMosaic: ["assets/christianity-hagia-mosaic.webp", "image/webp"],
    islamOpening: ["assets/islam-opening.jpg", "image/jpeg"],
    islamTranscript: ["assets/islam-opening.md", "text/plain;charset=utf-8"],
    islamOrigins: ["assets/islam-origins.jpg", "image/jpeg"],
    islamExchange: ["assets/islam-exchange.jpg", "image/jpeg"],
    islamEmpires: ["assets/islam-empires.jpg", "image/jpeg"],
    islamQuranMs: ["assets/islam-quran-ms.webp", "image/webp"],
    islamAstrolabe: ["assets/islam-astrolabe.webp", "image/webp"],
    islamHagiaSophia: ["assets/islam-hagia-sophia.webp", "image/webp"],
    discoveryOpening: ["assets/discovery-opening.jpg", "image/jpeg"],
    discoveryTranscript: ["assets/discovery-opening.md", "text/plain;charset=utf-8"],
    discoveryVoyages: ["assets/discovery-voyages.jpg", "image/jpeg"],
    discoveryAmericas: ["assets/discovery-americas.jpg", "image/jpeg"],
    discoveryAsia: ["assets/discovery-asia.jpg", "image/jpeg"],
    discoveryMonument: ["assets/discovery-monument.webp", "image/webp"],
    discoveryMachuPicchu: ["assets/discovery-machu-picchu.webp", "image/webp"],
    discoveryTajMahal: ["assets/discovery-taj-mahal.webp", "image/webp"],
    qinVideo: ["assets/qin-unification-opening.mp4?v=20261229-g8ul1qin2", "video/mp4"],
    qinPoster: ["assets/qin-unification-poster.jpg?v=20261229-g8ul1qin2", "image/jpeg"],
    qinOpening: ["assets/qin-opening.jpg", "image/jpeg"],
    qinTranscript: ["assets/qin-opening.md", "text/plain;charset=utf-8"],
    qinFeudal: ["assets/qin-feudal.jpg", "image/jpeg"],
    qinEmpire: ["assets/qin-empire.jpg", "image/jpeg"],
    qinStandards: ["assets/qin-standards.jpg", "image/jpeg"],
    qinOracleBone: ["assets/qin-oracle-bone.webp", "image/webp"],
    qinTerracotta: ["assets/qin-terracotta.webp", "image/webp"],
    qinBanliang: ["assets/qin-banliang.webp", "image/webp"],
    selectionVideo: ["assets/selection-system-opening.mp4?v=20261229-g8ul1sel", "video/mp4"],
    selectionPoster: ["assets/selection-system-poster.jpg?v=20261229-g8ul1sel", "image/jpeg"],
    selectionOpening: ["assets/selection-opening.jpg", "image/jpeg"],
    selectionTranscript: ["assets/selection-opening.md", "text/plain;charset=utf-8"],
    selectionHan: ["assets/selection-han.jpg", "image/jpeg"],
    selectionWeijin: ["assets/selection-weijin.jpg", "image/jpeg"],
    selectionKeju: ["assets/selection-keju.jpg", "image/jpeg"],
    selectionGuozijian: ["assets/selection-guozijian.webp", "image/webp"],
    selectionGaoyi: ["assets/selection-gaoyi.webp", "image/webp"],
    selectionGuanbang: ["assets/selection-guanbang.webp", "image/webp"],
    longmenVideo: ["assets/longmen-opening.mp4?v=20261230-g8ul2lon", "video/mp4"],
    longmenPoster: ["assets/longmen-poster.jpg?v=20261230-g8ul2lon", "image/jpeg"],
    longmenOpening: ["assets/longmen-opening.jpg", "image/jpeg"],
    longmenTranscript: ["assets/longmen-opening.md", "text/plain;charset=utf-8"],
    longmenSilkroad: ["assets/longmen-silkroad.jpg", "image/jpeg"],
    longmenFusion: ["assets/longmen-fusion.jpg", "image/jpeg"],
    longmenTang: ["assets/longmen-tang.jpg", "image/jpeg"],
    g8l2Mogao: ["assets/g8l2-mogao.webp", "image/webp"],
    g8l2Longmen: ["assets/g8l2-longmen.webp", "image/webp"],
    g8l2SpringOuting: ["assets/g8l2-spring-outing.webp", "image/webp"],
    taikaVideo: ["assets/taika-opening.mp4?v=20261231-g8ul2tai", "video/mp4"],
    taikaPoster: ["assets/taika-poster.jpg?v=20261231-g8ul2tai", "image/jpeg"],
    taikaOpening: ["assets/taika-opening.jpg", "image/jpeg"],
    taikaTranscript: ["assets/taika-opening.md", "text/plain;charset=utf-8"],
    taikaWest: ["assets/taika-west.jpg", "image/jpeg"],
    taikaJapan: ["assets/taika-japan.jpg", "image/jpeg"],
    taikaSphere: ["assets/taika-sphere.jpg", "image/jpeg"],
    g8l2Libintu: ["assets/g8l2-libintu.webp", "image/webp"],
    g8l2Toshodaiji: ["assets/g8l2-toshodaiji.webp", "image/webp"],
    g8l2Dayanta: ["assets/g8l2-dayanta.webp", "image/webp"],
    mongolVideo: ["assets/mongol-opening.mp4?v=20270101-g8ul3mon", "video/mp4"],
    mongolPoster: ["assets/mongol-poster.jpg?v=20270101-g8ul3mon", "image/jpeg"],
    mongolOpening: ["assets/mongol-opening.jpg", "image/jpeg"],
    mongolTranscript: ["assets/mongol-opening.md", "text/plain;charset=utf-8"],
    mongolLiaoSong: ["assets/mongol-liao-song.jpg", "image/jpeg"],
    mongolConquest: ["assets/mongol-conquest.jpg", "image/jpeg"],
    mongolYuanRule: ["assets/mongol-yuan-rule.jpg", "image/jpeg"],
    g8l3Khitan: ["assets/g8l3-khitan.webp", "image/webp"],
    g8l3Genghis: ["assets/g8l3-genghis.webp", "image/webp"],
    g8l3Kublai: ["assets/g8l3-kublai.webp", "image/webp"],
    quanzhouVideo: ["assets/quanzhou-opening.mp4?v=20270102-g8ul3qzh", "video/mp4"],
    quanzhouPoster: ["assets/quanzhou-poster.jpg?v=20270102-g8ul3qzh", "image/jpeg"],
    quanzhouOpening: ["assets/quanzhou-opening.jpg", "image/jpeg"],
    quanzhouTranscript: ["assets/quanzhou-opening.md", "text/plain;charset=utf-8"],
    quanzhouCity: ["assets/quanzhou-city.jpg", "image/jpeg"],
    quanzhouIslam: ["assets/quanzhou-islam.jpg", "image/jpeg"],
    quanzhouTech: ["assets/quanzhou-tech.jpg", "image/jpeg"],
    g8l3Qingming: ["assets/g8l3-qingming.webp", "image/webp"],
    g8l3Qingjing: ["assets/g8l3-qingjing.webp", "image/webp"],
    g8l3Yuelu: ["assets/g8l3-yuelu.webp", "image/webp"],
    zhengheOpening: ["assets/zhenghe-opening.jpg", "image/jpeg"],
    zhengheTranscript: ["assets/zhenghe-opening.md", "text/plain;charset=utf-8"],
    zhengheMingQing: ["assets/zhenghe-ming-qing.jpg", "image/jpeg"],
    zhengheVoyages: ["assets/zhenghe-voyages.jpg", "image/jpeg"],
    zhengheMerchants: ["assets/zhenghe-merchants.jpg", "image/jpeg"],
    g8l4ForbiddenCity: ["assets/g8l4-forbidden-city.webp", "image/webp"],
    g8l4Giraffe: ["assets/g8l4-giraffe.webp", "image/webp"],
    g8l4Porcelain: ["assets/g8l4-porcelain.webp", "image/webp"],
    euclidOpening: ["assets/euclid-opening.jpg", "image/jpeg"],
    euclidTranscript: ["assets/euclid-opening.md", "text/plain;charset=utf-8"],
    euclidSilverCrops: ["assets/euclid-silver-crops.jpg", "image/jpeg"],
    euclidScience: ["assets/euclid-science.jpg", "image/jpeg"],
    euclidRitesAsia: ["assets/euclid-rites-asia.jpg", "image/jpeg"],
    g8l4SilverCoin: ["assets/g8l4-silver-coin.webp", "image/webp"],
    g8l4Kunyu: ["assets/g8l4-kunyu.webp", "image/webp"],
    g8l4Manila: ["assets/g8l4-manila.webp", "image/webp"],
    nanjingOpening: ["assets/nanjing-opening.jpg", "image/jpeg"],
    nanjingTranscript: ["assets/nanjing-opening.md", "text/plain;charset=utf-8"],
    ntOpium: ["assets/nt-opium.jpg", "image/jpeg"],
    ntTreaties: ["assets/nt-treaties.jpg", "image/jpeg"],
    ntSelfStrengthening: ["assets/nt-self-strengthening.jpg", "image/jpeg"],
    g8l5Canton: ["assets/g8l5-canton.webp", "image/webp"],
    g8l5Nanking: ["assets/g8l5-nanking.webp", "image/webp"],
    g8l5Beiyang: ["assets/g8l5-beiyang.webp", "image/webp"],
    lateqingOpening: ["assets/lateqing-opening.jpg", "image/jpeg"],
    lateqingTranscript: ["assets/lateqing-opening.md", "text/plain;charset=utf-8"],
    lqrJiawu: ["assets/lqr-jiawu.jpg", "image/jpeg"],
    lqrWuxu: ["assets/lqr-wuxu.jpg", "image/jpeg"],
    lqrConstitution: ["assets/lqr-constitution.jpg", "image/jpeg"],
    g8l5Shimonoseki: ["assets/g8l5-shimonoseki.webp", "image/webp"],
    g8l5Cixi: ["assets/g8l5-cixi.webp", "image/webp"],
    g8l5Commission: ["assets/g8l5-commission.webp", "image/webp"],
    shenbaoOpening: ["assets/shenbao-opening.jpg", "image/jpeg"],
    shenbaoTranscript: ["assets/shenbao-opening.md", "text/plain;charset=utf-8"],
    sbShanghai: ["assets/sb-shanghai.jpg", "image/jpeg"],
    sbLifestyle: ["assets/sb-lifestyle.jpg", "image/jpeg"],
    sbPress: ["assets/sb-press.jpg", "image/jpeg"],
    g8l6Tram: ["assets/g8l6-tram.webp", "image/webp"],
    g8l6Racecourse: ["assets/g8l6-racecourse.webp", "image/webp"],
    g8l6Shenbao: ["assets/g8l6-shenbao.webp", "image/webp"],
    qiujinOpening: ["assets/qiujin-opening.jpg", "image/jpeg"],
    qiujinTranscript: ["assets/qiujin-opening.md", "text/plain;charset=utf-8"],
    qjTradition: ["assets/qj-tradition.jpg", "image/jpeg"],
    qjDebate: ["assets/qj-debate.jpg", "image/jpeg"],
    qjQiujin: ["assets/qj-qiujin.jpg", "image/jpeg"],
    g8l6Girlschool: ["assets/g8l6-girlschool.webp", "image/webp"],
    g8l6Liang: ["assets/g8l6-liang.webp", "image/webp"],
    g8l6Qiujin: ["assets/g8l6-qiujin.webp", "image/webp"],
    usPrintshop: ["assets/us-independence-printshop.webp", "image/webp"],
    usDispatch: ["assets/us-independence-dispatch.webp", "image/webp"],
    usCivicArchive: ["assets/us-independence-civic-archive.webp", "image/webp"],
    usPaineTitle: ["assets/us-independence-paine-title.webp", "image/webp"],
    usVideo: ["assets/us-independence-opening.mp4", "video/mp4"],
    usTranscript: ["assets/us-independence-opening.md", "text/plain;charset=utf-8"],
    usEventsVideo: ["assets/us-independence-events.mp4", "video/mp4"],
    usEventsTranscript: ["assets/us-independence-events.md", "text/plain;charset=utf-8"],
    frOpeningPoster: ["assets/fr-opening.webp", "image/webp"],
    frIdeaDesk: ["assets/fr-ideas.webp", "image/webp"],
    frAssemblyHall: ["assets/fr-assembly.webp", "image/webp"],
    frRightsPrint: ["assets/fr-rights.webp", "image/webp"],
    frParis1832: ["assets/fr-paris-1832.webp", "image/webp"],
    frOpeningVideo: ["assets/fr-opening.mp4", "video/mp4"],
    frOpeningTranscript: ["assets/fr-opening.md", "text/plain;charset=utf-8"],
    frTimelineVideo: ["assets/fr-timeline.mp4", "video/mp4"],
    frTimelineTranscript: ["assets/fr-timeline.md", "text/plain;charset=utf-8"],
    wuchangOpening: ["assets/wuchang-opening.jpg", "image/jpeg"],
    wuchangUprising: ["assets/wuchang-uprising.jpg", "image/jpeg"],
    wuchangNanjing: ["assets/wuchang-nanjing.jpg", "image/jpeg"],
    wuchangAbdication: ["assets/wuchang-abdication.jpg", "image/jpeg"],
    beiyangOpening: ["assets/beiyang-opening.jpg", "image/jpeg"],
    beiyangConstitution: ["assets/beiyang-constitution.jpg", "image/jpeg"],
    beiyangDemands: ["assets/beiyang-demands.jpg", "image/jpeg"],
    beiyangWarlords: ["assets/beiyang-warlords.jpg", "image/jpeg"],
    newcultureOpening: ["assets/newculture-opening.jpg", "image/jpeg"],
    newcultureMagazine: ["assets/newculture-magazine.jpg", "image/jpeg"],
    newcultureVernacular: ["assets/newculture-vernacular.jpg", "image/jpeg"],
    newcultureSociety: ["assets/newculture-society.jpg", "image/jpeg"],
    mayfourthOpening: ["assets/mayfourth-opening.jpg", "image/jpeg"],
    mayfourthParis: ["assets/mayfourth-paris.jpg", "image/jpeg"],
    mayfourthProtest: ["assets/mayfourth-protest.jpg", "image/jpeg"],
    mayfourthCcp: ["assets/mayfourth-ccp.jpg", "image/jpeg"],
    g8dl1HubeiGov: ["assets/g8dl1-hubei-gov.webp", "image/webp"],
    g8dl1SunNanjing: ["assets/g8dl1-sun-nanjing.webp", "image/webp"],
    g8dl1AbdicationEdict: ["assets/g8dl1-abdication-edict.webp", "image/webp"],
    g8dl1YuanPortrait: ["assets/g8dl1-yuan-portrait.webp", "image/webp"],
    g8dl1TwentyOneDemands: ["assets/g8dl1-21-demands.webp", "image/webp"],
    g8dl1BeiyangArmy: ["assets/g8dl1-beiyang-army.webp", "image/webp"],
    g8dl2PkuRed: ["assets/g8dl2-pku-red.webp", "image/webp"],
    g8dl2MadmanDiary: ["assets/g8dl2-madman-diary.webp", "image/webp"],
    g8dl2LiangyouCover: ["assets/g8dl2-liangyou-cover.webp", "image/webp"],
    g8dl2VersaillesTreaty: ["assets/g8dl2-versailles-treaty.webp", "image/webp"],
    g8dl2May4March: ["assets/g8dl2-may4-march.webp", "image/webp"],
    g8dl2CcpFirst: ["assets/g8dl2-ccp-first.webp", "image/webp"],
    wuchangTranscript: ["assets/wuchang-opening.md", "text/plain;charset=utf-8"],
    beiyangTranscript: ["assets/beiyang-warlords-opening.md", "text/plain;charset=utf-8"],
    newcultureTranscript: ["assets/new-culture-opening.md", "text/plain;charset=utf-8"],
    mayfourthTranscript: ["assets/may-fourth-opening.md", "text/plain;charset=utf-8"],
    nanjing1928Opening: ["assets/nanjing-1928-opening.jpg", "image/jpeg"],
    nanjing1928Beifa: ["assets/nanjing-1928-beifa.jpg", "image/jpeg"],
    nanjing1928Unify: ["assets/nanjing-1928-unify.jpg", "image/jpeg"],
    nanjing1928Golden: ["assets/nanjing-1928-golden.jpg", "image/jpeg"],
    xianIncidentOpening: ["assets/xian-incident-opening.jpg", "image/jpeg"],
    xianIncidentLongmarch: ["assets/xian-incident-longmarch.jpg", "image/jpeg"],
    xianIncidentMukden: ["assets/xian-incident-mukden.jpg", "image/jpeg"],
    xianIncidentDebate: ["assets/xian-incident-debate.jpg", "image/jpeg"],
    marcoPoloOpening: ["assets/marco-polo-opening.jpg", "image/jpeg"],
    marcoPoloWar: ["assets/marco-polo-war.jpg", "image/jpeg"],
    marcoPoloAllies: ["assets/marco-polo-allies.jpg", "image/jpeg"],
    marcoPoloPeople: ["assets/marco-polo-people.jpg", "image/jpeg"],
    civilWarOpening: ["assets/civil-war-opening.jpg", "image/jpeg"],
    civilWarMarshall: ["assets/civil-war-marshall.jpg", "image/jpeg"],
    civilWarConstitution: ["assets/civil-war-constitution.jpg", "image/jpeg"],
    civilWarTaiwan: ["assets/civil-war-taiwan.jpg", "image/jpeg"],
    g8dl3Whampoa: ["assets/g8dl3-whampoa.webp", "image/webp"],
    g8dl3Unify: ["assets/g8dl3-unify.webp", "image/webp"],
    g8dl3Fabi: ["assets/g8dl3-fabi.webp", "image/webp"],
    g8dl3Longmarch: ["assets/g8dl3-longmarch.webp", "image/webp"],
    g8dl3Mukden: ["assets/g8dl3-mukden.webp", "image/webp"],
    g8dl3Xian: ["assets/g8dl3-xian.webp", "image/webp"],
    g8dl4Bridge: ["assets/g8dl4-bridge.webp", "image/webp"],
    g8dl4Cairo: ["assets/g8dl4-cairo.webp", "image/webp"],
    g8dl4Hiroshima: ["assets/g8dl4-hiroshima.webp", "image/webp"],
    g8dl4Marshall: ["assets/g8dl4-marshall.webp", "image/webp"],
    g8dl4Constitution: ["assets/g8dl4-constitution.webp", "image/webp"],
    g8dl4Nanjing1949: ["assets/g8dl4-nanjing1949.webp", "image/webp"],
    nanjing1928Transcript: ["assets/nanjing-1928-opening.md", "text/plain;charset=utf-8"],
    xianIncidentTranscript: ["assets/xian-incident-opening.md", "text/plain;charset=utf-8"],
    marcoPoloTranscript: ["assets/marco-polo-bridge-opening.md", "text/plain;charset=utf-8"],
    civilWarTranscript: ["assets/civil-war-1949-opening.md", "text/plain;charset=utf-8"],
    prcMaoOpening: ["assets/prc-mao-opening.jpg", "image/jpeg"],
    prcMaoEarly: ["assets/prc-mao-early.jpg", "image/jpeg"],
    prcMaoLeap: ["assets/prc-mao-leap.jpg", "image/jpeg"],
    prcMaoCultrev: ["assets/prc-mao-cultrev.jpg", "image/jpeg"],
    shenzhenOpening: ["assets/shenzhen-opening.jpg", "image/jpeg"],
    shenzhenReform: ["assets/shenzhen-reform.jpg", "image/jpeg"],
    shenzhenTiananmen: ["assets/shenzhen-tiananmen.jpg", "image/jpeg"],
    shenzhenModern: ["assets/shenzhen-modern.jpg", "image/jpeg"],
    koreaWarOpening: ["assets/korea-war-opening.jpg", "image/jpeg"],
    koreaWarPanmunjom: ["assets/korea-war-panmunjom.jpg", "image/jpeg"],
    koreaWarVietnam: ["assets/korea-war-vietnam.jpg", "image/jpeg"],
    koreaWarTriangle: ["assets/korea-war-triangle.jpg", "image/jpeg"],
    aseanOpening: ["assets/asean-opening.jpg", "image/jpeg"],
    aseanSeato: ["assets/asean-seato.jpg", "image/jpeg"],
    aseanSummit: ["assets/asean-summit.jpg", "image/jpeg"],
    aseanTaiwan: ["assets/asean-taiwan.jpg", "image/jpeg"],
    g8dl5Landreform: ["assets/g8dl5-landreform.webp", "image/webp"],
    g8dl5Furnace: ["assets/g8dl5-furnace.webp", "image/webp"],
    g8dl5Redguards: ["assets/g8dl5-redguards.webp", "image/webp"],
    g8dl5Shenzhen: ["assets/g8dl5-shenzhen.webp", "image/webp"],
    g8dl5Tiananmen: ["assets/g8dl5-tiananmen.webp", "image/webp"],
    g8dl5Hk1997: ["assets/g8dl5-hk1997.webp", "image/webp"],
    g8dl6Korea38: ["assets/g8dl6-korea38.webp", "image/webp"],
    g8dl6Vietnam: ["assets/g8dl6-vietnam.webp", "image/webp"],
    g8dl6Nixon: ["assets/g8dl6-nixon.webp", "image/webp"],
    g8dl6Seato: ["assets/g8dl6-seato.webp", "image/webp"],
    g8dl6Asean: ["assets/g8dl6-asean.webp", "image/webp"],
    g8dl6Seasia: ["assets/g8dl6-seasia.webp", "image/webp"],
    prcMaoTranscript: ["assets/prc-mao-opening.md", "text/plain;charset=utf-8"],
    shenzhenTranscript: ["assets/shenzhen-opening.md", "text/plain;charset=utf-8"],
    koreaWarTranscript: ["assets/korea-war-opening.md", "text/plain;charset=utf-8"],
    aseanTranscript: ["assets/asean-opening.md", "text/plain;charset=utf-8"],
    beinanVideo: ["assets/beinan-opening.mp4?v=20261208-g7ul1vid", "video/mp4"],
    beinanOpening: ["assets/beinan-opening.jpg", "image/jpeg"],
    beinanPaleo: ["assets/beinan-paleo.jpg", "image/jpeg"],
    beinanNeo: ["assets/beinan-neo.jpg", "image/jpeg"],
    beinanMetal: ["assets/beinan-metal.jpg", "image/jpeg"],
    austronesianVideo: ["assets/austronesian-roots-opening.mp4?v=20261208-g7ul1vid", "video/mp4"],
    austronesianOpening: ["assets/austronesian-opening.jpg", "image/jpeg"],
    austronesianOcean: ["assets/austronesian-ocean.jpg", "image/jpeg"],
    austronesianMyth: ["assets/austronesian-myth.jpg", "image/jpeg"],
    austronesianName: ["assets/austronesian-name.jpg", "image/jpeg"],
    tayouanVideo: ["assets/tayouan-opening.mp4?v=20261209-endingv2", "video/mp4"],
    tayouanOpening: ["assets/tayouan-opening.jpg", "image/jpeg"],
    tayouanTraders: ["assets/tayouan-traders.jpg", "image/jpeg"],
    tayouanVoc: ["assets/tayouan-voc.jpg", "image/jpeg"],
    tayouanSpain: ["assets/tayouan-spain.jpg", "image/jpeg"],
    zeelandiaVideo: ["assets/zeelandia-opening.mp4?v=20261209-g7ul2vid", "video/mp4"],
    zeelandiaOpening: ["assets/zeelandia-opening.jpg", "image/jpeg"],
    zeelandiaTreaty: ["assets/zeelandia-treaty.jpg", "image/jpeg"],
    zeelandiaRule: ["assets/zeelandia-rule.jpg", "image/jpeg"],
    zeelandiaImage: ["assets/zeelandia-image.jpg", "image/jpeg"],
    g7ul1Baxian: ["assets/g7ul1-baxian.webp", "image/webp"],
    g7ul1Beinan: ["assets/g7ul1-beinan.webp", "image/webp"],
    g7ul1Shisanhang: ["assets/g7ul1-shisanhang.webp", "image/webp"],
    g7ul1Austronesian: ["assets/g7ul1-austronesian.webp", "image/webp"],
    g7ul1Myth: ["assets/g7ul1-myth.webp", "image/webp"],
    g7ul1Indigenous: ["assets/g7ul1-indigenous.webp", "image/webp"],
    g7ul2Penghu: ["assets/g7ul2-penghu.webp", "image/webp"],
    g7ul2Zeelandia: ["assets/g7ul2-zeelandia.webp", "image/webp"],
    g7ul2Sandomingo: ["assets/g7ul2-sandomingo.webp", "image/webp"],
    g7ul2Chihkan: ["assets/g7ul2-chihkan.webp", "image/webp"],
    g7ul2Confucius: ["assets/g7ul2-confucius.webp", "image/webp"],
    g7ul2Koxinga: ["assets/g7ul2-koxinga.webp", "image/webp"],
    beinanTranscript: ["assets/beinan-opening.md", "text/plain;charset=utf-8"],
    austronesianTranscript: ["assets/austronesian-roots-opening.md", "text/plain;charset=utf-8"],
    tayouanTranscript: ["assets/tayouan-opening.md", "text/plain;charset=utf-8"],
    zeelandiaTranscript: ["assets/zeelandia-opening.md", "text/plain;charset=utf-8"],
    sinkangVideo: ["assets/sinkang-opening.mp4?v=20261209-endingv2", "video/mp4"],
    sinkangOpening: ["assets/sinkang-opening.jpg", "image/jpeg"],
    sinkangMadou: ["assets/sinkang-madou.jpg", "image/jpeg"],
    sinkangWriting: ["assets/sinkang-writing.jpg", "image/jpeg"],
    sinkangSpain: ["assets/sinkang-spain.jpg", "image/jpeg"],
    middagVideo: ["assets/middag-resistance-opening.mp4?v=20261209-endingv2", "video/mp4"],
    middagOpening: ["assets/middag-opening.jpg", "image/jpeg"],
    middagHunting: ["assets/middag-hunting.jpg", "image/jpeg"],
    middagZheng: ["assets/middag-zheng.jpg", "image/jpeg"],
    middagBoundary: ["assets/middag-boundary.jpg", "image/jpeg"],
    qingprefVideo: ["assets/qing-prefecture-opening.mp4?v=20261209-g7ul4fix1", "video/mp4"],
    qingprefOpening: ["assets/qingpref-opening.jpg", "image/jpeg"],
    qingprefPolicy: ["assets/qingpref-policy.jpg", "image/jpeg"],
    qingprefBorder: ["assets/qingpref-border.jpg", "image/jpeg"],
    qingprefAdmin: ["assets/qingpref-admin.jpg", "image/jpeg"],
    qingrefVideo: ["assets/qing-reform-1874-opening.mp4?v=20261209-g7ul4vid", "video/mp4"],
    qingrefOpening: ["assets/qingref-opening.jpg", "image/jpeg"],
    qingrefMudan: ["assets/qingref-mudan.jpg", "image/jpeg"],
    qingrefWar: ["assets/qingref-war.jpg", "image/jpeg"],
    qingrefLiu: ["assets/qingref-liu.jpg", "image/jpeg"],
    g7ul3Landdag: ["assets/g7ul3-landdag.webp", "image/webp"],
    g7ul3Sinkangdoc: ["assets/g7ul3-sinkangdoc.webp", "image/webp"],
    g7ul3Spainmap: ["assets/g7ul3-spainmap.webp", "image/webp"],
    g7ul3Daduriver: ["assets/g7ul3-daduriver.webp", "image/webp"],
    g7ul3Shalu: ["assets/g7ul3-shalu.webp", "image/webp"],
    g7ul3Mountain: ["assets/g7ul3-mountain.webp", "image/webp"],
    g7ul4Kangximap: ["assets/g7ul4-kangximap.webp", "image/webp"],
    g7ul4Tuniu: ["assets/g7ul4-tuniu.webp", "image/webp"],
    g7ul4Tainangate: ["assets/g7ul4-tainangate.webp", "image/webp"],
    g7ul4Mudanfort: ["assets/g7ul4-mudanfort.webp", "image/webp"],
    g7ul4Ershawan: ["assets/g7ul4-ershawan.webp", "image/webp"],
    g7ul4Liurail: ["assets/g7ul4-liurail.webp", "image/webp"],
    sinkangTranscript: ["assets/sinkang-opening.md", "text/plain;charset=utf-8"],
    middagTranscript: ["assets/middag-resistance-opening.md", "text/plain;charset=utf-8"],
    qingprefTranscript: ["assets/qing-prefecture-opening.md", "text/plain;charset=utf-8"],
    qingrefTranscript: ["assets/qing-reform-1874-opening.md", "text/plain;charset=utf-8"],
    waterwaysVideo: ["assets/qing-waterways-opening.mp4?v=20261211-g7ul5vid", "video/mp4"],
    waterwaysPoster: ["assets/qing-waterways-poster.jpg", "image/jpeg"],
    waterwaysOpening: ["assets/waterways-opening.jpg", "image/jpeg"],
    waterwaysCanal: ["assets/waterways-canal.jpg", "image/jpeg"],
    waterwaysHangjiao: ["assets/waterways-hangjiao.jpg", "image/jpeg"],
    waterwaysPorts: ["assets/waterways-ports.jpg", "image/jpeg"],
    teaportVideo: ["assets/tea-port-opening.mp4?v=20261211-g7ul5tp", "video/mp4"],
    teaportPoster: ["assets/tea-port-poster.jpg", "image/jpeg"],
    teaportOpening: ["assets/teaport-opening.jpg", "image/jpeg"],
    teaportPorts: ["assets/teaport-ports.jpg", "image/jpeg"],
    teaportExports: ["assets/teaport-exports.jpg", "image/jpeg"],
    teaportLichunsheng: ["assets/teaport-lichunsheng.jpg", "image/jpeg"],
    longshanVideo: ["assets/longshan-opening.mp4?v=20261214-g7ul6ls2", "video/mp4"],
    longshanPoster: ["assets/longshan-poster.jpg", "image/jpeg"],
    longshanOpening: ["assets/longshan-opening.jpg", "image/jpeg"],
    longshanConflict: ["assets/longshan-conflict.jpg", "image/jpeg"],
    longshanLocalize: ["assets/longshan-localize.jpg", "image/jpeg"],
    longshanMissionary: ["assets/longshan-missionary.jpg", "image/jpeg"],
    qingindigVideo: ["assets/qing-indigenous-change-opening.mp4?v=20261214-g7ul6qi", "video/mp4"],
    qingindigPoster: ["assets/qing-indigenous-change-poster.jpg", "image/jpeg"],
    qingindigOpening: ["assets/qingindig-opening.jpg", "image/jpeg"],
    qingindigPingpu: ["assets/qingindig-pingpu.jpg", "image/jpeg"],
    qingindigCepo: ["assets/qingindig-cepo.jpg", "image/jpeg"],
    qingindigPerspectives: ["assets/qingindig-perspectives.jpg", "image/jpeg"],
    g7ul5Canal: ["assets/g7ul5-canal.webp", "image/webp"],
    g7ul5Shennong: ["assets/g7ul5-shennong.webp", "image/webp"],
    g7ul5Bopiliao: ["assets/g7ul5-bopiliao.webp", "image/webp"],
    g7ul5Tait: ["assets/g7ul5-tait.webp", "image/webp"],
    g7ul5Camphorsugar: ["assets/g7ul5-camphorsugar.webp", "image/webp"],
    g7ul5Dadaocheng: ["assets/g7ul5-dadaocheng.webp", "image/webp"],
    g7ul6Aimen: ["assets/g7ul6-aimen.webp", "image/webp"],
    g7ul6Longshan: ["assets/g7ul6-longshan.webp", "image/webp"],
    g7ul6Oxford: ["assets/g7ul6-oxford.webp", "image/webp"],
    g7ul6Pingpu: ["assets/g7ul6-pingpu.webp", "image/webp"],
    g7ul6Cepo: ["assets/g7ul6-cepo.webp", "image/webp"],
    g7ul6Jinguangfu: ["assets/g7ul6-jinguangfu.webp", "image/webp"],
    waterwaysTranscript: ["assets/qing-waterways-opening.md", "text/plain;charset=utf-8"],
    teaportTranscript: ["assets/tea-port-opening.md", "text/plain;charset=utf-8"],
    longshanTranscript: ["assets/longshan-opening.md", "text/plain;charset=utf-8"],
    qingindigTranscript: ["assets/qing-indigenous-change-opening.md", "text/plain;charset=utf-8"],
    tw95Video: ["assets/taiwan-1895-opening.mp4?v=20261214-g7dl1tw95", "video/mp4"],
    tw95Poster: ["assets/taiwan-1895-poster.jpg", "image/jpeg"],
    tw95Opening: ["assets/tw95-opening.jpg", "image/jpeg"],
    tw95Republic: ["assets/tw95-republic.jpg", "image/jpeg"],
    tw95Control: ["assets/tw95-control.jpg", "image/jpeg"],
    tw95Stages: ["assets/tw95-stages.jpg", "image/jpeg"],
    wusheVideo: ["assets/wushe-1930-opening.mp4?v=20261221-g7dfix", "video/mp4"],
    wushePoster: ["assets/wushe-1930-poster.jpg?v=20261221-g7dfix", "image/jpeg"],
    wusheOpening: ["assets/wushe-opening.jpg", "image/jpeg"],
    wushePolicy: ["assets/wushe-policy.jpg", "image/jpeg"],
    wusheUprising: ["assets/wushe-uprising.jpg", "image/jpeg"],
    wusheMedia: ["assets/wushe-media.jpg", "image/jpeg"],
    rail08Video: ["assets/rail-1908-opening.mp4?v=20261221-g7dfix", "video/mp4"],
    rail08Poster: ["assets/rail-1908-poster.jpg?v=20261221-g7dfix", "image/jpeg"],
    rail08Opening: ["assets/rail08-opening.jpg", "image/jpeg"],
    rail08Survey: ["assets/rail08-survey.jpg", "image/jpeg"],
    rail08Trunk: ["assets/rail08-trunk.jpg", "image/jpeg"],
    rail08Branches: ["assets/rail08-branches.jpg", "image/jpeg"],
    jiananVideo: ["assets/jianan-industry-opening.mp4?v=20261221-g7dfix", "video/mp4"],
    jiananPoster: ["assets/jianan-industry-poster.jpg?v=20261221-g7dfix", "image/jpeg"],
    jiananOpening: ["assets/jianan-opening.jpg", "image/jpeg"],
    jiananSugar: ["assets/jianan-sugar.jpg", "image/jpeg"],
    jiananRice: ["assets/jianan-rice.jpg", "image/jpeg"],
    jiananPower: ["assets/jianan-power.jpg", "image/jpeg"],
    cultassocVideo: ["assets/culture-association-opening.mp4?v=20261221-g7dfix", "video/mp4"],
    cultassocPoster: ["assets/culture-association-poster.jpg?v=20261221-g7dfix", "image/jpeg"],
    cultassocOpening: ["assets/cultassoc-opening.jpg", "image/jpeg"],
    cultassocEdu: ["assets/cultassoc-edu.jpg", "image/jpeg"],
    cultassocMovement: ["assets/cultassoc-movement.jpg", "image/jpeg"],
    cultassocPress: ["assets/cultassoc-press.jpg", "image/jpeg"],
    modlifeVideo: ["assets/modern-life-1930s-opening.mp4?v=20261221-g7dfix", "video/mp4"],
    modlifePoster: ["assets/modern-life-1930s-poster.jpg?v=20261221-g7dfix", "image/jpeg"],
    modlifeOpening: ["assets/modlife-opening.jpg", "image/jpeg"],
    modlifeCustoms: ["assets/modlife-customs.jpg", "image/jpeg"],
    modlifeHygiene: ["assets/modlife-hygiene.jpg", "image/jpeg"],
    modlifeCity: ["assets/modlife-city.jpg", "image/jpeg"],
    g7dl1Flag: ["assets/g7dl1-flag.webp", "image/webp"],
    g7dl1Gov: ["assets/g7dl1-gov.webp", "image/webp"],
    g7dl1Xilai: ["assets/g7dl1-xilai.webp", "image/webp"],
    g7dl1Wspolicy: ["assets/g7dl1-wspolicy.webp", "image/webp"],
    g7dl1Wsmona: ["assets/g7dl1-wsmona.webp", "image/webp"],
    g7dl1Wstakasago: ["assets/g7dl1-wstakasago.webp", "image/webp"],
    g7dl2Bank: ["assets/g7dl2-bank.webp", "image/webp"],
    g7dl2Keelung: ["assets/g7dl2-keelung.webp", "image/webp"],
    g7dl2Alishan: ["assets/g7dl2-alishan.webp", "image/webp"],
    g7dl2Sugar: ["assets/g7dl2-sugar.webp", "image/webp"],
    g7dl2Hatta: ["assets/g7dl2-hatta.webp", "image/webp"],
    g7dl2Fuel: ["assets/g7dl2-fuel.webp", "image/webp"],
    g7dl3Ntu: ["assets/g7dl3-ntu.webp", "image/webp"],
    g7dl3Lin: ["assets/g7dl3-lin.webp", "image/webp"],
    g7dl3Paper: ["assets/g7dl3-paper.webp", "image/webp"],
    g7dl3Koseki: ["assets/g7dl3-koseki.webp", "image/webp"],
    g7dl3Clock: ["assets/g7dl3-clock.webp", "image/webp"],
    g7dl3Beitou: ["assets/g7dl3-beitou.webp", "image/webp"],
    tw95Transcript: ["assets/taiwan-1895-opening.md", "text/plain;charset=utf-8"],
    wusheTranscript: ["assets/wushe-1930-opening.md", "text/plain;charset=utf-8"],
    rail08Transcript: ["assets/rail-1908-opening.md", "text/plain;charset=utf-8"],
    jiananTranscript: ["assets/jianan-industry-opening.md", "text/plain;charset=utf-8"],
    cultassocTranscript: ["assets/culture-association-opening.md", "text/plain;charset=utf-8"],
    modlifeTranscript: ["assets/modern-life-1930s-opening.md", "text/plain;charset=utf-8"],
    feb28Video: ["assets/february-28-opening.mp4?v=20261221-g7dl4f28", "video/mp4"],
    feb28Poster: ["assets/february-28-poster.jpg", "image/jpeg"],
    feb28Opening: ["assets/feb28-opening.jpg", "image/jpeg"],
    feb28Bg: ["assets/feb28-bg.jpg", "image/jpeg"],
    feb28Event: ["assets/feb28-event.jpg", "image/jpeg"],
    feb28Heal: ["assets/feb28-heal.jpg", "image/jpeg"],
    martialVideo: ["assets/taiwan-martial-law-opening.mp4?v=20261222-g7dl4ml", "video/mp4"],
    martialPoster: ["assets/taiwan-martial-law-poster.jpg", "image/jpeg"],
    martialOpening: ["assets/martial-opening.jpg", "image/jpeg"],
    martialLaw: ["assets/martial-law.jpg", "image/jpeg"],
    martialTerror: ["assets/martial-terror.jpg", "image/jpeg"],
    martialLosin: ["assets/martial-losin.jpg", "image/jpeg"],
    democVideo: ["assets/first-presidential-election-opening.mp4?v=20261223-g7dl4dm", "video/mp4"],
    democPoster: ["assets/first-presidential-election-poster.jpg?v=20261223-g7dl4dm", "image/jpeg"],
    democOpening: ["assets/democ-opening.jpg", "image/jpeg"],
    democPioneer: ["assets/democ-pioneer.jpg", "image/jpeg"],
    democLift: ["assets/democ-lift.jpg", "image/jpeg"],
    democVote: ["assets/democ-vote.jpg", "image/jpeg"],
    cstraitVideo: ["assets/cross-strait-1987-opening.mp4?v=20261224-g7dl5cs", "video/mp4"],
    cstraitPoster: ["assets/cross-strait-1987-poster.jpg?v=20261224-g7dl5cs", "image/jpeg"],
    cstraitOpening: ["assets/cstrait-opening.jpg", "image/jpeg"],
    cstraitWar: ["assets/cstrait-war.jpg", "image/jpeg"],
    cstraitPol: ["assets/cstrait-pol.jpg", "image/jpeg"],
    cstraitExchange: ["assets/cstrait-exchange.jpg", "image/jpeg"],
    diplomVideo: ["assets/taiwan-diplomacy-opening.mp4?v=20261225-g7dl5dp", "video/mp4"],
    diplomPoster: ["assets/taiwan-diplomacy-poster.jpg?v=20261225-g7dl5dp", "image/jpeg"],
    diplomOpening: ["assets/diplom-opening.jpg", "image/jpeg"],
    diplomUsaid: ["assets/diplom-usaid.jpg", "image/jpeg"],
    diplom1971: ["assets/diplom-1971.jpg", "image/jpeg"],
    diplomPragmatic: ["assets/diplom-pragmatic.jpg", "image/jpeg"],
    expzoneVideo: ["assets/export-zone-opening.mp4?v=20261226-g7dl6ez", "video/mp4"],
    expzonePoster: ["assets/export-zone-poster.jpg?v=20261226-g7dl6ez", "image/jpeg"],
    expzoneOpening: ["assets/expzone-opening.jpg", "image/jpeg"],
    expzoneReform: ["assets/expzone-reform.jpg", "image/jpeg"],
    expzoneBoom: ["assets/expzone-boom.jpg", "image/jpeg"],
    expzoneTech: ["assets/expzone-tech.jpg", "image/jpeg"],
    multicultVideo: ["assets/taiwan-multiculture-opening.mp4?v=20261227-g7dl6mc", "video/mp4"],
    multicultPoster: ["assets/taiwan-multiculture-poster.jpg?v=20261227-g7dl6mc", "image/jpeg"],
    multicultOpening: ["assets/multicult-opening.jpg", "image/jpeg"],
    multicultSocial: ["assets/multicult-social.jpg", "image/jpeg"],
    multicultCulture: ["assets/multicult-culture.jpg", "image/jpeg"],
    multicultGlobal: ["assets/multicult-global.jpg", "image/jpeg"],
    g7dl41945: ["assets/g7dl4-1945.webp", "image/webp"],
    g7dl4Woodcut: ["assets/g7dl4-woodcut.webp", "image/webp"],
    g7dl4Monument: ["assets/g7dl4-monument.webp", "image/webp"],
    g7dl4Order: ["assets/g7dl4-order.webp", "image/webp"],
    g7dl4Green: ["assets/g7dl4-green.webp", "image/webp"],
    g7dl4Losin: ["assets/g7dl4-losin.webp", "image/webp"],
    g7dl4Lei: ["assets/g7dl4-lei.webp", "image/webp"],
    g7dl4Lily: ["assets/g7dl4-lily.webp", "image/webp"],
    g7dl4Vote: ["assets/g7dl4-vote.webp", "image/webp"],
    g7dl5War: ["assets/g7dl5-war.webp", "image/webp"],
    g7dl5Slogan: ["assets/g7dl5-slogan.webp", "image/webp"],
    g7dl5Koowang: ["assets/g7dl5-koowang.webp", "image/webp"],
    g7dl5Usaid: ["assets/g7dl5-usaid.webp", "image/webp"],
    g7dl5Un: ["assets/g7dl5-un.webp", "image/webp"],
    g7dl5Passport: ["assets/g7dl5-passport.webp", "image/webp"],
    g7dl6Ntd: ["assets/g7dl6-ntd.webp", "image/webp"],
    g7dl6Ten: ["assets/g7dl6-ten.webp", "image/webp"],
    g7dl6Hsp: ["assets/g7dl6-hsp.webp", "image/webp"],
    g7dl6Indig: ["assets/g7dl6-indig.webp", "image/webp"],
    g7dl6Puppet: ["assets/g7dl6-puppet.webp", "image/webp"],
    g7dl6Eid: ["assets/g7dl6-eid.webp", "image/webp"],
    feb28Transcript: ["assets/february-28-opening.md", "text/plain;charset=utf-8"],
    martialTranscript: ["assets/taiwan-martial-law-opening.md", "text/plain;charset=utf-8"],
    democTranscript: ["assets/first-presidential-election-opening.md", "text/plain;charset=utf-8"],
    cstraitTranscript: ["assets/cross-strait-1987-opening.md", "text/plain;charset=utf-8"],
    diplomTranscript: ["assets/taiwan-diplomacy-opening.md", "text/plain;charset=utf-8"],
    expzoneTranscript: ["assets/export-zone-opening.md", "text/plain;charset=utf-8"],
    multicultTranscript: ["assets/taiwan-multiculture-opening.md", "text/plain;charset=utf-8"]
  };
  const rawMedia = document.getElementById("course-media")?.textContent;
  const urls = new Map();
  const cell = id => document.getElementById(id);
  const page = cell("lesson");
  const escapePanel = cell("escape-panel");
  const storyMap = cell("story-map");
  const century = cell("century");
  const place = cell("time-place");
  const dialog = cell("activity-dialog");
  const dialogBody = cell("dialog-body");
  const stagedAnswers = new Map();
  const expanded = new Map();
  let parsedMedia;
  let view = "overview";
  let selectedNight = "";
  let briefingVoice;
  const save = load();
  const stationPassed = id => escapeRoom.active ? escapeRoom.completed(id) : save.passed.includes(id);
  const reportSubmitted = () => escapeRoom.active ? escapeRoom.completed("report") : save.reportSubmitted;
  const returnButton = '<button type="button" class="button primary" data-hub-action="home">返回均一校園</button>';

  function load() {
    const clean = {passed: [], read: {}, watched: [], scienceWatched: [], last: "", report: {}, reportSubmitted: false, journeyDrafts: {}};
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey));
      if (!stored || typeof stored !== "object") return clean;
      for (const station of stations) {
        const prior = stored.read?.[station.id];
        if (Array.isArray(prior)) {
          clean.read[station.id] = station.clues.map(card => card.id).filter(id => prior.includes(id));
        }
      }
      clean.passed = Array.isArray(stored.passed)
        ? stations.map(station => station.id).filter(id => stored.passed.includes(id)) : [];
      clean.watched = Array.isArray(stored.watched)
        ? nights.map(night => night.id).filter(id => stored.watched.includes(id)) : [];
      clean.scienceWatched = Array.isArray(stored.scienceWatched)
        ? nights.map(night => night.id).filter(id => stored.scienceWatched.includes(id)) : [];
      clean.last = originalStationIds.has(stored.last) ? stored.last : "";
      for (const journey of course.journeys) {
        const draft = stored.journeyDrafts?.[journey.event];
        if (typeof draft === "string") clean.journeyDrafts[journey.event] = draft.slice(0, 450);
      }
      for (const [key] of course.report) {
        if (typeof stored.report?.[key] === "string") clean.report[key] = stored.report[key].slice(0, 450);
      }
      clean.reportSubmitted = stored.reportSubmitted === true;
    } catch {
      return clean;
    }
    return clean;
  }

  function persist() {
    try { localStorage.setItem(storageKey, JSON.stringify(save)); }
    catch { /* This page can still run when the browser blocks storage. */ }
  }

  function escape(value) {
    const chars = {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"};
    return String(value ?? "").replace(/[&<>"']/g, char => chars[char]);
  }

  function button(label, action, value = "", options = {}) {
    const classes = options.className || "button secondary";
    const pressed = options.pressed === undefined ? "" : ' aria-pressed="' + options.pressed + '"';
    const disabled = options.disabled ? " disabled" : "";
    return '<button type="button" class="' + classes + '" data-action="' + escape(action) +
      '" data-value="' + escape(value) + '"' + pressed + disabled + ">" + escape(label) + "</button>";
  }

  function option(value, name, selected = false) {
    return '<option value="' + escape(value) + '"' + (selected ? " selected" : "") + ">" + escape(name) + "</option>";
  }

  function references(ids) {
    return '<ul class="source-links">' + ids.map(id => {
      const [label, url] = course.sources[id];
      return '<li><a href="' + escape(url) + '" target="_blank" rel="noopener noreferrer">' + escape(label) + "</a></li>";
    }).join("") + "</ul>";
  }

  function mediaURL(key) {
    const [path, type] = mediaFiles[key];
    if (!rawMedia) return path;
    if (!urls.has(key)) {
      parsedMedia ??= JSON.parse(rawMedia);
      const binary = atob(parsedMedia[key]);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      urls.set(key, URL.createObjectURL(new Blob([bytes], {type})));
    }
    return urls.get(key);
  }

  function openDialog(title, className = "") {
    dialog.className = "activity-dialog " + className;
    cell("dialog-title").textContent = title;
    dialogBody.replaceChildren();
    if (!dialog.open) dialog.showModal();
    return dialogBody;
  }

  function openDavidCase() {
    const target = openDialog("深入個案｜大衛像，為何轉了彎？", "case");
    const frame = document.createElement("iframe");
    frame.title = "大衛像原有的互動調查";
    frame.setAttribute("allowfullscreen", "");
    const standalone = cell("embedded-david-case");
    if (standalone && rawMedia) {
      const caseHTML = JSON.parse(standalone.textContent);
      const mediaTag = '<script type="application/json" id="embedded-media">' + rawMedia + '</' + 'script>';
      frame.srcdoc = caseHTML.replace("<!--CASE_MEDIA-->", mediaTag);
    } else {
      frame.src = "david.html";
    }
    target.append(frame);
  }

  function sources() {
    const target = openDialog("教材與史料");
    const journey = currentJourney();
    const ids = journey ? [...new Set(journey.steps.flatMap(step => step.clues.flatMap(clue => clue.sources)))]
      : Object.keys(course.sources).filter(id => id !== "scope");
    target.innerHTML = '<p>' + escape(journey?.sourceIntro || "九年級世界史｜從文藝復興接到宗教改革、科學革命與啟蒙運動。") + '</p>' +
      '<p>各站使用館藏、書信、書籍序文或歷史文件的中文摘要，連結可查原件或機構說明。標為情境重建的畫面是教學示意。資料查核日期 ' +
      escape(journey?.checked ?? course.checked) + "。</p>" + references(ids);
  }

  function placeChoices() {
    const entry = groups.find(group => group[0] === century.value) || groups[1];
    place.innerHTML = entry[2].map(id => {
      const station = byId.get(id);
      return option(id, station.place + "｜" + station.year, id === view);
    }).join("");
  }

  function nextEscapeTask() {
    return escapeRoom.fragments().find(fragment => fragment.missing.length)?.missing[0];
  }

  function showEscapeHelp(focus) {
    const task = nextEscapeTask();
    if (!task) return;
    const name = task === "puzzle" ? "第二道史料鎖" : steps[stepIndexes.get(task)].label;
    cell("escape-message").textContent = "返校門還沒開啟。先完成「" + name + "」。";
    cell("escape-help").hidden = false;
    if (focus) {
      escapePanel.focus({preventScroll: true});
      escapePanel.scrollIntoView({block: "nearest"});
    }
  }

  function syncEscapePanel() {
    escapePanel.hidden = !escapeRoom.active;
    if (!escapeRoom.active) return;
    const fragments = escapeRoom.fragments();
    const count = fragments.filter(fragment => fragment.missing.length === 0).length;
    const ready = count === fragments.length;
    escapePanel.classList.toggle("escape-open", ready);
    cell("escape-status").textContent = count + "／" + fragments.length + " 枚 · " + (ready ? "返校門已開啟" : "返校門鎖定");
    cell("escape-fragments").innerHTML = fragments.map(({label, missing}) =>
      '<li class="escape-fragment' + (missing.length ? "" : " collected") + '">' +
      '<span class="fragment-icon" aria-hidden="true"></span><span>' + escape(label) + '</span><span class="sr-only">' +
      (missing.length ? "，待取得" : "，已取得") + "</span></li>"
    ).join("");
    cell("escape-guide").textContent = ready ? "點選「返回均一校園」就能離開。"
      : "手錶失去返航座標。完成史料任務，集齊碎片就能打開返校門。";
    if (ready) cell("escape-help").hidden = true;
    else if (!cell("escape-help").hidden) showEscapeHelp(false);
    if (cell("report-return")) cell("report-return").hidden = !ready;
    if (cell("report-missing")) cell("report-missing").hidden = ready;
  }

  function goToEscapeTask() {
    const task = nextEscapeTask();
    if (!task) return;
    if (task !== "puzzle" && task !== view) {
      navigate(task);
      return;
    }
    const area = task === "puzzle" ? cell("escape-puzzle")
      : task === "report" ? cell("report-form")
      : task === currentJourney()?.debrief ? cell("journey-report")
      : cell("station-task").hidden ? page.querySelector(".activity") : cell("station-task");
    area?.scrollIntoView({block: "start"});
    area?.querySelector("input, summary, select, textarea, button")?.focus({preventScroll: true});
  }

  function syncWatch() {
    const step = steps[stepIndexes.get(view)];
    const station = byId.get(view);
    const journey = currentJourney();
    cell("travel-form").closest("details").hidden = Boolean(journey);
    if (journey) {
      const index = journey.route.findIndex(item => item.id === view);
      storyMap.hidden = false;
      cell("chapter-position").textContent = journey.title + " · " +
        (index === 0 || index === journey.route.length - 1 ? step.label : "調查 " + index + "／" + journey.steps.length);
      cell("scene-coordinate").textContent = station ? station.year + "｜" + station.place : step.coordinate;
      cell("route-progress").textContent = "可回看已開啟的調查站。";
      cell("resume-journey").hidden = true;
      cell("route").innerHTML = journey.route.map(item => {
        const locked = !escapeRoom.canVisit(item.id);
        const active = item.id === view ? ' aria-current="step"' : "";
        return '<button type="button" class="route-stop" data-action="go" data-value="' + escape(item.id) + '"' +
          active + (locked ? " disabled" : "") + ">" + escape(item.label) +
          (locked ? ' <span class="note">待解鎖</span>' : "") + "</button>";
      }).join("");
      return;
    }
    if (initialEra[view]) century.value = initialEra[view];
    placeChoices();
    const shortEvent = Boolean(escapeRoom.room?.puzzle);
    storyMap.hidden = shortEvent;
    cell("chapter-position").textContent = shortEvent ? step.label
      : "第 " + step.number + " 幕／共 " + course.chapters.length + " 幕 · " + step.chapter;
    cell("scene-coordinate").textContent = station ? station.year + "｜" + station.place : step.coordinate;
    cell("route-progress").textContent = "史料任務 " + [...originalStationIds].filter(stationPassed).length + "／" + originalStationIds.size + " 完成";
    cell("resume-journey").hidden = Boolean(escapeRoom.active) || (!save.last && !save.reportSubmitted);
    cell("route").innerHTML = course.chapters.map(chapter => {
      const links = chapter.steps.map(item => {
        const status = stationPassed(item.id) ? '<span class="tick" aria-label="已完成">✓</span>' : "";
        const active = item.id === view ? ' aria-current="step"' : "";
        return '<button type="button" class="route-stop" data-action="go" data-value="' + escape(item.id) +
          '"' + active + "><span>" + escape(item.label) + "</span>" + status + "</button>";
      }).join("");
      return '<div class="route-group"><p class="route-label">' + escape(chapter.title) + "</p>" + links + "</div>";
    }).join("");
  }

  function nextAction(id, className = "button primary") {
    const journey = currentJourney();
    if (journey) {
      const index = journey.route.findIndex(step => step.id === id);
      const step = journey.route[index];
      return '<div class="actions">' + button(step.nextLabel || "前往調查結論", "go", journey.route[index + 1].id, {className}) + "</div>";
    }
    const index = stepIndexes.get(id);
    const step = steps[index];
    return '<div class="story-next"><p>' + escape(step.nextGuide) + "</p>" +
      button(step.nextLabel, "go", steps[index + 1].id, {className}) + "</div>";
  }

  function titleLengthClass(text, cuts) {
    const len = String(text || "").trim().length;
    if (len >= cuts[2]) return "xlong";
    if (len >= cuts[1]) return "long";
    if (len >= cuts[0]) return "medium";
    return "short";
  }

  function journeyBriefing(journey) {
    const europeEvents = new Set(["luther", "galileo", "encyclopedie"]);
    const chapter = course.journeys.filter(part => europeEvents.has(part.event)).indexOf(journey) + 1;
    const titleTier = titleLengthClass(journey.subtitle, [19, 31, 45]);
    const copy = '<p class="caption">' + escape(journey.scene) + '</p><h1 data-title-len="' + titleTier + '">' +
      escape(journey.subtitle) + '</h1><p class="stage-lead">' + escape(journey.opening) +
      '</p>';
    const film = journey.film;
    const poster = journey.poster;
    const hasNavigationVoice = !film && !poster && window.speechSynthesis && window.SpeechSynthesisUtterance;
    const stillPanel = poster ? '<figure class="opening-film briefing-still"><img src="' +
      escape(mediaURL(poster[0])) + '" alt="' + escape(poster[2]) + '"><figcaption class="film-caption"><span>' +
      escape(poster[3]) + '</span></figcaption></figure>' : "";
    const layoutClass = "opening-layout" + (titleTier === "long" || titleTier === "xlong" ? " opening-layout-wide" : "");
    const opening = film ? '<div class="' + layoutClass + '"><div class="opening-copy">' + copy + '</div>' +
      openingFilm(journey.subtitle, ...film, journey.filmCaption || "情境重建 · 臺灣國語旁白 · 繁中字幕") + '</div>'
      : poster ? '<div class="' + layoutClass + '"><div class="opening-copy">' + copy + '</div>' + stillPanel + '</div>' : copy;
    page.innerHTML = '<section class="journey-briefing">' + opening +
      '<div class="journey-footer">' +
      '<div class="journey-bridge"><p class="caption">' + escape(journey.kicker || journey.briefingLabel || ("近代歐洲的變革 · 第 " + chapter + " 關")) + '</p><h2>' +
      escape(journey.method) + '</h2><p>' + escape(journey.bridge) + '</p></div>' +
      '<div class="journey-cta"><div class="actions">' + button("開始調查", "go", journey.steps[0].id, {className: "button primary"}) +
      (hasNavigationVoice ? button("播放導航語音", "journey-voice") : "") +
      '</div><p id="journey-voice-status" class="note" role="status">' + escape(journey.cue) + "</p></div></div></section>";
    if (film) bindFilm(page.querySelector(".actions button"));
  }

  function playBriefing() {
    const journey = currentJourney();
    const status = cell("journey-voice-status");
    const control = page.querySelector('[data-action="journey-voice"]');
    if (!journey || !status || !control) return;
    if (briefingVoice) {
      stopBriefing();
      status.textContent = journey.cue;
      return;
    }
    const voice = new SpeechSynthesisUtterance(journey.opening + journey.cue);
    voice.lang = "zh-TW";
    voice.rate = 0.9;
    const finish = message => {
      if (briefingVoice !== voice) return;
      briefingVoice = undefined;
      control.textContent = "播放導航語音";
      status.textContent = message;
    };
    voice.onend = () => finish(journey.cue);
    voice.onerror = () => finish("這台裝置暫時無法朗讀，仍可閱讀上方的簡報。");
    briefingVoice = voice;
    control.textContent = "停止導航語音";
    status.textContent = "正在朗讀任務簡報。";
    window.speechSynthesis.speak(voice);
  }

  function stopBriefing() {
    if (!briefingVoice) return;
    briefingVoice = undefined;
    window.speechSynthesis.cancel();
    const control = page.querySelector('[data-action="journey-voice"]');
    if (control) control.textContent = "播放導航語音";
  }

  function journeyDebrief(journey) {
    const complete = escapeRoom.completed(journey.debrief);
    const final = journey.event === "encyclopedie";
    const review = final ? '<section class="journey-review"><h3>從歐洲變革看到世界</h3><ol>' +
      course.journeys.filter(part => ["luther", "galileo", "encyclopedie"].includes(part.event)).map(part => '<li><strong>' + escape(part.title) + '｜' + escape(part.method) +
        '</strong><p>' + escape(part.insight) + '</p></li>').join("") +
      '</ol><p class="note">這是調查順序。幾場變革在年代上有所重疊，促成變革的條件也不同。</p>' +
      '<p>書籍、研究與制度觀念經由翻譯、出版、貿易和跨洋交流流傳。歐洲國家也透過殖民與奴役擴張權力。海地革命與《世界人權宣言》讓我們看見，世界各地的人如何反抗壓迫、協商權利，並重新界定自由和平等。</p></section>'
      : '<p class="journey-bridge">' + escape(journey.insight) + '</p>';
    page.innerHTML = '<p class="caption">' + escape(journey.title) + '</p><h2>提交調查結論</h2><p class="stage-lead">' +
      escape(journey.report.prompt) + '</p>' + (journey.report.reviewClues ? notebookMarkup(journey.steps) : "") +
      '<form id="journey-report" class="task"><div class="field">' +
      '<label for="journey-answer">我的調查結論</label><textarea id="journey-answer" rows="5" maxlength="450" required>' +
      escape(save.journeyDrafts[journey.event]) + '</textarea></div><div class="actions">' +
      '<button class="button primary" type="submit">提交</button></div></form>' +
      '<section id="journey-reference" class="seal" tabindex="-1"' + (complete ? "" : " hidden") +
      '><h3>參考答案</h3><p>' + escape(journey.report.example) + '</p>' +
      references(journey.report.sources) + review + '<div class="actions">' +
      button("下載調查報告與參考答案", "download-journey-report") + returnButton +
      '</div><p class="feedback" id="journey-download-status" aria-live="polite"></p></section>';
  }

  function nativeFullscreenSupported() {
    return Boolean(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  }

  function openingFilm(title, video, poster, transcript, caption, launchLabel = "播放開場影片") {
    return '<figure class="opening-film"><div class="film-screen">' +
      '<video id="opening-movie" controls playsinline preload="metadata"' +
      ' aria-label="' + escape(title) + '" data-film-title="' + escape(title) + '" poster="' +
      escape(mediaURL(poster)) + '" src="' + escape(mediaURL(video)) + '"></video>' +
      '<button type="button" class="button primary film-launch" id="film-launch" data-action="play-film">' +
      '<span class="play-icon" aria-hidden="true"></span>' + escape(launchLabel) + '</button></div>' +
      '<figcaption class="film-caption"><span>' + escape(caption) + '</span>' +
      '<span class="film-caption-tools">' +
      '<button type="button" class="link-button film-expand-link" data-action="expand-film" aria-haspopup="dialog">放大觀看</button>' +
      '</span></figcaption>' +
      '<p id="film-feedback" class="feedback" role="status" hidden>影片暫時無法播放，請直接沿著線索開始調查。</p></figure>';
  }

  function expandFilm() {
    const movie = cell("opening-movie");
    if (!movie) return;
    const title = movie.dataset.filmTitle || movie.getAttribute("aria-label") || "放大觀看影片";
    const startTime = Number.isFinite(movie.currentTime) ? movie.currentTime : 0;
    const wasMuted = movie.muted;
    const volume = movie.volume;
    const rate = movie.playbackRate || 1;
    movie.pause();

    const target = openDialog(title, "film-theater");
    const theaterVideo = document.createElement("video");
    theaterVideo.id = "theater-movie";
    theaterVideo.controls = true;
    theaterVideo.playsInline = true;
    theaterVideo.preload = "auto";
    theaterVideo.setAttribute("aria-label", title);
    if (movie.poster) theaterVideo.poster = movie.poster;
    theaterVideo.src = movie.currentSrc || movie.src;
    theaterVideo.muted = wasMuted;
    theaterVideo.volume = volume;
    theaterVideo.playbackRate = rate;

    const tools = document.createElement("div");
    tools.className = "film-theater-tools";
    const note = document.createElement("p");
    note.className = "note";
    note.id = "theater-feedback";
    note.textContent = "已開啟放大劇院畫面；按 Esc 或點「返回學習任務」即可回到原處繼續。";
    tools.append(note);

    if (nativeFullscreenSupported()) {
      const fsBtn = document.createElement("button");
      fsBtn.type = "button";
      fsBtn.className = "button secondary";
      fsBtn.textContent = "系統全螢幕";
      fsBtn.addEventListener("click", async () => {
        try {
          if (theaterVideo.requestFullscreen) await theaterVideo.requestFullscreen();
          else if (theaterVideo.webkitRequestFullscreen) theaterVideo.webkitRequestFullscreen();
          else if (theaterVideo.webkitEnterFullscreen) theaterVideo.webkitEnterFullscreen();
        } catch {
          note.textContent = "目前瀏覽器環境不支援系統全螢幕，已以最大劇院畫面顯示。";
        }
      });
      tools.append(fsBtn);
    }

    target.append(theaterVideo, tools);
    const launch = cell("film-launch");
    if (launch) launch.hidden = true;

    const resumePlayback = () => {
      if (startTime > 0 && Number.isFinite(theaterVideo.duration)) {
        theaterVideo.currentTime = Math.min(startTime, Math.max(0, theaterVideo.duration - 0.1));
      }
      theaterVideo.play().catch(() => {});
    };
    if (theaterVideo.readyState >= 1) resumePlayback();
    else theaterVideo.addEventListener("loadedmetadata", resumePlayback, {once: true});
  }

  function syncTheaterBack() {
    const theaterVideo = cell("theater-movie");
    const movie = cell("opening-movie");
    if (!theaterVideo) return;
    const latestTime = Number.isFinite(theaterVideo.currentTime) ? theaterVideo.currentTime : 0;
    const latestMuted = theaterVideo.muted;
    const latestVolume = theaterVideo.volume;
    theaterVideo.pause();
    if (movie) {
      movie.muted = latestMuted;
      movie.volume = latestVolume;
      const applyTime = () => {
        if (latestTime > 0 && Number.isFinite(movie.duration)) {
          movie.currentTime = Math.min(latestTime, Math.max(0, movie.duration - 0.05));
        }
      };
      if (movie.readyState >= 1) applyTime();
      else {
        movie.addEventListener("loadedmetadata", applyTime, {once: true});
        movie.load();
      }
    }
  }

  function bindFilm(onward) {
    const movie = cell("opening-movie");
    const launch = cell("film-launch");
    const feedback = cell("film-feedback");
    movie.addEventListener("playing", () => {
      if (document.activeElement === launch) movie.focus();
      launch.hidden = true;
      feedback.hidden = true;
      if (onward) onward.className = "button primary";
    });
    movie.addEventListener("error", () => {
      launch.hidden = true;
      feedback.hidden = false;
      if (onward) onward.className = "button primary";
    });
  }

  function overview() {
    page.innerHTML = '<div class="opening-layout"><div class="opening-copy"><p class="caption">九年級歷史 · 文藝復興</p>' +
      '<h1>大衛像，<br>為何轉了彎？</h1><p class="stage-lead">佛羅倫斯街頭，工人拖著一尊巨大的大理石像前進。' +
      '它原來要送到哪裡？留意影片裡的委託與選址會議。</p></div>' +
      openingFilm("大衛像，為何轉了彎？", "video", "poster", "transcript", "情境重建 · 臺灣國語旁白與繁中字幕") +
      '</div>' + nextAction("overview", "button secondary");
    bindFilm(page.querySelector(".story-next button"));
  }

  function davidViewMarkup(perspective) {
    return "<h4>" + escape(perspective.question) + "</h4><p>" + escape(perspective.detail) +
      "</p>" + references(perspective.sources);
  }

  function finale() {
    const firstView = course.davidViews.find(perspective => perspective.id === "city");
    const david = byId.get("art").clues.find(card => card.id === "david");
    page.innerHTML = '<h2>大衛像抵達了市政廳前</h2>' +
      '<p class="stage-lead">1504 年 5 月，工人把原為大教堂委託的雕像運到佛羅倫斯市政廳門前。選址改變後，市民能在城市的公共空間看見大衛，並賦予它新的意義。</p>' +
      references(["move", "council"]) +
      '<section class="viewpoint" aria-labelledby="viewpoint-title"><div><h3 id="viewpoint-title">同一尊雕像，可以怎麼解讀？</h3>' +
      '<div class="viewpoint-controls" role="group" aria-label="選擇觀看《大衛像》的角度">' +
      course.davidViews.map(perspective => button(perspective.label, "david-view", perspective.id,
        {pressed: perspective === firstView})).join("") +
      '</div><div class="viewpoint-answer" id="david-view-answer" aria-live="polite" aria-atomic="true">' +
      davidViewMarkup(firstView) + "</div></div>" + imageMarkup(david.image) + "</section>" +
      button("查看搬運與選址個案", "case", "", {className: "link-button"}) + nextAction("finale");
  }

  function registered(station) {
    return save.read[station.id] || [];
  }

  function imageMarkup(image, clueId = "") {
    if (!image) return "";
    const zoomLabel = escape(image.zoomLabel || "放大印本");
    const imageElement = '<img loading="lazy" src="' + escape(image.media ? mediaURL(image.media) : image.url) +
      '" alt="' + escape(image.alt) + '" referrerpolicy="no-referrer">';
    const preview = image.media && clueId
      ? '<button type="button" class="clue-image-button" aria-label="' + zoomLabel + '" aria-haspopup="dialog" data-action="zoom-clue" data-value="' +
        escape(clueId) + '">' + imageElement + '<span aria-hidden="true">' + zoomLabel + '</span></button>'
      : imageElement;
    return '<figure class="clue-media">' + preview + '<figcaption><a href="' + escape(image.page) +
      '" target="_blank" rel="noopener noreferrer">' + escape(image.credit) + "</a></figcaption></figure>";
  }

  function investigationMarkup(station) {
    const scene = station.investigation;
    const markers = scene.points.map(point => {
      const card = escape(point.clue);
      const open = expanded.get(station.id)?.has(point.clue) ?? false;
      return '<button type="button" class="scene-point" data-action="scene-clue" data-value="' + card +
        '" data-read="' + registered(station).includes(point.clue) + '" aria-controls="station-clue-' + card +
        '" aria-expanded="' + open + '" style="--spot-x:' + point.x + '%;--spot-y:' + point.y + '%">' +
        escape(point.label) + "</button>";
    }).join("");
    return '<figure class="investigation-scene"><div class="investigation-picture"><img src="' +
      escape(mediaURL(scene.media)) + '" alt="' + escape(scene.alt) + '">' +
      markers + "</div><figcaption>" + escape(scene.caption) + "</figcaption></figure>";
  }

  function modelMarkup(model) {
    if (!model) return "";
    const [center, orbiting] = model;
    return '<figure class="model-diagram"><div class="model-track" aria-hidden="true"><span class="model-center">' +
      escape(center) + '</span><span class="model-body">' + escape(orbiting) + '</span></div><figcaption>' +
      escape(orbiting + "繞" + center + "運行 · 概念示意") + "</figcaption></figure>";
  }

  function clueMarkup(station, card) {
    const read = registered(station).includes(card.id);
    const open = expanded.get(station.id)?.has(card.id) ? " open" : "";
    const passage = card.excerpt ? '<figure class="literary-excerpt"><blockquote lang="' + escape(card.excerpt[0]) + '">' +
      escape(card.excerpt[1]) + '</blockquote><figcaption>' + escape(card.excerpt[2]) + "</figcaption></figure>" : "";
    return '<details class="clue" id="station-clue-' + escape(card.id) + '" data-clue="' + escape(card.id) +
      '"' + open + '><summary><span>' +
      escape(card.title) + '</span><span class="clue-mark">' + (read ? "已閱讀" : "展開") + '</span></summary>' +
      '<div class="clue-content">' + passage + '<p>' + escape(card.note) + "</p>" +
      modelMarkup(card.model) + imageMarkup(card.image, card.id) +
      references(card.sources) + "</div></details>";
  }

  function recordClue(station, detail) {
    if (!detail.isConnected || view !== station.id) return;
    const key = detail.dataset.clue;
    const opened = expanded.get(station.id) || new Set();
    if (detail.open) {
      opened.add(key);
      if (!registered(station).includes(key)) {
        save.read[station.id] = [...registered(station), key];
        persist();
      }
    } else {
      opened.delete(key);
    }
    expanded.set(station.id, opened);
    const read = registered(station).includes(key);
    detail.querySelector(".clue-mark").textContent = read ? "已閱讀" : "展開";
    const point = page.querySelector('[aria-controls="' + detail.id + '"]');
    if (point) {
      point.setAttribute("aria-expanded", String(detail.open));
      point.dataset.read = String(read);
    }
    cell("cards-status").textContent = registered(station).length + "／" + station.clues.length + " 已閱讀";
    taskAvailability(station);
  }

  const viewedNights = () => view === "science-observe" ? save.scienceWatched : save.watched;
  const nightsFor = station => station.observations || nights;

  function observationMarkup(station) {
    const records = nightsFor(station);
    const historical = Boolean(station.observations);
    const viewed = viewedNights();
    const seen = records.find(night => night.id === selectedNight);
    const [left, right] = historical ? ["東側", "西側"] : ["木星左方", "右方"];
    const directions = historical ? '<div class="observation-axes" aria-hidden="true"><span>東</span><span>西</span></div>' : "";
    const positions = seen
      ? directions + '<div class="observation" aria-hidden="true"><span class="observed-side">' +
        '<i class="star"></i>'.repeat(seen.left) + '</span><span class="planet">木星</span><span class="observed-side">' +
        '<i class="star"></i>'.repeat(seen.right) + '</span></div><p aria-live="polite">' +
        escape(seen.label + "，" + left + " " + seen.left + " 個光點，" + right + " " + seen.right + " 個。") + "</p>"
      : '<p class="note">' + (historical ? "選一個日期開始觀測。" : "選一個觀察夜晚，開始紀錄。") + "</p>";
    const rows = records.filter(night => viewed.includes(night.id));
    const log = historical && rows.length ? '<table class="observation-log"><caption>已記錄的觀察</caption>' +
      '<thead><tr><th scope="col">1610 年</th><th scope="col">東側光點</th><th scope="col">西側光點</th></tr></thead><tbody>' +
      rows.map(night => '<tr><th scope="row">' + escape(night.label) + '</th><td>' + night.left + '</td><td>' +
        night.right + "</td></tr>").join("") + "</tbody></table>" : "";
    const caption = historical
      ? "按日期比較木星兩側的光點。畫面依原書的方向與個數重畫，距離經簡化。1 月 9 日因陰天無法觀測。"
      : "三個晚上的位置為教學示意。各光點方位的改變可以對照伽利略的原書紀錄。";
    return "<h3>" + (historical ? "望遠鏡觀測簿" : "切換三個晚上的望遠鏡紀錄") +
      '</h3><p class="note">' + escape(caption) + '</p><div class="night-tools">' +
      records.map(night => button(night.label + (viewed.includes(night.id) ? " ✓" : ""),
        "observe", night.id, {pressed: night.id === selectedNight})).join("") + "</div>" +
      positions + log + references([historical ? "galileoRecords" : "galileo"]);
  }

  function response(station) {
    if (!stagedAnswers.has(station.id)) stagedAnswers.set(station.id, {selected: [], feedback: ""});
    return stagedAnswers.get(station.id);
  }

  function taskAvailability(station) {
    if (stationPassed(station.id)) return;
    const observed = !station.experiment || nightsFor(station).every(night => viewedNights().includes(night.id));
    const good = registered(station).length === station.clues.length && observed;
    const needed = cell("task-needed");
    const task = cell("station-task");
    if (!needed || !task) return;
    needed.hidden = good;
    task.hidden = !good;
  }

  function optionsFor(station) {
    const task = station.task;
    const answers = response(station).selected;
    if (task.kind === "pair") {
      return '<div class="match-fields">' + task.rows.map(([id, name], i) => '<div class="field"><label for="match-' +
        escape(id) + '">' + escape(name) + '</label><select id="match-' + escape(id) + '" data-match-index="' +
        i + '">' + option("", "請選擇") + task.options.map(([key, label]) => option(key, label, answers[i] === key)).join("") +
        "</select></div>").join("") + "</div>";
    }
    const choices = task.options.map(([key, label]) => button(label, "pick", key, {
      pressed: task.kind === "choice" ? answers.includes(key) : undefined,
      disabled: task.kind === "order" && answers.includes(key)
    })).join("");
    const arranged = task.kind === "order" && answers.length
      ? '<ol class="chosen-order">' + answers.map(key =>
        "<li>" + escape(task.options.find(item => item[0] === key)[1]) + "</li>").join("") + "</ol>" : "";
    return '<div class="choices">' + choices + "</div>" + arranged;
  }

  function escapePuzzle(puzzle) {
    if (escapeRoom.completed("puzzle")) {
      return '<div class="escape-puzzle-complete"><h4>已解開史料鎖</h4><p>' +
        escape(puzzle.explanation) + '</p><div class="actions">' + returnButton + "</div></div>";
    }
    const options = puzzle.options.map(([key, label]) =>
      '<label class="escape-choice"><input type="radio" name="evidence" value="' + escape(key) +
      '" required><span>' + escape(label) + "</span></label>"
    ).join("");
    return '<form class="escape-puzzle" id="escape-puzzle"><h4>第二道史料鎖</h4>' +
      '<fieldset><legend>' + escape(puzzle.prompt) + '</legend>' + options + '</fieldset>' +
      '<p class="feedback" id="escape-puzzle-feedback" role="status"></p>' +
      '<button class="button primary" type="submit">核對碎片線索</button></form>';
  }

  function renderTask(station) {
    const target = cell("station-task");
    if (!target) return;
    if (stationPassed(station.id)) {
      target.className = "seal";
      target.hidden = false;
      const puzzle = escapeRoom.room?.puzzle;
      target.innerHTML = "<h3>已取得本站證據</h3><p>" + escape(station.seal) + "</p>" +
        (puzzle ? escapePuzzle(puzzle) : nextAction(station.id));
      return;
    }
    const task = station.task;
    const instruction = task.kind === "choice" ? "請選 " + task.pick + " 項，再核對證據。"
      : task.kind === "order" ? "依序點入 " + task.answer.length + " 項，順序不合時可重排。"
      : "每個位置選一項最相關的線索。";
    target.className = "task";
    target.innerHTML = "<h3>" + escape(task.prompt) + '</h3><p class="note">' + escape(instruction) +
      "</p>" + optionsFor(station) + '<p class="feedback" id="task-feedback" aria-live="polite">' +
      escape(response(station).feedback) + '</p><div class="actions">' +
      button("核對證據", "check", "", {className: "button primary"}) +
      (task.kind === "order" ? button("重排", "clear-answer") : "") + "</div>";
    taskAvailability(station);
  }

  function stationPage(station) {
    const film = station.film ? openingFilm(station.filmTitle, ...station.film,
      "情境重建 · 臺灣華語旁白 · 繁中字幕", station.filmLabel || "播放事件發展影片") : "";
    const investigation = station.investigation ? investigationMarkup(station) : "";
    const question = station.question ? '<p class="station-question"><strong>以人為本的提問</strong>' +
      escape(station.question) + "</p>" : "";
    const experiment = station.experiment ? '<section class="experiment" id="observation-panel">' +
      observationMarkup(station) + "</section>" : "";
    const stationTitleTier = titleLengthClass(station.title, [23, 37, 49]);
    page.innerHTML = '<p class="caption">' + escape(station.unit) + '</p><h2 data-title-len="' + stationTitleTier + '">' +
      escape(station.title) + '</h2><p class="stage-lead">' + escape(station.lead) +
      '</p>' + question + film + investigation + '<section class="activity"><div class="activity-title"><h3>打開史料卡</h3><span class="note" id="cards-status">' +
      registered(station).length + "／" + station.clues.length + ' 已閱讀</span></div><div class="cards">' +
      station.clues.map(card => clueMarkup(station, card)).join("") + "</div></section>" + experiment +
       '<p class="note message-box" id="task-needed"' + (stationPassed(station.id) ? " hidden" : "") +
      '>讀完本站的史料卡' + (station.observations ? "並查看三筆觀測紀錄" : station.experiment ? "並查看三個觀察夜晚" : "") +
      '，就能核對你的推理。</p><section id="station-task"></section>';
    if (station.film) bindFilm();
    page.querySelectorAll("details[data-clue]").forEach(detail => {
      detail.addEventListener("toggle", () => recordClue(station, detail));
    });
    page.querySelectorAll(".clue-media img").forEach(img => {
      img.addEventListener("error", () => { img.hidden = true; });
    });
    renderTask(station);
  }

  function impactPage() {
    const rows = course.impact.map(item => "<tr><th scope=\"row\">" +
      escape(item.name) + '</th><td class="impact-question">' +
      escape(byId.get(item.source).question) + "</td><td><p>" + escape(item.link) + "</p><p>" +
      escape(item.change) + "</p></td><td>" + escape(item.cause) + "</td></tr>").join("");
    page.innerHTML = '<p class="caption">第四課接到第五課</p><h2>以人為本怎麼影響近代歐洲？</h2>' +
      '<p class="stage-lead">文藝復興重視人能閱讀、觀察和判斷。到了第五課，這些做法也出現在信仰、自然與制度的討論裡。沿著提問找一條線索，再看各場變革有哪些促成條件。</p>' +
      '<div class="impact-scroll" role="region" tabindex="0" aria-label="歐洲變革比較表"><table><thead><tr>' +
      '<th scope="col">主題</th><th scope="col">新的提問</th><th scope="col">做法與影響</th><th scope="col">促成條件</th>' +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>" + nextAction("impact");
  }

  function notebookMarkup(steps = originalSteps) {
    const cards = steps.flatMap(step => {
      const station = byId.get(step.id);
      return station ? station.clues.filter(card => registered(station).includes(card.id)) : [];
    });
    if (!cards.length) return "";
    const notes = cards.map(card => "<li><strong>" + escape(card.title) + "</strong><p>" +
      escape(card.note) + "</p></li>").join("");
    return '<details class="notebook"><summary>回看已讀史料（' + cards.length + " 則）</summary><ul>" +
      notes + "</ul></details>";
  }

  function reportPage() {
    const fields = course.report.map(([key, label, hint]) => '<div class="field"><label for="report-' +
      escape(key) + '">' + escape(label) + '</label><p class="note" id="hint-' + escape(key) + '">' +
      escape(hint) + '</p><textarea id="report-' + escape(key) + '" aria-describedby="hint-' +
      escape(key) + '" data-report="' + escape(key) + '" maxlength="450"' +
      (key === "bridge" ? ' rows="5" required' : "") + ">" + escape(save.report[key]) + "</textarea></div>").join("");
    const modelAnswers = course.report.map(([key, label]) => {
      const answer = course.reportExamples[key];
      const review = answer.review ? '<p class="message-box">' + escape(answer.review) + "</p>" : "";
      return '<div class="report-answer"><h4>' + escape(answer.title || label) + "</h4><p>" +
        escape(answer.text) + "</p>" + review + references(answer.sources) + "</div>";
    }).join("");
    page.innerHTML = '<h2>我的文藝復興調查紀錄</h2>' +
      '<p class="stage-lead">回想每一次跳躍找到的線索。前三題各寫一至兩句，最後用證據寫一段結論。提交後可逐題對照參考答案。</p>' +
      notebookMarkup() +
      '<form id="report-form" novalidate><div class="report-fields">' + fields + '</div><div class="actions">' +
      '<button type="submit" class="button primary">提交</button>' +
      button("複製調查紀錄", "copy-report", "", {className: "link-button"}) +
      '</div><p class="feedback" id="copy-status" aria-live="polite"></p></form>' +
      '<section class="seal" id="report-reference" tabindex="-1" aria-labelledby="report-reference-title"' +
       (reportSubmitted() ? "" : " hidden") + '><h3 id="report-reference-title">參考答案</h3>' +
       modelAnswers + '<div class="actions">' +
       button("下載調查報告與參考答案", "download-renaissance-report") +
       '<div id="report-return">' + returnButton + '</div>' +
       '<button type="button" id="report-missing" class="button secondary" data-action="escape-task" hidden>前往待完成的任務</button>' +
       '</div><p class="feedback" id="report-download-status" aria-live="polite"></p></section>';
  }

  function safeFileName(text) {
    return String(text || "調查報告").replace(/[\\/:*?"<>|\r\n]+/g, "_").replace(/\s+/g, "").slice(0, 60) || "調查報告";
  }

  function formatDownloadStamp() {
    const now = new Date();
    const pad = n => String(n).padStart(2, "0");
    return now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate()) + " " +
      pad(now.getHours()) + ":" + pad(now.getMinutes());
  }

  function downloadTextFile(filename, content) {
    const blob = new Blob(["\uFEFF" + content], {type: "text/plain;charset=utf-8"});
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function downloadJourneyReport() {
    const journey = currentJourney();
    if (!journey) return;
    const answerBox = cell("journey-answer");
    const userText = (answerBox ? answerBox.value : save.journeyDrafts[journey.event] || "").trim() || "（尚未填寫）";
    const lines = [
      "開局就穿越｜調查報告與參考答案",
      "主題：" + journey.title + (journey.subtitle && journey.subtitle !== journey.title ? "｜" + journey.subtitle : ""),
      "下載時間：" + formatDownloadStamp(),
      "",
      "【調查題目】",
      journey.report.prompt,
      "",
      "【我的調查結論】",
      userText,
      "",
      "【參考答案】",
      journey.report.example
    ];
    if (journey.event === "encyclopedie") {
      lines.push("", "【從歐洲變革看到世界】");
      course.journeys.filter(part => ["luther", "galileo", "encyclopedie"].includes(part.event)).forEach((part, index) => {
        lines.push((index + 1) + ". " + part.title + "｜" + part.method + "\n" + part.insight);
      });
      lines.push("", "書籍、研究與制度觀念經由翻譯、出版、貿易和跨洋交流流傳。歐洲國家也透過殖民與奴役擴張權力。海地革命與《世界人權宣言》讓我們看見，世界各地的人如何反抗壓迫、協商權利，並重新界定自由和平等。");
    } else if (journey.insight) {
      lines.push("", "【重點整理】", journey.insight);
    }
    const filename = "調查報告_" + safeFileName(journey.title) + ".txt";
    downloadTextFile(filename, lines.join("\n"));
    if (cell("journey-download-status")) {
      cell("journey-download-status").textContent = "已下載「" + filename + "」（含自行輸入的調查報告與參考答案，已省略附上的連結）。";
    }
  }

  function downloadRenaissanceReport() {
    const lines = [
      "開局就穿越｜文藝復興調查報告與參考答案",
      "下載時間：" + formatDownloadStamp(),
      ""
    ];
    course.report.forEach(([key, label], index) => {
      const box = cell("report-" + key);
      const userText = (box ? box.value : save.report[key] || "").trim() || "（尚未填寫）";
      const answer = course.reportExamples[key];
      lines.push((index + 1) + ". " + label);
      lines.push("【我的調查報告】");
      lines.push(userText);
      lines.push("");
      lines.push("【參考答案】" + (answer.title && answer.title !== label ? "（" + answer.title + "）" : ""));
      lines.push(answer.text);
      if (answer.review) lines.push(answer.review);
      lines.push("");
      lines.push("----------------------------------------");
      lines.push("");
    });
    const filename = "調查報告_文藝復興.txt";
    downloadTextFile(filename, lines.join("\n").trimEnd() + "\n");
    if (cell("report-download-status")) {
      cell("report-download-status").textContent = "已下載「" + filename + "」（含自行輸入的調查報告與參考答案，已省略附上的連結）。";
    }
  }

  async function copyReport() {
    const body = course.report.map(([key, label]) => label + "\n" + (save.report[key]?.trim() || "（待補充）")).join("\n\n");
    const record = "文藝復興調查紀錄\n\n" + body;
    try {
      await navigator.clipboard.writeText(record);
      if (cell("copy-status")) cell("copy-status").textContent = "已複製，可貼到學習單或作業。";
    } catch {
      const target = openDialog("複製我的調查紀錄");
      const box = document.createElement("textarea");
      box.value = record;
      box.readOnly = true;
      box.setAttribute("aria-label", "調查紀錄文字");
      target.append(box);
      box.focus();
      box.select();
    }
  }

  function navigate(id, scroll = true) {
    if (!stepIndexes.has(id) || !escapeRoom.visit(id)) return;
    const journey = currentJourney();
    stopBriefing();
    page.querySelector("video")?.pause();
    storyMap.open = false;
    cell("escape-help").hidden = true;
    view = id;
    if (id === journey?.entry) journeyBriefing(journey);
    else if (id === journey?.debrief) journeyDebrief(journey);
    else if (id === "overview") overview();
    else if (id === "impact") impactPage();
    else if (id === "finale") finale();
    else if (id === "report") reportPage();
    else {
      if (!journey) save.last = id;
      persist();
      stationPage(byId.get(id));
      cell("announcement").textContent = "抵達 " + byId.get(id).place + "，" + byId.get(id).year;
    }
    syncWatch();
    syncEscapePanel();
    if (journey) document.dispatchEvent(new CustomEvent("timegate:journey-step", {detail: id}));
    if (scroll) {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      page.focus({preventScroll: true});
      cell("course").scrollIntoView({behavior: "instant", block: "start"});
      if (!reducedMotion) {
        page.animate([{opacity: .65, transform: "translateY(5px)"}, {opacity: 1, transform: "translateY(0)"}], {duration: 240});
      }
    }
  }

  function pick(station, key) {
    const mode = station.task.kind;
    const item = response(station);
    if (mode === "order") {
      if (!item.selected.includes(key)) item.selected.push(key);
    } else if (item.selected.includes(key)) {
      item.selected = item.selected.filter(answer => answer !== key);
    } else if (station.task.pick === 1) {
      item.selected = [key];
    } else if (item.selected.length < station.task.pick) {
      item.selected.push(key);
    } else {
      item.feedback = "已選足，請取消一項再更換。";
      renderTask(station);
      return;
    }
    item.feedback = "";
    renderTask(station);
    const current = Array.from(cell("station-task").querySelectorAll("[data-action=pick]"))
      .find(control => control.dataset.value === key && !control.disabled);
    (current || cell("station-task").querySelector("button:not(:disabled)"))?.focus({preventScroll: true});
  }

  function check(station) {
    const task = station.task;
    const item = response(station);
    if (item.selected.length !== task.answer.length || item.selected.filter(Boolean).length !== task.answer.length) {
      item.feedback = "請先完成所有選擇。";
      renderTask(station);
      cell("station-task").querySelector("[data-action=check]")?.focus({preventScroll: true});
      return;
    }
    const passed = task.kind === "choice" ? task.answer.every(answer => item.selected.includes(answer))
      : task.answer.every((answer, i) => answer === item.selected[i]);
    if (!passed) {
      item.feedback = task.hint;
      renderTask(station);
      cell("station-task").querySelector("[data-action=check]")?.focus({preventScroll: true});
      return;
    }
    if (!save.passed.includes(station.id)) save.passed.push(station.id);
    persist();
    escapeRoom.solve(station.id);
    renderTask(station);
    syncWatch();
    cell("announcement").textContent = "已完成本站。" + station.seal;
    cell("station-task").querySelector("input, button")?.focus();
  }

  document.addEventListener("click", event => {
    const control = event.target.closest("[data-action]");
    if (!control) return;
    const action = control.dataset.action;
    const value = control.dataset.value;
    if (action === "go") return navigate(value);
    if (action === "escape-task") return goToEscapeTask();
    if (action === "journey-voice") return playBriefing();
    if (action === "play-film") {
      const feedback = cell("film-feedback");
      cell("opening-movie").play().catch(() => {
        feedback.hidden = false;
      });
      return;
    }
    if (action === "expand-film") return expandFilm();
    if (action === "download-journey-report") return downloadJourneyReport();
    if (action === "download-renaissance-report") return downloadRenaissanceReport();
    if (action === "david-view") {
      const perspective = course.davidViews.find(item => item.id === value);
      for (const choice of page.querySelectorAll('[data-action="david-view"]')) {
        choice.setAttribute("aria-pressed", String(choice === control));
      }
      cell("david-view-answer").innerHTML = davidViewMarkup(perspective);
      return;
    }
    if (action === "sources") return sources();
    if (action === "case") return openDavidCase();
    if (action === "close") return dialog.close();
    if (action === "copy-report") return copyReport();
    if (action === "continue") {
      if (reportSubmitted()) return navigate("report");
      if (save.last && !stationPassed(save.last)) return navigate(save.last);
      const next = originalSteps.find(step => byId.has(step.id) && !stationPassed(step.id));
      return navigate(next?.id || "finale");
    }
    const station = byId.get(view);
    if (!station) return;
    if (action === "scene-clue") {
      const detail = cell("station-clue-" + value);
      if (detail) {
        detail.open = !detail.open;
        if (detail.open) detail.querySelector("summary").focus();
      }
      return;
    }
    if (action === "zoom-clue") {
      const image = station.clues.find(card => card.id === value)?.image;
      if (image?.media) openDialog(image.zoomLabel || "放大印本", "facsimile").innerHTML = imageMarkup(image);
      return;
    }
    if (action === "observe" && station.experiment) {
      selectedNight = value;
      if (!viewedNights().includes(value)) viewedNights().push(value);
      cell("observation-panel").innerHTML = observationMarkup(station);
      cell("observation-panel").querySelector('[aria-pressed="true"]')?.focus({preventScroll: true});
      persist();
      taskAvailability(station);
      return;
    }
    if (stationPassed(view)) return;
    if (action === "pick") return pick(station, value);
    if (action === "check") return check(station);
    if (action === "clear-answer") {
      stagedAnswers.delete(view);
      renderTask(station);
      cell("station-task").querySelector("button")?.focus({preventScroll: true});
    }
  });

  page.addEventListener("change", event => {
    const key = event.target.dataset.matchIndex;
    const station = byId.get(view);
    if (key !== undefined && station) response(station).selected[Number(key)] = event.target.value;
  });
  page.addEventListener("input", event => {
    if (event.target.id === "journey-answer") {
      const journey = currentJourney();
      event.target.setCustomValidity("");
      save.journeyDrafts[journey.event] = event.target.value;
      persist();
      return;
    }
    const key = event.target.dataset.report;
    if (key) {
      if (key === "bridge") event.target.setCustomValidity("");
      save.report[key] = event.target.value;
      persist();
    }
  });
  page.addEventListener("submit", event => {
    if (event.target.id === "journey-report") {
      event.preventDefault();
      const journey = currentJourney();
      const answer = cell("journey-answer");
      answer.setCustomValidity(answer.value.trim() ? "" : "請先寫下你的調查結論。");
      if (!answer.reportValidity()) return;
      save.journeyDrafts[journey.event] = answer.value;
      persist();
      escapeRoom.solve(journey.debrief);
      const reference = cell("journey-reference");
      reference.hidden = false;
      reference.focus();
      return;
    }
    if (event.target.id === "escape-puzzle") {
      event.preventDefault();
      const puzzle = escapeRoom.room?.puzzle;
      const station = byId.get(view);
      if (!puzzle || !station || !stationPassed(view)) return;
      const evidence = new FormData(event.target).get("evidence");
      if (evidence !== puzzle.answer) {
        cell("escape-puzzle-feedback").textContent = puzzle.hint;
        return;
      }
      escapeRoom.solve("puzzle");
      renderTask(station);
      cell("station-task").querySelector("[data-hub-action=home]")?.focus();
      return;
    }
    if (event.target.id !== "report-form") return;
    event.preventDefault();
    const conclusion = cell("report-bridge");
    conclusion.setCustomValidity(conclusion.value.trim() ? "" : "請先寫下你的調查結論。");
    if (!conclusion.reportValidity()) return;
    save.report.bridge = conclusion.value;
    save.reportSubmitted = true;
    persist();
    escapeRoom.solve("report");
    const reference = cell("report-reference");
    reference.hidden = false;
    reference.focus();
  });
  dialog.addEventListener("close", () => {
    syncTheaterBack();
    dialogBody.replaceChildren();
  });
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  century.innerHTML = groups.map(group => option(group[0], group[1], group[0] === "15")).join("");
  century.addEventListener("change", placeChoices);
  cell("travel-form").addEventListener("submit", event => {
    event.preventDefault();
    navigate(place.value);
  });
  storyMap.addEventListener("keydown", event => {
    if (event.key === "Escape" && storyMap.open) {
      storyMap.open = false;
      storyMap.querySelector("summary").focus();
    }
  });
  const linkedStation = escapeRoom.active?.step || new URLSearchParams(location.search).get("station");
  document.addEventListener("timegate:escape-progress", syncEscapePanel);
  document.addEventListener("timegate:escape-denied", event => showEscapeHelp(event.detail.focus));
  document.addEventListener("timegate:leave-unit", stopBriefing);
  document.addEventListener("timegate:enter-unit", event => {
    stagedAnswers.clear();
    selectedNight = "";
    navigate(event.detail, false);
  });
  if (!cell("renaissance-view").hidden) {
    navigate(stepIndexes.has(linkedStation) ? linkedStation : "overview", false);
  }
})();
