(() => {
  "use strict";

  const course = window.renaissanceCourse;
  course.checked = "2026-11-24";
  Object.assign(course.sources, {
    g7dZhongshanHall: ["Wikimedia Commons｜臺北中山堂（1945 年受降與臺灣光復歷史場域）古蹟實景（CC BY-SA 3.0）", "https://commons.wikimedia.org/wiki/File%3ATaipei_Taiwan_Zhongshan-Hall-01.jpg"],
    g7d228Woodcut: ["Wikimedia Commons｜二二八事件歷史版畫文獻圖像（Public domain）", "https://commons.wikimedia.org/wiki/File%3A228_by_Li_Jun.jpg"],
    g7d228Museum: ["Wikimedia Commons｜臺北二二八紀念館歷史場域實景（CC BY 2.0）", "https://commons.wikimedia.org/wiki/File%3AEntrance_of_Taipei_228_Memorial_Museum_20230330.jpg"],
    g7dMartialOrder: ["Wikimedia Commons｜1949 年 5 月 19 日臺灣省警備總司令部《戒嚴令》佈告真跡（Public domain）", "https://commons.wikimedia.org/wiki/File%3AMartial_law_order_taiwan_may_1949.jpg"],
    g7dGreenIsland: ["Wikimedia Commons｜臺東綠島監獄與白色恐怖人權紀念園區鳥瞰實景（CC BY 2.0）", "https://commons.wikimedia.org/wiki/File%3A%E8%87%BA%E7%81%A3%E7%B6%A0%E5%B3%B6%E7%9B%A3%E7%8D%84_Lyudao_Prison_of_Taiwan.jpg"],
    g7dLosinWatan: ["Wikimedia Commons｜1923 年泰雅族醫師與領袖樂信・瓦旦歷史原拍照片（Public domain）", "https://commons.wikimedia.org/wiki/File%3A1923%E6%A8%82%E4%BF%A1%C2%B7%E7%93%A6%E6%97%A6%E6%94%9D%E6%96%BC%E6%96%B0%E7%AB%B9%E5%B7%9E%E5%A4%A7%E6%BA%AA%E9%83%A1%E8%87%AA%E5%AE%B6%E5%BA%AD%E9%99%A2_Indigenous_Taiwanese_Atayal_Leaders_Loshin_Wadan_at_home.jpg"],
    g7dLeiChen: ["Wikimedia Commons｜《自由中國》創辦人雷震與胡適歷史合照（Public domain）", "https://commons.wikimedia.org/wiki/File%3AHu_Shih_and_Lei_Chen.jpg"],
    g7dWildLily: ["Wikimedia Commons｜臺灣民主時刻館歷史民主運動紀念圓頂實景（CC BY 2.0）", "https://commons.wikimedia.org/wiki/File%3A10.30_%E7%B8%BD%E7%B5%B1%E5%87%BA%E5%B8%AD%E3%80%8C%E8%87%BA%E7%81%A3%E8%AD%B0%E6%9C%83%E8%A8%AD%E7%BD%AE%E8%AB%8B%E9%A1%98%E9%81%8B%E5%8B%95%E7%99%BE%E5%B9%B4%E5%B1%95%E3%80%8D%E6%9A%A8%E3%80%8C%E6%B0%91%E4%B8%BB%E6%99%82%E5%88%BB%E9%A4%A8%E3%80%8D%E5%95%9F%E7%94%A8%E5%85%B8%E7%A6%AE_-_51643636654.jpg"],
    g7dLeeTenghui: ["Wikimedia Commons｜首位公民直選總統李登輝官方肖像（CC BY 4.0）", "https://commons.wikimedia.org/wiki/File%3ALee_Teng-hui_official_portrait.png"],
    g7dGuningtou: ["Wikimedia Commons｜金門古寧頭戰史館正面實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File%3A2013-02-03_%E5%8F%A4%E5%AF%A7%E9%A0%AD%E6%88%B0%E5%8F%B2%E9%A4%A8%E6%AD%A3%E9%9D%A2.jpg"],
    g7dKinmenSlogan: ["Wikimedia Commons｜金門大膽島「三民主義統一中國」心戰牆實景（CC BY-SA 3.0）", "https://commons.wikimedia.org/wiki/File%3AThree_Principles_of_the_People_Unites_China.jpg"],
    g7dKooWang: ["Wikimedia Commons｜海基會與兩岸制度化協商交流歷史影像（Public domain）", "https://commons.wikimedia.org/wiki/File%3AChiang_Pin-kung_from_VOA.jpg"],
    g7dUsStrait: ["Wikimedia Commons｜臺灣海峽美艦巡航與臺美安全互動實景（CC BY 2.0）", "https://commons.wikimedia.org/wiki/File%3A2020-04-23_Seaman_Xi_Chan_stands_lookout_on_the_flight_deck_as_USS_Barry_%28DDG_52%29_transits_the_Taiwan_Strait.jpg"],
    g7dUNHall: ["Wikimedia Commons｜紐約聯合國大會堂實景（CC BY-SA 2.0）", "https://commons.wikimedia.org/wiki/File%3AUN_General_Assembly_hall.jpg"],
    g7dRocPassport: ["Wikimedia Commons｜中華民國（臺灣）護照實景（Public domain）", "https://commons.wikimedia.org/wiki/File%3AREPUBLIC_OF_CHINA_%28TAIWAN%29_PASSPORT_2020b_01.jpg"],
    g7d1949Receipt: ["Wikimedia Commons｜1949 年臺灣地方收據歷史文獻（見證幣制改革年代）（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File%3A1949_The_receipt_of_Armed_Forces_Entertainment_Donation_fee%2C_Ligang_Elementary_School.jpg"],
    g7dTaichungPort: ["Wikimedia Commons｜十大建設臺中港鐵道與港埠建設實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File%3A20230422_TRA_DR2800_at_Taichung_Port_Station_02.jpg"],
    g7dHsinchuSciPark: ["Wikimedia Commons｜1980 年創立之新竹科學園區大門地標實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File%3AHsinchu_Science_Park_%E4%BB%8B%E5%A3%BD%E8%B7%AF%E5%9C%92%E5%8D%80%E5%A4%A7%E9%96%80%E8%A3%9D%E9%A3%BE_2020-08-28.jpg"],
    g7dIndigFestival: ["Wikimedia Commons｜臺灣原住民族豐年祭傳統文化實景（CC BY 2.0）", "https://commons.wikimedia.org/wiki/File%3A2020._08.16_%E5%89%AF%E7%B8%BD%E7%B5%B1%E5%87%BA%E5%B8%AD%E3%80%8C%E5%93%88%E6%8B%89%E7%81%A3%E9%83%A8%E8%90%BD%E3%80%8D%E8%B1%90%E5%B9%B4%E7%A5%AD_%2850233050141%29.jpg"],
    g7dPuppetry: ["Wikimedia Commons｜臺灣傳統與現代布袋戲文化展演實景（CC0）", "https://commons.wikimedia.org/wiki/File%3A2016%E5%B9%B4%E8%87%BA%E5%8C%97%E5%9C%8B%E9%9A%9B%E5%8B%95%E6%BC%AB%E7%AF%80-%E6%9D%B1%E9%9B%A2%E5%8A%8D%E9%81%8A%E7%B4%80%EF%BC%8F%E9%9C%B9%E9%9D%82%E5%B8%83%E8%A2%8B%E6%88%B2%E6%94%A4%E4%BD%8D.jpg"],
    g7dTaipeiMosque: ["Wikimedia Commons｜臺北清真寺與臺灣穆斯林多元文化場域實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File%3A202407_Taipei_Grand_Mosque_01.jpg"],
    g7dFormosaFlag: ["Wikimedia Commons｜1895 臺灣民主國「藍地黃虎旗」歷史旗幟圖像（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File%3AFlag_of_Formosa_Backside_1895.png"],
    g7dSotokufu: ["Wikimedia Commons｜1919 落成之臺灣總督府（今總統府）歷史建築實景（Public domain）", "https://commons.wikimedia.org/wiki/File%3AA_proposed_design_for_the_Office_Building_of_the_Governor_General_of_Taiwan_by_Uheiji_Nagano%2C_1909.jpg"],
    g7dTapani1915: ["Wikimedia Commons｜1915 年西來庵（噍吧哖）事件珍貴歷史報導照片（Public domain）", "https://commons.wikimedia.org/wiki/File%3AAfter_the_Tapani_incident.jpg"],
    g7dWushePolicy: ["Wikimedia Commons｜日治時期臺灣原住民部落珍貴歷史照片（Public domain）", "https://commons.wikimedia.org/wiki/File%3APepo_aborigines_Japan_Taiwan.png"],
    g7dMonaRudao: ["Wikimedia Commons｜霧社事件領袖莫那魯道故居與紀念實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File%3ADoorway_of_Mona_Rudao%27s_residence.jpg"],
    g7dTakasago: ["Wikimedia Commons｜新北烏來「高砂義勇隊主題紀念園區」實景（Public domain）", "https://commons.wikimedia.org/wiki/File%3AWulai_Takasago_Volunteer_Corps_Memorial_Park_01.JPG"],
    g7dBankTaiwan: ["Wikimedia Commons｜日治時期臺灣銀行發行壹圓銀行券真品掃描（Public domain）", "https://commons.wikimedia.org/wiki/File%3A1_Yuan_-_Bank_of_Taiwan%2C_Foochow_Branch_%281906%29_Obverse_%26_Reverse.jpg"],
    g7dKeelungPort: ["Wikimedia Commons｜基隆築港歷史紀念碑與近代化港埠實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File%3A%E5%9F%BA%E9%9A%86%E7%AF%89%E6%B8%AF%E6%AE%89%E8%81%B7%E8%80%85%E7%B4%80%E5%BF%B5%E7%A2%9120221_01.jpg"],
    g7dShihchiuling: ["Wikimedia Commons｜1890 年清末劉銘傳修築基隆「獅球嶺隧道」古蹟實景（CC BY 4.0）", "https://commons.wikimedia.org/wiki/File%3A2026%E5%B9%B4%E5%8A%89%E9%8A%98%E5%82%B3%E9%9A%A7%E9%81%93%E5%85%A7%E9%83%A8_03.jpg"],
    g7dCiaotouSugar: ["Wikimedia Commons｜高雄橋頭（橋仔頭）新式製糖廠園區歷史古蹟實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File%3AAt_the_entrance_of_Ciaotou_Sugar_Factory_01.jpg"],
    g7dHattaYoichi: ["Wikimedia Commons｜臺南烏山頭水庫「嘉南大圳」總工程師八田與一紀念園區實景（CC BY 4.0）", "https://commons.wikimedia.org/wiki/File%3A2025%E5%B9%B4%E5%85%AB%E7%94%B0%E8%88%87%E4%B8%80%E3%80%81%E5%A4%96%E4%BB%A3%E6%A8%B9%E5%A4%AB%E5%A6%BB%E4%B9%8B%E5%A2%9301.jpg"],
    g7dNavalFuelPlant: ["Wikimedia Commons｜1943 年日本海軍第六燃料廠新竹支廠歷史遺址實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File%3ARemains_of_Sixth_Japanese_Naval_Fuel_Plant_in_Hsinchu_02.jpg"],
    g7dTaihokuUniv: ["Wikimedia Commons｜日治時期臺北帝國大學（今國立臺灣大學）歷史校園活動照（Public domain）", "https://commons.wikimedia.org/wiki/File%3ABud%C5%8D_performance_at_the_sports_day_of_a_girls%27_high_school_of_Taihoku_at_the_Imperial_University_02.jpg"],
    g7dChiangWeishui: ["Wikimedia Commons｜臺灣文化協會與社會運動領袖蔣渭水歷史合照（Public domain）", "https://commons.wikimedia.org/wiki/File%3AChiang_Wei-shui_Chen_Tian_Huang_Cheng_Cong_and_wife.jpg"],
    g7dTaiwanMinpao: ["Wikimedia Commons｜臺灣新文化運動紀念館展示《臺灣民報》真品實拍（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File%3ACopy_of_the_Taiwan_Minpao_on_Display_in_Taiwan_New_Cultural_Movement_Memorial_Hall.jpg"],
    g7dTaipeiWater: ["Wikimedia Commons｜日治時期臺北水道（今臺北自來水博物館）古蹟實景（CC BY 2.0）", "https://commons.wikimedia.org/wiki/File%3AInterior_of_the_Museum_of_Drinking_Water_%285424782959%29.jpg"],
    g7dHsinchuStation: ["Wikimedia Commons｜日治時期新竹火車站鐵道與都會交通古蹟實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File%3AHsinchu_TRA_Station_Railway%2C_Nov_2024.jpg"],
    g7dBeitouBath: ["Wikimedia Commons｜日治時期北投公共浴場（今北投溫泉博物館）內部拱窗實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File%3AInterior_of_the_Beitou_Hot_Spring_Museum-03.2023-09-23.jpg"],
    liugongCanalHistoric: ["Wikimedia Commons｜清代臺北重要水利建設「瑠公圳」水門歷史老照片（Public Domain）", "https://commons.wikimedia.org/wiki/File:Liugongjun.jpg"],
    lukangOldStreet: ["Wikimedia Commons｜彰化鹿港老街「三槐挺秀」清代古宅街屋實景（CC BY-SA 3.0）", "https://commons.wikimedia.org/wiki/File:%E9%B9%BF%E6%B8%AF%E8%80%81%E8%A1%97_%E4%B8%89%E6%A7%90%E6%8C%BA%E7%A7%80%E5%AE%85_Lukang_Old_Street_-_panoramio.jpg"],
    bopiliaoOldStreet: ["Wikimedia Commons｜臺北萬華（艋舺）剝皮寮清代紅磚老街實景（CC BY 3.0）", "https://commons.wikimedia.org/wiki/File:Bopiliao_Historic_Block_%E5%89%9D%E7%9A%AE%E5%AF%AE_-_panoramio.jpg"],
    taitMerchantHouse: ["Wikimedia Commons｜臺南安平「原英商德記洋行」古蹟建築實景（CC BY 2.0）", "https://commons.wikimedia.org/wiki/File:2010-02-18_The_Former_Tait_%26_Co._Merchant_House_in_Anping,_Tainan.jpg"],
    takowBambooBoats1871: ["Wikimedia Commons｜1871 年約翰・湯姆生拍攝臺灣打狗港竹筏與航運老照片（CC BY 4.0）", "https://commons.wikimedia.org/wiki/File:Bamboo_boats_Takow_Formosa,_John_Thomson_Wellcome_L0056391.jpg"],
    dadaochengHistoric: ["Wikimedia Commons｜臺北大稻埕迪化街清末巴洛克牌樓歷史街屋實景（CC0）", "https://commons.wikimedia.org/wiki/File:Dadaocheng,_Taipei_-_Dadaocheng5109.jpg"],
    lukangAimenGate: ["Wikimedia Commons｜彰化鹿港「門迎後車」清代防禦隘門古蹟實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File:Lukang_Ai_Gate,_Lukang_Township,_Changhua_County_(Taiwan).jpg"],
    mengjiaLongshan: ["Wikimedia Commons｜臺北艋舺龍山寺古蹟建築群俯瞰實景（Attribution）", "https://commons.wikimedia.org/wiki/File:Bangka_Lungshan_Temple.jpg"],
    oxfordCollegeTamsui: ["Wikimedia Commons｜淡水理學堂大書院（馬偕 1882 年創建牛津學堂）古蹟實景（CC BY-SA 3.0）", "https://commons.wikimedia.org/wiki/File:Oxford_College_Tamsui.jpg"],
    thomsonPepohoan1871: ["Wikimedia Commons｜1871 年約翰・湯姆生拍攝清代臺灣平埔族民居真實歷史照片（Public Domain）", "https://commons.wikimedia.org/wiki/File:A_PEPOHOAN_DWELLING.jpg"],
    cepoXiuguluanMouth: ["Wikimedia Commons｜花蓮豐濱秀姑巒溪出海口與奚卜蘭島（大港口 Cepo' 歷史場域）實景（CC BY 2.0）", "https://commons.wikimedia.org/wiki/File:Ciporan_Island_at_the_estuary_of_the_Xiuguluan_River.jpg"],
    beipuJinguangfu: ["Wikimedia Commons｜新竹北埔「金廣福公館」古蹟匾額與建築實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File:%E5%8C%97%E5%9F%94-%E9%87%91%E5%BB%A3%E7%A6%8F_(1).jpg"],
    dutchFormosa1635: ["Wikimedia Commons｜1635 年荷蘭人所繪福爾摩沙（臺灣）與東亞古地圖（Public Domain）", "https://commons.wikimedia.org/wiki/File:1635_Map_of_Formosa_(Taiwan)_and_Surrounding_Countries_by_Dutch_%E8%8D%B7%E8%98%AD%E4%BA%BA%E6%89%80%E7%B9%AA%E7%A6%8F%E7%88%BE%E6%91%A9%E6%B2%99%E8%87%BA%E7%81%A3.jpeg"],
    sinkanGospelMatthew: ["Wikimedia Commons｜1661 年荷蘭文與西拉雅新港文對照《馬太福音》（Public Domain）", "https://commons.wikimedia.org/wiki/File:Gospel_of_St._Matthew_in_Formosan.jpg"],
    sinkanDeed1754: ["Wikimedia Commons｜1754 年（清乾隆 19 年）雙語新港文書土地契約真跡（Public Domain）", "https://commons.wikimedia.org/wiki/File:Sinckan_Manuscripts_1754.jpg"],
    spanishFormosa1626: ["Wikimedia Commons｜1626 年西班牙繪製臺灣港口與北部海岸古圖（Public Domain）", "https://commons.wikimedia.org/wiki/File:Description_of_the_Dutch_port_on_Formosa_Island_(Taiwan),_drawing_1626.jpg"],
    wuDaduRiverTaichung: ["Wikimedia Commons｜臺中烏溪（大肚溪）河谷與平原景觀實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File:Bridge_carrying_Freeway_6_over_the_Wu_River,_view_looking_northeast_from_Wuxi_Bridge_on_15_January_2021.jpg"],
    daduCoastalPlain: ["Wikimedia Commons｜由臺中大肚山台地俯瞰龍井、沙鹿沿海平原實景（CC BY 2.0）", "https://commons.wikimedia.org/wiki/File:Looking_west_over_the_coastal_plain_at_Longjing_from_Dadu_Plateau.jpg"],
    paiwanSlateHouse: ["Wikimedia Commons｜臺灣原住民族傳統石板屋與文化實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File:2016-10-10_PaiwanWedding.jpg"],
    kangxiTaiwanMap: ["Wikimedia Commons｜18 世紀清代《康熙臺灣輿圖》局部古圖（Public Domain）", "https://commons.wikimedia.org/wiki/File:%E5%BA%B7%E7%86%99%E8%87%BA%E7%81%A3%E8%BC%BF%E5%9C%96.jpg"],
    tuniuBoundaryStele: ["Wikimedia Commons｜臺中石岡清乾隆「土牛民番地界碑」古蹟實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File:%E5%9C%9F%E7%89%9B%E6%B0%91%E7%95%AA%E5%9C%B0%E7%95%8C%E7%A2%91.jpg"],
    tainanGreatSouthGate: ["Wikimedia Commons｜臺南府城大南門與清代碑林古蹟實景（CC BY-SA 2.0）", "https://commons.wikimedia.org/wiki/File:2017-08-08_banyan_and_the_Great_South_Gate_of_Tainan.jpg"],
    eternalGoldenCastle: ["Wikimedia Commons｜臺南安平「億載金城」（沈葆楨修築二鯤鯓砲臺）實景（CC BY-SA 3.0）", "https://commons.wikimedia.org/wiki/File:%E5%84%84%E8%BC%89%E9%87%91%E5%9F%8E.jpg"],
    ershawanBattery: ["Wikimedia Commons｜基隆二沙灣礮臺「海門天險」古蹟城門實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File:%E6%B5%B7%E9%96%80%E5%A4%A9%E9%9A%AA.jpg"],
    tengyunLocomotivePlate: ["Wikimedia Commons｜1887 年德國製臺灣鐵路一號機車「騰雲號」原廠銘牌實拍（CC BY-SA 2.0）", "https://commons.wikimedia.org/wiki/File:Builder%27s_plate_of_the_Taiwan_Railway_%271%27.jpg"],
    baxianCaveTaitung: ["Wikimedia Commons｜臺東長濱八仙洞海蝕洞穴遺址實景（CC BY-SA 3.0）", "https://commons.wikimedia.org/wiki/File:Bashian_Caves_01.jpg"],
    beinanParkTaitung: ["Wikimedia Commons｜臺東卑南文化公園遺址景觀實景（CC BY 3.0）", "https://commons.wikimedia.org/wiki/File:Beinan_Culture_Park_%E5%8D%91%E5%8D%97%E6%96%87%E5%8C%96%E5%85%AC%E5%9C%92_-_panoramio.jpg"],
    shisanhangJar: ["Wikimedia Commons｜新北市立十三行博物館藏「人面陶罐」真品實拍（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File:Anthropomorphic_jar._Shisanhang_Site.SSH_Museum._Taipei_County.jpg"],
    taoTatalaBoat: ["Wikimedia Commons｜蘭嶼達悟族傳統拼板舟（南島語族海洋航海文化，CC BY 3.0）", "https://commons.wikimedia.org/wiki/File:The_Traditional_Boat_Of_Tao_People_(228631843).jpeg"],
    saisiyatPastaay: ["Wikimedia Commons｜賽夏族矮靈祭（paSta'ay）祭典實景照片（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File:PaSta%E2%80%99ay.JPG"],
    taiwanIndigenousHeritage: ["Wikimedia Commons｜臺灣原住民族傳統服飾與山林實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File:Landowner.jpg"],
    penghuMazuTemple: ["Wikimedia Commons｜澎湖馬公天后宮（藏〈沈有容諭退紅毛番韋麻郎等〉碑，CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File:Mazu_Temple_(Magong).jpg"],
    fortZeelandiaTainan: ["Wikimedia Commons｜臺南安平熱蘭遮城紅磚外城殘牆與鐵剪刀壁鎖實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File:Fort_Zeelandia,_Anping_District,_Tainan_City_(Taiwan).jpg"],
    tamsuiRedFortComplex: ["Wikimedia Commons｜淡水紅毛城古蹟園區紅磚建築實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File:%E6%B7%A1%E6%B0%B4%E8%8B%B1%E5%9C%8B%E9%A0%98%E4%BA%8B%E9%A4%A8_alpinetrout1984.jpg"],
    fortProvintiaChihkan: ["Wikimedia Commons｜臺南赤崁樓（荷蘭普羅民遮城原址）實景（CC BY 2.0）", "https://commons.wikimedia.org/wiki/File:Fort_Provintia.jpg"],
    tainanConfuciusGate: ["Wikimedia Commons｜臺南孔子廟「全臺首學」門樓實景（CC BY 4.0）", "https://commons.wikimedia.org/wiki/File:Confucius_Temple_Tainan_-_Quan_Tai_Shou_Xue_Gate_%E8%87%BA%E5%8D%97%E5%AD%94%E5%BB%9F%E5%85%A8%E8%87%BA%E9%A6%96%E5%AD%B8_(2026)_-_IMG_01.jpg"],
    koxingaShrineTainan: ["Wikimedia Commons｜臺南延平郡王祠正殿與「三圭世錫」匾額實景（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File:Interior_of_Koxinga_Ancestral_Shrine-01.2024-03-27.jpg"],
    prcLandReform1950: ["Wikimedia Commons｜1950 年宣讀《中華人民共和國土地改革法》歷史照片（公有領域）", "https://commons.wikimedia.org/wiki/File:A_man_reads_the_Land_Reform_Law_of_PRC.jpg"],
    backyardFurnace1958: ["Wikimedia Commons｜1958 年大躍進農村土高爐煉鋼歷史照片（公有領域）", "https://commons.wikimedia.org/wiki/File:Backyard_furnace4.jpg"],
    redGuards1966: ["Wikimedia Commons｜1966 年 9 月北京大學文革紅衛兵遊行歷史照片（公有領域）", "https://commons.wikimedia.org/wiki/File:1966-09_1966%E5%B9%B49%E6%9C%88%E6%B8%B8%E8%A1%8C%E5%8C%97%E4%BA%AC%E5%A4%A7%E5%AD%A6.jpg"],
    shenzhenSkyline: ["Wikimedia Commons｜深圳福田中心區與市民中心現代景觀（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File:Civic_Centre_and_Futian_CBD,_Shenzhen_-_20251227,_views_from_Lianhuashan_Park.jpg"],
    tiananmenGate: ["Wikimedia Commons｜北京天安門地標實景照片（CC BY-SA 3.0）", "https://commons.wikimedia.org/wiki/File:Tiananmen_Gate.jpg"],
    hkBauhinia: ["Wikimedia Commons｜香港灣仔金紫荊廣場與會展中心實景（CC0）", "https://commons.wikimedia.org/wiki/File:Golden_Bauhinia_Square._Hong_Kong._(16034131277).jpg"],
    korea38Parallel: ["Wikimedia Commons｜韓戰聯合國軍跨越北緯 38 度線歷史照片（公有領域）", "https://commons.wikimedia.org/wiki/File:3RAR_prepare_to_move_across_the_38th_Parallel.jpg"],
    vietnamUh1d: ["Wikimedia Commons｜1966 年越戰美軍 UH-1D 直升機歷史照片（公有領域）", "https://commons.wikimedia.org/wiki/File:UH-1D_helicopters_in_Vietnam_1966.jpg"],
    nixonGreatWall1972: ["Wikimedia Commons｜1972 年美國總統尼克森登上長城原照（美國國家檔案館公有領域）", "https://commons.wikimedia.org/wiki/File:Nixon_looking_on_at_Great_Wall.jpg"],
    seatoManila: ["Wikimedia Commons｜東南亞公約組織（SEATO）馬尼拉會議領袖合影（公有領域）", "https://commons.wikimedia.org/wiki/File:CongressBuilding_SEATO.jpg"],
    aseanSummit2023: ["Wikimedia Commons｜印尼雅加達第 43 屆東協峰會實景照（公有領域）", "https://commons.wikimedia.org/wiki/File:43rd_ASEAN_Summit_Begins,_President_Jokowi_and_Mrs._Iriana_Welcome_ASEAN_Leaders_(27).jpg"],
    kualaLumpurSkyline: ["Wikimedia Commons｜馬來西亞吉隆坡現代城市天際線實景（CC BY 2.0）", "https://commons.wikimedia.org/wiki/File:Kuala_Lumpur_skyline.jpg"],
    whampoaAcademy1924: ["Wikimedia Commons｜1924 年廣州黃埔陸軍軍官學校校門歷史照片（公有領域）", "https://commons.wikimedia.org/wiki/File:Whampoa_Military_Academy.jpg"],
    northernExpedition1928: ["Wikimedia Commons｜1928 年北伐統一會師歷史照片（公有領域）", "https://commons.wikimedia.org/wiki/File:Reuni%C3%B3nDeCaudillosMilitaresChinos.jpeg"],
    fabiNote1936: ["Wikimedia Commons｜1936 年中央銀行壹圓法幣原件（公有領域）", "https://commons.wikimedia.org/wiki/File:1_Yuan_-_Central_Bank_of_China_(1936).jpg"],
    redArmyYanan1936: ["Wikimedia Commons｜1936 年抵達陝北之紅軍將領歷史照片（公有領域）", "https://commons.wikimedia.org/wiki/File:1936_Deng_Xiaoping_and_Red_Army_leaders.jpg"],
    mukdenRailway1931: ["Wikimedia Commons｜1931 年九一八事變瀋陽柳條湖鐵路破壞現場照（公有領域）", "https://commons.wikimedia.org/wiki/File:193109_mukden_incident_railway_sabotage.jpg"],
    takungpaoXian1936: ["Wikimedia Commons｜1936 年 12 月 18 日《大公報》社評〈給西安軍界的公開信〉（公有領域）", "https://commons.wikimedia.org/wiki/File:Ta_Kung_Pao_1936.12.18_Open_Letter.png"],
    lugouBridge1937: ["Wikimedia Commons｜1937 年二十九軍於盧溝橋反擊歷史照片（公有領域）", "https://commons.wikimedia.org/wiki/File:1937_%E4%BA%8C%E5%8D%81%E4%B9%9D%E5%86%9B%E5%9C%A8%E5%8D%A2%E6%B2%9F%E6%A1%A5%E5%A4%B4%E5%90%91%E4%BE%B5%E7%95%A5%E8%80%85%E7%9A%84%E8%BF%98%E5%87%BB.jpg"],
    cairoConference1943: ["Wikimedia Commons｜1943 年開羅會議中、美、英三國領袖合影（公有領域）", "https://commons.wikimedia.org/wiki/File:Cairo_conference.jpg"],
    hiroshimaDome: ["Wikimedia Commons｜日本廣島原爆圓頂和平紀念碑實景（CC0）", "https://commons.wikimedia.org/wiki/File:20181111_Atomic_Bomb_Dome-1.jpg"],
    marshallMission1946: ["Wikimedia Commons｜1946 年美國特使馬歇爾調停國共衝突歷史照（公有領域）", "https://commons.wikimedia.org/wiki/File:Hankou_1946.jpg"],
    nationalAssemblyHall: ["Wikimedia Commons｜南京國民大會堂歷史建築照片（公有領域）", "https://commons.wikimedia.org/wiki/File:National_assembly_house.jpg"],
    nanjingPalace1949: ["Wikimedia Commons｜1949 年 4 月國共內戰南京總統府易手歷史照片（公有領域）", "https://commons.wikimedia.org/wiki/File:People%27s_Liberation_Army_occupied_the_presidential_palace_1949.jpg"],
    hubeiMilitaryGov: ["Wikimedia Commons｜1911 年湖北軍政府與鐵血十八星旗歷史照片（公有領域）", "https://commons.wikimedia.org/wiki/File:Hubei_Military_Government.jpg"],
    sunNanjing1912: ["Wikimedia Commons｜1912 年南京孫中山與五色旗歷史照片（公有領域）", "https://commons.wikimedia.org/wiki/File:1912Jimingxiaoling2.jpg"],
    qingAbdicationEdict: ["Wikimedia Commons｜1912 年清宣統帝《退位詔書》原件（公有領域）", "https://commons.wikimedia.org/wiki/File:Qingtuiweizhaoshu.JPG"],
    yuanShikaiPortrait: ["Wikimedia Commons｜袁世凱歷史肖像（公有領域）", "https://commons.wikimedia.org/wiki/File:General_Yuan_Shikai.jpg"],
    twentyOneDemands1915: ["Wikimedia Commons｜1915 年中日簽署「二十一條」代表合影（CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File:Group_photo_of_representatives_from_China_and_Japan_after_signing_Twenty-One_Demands.jpg"],
    beiyangArmyPhoto: ["Wikimedia Commons｜北洋軍操練與五色旗歷史照片（公有領域）", "https://commons.wikimedia.org/wiki/File:Beiyang_Army.jpg"],
    pkuRedBuilding: ["Wikimedia Commons｜北京大學紅樓（新文化運動紀念館，CC BY-SA 4.0）", "https://commons.wikimedia.org/wiki/File:Peking_University_Red_Building.jpg"],
    madmanDiaryPrint: ["Wikimedia Commons｜魯迅《狂人日記》於《新青年》原刊頁（公有領域）", "https://commons.wikimedia.org/wiki/File:A_Madman%27s_Diary_-_Lu_Xun.JPG"],
    liangyouCover1926: ["Wikimedia Commons｜上海《良友》畫報封面原件（公有領域）", "https://commons.wikimedia.org/wiki/File:Liangyou_008_cover_Yu_Guiyu_%E4%BD%99%E8%B2%B4%E7%8E%89.jpg"],
    versaillesTreaty1919: ["Wikimedia Commons｜1919 年《凡爾賽和約》原版書影（公有領域）", "https://commons.wikimedia.org/wiki/File:Treaty_of_Versailles,_English_version.jpg"],
    mayFourthMarch1919: ["Wikimedia Commons｜1919 年 5 月 4 日北京天安門學生抗議遊行照片（公有領域）", "https://commons.wikimedia.org/wiki/File:Chinese_protestors_march_against_the_Treaty_of_Versailles_(May_4,_1919).jpg"],
    ccpFirstCongress: ["Wikimedia Commons｜1921 年上海中國共產黨第一次全國代表大會會址（CC BY 2.0）", "https://commons.wikimedia.org/wiki/File:Site_of_the_First_National_Congress_of_the_Communist_Party_of_China.jpg"],
    tract: ["蘇格蘭國家圖書館｜路德論綱與印刷傳播", "https://www.nls.uk/collections/stories/scottish-history/how-martin-luther-sparked-the-reformation/"],
    thesesText: ["牛津大學泰勒學院圖書館｜《九十五條論綱》英譯", "https://editions.mml.ox.ac.uk/editions/luther-95-theses/luther-95-theses-eng.shtml"],
    septemberTestament: ["葛魯伯館藏｜1522 年德文《新約》九月版", "https://gruber.lstc.edu/luthers_bible/1522.php"],
    churches: ["大都會藝術博物館｜宗教改革在歐洲的不同發展", "https://www.metmuseum.org/de/essays/the-reformation"],
    supremacy: ["英國國會檔案｜1534 年《至尊法案》", "https://www.parliament.uk/about/living-heritage/transformingsociety/private-lives/religion/collections/common-prayer/act-of-supremacy/"],
    augsburg: ["德國歷史研究院｜1555 年《奧古斯堡和約》", "https://germanhistorydocs.org/en/from-the-reformations-to-the-thirty-years-war-1500-1648/the-religious-peace-of-augsburg-september-25-1555"],
    trent: ["牛津研究書目｜特倫托大公會議", "https://academic.oup.com/reference/62416/reference-article-abstract/574572615"],
    jesuits: ["耶穌會｜創立與傳教歷史", "https://www.jesuits.global/about-us/"],
    orbits: ["NASA｜行星運動觀念的歷史", "https://science.nasa.gov/earth/earth-observatory/planetary-motion/"],
    jupiterLog: ["NASA｜伽利略 1610 年的逐夜觀察", "https://www.nasa.gov/history/410-years-ago-galileo-discovers-jupiters-moons/"],
    messenger: ["伽利略博物館｜1610 年《星際信使》", "https://www2.museogalileo.it/en/library-and-research-institute/projects/meet-galileo/38-works/464-sidereus-nuncius-the-starry-messenger-1610.html"],
    galileoRecords: ["《星際信使》｜木星觀測原書英譯與插圖", "https://sidereusnuncius.org/"],
    copernicusPlate: ["《天體運行論》｜日心模型圖版（公有領域）", "https://commons.wikimedia.org/wiki/File:Copernican_heliocentrism_diagram.jpg"],
    messengerTitle: ["《星際信使》｜1610 年書名頁（公有領域）", "https://commons.wikimedia.org/wiki/File:Sidereus_Nuncius_1610.Galileo.jpg"],
    society: ["英國皇家學會｜學會歷史與 1687 年牛頓著作", "https://royalsociety.org/about-us/who-we-are/history/"],
    bacon: ["史丹佛哲學百科｜培根的研究方法", "https://plato.stanford.edu/entries/francis-bacon/"],
    descartes: ["史丹佛哲學百科｜笛卡兒的推理方法", "https://plato.stanford.edu/entries/descartes-method/"],
    geometry: ["清華學報｜徐光啟與利瑪竇的數學及技術交流", "https://thjcs.site.nthu.edu.tw/var/file/452/1452/img/1301/THJCS383-3.pdf"],
    frenchEncyclopedia: ["法國國家圖書館｜1751 年起出版的《百科全書》", "https://catalogue.bnf.fr/ark:/12148/cb11931970c.public"],
    reason: ["史丹佛哲學百科｜啟蒙運動", "https://plato.stanford.edu/entries/enlightenment/"],
    locke: ["史丹佛哲學百科｜洛克的政治哲學", "https://plato.stanford.edu/entries/locke-political/"],
    voltaire: ["法國國家圖書館｜伏爾泰《論寬容》", "https://catalogue.bnf.fr/ark:/12148/cb12103344s"],
    declaration: ["美國國家檔案館｜1776 年《獨立宣言》", "https://www.archives.gov/milestone-documents/declaration-of-independence"],
    rights: ["法國總統府｜1789 年《人權與公民權宣言》", "https://www.elysee.fr/en/french-presidency/the-declaration-of-the-rights-of-man-and-of-the-citizen"],
    gouges: ["法國國民議會｜1791 年《婦女與女公民權利宣言》", "https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/revolution-francaise/declaration-des-droits-de-la-femme-et-de-la-citoyenne-olympe-de-gouges"],
    haiti: ["杜克大學｜1804 年《海地獨立宣言》譯文", "https://today.duke.edu/showcase/haitideclaration/declarationstext.html"],
    atlantic: ["美國國務院歷史辦公室｜法國殖民地聖多明哥與海地革命", "https://history.state.gov/milestones/1784-1800/haitian-rev"],
    universal: ["聯合國｜《世界人權宣言》的起草過程", "https://www.un.org/en/about-us/udhr/history-of-the-declaration"],
    encyclopediaFrontispiece: ["美國國會圖書館｜《百科全書》首卷卷首插圖", "https://lccn.loc.gov/92516361"],
    politicalAuthority: ["自由基金會｜《百科全書》〈政治權威〉英譯", "https://oll.libertyfund.org/quotes/diderot-on-the-nature-of-political-authority-1751"],
    lockeTreatise: ["《政府論》下篇｜第 95、123 節英譯", "https://www.gutenberg.org/files/7370/7370-h/7370-h.htm"],
    montesquieuLaw: ["芝加哥大學出版社｜《論法的精神》第 11 卷第 6 章", "https://press-pubs.uchicago.edu/founders/documents/v1ch17s9.html"],
    rousseauContract: ["《社會契約論》｜第二卷論公意與共同利益", "https://www.earlymoderntexts.com/assets/pdfs/rousseau1762book2.pdf"],
    americanTranscript: ["美國國家檔案館｜1776 年《獨立宣言》逐字稿", "https://www.archives.gov/founding-docs/declaration-transcript"],
    udhrText: ["聯合國｜1948 年《世界人權宣言》第一條", "https://www.un.org/about-us/universal-declaration-of-human-rights"],
    unWomen: ["聯合國｜漢莎・梅塔與其他女性代表的參與", "https://www.un.org/sites/un2.un.org/files/2019/11/women_who_shaped_the_udhr.pdf"],
    metCrusades: ["大都會藝術博物館｜十字軍東征（1095–1291）", "https://www.metmuseum.org/toah/hd/crus/hd_crus.htm"],
    fordhamClermont: ["福坦莫大學中世紀史料庫｜1095 年烏爾班二世克萊蒙演說（五版本）", "https://sourcebooks.fordham.edu/source/urban2-5vers.asp"],
    britannicaCrusades: ["大英百科全書｜十字軍東征", "https://www.britannica.com/event/Crusades"],
    britannicaSaladin: ["大英百科全書｜薩拉丁（1187 年哈丁戰役與耶路撒冷）", "https://www.britannica.com/biography/Saladin"],
    britannicaFourth: ["大英百科全書｜第四次十字軍東征（1204 年）", "https://www.britannica.com/event/Fourth-Crusade"],
    metVeniceIslam: ["大都會藝術博物館｜威尼斯與伊斯蘭世界：商業交流與外交", "https://www.metmuseum.org/essays/venice-and-the-islamic-world-828-1797"],
    bnfClermontImg: ["法國國家圖書館 BnF Fr. 5594｜《海外遠征史》克萊蒙會議細密畫（公有領域）", "https://commons.wikimedia.org/wiki/File:Passages_d%27outremer_Fr5594,_fol._19r,_Concile_de_Clermont.jpg"],
    arsenalSaladinImg: ["巴黎兵工廠圖書館 Ms. 5090｜1187 年薩拉丁收復耶路撒冷細密畫（公有領域）", "https://commons.wikimedia.org/wiki/File:Prise_de_J%C3%A9rusalem_par_Saladin_(1187)_-_Ms._5090.jpg"],
    bnfCartaPisanaImg: ["法國國家圖書館｜《比薩海圖》（約 1275–1300 年，公有領域）", "https://commons.wikimedia.org/wiki/File:Carta_Pisana.png"],
    metBarleyTablet: ["大都會藝術博物館｜烏魯克大麥與二粒小麥配給泥板（約西元前 3100–2900 年，CC0）", "https://www.metmuseum.org/art/collection/search/327384"],
    metMaltTablet: ["大都會藝術博物館｜兩河流域穀物與麥芽帳冊泥板", "https://www.metmuseum.org/art/collection/search/327385"],
    louvreHammurabi: ["法國羅浮宮｜《漢摩拉比法典》玄武岩石碑（Sb 8）", "https://collections.louvre.fr/en/ark:/53355/cl010174436"],
    bmCyrusCylinder: ["大英博物館｜《居魯士圓柱》（約西元前 539 年）", "https://www.britishmuseum.org/collection/object/W_1880-0617-1941"],
    metAchaemenid: ["大都會藝術博物館｜阿契美尼德波斯帝國", "https://www.metmuseum.org/toah/hd/acha/hd_acha.htm"],
    unescoGiza: ["聯合國教科文組織世界遺產中心｜孟斐斯與吉薩金字塔墓地", "https://whc.unesco.org/en/list/86/"],
    bmBookOfDead: ["大英博物館｜《胡內費爾死者之書》（約西元前 1275 年，EA9901）", "https://www.britishmuseum.org/collection/object/Y_EA9901-3"],
    bmRosettaStone: ["大英博物館｜《羅塞塔石碑》（EA24）", "https://www.britishmuseum.org/collection/object/Y_EA24"],
    metEgyptScience: ["大都會藝術博物館｜古埃及天文、曆法與測量", "https://www.metmuseum.org/toah/hd/egsc/hd_egsc.htm"],
    avalonAthens: ["耶魯法學院阿瓦隆計畫｜《雅典政制》", "https://avalon.law.yale.edu/ancient/athe3.asp"],
    metGreekPolis: ["大都會藝術博物館｜古希臘城邦與藝術", "https://www.metmuseum.org/toah/hd/angk/hd_angk.htm"],
    unescoAcropolis: ["聯合國教科文組織世界遺產中心｜雅典衛城與帕德嫩神廟", "https://whc.unesco.org/en/list/404/"],
    metHellenistic: ["大都會藝術博物館｜希臘化時期的藝術與文化融合", "https://www.metmuseum.org/toah/hd/haht/hd_haht.htm"],
    avalonTwelveTables: ["耶魯法學院阿瓦隆計畫｜羅馬《十二表法》英譯", "https://avalon.law.yale.edu/ancient/twelve_tables.asp"],
    britannicaRome: ["大英百科全書｜古羅馬共和、帝國與羅馬和平", "https://www.britannica.com/place/ancient-Rome"],
    unescoRome: ["聯合國教科文組織世界遺產中心｜羅馬歷史中心與競技場", "https://whc.unesco.org/en/list/91/"],
    unescoPontDuGard: ["聯合國教科文組織世界遺產中心｜法國加爾橋引水道", "https://whc.unesco.org/en/list/344/"],
    metBuddhism: ["大都會藝術博物館｜印度佛教藝術與阿育王時期", "https://www.metmuseum.org/toah/hd/budd/hd_budd.htm"],
    unescoAshoka: ["聯合國教科文組織世界遺產中心｜阿育王石刻詔令資料", "https://whc.unesco.org/en/tentativelists/6803/"],
    unescoNara: ["聯合國教科文組織世界遺產中心｜古奈良歷史遺跡（東大寺）", "https://whc.unesco.org/en/list/870/"],
    fordhamMilan: ["福坦莫大學中世紀史料庫｜西元 313 年〈米蘭敕令〉節錄", "https://sourcebooks.fordham.edu/source/edict-milan.asp"],
    fordhamTheodosius: ["福坦莫大學中世紀史料庫｜西元 380 年狄奧多西宗教法令節錄", "https://sourcebooks.fordham.edu/source/theodosian16.asp"],
    fordhamGregory: ["福坦莫大學中世紀史料庫｜1076 年教宗額我略七世革除亨利四世教籍文獻", "https://sourcebooks.fordham.edu/source/g7-ban1.asp"],
    metByzantium: ["大都會藝術博物館｜拜占庭藝術與聖索菲亞大教堂", "https://www.metmuseum.org/toah/hd/byza/hd_byza.htm"],
    metIslamBirth: ["大都會藝術博物館｜伊斯蘭教的起源與早期《古蘭經》", "https://www.metmuseum.org/essays/the-birth-of-islam"],
    metAstrolabe: ["大都會藝術博物館｜1291 年葉門黃銅星盤（CC0 典藏 444408）", "https://www.metmuseum.org/art/collection/search/444408"],
    metIslamScience: ["大都會藝術博物館｜伊斯蘭世界的天文學、數學與知識交流", "https://www.metmuseum.org/toah/hd/astr/hd_astr.htm"],
    unescoIstanbul: ["聯合國教科文組織世界遺產中心｜伊斯坦堡歷史區與聖索菲亞", "https://whc.unesco.org/en/list/356/"],
    loc1492: ["美國國會圖書館｜1492：持續的旅程與泰諾人", "https://www.loc.gov/exhibits/1492/"],
    locTaino: ["美國國會圖書館｜哥倫布與加勒比海泰諾人", "https://www.loc.gov/exhibits/exploring-the-early-americas/columbus-and-the-taino"],
    unescoMachuPicchu: ["聯合國教科文組織世界遺產中心｜秘魯馬丘比丘歷史保護區", "https://whc.unesco.org/en/list/274/"],
    unescoTajMahal: ["聯合國教科文組織世界遺產中心｜印度泰姬瑪哈陵", "https://whc.unesco.org/en/list/252/"],
    dutchVoc: ["荷蘭國家檔案館｜荷蘭聯合東印度公司（VOC）歷史檔案", "https://www.nationaalarchief.nl/en/research/archive/1.04.02"],
    nmaAustralia: ["澳洲國家博物館｜1788 年英國殖民與原住民族歷史", "https://www.nma.gov.au/defining-moments/resources/convict-cargo"],
    unescoYinxu: ["聯合國教科文組織世界遺產中心｜安陽殷墟與商代甲骨文", "https://whc.unesco.org/en/list/1114/"],
    metQin: ["大都會藝術博物館｜秦朝與中央集權統一措施", "https://www.metmuseum.org/essays/qin-dynasty-221-206-b-c"],
    unescoTerracotta: ["聯合國教科文組織世界遺產中心｜秦始皇陵與兵馬俑坑", "https://whc.unesco.org/en/list/441/"],
    metHan: ["大都會藝術博物館｜漢代儒學、太學與官僚體系", "https://www.metmuseum.org/essays/han-dynasty-206-b-c-220-a-d"],
    metTang: ["大都會藝術博物館｜隋唐帝國與科舉文化", "https://www.metmuseum.org/essays/tang-dynasty-618-907"],
    npmGuanbang: ["國立故宮博物院典藏｜明・仇英《觀榜圖》公版資料", "https://commons.wikimedia.org/wiki/File:Civilserviceexam1_(colour_correction).jpg"],
    unescoSilkRoads: ["聯合國教科文組織世界遺產中心｜絲綢之路：長安－天山廊道路網", "https://whc.unesco.org/en/list/1442/"],
    unescoMogao: ["聯合國教科文組織世界遺產中心｜敦煌莫高窟", "https://whc.unesco.org/en/list/440/"],
    unescoLongmen: ["聯合國教科文組織世界遺產中心｜洛陽龍門石窟", "https://whc.unesco.org/en/list/1003/"],
    metTangHu: ["大都會藝術博物館｜唐代長安的國際文化與胡風交流", "https://www.metmuseum.org/essays/tang-dynasty-618-907"],
    columbiaTaika: ["哥倫比亞大學亞洲教育資源｜646 年日本大化革新詔書節錄", "https://afe.easia.columbia.edu/main_pop/ps/ps_japan-taika.htm"],
    unescoToshodaiji: ["聯合國教科文組織世界遺產中心｜古奈良歷史遺跡（唐招提寺）", "https://whc.unesco.org/en/list/870/"],
    unescoDayanta: ["聯合國教科文組織世界遺產中心｜長安大雁塔與絲路遺產", "https://whc.unesco.org/en/list/1442/"],
    unescoYingxian: ["聯合國教科文組織世界遺產預備名單｜山西應縣遼代佛宮寺木塔", "https://whc.unesco.org/en/tentativelists/5803/"],
    npmGenghis: ["國立故宮博物院典藏｜元・《元太祖（成吉思汗）半身像》公版資料", "https://commons.wikimedia.org/wiki/File:YuanEmperorAlbumGenghisPortrait.jpg"],
    npmKublai: ["國立故宮博物院典藏｜元・《元世祖（忽必烈）半身像》公版資料", "https://commons.wikimedia.org/wiki/File:YuanEmperorAlbumKhubilaiPortrait.jpg"],
    npmQingming: ["北宋・張擇端《清明上河圖》虹橋局部公版資料", "https://commons.wikimedia.org/wiki/File:Qingming_shanghe_tu_bridge.jpg"],
    unescoQuanzhou: ["聯合國教科文組織世界遺產中心｜泉州：宋元中國的世界海洋商貿中心", "https://whc.unesco.org/zh/list/1561/"],
    metSongYuan: ["大都會藝術博物館｜宋元時期的商業、印刷、科技與多元交流", "https://www.metmuseum.org/essays/yuan-dynasty-1271-1368"],
    britannicaZhuXi: ["大英百科全書｜南宋理學大師朱熹與《四書集注》", "https://www.britannica.com/biography/Zhu-Xi"],
    unescoForbiddenCity: ["聯合國教科文組織世界遺產中心｜北京明清皇宮紫禁城", "https://whc.unesco.org/en/list/439/"],
    npmGiraffe: ["明・沈度《瑞應麒麟圖》（榜葛剌進貢長頸鹿）公版資料", "https://commons.wikimedia.org/wiki/File:Tribute_Giraffe_with_Attendant_cropped.jpg"],
    rijksPorcelain: ["荷蘭國立博物館（Rijksmuseum）｜明清外銷青花瓷瓶（CC0）", "https://commons.wikimedia.org/wiki/File:Kalebasfles_Kalebasvormige_vaas_met_een_Chinese_dame_en_heer_met_hun_gevolg_in_een_landschap,_AK-NM-13171.jpg"],
    pasSilverCoin: ["西班牙美洲波托西八里亞爾銀幣（Piece of Eight）文物資料", "https://commons.wikimedia.org/wiki/File:Post-Medieval_Coin,_Spanish_America,_Potosi,_Carlos_II_(8-reales)_(FindID_389734).jpg"],
    locKunyu: ["美國國會圖書館／明代摹本｜利瑪竇《坤輿萬國全圖》公版資料", "https://commons.wikimedia.org/wiki/File:Kunyu_Wanguo_Quantu_(%E5%9D%A4%E8%BC%BF%E8%90%AC%E5%9C%8B%E5%85%A8%E5%9C%96).jpg"],
    unescoManila: ["聯合國教科文組織世界遺產中心｜菲律賓西班牙殖民巴洛克教堂與馬尼拉王城", "https://whc.unesco.org/en/list/677/"],
    metMingQing: ["大都會藝術博物館｜明清帝國貿易、白銀流動與耶穌會西學交流", "https://www.metmuseum.org/essays/ming-dynasty-1368-1644"],
    mitCanton: ["麻省理工學院視覺文化計畫｜廣州十三行與 19 世紀中英貿易", "https://visualizingcultures.mit.edu/rise_fall_canton_01/"],
    namOpiumWar: ["英國國家陸軍博物館｜1839–1842 第一次鴉片戰爭與《南京條約》", "https://www.nam.ac.uk/explore/first-china-war-1839-1842"],
    britannicaSelfStr: ["大英百科全書｜晚清自強運動與北洋艦隊", "https://www.britannica.com/event/Self-Strengthening-Movement"],
    britannicaJiawu: ["大英百科全書｜1894–1895 甲午戰爭與《馬關條約》", "https://www.britannica.com/event/First-Sino-Japanese-War-1894-1895"],
    britannicaWuxu: ["大英百科全書｜1898 戊戌變法、義和團與《辛丑和約》", "https://www.britannica.com/event/Hundred-Days-of-Reform"],
    cem1872: ["晚清留美幼童歷史檔案｜1872 年首批官派赴美幼童老照片", "https://commons.wikimedia.org/wiki/File:Six_First_Detachment_students_on_arrival_in_California.jpg"],
    shanghaiTram1908: ["1908 年上海有軌電車開通歷史實拍老照片（公有領域）", "https://commons.wikimedia.org/wiki/File:Tram_in_Shanghai,_1908.jpg"],
    rijksBund: ["荷蘭國立博物館（Rijksmuseum）｜19 世紀末上海外灘西洋建築與港口老照片（CC0）", "https://commons.wikimedia.org/wiki/File:Gezicht_op_de_Bund-havenkade_in_Shanghai,_RP-F-F01197-B.jpg"],
    shenbao1872: ["1872 年《申報》創刊號頭版原件影像（公有領域）", "https://commons.wikimedia.org/wiki/File:%E7%94%B3%E6%8A%A5%E5%88%9B%E5%88%8A%E5%8F%B7.jpg"],
    mctyeireSchool: ["上海中西女中（林樂知等創辦教會女校）歷史建築資料", "https://commons.wikimedia.org/wiki/File:Shanghai_No._3_Girls%27_High_School,_Five-One_lecture_hall.jpg"],
    liangPortrait: ["晚清維新思想家梁啟超歷史肖像原照（公有領域）", "https://commons.wikimedia.org/wiki/File:Liang_Qichao_portrait.jpg"],
    qiujinPortrait: ["清末女革命家秋瑾留日時期歷史肖像原照（公有領域）", "https://commons.wikimedia.org/wiki/File:Qiu_Jin.jpg"],
    usStampAct: ["美國國會圖書館｜印花稅與代表權爭議", "https://www.loc.gov/exhibits/magna-carta-muse-and-mentor/no-taxation-without-representation.html"],
    usLockeExtract: ["洛克《政府論》下篇｜第 95、123、222 節原文", "https://www.nlnrac.org/earlymodern/locke/documents/second-treatise.html"],
    usLockeInfluence: ["美國國會圖書館｜洛克與美國的自然權利觀念", "https://www.loc.gov/exhibits/creating-the-united-states/revolution-of-the-mind"],
    usPaineCover: ["美國國會圖書館｜1776 年《常識》書名頁", "https://www.loc.gov/item/2006681076/"],
    usPaineText: ["美國國會圖書館｜《常識》與獨立運動", "https://www.loc.gov/exhibits/america-reads/1750-to-1899.html"],
    usTeaParty: ["美國國會圖書館｜傾茶事件與英國的回應", "https://www.loc.gov/classroom-materials/united-states-history-primary-source-timeline/american-revolution-1763-1783/colonies-rebellion-1773-1774/"],
    usWarStarts: ["美國國會圖書館｜1775 年的列星頓與康科德", "https://www.loc.gov/collections/continental-congress-and-constitutional-convention-from-1774-to-1789/articles-and-essays/timeline/1775/"],
    usSaratoga: ["美國國家檔案館｜薩拉托加勝利與法國外交", "https://www.archives.gov/publications/prologue/2003/spring/treaty-of-alliance-with-france-1778"],
    usAlliance: ["美國國家檔案館｜1778 年法美同盟條約", "https://www.archives.gov/milestone-documents/treaty-of-alliance-with-france"],
    usYorktown: ["美國國家公園管理局｜1781 年約克鎮投降文書", "https://www.nps.gov/common/uploads/teachers/lessonplans/Articles%20of%20Capitulation%2C%20Yorktown.pdf"],
    usTreatyParis: ["美國國家檔案館｜1783 年《巴黎和約》", "https://www.archives.gov/milestone-documents/treaty-of-paris-0"],
    usConstitutionPrimary: ["美國國家檔案館｜1787 年美國憲法", "https://www.archives.gov/milestone-documents/constitution"],
    usConstitutionText: ["美國國家檔案館｜憲法原文，第 1 至 3 條", "https://www.archives.gov/founding-docs/constitution-transcript"],
    usBillOfRights: ["美國國家檔案館｜1791 年《權利法案》", "https://www.archives.gov/milestone-documents/bill-of-rights"],
    usVoteNJ: ["美國革命博物館｜新澤西州的投票資格與歷史", "https://www.amrevmuseum.org/when-women-lost-the-vote-big-idea-2-expansion-of-rights-and-the-new-jersey-constitution"],
    usVoteBacklash: ["美國革命博物館｜1807 年新澤西州選舉法的變更", "https://www.amrevmuseum.org/virtualexhibits/when-women-lost-the-vote-a-revolutionary-story/pages/how-did-women-lose-the-vote-the-backlash"],
    frTimeline: ["法國國民議會｜1789 至 1799 年革命大事", "https://www2.assemblee-nationale.fr/decouvrir-l-assemblee/juniors/histoire/1789-1799-la-revolution-francaise"],
    frCauses: ["史旺西大學｜1789 年革命的長期與短期因素", "https://www.swansea.ac.uk/history/history-study-guides/the-long-and-short-reasons-for-why-revolution-broke-out-in-france-in-1789/"],
    frEstates: ["法國國民議會｜從三級會議到國民議會", "https://www2.assemblee-nationale.fr/15/evenements/2019/la-revolution-s-affiche/des-etats-generaux-a-l-assemblee-nationale-juin-1789-octobre-1791"],
    frCrossAtlantic: ["美國國會圖書館｜美國宣言與法國的立法交流", "https://www.loc.gov/exhibits/creating-the-united-states/declaration-legacy.html"],
    frBastille: ["法國總統府｜巴士底堡與七月十四日", "https://www.elysee.fr/en/french-presidency/bastille-day-14-july"],
    frDeclaration: ["法國國民議會｜1789 年《人權與公民權宣言》", "https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/revolution-francaise/la-declaration-des-droits-de-l-homme-et-du-citoyen"],
    frPrivileges: ["法國國民議會｜八月四日之夜與廢除特權", "https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/revolution-francaise/nuit-du-4-aout-abolition-des-privileges"],
    frConsulate: ["拿破崙基金會｜執政府與第一帝國時間線", "https://www.napoleon.org/en/young-historians/napodoc/timeline-consulate1st-french-empire"],
    frWomenPolitics: ["法國公共政策資料｜女性的政治參與與公民資格", "https://www.vie-publique.fr/files/rapport/pdf/094000093.pdf"],
    frJulyMonarchy: ["凡爾賽宮｜路易・菲利普與七月王朝", "https://www.chateauversailles.fr/decouvrir/histoire/grands-personnages/louis-philippe-ier"],
    frJune1832: ["巴黎雨果研究資源｜1832 年六月起義與《悲慘世界》", "https://victorhugoressources.paris.fr/sites/default/files/documents/2023-01/97-03-22Bouchet.pdf"],
    frHugo1862: ["法國國家圖書館｜《悲慘世界》書目與 1862 年初版", "https://catalogue.bnf.fr/ark:/12148/cb13516296h"],
    frReadNovel: ["古騰堡計畫｜雨果《悲慘世界》英譯全文", "https://www.gutenberg.org/files/135/135-h/135-h"]
  });

  course.journeys = [
    {
      event: "luther",
      title: "宗教改革",
      checked: "2026-11-25",
      film: ["reformVideo", "reformPoster", "reformTranscript"],
      subtitle: "一份論綱，為什麼傳遍各城？",
      era: "16 世紀",
      scene: "1517 年｜德意志地區・威登堡",
      opening: "夜裡的書坊傳來印刷機的聲響。一份質疑贖罪券作法的論綱，正被印成許多張一模一樣的紙。有人想寄給朋友，有人怕它惹來麻煩。你的手錶收到三個座標，得查清這場爭論為什麼會改變歐洲的宗教版圖。",
      bridge: "文藝復興重視人的學習與判斷。到了宗教改革，有人開始用自己的良心與閱讀所得，向既有的信仰權威提出問題。",
      method: "鼓起勇氣，運用自己的良心與判斷",
      insight: "路德提出質疑並出版德文《新約》，擴大了一部分信徒接觸經文、參與辯論的機會。當時的歐洲仍有宗教衝突，信仰選擇因地而異。",
      cue: "先找出 1517 年究竟在爭論什麼。",
      steps: [
        {
          id: "reform-spark", label: "追查論綱", fragment: "論綱", year: "1517 年", place: "威登堡",
          title: "一張贖罪券引起了什麼爭論？",
          lead: "你來到 1517 年的威登堡。到攤位聽聽傳來的說法，再到書坊翻閱印本，找出大家在爭什麼。",
          investigation: {
            media: "reformStreet",
            alt: "威登堡的街道，左側木車旁有人群，右側木屋入口掛著燈。",
            caption: "威登堡街景情境重建",
            points: [
              {clue: "practice", label: "街頭攤位", x: 19, y: 69},
              {clue: "letter", label: "書坊印本", x: 82, y: 52}
            ]
          },
          clues: [
            {
              id: "practice", title: "街頭攤位｜聽見的推銷說法",
              excerpt: ["zh-Hant", "只要付錢，過世的親人就能立刻離開煉獄。", "情境重建 · 依論綱第 27 條反駁的宣傳說法改寫"],
              note: "當時的天主教教義把煉獄理解為死後的潔淨過程。贖罪券涉及罪獲赦後仍須承擔的罪罰。留意這段推銷把付錢和什麼結果連在一起。",
              sources: ["thesesText", "tract"]
            },
            {
              id: "letter", title: "書坊印本｜路德的《九十五條論綱》",
              excerpt: ["zh-Hant", "有人宣稱錢幣一落進錢箱，亡者的靈魂就會離開煉獄。路德質疑這種保證，認為是人自行編出的說法。", "《九十五條論綱》第 27 條 · 繁中意譯"],
              note: "這是 1517 年紐倫堡印行的拉丁文論綱。路德同年曾在寄給總主教的信中附上論綱，對贖罪券的推銷和赦免權限提出質疑。",
              image: {
                media: "reformTheses",
                alt: "1517 年紐倫堡印行的《九十五條論綱》，拉丁文印成兩欄。",
                credit: "柏林國立圖書館藏 · 美國國會圖書館世界數位圖書館影像",
                page: "https://www.loc.gov/item/2021667736/"
              },
              sources: ["theses", "thesesText"]
            }
          ],
          task: {
            kind: "pair", prompt: "對照兩份線索，找出爭論的起點",
            rows: [["pitch", "推銷者如何說？"], ["objection", "路德質疑什麼？"]],
            options: [
              ["payment", "一付錢，亡者就能立刻離開煉獄。"],
              ["print", "論綱印成多份，就能傳到其他城市。"],
              ["challenge", "付錢真的能保證亡者立即離開煉獄嗎？"]
            ],
            answer: ["payment", "challenge"],
            hint: "回看兩份線索，分清誰在作保證，誰在追問這個保證的根據。印刷品能解釋爭論如何傳開。"
          },
          seal: "把付錢說成能讓亡者立刻離開煉獄，引起路德的質疑。接下來，查查印本怎麼讓這場爭論傳到其他城市。",
          nextLabel: "追蹤印刷品與德文《新約》"
        },
        {
          id: "reform-print", label: "追查印刷與譯經", fragment: "印本", year: "1517–1522 年", place: "德意志地區・印刷書坊",
          title: "為什麼更多人能參與這場爭論？",
          lead: "印工把同一份文字印到一張張紙上。到印刷機旁看論綱的去向，再翻開桌上的德文《新約》，找出書坊如何讓更多人讀到這些文字。",
          investigation: {
            media: "reformPrintShop",
            alt: "印刷工人在左側拉動木製印刷機，右下角的桌面擺著一疊印好的紙。",
            caption: "印刷書坊情境重建",
            points: [
              {clue: "pamphlet", label: "印刷機", x: 40, y: 57},
              {clue: "translation", label: "德文新約", x: 83, y: 78}
            ]
          },
          clues: [
            {
              id: "pamphlet", title: "印刷機｜同一份論綱出現在不同城市",
              excerpt: ["zh-Hant", "1517 年的早期印本出現在萊比錫、紐倫堡和巴塞爾。你在上一站看到的是紐倫堡版。", "館藏線索 · 依印本書目整理"],
              note: "比較這些印本的出版地，可以看出同一份文字能在多座城市印成副本，再由書商與讀者傳閱。這些版本讓原本從威登堡提出的爭論在各地被讀到。",
              sources: ["theses", "tract"]
            },
            {
              id: "translation", title: "桌上的書｜1522 年德文《新約》",
              excerpt: ["de", "Das Newe Testament Deutzsch", "書名頁 · 德文《新約》"],
              note: "找找書名裡的 Deutzsch，這是當時『德語』的拼法。路德以伊拉斯謨編訂的希臘文《新約》為底本譯成德文。1522 年，德文譯本在威登堡印行，讓能讀德文的人更有機會自己讀經，再和別人討論。",
              image: {
                media: "reformNewTestament",
                alt: "1522 年德文《新約》九月版書名頁，上方印有 Das Newe Testament Deutzsch，下方是出版地威登堡。",
                credit: "芝加哥路德宗神學院葛魯伯館藏 · 1522 年九月版書名頁",
                page: "https://gruber.lstc.edu/luthers_bible/1522.php",
                zoomLabel: "放大書名頁"
              },
              sources: ["septemberTestament", "erasmus"]
            }
          ],
          task: {kind: "order", prompt: "把三張書坊記事卡按先後排好", options: [
            ["german", "德文《新約》在威登堡印行，更多人能用熟悉的語言讀經。"],
            ["letter", "路德致信總主教，附上論綱，質疑贖罪券的推銷。"],
            ["travel", "不同城市印出論綱，爭論跟著印本傳開。"]
          ], answer: ["letter", "travel", "german"], hint: "先回想第一站的 1517 年書信，再找論綱印本的出版地。桌上的德文《新約》是哪一年印行的？"},
          seal: "印刷讓更多人拿到同一份文字，翻譯讓能讀德文的人更容易讀懂。現在到檔案室查查，各地如何回應這場改革。",
          nextLabel: "前往時空檔案室"
        },
        {
          id: "reform-consequence", label: "比對各地的回應", fragment: "教派與政治", year: "1534–1563 年", place: "英格蘭、日內瓦、奧古斯堡與特倫托",
          title: "同一場爭論，為什麼走出不同結果？",
          lead: "手錶把不同地方的資料帶進同一間檔案室。翻查教派冊、帶印章的法令和桌上攤開的會議簿，比一比誰參與改革、誰能決定當地的信仰。",
          investigation: {
            media: "reformArchiveRoom",
            alt: "檔案室的長桌左側是皮面冊子，中央是一張帶兩枚紅色印章的文件，右側是攤開的會議簿。",
            caption: "時空檔案室情境重建 · 彙整不同年份與地區的史料",
            points: [
              {clue: "different", label: "教派冊", x: 17, y: 68},
              {clue: "politics", label: "法令", x: 46, y: 38},
              {clue: "catholic", label: "會議簿", x: 82, y: 65}
            ]
          },
          clues: [
            {
              id: "different", title: "教派冊｜德意志的路德派與日內瓦的改革宗",
              excerpt: ["zh-Hant", "德意志部分領邦採用路德派。日內瓦則發展出喀爾文（加爾文）所推動的改革宗。", "教派分布 · 史事整理"],
              note: "喀爾文在《基督教要義》中闡述其主張。日內瓦的改革宗後來傳往其他地區。從這兩條路線，可以看出新教內部逐漸形成多個教派。",
              sources: ["churches"]
            },
            {
              id: "politics", title: "帶印章的法令｜英格蘭與奧古斯堡",
              excerpt: ["zh-Hant", "神聖羅馬帝國的和約保障天主教與路德派的領邦安排，其他教派在這些條款中未獲保障。", "1555 年《奧古斯堡和約》第 15–17 條 · 繁中摘要"],
              note: "1534 年，英格蘭《至尊法案》承認國王為英格蘭教會最高領袖。1555 年的和約則讓帝國內許多領邦統治者能決定官方信仰。不同信仰的居民在和約規定的條件下可遷居，當地的信仰選擇仍受限制。",
              sources: ["supremacy", "augsburg"]
            },
            {
              id: "catholic", title: "會議簿｜特倫托大公會議與耶穌會",
              excerpt: ["zh-Hant", "會議重申天主教教義，並要求設立培育神職人員的學校。", "特倫托大公會議 · 會議決議摘要"],
              note: "特倫托大公會議於 1545 至 1563 年間分階段召開。另有 1540 年獲教宗核准成立的耶穌會投入教育與海外傳教。後來，耶穌會士利瑪竇與徐光啟合作翻譯《幾何原本》，成為歐洲與東亞知識交流的一例。",
              sources: ["trent", "jesuits", "geometry"]
            }
          ],
          task: {kind: "pair", prompt: "對照這三處檔案，配出四項變化", rows: [
            ["geneva", "喀爾文在日內瓦推動改革"], ["supremacy", "英格蘭《至尊法案》"],
            ["augsburg", "《奧古斯堡和約》"], ["trent", "特倫托大公會議"]
          ], options: [
            ["catholic", "天主教重申教義，並整頓神職教育與紀律。"],
            ["lords", "許多領邦統治者可選擇天主教或路德派。"],
            ["king", "英格蘭國王成為英格蘭教會的最高領袖。"],
            ["reformed", "改革宗發展，新教形成不同路線。"]
          ], answer: ["reformed", "king", "lords", "catholic"], hint: "先分清是教派發展、王權、領邦選擇，還是教會的內部改革。帶印章的檔案裡有兩份法令，注意它們各處理哪個地方的問題。"},
          seal: "你已辨認出不同教派、統治者和天主教會的回應。把三站的證據帶到返航前的調查紀錄，說出信徒能做什麼，以及選擇仍受到哪些限制。",
          nextLabel: "整理證據，提交調查結論"
        }
      ],
      report: {
        reviewClues: true,
        prompt: "用兩份線索交代你的調查。先說明路德或信徒如何運用良心與判斷，再說明普通居民選擇信仰時，還受到什麼限制。",
        example: "《九十五條論綱》記錄了路德對贖罪券推銷的質疑。後來，德文《新約》的印本也讓能讀德文的信徒更有機會自己閱讀、參與討論。《奧古斯堡和約》讓許多領邦統治者選擇官方信仰，普通居民的選擇仍受限制。我看見，有人開始運用自己的良心與理解，也仍要面對手握權力的人做出的決定。",
        sources: ["theses", "septemberTestament", "augsburg"]
      }
    },
    {
      event: "galileo",
      title: "科學革命",
      checked: "2026-11-25",
      film: ["scienceVideo", "sciencePoster", "scienceTranscript"],
      filmCaption: "情境重建 · 臺灣華語旁白 · 繁中字幕",
      subtitle: "木星旁的光點，為什麼換了位置？",
      era: "17 世紀",
      scene: "1610 年｜義大利半島・帕多瓦",
      opening: "冬夜裡，伽利略再度把望遠鏡對準木星。昨天分布在木星兩側的光點，今晚全在同一側。你的手錶收到三個調查座標。先確認兩種宇宙模型的說法，再去找能檢查它們的證據。",
      bridge: "願意問「一直以來的說法有道理嗎？」是出發點。研究自然時，還需要工具、觀察紀錄與推理，才能讓另一個人重新檢查。",
      method: "善用工具，求真、求知、求證",
      insight: "伽利略用工具擴大觀察、用有日期的紀錄讓人核對。克卜勒用數學描述運動，牛頓進一步解釋原因。這些方法把新知變成可以共同檢查的解釋。",
      cue: "先重看伽利略之前的宇宙模型。",
      steps: [
        {
          id: "science-models", label: "比對宇宙模型", fragment: "宇宙模型", year: "1543 年", place: "紐倫堡印本",
          title: "地球一定在宇宙的中心嗎？",
          lead: "書桌上有兩套解釋天空的模型。用手錶對照左側舊書與右側印本，找到各自的中心，再看看它們怎麼安排地球的運動。",
          investigation: {
            media: "scienceModels",
            alt: "天文書房中，桌子左側有皮面舊書和天球儀，右側的木架放著攤開的印本。",
            caption: "天文書房情境重建",
            points: [
              {clue: "earth", label: "地心舊書", x: 22, y: 65},
              {clue: "sun", label: "日心印本", x: 78, y: 54}
            ]
          },
          clues: [
            {
              id: "earth", title: "地心舊書｜地球靜止在中心",
              model: ["地球", "太陽"],
              note: "長期流行的托勒密模型把靜止的地球放在中心，月亮、太陽與行星的運動據此安排。這套模型能用來推算天體的位置，因此長期被沿用。",
              sources: ["orbits"]
            },
            {
              id: "sun", title: "日心印本｜1543 年《天體運行論》",
              model: ["太陽", "地球"],
              note: "在這張圖版裡找找中央的 Sol（太陽）和繞行太陽的 Terra（地球）。哥白尼把地球視為會自轉、也繞太陽公轉的行星。後來的研究者還需要用更多觀測來檢查這套解釋。",
              image: {media: "scienceCopernicus", alt: "哥白尼的日心圖版，太陽 Sol 在中央，地球 Terra 位於一道繞太陽的軌道上。", credit: "哥白尼《天體運行論》日心圖版 · 維基共享資源公版影像", page: "https://commons.wikimedia.org/wiki/File:Copernican_heliocentrism_diagram.jpg", zoomLabel: "放大日心模型圖"},
              sources: ["copernicusBook", "copernicusPlate", "orbits"]
            }
          ],
          task: {kind: "pair", prompt: "把兩種模型配回它對地球運動的主張。", rows: [
            ["geocentric", "當時流行的地心模型"], ["heliocentric", "哥白尼提出的日心模型"]
          ], options: [
            ["moving", "地球會自轉，也和其他行星一樣繞太陽公轉。"],
            ["still", "地球靜止在中心，天體的運動以地球為基準。"],
            ["elliptic", "採用橢圓軌道與萬有引力解釋運動。"]
          ], answer: ["still", "moving"], hint: "先問地球在兩套模型裡的位置，再問地球是否會動。橢圓與萬有引力是後續的研究。"},
          seal: "哥白尼重新安排地球的位置和運動。要比較模型，需要對照能區分不同說法的觀察。",
          nextLabel: "用望遠鏡核對木星旁的光點"
        },
        {
          id: "science-observe", label: "操作望遠鏡紀錄", fragment: "可核對的觀察", year: "1610 年", place: "帕多瓦與威尼斯", experiment: true,
          title: "這三筆觀測能支持哪個推論？",
          lead: "走上帕多瓦的夜間觀測台。先找望遠鏡和桌上的記錄，再分別觀察三個日期。注意光點在木星的哪一側，以及不同日期的位置如何變化。",
          investigation: {
            media: "scienceObservatory",
            alt: "夜色中的帕多瓦露臺左側有人手持望遠鏡，右側桌面上有燈和打開的觀測筆記。",
            caption: "帕多瓦觀測台情境重建",
            points: [
              {clue: "dates", label: "望遠鏡", x: 38, y: 37},
              {clue: "publication", label: "公開紀錄", x: 71, y: 82}
            ]
          },
          observations: [
            {id: "one", label: "1 月 7 日", left: 2, right: 1},
            {id: "two", label: "1 月 8 日", left: 0, right: 3},
            {id: "three", label: "1 月 10 日", left: 2, right: 0}
          ],
          clues: [
            {
              id: "dates", title: "望遠鏡｜每次都以木星當作比較基準",
              note: "1610 年 1 月 7 日，伽利略用改良的望遠鏡看見木星附近有三個小光點，一開始以為是恆星。點選下方日期，查看他如何把方向和個數記下，再把不同日期的紀錄放在一起比。",
              sources: ["jupiterLog", "galileoRecords"]
            },
            {
              id: "publication", title: "公開紀錄｜1610 年《星際信使》",
              note: "伽利略後來記到第四個光點，並在《星際信使》公布多次觀測的日期和位置。這讓其他研究者能比較他的紀錄，也能再用望遠鏡驗證。書名頁的 SIDEREVS NVNCIVS 是拉丁文書名。",
              image: {media: "scienceSidereus", alt: "1610 年《星際信使》書名頁，上方有拉丁文書名，中間有伽利略的名字。", credit: "伽利略《星際信使》1610 年書名頁 · 維基共享資源公版影像", page: "https://commons.wikimedia.org/wiki/File:Sidereus_Nuncius_1610.Galileo.jpg", zoomLabel: "放大《星際信使》書名頁"},
              sources: ["messenger", "messengerTitle"]
            }
          ],
          task: {kind: "choice", pick: 1, prompt: "光點留在木星附近又改變相對位置，直接支持哪項推論？", options: [
            ["everything", "哥白尼模型的所有細節都得到證實。"],
            ["fixed", "所有天體都以地球為唯一運動中心。"],
            ["moons", "有衛星繞木星運行，天體可以有地球以外的運動中心。"]
          ], answer: ["moons"], hint: "望遠鏡這幾晚觀察的是木星附近。選一項能以這段觀察直接支持的說法。"},
          seal: "多次的紀錄支持衛星繞木星運行，顯示天體可以有地球以外的運動中心。判斷地球怎麼運動，則需要再找其他證據。",
          nextLabel: "前往書房，追查證據怎麼變成解釋"
        },
        {
          id: "science-method", label: "核對模型與數學", fragment: "能檢驗的解釋", year: "17 世紀", place: "歐洲與東亞",
          title: "從觀察紀錄到運動規律",
          lead: "書房裡放著不同年代和地區的研究資料。比對圖紙、書籍和手稿，找出研究者如何描述運動、解釋原因，以及讓別人讀到和檢查知識。",
          investigation: {
            media: "scienceStudy",
            alt: "書房桌上左上方架著軌道圖，右上有蠟封文件。左邊放研究筆記，右邊是線裝譯本，中央前方有皮面印本。",
            caption: "研究書房情境重建 · 彙整不同年代與地區的資料",
            points: [
              {clue: "kepler", label: "軌道圖", x: 24, y: 20},
              {clue: "authority", label: "審判文件", x: 75, y: 21},
              {clue: "method", label: "方法筆記", x: 22, y: 54},
              {clue: "asia", label: "幾何譯本", x: 77, y: 54},
              {clue: "newton", label: "牛頓著作", x: 50, y: 86}
            ]
          },
          clues: [
            {id: "kepler", title: "1609 年起｜克卜勒用數學描述軌道", note: "克卜勒用第谷累積的精密觀測資料檢查行星運動。為了符合觀測，他提出行星沿橢圓軌道繞太陽運行，逐步整理成行星運動定律。", sources: ["orbits"]},
            {id: "authority", title: "1633 年｜新解釋遭遇阻力", note: "羅馬宗教裁判所審理支持日心說的伽利略，他此後受到軟禁。提出證據會影響討論，當時研究與出版也受到制度和權威的限制。", sources: ["orbits"]},
            {id: "newton", title: "1687 年｜牛頓解釋運動", note: "牛頓發表《自然哲學的數學原理》，用運動定律和萬有引力解釋天體及地上物體的運動。像英國皇家學會這類機構也促進研究成果的交流。", sources: ["orbits", "society"]},
            {id: "method", title: "研究方法｜蒐集證據與逐步推理", note: "培根強調有計畫地做觀察與實驗，從多個例子歸納規律。笛卡兒主張先檢查自己接受的說法，把複雜問題拆開，再從清楚的前提逐步推理。兩人讓研究者更有意識地檢查自己怎麼得出結論。", sources: ["bacon", "descartes"]},
            {id: "asia", title: "同一時代的東亞｜數學知識如何渡海？", note: "1607 年，明朝的徐光啟與來自義大利的耶穌會士利瑪竇合作，將歐幾里得的幾何著作前六卷譯成中文。這個例子讓人看見，古典數學能藉由跨地域合作、翻譯與出版，進入另一群讀者的世界。", sources: ["geometry"]}
          ],
          task: {kind: "pair", prompt: "用書房證據，把五種做法或影響配對", rows: [
            ["kepler", "克卜勒比對第谷的觀測資料"], ["newton", "牛頓出版《原理》"],
            ["method", "培根與笛卡兒整理研究方法"], ["authority", "1633 年伽利略受審"],
            ["asia", "徐光啟與利瑪竇合作翻譯"]
          ], options: [
            ["laws", "用觀測與數學找出行星的橢圓軌道。"],
            ["gravity", "用運動定律和萬有引力解釋天上與地上的運動。"],
            ["limits", "顯示研究與出版會受到當時制度和權威的限制。"],
            ["transfer", "使古典幾何透過中文譯本進入另一群讀者的世界。"],
            ["reasoning", "從觀察歸納規律，或從清楚的前提逐步推理。"]
          ], answer: ["laws", "gravity", "reasoning", "limits", "transfer"], hint: "回看五份資料。先分辨克卜勒描述了什麼軌道、牛頓解釋了什麼原因，再看看筆記、審判文件和譯本各能證明什麼。"},
          seal: "你找到了從觀察到解釋的做法，也看見知識會透過翻譯與出版傳開。整理紀錄，留下別人可以核對的推論。",
          nextLabel: "撰寫返航前的查證紀錄"
        }
      ],
      report: {
        reviewClues: true,
        prompt: "選一則你查看過的資料，用三句話寫下返航紀錄。先交代用的工具或方法和看到的現象，再說明資料支持的推論，最後說明別人要怎麼核對。",
        example: "我用望遠鏡比對木星旁的光點，1 月 7 日東二西一，8 日西側三個，10 日只在東側看見兩個。光點一直在木星附近卻換了位置，支持有衛星繞木星運行的推論。別人可以翻查《星際信使》中有日期的紀錄，再用望遠鏡多晚觀察木星附近，比較光點的位置。",
        sources: ["galileoRecords", "jupiterLog", "orbits"]
      }
    },
    {
      "event": "encyclopedie",
      "title": "啟蒙運動",
      "checked": "2026-11-25",
      "film": [
        "lightVideo",
        "lightBookshop",
        "lightTranscript"
      ],
      "filmCaption": "情境重建 · 臺灣華語旁白 · 繁中字幕",
      "subtitle": "為什麼一本書會讓人重想政府怎麼運作？",
      "era": "18 世紀",
      "scene": "1751 年｜法國・巴黎",
      "opening": "巴黎書坊的新書裡，有工藝圖解，也有一條談掌權的文章。有人問：如果居民能查對資料，也能不能要求掌權的人說明理由？你的手錶收到三個調查座標。從書坊出發，追查規則怎麼改、誰能享有權利。",
      "bridge": "你曾跟著路德追問權威，也用伽利略的觀測紀錄核對推論。這一站把同樣的做法用到公共生活：一條規則保障誰？掌權的人憑什麼做決定？誰可以檢查？",
      "method": "用理性改進制度，讓權利有保障",
      "insight": "從公開討論到寫下制度，權利一再被追問。法國宣言寫下法律前平等與分權，海地爭取自由與獨立，各地代表又在聯合國共同協商如何說明每個人的權利。",
      "cue": "到巴黎書坊，先比較同一本書裡的兩份線索。",
      "steps": [
        {
          "id": "light-public",
          "label": "進入巴黎書坊",
          "fragment": "公開的知識",
          "year": "1751 年",
          "place": "巴黎",
          "title": "《百科全書》把什麼帶到讀者手上？",
          "lead": "鎮上有人宣稱，調整公共水井的開放時間就能解決缺水。你準備把消息印在公告上。先看《百科全書》如何整理可查資料，以及其中一篇文章怎麼追問掌權的理由。",
          "investigation": {
            "media": "lightBookshop",
            "alt": "十八世紀巴黎書坊的木桌上，左側攤開一本配有工藝插圖的大書，右側擺著印好的單張紙，後方可見木製印刷機。",
            "caption": "巴黎書坊情境重建 · 水井規則為調查演練",
            "points": [
              {
                "clue": "encyclopedia",
                "label": "首卷印本",
                "x": 26,
                "y": 65
              },
              {
                "clue": "exchange",
                "label": "政治條目",
                "x": 74,
                "y": 65
              }
            ]
          },
          "clues": [
            {
              "id": "encyclopedia",
              "title": "1751 年｜《百科全書》首卷",
              "note": "狄德羅、達朗貝爾等人從 1751 年起分卷出版《百科全書》。它把科學、技藝和哲學整理成可查的條目，後續出版的圖版也展示工具和工序。讀者能依相同材料查對說法，提出自己的問題。想一想，你要印出什麼資料，別人才有辦法檢查缺水的說法？",
              "image": {
                "media": "lightEncyclopediaTitle",
                "alt": "《百科全書》第一卷卷首插圖，畫面可見書籍、地球儀和測量器具。",
                "credit": "《百科全書》第一卷卷首插圖 · 美國國會圖書館館藏",
                "page": "https://www.loc.gov/pictures/item/92516361/",
                "zoomLabel": "放大《百科全書》卷首插圖"
              },
              "sources": [
                "frenchEncyclopedia",
                "encyclopediaFrontispiece"
              ]
            },
            {
              "id": "exchange",
              "title": "1751 年｜〈政治權威〉條目",
              "note": "狄德羅在《百科全書》首卷追問：命令別人的權力從哪裡來？他區分用武力取得的權力，以及由人們同意而來的權力。把條目印出來，讀者可以針對作者提出的理由討論。想一想，改變水井的開放時間時，哪些人應能看到決定的依據？",
              "sources": [
                "politicalAuthority",
                "reason"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "哪一份水井公告，最能讓居民共同檢查主張？",
            "options": [
              [
                "memory",
                "張貼幾戶人的感想，直接推定所有居民都支持改時間。"
              ],
              [
                "shared",
                "公布有日期的水量和用水紀錄，請居民比較不同方案，並說明理由。"
              ],
              [
                "closed",
                "公布官員認可的開放時段，請居民先照辦，下個月再公布水量。"
              ]
            ],
            "answer": [
              "shared"
            ],
            "hint": "回看印本與條目。選一份讓居民在規則決定前就能對照資料、提出理由的公告。"
          },
          "seal": "公開資料後，居民能檢查改時段是否有用，也能追問誰有權決定。把水井草案帶到下一站。",
          "nextLabel": "前往閱覽室，修改水井草案"
        },
        {
          "id": "light-rights",
          "label": "替制度找理由",
          "fragment": "權利與權力",
          "year": "17 世紀末至 1763 年",
          "place": "英格蘭與法語思想界",
          "title": "鎮長可以一個人決定全部的水井規則嗎？",
          "lead": "水井草案由鎮長訂規則、派人執行，也由鎮長親自處理申訴。有居民擔心，每天取水的時間不一樣，少數信仰的家庭也可能被排除。翻閱四份史料，用它們的理由修正草案。",
          "investigation": {
            "media": "lightReadingRoom",
            "alt": "閱覽室的長桌擺著四件道具：皮面書、三份公文、攤開的議事筆記和綁繩的裁判卷宗。",
            "caption": "閱覽室情境重建 · 水井規則為調查演練",
            "points": [
              {
                "clue": "locke",
                "label": "權利書冊",
                "x": 25,
                "y": 38
              },
              {
                "clue": "montesquieu",
                "label": "三份公文",
                "x": 71,
                "y": 41
              },
              {
                "clue": "rousseau",
                "label": "議事筆記",
                "x": 23,
                "y": 71
              },
              {
                "clue": "voltaire",
                "label": "裁判卷宗",
                "x": 76,
                "y": 73
              }
            ]
          },
          "clues": [
            {
              "id": "locke",
              "title": "洛克｜政府受託保障權利",
              "note": "洛克在《政府論》下篇指出，人們同意組成政治共同體，是為了更安全地保障生命、自由與財產等權利。檢查一條規則時，可以先問：政府用這份權力保護誰？決定的理由能對居民交代嗎？",
              "sources": [
                "lockeTreatise",
                "locke"
              ]
            },
            {
              "id": "montesquieu",
              "title": "孟德斯鳩｜讓權力彼此節制",
              "note": "1748 年的《論法的精神》討論立法、行政和司法。如果同一個人能訂規則、執行規則，也決定申訴的結果，他就能替自己的決定辯護。把這些職責交給不同機關，可以限制權力的濫用。",
              "sources": [
                "montesquieuLaw",
                "reason"
              ]
            },
            {
              "id": "rousseau",
              "title": "盧梭｜公民如何決定共同規則？",
              "note": "盧梭在 1762 年《社會契約論》談到「公意」，也就是著眼於共同利益的意志。公民共同決定法律時，可以從各群人的需求出發，問哪個辦法能照顧整個共同體。",
              "sources": [
                "rousseauContract",
                "reason"
              ]
            },
            {
              "id": "voltaire",
              "title": "伏爾泰｜裁判應查證據，尊重不同信仰",
              "note": "一位法國新教徒卡拉被法院判罪並處死。伏爾泰在 1763 年《論寬容》檢視此案，批評宗教成見，主張不同信仰的人應能共處。回到水井草案：審理爭議時，哪些資料能用來核對是否違規？",
              "sources": [
                "voltaire",
                "reason"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "用四條史料修正草案。每一項問題應搭配哪一個做法？",
            "rows": [
              [
                "locke",
                "洛克｜規則要保護什麼？"
              ],
              [
                "montesquieu",
                "孟德斯鳩｜誰來限制掌權者？"
              ],
              [
                "rousseau",
                "盧梭｜居民如何形成共同規則？"
              ],
              [
                "voltaire",
                "伏爾泰｜怎麼避免用信仰判斷是非？"
              ]
            ],
            "options": [
              [
                "division",
                "讓議事者訂規則、管理員依規則執行，由獨立裁判者處理申訴。"
              ],
              [
                "common",
                "讓不同用水時段的居民提出需求，共同討論怎麼分配有限水量。"
              ],
              [
                "fair",
                "依用水紀錄核對違規，讓不同信仰的居民都能申訴。"
              ],
              [
                "liberties",
                "先界定政府應保障的生命與自由，再說明限制取水有何必要。"
              ]
            ],
            "answer": [
              "liberties",
              "division",
              "common",
              "fair"
            ],
            "hint": "回看四份文件，依序找出權利保障、權力分開、共同利益與宗教寬容。"
          },
          "seal": "你已用四種理由改寫同一份草案。下一站把這些理由拿去和歷史文件對照，檢查制度寫了什麼、誰有機會行使權利。",
          "nextLabel": "前往跨洋檔案室，比對宣言和行動"
        },
        {
          "id": "light-impact",
          "label": "追蹤理念跨越歐洲",
          "fragment": "制度與世界影響",
          "year": "1776–1948 年",
          "place": "費城、巴黎、海地與聯合國",
          "title": "權利的想法怎麼跨地域，又被誰改寫？",
          "lead": "檔案室收藏不同年代的宣言與起草紀錄。先圈出文件主張的權利，再找出一條顯示人們如何爭取、改寫這些主張的證據。",
          "investigation": {
            "media": "lightArchive",
            "alt": "跨洋檔案桌中央攤開海圖，周圍放著三份宣言道具、海地相關檔案和聯合國的文件道具。",
            "caption": "跨洋檔案室情境重建 · 彙整 1776 至 1948 年的資料",
            "points": [
              {
                "clue": "american",
                "label": "北美宣言",
                "x": 17,
                "y": 41
              },
              {
                "clue": "french",
                "label": "法國宣言",
                "x": 50,
                "y": 40
              },
              {
                "clue": "women",
                "label": "女公民宣言",
                "x": 80,
                "y": 40
              },
              {
                "clue": "haiti",
                "label": "海地檔案",
                "x": 24,
                "y": 70
              },
              {
                "clue": "un",
                "label": "聯合國紀錄",
                "x": 72,
                "y": 70
              }
            ]
          },
          "clues": [
            {
              "id": "american",
              "title": "1776 年｜美國《獨立宣言》",
              "note": "十三個北美殖民地的代表主張，人擁有生命、自由和追求幸福的權利，政府的正當權力來自被治理者的同意。他們把這些主張當作宣布獨立的理由。找一找，這份文件和洛克的說法有哪一點相近？",
              "image": {
                "media": "lightAmericanDeclaration",
                "alt": "美國《獨立宣言》原件影像，上方是宣言標題，下方有簽名。",
                "credit": "1776 年《獨立宣言》原件 · 美國國家檔案館",
                "page": "https://www.archives.gov/founding-docs/declaration",
                "zoomLabel": "放大美國《獨立宣言》"
              },
              "sources": [
                "americanTranscript"
              ]
            },
            {
              "id": "french",
              "title": "1789 年｜法國《人權與公民權宣言》",
              "note": "法國制憲議會通過的宣言第 1 條主張人出生自由、權利平等，第 16 條把權利保障與分權列為憲法的條件。找一找，兩條各回答哪一個問題：人民有什麼權利，或政府如何受到限制？",
              "sources": [
                "rights"
              ]
            },
            {
              "id": "women",
              "title": "1791 年｜德古熱要求婦女參與",
              "note": "奧蘭普・德古熱仿照 1789 年宣言，寫下《婦女與女公民權利宣言》。她在第 6 條要求女性能參與制定法律，也能擔任公共職務。她的提議讓我們看見，當時法國婦女仍須爭取政治權利。",
              "sources": [
                "gouges"
              ]
            },
            {
              "id": "haiti",
              "title": "1791–1804 年｜海地爭取自由與獨立",
              "note": "法國的加勒比海殖民地聖多明哥靠被奴役者種植甘蔗等作物。1791 年，被奴役者發動起義。經過多年鬥爭，海地在 1804 年宣布獨立。獨立宣言把避免再次遭受奴役列為重要理由。對照法國的宣言，兩地的人用「自由」回應了什麼不同處境？",
              "sources": [
                "haiti",
                "atlantic"
              ]
            },
            {
              "id": "un",
              "title": "1948 年｜世界各地共同協商人權",
              "note": "第二次世界大戰後，不同地區的代表共同起草《世界人權宣言》。印度代表漢莎・梅塔推動第一條採用「所有人」的用語。這句話讓讀者清楚看出，條文說的自由、尊嚴與權利涵蓋每一個人。",
              "sources": [
                "udhrText",
                "unWomen"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 2,
            "prompt": "哪兩個推論有史料支持，可以說明平等理念怎麼被爭取或改寫？",
            "options": [
              [
                "settled",
                "法國宣言第 1 條足以證明當年的婦女已經有投票權。"
              ],
              [
                "world",
                "海地宣言和聯合國起草紀錄顯示，不同地方的人會依自己的處境爭取或界定權利。"
              ],
              [
                "oneway",
                "美國與法國宣言出現相近概念，足以證明兩地採用相同的政府制度。"
              ],
              [
                "gap",
                "法國宣言寫下權利平等，德古熱的宣言顯示婦女仍須爭取參與立法的權利。"
              ]
            ],
            "answer": [
              "gap",
              "world"
            ],
            "hint": "先從兩份法國文件找出一項理念與現實的差距，再看海地或聯合國的參與者採取了什麼行動。"
          },
          "seal": "你找到制度寫下的理念，也找到人們擴大權利的行動。把兩份可以互相對照的史料帶回手錶，說明你的推論。",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "用三到四句話提交結案紀錄。先說明如何把宗教改革的提問或科學革命的查證帶進水井草案。接著用一份史料說明怎麼保障權利或限制權力。最後對照海地宣言或聯合國的紀錄，說明不同地方的人怎麼爭取或改寫權利。",
        "example": "我會像伽利略一樣公開有日期的紀錄，讓居民核對水量，再檢查限制取水是否有必要。孟德斯鳩提出分權，我因此建議由獨立裁判者處理居民的申訴。法國宣言寫下自由與平等，海地的被奴役者透過起義爭取自由，1804 年的宣言也表明他們要避免再次受到奴役。這兩份文件顯示，人們會在不同處境中為自由提出自己的主張。",
        "sources": [
          "jupiterLog",
          "montesquieuLaw",
          "rights",
          "haiti",
          "udhrText"
        ]
      }
    },
    {
      event: "crusades",
      supplementary: true,
      kicker: "九年級上學期・第 3 課補充事件",
      sourceIntro: "九年級世界史（補充事件）｜十字軍東征（1095–1291）：從源起、行動到跨區影響。",
      title: "十字軍東征",
      checked: "2026-12-02",
      film: ["crusadesVideo", "crusadesOpening", "crusadesTranscript"],
      filmCaption: "35mm 電影實拍情境重建 · 臺灣華語旁白 · 繁中字幕",
      subtitle: "宗教遠征，為何意外打開歐亞交流？",
      era: "11–13 世紀",
      scene: "1095 年｜法國克萊蒙・東地中海",
      opening: "陰冷秋日的法國克萊蒙廣場擠滿人群。教宗登上木台號召眾人向東出發，一旁有拜占庭特使手持求援卷軸，也有縫上紅十字的騎士與朝聖者。手錶鎖定三個座標，帶你沿著「源起—行動—影響」，查清這場長達兩百年的行動究竟改變了什麼。",
      bridge: "課本第 3 課介紹了基督教與伊斯蘭教的興起與擴展；十字軍東征則是兩大信仰圈在中古地中海激烈交會、卻同時帶動商貿與知識流動的關鍵補充事件，也為第 4 課的文藝復興鋪下背景。",
      method: "沿著「源起 → 行動 → 影響」對照多方視角",
      insight: "十字軍東征未能長期守住耶路撒冷，並留下深遠的宗教與文化創傷；但長達兩百年的航運補給與跨區接觸，也帶動義大利商港繁榮，並促使東方商品、航海技術與阿拉伯保存的古典知識流入西歐。",
      cue: "先回到 1095 年的克萊蒙廣場，查清這場行動為何展開。",
      steps: [
        {
          id: "crusades-origin", label: "追查東征源起", fragment: "源起", year: "1095 年", place: "法國・克萊蒙",
          title: "1095 年，為什麼這麼多人決定向東出發？",
          lead: "你來到深秋的克萊蒙教堂廣場。依序點選高台演說、石階旁的拜占庭特使與拱門下的騎士與朝聖者，找出促成東征的多重原因。",
          investigation: {
            media: "crusadesClermont",
            alt: "陰天秋日的法國羅馬式石造教堂廣場，左側木台上有神職人員演說，中右方石階旁站著手拿蠟封卷軸的拜占庭特使，右側拱門下有身穿紅十字外袍的騎士與手持木杖的朝聖者。",
            caption: "1095 年法國克萊蒙廣場情境重建",
            points: [
              {clue: "clermont-speech", label: "高台演說", x: 24, y: 20},
              {clue: "byzantine-appeal", label: "拜占庭求援", x: 56, y: 50},
              {clue: "varied-motives", label: "騎士朝聖者", x: 78, y: 80}
            ]
          },
          clues: [
            {
              id: "clermont-speech", title: "高台演說｜1095 年克萊蒙會議",
              excerpt: ["zh-Hant", "教宗烏爾班二世在克萊蒙號召西方基督徒前往東方援助同信者，並奪回耶路撒冷。演說原稿未存，後世流傳五種不同編年史家的記述。", "1095 年克萊蒙演說 · 依福坦莫中世紀史料庫整理"],
              note: "由於演說並無現場逐字稿，歷史學家須比對傅爾謝、羅伯特僧侶等五份不同年代的記述。下方附圖繪於約 1474 年（晚於事件近四百年），畫中服飾反映十五世紀歐洲的想像，可用來提醒自己判讀圖像年代。",
              image: {
                media: "crusadesClermontManuscript",
                alt: "法國國家圖書館藏《海外遠征史》手抄本細密畫，描繪教宗烏爾班二世在哥德式大廳內向眾多聽眾發表演說。",
                credit: "法國國家圖書館 BnF Fr. 5594, fol. 19r（約 1474 年）· 公有領域",
                page: "https://commons.wikimedia.org/wiki/File:Passages_d%27outremer_Fr5594,_fol._19r,_Concile_de_Clermont.jpg",
                zoomLabel: "放大克萊蒙手抄本圖"
              },
              sources: ["fordhamClermont", "metCrusades", "bnfClermontImg"]
            },
            {
              id: "byzantine-appeal", title: "石階旁｜拜占庭帝國的求援信",
              excerpt: ["zh-Hant", "十一世紀後半，塞爾柱土耳其人在安納托利亞迅速擴張，威脅東羅馬（拜占庭）帝國。皇帝阿歷克修斯一世遂向西歐請求軍事援兵。", "東地中海局勢 · 依大都會藝術博物館與大英百科全書整理"],
              note: "拜占庭皇帝原本期待的是受帝國指揮的西歐傭兵，用來收復安納托利亞失土；但教宗把這場求援擴大成收復聖地耶路撒冷的大型武裝朝聖。",
              sources: ["metCrusades", "britannicaCrusades"]
            },
            {
              id: "varied-motives", title: "拱門下｜多元的參與動機",
              excerpt: ["zh-Hant", "響應者不只是為了宗教信仰與教會允諾的罪罰赦免；西歐封建騎士渴望封地與財富，義大利商港看好航運與商機，部分平民也懷抱改變處境的期待。", "社會背景 · 史料整理"],
              note: "同一場號召吸引不同階層出發。把「宗教信仰」「地緣求援」與「政治經濟誘因」並置，才能看清十字軍東征為何動員規模如此龐大。",
              sources: ["britannicaCrusades", "metCrusades"]
            }
          ],
          task: {
            kind: "pair", prompt: "對照三份線索，配出各方參與東征的主要處境或動機",
            rows: [
              ["byzantine", "拜占庭皇帝阿歷克修斯一世"],
              ["papacy", "教宗烏爾班二世"],
              ["knights", "西歐部分封建騎士與商港城市"]
            ],
            options: [
              ["motives", "除了宗教熱忱，也寄望獲得土地、財富或東地中海貿易商機。"],
              ["aid", "面對塞爾柱土耳其擴張壓力，向西歐請求軍事援兵守衛領土。"],
              ["call", "回應東羅馬求援並擴大號召，訴求武裝朝聖與奪回耶路撒冷。"]
            ],
            answer: ["aid", "call", "motives"],
            hint: "回看三份線索，分清誰正面對領土威脅、誰在克萊蒙高台擴大號召，以及誰同時關注土地與貿易利益。"
          },
          seal: "十字軍東征並非單一原因促成，而是宗教號召、拜占庭求援與西歐封建社會的政治經濟誘因交織的結果。接下來前往東地中海，追蹤兩百年間的關鍵行動與轉折。",
          nextLabel: "追查兩百年的東征行動"
        },
        {
          id: "crusades-action", label: "追蹤關鍵行動", fragment: "行動轉折", year: "1099–1291 年", place: "耶路撒冷・君士坦丁堡・阿卡",
          title: "長達兩百年的行動，出現了哪些意想不到的轉折？",
          lead: "你走進東地中海的石造要塞檔案室。點選桌上的行軍地圖、銅碗旁的停戰文書，以及窗邊的威尼斯帆船與金馬賽克碎片，釐清幾次關鍵行動的演變。",
          investigation: {
            media: "crusadesCampaign",
            alt: "俯視東地中海石造要塞內的厚重橡木長桌，左側是羊皮紙地中海地圖、鐵圓規與攻城木塔模型，中央有黃銅碗與深綠繩繫著的蠟封停戰卷軸，右側有威尼斯帆船模型、金色拜占庭馬賽克碎片與皮革帳本。",
            caption: "東地中海要塞檔案桌情境重建",
            points: [
              {clue: "first-crusade", label: "1099 圍城", x: 22, y: 78},
              {clue: "saladin-truce", label: "1187 停戰", x: 52, y: 42},
              {clue: "fourth-and-acre", label: "1204 與 1291", x: 76, y: 78}
            ]
          },
          clues: [
            {
              id: "first-crusade", title: "左側地圖｜1099 年第一次十字軍攻占耶路撒冷",
              excerpt: ["zh-Hant", "1099 年 7 月，第一次十字軍攻破耶路撒冷並建立耶路撒冷王國等拉丁十字軍國家。進城時，城內穆斯林與猶太居民遭到嚴重殺戮。", "第一次東征 · 依大都會藝術博物館與大英百科全書整理"],
              note: "這是唯一一次達成奪取耶路撒冷目標的主要東征。但十字軍在地中海東岸（黎凡特）建立的政權孤立於周邊穆斯林世界，長期仰賴歐洲增援與海路補給。",
              sources: ["metCrusades", "britannicaCrusades"]
            },
            {
              id: "saladin-truce", title: "中央文書｜1187 年薩拉丁收復耶路撒冷與第三次東征",
              excerpt: ["zh-Hant", "1187 年，阿尤布王朝蘇丹薩拉丁在哈丁戰役擊敗十字軍並收復耶路撒冷，隨後引發第三次十字軍東征。雙方於 1192 年達成休戰，耶路撒冷仍由穆斯林統治，但允許基督徒和平朝聖。", "1187–1192 年轉折 · 依大英百科全書整理"],
              note: "這幅手抄本細密畫描繪 1187 年耶路撒冷交鑰給薩拉丁的場景。與 1099 年的屠城不同，薩拉丁透過談判接受城內投降，並容許居民繳交贖金離城。",
              image: {
                media: "crusadesSaladinManuscript",
                alt: "巴黎兵工廠圖書館 Ms. 5090 手抄本細密畫，描繪騎白馬的薩拉丁在耶路撒冷城外接受城門鑰匙。",
                credit: "巴黎兵工廠圖書館 Ms. 5090（十五世紀手抄本）· 公有領域",
                page: "https://commons.wikimedia.org/wiki/File:Prise_de_J%C3%A9rusalem_par_Saladin_(1187)_-_Ms._5090.jpg",
                zoomLabel: "放大薩拉丁入城手抄本圖"
              },
              sources: ["britannicaSaladin", "metCrusades", "arsenalSaladinImg"]
            },
            {
              id: "fourth-and-acre", title: "右側船模與馬賽克｜1204 年偏航君士坦丁堡與 1291 年阿卡陷落",
              excerpt: ["zh-Hant", "1204 年，第四次十字軍因欠下威尼斯船隊巨額運費並捲入宮廷政爭，竟轉而圍攻並洗劫基督教同盟拜占庭帝國的首都君士坦丁堡。1291 年，馬木路克王朝攻克阿卡，十字軍在黎凡特的最後主要據點終結。", "1204 與 1291 年轉折 · 依大英百科全書與大都會藝術博物館整理"],
              note: "原本為了援助拜占庭而起的行動，百年後竟反過來重創拜占庭帝國，深刻暴露了商業算計與政治野心如何扭曲宗教口號。到了 1291 年，十字軍在東地中海大陸的統治畫下句點。",
              sources: ["britannicaFourth", "metCrusades"]
            }
          ],
          task: {
            kind: "order", prompt: "把兩百年東征的四大關鍵轉折按時間先後排好",
            options: [
              ["acre", "1291 年｜阿卡陷落，十字軍失去黎凡特最後主要據點。"],
              ["saladin", "1187 年｜薩拉丁擊敗十字軍並收復耶路撒冷。"],
              ["jerusalem", "1099 年｜第一次十字軍攻占耶路撒冷並建立十字軍國家。"],
              ["constantinople", "1204 年｜第四次十字軍偏航攻陷並洗劫君士坦丁堡。"]
            ],
            answer: ["jerusalem", "saladin", "constantinople", "acre"],
            hint: "先找第一次攻占耶路撒冷的年份，再對照薩拉丁收復、第四次東征偏航，以及最後據點阿卡陷落的先後順序。"
          },
          seal: "從軍事角度來看，十字軍最終失去了耶路撒冷與黎凡特據點，甚至重創了原本求援的拜占庭帝國。但故事還沒結束——前往威尼斯港，查查這兩百年留下了哪些意想不到的長期影響。",
          nextLabel: "前往威尼斯商港追查影響"
        },
        {
          id: "crusades-impact", label: "評估跨區影響", fragment: "跨區影響", year: "12–13 世紀", place: "威尼斯・地中海商路",
          title: "軍事目標落空後，為什麼歐亞世界反而連結更緊密？",
          lead: "晨霧中的威尼斯拱廊商館停滿木船。點選左側香料與絲綢、中央羊皮紙海圖與黃銅星盤，以及右側手抄譯本與生鏽鐵手套，拼出十字軍東征的雙重影響。",
          investigation: {
            media: "crusadesVenice",
            alt: "十三世紀威尼斯石造拱廊商館，窗外霧氣中有三角帆木船，木櫃左側擺滿肉桂與胡椒麻袋、絲布、銀幣與天平，中央攤開羊皮紙海圖與黃銅星盤、玻璃瓶，右側有翻開的幾何與草本手抄本及生鏽鐵手套。",
            caption: "十三世紀威尼斯水岸商館情境重建",
            points: [
              {clue: "mediterranean-trade", label: "香料絲綢", x: 22, y: 78},
              {clue: "knowledge-exchange", label: "海圖星盤", x: 51, y: 42},
              {clue: "feudal-and-divide", label: "譯本鐵手", x: 78, y: 78}
            ]
          },
          clues: [
            {
              id: "mediterranean-trade", title: "左側商櫃｜義大利商港與地中海貿易繁榮",
              excerpt: ["zh-Hant", "威尼斯、熱那亞等義大利海港城市靠承運軍隊與補給換取黎凡特港口特權，將東方的胡椒、肉桂、絲綢、蔗糖與玻璃銷往歐洲，即便在戰爭期間也力求維持與伊斯蘭世界的貿易往來。", "商業交流 · 依大都會藝術博物館整理"],
              note: "長期跨海貿易累積了龐大商業資本與銀行信用制度，讓義大利北部的城市經濟蓬勃發展，間接為日後文藝復興的藝術贊助奠定財富基礎。",
              sources: ["metVeniceIslam", "britannicaCrusades"]
            },
            {
              id: "knowledge-exchange", title: "中央海圖與星盤｜航海技術與伊斯蘭世界知識傳入",
              excerpt: ["zh-Hant", "頻繁的地中海航行催生精細的波特蘭航海圖；透過黎凡特貿易及西班牙、西西里等接觸地帶，阿拉伯學者保存與發展的代數、天文星盤、醫學與古希臘哲學典籍譯本流入西歐。", "科技與知識交流 · 依大英百科全書與法國國家圖書館整理"],
              note: "下方為約 1275–1300 年繪於羊皮紙上的《比薩海圖》（Carta Pisana），是現存最古老的地中海航海圖。放大觀察密密麻麻的沿岸港名與羅盤方位線，就能體會當時海上商路的熱絡程度。",
              image: {
                media: "crusadesCartaPisana",
                alt: "約十三世紀末繪於羊皮紙上的《比薩海圖》，畫出地中海與黑海沿岸輪廓及交錯的羅盤方位線。",
                credit: "法國國家圖書館藏《比薩海圖》（約 1275–1300 年）· 公有領域",
                page: "https://commons.wikimedia.org/wiki/File:Carta_Pisana.png",
                zoomLabel: "放大《比薩海圖》"
              },
              sources: ["britannicaCrusades", "bnfCartaPisanaImg"]
            },
            {
              id: "feudal-and-divide", title: "右側譯本與鐵手套｜封建消長與宗教裂痕",
              excerpt: ["zh-Hant", "連年遠征消耗許多封建領主的財力與兵力，加上貨幣經濟興起，間接削弱封建莊園體制、促進國王權力集中與城市市民成長；但同時，戰火與 1204 年洗劫也加深基督教與伊斯蘭教、天主教與東正教間的長期隔閡。", "政治與文化雙重影響 · 史料整理"],
              note: "評估重大歷史事件的影響時，不能只看單一面向：同一段時期既帶來商貿、工藝與知識交流，也留下深刻的暴力創傷與教派分裂。",
              sources: ["britannicaCrusades", "britannicaFourth", "metCrusades"]
            }
          ],
          task: {
            kind: "choice", pick: 2,
            prompt: "哪兩項推論有史料支持，能同時呈現十字軍東征的多元影響？",
            options: [
              ["trade", "威尼斯等義大利商港因跨海運輸與東方貿易致富，帶動城市經濟與知識交流。"],
              ["peace", "十字軍東征結束後，基督教與伊斯蘭世界立刻消除一切隔閡並實現永久和平。"],
              ["trauma", "遠征消耗封建領主實力並間接促進王權與城市發展，但也加深宗教與東西教會裂痕。"],
              ["closed", "長達兩百年的衝突讓地中海完全封鎖，歐洲從此無法取得東方商品與古希臘典籍。"]
            ],
            answer: ["trade", "trauma"],
            hint: "對照商港貿易、航海知識交流，以及封建消長與 1204 年洗劫後的教派裂痕，避開過度單一或與史料相反的說法。"
          },
          seal: "你同時看見了十字軍東征的雙重面貌：軍事目標未能長久維持並留下裂痕，卻意外打通地中海商貿與歐亞知識交流。把證據帶回調查紀錄，完成結案。",
          nextLabel: "整理證據，提交調查結論"
        }
      ],
      report: {
        reviewClues: true,
        prompt: "請結合「源起、行動、影響」至少兩份線索寫下結案結論：說明這場原以宗教與救援為名的東征，為什麼在過程中出現轉折，又如何同時帶來交流與代價？",
        example: "1095 年克萊蒙會議結合了拜占庭求援、教宗號召與騎士及商港的政治經濟動機。行動過程中，雖然 1099 年攻占耶路撒冷，但 1187 年由薩拉丁收復，1204 年第四次十字軍更在商業與政治糾葛下洗劫君士坦丁堡，最終於 1291 年失去阿卡。軍事目標雖未長久達成且加深了宗教與東西教會裂痕，卻也透過威尼斯等商港與《比薩海圖》所見的熱絡航運，帶動東方商品與古希臘、阿拉伯知識傳入西歐，間接成為日後文藝復興的背景。",
        sources: ["fordhamClermont", "britannicaSaladin", "britannicaFourth", "metVeniceIslam", "bnfCartaPisanaImg"]
      }
    },
    {
      event: "uruk",
      kicker: "九年級上學期・第 1 課｜1-1 西亞古文明",
      sourceIntro: "九年級世界史（第 1 課）｜西亞古文明：兩河流域（蘇美、巴比倫）與西亞其他地區（希伯來、腓尼基、波斯）。",
      title: "西亞古文明",
      checked: "2026-12-02",
      poster: ["westAsiaOpening", "westAsiaTranscript", "夕陽下的兩河流域泥磚城邦、階梯神廟與幼發拉底河帆船，35mm 情境重建劇照。", "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"],
      subtitle: "缺乏天然屏障的兩河，為何孕育多元文明？",
      era: "西元前 3500–前 500 年",
      scene: "約西元前 3500 年起｜兩河流域・肥沃月彎・伊朗高原",
      opening: "夕陽照亮底格里斯河與幼發拉底河之間的泥磚城邦。這裡土地肥沃卻地形平坦、缺乏天然屏障，政權交替頻繁，反而讓不同民族在此累積出文字、法典、一神信仰與跨洲帝國。手錶鎖定三個座標，帶你追查西亞古文明留給世界的關鍵遺產。",
      bridge: "第 1 課首先認識西亞與非洲兩大古文明。從蘇美人壓印在泥板上的楔形文字出發，你將依序看見巴比倫的成文法典，以及希伯來人、腓尼基人與波斯帝國如何把文化傳向地中海與歐亞非三洲。",
      method: "從地理環境對照文字、法律與跨區交流",
      insight: "兩河流域因缺乏天然屏障而政權更迭頻繁，促成多元文化融合：蘇美人奠定楔形文字、陰曆與六十進位法，巴比倫制定《漢摩拉比法典》，希伯來人發展猶太教一神信仰，腓尼基人推廣拼音字母，波斯帝國則以寬容統治串聯歐亞非三洲。",
      cue: "先走進約西元前 3500 年的蘇美書記帳房，看看泥板上記了什麼。",
      steps: [
        {
          id: "uruk-sumer", label: "追查蘇美帳房", fragment: "楔形文字", year: "約西元前 3500–2900 年", place: "兩河流域・烏魯克",
          title: "蘇美人的泥板裡，藏著哪些早期文明發明？",
          lead: "你走進兩河流域南部的泥磚書記帳房。依序點選左側書記官手中的蘆葦筆泥板、中央的大麥穀物帳冊，以及右上方牆面的月相計數圓板，拼出蘇美人的三大遺產。",
          investigation: {
            media: "westAsiaSumer",
            alt: "兩河流域蘇美泥磚書記帳房情境重建：左側書記官用削尖蘆葦在溼泥板上刻壓楔形文字，中央木櫃擺放裝滿大麥的麻袋、泥板帳冊與圓筒印章，右上方牆面有月相與計數圓泥板。",
            caption: "兩河流域蘇美書記帳房情境重建",
            points: [
              {clue: "cuneiform-stylus", label: "蘆葦筆泥板", x: 20, y: 74},
              {clue: "barley-account", label: "大麥穀物帳", x: 56, y: 48},
              {clue: "lunar-sixty", label: "陰曆與進位", x: 76, y: 26}
            ]
          },
          clues: [
            {
              id: "cuneiform-stylus", title: "左側書桌｜削尖蘆葦與楔形文字",
              excerpt: ["zh-Hant", "西元前 3500 年左右，蘇美人最早在兩河流域建立城邦，並用削尖的蘆葦在溼泥板上刻壓寫字，筆畫形狀如楔子，因此稱為「楔形文字」。", "蘇美文字起源 · 依九上歷史課本與大都會博物館整理"],
              note: "兩河流域盛產河泥與蘆葦，書記官便就地取材在溼泥板上壓字、曬乾或燒製保存。這套文字後來成為整個古西亞通用的書寫工具。",
              sources: ["metBarleyTablet"]
            },
            {
              id: "barley-account", title: "中央木櫃｜烏魯克大麥與小麥配給帳冊",
              excerpt: ["zh-Hant", "這塊約製於西元前 3100–2900 年的烏魯克泥板，記錄了大麥與二粒小麥的分配數量，並蓋有圓筒印章作為行政憑證。", "館藏實物 · 大都會藝術博物館藏品 327384"],
              note: "點選下方博物館真品放大觀察：早期文字最初並不是為了寫長篇故事，而是為了應付城邦不斷擴大的穀物分配、稅收與物資管理。",
              image: {
                media: "westAsiaCuneiform",
                alt: "大都會藝術博物館藏約西元前 3100–2900 年蘇美原楔形文字泥板，記錄大麥與二粒小麥分配並留有圓筒印章壓痕。",
                credit: "美國大都會藝術博物館藏（約西元前 3100–2900 年，CC0 公有領域）",
                page: "https://www.metmuseum.org/art/collection/search/327384",
                zoomLabel: "放大蘇美楔形文泥板"
              },
              sources: ["metBarleyTablet", "metMaltTablet"]
            },
            {
              id: "lunar-sixty", title: "右側牆面｜陰曆與六十進位法",
              excerpt: ["zh-Hant", "蘇美人依據月亮盈虧運行制定陰曆，將一年分為 12 個月；並使用「六十進位法」計算數量與時間，成為西亞文明的共同遺產。", "曆法與數學 · 課本與史料整理"],
              note: "我們今天把 1 小時分成 60 分鐘、1 分鐘分成 60 秒、圓周分成 360 度，都還留著兩河流域六十進位法的影子。",
              sources: ["metMaltTablet"]
            }
          ],
          task: {
            kind: "pair", prompt: "對照三份線索，把蘇美人的三項重要發明與其特色配對起來",
            rows: [
              ["cuneiform", "楔形文字"],
              ["lunar", "陰曆"],
              ["sexagesimal", "六十進位法"]
            ],
            options: [
              ["calendar", "依據月亮運行規律制定，將一年分成 12 個月。"],
              ["math", "用於數量與時間計算，至今仍影響鐘錶分秒與圓周角度。"],
              ["writing", "以蘆葦刻壓於溼泥板記錄穀物配給與行政，通行於古西亞。"]
            ],
            answer: ["writing", "calendar", "math"],
            hint: "分清哪一項是用蘆葦寫在泥板上、哪一項觀察月亮制定月份，哪一項與數字及時間分秒有關。"
          },
          seal: "蘇美人奠定了兩河流域最早的城邦、楔形文字、陰曆與六十進位法。接著往後跳到西元前 18 世紀的巴比倫，看看頻繁的商業往來如何催生著名法典。",
          nextLabel: "前往巴比倫城門判讀石碑"
        },
        {
          id: "uruk-hammurabi", label: "判讀巴比倫石碑", fragment: "漢摩拉比法典", year: "約西元前 18 世紀", place: "兩河流域・巴比倫",
          title: "巴比倫城門前的黑色玄武岩石碑，為何寫滿法條？",
          lead: "你來到熱鬧的古巴比倫城門廣場。點選左側秤重白銀的商旅、中央高大的黑色玄武岩石碑，以及右側討論條文的市民，找出《漢摩拉比法典》的特色。",
          investigation: {
            media: "westAsiaHammurabi",
            alt: "古巴比倫泥磚城門廣場情境重建：左側兩名商人在棚下以天平秤量白銀與椰棗穀物，中央矗立高大的黑色玄武岩《漢摩拉比法典》石碑，右側數名巴比倫平民正對照石碑議論。",
            caption: "古巴比倫城門廣場與法典石碑情境重建",
            points: [
              {clue: "babylon-trade", label: "市集銀秤", x: 22, y: 74},
              {clue: "hammurabi-stele", label: "玄武岩法典", x: 58, y: 38},
              {clue: "retaliation-rule", label: "法典條文", x: 82, y: 74}
            ]
          },
          clues: [
            {
              id: "babylon-trade", title: "左側商攤｜頻繁交易與契約觀念",
              excerpt: ["zh-Hant", "兩河流域地形平坦、往來民族眾多，商業交易與借貸十分頻繁，因此巴比倫社會特別注重書面契約與明確的法律規範。", "社會背景 · 依課本與羅浮宮館藏說明整理"],
              note: "商隊跨城買賣穀物、白銀與土地，如果沒有大家共同承認的成文規則，一旦發生糾紛就難以裁決。",
              sources: ["louvreHammurabi"]
            },
            {
              id: "hammurabi-stele", title: "中央石碑｜太陽神授杖與楔形文法典",
              excerpt: ["zh-Hant", "巴比倫國王漢摩拉比（1810–1750 B.C.）將法典刻在黑色玄武岩石碑上。石碑上方雕刻著太陽神沙瑪什授予漢摩拉比象徵王權與正義的權杖，下方則以楔形文書寫數百條法規。", "《漢摩拉比法典》原碑 · 法國羅浮宮藏（Sb 8）"],
              note: "點選下方羅浮宮真品放大細看石碑頂部浮雕：透過描繪神明授杖給國王，漢摩拉比向百姓宣告這部法律具有神聖且不可動搖的權威。",
              image: {
                media: "westAsiaHammurabiStele",
                alt: "法國羅浮宮藏《漢摩拉比法典》黑色玄武岩石碑，上方雕刻太陽神坐像授予站立的漢摩拉比權杖，下方刻滿密集楔形文字法條。",
                credit: "法國羅浮宮藏《漢摩拉比法典》（約西元前 18 世紀）· Wikimedia Commons CC BY 3.0",
                page: "https://commons.wikimedia.org/wiki/File:P1050763_Louvre_code_Hammurabi_face_rwk.JPG",
                zoomLabel: "放大《漢摩拉比法典》石碑"
              },
              sources: ["louvreHammurabi"]
            },
            {
              id: "retaliation-rule", title: "右側市民｜「以牙還牙，以眼還眼」與身分差異",
              excerpt: ["zh-Hant", "《漢摩拉比法典》以「以牙還牙，以眼還眼」的同態報復原則聞名，用來約束私下過度報復；但實際量刑仍會依當事人是自由民、平民或奴隸而有所不同。", "法條精神 · 史料整理"],
              note: "讀古代法典時要同時看見兩面：它把契約與懲罰明文化以維持秩序，但也忠實反映當時的社會階級差距，與現代「法律之前人人平等」不同。",
              sources: ["louvreHammurabi"]
            }
          ],
          task: {
            kind: "choice", pick: 2,
            prompt: "哪兩項判斷有石碑與史料支持，能準確說明《漢摩拉比法典》的特色？",
            options: [
              ["authority", "石碑上方雕刻太陽神授予漢摩拉比權杖，藉此展現王權與法律的神聖權威。"],
              ["equal", "法典對貴族、平民與奴隸一律施予完全相同的刑罰，已實現現代人權平等。"],
              ["retaliation", "因應兩河流域頻繁商業往來而重視契約，條文強調「以牙還牙，以眼還眼」的報復原則。"],
              ["alphabet", "法典以腓尼基拼音字母書寫於紙莎草卷軸上，只供王宮私下收藏。"]
            ],
            answer: ["authority", "retaliation"],
            hint: "回看石碑頂部的浮雕、使用的文字媒材，以及兩河流域商業交易與報復原則的關係。"
          },
          seal: "《漢摩拉比法典》把兩河流域的契約觀念與法律權威刻在玄武岩上流傳至今。接下來離開兩河，前往伊朗高原驛站，對照希伯來人、腓尼基人與波斯帝國如何影響歐亞非。",
          nextLabel: "前往波斯驛站追蹤多元西亞"
        },
        {
          id: "uruk-empires", label: "追蹤西亞多元文明", fragment: "跨洲帝國", year: "約西元前 12–6 世紀", place: "巴勒斯坦・地中海東岸・伊朗高原",
          title: "走出兩河流域，其他古西亞民族留下哪些深遠影響？",
          lead: "你走進波斯帝國大道旁的石造驛站。桌上擺著來自巴勒斯坦、地中海東岸與伊朗高原的三組器物，依序點選卷軸、木船陶片與火壇印章，完成跨區比對。",
          investigation: {
            media: "westAsiaEmpires",
            alt: "波斯石造拱門檔案長桌情境重建：左側是麻繩綑綁的羊皮卷軸與陶油燈，中央是木雕腓尼基商船模型、紫紅毛布與刻有簡化字母的陶片，右側是燃著火苗的銅火壇與波斯石印泥封。",
            caption: "波斯帝國驛站檔案桌情境重建",
            points: [
              {clue: "hebrew-monotheism", label: "希伯來卷軸", x: 20, y: 74},
              {clue: "phoenician-alphabet", label: "腓尼基商船", x: 52, y: 44},
              {clue: "persian-empire", label: "波斯火壇印", x: 82, y: 74}
            ]
          },
          clues: [
            {
              id: "hebrew-monotheism", title: "左側卷軸｜希伯來人與猶太教一神信仰",
              excerpt: ["zh-Hant", "居住在地中海東岸巴勒斯坦地區的希伯來人（又稱猶太人）創立猶太教，信仰唯一真神上帝耶和華，相信自己是上帝選民，巴勒斯坦則是上帝賜予的土地。", "一神信仰 · 依課本第 93 頁整理"],
              note: "在當時盛行多神信仰的西亞與北非世界裡，猶太教的「一神信仰」非常獨特，後來更深刻影響了基督教與伊斯蘭教的誕生。",
              sources: ["metAchaemenid"]
            },
            {
              id: "phoenician-alphabet", title: "中央木船與陶片｜腓尼基人與拼音字母",
              excerpt: ["zh-Hant", "居住在地中海東岸的腓尼基人擅長航海經商，往返於歐、亞、非三洲沿岸。為了方便跨海記帳，他們簡化部分古埃及符號成為表音字母，傳到歐洲後發展為希臘文與拉丁文。", "跨海傳播 · 依課本第 95 頁整理"],
              note: "英文、法文等現代拉丁字母的源頭，正是透過腓尼基商船沿著地中海一路傳播開來的文化交流成果。",
              sources: ["metAchaemenid"]
            },
            {
              id: "persian-empire", title: "右側火壇與泥印｜波斯帝國的寬容統治與祆教",
              excerpt: ["zh-Hant", "西元前 6 世紀興起於伊朗高原的波斯人，先後征服西亞與埃及（前 525 年），建立史上第一個橫跨歐、亞、非三洲的大帝國。波斯採取中央集權（任命總督），但尊重各地文化與宗教信仰；波斯人本身信奉崇拜聖火、強調善惡對立的「祆教」。", "跨洲帝國 · 依課本與大英博物館整理"],
              note: "下方為大英博物館藏《居魯士圓柱》（約前 539 年），記錄波斯王居魯士征服巴比倫後，容許流亡民族返鄉並修復神廟，是波斯帝國寬容統治與促進文化交流的重要見證。",
              image: {
                media: "westAsiaPersia",
                alt: "大英博物館藏約西元前 539 年《居魯士圓柱》，為刻滿巴比倫楔形文字的桶狀黏土圓柱。",
                credit: "英國大英博物館藏《居魯士圓柱》（約西元前 539 年）· Wikimedia Commons CC BY-SA 4.0",
                page: "https://commons.wikimedia.org/wiki/File:Cyrus_Cylinder.jpg",
                zoomLabel: "放大《居魯士圓柱》"
              },
              sources: ["bmCyrusCylinder", "metAchaemenid"]
            }
          ],
          task: {
            kind: "pair", prompt: "對照三組器物線索，配出三個古西亞民族對世界史的核心貢獻",
            rows: [
              ["hebrew", "希伯來人（猶太人）"],
              ["phoenician", "腓尼基人"],
              ["persian", "波斯人"]
            ],
            options: [
              ["empire", "建立首個橫跨歐亞非三洲的大帝國，信奉祆教並寬容各地文化。"],
              ["mono", "在巴勒斯坦創立猶太教一神信仰，深刻影響後來的基督教與伊斯蘭教。"],
              ["letters", "擅長地中海航海經商，將簡化後的表音字母傳入歐洲成為西方文字基礎。"]
            ],
            answer: ["mono", "letters", "empire"],
            hint: "分別對應巴勒斯坦的一神信仰、地中海商船傳播的拼音字母，以及伊朗高原興起的跨洲帝國與祆教。"
          },
          seal: "你已集齊西亞古文明的三枚時光碎片：從蘇美泥板、巴比倫法典到跨洲波斯帝國，看見多元族群如何在肥沃月彎交織出深遠遺產。整理證據提交結論吧！",
          nextLabel: "整理證據，提交調查結論"
        }
      ],
      report: {
        reviewClues: true,
        prompt: "請結合至少兩站線索寫下結案結論：兩河流域缺乏天然屏障的自然環境如何塑造西亞古文明？蘇美人、巴比倫人與西亞其他民族又分別留下哪些影響後世的遺產？",
        example: "兩河流域土地肥沃但地形平坦、缺乏天然屏障，使外來民族頻繁進出、政權更迭，卻也促成多元文化融合。最早建城的蘇美人發明楔形文字記錄大麥帳冊，並制定陰曆與六十進位法；商業交易頻繁的巴比倫由漢摩拉比在玄武岩石碑刻下法典，藉太陽神授杖確立權威並以契約與報復原則維護秩序；此外，希伯來人創立的猶太教一神信仰影響基督教與伊斯蘭教，腓尼基人經地中海商路推廣拼音字母，波斯帝國則建立首個橫跨歐亞非三洲的大帝國並以寬容統治促進文化交流。",
        sources: ["metBarleyTablet", "louvreHammurabi", "bmCyrusCylinder", "metAchaemenid"]
      }
    },
    {
      event: "giza",
      kicker: "九年級上學期・第 1 課｜1-2 埃及古文明",
      sourceIntro: "九年級世界史（第 1 課）｜埃及古文明：尼羅河與法老王權、多神與永生審判信仰、象形文字與應用科學。",
      title: "埃及古文明",
      checked: "2026-12-02",
      poster: ["egyptOpening", "egyptTranscript", "晨霧中的尼羅河帆船、肥沃黑土河岸與遠方金字塔，35mm 情境重建劇照。", "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"],
      subtitle: "尼羅河的贈禮，如何撐起法老與永生世界？",
      era: "西元前 3100–前 525 年",
      scene: "約西元前 3100 年起｜北非・尼羅河流域與吉薩",
      opening: "北非乾燥的沙漠地帶，被一條每年定期氾濫的尼羅河劈開生機。洪水退去後留下的黑色沃土，不僅孕育出中央集權的法老王國與宏偉金字塔，也催生出獨特的來世審判信仰、木乃伊防腐技術，以及太陽曆與幾何測量。啟動三個座標，追查古埃及文明的運作密碼。",
      bridge: "對照兩河流域的開放多變，古埃及受沙漠屏障與規律氾濫的尼羅河滋養，長期維持穩定的統一王權，直到西元前 6 世紀亡於波斯帝國。透過三站調查，你將把自然環境、信仰與科學成就串成一條完整的線索。",
      method: "從自然環境連結神權統治、來世信仰與應用科學",
      insight: "尼羅河定期氾濫讓古埃及發展出穩定農業與中央集權王權；對太陽神與死後復活的信仰，催生法老神權、金字塔與木乃伊（並累積醫學知識）；而預測氾濫、重劃土地與建造陵墓的實務需求，則推動太陽曆、幾何與測量學，象形文字更經腓尼基人簡化影響歐洲。",
      cue: "先登上尼羅河畔的高台，觀察黑土農田、王室儀仗與遠方的金字塔工地。",
      steps: [
        {
          id: "giza-nile", label: "觀察尼羅河與王權", fragment: "尼羅河王權", year: "約西元前 3100–2560 年", place: "北非・尼羅河與吉薩",
          title: "為什麼史學家稱「埃及是尼羅河的贈禮」？",
          lead: "你站在尼羅河谷的高處遠望。依序點選左側的黑土灌溉農田、堤道上的太陽盤王室儀仗，以及右上方施工中的石灰岩金字塔，找出環境與王權的關聯。",
          investigation: {
            media: "egyptNile",
            alt: "古埃及尼羅河谷高台情境重建：左側為定期氾濫後的黑色沃土農田、灌溉渠與農民，中央石堤上有舉著銅太陽盤旗幟的法老使團，右上方為遠方正在興建的巨型石灰岩金字塔工地與運輸斜坡。",
            caption: "古埃及尼羅河流域、王室儀仗與金字塔工地情境重建",
            points: [
              {clue: "nile-flood", label: "黑土灌溉渠", x: 20, y: 74},
              {clue: "pharaoh-solar", label: "太陽盤儀仗", x: 60, y: 72},
              {clue: "pyramid-building", label: "金字塔工地", x: 78, y: 28}
            ]
          },
          clues: [
            {
              id: "nile-flood", title: "左側河岸｜尼羅河定期氾濫與沃土",
              excerpt: ["zh-Hant", "埃及位於北非沙漠地帶，但尼羅河每年定期氾濫帶來肥沃淤泥，使沿岸得以發展高度農業文明，因此被希臘史學家稱為「埃及是尼羅河的贈禮」。", "自然基礎 · 依課本第 94 頁整理"],
              note: "與兩河流域不定期、較難預測的洪水相比，尼羅河的規律氾濫讓古埃及農民能穩定收成，也讓王國容易建立長期的稅收與倉儲制度。",
              sources: ["unescoGiza"]
            },
            {
              id: "pharaoh-solar", title: "中央堤道｜法老神權與中央集權王國",
              excerpt: ["zh-Hant", "約西元前 3100 年，古埃及出現中央集權的統一政權。埃及屬多神信仰，太陽神被尊為宇宙主宰，國王「法老」（原意為王宮或王宮的主人）則以太陽神之子的身分統治人間。", "政治與神權 · 依課本第 94 頁整理"],
              note: "把宗教權威與政治統治合而為一，使法老掌握全國土地、灌溉水利與人力調度的最高權力；這套古文明直到西元前 6 世紀（前 525 年）亡於波斯帝國後才逐漸沒落。",
              sources: ["unescoGiza"]
            },
            {
              id: "pyramid-building", title: "右上方工地｜吉薩金字塔群的組織力",
              excerpt: ["zh-Hant", "金字塔是古王國時期法老的陵墓，其中古夫金字塔原高約 147 公尺，是現存規模最大的金字塔。建造龐大陵墓需要國家長期組織人力、採石運輸、糧食補給與精準測量。", "建築物證 · 聯合國教科文組織世界遺產資料"],
              note: "點選下方世界遺產實景照放大觀察：金字塔不只是法老來世信仰的象徵，更是中央集權國家強大資源調度能力的具體物證。",
              image: {
                media: "egyptGizaPhoto",
                alt: "位於埃及吉薩高地的古夫、卡夫拉與孟卡拉等金字塔群實景照片。",
                credit: "吉薩金字塔群（UNESCO 世界遺產）· Wikimedia Commons CC BY-SA 2.0",
                page: "https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg",
                zoomLabel: "放大吉薩金字塔群實景"
              },
              sources: ["unescoGiza"]
            }
          ],
          task: {
            kind: "pair", prompt: "對照三份線索，配出古埃及自然環境、王權與工程之間的關聯",
            rows: [
              ["nile", "尼羅河定期氾濫"],
              ["pharaoh", "太陽神信仰與法老"],
              ["pyramid", "興建吉薩金字塔"]
            ],
            options: [
              ["org", "兼具法老陵墓信仰，並展現中央集權國家調度人力物力的組織力。"],
              ["silt", "在沙漠中帶來肥沃淤泥，支撐穩定農業與人口聚集。"],
              ["rule", "法老以太陽神之子身分建立政教合一的中央集權統治。"]
            ],
            answer: ["silt", "rule", "org"],
            hint: "分別找出哪一項提供農業沃土、哪一項確立政教合一統治，哪一項展現陵墓信仰與工程動員力。"
          },
          seal: "尼羅河的規律氾濫撐起了法老的中央集權與宏偉金字塔。接下來走進幽暗的神廟石室，查清古埃及人為什麼如此執著於保存遺體與心臟。",
          nextLabel: "走進神廟石室查證永生信仰"
        },
        {
          id: "giza-afterlife", label: "查證審判與木乃伊", fragment: "永生審判", year: "約西元前 1275 年", place: "古埃及・神廟石室",
          title: "古埃及人為什麼不惜花七十天製作木乃伊？",
          lead: "油燈照亮石室中的防腐工作台。依序點選左側的《死者之書》紙莎草、中央的碳酸鈉鹽碗與內臟罐，以及右側的人形木棺與心臟護身符，解開古埃及的來世信仰。",
          investigation: {
            media: "egyptAfterlife",
            alt: "古埃及神廟防腐石室情境重建：左側石架攤開繪有天秤審判的《死者之書》紙莎草，中央木桌放著白鹽碗、亞麻布卷、松脂、青銅器具與四只內臟罐，右側立著彩繪人形木棺與心臟護身符。",
            caption: "古埃及神廟防腐室與來世信仰情境重建",
            points: [
              {clue: "book-of-dead", label: "死者之書", x: 20, y: 72},
              {clue: "mummy-craft", label: "防腐與鹽碗", x: 52, y: 44},
              {clue: "heart-scarab", label: "木棺與護符", x: 84, y: 74}
            ]
          },
          clues: [
            {
              id: "book-of-dead", title: "左側紙莎草｜奧塞利斯與心臟天秤審判",
              excerpt: ["zh-Hant", "古埃及人深信死後靈魂會在陰間接受奧塞利斯審判：死者的心臟會放上天秤與象徵真理的羽毛秤重。若天秤失衡代表罪惡深重，心臟將被怪獸吞噬而無法復活；若保持平衡則獲判無罪、得以永生。", "《胡內費爾死者之書》（約前 1275 年）· 大英博物館藏"],
              note: "下方正是課本第 94 頁介紹的大英博物館原件《胡內費爾死者之書》！放大畫面，你可以清楚找到天秤兩端的心臟與羽毛、一旁虎視眈眈的怪獸，以及右側端坐的冥王奧塞利斯。",
              image: {
                media: "egyptBookOfDead",
                alt: "大英博物館藏約西元前 1275 年《胡內費爾死者之書》彩繪紙莎草，描繪阿努比斯引領死者、天秤秤量心臟與羽毛、怪獸阿米特及右側坐鎮的奧塞利斯。",
                credit: "英國大英博物館藏《胡內費爾死者之書》（約西元前 1275 年，EA9901）· 公有領域",
                page: "https://www.britishmuseum.org/collection/object/Y_EA9901-3",
                zoomLabel: "放大《死者之書》審判原圖"
              },
              sources: ["bmBookOfDead"]
            },
            {
              id: "mummy-craft", title: "中央木桌｜防腐技術與醫學知識的累積",
              excerpt: ["zh-Hant", "為了讓靈魂復活時能回到完整肉體，古埃及人發展出精細的木乃伊製作工序：先取出腦髓，再切開側腹取出肝、腸、胃、肺等內臟妥善保存，接著將遺體放入碳酸鈉溶液浸泡七十天脫水，填入香料並以亞麻布層層包裹。", "木乃伊工藝 · 依課本第 95、97 頁整理"],
              note: "長年解剖內臟、處理防腐藥料與脫水工序，讓古埃及人在不知不覺中累積了對人體構造與外科敷藥的豐富「醫學知識」。",
              sources: ["bmBookOfDead"]
            },
            {
              id: "heart-scarab", title: "右側木棺與護符｜為何唯獨保留心臟？",
              excerpt: ["zh-Hant", "古埃及人從不取出死者的心臟，因為他們相信心臟是感情、生命與意識的中樞，也是接受天秤審判的關鍵；因此製作木乃伊時會特別保護心臟、放置護身符，再將遺體安放進人形木棺與陪葬品之中。", "心臟信仰 · 依課本第 97 頁整理"],
              note: "不論貴族或平民都渴望來世復活，但貴族與法老使用高成本藥料、精緻人形木棺與豐富陪葬品，一般百姓則較簡陋，也反映出當時的社會階層差距。",
              sources: ["bmBookOfDead"]
            }
          ],
          task: {
            kind: "order", prompt: "把古埃及人為追求來世復活而進行的關鍵步驟，依邏輯與先後排好",
            options: [
              ["judge", "靈魂前往奧塞利斯殿堂，將心臟放上天秤與羽毛秤重，平衡無罪便能復活。"],
              ["organs", "小心保留心臟並取出腦髓與肝、腸、胃、肺等內臟，以便遺體防腐。"],
              ["coffin", "放置保護心臟的護身符，將包裹完成的木乃伊安放入人形木棺與陪葬品中。"],
              ["natron", "將遺體浸泡碳酸鈉溶液約七十天脫水，再填入香料並以亞麻布層層包裹。"]
            ],
            answer: ["organs", "natron", "coffin", "judge"],
            hint: "先從處理內臟開始，接著浸泡脫水包裹、放入木棺，最後才是死後靈魂在陰間接受天秤審判。"
          },
          seal: "對來世審判的敬畏，不只造就了千年不朽的木乃伊，也意外推動了古埃及的醫學知識。最後前往神廟書記院，看看文字、曆法與幾何如何回應生活需求。",
          nextLabel: "前往神廟書記院檢驗科學成就"
        },
        {
          id: "giza-science", label: "檢驗文字與應用科學", fragment: "象形與科學", year: "古王國至新王國時期", place: "古埃及・神廟書記院",
          title: "象形文字、太陽曆與幾何測量，如何從生活走向世界？",
          lead: "晨光照亮神廟長桌。點選左側的象形文字紙莎草與陶片、中央的日晷與太陽曆石板，以及右側的結繩量尺與金字塔幾何圖，拼出古埃及的文化科學成就。",
          investigation: {
            media: "egyptScience",
            alt: "古埃及神廟書記院長桌情境重建：左側為紅黑墨盤、蘆葦筆、象形文字紙莎草與簡化符號陶片，中央為石灰岩日晷、太陽曆刻板與觀星儀，右側為打結量繩、木製肘尺、A字水準儀與幾何草圖。",
            caption: "古埃及神廟書記與科學儀器長桌情境重建",
            points: [
              {clue: "hieroglyphs-alphabet", label: "象形與字母", x: 20, y: 74},
              {clue: "solar-calendar", label: "日晷太陽曆", x: 52, y: 42},
              {clue: "geometry-survey", label: "量繩與幾何", x: 82, y: 74}
            ]
          },
          clues: [
            {
              id: "hieroglyphs-alphabet", title: "左側紙莎草｜從象形文字到西方拼音字母",
              excerpt: ["zh-Hant", "古埃及人發明的「象形文字」起初由圖像符號構成；後來部分常用符號被當作表音字母，經地中海東岸的腓尼基人簡化並傳往歐洲，演變為希臘文與拉丁文（如公牛頭→A、家→B、眼鏡蛇→N）。", "文字傳播 · 依課本第 95 頁與大英博物館整理"],
              note: "下方為大英博物館藏《羅塞塔石碑》，刻有古埃及象形文字、世俗體與古希臘文三種對照文本，讓近代學者得以破譯失傳千年的象形文字。",
              image: {
                media: "egyptHieroglyphs",
                alt: "英國大英博物館藏《羅塞塔石碑》，黑色花崗閃長岩石碑上分三層刻有古埃及象形文字、世俗體與古希臘文。",
                credit: "英國大英博物館藏《羅塞塔石碑》（EA24）· Wikimedia Commons CC BY-SA 4.0",
                page: "https://commons.wikimedia.org/wiki/File:Rosetta_Stone.JPG",
                zoomLabel: "放大《羅塞塔石碑》"
              },
              sources: ["bmRosettaStone"]
            },
            {
              id: "solar-calendar", title: "中央石板｜掌握尼羅河氾濫的太陽曆",
              excerpt: ["zh-Hant", "為了精準預測尼羅河每年氾濫、播種與收割的時節，古埃及人長期觀測太陽與天狼星的週期，制定出一年 365 天的「太陽曆」，成為後世西方陽曆的重要源頭。", "天文曆法 · 依課本與大都會博物館整理"],
              note: "對照兩河流域的蘇美陰曆（看月亮），古埃及制定太陽曆（看太陽與氾濫週期）——兩種曆法正好展現不同環境孕育出的知識重點。",
              sources: ["metEgyptScience"]
            },
            {
              id: "geometry-survey", title: "右側量繩與幾何圖｜重劃農地與建造金字塔",
              excerpt: ["zh-Hant", "每年尼羅河氾濫退去後，農田界線常被淤泥覆蓋而必須重新丈量；加上興建金字塔需要精算坡度與體積，促使古埃及人在「幾何學」與「測量學」上達到很高成就。", "應用科學 · 依課本第 95 頁與大都會博物館整理"],
              note: "古埃及的醫學、太陽曆與幾何測量都不是憑空想像，而是為了回應製作木乃伊、預測氾濫、重測農地與建築工程的真實生活需求。",
              sources: ["metEgyptScience"]
            }
          ],
          task: {
            kind: "choice", pick: 2,
            prompt: "哪兩項推論最能看出古埃及科學與文化成就如何源於生活需求並影響後世？",
            options: [
              ["science-need", "為了掌握尼羅河定期氾濫、重測農地與建造金字塔，古埃及發展出太陽曆、幾何學與測量學。"],
              ["lunar-sixty", "古埃及人依據月亮盈虧制定陰曆並推行六十進位法，用來記錄兩河大麥配給。"],
              ["alphabet-link", "古埃及象形文字的部分表音符號經腓尼基人簡化傳入歐洲，成為希臘文與拉丁文的拼音基礎。"],
              ["conquer-persia", "埃及古文明於西元前 6 世紀征服波斯帝國，並將波斯納入尼羅河流域統治。"]
            ],
            answer: ["science-need", "alphabet-link"],
            hint: "小心不要把蘇美人的陰曆／六十進位法與古埃及的太陽曆／幾何學搞混，也要確認西元前 6 世紀是誰征服了誰。"
          },
          seal: "你已集齊埃及古文明的三枚時光碎片：從尼羅河王權、永生審判到象形文字與應用科學，完整看懂自然、信仰與知識如何緊密相扣。把證據帶回調查紀錄結案吧！",
          nextLabel: "整理證據，提交調查結論"
        }
      ],
      report: {
        reviewClues: true,
        prompt: "請結合至少兩站線索寫下結案結論：說明尼羅河的自然環境如何影響古埃及的王權、信仰與科學成就，並指出一項影響後世或歐洲的文化遺產。",
        example: "尼羅河每年定期氾濫帶來肥沃淤泥，支撐古埃及農業與中央集權統治，法老以太陽神之子身分統治並動員全國興建吉薩金字塔。古埃及人深信死後靈魂須通過《死者之書》的天秤審判才能復活，因此保留心臟並以七十天工序製作木乃伊，累積了豐富醫學知識。同時，為了預測氾濫、重測農地與建築工程，他們發展出太陽曆、幾何與測量學；象形文字的部分符號更經腓尼基人簡化傳入歐洲，成為希臘文與拉丁文拼音字母的基礎。",
        sources: ["unescoGiza", "bmBookOfDead", "bmRosettaStone", "metEgyptScience"]
      }
    },
    {
      event: "athenian-reforms",
      kicker: "九年級上學期・第 2 課｜2-1 古希臘的政治與文化",
      sourceIntro: "九年級世界史（第 2 課）｜古希臘的政治與文化：獨立城邦（斯巴達、雅典）、波希戰爭、人文藝術哲學與亞歷山大希臘化文化。",
      title: "古希臘文明",
      checked: "2026-12-02",
      poster: ["greeceOpening", "greeceTranscript", "夕陽下的雅典衛城大理石神廟群與愛琴海港灣，35mm 情境重建劇照。", "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"],
      subtitle: "群山與海洋之間，城邦文明如何影響世界？",
      era: "西元前 8 世紀–前 1 世紀",
      scene: "約西元前 5 世紀｜愛琴海・雅典與亞歷山大帝國",
      opening: "群山阻隔與湛藍愛琴海，讓古希臘沒有形成單一大帝國，反而誕生出各具特色的獨立城邦。從尚武的斯巴達、公民抽籤議政的雅典、帕德嫩神廟與希臘三哲人，到亞歷山大東征後橫跨三洲的希臘化文化，手錶鎖定三個座標，帶你追查西方古典文明的源頭。",
      bridge: "西元前 2000 年左右，愛琴海受到西亞與埃及影響形成愛琴海文明；到了前 8 世紀希臘城邦興起，開啟政治、史學、藝術、哲學與跨洲交流的新篇章。",
      method: "對照城邦制度、人文藝術與跨洲希臘化融合",
      insight: "古希臘因地形崎嶇發展出斯巴達尚武與雅典民主等多元城邦（但雅典公民限成年男性，不含婦女與奴隸）；文化上留下奧林匹克、荷馬史詩、希羅多德求真史學、帕德嫩神廟均衡對稱美感與希臘三哲人；亞歷山大東征後更融合希臘、西亞與埃及文化，催生歐幾里得與阿基米德的科學成就。",
      cue: "先走進前 5 世紀的希臘城邦廣場，對照斯巴達、雅典民主與波希戰爭。",
      steps: [
        {
          id: "greece-polis", label: "追查城邦與公民", fragment: "城邦政治", year: "約西元前 8–5 世紀", place: "愛琴海・雅典與斯巴達",
          title: "多山的希臘城邦，為什麼走出了斯巴達與雅典兩條路？",
          lead: "你來到前 5 世紀的希臘廣場。依序點選左側的紅披風斯巴達戰士、中央正在投入陶片的雅典公民投票桌，以及右側的愛琴海海圖與戰船模型，釐清城邦政治與波希戰爭。",
          investigation: {
            media: "greecePolis",
            alt: "古希臘公民廣場情境重建：左側為身穿暗紅披風與圓盾長矛的斯巴達重裝步兵，中央為雅典成年男性公民將陶片投入投票木箱並對照抽籤機，右側木桌上放著愛琴海地圖與三列槳戰船模型。",
            caption: "古希臘城邦政治與公民投票情境重建",
            points: [
              {clue: "sparta-military", label: "斯巴達戰士", x: 18, y: 74},
              {clue: "athens-democracy", label: "陶片投票箱", x: 54, y: 46},
              {clue: "persian-wars", label: "波希海戰圖", x: 80, y: 74}
            ]
          },
          clues: [
            {
              id: "sparta-military", title: "左側石柱旁｜地形崎嶇與斯巴達尚武精神",
              excerpt: ["zh-Hant", "希臘地區多山且地形崎嶇，前 8 世紀形成許多獨立城邦，其中以斯巴達和雅典最重要。斯巴達重視道德與紀律，健壯男性從小接受嚴格軍事訓練，承擔保衛城邦的重任。", "城邦起源 · 依課本第 100 頁整理"],
              note: "與尼羅河畔容易建立中央集權王國不同，群山與島嶼自然分割出眾多「小國寡民」的城邦，每個城邦各自發展出截然不同的治理路線。",
              sources: ["metGreekPolis"]
            },
            {
              id: "athens-democracy", title: "中央投票桌｜雅典民主、陶片流放制與公民限制",
              excerpt: ["zh-Hant", "雅典成年男性公民有權直接參與政治、議決城邦大事，官員多以抽籤產生，並以「陶片流放制」投票放逐可能危害城邦的野心家，被後世視為民主制度源頭；但婦女與奴隸沒有參政權。", "雅典民主與陶片 · 依課本第 100 頁與《雅典政制》整理"],
              note: "下方為希臘雅典集市博物館藏的前 5 世紀真實陶片（刻有政治家地米斯托克利的名字）。觀察這塊陶片時也要提醒自己：古雅典公民資格有嚴格限制，與現代普遍平等的公民權不同。",
              image: {
                media: "greeceOstrakon",
                alt: "希臘雅典集市博物館藏前 5 世紀陶片流放制陶片，陶底刻有古希臘字母人名。",
                credit: "希臘雅典集市博物館藏陶片流放制陶片（前 5 世紀）· Wikimedia Commons CC BY-SA 2.5",
                page: "https://commons.wikimedia.org/wiki/File:AGMA_Ostrakon_Th%C3%A9mistocle_2.jpg",
                zoomLabel: "放大雅典流放陶片真品"
              },
              sources: ["avalonAthens", "metGreekPolis"]
            },
            {
              id: "persian-wars", title: "右側海圖與戰船｜波希戰爭與城邦內戰",
              excerpt: ["zh-Hant", "前 5 世紀波斯帝國入侵希臘引爆波希戰爭，雅典領導各城邦戰勝波斯後進入全盛時期；但隨後雅典與斯巴達爭奪領導權爆發內戰，導致希臘元氣大傷，北方的馬其頓王國趁機崛起並統一各城邦。", "興衰轉折 · 依課本第 100 頁整理"],
              note: "同一場外敵入侵曾讓希臘城邦團結迎敵，但戰勝後的霸權爭奪卻演成內耗，為下一階段北方馬其頓崛起埋下伏筆。",
              sources: ["metGreekPolis"]
            }
          ],
          task: {
            kind: "pair", prompt: "對照三份線索，配出古希臘城邦政治的關鍵特徵",
            rows: [
              ["sparta", "斯巴達"],
              ["athens", "雅典民主"],
              ["limits", "雅典公民的歷史限制"]
            ],
            options: [
              ["restrict", "限成年男性公民參與政務，婦女、奴隸與外邦人並無參政權。"],
              ["martial", "重視紀律與嚴格軍事訓練，以強大戰鬥力保衛城邦。"],
              ["direct", "公民直接議決城邦大事，官員多以抽籤產生，並有陶片流放制。"]
            ],
            answer: ["martial", "direct", "restrict"],
            hint: "分清斯巴達的尚武特色、雅典公民抽籤與陶片投票機制，以及誰被排除在公民參政之外。"
          },
          seal: "多山地形孕育出斯巴達與雅典兩種截然不同的城邦制度，波希戰爭則把雅典推向全盛。接下來登上雅典衛城，檢驗古希臘在宗教、史學、藝術與哲學上的經典成就。",
          nextLabel: "登上雅典衛城追查人文典範"
        },
        {
          id: "greece-culture", label: "探索衛城與人文典範", fragment: "人文典範", year: "約西元前 5–4 世紀", place: "古希臘・雅典衛城與奧林匹亞",
          title: "從奧林匹克到希臘三哲人，古希臘文化有哪些代表作？",
          lead: "陽光灑落雅典衛城大理石柱廊。依序點選左側的競技陶瓶與桂冠、中央對稱的神廟柱廊與比例規，以及右側對談的哲學家與書卷，拼出古希臘四大文化領域。",
          investigation: {
            media: "greeceCulture",
            alt: "古希臘雅典衛城柱廊情境重建：左側石柱上擺著紅繪運動員陶瓶、橄欖葉桂冠與銅鐵餅，中央為對稱多立克大理石柱廊與建築比例規，右側石凳上有三位蓄鬍希臘哲人拿著紙莎草卷軸對談。",
            caption: "古希臘衛城柱廊、奧林匹克器物與哲人學園情境重建",
            points: [
              {clue: "olympics-myth", label: "競技陶瓶", x: 18, y: 72},
              {clue: "parthenon-art", label: "神廟柱廊", x: 50, y: 42},
              {clue: "history-philosophy", label: "史學與三哲", x: 80, y: 72}
            ]
          },
          clues: [
            {
              id: "olympics-myth", title: "左側石座｜多神信仰、奧林匹克與荷馬史詩",
              excerpt: ["zh-Hant", "古希臘屬多神信仰，相信奧林帕斯山眾神具有七情六欲；每四年在奧林匹亞舉辦祭神慶典與賽跑、摔角、跳遠、拳擊等競賽，成為今日奧林匹克運動會起源。《荷馬史詩》則傳誦希臘神話與特洛伊戰爭「木馬屠城」等英雄事蹟。", "宗教與文學 · 依課本第 101、107 頁整理"],
              note: "不論是祭神競技還是「金蘋果」引發特洛伊戰爭的神話故事，都反映古希臘人以貼近人性的眼光想像眾神，並重視人的榮譽與體能表現。",
              sources: ["metGreekPolis"]
            },
            {
              id: "parthenon-art", title: "中央柱廊｜帕德嫩神廟的均衡與對稱美感",
              excerpt: ["zh-Hant", "古希臘藝術特別重視「均衡」與「對稱」的比例美感。佇立在雅典衛城上的帕德嫩神廟，是雅典人為榮耀守護神雅典娜而建的代表作。", "建築藝術 · 聯合國教科文組織與課本第 101 頁"],
              note: "點選下方雅典衛城實景照放大觀察：多立克柱式的排布、三角楣與整體長寬比例，處處展現古典希臘對和諧與秩序的追求。",
              image: {
                media: "greeceParthenon",
                alt: "希臘雅典衛城山頂的帕德嫩神廟大理石柱廊實景照片。",
                credit: "希臘雅典衛城帕德嫩神廟（UNESCO 世界遺產）· Wikimedia Commons CC BY 2.0",
                page: "https://commons.wikimedia.org/wiki/File:The_Parthenon_in_Athens.jpg",
                zoomLabel: "放大帕德嫩神廟實景"
              },
              sources: ["unescoAcropolis"]
            },
            {
              id: "history-philosophy", title: "右側哲人石凳｜「歷史學之父」希羅多德與希臘三哲人",
              excerpt: ["zh-Hant", "史學家希羅多德（484–425 B.C.）以波希戰爭為題材撰寫《歷史》，重視「求真」精神並著眼於人的事蹟，尊稱「歷史學之父」。哲學家則探索人生意義與倫理道德，以蘇格拉底、柏拉圖與亞里斯多德最著名，合稱「希臘三哲人」。", "史學與哲學 · 依課本第 101 頁整理"],
              note: "從神話敘事走向希羅多德的實證「求真」，再到三哲人不斷透過提問追索真理與道德，正是古希臘對後世最深遠的思想啟發。",
              sources: ["metGreekPolis"]
            }
          ],
          task: {
            kind: "pair", prompt: "對照三處線索，把古希臘四大文化代表與其精神配對起來",
            rows: [
              ["olympics", "奧林匹亞祭神競賽"],
              ["herodotus", "希羅多德《歷史》"],
              ["parthenon", "帕德嫩神廟"],
              ["three-philosophers", "蘇格拉底、柏拉圖、亞里斯多德"]
            ],
            options: [
              ["truth", "以波希戰爭為題材、重視「求真」並著眼於人的事蹟，被尊為歷史學之父。"],
              ["symmetry", "為榮耀守護神雅典娜而建，體現古希臘藝術均衡與對稱的美感。"],
              ["sport", "透過賽跑、摔角等運動取悅奧林帕斯眾神，成為現代奧運的起源。"],
              ["wisdom", "合稱「希臘三哲人」，致力探索人生意義、真理與倫理道德。"]
            ],
            answer: ["sport", "truth", "symmetry", "wisdom"],
            hint: "把奧運起源、求真史學、均衡對稱神廟與希臘三哲人逐一對號入座。"
          },
          seal: "從奧林匹克、希羅多德、帕德嫩神廟到希臘三哲人，古希臘奠定了西方人文與理性探索的典範。接下來跟隨亞歷山大東征，前往亞歷山卓圖書館追查希臘化世界！",
          nextLabel: "前往亞歷山卓追查希臘化世界"
        },
        {
          id: "greece-hellenistic", label: "追蹤亞歷山大與希臘化", fragment: "希臘化世界", year: "西元前 334–前 30 年", place: "亞歷山卓・波斯・印度河流域",
          title: "亞歷山大東征之後，東西方文化如何融合與創新？",
          lead: "你走進埃及亞歷山卓的濱海圖書館長廳。點選左側的東征地圖與金幣、中央的希臘風佛像與雙語石碑，以及右側的幾何紙莎草與浮力秤盤，拼出希臘化時代的雙重成就。",
          investigation: {
            media: "greeceHellenistic",
            alt: "亞歷山卓濱海圖書館檔案長桌情境重建：左側攤開東地中海至波斯與印度河流域古地圖、青銅頭盔與銀幣，中央立著波浪捲髮的希臘風佛像頭像與雙語石碑，右側擺放幾何圖紙莎草、圓規、槓桿天平與裝水銅盆王冠。",
            caption: "希臘化時代亞歷山卓圖書館長桌情境重建",
            points: [
              {clue: "alexander-empire", label: "東征跨洲圖", x: 20, y: 74},
              {clue: "cultural-fusion", label: "捲髮佛像碑", x: 52, y: 44},
              {clue: "hellenistic-science", label: "幾何與浮力", x: 82, y: 74}
            ]
          },
          clues: [
            {
              id: "alexander-empire", title: "左側地圖與頭盔｜亞歷山大建立橫跨三洲大帝國",
              excerpt: ["zh-Hant", "前 4 世紀北方馬其頓征服希臘各城邦後，國王亞歷山大自前 334 年率軍東征，先後占領埃及、征服波斯，最遠抵達印度河流域，建立橫跨歐、亞、非三洲的龐大帝國。", "亞歷山大東征 · 依課本第 102 頁整理"],
              note: "下方為義大利那不勒斯國家考古博物館藏的《亞歷山大鑲嵌畫》（約前 100 年），生動描繪亞歷山大與波斯君主大流士三世交鋒的歷史場景。",
              image: {
                media: "greeceAlexanderMosaic",
                alt: "義大利那不勒斯國家考古博物館藏約西元前 100 年《亞歷山大鑲嵌畫》，描繪亞歷山大騎馬率軍對戰波斯君主戰車的場面。",
                credit: "義大利那不勒斯國家考古博物館藏《亞歷山大鑲嵌畫》（約前 100 年）· 公有領域",
                page: "https://commons.wikimedia.org/wiki/File:Battle_of_Issus_mosaic_-_Museo_Archeologico_Nazionale_-_Naples_2013-05-16_16-25-06_BW.jpg",
                zoomLabel: "放大《亞歷山大鑲嵌畫》"
              },
              sources: ["metHellenistic"]
            },
            {
              id: "cultural-fusion", title: "中央佛像與雙語石碑｜「希臘化文化」的多元融合",
              excerpt: ["zh-Hant", "亞歷山大在帝國境內建立希臘式城市（如埃及亞歷山卓）、推廣希臘語文並鼓勵民族通婚。他死後三百年間（前 323–前 30 年），希臘、西亞與埃及文化持續融合，形成「希臘化文化」，甚至影響印度河流域的佛像雕刻呈現波浪捲髮與立體五官。", "文化融合 · 依課本第 102 頁與大都會博物館整理"],
              note: "當時的埃及石碑同時刻有埃及文與希臘文，印度河流域也出現希臘寫實風格的佛教造像——這些實物證明「希臘化」不是單向取代，而是跨區域深度融合。",
              sources: ["metHellenistic"]
            },
            {
              id: "hellenistic-science", title: "右側圓規與水槽｜歐幾里得《幾何原本》與阿基米德",
              excerpt: ["zh-Hant", "希臘化時期科學成就卓著：數學家歐幾里得編著《幾何原本》，系統化整理幾何學公理，對後世數學與科學影響深遠；物理學家阿基米德發現槓桿與浮力等原理，奠定物理學重要基礎。", "希臘化科學 · 依課本第 102 頁整理"],
              note: "兩千多年後，明末的徐光啟與利瑪竇還在北京把歐幾里得的《幾何原本》合譯成中文，展現這套希臘化科學遺產跨越時空的影響力。",
              sources: ["metHellenistic"]
            }
          ],
          task: {
            kind: "choice", pick: 2,
            prompt: "哪兩項推論有史料與實物支持，能準確說明亞歷山大東征與希臘化時期的特色？",
            options: [
              ["fusion", "亞歷山大建立希臘式城市、推廣希臘語並鼓勵通婚，促成希臘、西亞與埃及融合，連印度河流域佛像也帶有希臘雕刻風格。"],
              ["isolated", "亞歷山大東征後全面禁止希臘人與西亞、埃及民族往來，保持單一純粹的希臘城邦文化。"],
              ["science", "希臘化時期科學蓬勃發展，歐幾里得的《幾何原本》與阿基米德的槓桿、浮力原理奠定後世數理基礎。"],
              ["rome-first", "亞歷山大東征發生在羅馬帝國分裂之後，由羅馬元老院出兵建立馬其頓王國。"]
            ],
            answer: ["fusion", "science"],
            hint: "對照希臘化文化的跨區融合實例（雙語石碑、希臘風佛像）以及歐幾里得、阿基米德的科學成就。"
          },
          seal: "你已集齊古希臘文明的三枚時光碎片：從城邦政治、人文藝術哲學到亞歷山大希臘化世界。把證據帶回調查紀錄結案吧！",
          nextLabel: "整理證據，提交調查結論"
        }
      ],
      report: {
        reviewClues: true,
        prompt: "請結合至少兩站線索寫下結案結論：說明古希臘城邦（斯巴達與雅典）各有何特色與限制，並舉出古希臘與希臘化時期影響後世的兩項文化或科學遺產。",
        example: "希臘地區多山崎嶇而形成許多獨立城邦：斯巴達重視紀律與嚴格軍事訓練，雅典則由成年男性公民抽籤任官、直接議政並採陶片流放制，成為後世民主源頭，但婦女與奴隸並無參政權。文化上，古希臘留下奧林匹克運動會、荷馬史詩、重視求真的希羅多德《歷史》、展現均衡對稱美感的帕德嫩神廟，以及蘇格拉底、柏拉圖、亞里斯多德三哲人。前 4 世紀亞歷山大東征跨歐亞非三洲後，融合希臘、西亞與埃及文化形成「希臘化文化」，並誕生歐幾里得《幾何原本》與阿基米德槓桿、浮力原理等科學遺產。",
        sources: ["avalonAthens", "metGreekPolis", "unescoAcropolis", "metHellenistic"]
      }
    },
    {
      event: "twelve-tables",
      kicker: "九年級上學期・第 2 課｜2-2 古羅馬的政治與文化",
      sourceIntro: "九年級世界史（第 2 課）｜古羅馬的政治與文化：王政／共和／帝國與東西分裂、拉丁文與《十二表法》、務實公共工程與三大古典文化比較。",
      title: "古羅馬文明",
      checked: "2026-12-02",
      poster: ["romeOpening", "romeTranscript", "夕陽下的古羅馬競技場、多層圓拱引水道、神廟與石鋪羅馬大道，35mm 情境重建劇照。", "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"],
      subtitle: "務實的羅馬人，如何用法律與工程撐起帝國？",
      era: "西元前 753–西元 1453 年",
      scene: "西元前 5 世紀–西元 4 世紀｜義大利半島・羅馬與地中海",
      opening: "夕陽照亮臺伯河畔的羅馬城與遠方綿延的石拱引水道。從最初的一座小城邦，羅馬歷經王政、共和，最終成長為環繞整個地中海的跨洲帝國。他們承襲希臘文化，卻更講究務實精神——把拉丁文、成文法典與大型公共工程帶向歐洲各地。手錶已鎖定三個座標，出發查清羅馬帝國的運作秘密。",
      bridge: "第 2 課下半段帶你對照古希臘與古羅馬：如果說古希臘以人文思辨與對稱美感著稱，古羅馬則展現強大的制度整合、法律觀念與工程實力，並深刻影響中古西歐的語文與政治版圖。",
      method: "追蹤政體演變並對照法律、語文與公共工程",
      insight: "古羅馬歷經王政、元老院掌權的共和、屋大維開啟「羅馬和平」的帝國時期，以及西元 395 年分裂為西羅馬（476 年亡於日耳曼人）與東羅馬（1453 年亡於鄂圖曼人）；文化上重視務實，留下成為中古西歐共通語文的拉丁文、保障公民權利的《十二表法》成文法，以及競技場、加爾橋引水道與公路等大型公共建築。",
      cue: "先走進古羅馬廣場，追蹤從王政、共和、帝國到東西分裂的政體演變。",
      steps: [
        {
          id: "rome-politics", label: "追蹤羅馬政體演變", fragment: "政體演變", year: "西元前 753–西元 1453 年", place: "義大利・羅馬廣場",
          title: "從臺伯河畔小城到橫跨三洲帝國，羅馬政體經歷了哪些轉折？",
          lead: "你站在古羅馬廣場。依序點選左側的母狼青銅像、中央元老院石階上的議員與卷軸，以及右側的奧古斯都凱旋拱門與地中海地圖，理清羅馬兩千年的興衰時間線。",
          investigation: {
            media: "romePolitics",
            alt: "古羅馬廣場情境重建：左側石座立著母狼哺育雙胞胎銅像，中央元老院石階上身穿托加長袍的議員與執政官手持束棒卷軸議事，右側為凱旋拱門、羅馬石道與地中海疆域圖。",
            caption: "古羅馬廣場、元老院與凱旋拱門情境重建",
            points: [
              {clue: "monarchy-republic", label: "母狼建城", x: 18, y: 74},
              {clue: "senate-republic", label: "元老院議事", x: 52, y: 46},
              {clue: "empire-split", label: "凱旋門疆域", x: 82, y: 74}
            ]
          },
          clues: [
            {
              id: "monarchy-republic", title: "左側母狼銅像｜王政起源與推翻王政",
              excerpt: ["zh-Hant", "西元前 8 世紀（前 753 年），拉丁人在義大利中部的臺伯河畔建立羅馬城（傳說由母狼哺育長大的雙胞胎建城）。羅馬起初採「王政時期」，以國王為領導中心；前 509 年羅馬人推翻王政，進入共和時期。", "建城與王政 · 依課本第 103 頁整理"],
              note: "羅馬人推翻國王後對「單人稱王」極度警惕，這也是後來共和時期設計元老院與執政官互相制衡的原因。",
              sources: ["britannicaRome"]
            },
            {
              id: "senate-republic", title: "中央元老院｜共和時期的權力與軍人獨裁",
              excerpt: ["zh-Hant", "共和時期由貴族組成的「元老院」掌握大權，決定重要政策再交由執政官執行。但共和後期版圖擴張、政爭不斷，有實力的軍事將領相繼獨攬大權——先有凱撒獨裁，後有屋大維崛起。", "共和演變 · 依課本第 103 頁整理"],
              note: "共和體制原本適合治理單一城邦，但當羅馬征服大半地中海後，將領掌握軍隊與財富，元老院再也壓不住軍事強人的崛起。",
              sources: ["britannicaRome"]
            },
            {
              id: "empire-split", title: "右側凱旋門與海圖｜「羅馬和平」與西元 395 年東西分裂",
              excerpt: ["zh-Hant", "前 27 年，屋大維集大權於一身並獲元老院獻上「奧古斯都（神聖、偉大）」尊號，開啟帝國時期與長達兩百年的「羅馬和平」（與中國漢朝遙相輝映）。三世紀後日耳曼人南下侵擾，四世紀君士坦丁在拜占庭另建新都；西元 395 年狄奧多西將帝國正式分裂為東、西兩部：西羅馬於 476 年亡於日耳曼人，東羅馬（拜占庭帝國）延續至 1453 年亡於鄂圖曼人。", "帝國與分裂 · 依課本第 103–104 頁整理"],
              note: "下方為義大利里米尼的「奧古斯都凱旋門」（前 27 年由元老院獻給屋大維），拱門故意不設厚重城門，象徵「羅馬和平」時期不必擔憂外敵攻擊。",
              image: {
                media: "romeAugustusArch",
                alt: "位於義大利里米尼的奧古斯都凱旋門石造單孔拱門實景照片。",
                credit: "義大利里米尼奧古斯都凱旋門（前 27 年）· Wikimedia Commons 公有領域",
                page: "https://commons.wikimedia.org/wiki/File:Arco_d%27Augusto_-_Rimini.jpg",
                zoomLabel: "放大奧古斯都凱旋門實景"
              },
              sources: ["britannicaRome", "unescoRome"]
            }
          ],
          task: {
            kind: "order", prompt: "把古羅馬政治演變的四大關鍵轉折按時間先後排好",
            options: [
              ["split", "西元 395 年｜狄奧多西將帝國分為東、西兩部（西羅馬 476 年亡、東羅馬 1453 年亡）。"],
              ["republic", "西元前 509 年｜羅馬人推翻王政進入共和時期，由元老院決定政策、執政官執行。"],
              ["augustus", "西元前 27 年｜屋大維獲尊號「奧古斯都」，羅馬進入帝國時期與兩百年「羅馬和平」。"],
              ["kingdom", "西元前 753 年｜拉丁人在臺伯河畔建城，展開以國王為中心的王政時期。"]
            ],
            answer: ["kingdom", "republic", "augustus", "split"],
            hint: "依「王政 → 共和 → 帝國（奧古斯都）→ 帝國分裂與滅亡」四階段對照年份排列。"
          },
          seal: "你已掌握羅馬從王政、共和、羅馬和平到東西分裂與各自結局的完整脈絡。接下來走進廣場石廊，查證羅馬如何用拉丁文與《十二表法》維繫龐大社會。",
          nextLabel: "走進石廊判讀拉丁文與法表"
        },
        {
          id: "rome-law", label: "判讀拉丁文與法表", fragment: "成文法典", year: "西元前 451–450 年", place: "古羅馬・公民廣場石廊",
          title: "把法律刻在十二塊青銅板上公開展示，改變了什麼？",
          lead: "你來到公民廣場石廊。依序點選左側的拉丁文公共銘文石碑、中央懸掛的十二塊青銅法表，以及右側對照法條的平民與書記官，理解羅馬文字與法治遺產。",
          investigation: {
            media: "romeLaw",
            alt: "古羅馬公民廣場石廊情境重建：左側立著刻滿拉丁文大寫字母的修繕紀念石碑，中央木石展示架上並排掛著十二塊青銅法表，右側平民與法律書記官正對照蠟板討論條文。",
            caption: "古羅馬拉丁文石碑與《十二表法》公開展示情境重建",
            points: [
              {clue: "latin-language", label: "拉丁文石碑", x: 18, y: 74},
              {clue: "twelve-tables-code", label: "十二青銅表", x: 50, y: 42},
              {clue: "rule-of-law", label: "平民對照法", x: 80, y: 74}
            ]
          },
          clues: [
            {
              id: "latin-language", title: "左側石碑｜隨帝國擴張的拉丁文",
              excerpt: ["zh-Hant", "羅馬人使用拉丁文；隨著羅馬帝國版圖橫跨地中海與歐洲，拉丁文傳播到各地，日後更成為中古西歐的共通語文，也是現代法語、西班牙語、義大利語等語言與大量英文詞彙的源頭。", "語文貢獻 · 依課本第 104 頁整理"],
              note: "下方正是課本第 104 頁介紹的羅馬競技場拉丁文真品石碑，記錄羅馬官員巴西利烏斯出資修復因地震受損的公共建築。",
              image: {
                media: "romeLatinInscription",
                alt: "位於義大利羅馬競技場內的古羅馬拉丁文石碑，刻滿清晰的拉丁大寫字母，記錄官員出資修復競技場。",
                credit: "義大利羅馬競技場內拉丁文石碑 · Wikimedia Commons CC BY-SA 3.0",
                page: "https://commons.wikimedia.org/wiki/File:Rome_Colosseum_inscription_2.jpg",
                zoomLabel: "放大羅馬拉丁文石碑真品"
              },
              sources: ["unescoRome"]
            },
            {
              id: "twelve-tables-code", title: "中央十二表｜羅馬最早的成文法《十二表法》",
              excerpt: ["zh-Hant", "共和時期，羅馬人將傳統法律及各地風俗彙編成明確條文，刻在十二塊板子上公開於廣場，後世稱為《十二表法》。這是羅馬最早的「成文法」，讓公民得以查找規則、保障自身權利。", "成文法意義 · 依課本第 105 頁與耶魯阿瓦隆計畫整理"],
              note: "在成文法公布之前，法律多由少數貴族口耳解釋；一旦由政府依立法程序寫成明確條文並公開，平民便有了據理力爭的依據。",
              sources: ["avalonTwelveTables"]
            },
            {
              id: "rule-of-law", title: "右側書記官｜「未經定罪不得處死」與歷史限制",
              excerpt: ["zh-Hant", "《十二表法》條文涵蓋出庭、財產、債務與審判程序，並明確規定：「任何人不能將尚未定罪的人置於死地」，展現頗為進步的法治觀念；但早期條文仍保留貴族與平民、自由民與奴隸間的身分限制。", "法治與時代脈絡 · 依課本第 105 頁與史料整理"],
              note: "羅馬法後來隨帝國擴張不斷發展，深刻影響近代歐洲大陸法系與現代「無罪推定、依法審判」的法律精神。",
              sources: ["avalonTwelveTables"]
            }
          ],
          task: {
            kind: "choice", pick: 2,
            prompt: "哪兩項推論有史料與文物支持，能準確說明羅馬拉丁文與《十二表法》的歷史意義？",
            options: [
              ["written-law", "《十二表法》是羅馬最早的成文法，公開條文並提出「未定罪不得處死」，有助保障公民權利並影響後世法治。"],
              ["latin-spread", "拉丁文隨著羅馬帝國版圖傳播到歐洲各地，日後成為中古西歐的共通語文。"],
              ["instant-equality", "《十二表法》一公布便立刻廢除奴隸制度，讓帝國境內所有男女奴隸享有同等參政權。"],
              ["greek-only", "羅馬帝國禁止使用拉丁文，所有公共碑文與法律一律規定只能用蘇美楔形文字刻寫。"]
            ],
            answer: ["written-law", "latin-spread"],
            hint: "確認《十二表法》作為成文法對公民權利與審判程序的意義，以及拉丁文在中古西歐的角色。"
          },
          seal: "拉丁文串聯了歐洲的文化交流，《十二表法》則為後世奠定成文法基礎。最後前往古羅馬工程工棚，勘查羅馬人如何用務實的公共建築撐起跨洲帝國。",
          nextLabel: "前往工程工棚勘查羅馬建築"
        },
        {
          id: "rome-engineering", label: "勘查羅馬務實工程", fragment: "務實工程", year: "西元 1 世紀", place: "羅馬城・法國南部加爾橋",
          title: "神殿、競技場、引水道與公路，展現羅馬哪種精神？",
          lead: "你走進俯瞰河谷與羅馬城的工程工棚。點選左側跨越河谷的三層引水道、中央的拱橋設計與測量桌，以及右側的圓形競技場與大道，並完成三大古典文化的總比較。",
          investigation: {
            media: "romeEngineering",
            alt: "古羅馬工程師石造工棚情境重建：左側窗外是跨河的三層圓拱加爾橋引水道，中央木桌攤開圓拱藍圖、垂球與混凝土樣本，右側窗外可見宏偉的圓形羅馬競技場與石鋪羅馬大道。",
            caption: "古羅馬公共工程、引水道與競技場情境重建",
            points: [
              {clue: "aqueduct-road", label: "引水道與橋", x: 18, y: 74},
              {clue: "pragmatic-engineering", label: "拱橋藍圖桌", x: 52, y: 46},
              {clue: "colosseum-compare", label: "競技場大道", x: 82, y: 74}
            ]
          },
          clues: [
            {
              id: "aqueduct-road", title: "左側河谷｜法國南部加爾橋與供水公路網",
              excerpt: ["zh-Hant", "位於法國南部的「加爾橋」建於西元 1 世紀，上層以精準坡度引送山泉供水給城市，下層兼作跨越河谷的公路。羅馬在各地廣建引水道、公共浴池與「條條大路通羅馬」的石鋪公路網，有效連結行省與軍商補給。", "加爾橋實證 · 聯合國教科文組織與課本第 105 頁"],
              note: "點選下方加爾橋世界遺產實景照放大觀察：三層圓拱層層承重，歷經兩千年仍屹立在法國南部河谷，充分展現羅馬人把科學用於民生的實力。",
              image: {
                media: "romePontDuGard",
                alt: "位於法國南部的古羅馬三層石造圓拱橋「加爾橋」，上層為引水道、下層可通行道路，橫跨加爾東河谷。",
                credit: "法國南部古羅馬加爾橋（UNESCO 世界遺產）· Wikimedia Commons CC BY-SA 3.0",
                page: "https://commons.wikimedia.org/wiki/File:Pont_du_Gard_BLS.jpg",
                zoomLabel: "放大加爾橋引水道實景"
              },
              sources: ["unescoPontDuGard"]
            },
            {
              id: "pragmatic-engineering", title: "中央設計桌｜承襲希臘卻更重視「務實精神」",
              excerpt: ["zh-Hant", "羅馬文化承襲古希臘的神話、藝術與哲學，但更重視「務實」的實用精神：他們善用圓拱、穹頂與混凝土，將力學與幾何知識轉化為堅固耐用的公共工程，服務龐大帝國的治理與城市生活。", "羅馬文化特質 · 依課本第 104–105 頁整理"],
              note: "古希臘重視神廟的對稱美感與哲學思辨，古羅馬則更講究「怎麼把水引進城、怎麼讓五萬人安全進出、怎麼用道路和法律管好三洲帝國」。",
              sources: ["unescoRome", "unescoPontDuGard"]
            },
            {
              id: "colosseum-compare", title: "右側競技場｜可容納五萬人的工程與三大古典文化比較",
              excerpt: ["zh-Hant", "義大利的羅馬競技場可容納約五萬名觀眾觀看格鬥表演，展現驚人的拱廊結構與人潮疏散設計。回顧整個第 2 課，可將三大古典文化並列對照：古希臘因地形崎嶇形成城邦與民主哲學；希臘化文化融合希臘、西亞與埃及；古羅馬則以最廣闊的帝國版圖與務實法治工程影響整個歐洲。", "總比較 · 依課本第 105 頁「想一想」整理"],
              note: "課本第 105 頁特別設計了「古希臘 vs 希臘化 vs 古羅馬」三圖對照，把範圍與特色一次記清，就能貫穿整個地中海古典時代！",
              sources: ["unescoRome", "britannicaRome"]
            }
          ],
          task: {
            kind: "pair", prompt: "對照本課所學，配出「古希臘文化」「希臘化文化」與「古羅馬文化」的核心特色",
            rows: [
              ["greek", "古希臘文化"],
              ["hellenistic", "希臘化文化"],
              ["roman", "古羅馬文化"]
            ],
            options: [
              ["pragmatic", "重視務實精神，透過拉丁文、成文法與競技場、引水道等公共工程治理跨洲帝國。"],
              ["polis", "因多山地形形成獨立城邦，發展出雅典民主、對稱建築美感與希臘三哲人。"],
              ["blend", "隨亞歷山大東征融合希臘、西亞與埃及文化，催生歐幾里得與阿基米德的科學成就。"]
            ],
            answer: ["polis", "blend", "pragmatic"],
            hint: "分別找出「多山城邦與民主哲學」、「融合希臘西亞埃及」與「務實法治與公共工程」各對應哪個時期。"
          },
          seal: "你已集齊古羅馬文明的三枚時光碎片：從政體演變、拉丁文與《十二表法》到務實的公共工程，並完成三大古典文化比較。把證據帶回調查紀錄結案吧！",
          nextLabel: "整理證據，提交調查結論"
        }
      ],
      report: {
        reviewClues: true,
        prompt: "請結合至少兩站線索寫下結案結論：說明古羅馬如何從共和走向帝國與分裂，並舉出拉丁文、法律或公共建築為例，分析羅馬文化如何展現「務實精神」？",
        example: "羅馬自前 753 年王政起家，前 509 年進入由元老院掌權的共和時期；共和後期軍事強人崛起，前 27 年屋大維獲尊號「奧古斯都」開啟帝國與兩百年「羅馬和平」。西元 395 年帝國分裂後，西羅馬於 476 年亡於日耳曼人，東羅馬延續至 1453 年。羅馬承襲希臘文化卻更重視務實：共和時期公開《十二表法》成為羅馬最早成文法並提出「未定罪不得處死」，拉丁文成為中古西歐共通語文，而羅馬競技場、法國加爾橋引水道與公路網則將科學知識直接應用於民生與帝國治理，奠定西方文明基礎。",
        sources: ["britannicaRome", "avalonTwelveTables", "unescoRome", "unescoPontDuGard"]
      }
    },
    {
      event: "ashoka",
      kicker: "九年級上學期・第 3 課｜3-1 佛教的興起與傳播",
      sourceIntro: "九年級世界史（第 3 課）｜佛教：阿利安人與種姓制度、釋迦牟尼「眾生平等」理念、阿育王護法與佛教東傳南傳及印度教興起。",
      title: "佛教",
      checked: "2026-12-02",
      poster: ["buddhismOpening", "buddhismTranscript", "晨霧中古印度孔雀王朝石柱、佛塔與行腳僧侶，35mm 電影實拍情境重建。", "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"],
      subtitle: "眾生平等的信念，如何突破種姓走向世界？",
      era: "西元前 1500–西元 8 世紀",
      scene: "約西元前 6 世紀起｜南亞・印度半島與亞洲商道",
      opening: "西元前 1500 年左右，阿利安人進入古印度，建立婆羅門教與世襲森嚴的「種姓制度」，將人依出生劃分為四個固定階級。西元前 6 世紀，釋迦牟尼勇敢提出「眾生平等」創立佛教；西元前 3 世紀，孔雀王朝的阿育王更廣建佛塔並派使弘法，使佛教翻越中亞傳入東亞，並渡海走向東南亞。啟動三個座標，追查這場改變亞洲的思想之旅。",
      bridge: "佛教之所以成為「普世宗教」，關鍵在於它打破族群與血統限制，讓人人都能透過修行與善行獲得解脫。透過三站調查，你將把古印度種姓背景、釋迦牟尼的核心教義與阿育王後的跨區流布連成一線。",
      method: "從社會制度矛盾追到核心教義突破，再追蹤跨區傳播與在地演變",
      insight: "阿利安人的種姓制度造成嚴重階級不平等，成為佛教誕生的社會背景；釋迦牟尼提倡眾生平等、行善解脫輪迴，廣受中下階級支持；阿育王歸信後透過建塔與派使促成佛教向東亞（中、韓、日）與東南亞傳播，但西元 4 世紀後融合婆羅門教與佛教的印度教興起，反而使佛教在發源地印度逐漸衰微。",
      cue: "先走進古印度北部的砂岩村落庭院，觀察四個種姓階級如何分割人們的日常。",
      steps: [
        {
          id: "ashoka-caste", label: "拆解古印度種姓制度", fragment: "種姓背景", year: "約西元前 1500–前 600 年", place: "古印度・印度河與恆河流域",
          title: "阿利安人建立的「種姓制度」，為什麼引發社會反彈？",
          lead: "你走進古印度北部的砂岩村落。依序點選左側的婆羅門祭司、中央守衛石門的剎帝利武士，以及右側扛糧搬石的吠舍與首陀羅，看清階級如何世襲固定。",
          investigation: {
            media: "buddhismCaste",
            alt: "古印度村落庭院情境重建：左側白袍婆羅門祭司在聖火壇旁誦讀樺樹皮經典，中央披甲剎帝利武士立於石門旁，右側農商搬運穀筐與體力勞動者扛運石塊。",
            caption: "古印度婆羅門教與種姓社會情境重建",
            points: [
              {clue: "caste-brahmin", label: "婆羅門祭司", x: 20, y: 74},
              {clue: "caste-kshatriya", label: "剎帝利武士", x: 50, y: 44},
              {clue: "caste-lower", label: "吠舍首陀羅", x: 80, y: 74}
            ]
          },
          clues: [
            {
              id: "caste-brahmin", title: "左側祭壇｜婆羅門教與最高祭司階級",
              excerpt: ["zh-Hant", "西元前 1500 年左右，阿利安人進入印度河與恆河流域，發展出信奉業報輪迴的婆羅門教，並以「種姓制度」鞏固統治。最高階級「婆羅門」由祭司組成，壟斷宗教祭祀與經典解釋權。", "婆羅門教與種姓 · 依課本第 110 頁整理"],
              note: "婆羅門教認為今生所受的待遇源於前世善惡（業報輪迴），這套觀念一方面解釋命運，一方面也強化了既有的社會階級。",
              sources: ["metBuddhism"]
            },
            {
              id: "caste-kshatriya", title: "中央石門｜剎帝利武士與貴族統治",
              excerpt: ["zh-Hant", "第二階級「剎帝利」為國王、貴族與武士，掌管政治與軍事權力。雖然掌握國家實權，但在宗教與社會地位上仍位居婆羅門之下。", "階級結構 · 依課本第 110 頁整理"],
              note: "釋迦牟尼原本正是剎帝利階級的王子，卻選擇放下王族特權，反思生老病死與種姓不平等的根本問題。",
              sources: ["metBuddhism"]
            },
            {
              id: "caste-lower", title: "右側市集與工地｜吠舍、首陀羅與嚴格世襲",
              excerpt: ["zh-Hant", "第三階級「吠舍」為農民、手工業者與商人，第四階級「首陀羅」則是從事低賤勞動的僕役與奴隸；此外還有被排斥在四種姓之外的「賤民」。種姓由出生決定、世代相傳，不同種姓不得通婚，也不得隨意改變職業。", "世襲限制 · 依課本第 110 頁整理"],
              note: "在「人生來就被決定命運」的僵化社會裡，廣大中下階級渴望一種不再受血統束縛的精神出路。",
              sources: ["metBuddhism"]
            }
          ],
          task: {
            kind: "pair", prompt: "對照庭院三組線索，將古印度四個種姓配對到正確的社會職業",
            rows: [
              ["brahmin", "婆羅門（第一階級）"],
              ["kshatriya", "剎帝利（第二階級）"],
              ["vaishya", "吠舍與首陀羅（三、四階級）"]
            ],
            options: [
              ["priest", "掌管宗教祭祀與經典解釋的祭司，地位最高。"],
              ["labor", "分別為農工商平民，以及從事低賤勞動的僕役與奴隸。"],
              ["warrior", "掌管政治與軍事權力的國王、貴族與武士。"]
            ],
            answer: ["priest", "warrior", "labor"],
            hint: "由高而低記住順序：祭司（婆羅門）→ 貴族武士（剎帝利）→ 農工商（吠舍）→ 僕役奴隸（首陀羅）。"
          },
          seal: "你已看清古印度種姓制度世襲不平等的社會矛盾。接下來走進陽光灑落的鹿野苑林間，追查釋迦牟尼提出什麼主張打破階級高牆。",
          nextLabel: "前往鹿野苑追查佛教核心理念"
        },
        {
          id: "ashoka-dharma", label: "解讀眾生平等理念", fragment: "眾生平等", year: "西元前 6 世紀", place: "古印度・菩提伽耶與鹿野苑",
          title: "釋迦牟尼的主張，為何吸引大量中下階級信奉？",
          lead: "你來到古印度鹿野苑的菩提樹下。依序點選左側的石刻法輪與共坐聽法的人群、中央菩提樹下的陶缽，以及右側石凳上的貝葉佛經，查出佛教突破種姓的關鍵。",
          investigation: {
            media: "buddhismDharma",
            alt: "鹿野苑菩提樹林情境重建：左側為風化砂岩法輪雕刻與不同出身者平等並坐，中央巨型菩提樹根下放著陶缽與木屐，右側石凳擺著成束貝葉經書、遠方有兩隻梅花鹿。",
            caption: "古印度菩提樹下與鹿野苑說法情境重建",
            points: [
              {clue: "dharma-equality", label: "眾生平等", x: 20, y: 74},
              {clue: "dharma-practice", label: "菩提樹修行", x: 50, y: 46},
              {clue: "dharma-scripture", label: "貝葉佛經", x: 80, y: 74}
            ]
          },
          clues: [
            {
              id: "dharma-equality", title: "左側法輪與人群｜反對種姓、主張「眾生平等」",
              excerpt: ["zh-Hant", "西元前 6 世紀，釋迦牟尼創立佛教。他公開反對世襲森嚴的種姓制度，提出「眾生平等」的核心理念，認為人的高貴與否不在出生血統，而在於自身品德與行為。", "佛教創始 · 依課本第 110 頁整理"],
              note: "這項主張直接回應了吠舍、首陀羅與不滿婆羅門特權的統治者與平民心聲，使佛教迅速在恆河流域傳播開來。",
              sources: ["metBuddhism"]
            },
            {
              id: "dharma-practice", title: "中央菩提樹與陶缽｜行善積德、修行解脫輪迴之苦",
              excerpt: ["zh-Hant", "釋迦牟尼教導世人：人生充滿苦惱，但只要透過行善積德、修養心性與戒除執念，無論出身種姓高低，人人都有機會解脫生死輪迴的痛苦，達到平靜自在的境界。", "解脫之道 · 依課本第 110 頁整理"],
              note: "點選下方印度博物館藏鹿野苑說法佛像（5 世紀）放大觀察：佛像雙手結說法印、座下刻有法輪與雙鹿，正是紀念釋迦牟尼在鹿野苑首度向世人講述佛法。",
              image: {
                media: "buddhismSarnath",
                alt: "印度加爾各答博物館藏 5 世紀鹿野苑砂岩說法佛像，雙手結轉法輪印。",
                credit: "印度博物館藏 5 世紀鹿野苑說法佛像 · Wikimedia Commons CC BY 2.0",
                page: "https://commons.wikimedia.org/wiki/File:Indian_Museum_Sculpture_-_Buddha_Preaching,_5c,_Sarnath_(9220794680).jpg",
                zoomLabel: "放大 5 世紀鹿野苑說法佛像"
              },
              sources: ["metBuddhism"]
            },
            {
              id: "dharma-scripture", title: "右側貝葉經｜超越族群限制的普世宗教",
              excerpt: ["zh-Hant", "佛教不限定特定血統或地區的居民才能信奉，經典能隨各地語言翻譯講解，使不同文化背景的人都能理解「慈悲」與「平等」的教義，逐步具備跨國界的普世性格。", "普世特質 · 史料整理"],
              note: "與局限於單一血緣或特定邦國的傳統祭祀不同，普世宗教讓商旅、僧侶與各國君主都能跨越疆界接納同一套信仰。",
              sources: ["metBuddhism"]
            }
          ],
          task: {
            kind: "choice", pick: 2,
            prompt: "哪兩項敘述符合史料，能正確說明佛教誕生之初吸引大批信眾的原因？",
            options: [
              ["equality", "釋迦牟尼反對不平等的種姓制度，提出「眾生平等」的主張。"],
              ["birth", "佛教規定只有婆羅門與剎帝利兩個高種姓才能出家修行。"],
              ["salvation", "強調無論出身高低，只要行善積德、努力修行就能解脫輪迴之苦。"],
              ["force", "釋迦牟尼發動大規模武力戰爭強迫印度各國改信佛教。"]
            ],
            answer: ["equality", "salvation"],
            hint: "回看佛教對種姓制度的態度，以及它為中下階級提供了什麼樣的解脫希望。"
          },
          seal: "釋迦牟尼的「眾生平等」為佛教奠定了跨階級的精神力量。接下來登上孔雀王朝的商道驛台，追查佛教如何在阿育王時代走向東亞與東南亞，以及後來印度本土發生了什麼變化。",
          nextLabel: "前往商道驛台追蹤跨區弘法"
        },
        {
          id: "ashoka-spread", label: "追蹤跨區傳播與演變", fragment: "普世流布", year: "西元前 3 世紀–西元 8 世紀", place: "印度・中亞・東亞・東南亞",
          title: "阿育王如何把佛教推向亞洲？為何印度本土後來轉為印度教？",
          lead: "你站在俯瞰商道山口的孔雀王朝石台。依序點選左側的阿育王石柱與絲路騾隊、中央的東亞木造佛寺模型與佛經，以及右側的金塔與海路圖，完成全區檢驗。",
          investigation: {
            media: "buddhismSpread",
            alt: "孔雀王朝山口石台情境重建：左側矗立刻有獅頭的阿育王砂岩石柱與遠方絲路駝隊，中央長桌擺著絲質佛經卷軸與東亞翹簷木造佛寺模型，右側點著陶油燈並置有東南亞金塔模型與海路圖。",
            caption: "阿育王護法與佛教東傳、南傳情境重建",
            points: [
              {clue: "spread-ashoka", label: "阿育王石柱", x: 20, y: 72},
              {clue: "spread-east", label: "東亞佛寺", x: 52, y: 44},
              {clue: "spread-south", label: "南傳佛塔", x: 82, y: 74}
            ]
          },
          clues: [
            {
              id: "spread-ashoka", title: "左側石柱與商道｜前 3 世紀阿育王護法與立柱",
              excerpt: ["zh-Hant", "西元前 3 世紀，孔雀王朝君主阿育王歷經殘酷戰事後反省改信佛教，大力推廣佛法：在帝國各地興建佛寺與佛塔、沿交通幹道豎立石柱刻寫勸善詔令，並派遣使者與僧侶向外傳教。", "阿育王護法 · 聯合國教科文組織與課本第 111 頁"],
              note: "點選下方鹿野苑阿育王石柱獅頭像放大細看：四頭朝向四方的雄獅與座下法輪，象徵佛法向四面八方傳播；如今更成為印度共和國的國徽圖騰。",
              image: {
                media: "buddhismAshokaPillar",
                alt: "鹿野苑阿育王石柱四面獅頭砂岩雕像，座下刻有法輪。",
                credit: "鹿野苑博物館藏阿育王石柱獅頭像（前 3 世紀）· Wikimedia Commons CC BY 2.0",
                page: "https://commons.wikimedia.org/wiki/File:Lion_capital_of_Ashoka,_Sarnath.jpg",
                zoomLabel: "放大阿育王石柱獅頭像"
              },
              sources: ["unescoAshoka", "metBuddhism"]
            },
            {
              id: "spread-east", title: "中央木造佛寺｜北傳經中亞入中國，唐代鼎盛傳韓日",
              excerpt: ["zh-Hant", "佛教沿陸路經中亞傳入中國（西元 1 世紀左右），歷經譯經與在地化，於唐代發展至鼎盛，再進一步傳往朝鮮半島與日本（例如建於 8 世紀的日本奈良東大寺），成為東亞文化圈的重要支柱。", "北傳東亞 · 聯合國教科文組織世界遺產與課本第 111 頁"],
              note: "點選下方日本奈良東大寺金堂實景放大檢視：這座唐代風格的宏偉木造佛殿，正是佛教跨越陸海傳入東亞並在地開花的最佳見證。",
              image: {
                media: "buddhismTodaiji",
                alt: "日本奈良東大寺大佛殿（金堂）實景照片，呈現宏偉傳統木造歇山頂建築。",
                credit: "日本奈良東大寺大佛殿（UNESCO 世界遺產）· Wikimedia Commons CC BY-SA 3.0",
                page: "https://commons.wikimedia.org/wiki/File:T%C5%8Ddai-ji_Kon-d%C5%8D.jpg",
                zoomLabel: "放大奈良東大寺大佛殿"
              },
              sources: ["unescoNara"]
            },
            {
              id: "spread-south", title: "右側金塔與海路｜南傳斯里蘭卡東南亞；印度改信印度教",
              excerpt: ["zh-Hant", "往南的一支隨海路傳往斯里蘭卡及緬甸、泰國等東南亞地區（如緬甸仰光大金寺）。然而在發源地印度，西元 4 世紀後融合婆羅門教與佛教特色的「印度教」逐漸興起，佛教反而在印度本土走向衰微。", "南傳與印度教興起 · 依課本第 111 頁整理"],
              note: "宗教的「發源地」不一定永遠是「最興盛區」：佛教在印度本土式微，卻在東亞與東南亞落地生根，這正是跨區交流的迷人之處。",
              sources: ["metBuddhism", "unescoAshoka"]
            }
          ],
          task: {
            kind: "order", prompt: "依歷史時間先後，排列佛教在古印度興起與向外傳播的四個關鍵階段",
            options: [
              ["ashoka", "前 3 世紀阿育王護法建塔並派使傳教，推動佛教走向跨區流布"],
              ["caste", "約前 1500 年阿利安人入印度，建立婆羅門教與世襲種姓制度"],
              ["spread", "佛教北傳中亞、中國唐代與日韓並南傳東南亞，印度 4 世紀後印度教興起"],
              ["buddha", "前 6 世紀釋迦牟尼反對種姓、提倡「眾生平等」創立佛教"]
            ],
            answer: ["caste", "buddha", "ashoka", "spread"],
            hint: "先有阿利安人的種姓背景，再有前 6 世紀釋迦牟尼創教、前 3 世紀阿育王弘法，最後是跨入西元後的東西流布與印度教興起。"
          },
          seal: "你已集齊佛教的三枚時光碎片：從種姓矛盾、眾生平等理念，到阿育王弘法與東亞、東南亞流布。把證據帶回調查紀錄結案吧！",
          nextLabel: "整理證據，提交調查結論"
        }
      ],
      report: {
        reviewClues: true,
        prompt: "請結合至少兩站線索寫下結案結論：古印度的種姓制度如何促成佛教誕生？佛教又如何透過阿育王與交通路線走向亞洲各地，而在印度本土又有何演變？",
        example: "西元前 1500 年左右阿利安人建立婆羅門教與世襲的種姓制度（婆羅門、剎帝利、吠舍、首陀羅），造成社會階級高度僵化。前 6 世紀釋迦牟尼反對種姓不平等，主張「眾生平等」並提倡以行善修行解脫輪迴，廣獲中下階級支持。前 3 世紀孔雀王朝阿育王成為佛教徒後，廣建佛寺佛塔、豎立石柱詔令並派使弘法，使佛教北傳經中亞入中國（唐代鼎盛並傳至朝鮮與日本，如奈良東大寺）、南傳斯里蘭卡與東南亞（如仰光大金寺）。西元 4 世紀後，融合婆羅門教與佛教的印度教興起，使佛教在印度本土衰微，卻已在亞洲多地深耕成為普世宗教。",
        sources: ["metBuddhism", "unescoAshoka", "unescoNara"]
      }
    },
    {
      event: "milan-edict",
      kicker: "九年級上學期・第 3 課｜3-2 基督教的發展與分裂",
      sourceIntro: "九年級世界史（第 3 課）｜基督教：羅馬迫害到合法與國教、中古西歐教會與政教衝突（課本史料實作）、拜占庭帝國與 1054 年東西教會大分裂。",
      title: "基督教",
      checked: "2026-12-02",
      poster: ["christianityOpening", "christianityTranscript", "西元 4 世紀晨曦中的古羅馬石拱門、遠方教堂圓頂與石板道路行旅，35mm 電影實拍情境重建。", "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"],
      subtitle: "從羅馬地下聚會，如何走上國教、政教衝突與東西分裂？",
      era: "西元 1–11 世紀",
      scene: "西元 1–11 世紀｜羅馬帝國・中古西歐・君士坦丁堡",
      opening: "西元 1 世紀，耶穌在羅馬統治下的巴勒斯坦傳揚平等與神愛世人的信念。因為堅持一神信仰、拒絕祭拜羅馬神明與皇帝，基督徒曾長期遭受迫害；但到了西元 4 世紀，帝國政策接連大逆轉，基督教躍升為唯一國教。隨著西羅馬滅亡，教會更成為中古西歐社會的核心力量，卻也因王權與教權角力爆發激烈衝突，更在 1054 年分裂為天主教與東正教。啟動三個座標，追查這段千年轉折。",
      bridge: "理解基督教在歐洲史的角色，不能把不同世紀混為一談：先分清羅馬時期的「迫害 → 313 年寬容合法 → 4 世紀末定為國教」，再比較中古西歐「政教分離」與東羅馬「政教合一」如何造成大分裂。",
      method: "比對不同時期法令史料，並對照西歐與東羅馬的政教結構差異",
      insight: "基督教憑藉平等互助理念與羅馬交通網傳播；313 年君士坦丁使之合法、4 世紀末狄奧多西定為國教。西羅馬滅亡後，西歐教會安定日常並保存古典典籍，但政教分離使教宗與國王屢爆衝突（如 1076 年額我略七世與亨利四世）；東羅馬則由皇帝主導教會（政教合一），最終在 1054 年正式分裂為羅馬公教（天主教）與希臘正教（東正教）。",
      cue: "先走進西元 4 世紀的羅馬石造檔案廊，比對三份相隔數百年的宗教處境與法令。",
      steps: [
        {
          id: "milan-edict-rome", label: "查證羅馬宗教政策三轉折", fragment: "羅馬國教", year: "西元 1–4 世紀末", place: "巴勒斯坦・羅馬與米蘭",
          title: "基督教在羅馬帝國，如何從「遭受迫害」變成「唯一國教」？",
          lead: "你走進西元 4 世紀的羅馬石造檔案廊。依序點選左側的地下墓穴石刻、中央大理石台上的寬容詔書，以及右側陽光柱廊旁的帝國金旗，辨清三個階段的差別。",
          investigation: {
            media: "christianityRome",
            alt: "西元 4 世紀羅馬石造中庭情境重建：左側昏暗地下墓穴入口旁有油燈與橄欖枝魚形石刻，中央大理石台擺著封蠟帝國詔書與銅桂冠，右側陽光柱廊立著金色帝國軍旗。",
            caption: "羅馬帝國基督教處境三階段情境重建",
            points: [
              {clue: "rome-persecution", label: "地下墓穴", x: 18, y: 72},
              {clue: "rome-313", label: "寬容詔書", x: 50, y: 46},
              {clue: "rome-state", label: "帝國國教", x: 82, y: 72}
            ]
          },
          clues: [
            {
              id: "rome-persecution", title: "左側墓穴｜一神信仰與早期羅馬迫害（1–3 世紀）",
              excerpt: ["zh-Hant", "西元 1 世紀，耶穌在巴勒斯坦宣揚平等與神愛世人（其教義構成《聖經》的《新約》，承襲猶太教經典《舊約》，今日西元紀年亦以耶穌誕生為基準）。然而基督徒堅持唯一真神，拒絕祭拜羅馬多神與皇帝雕像，如西元 112 年羅馬皇帝圖拉真即批示：經檢舉且拒不向羅馬諸神獻祭者須予處罰。", "迫害時期 · 課本第 112、120 頁史料一"],
              note: "即使面對羅馬政府打壓，基督教重視互助與平等的精神仍在城市下層民眾與奴隸間快速流傳。",
              sources: ["fordhamMilan"]
            },
            {
              id: "rome-313", title: "中央大理石台｜西元 313 年君士坦丁寬容合法化",
              excerpt: ["zh-Hant", "西元 313 年，羅馬皇帝君士坦丁大帝與李錫尼頒布寬容法令（後稱〈米蘭敕令〉）：「給予基督徒及所有人自由信仰任何所願宗教的權利」，並歸還先前沒收的教會聚會場所與財產。", "合法化轉折 · 課本第 112、120 頁史料二"],
              note: "點選下方羅馬君士坦丁凱旋門實景照放大觀察：請特別區分 313 年是「解除迫害、給予宗教寬容與合法地位」，此時基督教還不是獨占的國教！",
              image: {
                media: "christianityConstantineArch",
                alt: "羅馬競技場旁的君士坦丁凱旋門實景照片（建於西元 315 年）。",
                credit: "義大利羅馬君士坦丁凱旋門與競技場 · Wikimedia Commons CC BY-SA 4.0",
                page: "https://commons.wikimedia.org/wiki/File:Colosseum_and_Arch_of_Constantine_seen_from_Palatine.jpg",
                zoomLabel: "放大羅馬君士坦丁凱旋門"
              },
              sources: ["fordhamMilan", "unescoRome"]
            },
            {
              id: "rome-state", title: "右側陽光柱廊｜西元 4 世紀末狄奧多西定為唯一國教",
              excerpt: ["zh-Hant", "到了西元 4 世紀末（西元 380–392 年間），皇帝狄奧多西大帝陸續頒令禁止多神教祭祀，將基督教正式確立為羅馬帝國唯一合法的國教，基督教從此隨帝國疆域與羅馬大道迅速普及歐洲。", "定為國教 · 課本第 109、112、120 頁史料三"],
              note: "把三份詔書並排比較就能看出歷史是逐步變化的：112 年處罰拒拜諸神者 → 313 年寬容各信仰 → 4 世紀末獨尊基督教為國教。",
              sources: ["fordhamTheodosius"]
            }
          ],
          task: {
            kind: "order", prompt: "按羅馬帝國對待基督教政策的先後演變，排出三個階段",
            options: [
              ["legal", "西元 313 年合法化：君士坦丁頒布寬容法令，允許基督徒與各教自由禮拜"],
              ["state", "西元 4 世紀末定為國教：狄奧多西禁止多神信仰，確立基督教為唯一國教"],
              ["ban", "早期迫害：因拒絕祭拜羅馬神明與皇帝，基督徒屢遭政府打壓處罰"]
            ],
            answer: ["ban", "legal", "state"],
            hint: "特別區分君士坦丁（313 年寬容合法）與狄奧多西（4 世紀末禁多神、定國教）的先後差別。"
          },
          seal: "你已分清基督教在羅馬帝國的三階段關鍵轉折。西元 476 年西羅馬帝國滅亡後，西歐陷入封建割據，接下來走進中古修道院與議事廳，追查教會扮演什麼角色又為何與國王爆發衝突。",
          nextLabel: "進入中古修道院追查政教衝突"
        },
        {
          id: "milan-edict-medieval", label: "調查中古教會與政教衝突", fragment: "中古政教", year: "西元 5–11 世紀", place: "中古西歐・修道院與羅馬教廷",
          title: "西羅馬滅亡後，教會如何安定西歐？又為何與國王爆衝突？",
          lead: "你走進陰雨微涼的中古西歐修道院迴廊。依序點選左側的鄉村教堂鐘樓、中央修道院的抄書長桌，以及右側放著王冠、牧杖與教宗封蠟信的議事桌。",
          investigation: {
            media: "christianityMedieval",
            alt: "中古西歐修道院與庭院情境重建：左側為俯瞰農田的石造鄉村教堂鐘樓，中央迴廊橡木桌擺著鵝毛筆、墨水角與手抄古典拉丁羊皮書，右側議事桌上鐵王冠、主教木牧杖與懸掛鉛印的教宗信函相對而置。",
            caption: "中古西歐鄉村教會、修道院抄書與政教衝突情境重建",
            points: [
              {clue: "medieval-life", label: "鄉村教堂", x: 20, y: 42},
              {clue: "medieval-monastery", label: "修道院抄書", x: 52, y: 74},
              {clue: "medieval-conflict", label: "政教衝突", x: 82, y: 46}
            ]
          },
          clues: [
            {
              id: "medieval-life", title: "左側鐘樓｜從出生到臨終的精神與社會支柱",
              excerpt: ["zh-Hant", "西元 476 年西羅馬帝國滅亡後，西歐王權衰微、諸侯林立。羅馬教宗領導的教會深入各地社區，透過嬰兒洗禮、婚禮、告解與臨終祈禱陪伴人民一生，也負責救濟貧苦、調解糾紛，成為安定中古社會的核心力量。", "教會與生活 · 依課本第 113 頁整理"],
              note: "點選下方 15 世紀繪製的《七聖事祭壇畫》（課本第 113 頁同源典藏）放大觀察：左右兩側精細描繪了洗禮、堅振、告解、婚配、神品與臨終傅油等融入西歐人一生的教會儀式。",
              image: {
                media: "christianityMedievalMs",
                alt: "羅吉爾・范德魏登《七聖事祭壇畫》三聯畫，呈現洗禮、婚禮、告解與臨終儀式等中古教會生活。",
                credit: "安特衛普皇家美術館藏《七聖事祭壇畫》（約 1445–1450 年）· 公有領域",
                page: "https://commons.wikimedia.org/wiki/File:Rogier_van_der_Weyden_-_Seven_Sacraments_Altarpiece_-_WGA25602.jpg",
                zoomLabel: "放大《七聖事祭壇畫》"
              },
              sources: ["fordhamGregory"]
            },
            {
              id: "medieval-monastery", title: "中央抄書桌｜修道院抄錄保存古希臘羅馬典籍",
              excerpt: ["zh-Hant", "在戰亂頻仍、多數民眾不識字的中古西歐，修道院除了祈禱與開墾荒地，還承擔興辦學校與手工抄寫典籍的工作，以拉丁文保留了大量《聖經》與古希臘羅馬著作。", "文化傳承 · 依課本第 113 頁整理"],
              note: "雖然中古西歐常被誤解為毫無文化，但修道院抄書房正是替日後大學興起與文藝復興保存火種的幕後功臣。",
              sources: ["fordhamGregory"]
            },
            {
              id: "medieval-conflict", title: "右側議事桌｜政教分離下的教權與王權衝突（1076 年）",
              excerpt: ["zh-Hant", "西歐採「政教分離」，世俗王權由國王與貴族掌握，宗教權力則歸羅馬教宗。當神聖羅馬帝國皇帝亨利四世堅持自行任命境內主教並掌握教會封地，教宗額我略七世於 1076 年宣布革除亨利四世教籍、解除臣民對他的效忠誓約，迫使國王在寒冬前往卡諾莎求情。", "政教衝突 · 課本第 114、120–121 頁史料四與五"],
              note: "這場著名的「主教敘任權之爭」凸顯：在中古西歐，教宗握有「開除教籍」的精神武器，國王握有軍隊與領土，雙方圍繞「神職任命權與教會財產」展開長期拉鋸。",
              sources: ["fordhamGregory"]
            }
          ],
          task: {
            kind: "choice", pick: 2,
            prompt: "閱讀中古西歐修道院與 1076 年史料，哪兩項判斷最符合歷史事實？",
            options: [
              ["society", "西羅馬滅亡後，教會透過生命儀式與救濟安定西歐社會，修道院亦抄錄保存古典典籍。"],
              ["united", "中古西歐由國王兼任教會最高領袖，實行政教合一，因此從未發生政教衝突。"],
              ["investiture", "西歐實行政教分離，1076 年教宗額我略七世與亨利四世因神職任命權等問題爆發激烈政教衝突。"],
              ["destroy", "修道院下令全面焚毀所有拉丁文書籍，拒絕興辦任何學校。"]
            ],
            answer: ["society", "investiture"],
            hint: "把西歐的「政教分離」與東羅馬的「政教合一」分開看，並回想修道院與 1076 年額我略七世文獻的內容。"
          },
          seal: "西歐教會的獨立權威與東羅馬皇帝的強勢統治漸行漸遠。最後來到夕陽下的博斯普魯斯海峽檔案桌，親手比對 1054 年東西教會為何正式分裂。",
          nextLabel: "前往君士坦丁堡比對東西教會分裂"
        },
        {
          id: "milan-edict-schism", label: "比對 1054 年東西教會大分裂", fragment: "東西分裂", year: "西元 6–11 世紀（1054 年）", place: "羅馬・君士坦丁堡",
          title: "1054 年基督教分裂後，天主教與東正教有哪些核心差異？",
          lead: "你來到俯瞰君士坦丁堡港灣的檔案長桌。依序點選左側的羅馬拱門與教宗印、中央兩盞對照的聖燈，以及右側的拜占庭圓頂模型與帝國紫蠟印，完成關鍵比對。",
          investigation: {
            media: "christianitySchism",
            alt: "11 世紀地中海檔案長桌情境重建：左側擺著羅馬拱門石雕、拉丁文皮面典籍與教宗鉛印，中央有兩盞造型不同的銅燈與相背卷軸，右側放著拜占庭圓頂教堂模型、金色馬賽克殘片與紫色帝國蠟印，窗外可見君士坦丁堡港灣。",
            caption: "1054 年羅馬與君士坦丁堡東西教會對照情境重建",
            points: [
              {clue: "schism-west", label: "羅馬公教", x: 20, y: 72},
              {clue: "schism-cause", label: "教義分歧", x: 50, y: 44},
              {clue: "schism-east", label: "希臘正教", x: 82, y: 72}
            ]
          },
          clues: [
            {
              id: "schism-west", title: "左側羅馬模型｜羅馬公教（天主教）：西歐、教宗、政教分離",
              excerpt: ["zh-Hant", "以西歐「羅馬」為中心發展出的「羅馬公教」（今稱天主教），使用拉丁文為主要經典語言，以羅馬教宗為最高宗教領袖，政治與宗教權力分屬國王與教宗，屬於「政教分離」。", "西方教會 · 依課本第 115 頁比較表整理"],
              note: "往後十六世紀宗教改革所要挑戰與革新的對象，正是以羅馬教廷為首的西方天主教會。",
              sources: ["metByzantium"]
            },
            {
              id: "schism-cause", title: "中央聖燈與卷軸｜1054 年正式分裂的累積原因",
              excerpt: ["zh-Hant", "西元 395 年羅馬帝國分裂後，西歐與東羅馬各自發展數百年，兩地教會在「誰才是基督教最高領袖」、教義解釋、禮拜語言（拉丁文與希臘文）及聖像儀式上分歧日深，終於在 1054 年互相開除教籍，基督教正式分裂為兩大教派。", "東西大分裂 · 依課本第 115 頁整理"],
              note: "這場分裂至今仍深遠影響歐洲文化版圖：西歐與南歐多屬天主教傳統，而希臘、東歐與俄羅斯則深受東正教影響。",
              sources: ["metByzantium"]
            },
            {
              id: "schism-east", title: "右側圓頂與馬賽克｜希臘正教（東正教）：君士坦丁堡、政教合一",
              excerpt: ["zh-Hant", "東羅馬帝國（又稱拜占庭帝國）定都君士坦丁堡，6 世紀查士丁尼大帝致力恢復羅馬疆域、編纂法典並興建雄偉的「聖索菲亞大教堂」。東羅馬由皇帝直接掌控政治與教會最高權力（政教合一），所屬教會稱「希臘正教」（今稱東正教），使用希臘文並傳向東歐與俄羅斯。", "東方教會 · 大都會博物館與課本第 114–115 頁"],
              note: "點選下方聖索菲亞大教堂西南入口鑲嵌畫放大細看（課本第 115 頁同源史料）：左側皇帝查士丁尼獻上聖索菲亞大教堂模型、右側君士坦丁大帝獻上君士坦丁堡城模型，正是拜占庭帝國「政教合一」與君主護教權威的經典寫照！",
              image: {
                media: "christianityHagiaMosaic",
                alt: "伊斯坦堡聖索菲亞大教堂西南入口金色馬賽克鑲嵌畫，查士丁尼與君士坦丁兩位皇帝手捧教堂與城市模型獻給聖母子。",
                credit: "聖索菲亞大教堂西南入口鑲嵌畫（約 10 世紀）· 公有領域",
                page: "https://commons.wikimedia.org/wiki/File:Hagia_Sophia_Southwestern_entrance_mosaics_2.jpg",
                zoomLabel: "放大聖索菲亞大教堂鑲嵌畫"
              },
              sources: ["metByzantium", "unescoIstanbul"]
            }
          ],
          task: {
            kind: "pair", prompt: "對照 1054 年東西教會大分裂線索，將各項特色正確歸類",
            rows: [
              ["catholic", "羅馬公教（天主教）"],
              ["orthodox", "希臘正教（東正教）"],
              ["justinian", "6 世紀拜占庭查士丁尼大帝"]
            ],
            options: [
              ["east", "分布東歐與俄羅斯、以君士坦丁堡為中心，由皇帝主導實行「政教合一」。"],
              ["hagia", "致力收復失土、編纂法典並興建聖索菲亞大教堂，開啟東羅馬盛世。"],
              ["west", "分布西歐、以羅馬為中心，尊奉羅馬教宗並與世俗王權「政教分離」。"]
            ],
            answer: ["west", "east", "hagia"],
            hint: "記住一組對照關鍵詞：西歐・羅馬・教宗・政教分離（天主教）vs 東歐・君士坦丁堡・皇帝・政教合一（東正教）。"
          },
          seal: "你已集齊基督教的三枚時光碎片：從羅馬三階段政策、中古西歐教會與政教衝突，到 1054 年東西教會大分裂。整理證據提交結論吧！",
          nextLabel: "整理證據，提交調查結論"
        }
      ],
      report: {
        reviewClues: true,
        prompt: "請結合至少兩站線索寫下結案結論：基督教在羅馬帝國如何從受迫害走向國教？西羅馬滅亡後，西歐與東羅馬的政教關係有何不同，又如何促成 1054 年的東西教會大分裂？",
        example: "西元 1 世紀耶穌創立基督教，因堅持一神信仰拒絕祭拜羅馬神明與皇帝而屢遭迫害；313 年君士坦丁頒布寬容法令使其合法化，4 世紀末狄奧多西大帝更禁多神教並將基督教定為唯一國教。476 年西羅馬滅亡後，西歐羅馬教會透過生命儀式安定社會，修道院抄錄保存古典典籍，但因「政教分離」，教宗與國王常因神職任命權爆發政教衝突（如 1076 年額我略七世與亨利四世）。反觀東羅馬（拜占庭）帝國在查士丁尼時建聖索菲亞大教堂並由皇帝採「政教合一」。雙方在教義、儀式與領導權的長期分歧，最終於 1054 年分裂為西歐的羅馬公教（天主教）與東歐的希臘正教（東正教）。",
        sources: ["fordhamMilan", "fordhamTheodosius", "fordhamGregory", "metByzantium"]
      }
    },
    {
      event: "hijra",
      kicker: "九年級上學期・第 3 課｜3-3 伊斯蘭教的創立與傳播",
      sourceIntro: "九年級世界史（第 3 課）｜伊斯蘭教：穆罕默德與 622 年希吉拉、阿拉伯帝國與巴格達歐亞非文化交流、塞爾柱與 1453 年鄂圖曼帝國改建聖索菲亞。",
      title: "伊斯蘭教",
      checked: "2026-12-02",
      poster: ["islamOpening", "islamTranscript", "夕陽金光下阿拉伯半島綠洲駱駝商隊走向沙漠石城穹頂，35mm 電影實拍情境重建。", "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"],
      subtitle: "從乾燥半島的商旅出發，如何串連歐亞非並重塑伊斯坦堡？",
      era: "西元 7–15 世紀",
      scene: "西元 7–15 世紀｜阿拉伯半島・巴格達・伊斯坦堡",
      opening: "氣候乾燥的阿拉伯半島，孕育了仰賴游牧與商隊貿易的阿拉伯人。西元 7 世紀，麥加商人穆罕默德創立信仰唯一真主阿拉的伊斯蘭教；622 年他率信徒遷往麥地那——史稱「希吉拉」（Hijra，意為「遷徙」），成為伊斯蘭曆元年。短短一個多世紀內，阿拉伯帝國橫跨西亞、北非與伊比利半島，首都巴格達更成為匯聚中國造紙術、印度數字與古希臘典籍的世界樞紐；直到 1453 年鄂圖曼帝國攻陷君士坦丁堡，連聖索菲亞大教堂也添上了四座喚拜塔。啟動三個座標，解開這場跨洲文明傳奇。",
      bridge: "回想第 3 課開頭的提問：「為什麼今日土耳其伊斯坦堡能同時看見聖索菲亞大教堂與藍色清真寺？」透過三站調查，你將從 7 世紀麥加一路追到 1453 年博斯普魯斯海峽，親手拼出完整答案。",
      method: "連結地理環境與信仰擴展，並從器物與建築追查歐亞非文化交流",
      insight: "伊斯蘭教意為「順服」，強調唯一真主阿拉與信徒平等，不得隨意翻譯《古蘭經》促成阿拉伯文流通；8 世紀阿拉伯帝國橫跨三洲並於 751 年怛羅斯之役後西傳造紙術，巴格達以支票、星盤、印度數字與希臘譯典推動歐亞非文化交流；11 世紀塞爾柱人入主引發十字軍東征，1453 年鄂圖曼土耳其人滅東羅馬並改建聖索菲亞為清真寺，見證兩大文明在伊斯坦堡的交會。",
      cue: "先走進西元 7 世紀阿拉伯半島的商隊驛站，檢視麥加商旅、古蘭經書法與跨洲地圖。",
      steps: [
        {
          id: "hijra-origins", label: "追查創教、希吉拉與帝國", fragment: "創教與希吉拉", year: "西元 7–8 世紀", place: "阿拉伯半島・麥加與麥地那",
          title: "穆罕默德為何遷往麥地那？《古蘭經》如何凝聚跨洲世界？",
          lead: "你走進沙漠夕陽映照的阿拉伯商隊石造驛站。依序點選左側的駱駝駝囊與香料袋、中央木架上的阿拉伯文書法經典，以及右側展平的跨三洲地圖與銀幣。",
          investigation: {
            media: "islamOrigins",
            alt: "7 世紀阿拉伯商隊驛站情境重建：左側石拱旁堆著駱駝皮囊、編織毯與香料麻袋，中央胡桃木經架攤開阿拉伯文書法羊皮經卷與蘆葦筆，右側石台展平橫跨西亞北非伊比利半島的羊皮地圖與銀幣。",
            caption: "阿拉伯半島商隊社會、《古蘭經》與阿拉伯帝國情境重建",
            points: [
              {clue: "islam-mecca", label: "麥加商隊", x: 20, y: 74},
              {clue: "islam-quran", label: "古蘭經文", x: 52, y: 46},
              {clue: "islam-empire", label: "阿拉伯帝國", x: 82, y: 72}
            ]
          },
          clues: [
            {
              id: "islam-mecca", title: "左側商隊行囊｜乾燥半島、商旅背景與 622 年「希吉拉」（遷徙）",
              excerpt: ["zh-Hant", "阿拉伯半島氣候乾燥，居民多從事游牧或長途商隊貿易。西元 7 世紀初（610 年），麥加商人穆罕默德創立「伊斯蘭教」（意為「順服」），信奉唯一真主阿拉、反對多神偶像崇拜，信徒稱為「穆斯林」。因反對多神朝聖影響麥加貴族利益而遭排擠，穆罕默德於 622 年率領信徒遷往麥地那，這段歷史稱為「希吉拉」（Hijra，意為「遷徙」），後世便以 622 年作為「伊斯蘭曆元年」。", "創教與希吉拉 · 依課本第 116 頁整理"],
              note: "記住這個專詞：「希吉拉（Hijra）」就是「遷徙」的意思。622 年遷往麥地那不是退卻，而是讓穆斯林建立起團結的新共同體，並以此為基地重返麥加、統一阿拉伯半島。",
              sources: ["metIslamBirth"]
            },
            {
              id: "islam-quran", title: "中央木經架｜《古蘭經》與成為共通語言的阿拉伯文",
              excerpt: ["zh-Hant", "伊斯蘭教經典《古蘭經》記載阿拉透過穆罕默德傳達的啟示。由於教義規定《古蘭經》原文神聖、不得隨意翻譯，各地信徒研讀經典皆須學習阿拉伯文，使阿拉伯文成為橫跨廣大地區的共通語文。", "經典與語言 · 大都會博物館與課本第 116 頁"],
              note: "點選下方大都會藝術博物館藏 9–10 世紀《藍色古蘭經》散頁放大細看：在深靛藍染羊皮紙上以金泥寫就的幾何庫法體書法，展現了伊斯蘭世界高度發展的書法藝術。",
              image: {
                media: "islamQuranMs",
                alt: "大都會藝術博物館藏 9–10 世紀《藍色古蘭經》書頁，深藍羊皮紙上以金字書寫古阿拉伯庫法體經文。",
                credit: "大都會藝術博物館藏《藍色古蘭經》散頁（約 9–10 世紀）· Wikimedia Commons CC BY 2.5",
                page: "https://commons.wikimedia.org/wiki/File:Folio_Blue_Quran_Met_2004.88.jpg",
                zoomLabel: "放大《藍色古蘭經》金字書法"
              },
              sources: ["metIslamBirth"]
            },
            {
              id: "islam-empire", title: "右側羊皮地圖｜8 世紀橫跨歐亞非與 751 年造紙術西傳",
              excerpt: ["zh-Hant", "穆罕默德去世後，阿拉伯人透過軍事擴張與寬容納稅政策迅速壯大。西元 8 世紀，阿拉伯帝國版圖已橫跨西亞、北非至歐洲伊比利半島；西元 751 年更在中亞怛羅斯與中國唐朝交戰，使中國的造紙術隨工匠傳入伊斯蘭世界，進而傳往歐洲。", "跨洲帝國 · 依課本第 116–117 頁整理"],
              note: "由於帝國同時連接東亞絲路、印度洋航道與地中海沿岸，伊斯蘭商旅與學者自然成為歐亞非知識交流的關鍵橋梁。",
              sources: ["metIslamBirth"]
            }
          ],
          task: {
            kind: "choice", pick: 2,
            prompt: "閱讀商隊驛站的三份線索，哪兩項判斷正確說明早期伊斯蘭教的發展？",
            options: [
              ["hijra", "穆罕默德於 622 年率信徒由麥加遷往麥地那，史稱「希吉拉」（Hijra，意為「遷徙」），這一年成為伊斯蘭曆元年。"],
              ["poly", "伊斯蘭教主張多神崇拜，並鼓勵把《古蘭經》自由改寫為各地不同神話。"],
              ["arabic", "因《古蘭經》原則上不隨意翻譯，各地信徒學習原文，使阿拉伯文成為跨區共通語言。"],
              ["small", "阿拉伯帝國始終只局限於阿拉伯半島沙漠內，從未跨出西亞。"]
            ],
            answer: ["hijra", "arabic"],
            hint: "核對 622 年希吉拉的紀年意義，以及《古蘭經》原文與阿拉伯文流通之間的因果關係。"
          },
          seal: "你已查清伊斯蘭教的起源、622 年希吉拉與阿拉伯帝國版圖。接下來前往 9 世紀的巴格達智慧學苑與市集，檢驗伊斯蘭文明如何成為歐亞非知識大熔爐。",
          nextLabel: "前往巴格達查驗歐亞非交流"
        },
        {
          id: "hijra-exchange", label: "查驗巴格達文化與貿易交流", fragment: "三洲交流", year: "西元 8–10 世紀", place: "阿拉伯帝國・巴格達",
          title: "巴格達如何把中國、印度與古希臘羅馬的知識串聯起來？",
          lead: "你來到俯瞰底格里斯河與椰棗林的巴格達書房。依序點選左側的手工紙、指南針與支票卷軸、中央的黃銅星盤與數字書頁，以及右側的希臘譯本與銅油燈。",
          investigation: {
            media: "islamExchange",
            alt: "9 世紀巴格達書房與露台情境重建：左側木桌擺著手工麻紙、水浮磁針羅盤碗與蓋印羊皮支票，中央擺放精雕黃銅星盤與翻開的幾何數字書頁，右側疊著皮面希臘羅馬譯典與點亮的雕花銅油燈。",
            caption: "9 世紀巴格達商業貿易與歐亞非學術交流情境重建",
            points: [
              {clue: "exchange-trade", label: "紙張指南針", x: 20, y: 74},
              {clue: "exchange-science", label: "星盤數字", x: 52, y: 44},
              {clue: "exchange-classics", label: "譯書與故事", x: 82, y: 74}
            ]
          },
          clues: [
            {
              id: "exchange-trade", title: "左側器物｜巴格達貿易樞紐、支票與中國技術西傳",
              excerpt: ["zh-Hant", "帝國首都巴格達位居歐、亞、非三洲交通樞紐，各國商船與駝隊雲集。為了避免長途攜帶大量金銀幣的風險，伊斯蘭商人廣泛使用「支票」進行跨地匯兌；中國的造紙術與指南針也經由伊斯蘭世界陸續傳入歐洲。", "商業與技術 · 依課本第 117 頁整理"],
              note: "英文裡的「cheque / check（支票）」一詞，語源正是來自阿拉伯文的「sakk」！紙張與支票一起大幅降低了遠距商業與書籍傳播的成本。",
              sources: ["metIslamScience"]
            },
            {
              id: "exchange-science", title: "中央星盤與書頁｜融合「印度數字」與先進天文數學",
              excerpt: ["zh-Hant", "伊斯蘭學者吸收並改良古印度發明的十進位數字（包含 0 的概念），後來再傳往歐洲，因此今日世人習慣稱為「阿拉伯數字」。同時，伊斯蘭天文學家精製星盤觀測星象、測定禮拜方向與航海緯度，在數學（代數）與醫學上皆領先當時歐洲。", "科技融合 · 大都會博物館與課本第 117 頁"],
              note: "點選下方大都會博物館藏 1291 年黃銅星盤真品（CC0 典藏）放大觀察：星盤表面刻滿精密星圖與高度刻度，堪稱中古時代隨身攜帶的「類比天文計算機」。",
              image: {
                media: "islamAstrolabe",
                alt: "大都會藝術博物館藏 1291 年精雕黃銅星盤，刻有精密阿拉伯文星位與天文刻度。",
                credit: "大都會藝術博物館藏 1291 年伊斯蘭黃銅星盤（444408）· CC0 公有領域",
                page: "https://www.metmuseum.org/art/collection/search/444408",
                zoomLabel: "放大 1291 年黃銅星盤"
              },
              sources: ["metAstrolabe", "metIslamScience"]
            },
            {
              id: "exchange-classics", title: "右側譯典與油燈｜翻譯古希臘羅馬典籍與《天方夜譚》",
              excerpt: ["zh-Hant", "當中古西歐許多古希臘哲學與科學著作散佚時，巴格達學者將亞里斯多德、托勒密與歐幾里得等希臘羅馬典籍大量譯為阿拉伯文並加以注釋研究，日後再經由十字軍與西班牙譯回拉丁文，直接滋養了歐洲文藝復興；融合西亞、印度與波斯民間傳說的《天方夜譚》（《一千零一夜》）更風靡全球。", "文化橋梁 · 依課本第 117 頁整理"],
              note: "從造紙術、印度數字到古希臘哲學，巴格達不只是單純「搬運」知識，而是把不同文明的成果消化整合後再推向世界。",
              sources: ["metIslamScience"]
            }
          ],
          task: {
            kind: "pair", prompt: "對照巴格達書房三組文物，配對伊斯蘭世界連結歐亞非的具體貢獻",
            rows: [
              ["china", "來自東亞中國的技術"],
              ["india", "吸收自古印度的數學"],
              ["greece", "保存並發揚的古希臘羅馬與故事"]
            ],
            options: [
              ["numeral", "改良推廣含零的十進位「印度數字」，傳入歐洲後被稱阿拉伯數字。"],
              ["paper", "將造紙術與指南針西傳歐洲，並配合「支票」活絡歐亞非遠距商貿。"],
              ["books", "大量翻譯注釋希臘羅馬典籍助日後文藝復興，並寫成《天方夜譚》。"]
            ],
            answer: ["paper", "numeral", "books"],
            hint: "分別找出哪一項源自中國（紙與指南針）、哪一項源自印度（十進位數字），以及哪一項連結希臘羅馬典籍與《天方夜譚》。"
          },
          seal: "巴格達展現了伊斯蘭文明兼容並蓄的黃金時代。最後一站，我們把座標調往 15 世紀的博斯普魯斯海峽，解開伊斯坦堡聖索菲亞大教堂與四座喚拜塔的歷史之謎！",
          nextLabel: "前往伊斯坦堡解開千年地景之謎"
        },
        {
          id: "hijra-empires", label: "解開伊斯坦堡的千年地景", fragment: "跨洲帝國與伊斯坦堡", year: "11–15 世紀（1453 年）", place: "西亞・君士坦丁堡（伊斯坦堡）",
          title: "從塞爾柱到 1453 年鄂圖曼帝國，聖索菲亞為何添上四座喚拜塔？",
          lead: "你站在 15 世紀俯瞰博斯普魯斯海峽的石造露台。依序點選左側的塞爾柱青磚與商道圖、中央的 1453 年青銅大砲模型與海灣圖，以及右上方遠眺的聖索菲亞大教堂與四座喚拜塔。",
          investigation: {
            media: "islamEmpires",
            alt: "15 世紀俯瞰博斯普魯斯海峽的石露台情境重建：左側放著塞爾柱藍綠雕花石磚與安納托利亞地圖，中央是青銅火砲模型與金角灣羊皮海圖，右上方遠眺夕陽下帶有巨大圓頂與四座細長喚拜塔的伊斯坦堡聖索菲亞。",
            caption: "塞爾柱、1453 年鄂圖曼攻陷君士坦丁堡與伊斯坦堡地景情境重建",
            points: [
              {clue: "empire-seljuk", label: "塞爾柱磚", x: 20, y: 72},
              {clue: "empire-1453", label: "君士坦丁堡", x: 52, y: 46},
              {clue: "empire-istanbul", label: "四座喚拜塔", x: 80, y: 26}
            ]
          },
          clues: [
            {
              id: "empire-seljuk", title: "左側青磚與地圖｜11 世紀塞爾柱土耳其人崛起與十字軍東征",
              excerpt: ["zh-Hant", "西元 11 世紀，信奉伊斯蘭教的塞爾柱土耳其人進入西亞，逐步取代阿拉伯帝國的政治主導地位，並向東羅馬帝國領土推進、控制耶路撒冷朝聖通道，間接引發了 11 至 13 世紀的「十字軍東征」。", "塞爾柱崛起 · 依課本第 118 頁整理"],
              note: "請注意歷史主體的轉換：伊斯蘭世界並非只有阿拉伯人，11 世紀後改信伊斯蘭教的突厥（土耳其）民族成為西亞新主力。",
              sources: ["unescoIstanbul"]
            },
            {
              id: "empire-1453", title: "中央大砲與金角灣圖｜1453 年鄂圖曼帝國滅亡東羅馬",
              excerpt: ["zh-Hant", "14 世紀興起於小亞細亞的鄂圖曼土耳其人不斷擴張，於西元 1453 年動用巨型火砲攻陷東羅馬首都君士坦丁堡，正式滅亡延續千年的東羅馬（拜占庭）帝國，隨後建立橫跨歐、亞、非三洲的鄂圖曼帝國，掌控歐亞陸海要道。", "1453 年轉折 · 聯合國教科文組織與課本第 118 頁"],
              note: "1453 年不只是東羅馬的終點，鄂圖曼帝國控制東地中海貿易後，也促使西歐國家積極尋找通往亞洲的新航路，開啟後來的地理大發現。",
              sources: ["unescoIstanbul"]
            },
            {
              id: "empire-istanbul", title: "右上方遠眺｜伊斯坦堡地景：從大教堂改建清真寺的文明交會",
              excerpt: ["zh-Hant", "鄂圖曼帝國定都伊斯坦堡（原君士坦丁堡）後，將 6 世紀拜占庭查士丁尼興建的聖索菲亞大教堂改建為清真寺，在圓頂四周陸續增建四座細長「喚拜塔」，並於對面興建藍色清真寺。這正是本課開頭提問的答案：同一座城市先後成為東羅馬基督教與鄂圖曼伊斯蘭帝國的首都，留下層層疊加的宗教建築見證。", "文明交會 · 聯合國教科文組織與課本第 108–109、118 頁"],
              note: "點選下方伊斯坦堡聖索菲亞實景照片放大觀察：中央壯觀的拜占庭半圓大穹頂，與四角高聳的伊斯蘭喚拜塔同框矗立，一眼就看懂歐亞千年政權與宗教的交替！",
              image: {
                media: "islamHagiaSophia",
                alt: "土耳其伊斯坦堡聖索菲亞實景照片，中央為拜占庭大圓頂，四周矗立四座鄂圖曼時期增建的喚拜塔。",
                credit: "伊斯坦堡聖索菲亞（UNESCO 世界遺產）· Wikimedia Commons CC BY-SA 3.0",
                page: "https://commons.wikimedia.org/wiki/File:Hagia_Sophia_Mars_2013.jpg",
                zoomLabel: "放大伊斯坦堡聖索菲亞實景"
              },
              sources: ["unescoIstanbul", "metByzantium"]
            }
          ],
          task: {
            kind: "order", prompt: "依時間先後，排列伊斯蘭世界從創教到改建聖索菲亞的四個歷史轉折",
            options: [
              ["seljuk", "11 世紀塞爾柱土耳其人入主西亞，引發 11–13 世紀十字軍東征"],
              ["muhammad", "西元 7 世紀穆罕默德創教並於 622 年希吉拉遷往麥地那"],
              ["ottoman", "1453 年鄂圖曼帝國攻陷君士坦丁堡滅東羅馬，將聖索菲亞改建為清真寺"],
              ["baghdad", "西元 8 世紀阿拉伯帝國橫跨三洲，巴格達成為歐亞非貿易與翻譯樞紐"]
            ],
            answer: ["muhammad", "baghdad", "seljuk", "ottoman"],
            hint: "按「7 世紀創教希吉拉 → 8 世紀阿拉伯帝國與巴格達 → 11 世紀塞爾柱 → 1453 年鄂圖曼滅東羅馬」依序排開。"
          },
          seal: "你已集齊伊斯蘭教的三枚時光碎片，也成功解開第 3 課開頭伊斯坦堡的千年地景之謎！整理證據提交調查結論吧！",
          nextLabel: "整理證據，提交調查結論"
        }
      ],
      report: {
        reviewClues: true,
        prompt: "請結合至少兩站線索寫下結案結論：伊斯蘭教如何從阿拉伯半島擴展並促進歐亞非交流？又為何今日伊斯坦堡的聖索菲亞同時保留了拜占庭大圓頂與四座伊斯蘭喚拜塔？",
        example: "西元 7 世紀穆罕默德在乾燥的阿拉伯半島創立信奉唯一真主阿拉的伊斯蘭教，622 年遷往麥地那（希吉拉）成為伊斯蘭曆元年；因《古蘭經》不隨意翻譯，阿拉伯文成為跨區共通語言。8 世紀阿拉伯帝國橫跨西亞、北非與伊比利半島，首都巴格達以支票活絡三洲貿易，西傳中國造紙術與指南針，改良印度數字（後稱阿拉伯數字），並翻譯保存古希臘羅馬典籍與創作《天方夜譚》。11 世紀塞爾柱土耳其人入主西亞引發十字軍東征；1453 年鄂圖曼帝國攻陷君士坦丁堡滅亡東羅馬，定都伊斯坦堡並將原本拜占庭的聖索菲亞大教堂改建為清真寺、增建四座喚拜塔，使這座城市成為基督教與伊斯蘭教千年交會的活歷史。",
        sources: ["metIslamBirth", "metAstrolabe", "metIslamScience", "unescoIstanbul"]
      }
    },
    {
      event: "caribbean-1492",
      kicker: "九年級上學期・第 4 課｜4-2 近代歐洲的海外擴張與 4-3 多元世界",
      sourceIntro: "九年級世界史（第 4 課）｜大航海時代與多元世界：葡西新航路與哥倫布神話思辨、美洲古文明與物種白銀交換、東印度公司、蒙兀兒帝國與澳洲原住民衝擊。",
      title: "大航海時代",
      checked: "2026-12-02",
      poster: ["discoveryOpening", "discoveryTranscript", "1492 年晨曦中的加勒比海灣，三艘伊比利帆船停泊近海，沙灘上停放原住民獨木舟，35mm 電影實拍情境重建。", "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"],
      subtitle: "新航路與海外殖民，如何重塑美洲、亞洲與澳洲的多元世界？",
      era: "西元 15–18 世紀",
      scene: "1492–18 世紀｜大西洋・美洲・巴達維亞・印度・澳洲",
      opening: "中古後期，歐洲人對亞洲香料與絲綢需求激增，但東西方貿易長期被鄂圖曼帝國與義大利商人控制。15 世紀起，葡萄牙與西班牙在王室支持下開闢新航路，使歐洲重心由地中海轉移至大西洋。然而，同一場跨洋接觸對不同人群的意義截然不同：美洲的馬雅、阿茲提克與印加文明遭到摧毀，作物與白銀串聯全球卻也帶來瘟疫與黑奴貿易；在亞洲與澳洲，荷、英東印度公司與殖民統治同樣深刻改寫當地命運。啟動三個座標，用多元視角追查這場改變世界的航程。",
      bridge: "第 4 課開頭問：「18 世紀的巴達維亞看起來很繁榮，為什麼岸邊有許多船隻？」課末〈你聽過「哥倫布神話」嗎？〉更提醒我們追問「是誰的觀點」。透過三站調查，你將把歐洲探險動機、美洲兩岸衝擊，以及東南亞、南亞與澳洲的全球貿易網一次拼齊。",
      method: "並讀航海者與原住民多重視角，串聯新航路、物種白銀交換與東印度公司",
      insight: "15–17 世紀大航海時代由尋找亞洲香料的經濟動機與王室資助推動（狄亞士、達伽馬、哥倫布、麥哲倫）；歐洲勢力進入美洲後摧毀阿茲提克與印加帝國，促成番薯／玉米／馬鈴薯與白銀全球流通，卻也因傳染病、強迫採礦與黑奴販運重創原住民與非洲社會；在亞洲與澳洲，荷蘭與英國東印度公司以巴達維亞、印度為據點競逐貿易並逐步殖民，18 世紀後期英國占領澳洲亦造成當地原住民人口與文化銳減。",
      cue: "先走進 15 世紀末的里斯本航海檔案石台，檢視香料貿易動機、葡西新航路與「哥倫布神話」史料。",
      steps: [
        {
          id: "caribbean-1492-voyages", label: "追蹤葡西新航路與神話思辨", fragment: "新航路", year: "西元 1488–1522 年", place: "伊比利半島・大西洋・印度洋",
          title: "歐洲人為何急著開闢新航路？又該如何看待 1492 年的「發現」？",
          lead: "你站在俯瞰大西洋港灣的里斯本石造檔案台前。依序點選左側的香料與絲綢、中央的海圖與帆船模型，以及右側並排的兩本航海紀錄，釐清大航海時代的起點與視角。",
          investigation: {
            media: "discoveryVoyages",
            alt: "15 世紀末里斯本石造航海檔案台情境重建：左側擺著亞洲絲綢捲、丁香與胡椒陶罐及地中海貿易卷軸，中央是黃銅星盤、木製卡拉維爾帆船模型與攤開的大西洋好望角海圖，右側是兩本對照的皮面航海日誌與指南針，窗外海灣帆影點點。",
            caption: "15 世紀末伊比利半島新航路檔案台情境重建",
            points: [
              {clue: "voyage-motive", label: "香料與動機", x: 18, y: 74},
              {clue: "voyage-routes", label: "葡西新航路", x: 52, y: 48},
              {clue: "voyage-myth", label: "哥倫布神話", x: 84, y: 74}
            ]
          },
          clues: [
            {
              id: "voyage-motive", title: "左側香料罐與絲綢｜尋找東方香料與王室支持",
              excerpt: ["zh-Hant", "中古後期，歐洲人對亞洲的香料、絲綢等奢侈品需求大增，但傳統東西方貿易路線被鄂圖曼人與義大利商人居間控制，價格高昂。15 至 17 世紀，在航海技術進步（羅盤、星盤、帆船改良）與各國王室支持下，歐洲人展開海上探險，史稱「大航海時代」。", "探險背景 · 依課本第 126 頁整理"],
              note: "點選下方葡萄牙里斯本「發現者紀念碑」實景照放大觀察：站在船首最前方的人物就是大力資助航海學校與探險的葡萄牙亨利王子，使葡萄牙成為最早開闢新航路的國家。",
              image: {
                media: "discoveryMonument",
                alt: "葡萄牙里斯本貝倫區的「發現者紀念碑」實景照片，呈現巨型帆船船首與亨利王子等航海家石雕。",
                credit: "葡萄牙里斯本發現者紀念碑 · Wikimedia Commons CC BY-SA 4.0",
                page: "https://commons.wikimedia.org/wiki/File:Belem_-_Padrao_dos_Descobrimentos.jpg",
                zoomLabel: "放大里斯本發現者紀念碑"
              },
              sources: ["loc1492"]
            },
            {
              id: "voyage-routes", title: "中央海圖與帆船｜葡萄牙向東、西班牙向西的四大航程",
              excerpt: ["zh-Hant", "葡萄牙主打「向東」繞行非洲：1488 年狄亞士發現非洲南端好望角，1498 年達伽馬繞過好望角抵達印度。西班牙主打「向西」橫渡大西洋：1492 年哥倫布抵達美洲（巴哈馬、海地一帶），1519–1522 年麥哲倫船隊繞過南美洲、橫渡太平洋完成繞行世界一周。歐洲歷史重心從此由地中海逐漸轉移至大西洋。", "主要航線 · 依課本第 126–127 頁整理"],
              note: "請分清楚路線與國家：向東找印度＝葡萄牙（狄亞士、達伽馬）；向西找亞洲卻遇到美洲＝西班牙（哥倫布、麥哲倫船隊）。",
              sources: ["loc1492"]
            },
            {
              id: "voyage-myth", title: "右側對照日誌｜拆解「哥倫布神話」與兩岸視角",
              excerpt: ["zh-Hant", "哥倫布始終以為自己抵達了印度，因此稱當地人為「印第安人」。現代史學研究指出，舊教科書常塑造「只有哥倫布相信地球是圓的、發現無人新大陸」的神話；事實上，1492 年大西洋兩岸多數人已知地球是圓的，泰諾人等美洲原住民早已世代居住於此，且哥倫布一行人在海地更涉及強制納貢與奴役暴行。因此近年美國多地將「哥倫布日」改為「原住民日」。", "多重視角 · 課本第 128、134–135 頁探究活動"],
              note: "判斷「發現」一詞要問「對誰而言」：對歐洲航海者是第一次抵達，對泰諾人與美洲原住民則是外來殖民者登岸的開端。",
              sources: ["loc1492", "locTaino"]
            }
          ],
          task: {
            kind: "pair", prompt: "對照海圖線索，將 15–16 世紀葡西探險行動與其歷史成果正確配對",
            rows: [
              ["portugal", "葡萄牙向東航行（狄亞士、達伽馬）"],
              ["columbus", "1492 年西班牙資助哥倫布向西航行"],
              ["magellan", "1519–1522 年西班牙麥哲倫船隊"]
            ],
            options: [
              ["globe", "繞過南美洲並橫渡太平洋，完成人類史上首次繞行世界一周的航程。"],
              ["india", "先發現非洲南端好望角，再繞過好望角成功抵達印度，開通東方海路。"],
              ["america", "橫渡大西洋抵達美洲加勒比海島嶼，誤以為來到印度並開啟歐洲移墾與殖民。"]
            ],
            answer: ["india", "america", "globe"],
            hint: "把「葡萄牙向東繞好望角抵印度」、「1492 哥倫布抵美洲」與「麥哲倫船隊繞行世界一周」一一對應。"
          },
          seal: "你已掌握葡西新航路與「哥倫布神話」的多重視角。接下來跨越大西洋來到 16 世紀的美洲港口石桌，檢驗美洲原本的古文明，以及作物、白銀與疾病如何劇烈改變兩岸。",
          nextLabel: "跨越大西洋檢驗美洲與大交換"
        },
        {
          id: "caribbean-1492-americas", label: "檢驗美洲古文明與大交換", fragment: "物種與衝擊", year: "西元 16 世紀", place: "中南美洲・加勒比海與波托西",
          title: "歐洲殖民進入美洲後，帶來了哪些全球交換與沉重代價？",
          lead: "你來到 16 世紀大西洋岸港口的檢驗石桌。依序點選左側的美洲石刻與巨石砌塊、中央裝滿番薯玉米與小麥的竹籃，以及右側的白銀錠、鐵器與藥瓶，完整盤點正反影響。",
          investigation: {
            media: "discoveryAmericas",
            alt: "16 世紀跨大西洋港口檔案石桌情境重建：左側立著雕有阿茲提克太陽曆的圓形石盤與緊密拼接的安地斯花崗岩磚塊，中央竹籃盛滿玉米、馬鈴薯、番薯、辣椒與可可豆並對照小麥與甘蔗，右側堆著玻利維亞白銀條、鐵製採礦工具、天秤與深色玻璃藥瓶。",
            caption: "美洲古文明、跨洋物種交換與白銀貿易情境重建",
            points: [
              {clue: "americas-civ", label: "美洲古文明", x: 18, y: 72},
              {clue: "americas-crops", label: "大交換作物", x: 52, y: 46},
              {clue: "americas-silver", label: "白銀與奴役", x: 84, y: 72}
            ]
          },
          clues: [
            {
              id: "americas-civ", title: "左側石曆與石塊｜馬雅、阿茲提克與印加三大古文明",
              excerpt: ["zh-Hant", "哥倫布抵達前，美洲原住民早已發展出高度發達的馬雅（祭祀金字塔與曆法科學）、阿茲提克（太陽石曆）與印加（秘魯安地斯山脈馬丘比丘，牆面石塊緊密拼接）等印第安古文明。16 世紀時，阿茲提克與印加帝國遭西班牙武力摧毀；此後葡萄牙殖民巴西，中南美洲其餘多數地區由西班牙占領。", "古文明衝擊 · 聯合國教科文組織與課本第 127–128 頁"],
              note: "點選下方秘魯馬丘比丘世界遺產實景照放大檢視：這座建於安地斯高山稜線上的印加貴族城址，不使用灰漿就能讓巨石緊密相扣，展現了美洲古文明驚人的工程實力。",
              image: {
                media: "discoveryMachuPicchu",
                alt: "位於秘魯安地斯山脈高處的印加帝國馬丘比丘遺址全景照片，層層石造梯田與緊密堆砌的建築群依山而建。",
                credit: "秘魯馬丘比丘歷史保護區（UNESCO 世界遺產）· Wikimedia Commons CC BY-SA 2.0",
                page: "https://commons.wikimedia.org/wiki/File:Machu_Picchu,_Peru.jpg",
                zoomLabel: "放大秘魯馬丘比丘遺址"
              },
              sources: ["unescoMachuPicchu", "locTaino"]
            },
            {
              id: "americas-crops", title: "中央作物籃｜雙向「物種交換」養活全球人口",
              excerpt: ["zh-Hant", "大航海時代開啟史無前例的跨洲物種交換：原本產於美洲的番薯、玉米、馬鈴薯、辣椒、可可豆與菸草傳播到歐、亞、非各地（16 世紀明朝時番薯、玉米與馬鈴薯即傳入中國），耐旱高產的特性大幅養活世界人口；相對地，歐亞非的小麥、甘蔗、咖啡、香蕉與牛、馬也傳入美洲，徹底改變全球飲食與農業景觀。", "物種交換 · 依課本第 123、129 頁示意圖整理"],
              note: "想想你今天的午餐——番茄炒蛋、玉米濃湯、烤番薯、薯條、辣椒、巧克力，若沒有 16 世紀的物種大交換，歐亞非原本通通沒有這些食材！",
              sources: ["loc1492"]
            },
            {
              id: "americas-silver", title: "右側銀條與藥瓶｜白銀貿易時代、傳染病與黑奴販運",
              excerpt: ["zh-Hant", "1545 年西班牙在今玻利維亞發現豐富銀礦並強制徵召原住民開採，大批白銀流入歐亞，開啟「白銀貿易時代」。然而，殖民者帶來的天花、麻疹、瘧疾等傳染病與殘酷奴役，導致美洲原住民人口急遽死亡、原有語言文化遭受重創；為了彌補勞力缺口，歐洲人又將大批非洲黑人販運至美洲成為奴隸，徹底改變美洲的人口結構。", "殖民代價 · 依課本第 129 頁整理"],
              note: "全球化交流的另一面往往伴隨沉重權力不平等：同一條航線同時運出了高產作物與白銀，也帶來了瘟疫、土地剝奪與跨大西洋黑奴貿易。",
              sources: ["locTaino", "loc1492"]
            }
          ],
          task: {
            kind: "choice", pick: 2,
            prompt: "對照美洲港口的三組證據，哪兩項敘述最能兼顧交流與衝擊、正確描述歐洲進入美洲後的影響？",
            options: [
              ["exchange", "美洲的番薯、玉米、馬鈴薯傳向世界養活大量人口，中南美洲白銀大量流入歐亞開啟白銀貿易時代。"],
              ["empty", "1492 年前美洲荒蕪無人居住，歐洲人抵達後才首度出現建築與農業。"],
              ["impact", "阿茲提克與印加帝國遭西班牙摧毀，原住民因傳染病與強迫勞動大量死亡，歐洲人並販運非洲黑奴至美洲。"],
              ["brazil", "16 世紀西班牙殖民巴西，其餘中南美洲多數地區則由荷蘭全面占領。"]
            ],
            answer: ["exchange", "impact"],
            hint: "核對馬雅／阿茲提克／印加古文明是否早已存在、葡西在巴西與中南美的分工，以及物種白銀交換與疾病奴役的雙面事實。"
          },
          seal: "你已從物種、白銀與原住民處境看清大西洋兩岸的劇變。最後一站，我們把座標切往 17–18 世紀的巴達維亞港、南亞印度與澳洲，解開第 4 課開頭「巴達維亞為何船隻雲集」之謎！",
          nextLabel: "前往巴達維亞追蹤亞澳殖民貿易"
        },
        {
          id: "caribbean-1492-asia-oceania", label: "追蹤東印度公司、南亞與澳洲", fragment: "全球貿易網", year: "西元 16–19 世紀", place: "巴達維亞・印度・澳洲",
          title: "東印度公司如何重塑東南亞與南亞？英國又對澳洲造成什麼衝擊？",
          lead: "你走進 17 世紀俯瞰繁忙港灣的巴達維亞石造商館長廊。依序點選左側的香料箱與城堡模型、中央的印度棉布與泰姬瑪哈陵模型，以及右側的迴力鏢與鐵錨，完成全球最後一塊拼圖。",
          investigation: {
            media: "discoveryAsia",
            alt: "17 世紀巴達維亞香料港石造商館長廊情境重建：左側放著肉豆蔻與丁香木箱、航運帳冊與荷蘭星形城堡模型，中央擺著潔白印度棉布捲、青花茶葉罐與白色大理石洋蔥圓頂建築模型，右側是澳洲木製迴力鏢與長矛倚靠著生鏽鐵錨與南半球海圖，窗外港灣停滿歐洲帆船。",
            caption: "巴達維亞荷蘭商館、南亞蒙兀兒與澳洲殖民衝擊情境重建",
            points: [
              {clue: "asia-voc", label: "荷蘭巴達維亞", x: 18, y: 74},
              {clue: "asia-mughal", label: "印度與蒙兀兒", x: 52, y: 46},
              {clue: "asia-australia", label: "澳洲原住民", x: 84, y: 74}
            ]
          },
          clues: [
            {
              id: "asia-voc", title: "左側香料箱與城堡｜荷蘭聯合東印度公司、巴達維亞與臺灣",
              excerpt: ["zh-Hant", "16 世紀起葡、西先後至亞洲競逐，17 世紀初英、荷成立集資民營、獲政府授予獨占貿易權與軍隊的「東印度公司」。1602 年成立的荷蘭聯合東印度公司（VOC）占領東南亞重要香料產區，並在爪哇島的「巴達維亞」（今雅加達）建立亞洲貿易總部，因此港邊來往商船絡繹不絕——這正是第 4 課開頭提問的答案！荷蘭人更於 1624 年轉往臺灣南部建立熱蘭遮城，將臺灣納入東亞貿易網。", "東南亞與臺灣連結 · 荷蘭國家檔案館與課本第 122–123、130 頁"],
              note: "把世界史和七年級臺灣史連起來看：當年荷蘭東印度公司在臺南收購鹿皮與蔗糖的幕後總指揮部，正是圖中這座繁榮的巴達維亞港！",
              sources: ["dutchVoc"]
            },
            {
              id: "asia-mughal", title: "中央棉布與白大理石圓頂｜蒙兀兒帝國與英屬東印度公司",
              excerpt: ["zh-Hant", "16 世紀，蒙古人後裔在印度建立信奉伊斯蘭教、中央集權的「蒙兀兒帝國」（17 世紀極盛，並建有融合波斯、印度與伊斯蘭風格的泰姬瑪哈陵）。1600 年成立的英屬東印度公司獲准在印度沿海設商館，生產棉花並收購中國茶葉與絲綢銷往歐洲；18 世紀趁蒙兀兒帝國衰弱擴大控制，19 世紀中期更由英國政府直接統治，使印度淪為英國殖民地。", "南亞轉折 · 聯合國教科文組織與課本第 130 頁"],
              note: "點選下方印度泰姬瑪哈陵實景照片放大觀察：頂端蓮花造型展現印度傳統、洋蔥式圓頂融合波斯風格、四周四座宣禮塔則體現伊斯蘭建築特色，是南亞多元文化交會的經典傑作。",
              image: {
                media: "discoveryTajMahal",
                alt: "印度阿格拉泰姬瑪哈陵白色大理石陵墓實景照片，中央為洋蔥式大圓頂與蓮花頂飾，四角矗立四座宣禮塔。",
                credit: "印度泰姬瑪哈陵（UNESCO 世界遺產）· Wikimedia Commons CC BY-SA 3.0",
                page: "https://commons.wikimedia.org/wiki/File:Taj_Mahal_in_March_2004.jpg",
                zoomLabel: "放大印度泰姬瑪哈陵"
              },
              sources: ["unescoTajMahal"]
            },
            {
              id: "asia-australia", title: "右側迴力鏢與鐵錨｜18 世紀後期英國占領澳洲與原住民衝擊",
              excerpt: ["zh-Hant", "澳洲原住民部落與語言眾多，原以採集、狩獵維生，未形成國家組織。18 世紀後期，英國占領澳洲並將其作為流放本土罪犯之地。面對澳洲原住民反抗，英國動用武力鎮壓並將原住民驅趕至荒野，加上外來傳染病蔓延，導致原住民人口銳減，許多固有語言與文化瀕臨滅絕。", "澳洲衝擊 · 澳洲國家博物館與課本第 131 頁"],
              note: "比較美洲與澳洲會發現驚人的共通模式：武力壓制、土地剝奪加上外來傳染病，讓兩大洲原住民族在歐洲殖民擴張下都承受了難以彌補的創傷。",
              sources: ["nmaAustralia"]
            }
          ],
          task: {
            kind: "pair", prompt: "對照巴達維亞長廊的三組線索，配對歐洲勢力在東南亞、南亞與澳洲的殖民發展",
            rows: [
              ["voc", "東南亞與巴達維亞（荷蘭聯合東印度公司）"],
              ["eic", "南亞印度（蒙兀兒帝國與英屬東印度公司）"],
              ["aus", "18 世紀後期澳洲（英國殖民）"]
            ],
            options: [
              ["indiaColony", "起初在蒙兀兒帝國沿海設商館貿易棉、茶、絲，後趁帝國衰弱控制並於 19 世紀由英國直接統治。"],
              ["convict", "成為英國流放本土罪犯之地，武力鎮壓與外來傳染病導致原住民人口與語言文化銳減。"],
              ["spiceHq", "占領重要香料產區並設亞洲總部於巴達維亞，商船雲集並曾於 1624 年進駐臺灣建熱蘭遮城。"]
            ],
            answer: ["spiceHq", "indiaColony", "convict"],
            hint: "分別對應「巴達維亞香料總部與臺灣熱蘭遮城」、「蒙兀兒帝國與棉茶絲貿易」以及「流放罪犯與澳洲原住民衝擊」。"
          },
          seal: "你已集齊大航海時代的三枚時光碎片：從葡西新航路與哥倫布神話、美洲物種白銀交換與原住民衝擊，到巴達維亞、蒙兀兒印度與澳洲的全球版圖。整理證據提交結論吧！",
          nextLabel: "整理證據，提交調查結論"
        }
      ],
      report: {
        reviewClues: true,
        prompt: "請結合至少兩站線索寫下結案結論：15 世紀歐洲人為何展開大航海時代？這場海外擴張又如何同時帶來「全球物種與白銀貿易交流」以及「對美洲、亞洲與澳洲的殖民衝擊」？",
        example: "中古後期歐洲對亞洲香料與絲綢需求大增，卻受鄂圖曼人與義大利商人控制，促成葡萄牙（狄亞士抵好望角、達伽馬抵印度）與西班牙（1492 年哥倫布抵美洲、麥哲倫船隊環球一周）開闢新航路，歐洲重心轉向大西洋。海外擴張促成全球交流：美洲番薯、玉米、馬鈴薯傳遍歐亞非養活大量人口，美洲白銀流入歐亞開啟白銀貿易時代；但同時西班牙摧毀阿茲提克與印加帝國，外來傳染病與強迫採礦造成美洲原住民大量死亡，歐洲人更販運非洲黑奴改變美洲人口結構。在亞澳方面，荷蘭聯合東印度公司以巴達維亞為總部壟斷香料並進駐臺灣，英屬東印度公司趁蒙兀兒帝國衰弱控制印度，18 世紀後期英國占領澳洲流放罪犯，也使澳洲原住民人口與文化瀕臨滅絕。",
        sources: ["loc1492", "locTaino", "unescoMachuPicchu", "unescoTajMahal", "dutchVoc", "nmaAustralia"]
      }
    },
    {
      event: "qin-unification",
      kicker: "八年級上學期・第 1 課｜1-1 從封建到帝國",
      sourceIntro: "八年級東亞史（第 1 課）｜從封建到帝國：商代殷墟甲骨文與西周封建宗法禮樂、東周商鞅變法與私人講學、西元前 221 年秦代郡縣中央集權與統一文字貨幣度量衡。",
      title: "從封建到帝國",
      checked: "2026-12-29",
      film: ["qinVideo", "qinPoster", "qinTranscript"],
      filmCaption: "〈從封建到帝國〉35mm 真人實拍歷史開場影片（960×540・約 39.5 秒｜商周封建禮樂、東周商鞅變法與講學、秦統一天下郡縣集權與標準化，附年代資訊卡與同詞繁中字幕）。",
      subtitle: "從西周分封諸侯到秦始皇郡縣集權，統治方式經歷了什麼巨變？",
      era: "約西元前 17 世紀–前 206 年",
      scene: "商周至西元前 221 年｜中國・殷墟、鎬京與咸陽",
      opening: "距今三千多年前，商人在黃河流域建國並留下殷墟甲骨文，標誌中國進入有文字的歷史時代。周人滅商建立西周後，靠著「封建」「宗法」與「禮樂」維繫貴族統治；然而東周王室衰微、諸侯國激戰，秦國透過商鞅變法富國強兵，私人講學更讓平民得以讀書參政。西元前 221 年，秦始皇統一天下，廢除封建、全面推行由中央直接任免官吏的「郡縣制」，並統一文字、貨幣與度量衡。啟動三個座標，追查中央集權帝國如何成形。",
      bridge: "第 1 課扉頁問：「秦始皇陵兵馬俑坑動員七十萬人力，背後反映什麼國家力量？」第 1-1 節更要比較「封建」與「郡縣」的根本差別。透過三站調查，你將從甲骨青銅器一路追到咸陽市場的量器與半兩錢。",
      method: "比較封建與郡縣的權力來源，再從器物標準檢驗中央集權如何落實日常",
      insight: "西周以血緣宗法、分封世襲諸侯與禮樂間接統治地方；東周秩序瓦解後，各國變法（商鞅按軍功授爵、編列戶籍）與私人講學（孔子有教無類）打破貴族壟斷；前 221 年秦始皇廢封建改行郡縣制，由皇帝直接任免郡守縣令，並統一文字、半兩錢、車軌與度量衡，雖因暴政速亡，但中央集權體制為漢代與後世長期沿襲。",
      cue: "先走進東周的木造學堂與檔案庭院，比對商周甲骨禮器、商鞅竹簡法令與民間講學場景。",
      steps: [
        {
          id: "qin-feudal", label: "拆解封建秩序與東周劇變", fragment: "封建與變法", year: "商朝至東周（前 17–前 3 世紀）", place: "黃河流域・殷墟、鎬京與各諸侯國",
          title: "西周如何靠封建維繫秩序？東周又為何出現商鞅變法與平民講學？",
          lead: "你走進東周時期的木造庭院。依序點選左側的商代龜甲與青銅鼎、中央的秦律竹簡與鐵犁，以及右側庭院裡授課的老師與平民學生，追查社會如何鬆動。",
          investigation: {
            media: "qinFeudal",
            alt: "東周木造庭院檔案桌情境重建：左側擺著刻辭甲骨龜甲與西周青銅鼎，中央桌上攤開麻繩編聯的法典竹簡與鐵犁，右側庭院柏樹下老儒向坐著的平民學生講學。",
            caption: "商周甲骨禮器、東周商鞅變法與私人講學情境重建",
            points: [
              {clue: "feudal-zhou", label: "甲骨與封建", x: 18, y: 74},
              {clue: "feudal-shangyang", label: "商鞅變法", x: 52, y: 74},
              {clue: "feudal-education", label: "私人講學", x: 78, y: 44}
            ]
          },
          clues: [
            {
              id: "feudal-zhou", title: "左側甲骨與青銅鼎｜商代歷史時代與西周封建、宗法、禮樂",
              excerpt: ["zh-Hant", "距今三千多年前商人在黃河下游建商朝，殷墟出土的宮殿與刻有占卜文字的「甲骨文」，證明商代已進入有文字的歷史時代。周人滅商建西周後，將土地與人民分封給親戚功臣為諸侯（「封建」），透過血緣親疏確立尊卑與世襲（「宗法」），並以祭祀宴飲的「禮樂」規範貴族生活，穩定統治秩序。", "商周封建 · 聯合國教科文組織與課本第 72、76 頁"],
              note: "點選下方商代刻辭甲骨真品放大細看：在龜甲或獸骨上鑽鑿占卜並刻寫文字，是中國最早成系統的文字物證。",
              image: {
                media: "qinOracleBone",
                alt: "商代刻有占卜甲骨文的獸骨文物真品照片，刻痕清晰可見並塗有朱砂。",
                credit: "商代刻辭甲骨文物 · Wikimedia Commons CC BY-SA 3.0",
                page: "https://commons.wikimedia.org/wiki/File:Shang_dynasty_inscribed_scapula.jpg",
                zoomLabel: "放大商代刻辭甲骨文物"
              },
              sources: ["unescoYinxu"]
            },
            {
              id: "feudal-shangyang", title: "中央竹簡與鐵犁｜東周秩序瓦解與前 356 年商鞅變法",
              excerpt: ["zh-Hant", "西周末年周王破壞宗法，引發諸侯聯合犬戎攻入首都，迫使王室東遷進入東周（春秋戰國）。諸侯國為求富國強兵紛紛變法，其中秦國任用商鞅變法：厲行法治、按軍功授爵位打破貴族世襲，並以家戶為單位「編列戶籍」，規定人民納稅與服勞役，為秦統一奠定基礎。", "商鞅變法 · 依課本第 77 頁整理"],
              note: "注意「按軍功授爵」與「編列戶籍」兩招：前者激勵士兵作戰、削弱舊貴族，後者讓國家能直接掌握每家每戶的賦稅與兵源。",
              sources: ["metQin"]
            },
            {
              id: "feudal-education", title: "右側庭院講學｜私人講學、孔子有教無類與階層流動",
              excerpt: ["zh-Hant", "西周時期只有貴族才能受教育；東周以來部分貴族流落民間辦學宣講，私人講學風氣盛行，加上各國君主用人唯才，平民受教育與參與政治的機會大增，社會階層流動日益頻繁，並孕育出以孔子（「有教無類」「因材施教」）儒家為代表的諸子百家。", "社會與學術劇變 · 依課本第 77 頁整理"],
              note: "西周是「貴族壟斷教育與官位」，東周則是「私人講學＋布衣卿相」，社會結構從封閉走向流動。",
              sources: ["metQin"]
            }
          ],
          task: {
            kind: "choice", pick: 2,
            prompt: "對照商周與東周三組線索，哪兩項判斷正確說明西周封建到東周變革的特色？",
            options: [
              ["zhou", "西周推行封建、以血緣宗法確立貴族尊卑世襲，並以禮樂規範貴族行為。"],
              ["onlyQin", "西周時期平民就已能自由考科舉當官，貴族完全沒有世襲特權。"],
              ["eastZhou", "東周秦國商鞅變法按軍功授爵、編列戶籍，且民間私人講學與孔子有教無類增加平民受教機會。"],
              ["noWriting", "商代尚未出現文字，直到秦始皇統一天下後中國才第一次有文字記錄。"]
            ],
            answer: ["zhou", "eastZhou"],
            hint: "核對商代甲骨文是否已屬歷史時代、西周封建與宗法禮樂的作用，以及東周商鞅變法與私人講學帶來的改變。"
          },
          seal: "你已看清封建秩序如何從鼎盛走向瓦解，以及秦國如何靠變法崛起。接下來登上西元前 221 年咸陽高台，直接對照「封建」與「郡縣」的權力架構！",
          nextLabel: "前往咸陽高台查證郡縣中央集權"
        },
        {
          id: "qin-empire", label: "查證秦代郡縣與中央集權", fragment: "郡縣集權", year: "西元前 221–前 206 年", place: "中國・咸陽與長城馳道",
          title: "秦始皇廢封建改行「郡縣制」，和西周封建有什麼根本不同？",
          lead: "你站在俯瞰馳道與遠方長城的咸陽石台。依序點選左側陰影中的舊青銅鐘與玉圭、中央桌上的虎符與郡縣地圖，以及右側的兵馬俑陶模與長城，釐清中央集權的運作與代價。",
          investigation: {
            media: "qinEmpire",
            alt: "西元前 221 年秦都咸陽行政高台情境重建：左側陰影放著舊西周青銅鐘與玉圭，中央黑木長桌擺著秦代青銅虎符、封泥竹簡詔書與絲質郡縣地圖，右側放著兵馬俑陶模殘片並遠眺筆直馳道與北疆長城。",
            caption: "秦代廢封建行郡縣、虎符馳道與兵馬俑動員力情境重建",
            points: [
              {clue: "empire-feudal-vs", label: "廢除封建", x: 18, y: 48},
              {clue: "empire-junxian", label: "郡縣中央", x: 50, y: 74},
              {clue: "empire-mobilize", label: "長城與皇陵", x: 82, y: 48}
            ]
          },
          clues: [
            {
              id: "empire-feudal-vs", title: "左側舊禮器｜為什麼秦始皇不再分封諸侯？",
              excerpt: ["zh-Hant", "西周封建由周王分封諸侯「間接管理地方」，官吏靠分封與世襲產生，諸侯在封國內自主性大；一旦血緣疏遠，就容易如東周般造成地方割據與諸侯混戰。因此西元前 221 年秦王嬴政統一天下自稱「始皇帝」後，決心不再實施封建。", "制度反思 · 依課本第 78–79 頁觀念釐清整理"],
              note: "記住一組核心對照：封建＝周王（名義共主）、分封世襲、間接管理地方；郡縣＝皇帝（中央集權）、中央派任、直接管理地方。",
              sources: ["metQin"]
            },
            {
              id: "empire-junxian", title: "中央虎符與郡縣圖｜全面推行郡縣制與馳道網",
              excerpt: ["zh-Hant", "秦始皇在全國全面推行「郡縣制」，地方的郡守與縣令全由皇帝（中央）直接任免，不得世襲，有效防止地方割據分裂。同時修築以首都咸陽為中心的「馳道」通往各地，讓軍令與政令能迅速傳達，也促進境內互動交流。", "郡縣中央集權 · 大都會博物館與課本第 78–79 頁"],
              note: "即使秦朝國祚短暫，但這套由中央直接派官治理地方的郡縣中央集權體制，被繼起的漢朝與後世歷代帝國沿襲了兩千多年。",
              sources: ["metQin"]
            },
            {
              id: "empire-mobilize", title: "右側陶模與長城｜兵馬俑、長城與嚴苛統治的雙面",
              excerpt: ["zh-Hant", "秦始皇陵出土數千尊真人大小的兵馬俑作為地下護衛，當時建造皇陵動員高達七十萬人力，加上修築北方長城與馳道，充分顯示中央集權國家強大的資源控制力。然而，秦始皇為控制思想實施「焚書坑儒」，又因刑罰殘酷、大興土木勞民傷財而大失民心，最終迅速滅亡。", "國家動員與速亡 · 聯合國教科文組織與課本第 74–75、78 頁"],
              note: "點選下方西安秦始皇陵兵馬俑一號坑世界遺產實景照放大觀察：龐大且規格統一的陶俑軍陣，既是秦帝國強大組織動員力的見證，也側面映照出沉重徭役如何壓垮民心。",
              image: {
                media: "qinTerracotta",
                alt: "中國西安秦始皇陵兵馬俑一號坑實景照片，成排真人大小的陶俑軍陣整齊列隊。",
                credit: "西安秦始皇陵兵馬俑一號坑（UNESCO 世界遺產）· Wikimedia Commons CC BY 3.0",
                page: "https://commons.wikimedia.org/wiki/File:Terracotta_Army,_View_of_Pit_1.jpg",
                zoomLabel: "放大秦始皇陵兵馬俑一號坑"
              },
              sources: ["unescoTerracotta", "metQin"]
            }
          ],
          task: {
            kind: "pair", prompt: "對照課本「封建與郡縣」觀念釐清，將三種制度配對到最準確的統治方式",
            rows: [
              ["feudal", "西周「封建制度」"],
              ["shangyang", "東周秦國「商鞅變法」"],
              ["junxian", "秦代「郡縣制度」"]
            ],
            options: [
              ["central", "皇帝直接任免郡守與縣令管理地方，官職不得世襲，有效防止地方割據。"],
              ["indirect", "周王分封親戚與功臣建立封國、官位世襲，採間接管理地方並輔以宗法禮樂。"],
              ["merit", "厲行法治、按軍功授爵位並編列戶籍徵稅服役，替秦國奠定統一基礎。"]
            ],
            answer: ["indirect", "merit", "central"],
            hint: "區分「分封世襲間接管理（西周）」、「按軍功授爵與編戶（商鞅）」與「皇帝直派郡縣長官（秦代）」。"
          },
          seal: "你已分清西周封建與秦代郡縣中央集權的關鍵差異。最後一站走進咸陽市集檢驗台，看看秦始皇怎麼用文字、半兩錢與度量衡把剛統一的六國真正連成一體。",
          nextLabel: "走進咸陽市集檢驗統一標準"
        },
        {
          id: "qin-standards", label: "檢驗統一文字、貨幣與度量衡", fragment: "書同文車同軌", year: "西元前 221 年起", place: "中國・咸陽市集與關中",
          title: "六國剛統一，為什麼市場裡急著統一文字、貨幣與度量衡？",
          lead: "你來到熱鬧的咸陽市集檢驗木台前。依序點選左側的竹簡與印章、中央並排的圓錢與六國舊幣，以及右側的尺、量器、權衡與車軌量具，驗收帝國統一的日常密碼。",
          investigation: {
            media: "qinStandards",
            alt: "西元前 221 年咸陽市集檢驗木台情境重建：左側擺著統一書寫的竹簡、毛筆與印章，中央並排秦代圓形方孔半兩錢與戰國刀幣布錢，右側擺著銅尺、銅量器、銅權與木製車軌規，背景為古代市集人潮。",
            caption: "秦代統一文字、貨幣、度量衡與車軌情境重建",
            points: [
              {clue: "std-script", label: "統一文字", x: 18, y: 74},
              {clue: "std-coin", label: "統一貨幣", x: 50, y: 48},
              {clue: "std-measure", label: "度量與車軌", x: 82, y: 74}
            ]
          },
          clues: [
            {
              id: "std-script", title: "左側竹簡與印章｜統一文字讓政令與文化跨區暢通",
              excerpt: ["zh-Hant", "春秋戰國時期各諸侯國文字寫法不一（例如同一個「馬」或「安」字，燕、齊、楚、韓、趙、魏、秦各有不同字形）。秦始皇下令以秦文字為基礎統一文字（小篆），讓朝廷公文在全國各地都能準確讀懂，也成為日後中華文化延續的重要紐帶。", "統一文字 · 依課本第 78 頁圖 2-1-6 整理"],
              note: "就算各地口音不同，只要使用同一套書寫文字，來自咸陽的政令就能無障礙送達江南與嶺南。",
              sources: ["metQin"]
            },
            {
              id: "std-coin", title: "中央銅錢｜廢除六國舊幣，統一通行圓形方孔「半兩錢」",
              excerpt: ["zh-Hant", "戰國時代各國貨幣形狀迥異：燕齊用刀幣、韓趙魏用布（鎛）錢、楚國用蟻鼻錢，跨國交易換算極為麻煩。秦統一後規定全國通行圓形方孔的秦「半兩錢」，大幅簡化跨區買賣與國家徵稅。", "統一貨幣 · 依課本第 78 頁圖 2-1-6 整理"],
              note: "點選下方秦代「半兩錢」真品放大觀察：外圓內方的造型方便用繩穿串攜帶，從秦代起竟影響了中國與東亞銅錢形制長達兩千多年！",
              image: {
                media: "qinBanliang",
                alt: "秦代圓形方孔青銅「半兩」錢真品照片，孔洞兩側鑄有小篆「半兩」二字。",
                credit: "秦代圓形方孔半兩錢文物 · Wikimedia Commons CC BY 3.0",
                page: "https://commons.wikimedia.org/wiki/File:Ban_Liang_(%E5%8D%8A%E5%85%A9)_-_Qin_Dynasty_era_charm_-_Scott_Semans.jpg",
                zoomLabel: "放大秦代半兩錢真品"
              },
              sources: ["metQin"]
            },
            {
              id: "std-measure", title: "右側量具與車軌｜統一度（長）、量（容）、衡（重）與車軌",
              excerpt: ["zh-Hant", "秦始皇同時下令統一度量衡（「度」計算長度、「量」計算容積、「衡」計算重量）以及馬車輪距（「車軌」）。有了統一標準，各地收繳糧稅、市集交易不再雞同鴨講，馬車也能順著寬度一致的馳道車轍暢行全國。", "統一度量衡與車軌 · 依課本第 78 頁整理"],
              note: "把這站和上一站連起來看：郡縣制提供「行政骨架」，文字、貨幣、度量衡與馳道則讓整個大帝國的經濟與資訊真正流動起來。",
              sources: ["metQin"]
            }
          ],
          task: {
            kind: "order", prompt: "按歷史時間先後，排列中國從商周封建走向秦代中央集權帝國的四個階段",
            options: [
              ["shangyang", "東周王室衰微，秦國推行商鞅變法（按軍功授爵、編列戶籍）且民間私人講學興起"],
              ["shang", "約前 17–16 世紀商人建商朝，殷墟出土甲骨文證明進入有文字的歷史時代"],
              ["qin", "西元前 221 年秦始皇統一天下，廢封建行郡縣並統一文字、半兩錢與度量衡"],
              ["zhou", "周人滅商建西周，施行封建、宗法與禮樂制度穩固貴族統治秩序"]
            ],
            answer: ["shang", "zhou", "shangyang", "qin"],
            hint: "依序檢查：商代甲骨文 → 西周封建宗法禮樂 → 東周商鞅變法與私人講學 → 前 221 年秦統一與郡縣標準。"
          },
          seal: "你已集齊「從封建到帝國」的三枚時光碎片：從商周封建禮樂、東周變法講學到秦代郡縣與統一標準。把證據帶回調查紀錄結案吧！",
          nextLabel: "整理證據，提交調查結論"
        }
      ],
      report: {
        reviewClues: true,
        prompt: "請結合至少兩站線索寫下結案結論：比較西周「封建」與秦代「郡縣」在統治方式上的差別，並舉出商鞅變法或秦統一文字、貨幣與度量衡的例子，說明中央集權帝國如何建立與運作？",
        example: "西周透過分封親戚功臣為諸侯（封建）、依血緣確立尊卑世襲（宗法）及禮樂規範，以間接方式治理地方；但東周血緣疏遠導致諸侯割據，秦國乃推行商鞅變法，按軍功授爵、編列戶籍徵稅服役，同時民間私人講學與孔子有教無類增加平民受教與參政機會。西元前 221 年秦始皇統一天下後，不再實施封建，改採中央集權「郡縣制」，由皇帝直接任免郡守縣令防止割據，並統一文字（小篆）、貨幣（半兩錢）、車軌與度量衡，配合馳道與長城強化全國行政與經濟交流。雖因焚書坑儒、嚴刑峻法與勞民傷財（如七十萬人建皇陵兵馬俑）而速亡，但郡縣中央集權體制為漢代與後世朝代長期沿襲。",
        sources: ["unescoYinxu", "metQin", "unescoTerracotta"]
      }
    },
    {
      event: "selection-system",
      kicker: "八年級上學期・第 1 課｜1-2 選才制度的演變",
      sourceIntro: "八年級東亞史（第 1 課）｜選才制度的演變：漢代察舉與太學（世族形成）、魏晉南北朝九品官人之法與門閥特權（上品無寒門、王與馬共天下）、隋唐科舉制度與階層流動。",
      title: "選才制度的演變",
      checked: "2026-12-29",
      film: ["selectionVideo", "selectionPoster", "selectionTranscript"],
      filmCaption: "〈選才制度的演變〉35mm 真人實拍歷史開場影片（960×540・約 39.5 秒｜漢代察舉與太學、魏晉九品官人之法與世族特權、隋唐科舉與階層流動，附年代資訊卡與同詞繁中字幕）。",
      subtitle: "從察舉、九品官人之法到科舉，寒門子弟如何靠讀書走進朝堂？",
      era: "西元前 2 世紀–清末",
      scene: "漢代至隋唐｜中國・長安與洛陽",
      opening: "在中央集權帝國裡，皇帝無法獨自管轄廣大領土，必須依靠層層官吏治理國家，因此「怎麼挑人當官」直接決定誰掌握權力。漢武帝推行「察舉」與「太學」，卻意外養出經學傳家的世家大族；魏晉南北朝的「九品官人之法」更演變成只看家世門第的「上品無寒門，下品無世族」；直到隋代結束分裂、開創「科舉制度」，才重新為寒門平民打開讀書入仕的大門。啟動三個座標，追查這場長達千年的選才與世族興衰史。",
      bridge: "對照第 1-2 節的「世族興衰趨勢圖」與課本頁 82 學習會考史料：東漢世族形成 → 魏晉南北朝世族鼎盛（「王與馬，共天下」）→ 隋唐科舉後世族沒落。透過三站實地調查，你將一次讀懂制度如何改變整個社會的階層流動。",
      method: "追蹤選才標準的演變，對照「制度設計初衷」與「實際社會後果（世族興衰）」",
      insight: "漢武帝設察舉（推舉孝廉）與太學（授儒經）促成經學傳家、累世當官的世家大族；東漢末年戰亂使戶口破壞，曹魏起改採九品官人之法，卻因評選官多為世族而演變為「上品無寒門，下品無世族」，世族坐擁免稅免役與政治特權；隋代為削弱世族、維繫中央政權，廢九品改行「科舉制度」（沿用至清末），以客觀考試輕門第重才學，提升平民任官機會並促進社會階層流動。",
      cue: "先走進漢代太學與郡府書房，檢驗察舉薦舉木牘、儒經石碑與世家家譜。",
      steps: [
        {
          id: "selection-han", label: "查證漢代察舉與太學", fragment: "察舉太學", year: "西元前 2 世紀–西元 2 世紀", place: "漢代・長安太學與地方郡國",
          title: "漢武帝設立「察舉」與「太學」，為何反而孕育出世家大族？",
          lead: "你走進晨光灑落的漢代太學書房。依序點選左側紅繩綑綁的地方薦舉木牘、中央桌上的儒家石經與竹簡，以及右側紅木箱裡的家族銅印與家譜，找出制度的意外結果。",
          investigation: {
            media: "selectionHan",
            alt: "漢代太學書房長桌情境重建：左側放著紅絲繩封泥的地方薦舉木牘，中央黑漆桌擺著石經殘碑與儒家竹簡經書，右側敞開的漆木箱露出家族銅印、絲質家譜與成疊注釋經卷。",
            caption: "漢代察舉薦舉、太學儒經與經學傳家世族情境重建",
            points: [
              {clue: "han-chaju", label: "察舉孝廉", x: 18, y: 74},
              {clue: "han-taixue", label: "漢代太學", x: 50, y: 48},
              {clue: "han-clans", label: "世家大族", x: 82, y: 72}
            ]
          },
          clues: [
            {
              id: "han-chaju", title: "左側薦舉木牘｜漢武帝推行「察舉制」推舉孝子、廉吏",
              excerpt: ["zh-Hant", "漢武帝為了網羅地方人才協助治理帝國，實施「察舉」制度，要求各地地方長官定期考察民間品行優良者，向中央政府推舉「孝子」和「廉吏」，經考核與試用後授予官職。", "察舉制 · 依課本第 80、82 頁史料三整理"],
              note: "察舉是由「地方長官由下往上推舉」，在社會安定、戶籍清楚的時期，能幫助朝廷發掘有德行的人才。",
              sources: ["metHan"]
            },
            {
              id: "han-taixue", title: "中央石經與竹簡｜設立最高學府「太學」（隋改國子監）",
              excerpt: ["zh-Hant", "除了地方察舉，漢武帝也在京城設立「太學」，成為中國古代教育體系的最高學府，專門教授儒家經典，成績優秀的太學生可直接獲得任官資格。這套太學體制到了隋代改稱「國子監」，並為後代朝代沿用。", "太學教育 · 依課本第 80 頁圖 2-1-8 整理"],
              note: "點選下方北京國子監辟雍殿實景照放大觀察：自漢武帝設太學、隋代改名國子監以來，最高學府一直是帝國培養儒家官僚的核心基地。",
              image: {
                media: "selectionGuozijian",
                alt: "北京國子監辟雍殿實景照片，重簷黃瓦大殿環繞石橋池水，為古代最高學府象徵。",
                credit: "北京國子監辟雍殿實景 · Wikimedia Commons 公有領域",
                page: "https://commons.wikimedia.org/wiki/File:Biyong_of_Guozijian_in_Beijing.jpg",
                zoomLabel: "放大北京國子監辟雍殿"
              },
              sources: ["metHan"]
            },
            {
              id: "han-clans", title: "右側銅印與家譜｜經學傳家、累世當官的「世家大族」形成",
              excerpt: ["zh-Hant", "由於當時書籍抄寫不易，熟讀儒家經典又成了進入仕途的關鍵門票，許多士人將對經書的獨門見解世代傳授給家族子弟，加上地方察舉常由有聲望的家族壟斷推薦機會，東漢時逐漸形成「以經學傳家、累世當官」的世家大族（豪族）。", "世族形成 · 依課本第 80–81 頁趨勢圖整理"],
              note: "原本為了舉賢任能的察舉與太學，卻因為知識與人脈集中在少數家族手裡，替魏晉南北朝的門閥世族埋下伏筆。",
              sources: ["metHan"]
            }
          ],
          task: {
            kind: "choice", pick: 2,
            prompt: "對照漢代太學書房三組證據，哪兩項判斷正確說明漢代的選才制度與影響？",
            options: [
              ["hanSys", "漢武帝實施察舉由地方長官推舉「孝子」「廉吏」，並設太學教授儒家經典選拔官吏。"],
              ["exam", "漢武帝直接廢除地方推舉，改由平民一律匿名考科舉決定官位。"],
              ["clanRise", "因熟讀儒經成為任官關鍵，士人將經學傳授家族子弟，逐漸形成經學傳家、累世當官的世家大族。"],
              ["noSchool", "太學只教授軍事騎射與鍛鐵，從不講授儒家經典。"]
            ],
            answer: ["hanSys", "clanRise"],
            hint: "把漢代「察舉＋太學」的做法，以及東漢「世族形成（經學傳家、累世當官）」的結果連在一起看。"
          },
          seal: "你已看懂漢代察舉與太學如何孕育出世家大族。接下來走進戰亂後的魏晉南北朝庭園，查清「九品官人之法」為何會變成「上品無寒門，下品無世族」。",
          nextLabel: "前往魏晉庭園查證九品官人之法"
        },
        {
          id: "selection-weijin", label: "追查九品官人之法與世族特權", fragment: "九品與世族", year: "西元 3–6 世紀", place: "魏晉南北朝・洛陽與建康",
          title: "「九品官人之法」原意是評選人才，為何讓世族權大到連皇帝都要妥協？",
          lead: "你走進微霧籠罩的魏晉世族莊園與評選廳。依序點選左側大門旁焦黑的戶籍簡與斷車輪、中央漆桌上的九品名冊與象牙家譜，以及右側華麗涼亭裡的青瓷酒具與田契。",
          investigation: {
            media: "selectionWeijin",
            alt: "魏晉南北朝世族莊園與評選廳情境重建：左側霧中院門旁散落戰火焦黑的戶籍木簡與斷裂車輪，中央黑漆長桌擺放分層九品木匣與高置的象牙家譜名冊，右側鋪著絲綢的華麗亭廊擺著青瓷酒杯與成捲田產地契。",
            caption: "東漢末動盪、九品官人之法與魏晉世族特權情境重建",
            points: [
              {clue: "weijin-chaos", label: "戶口破壞", x: 18, y: 72},
              {clue: "weijin-nine", label: "九品評選", x: 52, y: 50},
              {clue: "weijin-power", label: "世族特權", x: 82, y: 72}
            ]
          },
          clues: [
            {
              id: "weijin-chaos", title: "左側焦黑戶簡｜東漢末戰亂、戶口破壞使察舉難行",
              excerpt: ["zh-Hant", "東漢末年戰亂頻仍、社會動盪，大量知識分子四散遷徙，地方戶口簿冊遭到破壞，地方長官已無法順利進行傳統察舉。進入三國曹魏以後，朝廷為直接掌握人才選拔，於是改創新的評選制度。", "制度背景 · 依課本第 80、82 頁史料整理"],
              note: "任何新制度都回應當下危機：九品官人之法誕生於東漢末動盪、地方察舉失靈的非常時期。",
              sources: ["metHan"]
            },
            {
              id: "weijin-nine", title: "中央九品名冊｜從家世才德並重，變質為「上品無寒門，下品無世族」",
              excerpt: ["zh-Hant", "曹魏以後改由中央派負責評選的官員到各地，原本規定依照「家世背景、才能、品德」三項條件，將士人評定為九個等第（史稱「九品官人之法」）作為任官依據。但因評選官多由世族出任，實際評選時只問門第、不問才德，最終形成「上品無寒門，下品無世族」的僵化局面。", "九品變質 · 依課本第 80、82 頁史料一整理"],
              note: "制度設計寫著「家世、才能、品德」，但掌握評分權的人全是世族，久而久之「家世門第」就吃掉了「才能與品德」。",
              sources: ["metHan"]
            },
            {
              id: "weijin-power", title: "右側華麗亭廊｜免賦免役特權與「王與馬，共天下」",
              excerpt: ["zh-Hant", "魏晉南北朝時期，世家大族勢力達到鼎盛：不僅世代壟斷高級官位、擁有龐大土地，更享有「免賦稅、免勞役」的經濟特權，社會地位穩固不隨政權更迭而變。東晉初年皇室司馬氏更須仰賴北方大族琅琊王氏（王導、王敦）支撐政權，時人稱「王與馬，共天下」，連皇帝都要向世族妥協。", "世族鼎盛 · 依課本第 80、83 頁課後閱讀整理"],
              note: "點選下方唐代孫位《高逸圖》局部（課本第 83 頁同源典藏）放大細看：畫面描繪魏晉名士端坐錦毯、僕從隨侍、旁置精美器皿，生動呈現世族優渥奢華的日常生活。",
              image: {
                media: "selectionGaoyi",
                alt: "唐代孫位《高逸圖》局部，描繪魏晉名士坐於織錦花毯上，旁有侍童伺候與精美酒器奇石。",
                credit: "上海博物館藏唐・孫位《高逸圖》（局部）· 公有領域",
                page: "https://commons.wikimedia.org/wiki/File:%E9%AB%98%E9%80%B8%E5%9C%96.jpg",
                zoomLabel: "放大唐・孫位《高逸圖》局部"
              },
              sources: ["metTang"]
            }
          ],
          task: {
            kind: "pair", prompt: "對照魏晉庭園三組線索，將各項歷史現象配對到最準確的成因或影響",
            rows: [
              ["bg", "曹魏改行「九品官人之法」的背景"],
              ["bias", "九品官人之法演變為「上品無寒門，下品無世族」"],
              ["privilege", "魏晉南北朝世族鼎盛（「王與馬，共天下」）"]
            ],
            options: [
              ["monopoly", "負責評選的官員多由世族出任，評定時只看家世門第而忽略才德。"],
              ["war", "東漢末年戰亂動盪、戶口破壞，地方長官已無法順利推行察舉。"],
              ["exempt", "世族掌握政治高官與大片土地，並享有免賦稅、免勞役特權，連皇帝都須妥協合作。"]
            ],
            answer: ["war", "monopoly", "exempt"],
            hint: "把「東漢末戰亂戶口破壞（背景）」、「世族把持評選只看門第（變質）」與「土地免稅特權與皇室妥協（鼎盛）」一一對應。"
          },
          seal: "門閥世族靠九品官人之法壟斷朝堂兩百多年，連皇帝都備受牽制。最後一站來到陽光耀眼的隋唐長安貢院，見證「科舉制度」如何一舉改寫遊戲規則！",
          nextLabel: "前往隋唐考院見證科舉制度"
        },
        {
          id: "selection-keju", label: "見證隋唐科舉與階層流動", fragment: "科舉入仕", year: "隋代至清末（587–1905 年）", place: "中國・長安貢院與放榜牆",
          title: "隋代為什麼廢除九品官人之法、改行「科舉」？這帶來什麼長遠改變？",
          lead: "你走進朝陽照耀的隋唐考院。依序點選左側院門旁的寒門木書箱、中央整齊排列的木造考棚，以及右側擠滿讀書人的黃紙放榜牆，完成千年的選才總結。",
          investigation: {
            media: "selectionKeju",
            alt: "隋唐長安科舉考院清晨情境重建：左側石門旁放著寒門士人的簡樸木書箱與粗布披風，中央整齊排列的木造考間桌上備妥紙卷筆墨，右側陽光土牆前大批穿著布衫的讀書人仰頭擠看黃紙榜單。",
            caption: "隋唐科舉制度：寒門報名、考場應試與放榜看榜情境重建",
            points: [
              {clue: "keju-origin", label: "寒門應試", x: 18, y: 74},
              {clue: "keju-exam", label: "科舉考場", x: 50, y: 46},
              {clue: "keju-mobility", label: "放榜入仕", x: 82, y: 72}
            ]
          },
          clues: [
            {
              id: "keju-origin", title: "左側木書箱｜隋代統一後為削弱世族、維繫政權而創科舉",
              excerpt: ["zh-Hant", "隋代結束了魏晉南北朝長達兩百多年的分裂局面。為了強化中央集權、削弱把持選士的門閥世族勢力，隋朝果斷廢除九品官人之法，改採「科舉」制度，由士人不論家世出身自行報名參加考試，考取者即可獲得官職。", "廢九品創科舉 · 依課本第 81–82 頁史料二整理"],
              note: "對皇帝而言，把選才權從「世族評選官」收回「中央考試」，一舉打擊了舊門第並擴大統治的社會基礎。",
              sources: ["metTang"]
            },
            {
              id: "keju-exam", title: "中央考棚｜輕門第、重才學，沿用至清末的客觀標準",
              excerpt: ["zh-Hant", "科舉制度以相對穩定的考試作為客觀評量標準，強調「輕門第，重才學，任人唯賢」。從隋唐開始，科舉成為中國歷代最主要的任官途徑，並一直沿用到清朝末年（1905 年廢除），對東亞鄰國（如朝鮮、越南）的文官選拔也影響深遠。", "客觀考試 · 依課本第 81–82 頁整理"],
              note: "記住時間跨度：科舉始於「隋代」（不是漢代、也不是魏晉），一路貫穿唐宋元明清直到清末！",
              sources: ["metTang"]
            },
            {
              id: "keju-mobility", title: "右側放榜牆｜提升平民任官機會、促進階層流動與讀書風氣",
              excerpt: ["zh-Hant", "科舉制度為寒門子弟開闢了憑讀書進入政權的通道，大幅提升平民任官的機會，促進社會階層上下流動，也帶動整個社會重視讀書的風氣；相對地，魏晉以來憑血統壟斷高官的門閥世族，在隋唐以後日漸沒落、退出政治舞台（正如唐詩「舊時王謝堂前燕，飛入尋常百姓家」所嘆）。", "階層流動 · 國立故宮博物院與課本第 81、83 頁"],
              note: "點選下方明代仇英《觀榜圖》局部（國立故宮博物院典藏，課本第 81 頁同源名畫）放大細看：榜單高懸於長棚之下，無數士人與家僕踮腳仰望、人潮洶湧，生動寫出科舉放榜牽動無數平民命運的熱烈景象！",
              image: {
                media: "selectionGuanbang",
                alt: "明代仇英《觀榜圖》局部，描繪大批身著各色長袍的應試士人聚集在長棚榜單前仰頭尋找姓名、車馬簇擁的熱鬧場景。",
                credit: "國立故宮博物院藏明・仇英《觀榜圖》（局部）· 公有領域",
                page: "https://commons.wikimedia.org/wiki/File:Civilserviceexam1_(colour_correction).jpg",
                zoomLabel: "放大明・仇英《觀榜圖》局部"
              },
              sources: ["npmGuanbang", "metTang"]
            }
          ],
          task: {
            kind: "order", prompt: "結合課本「選才制度演變」與頁 82 學習會考三則史料，按時間先後排出四個階段",
            options: [
              ["weijin", "魏晉南北朝：實施九品官人之法，世族把持評選形成「上品無寒門，下品無世族」（世族鼎盛）"],
              ["keju", "隋代至清末：廢九品改行科舉考試，輕門第重才學，世族沒落且促進社會階層流動"],
              ["zhou", "西周：貴族憑封建宗法世襲官位，獨占受教育與參政之權"],
              ["han", "漢代：實施地方長官推舉孝廉的察舉制與設立太學，逐步孕育經學傳家的世家大族"]
            ],
            answer: ["zhou", "han", "weijin", "keju"],
            hint: "緊扣「世族興衰」與時間順序：西周貴族獨占 → 漢代察舉太學（世族形成）→ 魏晉九品官人之法（世族鼎盛）→ 隋代起科舉（世族沒落、平民入仕）。"
          },
          seal: "你已集齊「選才制度的演變」三枚時光碎片：完整串起漢代察舉太學、魏晉九品與世族特權，以及隋唐科舉帶動的階層流動。整理證據提交調查結論吧！",
          nextLabel: "整理證據，提交調查結論"
        }
      ],
      report: {
        reviewClues: true,
        prompt: "請結合至少兩站線索寫下結案結論：從漢代、魏晉南北朝到隋唐，中國的選才制度歷經哪些轉變？這些制度變化又如何牽動「世家大族的興衰」與「社會階層的流動」？",
        example: "中央集權帝國需要透過選才任官維繫統治。漢武帝推行由地方長官推舉孝子、廉吏的「察舉」並設立「太學」教授儒經，但因經學傳家、累世當官而逐漸形成世家大族。東漢末年戰亂使戶口破壞，曹魏起改採「九品官人之法」，雖原訂兼看家世、才能與品德，卻因評選官多為世族而變質為「上品無寒門，下品無世族」，使世族在魏晉南北朝勢力鼎盛、享有免賦免役特權（「王與馬，共天下」）。直到隋代結束分裂，為削弱世族、將選才權收歸中央，廢除九品改採「科舉制度」並沿用至清末，士人憑客觀考試任官，使世族日漸沒落，大幅提升寒門平民入仕機會，促進社會階層流動與讀書風氣。",
        sources: ["metHan", "metTang", "npmGuanbang"]
      }
    },
    {
      "event": "us-independence",
      "title": "美國獨立戰爭",
      "checked": "2026-11-27",
      "briefingLabel": "九年級上學期｜第 6 課",
      "openingImage": {
        "media": "usPrintshop",
        "alt": "北美殖民地書坊的木桌上有帶稅印的紙、小冊子和手寫文件。"
      },
      "subtitle": "誰有權決定北美殖民地的規則？",
      "era": "18 世紀",
      "scene": "1776 年｜北美・費城",
      "opening": "費城書坊收到一份剛通過的宣言。印刷工問你：「幾年前，人們還在反對英國國會徵稅。現在，殖民地為什麼能主張另立政府？」你的手錶收到書坊、戰報桌和制度檔案室三個座標。",
      "bridge": "啟蒙思想家洛克曾追問政府的權力從哪裡來。跟著書坊裡的線索，查查北美殖民地怎麼用啟蒙思想檢驗英國統治，並說明獨立的理由。",
      "method": "用史料追查啟蒙思想如何影響獨立",
      "insight": "《獨立宣言》用保障權利與人民同意的原則，說明殖民地為什麼有權另立政府。接著對照戰報與和約，查獨立如何得到承認，再看新國家怎麼安排權力、保障權利。",
      "cue": "先到書坊比對洛克的觀點、潘恩的小冊和《獨立宣言》。",
      "steps": [
        {
          "id": "us-ideas",
          "label": "思想｜追查啟蒙思想",
          "fragment": "人民同意",
          "year": "17 世紀末至 1776 年",
          "place": "英國與北美殖民地",
          "title": "思想｜啟蒙思想如何成為獨立的理由？",
          "lead": "印刷工請你為書坊寫一張說明卡。先讀洛克怎麼解釋政府的權力，再看潘恩主張建立什麼政府。最後找出《獨立宣言》如何用這些觀念回應殖民地面對的問題。",
          "investigation": {
            "media": "usPrintshop",
            "alt": "書坊木桌左側有紅印稅紙，中間是薄冊，右側是手寫文件，後方是木製印刷機。",
            "caption": "北美殖民地書坊情境重建",
            "points": [
              {
                "clue": "locke",
                "label": "洛克摘記",
                "x": 20,
                "y": 64
              },
              {
                "clue": "paine",
                "label": "《常識》",
                "x": 50,
                "y": 66
              },
              {
                "clue": "declaration",
                "label": "獨立宣言",
                "x": 80,
                "y": 64
              }
            ]
          },
          "clues": [
            {
              "id": "locke",
              "title": "17 世紀末｜洛克《政府論》下篇",
              "note": "洛克主張，人原本就有生命、自由與財產等自然權利，也就是天賦人權。人們同意組成政府，是為了保障這些權利。如果政府掌權者嚴重侵害權利、背棄人民的信任，人民可以收回交付的權力，另立政府。",
              "sources": [
                "usLockeExtract",
                "usLockeInfluence"
              ]
            },
            {
              "id": "paine",
              "title": "1776 年 1 月｜潘恩的小冊《常識》",
              "note": "1765 年反對印花稅的人質疑，殖民地居民無法選出代表進入英國國會，國會憑什麼向他們徵稅？到了 1776 年，潘恩寫下《常識》，質疑王位世襲，主張脫離英國，讓居民選出代表來治理。另立政府成為殖民地讀者可以討論的方案。",
              "image": {
                "media": "usPaineTitle",
                "alt": "潘恩一七七六年於費城發行的《常識》書名頁。",
                "credit": "1776 年《常識》書名頁 · 美國國會圖書館",
                "page": "https://www.loc.gov/item/2006681076/",
                "zoomLabel": "放大《常識》書名頁"
              },
              "sources": [
                "usPaineCover",
                "usPaineText",
                "usStampAct"
              ]
            },
            {
              "id": "declaration",
              "title": "1776 年 7 月｜《獨立宣言》",
              "note": "《獨立宣言》列出生命、自由與追求幸福的權利，主張政府的正當權力來自受它治理的人同意。宣言把「未經我們同意徵稅」列為對英王的指控之一，也說政府破壞權利時，人民可以改變或廢除它、另立政府。這些主張呼應洛克的觀點，成為殖民地說明獨立的理由。",
              "image": {
                "media": "lightAmericanDeclaration",
                "alt": "美國《獨立宣言》羊皮紙英語原件，下方有代表簽名。",
                "credit": "1776 年《獨立宣言》原件 · 美國國家檔案館",
                "page": "https://www.archives.gov/founding-docs/declaration",
                "zoomLabel": "放大《獨立宣言》"
              },
              "sources": [
                "americanTranscript",
                "usLockeInfluence"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 2,
            "prompt": "選出兩句有史料支持的說明，放進書坊的說明卡。它們要能解釋啟蒙思想如何進入獨立的討論與宣言。",
            "options": [
              [
                "only-cause",
                "洛克和《獨立宣言》都談權利，光靠這兩份文字就能證明啟蒙思想是開戰的唯一原因。"
              ],
              [
                "rights-consent",
                "《獨立宣言》用保障權利和人民同意的原則，說明殖民地為什麼有權另立政府。這呼應洛克的觀點。"
              ],
              [
                "same-list",
                "洛克和《獨立宣言》列出的權利完全相同，都把財產列在生命與自由之後。"
              ],
              [
                "independence-debate",
                "潘恩在《常識》主張脫離英國、由選出的代表治理，讓讀者可以討論獨立後要建立怎樣的政府。"
              ]
            ],
            "answer": [
              "rights-consent",
              "independence-debate"
            ],
            "hint": "比一比洛克說的財產和宣言說的追求幸福，再找潘恩主張誰來治理。書籍和宣言能說明獨立的理由，開戰的經過還要查戰報。"
          },
          "seal": "你找到了啟蒙思想走進獨立宣言的證據。到戰報桌核對從開戰、宣布獨立到英國正式承認的經過。",
          "nextLabel": "走向戰報桌，重排事件"
        },
        {
          "id": "us-events",
          "label": "事件發展｜重排戰報",
          "fragment": "從交戰到承認",
          "year": "1775–1783 年",
          "place": "北美與法國・巴黎",
          "title": "事件發展｜宣告獨立後，戰爭何時才結束？",
          "lead": "送信人留下五份紀錄。攤開來核對日期，分清開始交戰、宣布獨立、取得外援、主要戰事轉折與和約承認。",
          "investigation": {
            "media": "usDispatch",
            "alt": "戰報桌的海圖旁疊有前線信封、會議印件、外交信件、投降文書與和約。",
            "caption": "戰報桌情境重建，彙整不同地點的紀錄",
            "points": [
              {
                "clue": "lexington",
                "label": "前線來信",
                "x": 18,
                "y": 39
              },
              {
                "clue": "congress",
                "label": "費城印件",
                "x": 50,
                "y": 39
              },
              {
                "clue": "alliance",
                "label": "外交信件",
                "x": 82,
                "y": 39
              },
              {
                "clue": "yorktown",
                "label": "投降文書",
                "x": 20,
                "y": 72
              },
              {
                "clue": "treaty",
                "label": "巴黎和約",
                "x": 74,
                "y": 73
              }
            ]
          },
          "clues": [
            {
              "id": "lexington",
              "title": "1775 年｜列星頓與康科德爆發戰事",
              "note": "1773 年的波士頓傾茶事件讓英國與殖民地的衝突加深。1775 年 4 月，英軍與殖民地民兵在麻薩諸塞的列星頓、康科德交戰。戰爭在宣布獨立以前已經開始。",
              "sources": [
                "usTeaParty",
                "usWarStarts"
              ]
            },
            {
              "id": "congress",
              "title": "1776 年 7 月 4 日｜大陸會議宣布獨立",
              "note": "殖民地代表在費城通過《獨立宣言》，把十三個殖民地脫離英國的主張正式公布。英國此時仍在作戰，對外宣布獨立與對手承認獨立是兩個時間點。",
              "sources": [
                "declaration",
                "usTreatyParis"
              ]
            },
            {
              "id": "alliance",
              "title": "1777–1778 年｜薩拉托加勝利與法國結盟",
              "note": "1777 年，大陸軍在薩拉托加取得勝利，增加法國支持新國家的意願。1778 年雙方簽訂同盟條約，法國正式提供軍事支援。北美的軍事與外交變化互相影響。",
              "sources": [
                "usSaratoga",
                "usAlliance"
              ]
            },
            {
              "id": "yorktown",
              "title": "1781 年｜約克鎮英軍投降",
              "note": "美法合作後，康沃利斯率領的英軍在約克鎮投降。這場投降是主要戰事的轉折。找出另一份文件，確認哪一年英國才正式承認美國獨立。",
              "sources": [
                "usYorktown"
              ]
            },
            {
              "id": "treaty",
              "title": "1783 年｜《巴黎和約》",
              "note": "英國與美國代表在巴黎簽下和約，英國正式承認美國獨立。請比對 1776 年的宣言與這份和約：各是誰在對外作出什麼承諾？",
              "sources": [
                "usTreatyParis"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "依先後排出五個節點，重建從交戰到承認獨立的過程。",
            "options": [
              [
                "yorktown",
                "美法合作，約克鎮英軍投降"
              ],
              [
                "treaty",
                "簽巴黎和約，英國承認獨立"
              ],
              [
                "congress",
                "大陸會議通過《獨立宣言》"
              ],
              [
                "lexington",
                "列星頓與康科德爆發戰事"
              ],
              [
                "alliance",
                "薩拉托加勝利後，與法國結盟"
              ]
            ],
            "answer": [
              "lexington",
              "congress",
              "alliance",
              "yorktown",
              "treaty"
            ],
            "hint": "用五份紀錄的日期核對。法國先簽同盟條約，後來才有約克鎮的合作。英國在和約中正式承認獨立。"
          },
          "seal": "1776 年是殖民地代表宣布獨立。戰事與外交持續，直到 1783 年和約承認獨立。下一站查新國家如何安排政府與人民權利。",
          "nextLabel": "進入檔案室，查證獨立後的改變",
          "film": [
            "usEventsVideo",
            "usDispatch",
            "usEventsTranscript"
          ],
          "filmTitle": "從交戰到承認｜美國獨立戰爭事件發展",
          "filmLabel": "播放事件發展影片"
        },
        {
          "id": "us-impact",
          "label": "影響｜對讀制度檔案",
          "fragment": "制度與權利",
          "year": "1787–1807 年",
          "place": "美國與法國",
          "title": "影響｜獨立之後，誰能真正行使權利？",
          "lead": "把制度怎麼寫、居民能做什麼，以及兩份宣言怎麼互相呼應分開檢查。每一份檔案能回答哪一個問題？",
          "investigation": {
            "media": "usCivicArchive",
            "alt": "檔案室桌面上放著憲法形式的手稿、修正案文件、居民名冊和大西洋兩岸的檔案。",
            "caption": "制度檔案室情境重建，彙整不同年代的資料",
            "points": [
              {
                "clue": "constitution",
                "label": "憲法手稿",
                "x": 25,
                "y": 38
              },
              {
                "clue": "amendments",
                "label": "修正案",
                "x": 74,
                "y": 38
              },
              {
                "clue": "voter-roll",
                "label": "投票名冊",
                "x": 26,
                "y": 72
              },
              {
                "clue": "france",
                "label": "跨洋檔案",
                "x": 74,
                "y": 73
              }
            ]
          },
          "clues": [
            {
              "id": "constitution",
              "title": "1787 年｜憲法安排聯邦政府的權力",
              "note": "美國制憲會議提出聯邦憲法。前三條把主要權力分給國會、總統與聯邦法院，例如國會制定法案，總統可否決，國會也可用較高的票數再次通過。這讓我們看見權力如何互相限制。",
              "sources": [
                "usConstitutionPrimary",
                "usConstitutionText"
              ]
            },
            {
              "id": "amendments",
              "title": "1791 年｜《權利法案》增列保障",
              "note": "最早通過的十條憲法修正案合稱《權利法案》。第一條限制國會制定侵害言論、宗教和集會自由的法律。比對憲法與修正案，可以分辨政府如何取得權力，以及哪些自由受到保障。",
              "sources": [
                "usBillOfRights"
              ]
            },
            {
              "id": "voter-roll",
              "title": "新澤西州投票紀錄｜平等仍要爭取",
              "note": "建國後奴隸制度仍存在，各州投票資格也不同。新澤西一度允許符合財產等條件的部分女性與自由黑人投票，1807 年改法後失去這項資格。請用這份資料檢查，宣言裡的平等在現實中如何受到限制。",
              "sources": [
                "usVoteNJ",
                "usVoteBacklash"
              ]
            },
            {
              "id": "france",
              "title": "1789 年｜自由和平等跨過大西洋",
              "note": "法國《人權與公民權宣言》受到啟蒙思想和美國《獨立宣言》的啟發，寫下自由與權利平等，也要求保障權利和權力分立。法國當時有自己的政治衝突與制憲行動，兩份宣言適合就各自的背景來比較。",
              "sources": [
                "rights",
                "americanTranscript"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 2,
            "prompt": "哪兩句結論有史料支持？一項說明制度的改變，另一項比較權利在不同地方的實踐。",
            "options": [
              [
                "settled",
                "美國的平等宣言一通過，各州就有相同的投票規則。"
              ],
              [
                "institution",
                "美國憲法安排了不同機關的權力，修正案再列出部分受保障的自由。"
              ],
              [
                "copy",
                "美國與法國的文件都談自由，所以兩國的革命起因與政府設計可以視為相同。"
              ],
              [
                "reach",
                "新澤西的紀錄顯示權利受制度限制，法國的宣言則顯示各地會在自己的處境下發展共有的權利理念。"
              ]
            ],
            "answer": [
              "institution",
              "reach"
            ],
            "hint": "先比對憲法和《權利法案》的工作，再用投票紀錄檢查權利的實行，最後看法國如何在當地重新談權利。"
          },
          "seal": "你已比對制度的改變、持續的權利爭取與跨洋的思想交流。整理你用過的證據，寫下這趟調查的結論。",
          "nextLabel": "整理三站證據，提交結案"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "用三到四句話整理思想、事件發展與影響。先對照洛克與《獨立宣言》，指出一個啟蒙觀念怎麼成為獨立的理由。再用日期分清殖民地宣布獨立與英國承認。最後用制度、投票紀錄或法國宣言，說明權利得到哪些保障、仍受什麼限制，或如何影響法國。",
        "example": "洛克認為政府須經人民同意，目的是保障權利。《獨立宣言》用這些原則批評未經同意徵稅，並說明殖民地為什麼有權另立政府。殖民地代表在 1776 年宣布獨立，英國在 1783 年以《巴黎和約》承認。獨立後，美國憲法把政府權力分給不同機關，新澤西的投票紀錄也顯示，參政權仍受各州法律限制。",
        "sources": [
          "usLockeExtract",
          "americanTranscript",
          "usTreatyParis",
          "usConstitutionPrimary",
          "usBillOfRights",
          "usVoteNJ",
          "rights"
        ]
      },
      "sourceIntro": "九年級世界史（第 6 課）｜美國獨立戰爭的思想、事件發展與影響。",
      "film": [
        "usVideo",
        "usPrintshop",
        "usTranscript"
      ],
      "filmCaption": "情境重建 · 臺灣華語旁白 · 繁中字幕"
    },
    {
      "event": "bastille",
      "title": "法國大革命",
      "checked": "2026-11-28",
      "briefingLabel": "九年級上學期｜第 6 課",
      "openingImage": {
        "media": "frOpeningPoster",
        "alt": "十八世紀巴黎街巷的麵包店前，有幾位拿著籃子等候的人。"
      },
      "subtitle": "平等寫進宣言後，巴黎改變了什麼？",
      "era": "18 至 19 世紀",
      "scene": "1789 年｜法國・巴黎",
      "opening": "巴黎麵包店外排起長隊。店主遞給你一份傳單，上頭追問誰能決定國家的規則。同一隻手錶又收到四十多年後的巴黎座標，這次留下線索的是雨果的小說。",
      "bridge": "在兩岸的宣言裡找思想交流的痕跡，再到巴黎核對政府為何陷入危機、革命如何發展。最後讀《悲慘世界》，追問平等能做多少、還有哪些人有話要說。",
      "method": "追查從啟蒙思想到巴黎街頭的四條線索",
      "insight": "權利與主權的觀念跨過大西洋，在法國的財政、物價與代表權危機中有了新的用法。1789 年的宣言提出平等，後來的人仍持續追問誰能參政、誰能活得有尊嚴。",
      "cue": "先到書房，把啟蒙思想、北美示例與法國的援美代價連起來。",
      "fragments": [
        [
          "跨洋思想",
          [
            "fr-ideas"
          ]
        ],
        [
          "革命經過",
          [
            "fr-events"
          ]
        ],
        [
          "權利與生活",
          [
            "fr-impact",
            "fr-miserables",
            "bastille-debrief"
          ]
        ]
      ],
      "steps": [
        {
          "id": "fr-ideas",
          "label": "思想｜跨過大西洋的觀念",
          "title": "思想｜啟蒙與美國獨立如何影響法國？",
          "year": "18 世紀至 1789 年",
          "place": "法國與北美",
          "lead": "巴黎書房收到兩岸印件與一份同盟條約。用四份資料分清三種影響：人們用什麼觀念質問制度、看見了什麼示例、法國政府又付出了什麼代價。",
          "investigation": {
            "media": "frIdeaDesk",
            "alt": "帶有航海圖、紙本、墨水與信件的十八世紀書房桌面。",
            "caption": "跨洋書信桌｜情境重建",
            "points": [
              {
                "clue": "fr-thinkers",
                "label": "啟蒙著作",
                "x": 24,
                "y": 30
              },
              {
                "clue": "fr-american-example",
                "label": "北美宣言",
                "x": 73,
                "y": 32
              },
              {
                "clue": "fr-lafayette",
                "label": "草案與通信",
                "x": 25,
                "y": 72
              },
              {
                "clue": "fr-war-cost",
                "label": "援美條約",
                "x": 74,
                "y": 70
              }
            ]
          },
          "clues": [
            {
              "id": "fr-thinkers",
              "title": "法國啟蒙思想｜權力由誰授予，如何受到限制？",
              "note": "盧梭用社會契約思考共同體如何形成，強調主權屬於人民。孟德斯鳩主張不同權力應有分工與限制，以保障自由。當人們開始用這些觀念檢查王權和等級特權，就多了討論改革的理由。",
              "sources": [
                "reason",
                "rousseauContract",
                "montesquieuLaw"
              ]
            },
            {
              "id": "fr-american-example",
              "title": "1776 年｜北美用《獨立宣言》說明政治變革",
              "note": "北美殖民地用宣言說明人民有權利、政府正當權力來自人民同意。獨立戰爭後，美國獲得承認並建立共和政體，給部分法國改革者一個可觀察的示例：可以公開說明權利，並重新設計政府。",
              "image": {
                "media": "lightAmericanDeclaration",
                "alt": "美國《獨立宣言》羊皮紙原件，下方有代表簽名。",
                "credit": "1776 年《獨立宣言》原件 · 美國國家檔案館",
                "page": "https://www.archives.gov/founding-docs/declaration",
                "zoomLabel": "放大美國《獨立宣言》"
              },
              "sources": [
                "americanTranscript",
                "usTreatyParis",
                "frCrossAtlantic"
              ]
            },
            {
              "id": "fr-lafayette",
              "title": "1789 年｜拉法葉與傑佛遜討論權利宣言",
              "note": "曾參與美國獨立戰爭的法國人拉法葉，向法國議會提出權利宣言草案前，曾與傑佛遜討論。法國後來公布的宣言也談自由、權利與政府的正當性。這條線索讓你看見，思想透過人與文件往返兩岸。",
              "sources": [
                "frCrossAtlantic",
                "rights"
              ]
            },
            {
              "id": "fr-war-cost",
              "title": "1778 年起｜法國助美，也要支付軍費",
              "note": "法美簽訂同盟條約後，法國提供軍事和財政支援，支出加重了王室原有的債務負擔。這份線索說明美國獨立戰爭也從財政影響法國；舊稅制、改革阻力和物價仍要一起考察。",
              "sources": [
                "usAlliance",
                "frCauses"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "替三條線索配上它們能解釋的影響。",
            "rows": [
              [
                "ideas",
                "啟蒙著作"
              ],
              [
                "example",
                "北美獨立與跨洋交流"
              ],
              [
                "finance",
                "法國援美支出"
              ]
            ],
            "options": [
              [
                "finance",
                "加重王室既有債務，使財政改革更迫切。"
              ],
              [
                "example",
                "提供宣告權利、用新制度安排政府的示例。"
              ],
              [
                "ideas",
                "讓人用主權、自由與限制權力的觀念檢查舊制度。"
              ],
              [
                "only",
                "單憑這項資料就能解釋革命的所有原因。"
              ]
            ],
            "answer": [
              "ideas",
              "example",
              "finance"
            ],
            "hint": "著作提出觀念，北美事件讓人看見實例，軍費則進入法國王室的帳本。"
          },
          "seal": "第一枚碎片亮起。啟蒙觀念、北美示例和戰爭支出都進入了法國的故事。下一站找出當時哪些問題讓改革走向革命。",
          "nextLabel": "前往凡爾賽，重建革命經過"
        },
        {
          "id": "fr-events",
          "label": "事件經過｜從危機到執政府",
          "title": "事件經過｜改革危機如何變成革命？",
          "year": "1780 年代至 1799 年",
          "place": "法國・凡爾賽與巴黎",
          "lead": "會議廳旁有五份不同時期的紀錄。從長期背景與財政主因找起，再找政治引爆點、革命發展和這一階段的結局。",
          "investigation": {
            "media": "frAssemblyHall",
            "alt": "從會議代表後方看向一間十八世紀的大型會議廳。",
            "caption": "凡爾賽會議廳｜情境重建",
            "points": [
              {
                "clue": "fr-estates",
                "label": "等級背景",
                "x": 18,
                "y": 34
              },
              {
                "clue": "fr-finances",
                "label": "財政主因",
                "x": 50,
                "y": 34
              },
              {
                "clue": "fr-trigger",
                "label": "會議導火線",
                "x": 82,
                "y": 34
              },
              {
                "clue": "fr-development",
                "label": "革命發展",
                "x": 29,
                "y": 72
              },
              {
                "clue": "fr-outcome",
                "label": "政變結果",
                "x": 72,
                "y": 72
              }
            ]
          },
          "clues": [
            {
              "id": "fr-estates",
              "title": "背景｜等級特權和民生壓力",
              "note": "舊制度下，教士、貴族和第三等級構成三個等級。前兩個等級享有多項法律與稅務特權；第三等級包括農民、城市勞工和有財富的市民。十八世紀末歉收，麵包漲價，更多家庭生活吃緊。",
              "sources": [
                "frCauses",
                "frTimeline"
              ]
            },
            {
              "id": "fr-finances",
              "title": "主因｜王室財政危機，改革受阻",
              "note": "多年戰爭和借款讓政府債務累積，援美支出又加重負擔。王室試圖拓寬稅源，牽涉既有特權，改革難以推行。財政危機迫使路易十六召開三級會議，把誰繳稅、誰決定規則的問題推到檯面上。",
              "sources": [
                "frCauses",
                "frEstates",
                "usAlliance"
              ]
            },
            {
              "id": "fr-trigger",
              "title": "導火線｜1789 年三級會議與表決爭議",
              "note": "五月開會後，代表爭論應按等級或按人數表決。六月十七日，第三等級代表宣布組成國民議會；二十日的網球場宣誓表明要持續集會直到制定憲法。這是財政問題轉成代表權衝突的關鍵。",
              "sources": [
                "frEstates",
                "frTimeline"
              ]
            },
            {
              "id": "fr-development",
              "title": "發展｜巴士底堡、人權宣言與共和國",
              "note": "1789 年七月十四日，巴黎民眾攻占巴士底堡。八月，議會通過《人權與公民權宣言》。1791 年成立君主立憲政體；1792 年廢除君主制，法國進入第一共和國。",
              "sources": [
                "frTimeline",
                "frBastille",
                "rights"
              ]
            },
            {
              "id": "fr-outcome",
              "title": "結果｜恐怖統治與 1799 年拿破崙政變",
              "note": "共和國成立後，對外戰爭與內部衝突使政局緊張，1793 至 1794 年出現恐怖統治。其後經過督政府，1799 年拿破崙發動政變，執政府成立。常用的革命分期以這次政變作為十年革命的終點。",
              "sources": [
                "frTimeline",
                "frConsulate"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "排出五份紀錄，重建從舊制度的壓力到拿破崙掌權的經過。背景與財政問題同時累積，請依它們在因果鏈中的位置來排。",
            "options": [
              [
                "republic",
                "攻占巴士底堡，通過宣言，走向共和"
              ],
              [
                "treasury",
                "債務與稅制改革受阻，引發王室財政危機"
              ],
              [
                "consulate",
                "政局多次更替，拿破崙政變後成立執政府"
              ],
              [
                "old-regime",
                "等級特權與物價上漲形成長期壓力"
              ],
              [
                "assembly",
                "三級會議的表決衝突，催生國民議會"
              ]
            ],
            "answer": [
              "old-regime",
              "treasury",
              "assembly",
              "republic",
              "consulate"
            ],
            "hint": "先找長期壓力與迫使國王召開會議的問題，再核對 1789、1792 和 1799 年的紀錄。"
          },
          "seal": "第二枚碎片來自革命的時間線。你已分清危機、引爆點與政體變化。下一站查宣言中的平等到了誰的生活裡。",
          "nextLabel": "前往權利檔案室，核對革命影響",
          "film": [
            "frTimelineVideo",
            "frAssemblyHall",
            "frTimelineTranscript"
          ],
          "filmTitle": "從危機到執政府｜法國大革命事件經過",
          "filmLabel": "播放事件經過影片"
        },
        {
          "id": "fr-impact",
          "label": "影響｜權利如何走進制度",
          "title": "影響｜法律平等與實際參與相差多遠？",
          "year": "1789 至 1804 年",
          "place": "法國與加勒比海",
          "lead": "檔案室有四張不同立場的文件。找出哪些制度真的改變、哪些人還在爭取權利，再看同一個問題如何跨海發展。",
          "investigation": {
            "media": "frRightsPrint",
            "alt": "印刷坊桌上的文件與背對鏡頭閱讀紙本的人。",
            "caption": "巴黎權利印件｜情境重建",
            "points": [
              {
                "clue": "fr-rights",
                "label": "人權宣言",
                "x": 24,
                "y": 31
              },
              {
                "clue": "fr-privileges",
                "label": "八月法令",
                "x": 75,
                "y": 32
              },
              {
                "clue": "fr-women",
                "label": "女公民宣言",
                "x": 24,
                "y": 73
              },
              {
                "clue": "fr-haiti",
                "label": "海地紀錄",
                "x": 74,
                "y": 73
              }
            ]
          },
          "clues": [
            {
              "id": "fr-rights",
              "title": "1789 年｜把自由、平等與國民主權寫成原則",
              "note": "《人權與公民權宣言》第一條提出人生而自由、權利平等，第三條將主權歸於國民，第六條主張法律應一體適用。這些文字成為人民檢查政權和法律的標準，也影響後來其他地方的權利文件。",
              "sources": [
                "rights",
                "frDeclaration"
              ]
            },
            {
              "id": "fr-privileges",
              "title": "1789 年｜八月法令開始拆除等級特權",
              "note": "議會在八月宣布廢除封建特權，取消許多按身分分配的特權；部分領主權利初期仍涉及贖買，改革逐步完成。這份紀錄讓我們看到，平等也需要具體修改法律。",
              "sources": [
                "frPrivileges",
                "frTimeline"
              ]
            },
            {
              "id": "fr-women",
              "title": "1791 年｜奧蘭普・德古熱追問女性的政治權利",
              "note": "女性積極參與公共討論，卻沒有平等的政治權利。德古熱以《婦女與女公民權利宣言》回應 1789 年的文本，主張女性也應平等參與立法並擔任公職。",
              "sources": [
                "gouges",
                "frWomenPolitics"
              ]
            },
            {
              "id": "fr-haiti",
              "title": "1791 至 1804 年｜聖多明哥的被奴役者爭取自由",
              "note": "革命年代的平等辯論也在法國殖民地聖多明哥展開。1791 年被奴役者大規模起義，各方經過長期抗爭，1804 年海地宣布獨立。這段歷史也要看加勒比海當地居民如何行動。",
              "sources": [
                "atlantic",
                "haiti"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 2,
            "prompt": "選兩句由檔案支持的結論，說明革命帶來的改變與權利的後續爭取。",
            "options": [
              [
                "institution",
                "宣言提出法律平等，八月法令把取消等級特權推進到制度。"
              ],
              [
                "all-equal",
                "宣言公布當天，所有法國居民都取得同樣的投票資格。"
              ],
              [
                "continued",
                "德古熱與海地的紀錄顯示，女性和殖民地居民也以自己的行動追問平等。"
              ],
              [
                "only-paris",
                "海地獨立是巴黎議會發布一份文件就完成的。"
              ]
            ],
            "answer": [
              "institution",
              "continued"
            ],
            "hint": "一份證據找制度如何改變，另一份找宣言公布後，哪些人還必須為權利採取行動。"
          },
          "seal": "你已找到平等理想與制度實踐之間的距離。手錶收到另一張巴黎座標，下一站去讀雨果時代的街頭紀錄。",
          "nextLabel": "前往 1832 年巴黎，讀《悲慘世界》"
        },
        {
          "id": "fr-miserables",
          "label": "法國大革命與《悲慘世界》",
          "title": "法國大革命與《悲慘世界》｜巴黎的年代對得上嗎？",
          "year": "1789、1832 與 1862 年",
          "place": "法國・巴黎",
          "lead": "書攤上混放著革命史、起義報導和一本小說。請先替它們標出正確的年代，再思考雨果為什麼會把法律、政治與底層人的生活寫在一起。",
          "investigation": {
            "media": "frParis1832",
            "alt": "十九世紀巴黎窄街的石板路、木窗、手推車與麵包籃。",
            "caption": "1832 年巴黎街景｜情境重建",
            "points": [
              {
                "clue": "fr-1789",
                "label": "1789 紀錄",
                "x": 24,
                "y": 31
              },
              {
                "clue": "fr-1832",
                "label": "六月起義",
                "x": 74,
                "y": 31
              },
              {
                "clue": "fr-1862",
                "label": "小說版本",
                "x": 26,
                "y": 74
              },
              {
                "clue": "fr-bread",
                "label": "麵包情節",
                "x": 74,
                "y": 74
              }
            ]
          },
          "clues": [
            {
              "id": "fr-1789",
              "title": "1789 年｜法國大革命與權利宣言",
              "note": "你在上一站看到 1789 年的巴黎民眾攻占巴士底堡。革命開始後，人們追問王權、平等和誰有資格參與政治。這份紀錄屬於路易十六時期。",
              "sources": [
                "frTimeline",
                "rights"
              ]
            },
            {
              "id": "fr-1832",
              "title": "1832 年六月｜七月王朝時期的巴黎起義",
              "note": "1830 年七月革命後，路易・菲利普成為國王。1832 年六月五至六日，巴黎在拉馬克將軍送葬期間爆發共和派起義，後來被鎮壓。《悲慘世界》採用這次起義作為小說中街壘情節的背景。",
              "sources": [
                "frJulyMonarchy",
                "frJune1832"
              ]
            },
            {
              "id": "fr-1862",
              "title": "1862 年｜雨果出版《悲慘世界》",
              "note": "雨果在 1862 年出版小說，把 1832 年的歷史事件和他創作的人物、對話與生活處境放在一起。出版年份、故事採用的歷史年份和大革命開始的年份各有自己的位置。",
              "sources": [
                "frHugo1862",
                "frReadNovel",
                "frJune1832"
              ]
            },
            {
              "id": "fr-bread",
              "title": "小說中的麵包｜法律、貧窮與生活機會",
              "note": "小說裡，尚萬強為了飢餓的家人偷麵包，遭判刑，出獄後仍面對排斥。把這個虛構人物的處境和宣言的平等原則一起讀，可以追問：有相同的法律，生活機會就會相同嗎？",
              "sources": [
                "frReadNovel",
                "rights"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 2,
            "prompt": "選兩個可以放進展覽的說明。一句要把巴黎的年代對好，一句要說出小說與革命議題的連結。",
            "options": [
              [
                "dates",
                "1789 年法國大革命、1832 年巴黎六月起義和 1862 年小說出版，各有不同的時代背景。"
              ],
              [
                "same-event",
                "小說裡的街壘就是 1789 年攻占巴士底堡的現場。"
              ],
              [
                "everyday",
                "借雨果寫的貧窮與排斥，可以追問法國大革命提出的平等，在後來的巴黎生活中如何實踐。"
              ],
              [
                "literal",
                "小說的角色對白可以直接證明每個歷史人物當時都說了同樣的話。"
              ]
            ],
            "answer": [
              "dates",
              "everyday"
            ],
            "hint": "對照大革命、六月起義和小說出版的年份，再用尚萬強的處境連回平等與尊嚴。"
          },
          "seal": "兩段巴黎歷史已對好座標。再用四站線索寫下結案，第三枚碎片就能帶你返校。",
          "nextLabel": "提交四站調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "寫四句調查結論。說明啟蒙和美國獨立的影響；把財政危機、引爆點和其中一項後果連起來；用一份檔案解釋平等推進到哪裡；最後以正確年代說明《悲慘世界》和革命議題的連結。",
        "example": "啟蒙思想提供權利與主權的觀念，美國獨立提供政治示例，法國助美的開支也加重了國債。財政危機促使國王召開三級會議，表決衝突推動國民議會成立，革命逐步走向共和。1789 年宣言提出權利平等，德古熱仍為女性爭取政治參與。《悲慘世界》寫到 1832 年巴黎六月起義，也透過人物的貧窮與排斥延續對平等的追問。",
        "sources": [
          "frCrossAtlantic",
          "frCauses",
          "frTimeline",
          "rights",
          "gouges",
          "frJune1832",
          "frHugo1862"
        ]
      },
      "sourceIntro": "九年級世界史（第 6 課）｜法國大革命的思想、經過、影響與《悲慘世界》。",
      "film": [
        "frOpeningVideo",
        "frOpeningPoster",
        "frOpeningTranscript"
      ],
      "filmCaption": "歷史情境重建 · 臺灣華語旁白 · 繁中字幕"
    },
    {
      "event": "longmen",
      "kicker": "八年級上學期・第 2 課｜2-1 民族互動與 2-2 外來文化傳入",
      "sourceIntro": "八年級東亞史（第 2 課）｜絲路與胡漢融合：秦漢長城與張騫通西域、永嘉之禍與北魏孝文帝漢化、佛教三大石窟與玄奘取經、盛唐長安胡風、三夷教與唐代女性風氣。",
      "title": "絲路與胡漢融合",
      "checked": "2026-12-30",
      "film": ["longmenVideo", "longmenPoster", "longmenTranscript"],
      "filmCaption": "〈絲路與胡漢融合〉35mm 真人實拍歷史開場影片（960×540・約 39.5 秒｜秦漢長城與絲路、永嘉南遷與北魏孝文帝漢化、盛唐長安宗教胡風與女性風氣，附年代資訊卡與同詞繁中字幕）。",
      "subtitle": "從長城對峙、胡漢融合到長安西市，農牧互動如何形塑多元唐風？",
      "era": "秦漢至隋唐（前 3–10 世紀）",
      "scene": "秦漢至盛唐｜中國・長城、河西走廊、洛陽龍門與長安",
      "opening": "中國北方草原的遊牧民族與中原的農耕民族，長年在衝突與貿易中彼此影響。秦始皇連接長城防禦匈奴，漢武帝則派張騫通西域，打通貫穿歐亞的絲綢之路。魏晉南北朝時，311 年永嘉之禍迫使北方漢人南遷、加速江南開發，入主中原的北魏孝文帝更遷都洛陽推行漢化，促成深度胡漢融合。到了唐代，唐太宗獲尊「天可汗」，人口百萬的首都長安匯聚佛教、伊斯蘭教與三夷教，街頭吹起葡萄酒、胡服與琵琶的「胡風」，唐代女性更展現騎馬打球與協議和離的開放風氣。啟動三個座標，追查多元文化如何一層層疊出盛唐氣象。",
      "bridge": "第 2 課學習重點問：「胡漢民族的互動，如何促成隋唐開放包容的社會？」課末探究活動更帶我們從《虢國夫人遊春圖》與律令條文讀懂唐代女性生活。透過三站現場調查，你將一次串起長城絲路、洛陽石窟與長安胡風。",
      "method": "區分農牧對峙與商貿交流，對照石窟文物與長安生活史料判讀文化融合",
      "insight": "秦修長城防禦北方匈奴，漢武帝派張騫通西域開闢絲路；311 年永嘉之禍帶動北人南遷與經濟重心逐漸南移，北魏孝文帝遷都洛陽、改漢姓與穿漢服加速胡漢融合；佛教自西漢末傳入、魏晉開鑿莫高窟／雲岡／龍門三大石窟，盛唐長安兼具玄奘譯經、伊斯蘭教與三夷教，並因胡風影響呈現葡萄酒、胡服、琵琶及女性較高社會自主性。",
      "cue": "先登上漢代河西走廊邊塞石臺，檢視長城防線、張騫使節符節與絲路商旅貨品。",
      "steps": [
        {
          "id": "longmen-silkroad",
          "label": "比對秦漢長城與張騫絲路",
          "fragment": "長城與絲路",
          "year": "秦朝至西漢（前 3–前 1 世紀）",
          "place": "北方邊疆長城・河西走廊與西域",
          "title": "秦修長城與漢開絲路，展現了農耕與遊牧之間哪兩種互動面貌？",
          "lead": "你站在俯瞰連綿長城的漢代邊塞石臺前。依序點選左側的烽燧與青銅弩箭、中央的紅穗符節與西域卷軸，以及右側的染色絲綢與羅馬玻璃瓶，分辨武力防禦與跨洲交流。",
          "investigation": {
            "media": "longmenSilkroad",
            "alt": "漢代河西走廊邊塞石臺情境重建：遠景是荒漠山巒與連綿夯土長城，石臺左側放著烽燧木模型與青銅弩箭箭筒，中央擺著繫有紅穗的木製使節符節與西域綠洲路線卷軸，右側堆著中國染色絲綢、羅馬吹製綠玻璃瓶與駱駝行囊。",
            "caption": "秦漢長城防線與張騫通西域絲路貨品情境重建",
            "points": [
              {
                "clue": "silk-wall",
                "label": "長城防線",
                "x": 18,
                "y": 42
              },
              {
                "clue": "silk-zhangqian",
                "label": "張騫通西域",
                "x": 50,
                "y": 80
              },
              {
                "clue": "silk-trade",
                "label": "絲路與敦煌",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "silk-wall",
              "title": "左側烽燧與弩箭｜農牧衝突與秦始皇連接長城",
              "excerpt": [
                "zh-Hant",
                "中原以農耕為主、北方草原以遊牧為主，雙方平日互通有無，但在天災或資源不足時常爆發武力衝突。秦始皇統一天下後，為防禦北方強盛的遊牧民族「匈奴」南下，將戰國時期各國原有的邊牆連接起來，形成西起臨洮、東至遼東的「長城」，成為古代重要的農牧分界線。",
                "農牧防線 · 依課本第 84、88 頁整理"
              ],
              "note": "先分清楚長城與絲路的作用：長城以「軍事防禦」為主，劃出農耕帝國與草原遊牧世界的界線。",
              "sources": [
                "unescoSilkRoads"
              ]
            },
            {
              "id": "silk-zhangqian",
              "title": "中央符節與西域圖｜漢武帝派張騫通西域與絲路開通",
              "excerpt": [
                "zh-Hant",
                "西漢漢武帝為了聯合西域國家夾擊匈奴，派遣「張騫」兩度出使西域。雖然最初軍事結盟未成，卻帶回中亞與西亞的詳盡地理見聞，並促成漢朝在西域設官治理、維護商道安全，正式打通從長安經河西走廊通往中亞、西亞乃至歐洲的陸路通道。",
                "張騫出使 · 聯合國教科文組織與課本第 84 頁"
              ],
              "note": "歷史上常有「無心插柳」的轉折：張騫奉命去談軍事聯盟，結果卻開啟貫穿歐亞大陸兩千年的陸路商貿動脈。",
              "sources": [
                "unescoSilkRoads"
              ]
            },
            {
              "id": "silk-trade",
              "title": "右側絲綢與羅馬玻璃｜絲綢遠銷大秦與佛教沿途傳入",
              "excerpt": [
                "zh-Hant",
                "這條歐亞商道因中國絲綢大量西運，遠銷至被漢朝稱為「大秦」的羅馬帝國，後世稱為「絲綢之路」（絲路）。除了絲綢、玻璃、葡萄、胡桃與汗血馬雙向流通，發源於印度的佛教也在西漢末年沿西域絲路傳入中國，在絲路重鎮敦煌留下輝煌的莫高窟石窟藝術。",
                "絲路交流 · 聯合國教科文組織與課本第 84、86 頁"
              ],
              "note": "點選下方敦煌莫高窟壁畫實景放大細看：位於河西走廊西端的敦煌，是絲路商隊補給與佛教藝術東傳的重要節點。",
              "image": {
                "media": "g8l2Mogao",
                "alt": "敦煌莫高窟石窟彩繪佛教壁畫實景照片，呈現飛天、佛像與絲路交融的色彩線條。",
                "credit": "敦煌莫高窟壁畫（UNESCO 世界遺產）· Wikimedia Commons CC BY-SA 4.0",
                "page": "https://commons.wikimedia.org/wiki/File:Mural_-_Mogao_Caves,_Dunhuang.jpg",
                "zoomLabel": "放大敦煌莫高窟佛教壁畫"
              },
              "sources": [
                "unescoSilkRoads",
                "unescoMogao"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "對照邊塞石臺的三組線索，將秦漢民族互動的關鍵作為與其歷史意義正確配對",
            "rows": [
              [
                "wall",
                "秦始皇連接北方長城"
              ],
              [
                "envoy",
                "漢武帝派張騫出使西域"
              ],
              [
                "silk",
                "絲綢之路貫通歐亞大陸"
              ]
            ],
            "options": [
              [
                "trade",
                "使中國絲綢遠銷羅馬帝國（大秦），並成為西域物產與印度佛教傳入中國的通道。"
              ],
              [
                "defense",
                "為防禦北方遊牧民族匈奴南下而建，成為中國古代重要的農牧分界線。"
              ],
              [
                "explore",
                "原為尋找盟友夾擊匈奴，意外帶回西域見聞，奠定漢朝經營西域與開通商道的基礎。"
              ]
            ],
            "answer": [
              "defense",
              "explore",
              "trade"
            ],
            "hint": "區分「秦修長城防匈奴（農牧分界線）」、「張騫原為夾擊匈奴卻開通西域」與「絲路促成絲綢西傳大秦及佛教東來」。"
          },
          "seal": "你已釐清秦漢時期長城與絲路的雙重角色。接下來跨過三百年來到魏晉南北朝的洛陽伊水石廊，追查永嘉之禍、孝文帝漢化與龍門石窟背後的民族大融合。",
          "nextLabel": "前往洛陽追查南遷與孝文帝漢化"
        },
        {
          "id": "longmen-fusion",
          "label": "追查南遷、孝文帝漢化與石窟",
          "fragment": "胡漢融合",
          "year": "西元 4–7 世紀",
          "place": "中國・洛陽龍門與江南地區",
          "title": "魏晉南北朝戰亂不斷，為何反倒加速江南開發與胡漢深度融合？",
          "lead": "你來到俯瞰伊水與龍門石窟崖壁的北魏石廊。依序點選左側的木車輪與南方河船、中央矮几上的漢服、胡靴與木簡，以及右側的石鑿與蓮花浮雕，解開南北變局。",
          "investigation": {
            "media": "longmenFusion",
            "alt": "北魏洛陽石廊情境重建：遠景是煙雨伊水與崖壁上密布的龍門石窟佛龕，前景左側放著木車輪、稻束與南方河船模型，中央漆几擺著折疊寬袖漢服、毛邊遊牧皮靴與改姓木簡，右側散落鐵鑿、木槌與石雕蓮花浮雕。",
            "caption": "永嘉之禍南遷、北魏孝文帝漢化與洛陽龍門石窟情境重建",
            "points": [
              {
                "clue": "fusion-south",
                "label": "南遷與江南",
                "x": 18,
                "y": 80
              },
              {
                "clue": "fusion-xiaowen",
                "label": "孝文帝漢化",
                "x": 50,
                "y": 42
              },
              {
                "clue": "fusion-longmen",
                "label": "龍門與融合",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "fusion-south",
              "title": "左側車輪與河船｜311 年永嘉之禍與經濟重心逐漸南移",
              "excerpt": [
                "zh-Hant",
                "東漢末年起北方草原民族陸續內遷，與漢人雜居。西元 311 年，匈奴攻陷西晉首都洛陽，史稱「永嘉之禍」，西晉隨後滅亡；晉室在南方建都健康（今南京）建立東晉。大批北方世族與農民避亂南遷，帶來充沛勞動力與先進農耕技術，大幅加速江南地區開發，促使中國經濟重心開始逐漸南移。",
                "南遷與開發 · 依課本第 85 頁整理"
              ],
              "note": "請記住因果鏈：永嘉之禍（北方戰亂）→ 大量北人攜技術南遷 → 江南加速開發 → 中國經濟重心逐漸南移。",
              "sources": [
                "unescoLongmen"
              ]
            },
            {
              "id": "fusion-xiaowen",
              "title": "中央漢服與改姓木簡｜北魏孝文帝遷都洛陽與全面漢化",
              "excerpt": [
                "zh-Hant",
                "5 世紀鮮卑族建立的「北魏」統一北方。為有效統治廣大漢人並消除胡漢隔閡，北魏孝文帝決定從北疆平城（今山西大同）遷都至中原古都「洛陽」，並大力推行漢化：改鮮卑複姓為單字漢姓（如皇族拓跋改姓元、獨孤改劉、步六孤改陸）、穿漢服、說漢語，並鼓勵鮮卑貴族與漢人世族通婚，大幅加速北方胡漢融合。",
                "孝文帝漢化 · 依課本第 85 頁表格整理"
              ],
              "note": "對照課本第 85 頁改姓表：從「拓跋→元」到穿漢服、通婚，這是遊牧政權主動吸收中原文化、促成胡漢融合的關鍵推手。",
              "sources": [
                "unescoLongmen"
              ]
            },
            {
              "id": "fusion-longmen",
              "title": "右側石鑿與蓮花浮雕｜三大石窟見證胡漢融合與唐「天可汗」",
              "excerpt": [
                "zh-Hant",
                "魏晉南北朝戰亂頻仍，強調解脫苦難的佛教大為興盛，皇室與民間合力開鑿出中國三大石窟：敦煌莫高窟、大同雲岡石窟，以及北魏遷都洛陽後開鑿並延續至盛唐的「洛陽龍門石窟」。歷經數百年融合，隋唐皇室本身即帶有胡漢通婚血統，唐太宗更因擊敗東突厥並採懷柔政策，被西北各族尊稱為「天可汗」，成為東亞國際共主。",
                "石窟與天可汗 · 聯合國教科文組織與課本第 85–86 頁"
              ],
              "note": "點選下方洛陽龍門石窟奉先寺盧舍那大佛實景放大觀察：開鑿自北魏、鼎盛於唐代的龍門石窟，完整凝結了印度佛教傳入中國並在地化的千年層次。",
              "image": {
                "media": "g8l2Longmen",
                "alt": "河南洛陽龍門石窟奉先寺唐代盧舍那大佛石雕頭像實景照片，神態莊嚴溫潤。",
                "credit": "洛陽龍門石窟奉先寺盧舍那大佛（UNESCO 世界遺產）· Wikimedia Commons CC0",
                "page": "https://commons.wikimedia.org/wiki/File:Ancient_Buddhist_Grottoes_at_Longmen-_Fengxian_Temple,_Vairocana_Buddha_Head.jpg",
                "zoomLabel": "放大洛陽龍門石窟盧舍那大佛"
              },
              "sources": [
                "unescoLongmen",
                "metTangHu"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "依時間先後，排列秦漢至唐代民族互動與胡漢融合的四個關鍵事件",
            "options": [
              [
                "xiaowen",
                "5 世紀末鮮卑北魏孝文帝自平城遷都洛陽，改漢姓、穿漢服推行漢化並開鑿龍門石窟"
              ],
              [
                "yongjia",
                "西元 311 年爆發永嘉之禍，西晉隨後滅亡，北人大量南遷加速江南開發"
              ],
              [
                "taizong",
                "西元 7 世紀唐太宗擊敗東突厥並以開放態度對待各族，被尊稱為「天可汗」"
              ],
              [
                "zhangqian",
                "西漢漢武帝派張騫出使西域，帶回見聞並開啟貫穿歐亞的絲綢之路"
              ]
            ],
            "answer": [
              "zhangqian",
              "yongjia",
              "xiaowen",
              "taizong"
            ],
            "hint": "依朝代先後排開：西漢張騫通西域 → 西晉 311 年永嘉之禍 → 南北朝北魏孝文帝漢化 → 唐代唐太宗獲尊天可汗。"
          },
          "seal": "你已串起從漢代絲路、永嘉南遷、北魏漢化到唐太宗「天可汗」的四百年大脈絡。最後一站走進夕陽下的盛唐長安西市，近距離觀察外來宗教、胡風時尚與唐代女性生活！",
          "nextLabel": "走進盛唐長安西市觀察胡風與女性"
        },
        {
          "id": "longmen-tang",
          "label": "探索盛唐長安宗教、胡風與女性",
          "fragment": "多元唐風",
          "year": "西元 7–8 世紀（盛唐）",
          "place": "唐朝首都・長安西市與坊市",
          "title": "人口百萬的唐代長安有多國際化？胡風又如何影響唐代女性生活？",
          "lead": "你站在金色斜陽中的長安西市木廊上。依序點選左側的佛經卷軸與小石碑、中央桌上的葡萄酒壺、胡麻餅與琵琶，以及右側庭院裡騎馬持球桿的唐代仕女，完成多元唐風調查。",
          "investigation": {
            "media": "longmenTang",
            "alt": "唐代長安西市木造迴廊與陽光庭院情境重建：左側案桌放著貝葉經卷、錫杖、銅香爐與刻字小石碑，中央矮几擺著銀製葡萄酒壺、剛烤好的胡麻餅、窄袖胡服與四弦木琵琶，右側木欄外庭院中兩位唐代女子身穿鮮明胡風騎裝，正騎在馬上舉著木製馬球桿。",
            "caption": "唐代長安外來宗教、胡風飲食樂舞與騎馬打球仕女情境重建",
            "points": [
              {
                "clue": "tang-religion",
                "label": "佛教與三夷教",
                "x": 18,
                "y": 44
              },
              {
                "clue": "tang-hufeng",
                "label": "長安胡風",
                "x": 50,
                "y": 82
              },
              {
                "clue": "tang-women",
                "label": "唐代女性",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "tang-religion",
              "title": "左側經卷與小石碑｜玄奘取經、伊斯蘭教與長安三夷教",
              "excerpt": [
                "zh-Hant",
                "佛教在唐代達於鼎盛，名僧「玄奘」西行赴印度（天竺）取經，返國後於長安大規模翻譯佛經，使佛教更加深入中國社會。同時，隨著絲路與海商往來，伊斯蘭教傳入中國（今廣州懷聖寺為中國現存最古老清真寺之一，融合中式飛簷風格）；長安城內更有許多中亞「粟特」商旅活動，並傳入祆教、景教（基督教一支，留有《大秦景教流行中國碑》）與摩尼教，合稱「三夷教」。",
                "外來宗教 · 依課本第 86、89 頁整理"
              ],
              "note": "盛唐長安不只信仰本土道教與儒學，還並存漢化佛教、伊斯蘭教與三夷教，是當時世界首屈一指的宗教與國際都會。",
              "sources": [
                "metTangHu",
                "unescoSilkRoads"
              ]
            },
            {
              "id": "tang-hufeng",
              "title": "中央酒壺、胡麻餅與琵琶｜百萬棋盤格都城裡的「胡風」時尚",
              "excerpt": [
                "zh-Hant",
                "唐代長安城人口達百萬，規劃為整齊棋盤格狀，嚴格區分宮城、皇城、住宅區「里坊」與商業區「東市、西市」（西市匯集大批外國胡商）。唐人對外來文化極為喜愛，飲食流行「葡萄酒」與「胡麻餅」，衣著風靡輕便的短衣窄袖「胡服」，音樂舞蹈則盛行「琵琶」與「胡旋舞」（出土的《唐三彩駱駝載樂俑》即生動呈現胡人騎駝演奏的風貌），史稱「胡風」。",
                "長安與胡風 · 依課本第 86、89 頁整理"
              ],
              "note": "注意「胡」並非貶義，而是唐人對北方與西域各族文化的統稱；從吃胡麻餅、喝葡萄酒到穿胡服跳胡旋舞，胡風早已融入盛唐日常。",
              "sources": [
                "metTangHu"
              ]
            },
            {
              "id": "tang-women",
              "title": "右側騎馬仕女｜唐代女性較高自主性、協議「和離」與馬球熱潮",
              "excerpt": [
                "zh-Hant",
                "受到長期胡漢融合與北方遊牧民族重視女性活動能力的風氣影響，唐代女性享有相對較高的社會自主性：唐代律令明文允許夫妻若感情不合可協議離婚，稱為「和離」，女性離婚或守寡後再嫁亦不罕見（甚至多位唐代公主曾再嫁）；在休閒活動上，女性穿胡服騎馬踏青、打「馬球」成為長安貴族與民間的流行風景。",
                "唐代女性探究 · 依課本第 90–91 頁探究活動整理"
              ],
              "note": "點選下方唐代張萱《虢國夫人遊春圖》放大觀察：畫中唐代貴族女性大方身著鮮麗服飾、親自騎馬出遊，完全打破後世對古代女性「大門不出」的刻板印象！",
              "image": {
                "media": "g8l2SpringOuting",
                "alt": "唐代張萱《虢國夫人遊春圖》（宋摹本）畫卷局部，描繪唐代貴族女性盛裝騎馬郊遊的生動神態。",
                "credit": "唐・張萱《虢國夫人遊春圖》（宋摹本）· Wikimedia Commons 公有領域",
                "page": "https://commons.wikimedia.org/wiki/File:Spring_Outing_of_the_Tang_Court.jpg",
                "zoomLabel": "放大《虢國夫人遊春圖》局部"
              },
              "sources": [
                "metTangHu"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 2,
            "prompt": "對照長安西市的三組史料，哪兩項敘述最能準確說明盛唐社會的開放與胡風影響？",
            "options": [
              [
                "cosmo",
                "長安匯聚玄奘譯經的佛教、伊斯蘭教與三夷教（祆教、景教、摩尼教），飲食服飾與音樂吹起葡萄酒、胡服與琵琶等胡風。"
              ],
              [
                "closed",
                "唐朝政府嚴禁外國商人進入長安西市，並下令銷毀所有佛教石窟與外來宗教經典。"
              ],
              [
                "women",
                "受北方胡風影響，唐代女性自主性相對較高，律令允許夫妻協議「和離」，女性也流行穿胡服騎馬踏青與打馬球。"
              ],
              [
                "unplanned",
                "唐代長安毫無城市規劃，皇宮、民宅與商業市集完全隨意混建在一起。"
              ]
            ],
            "answer": [
              "cosmo",
              "women"
            ],
            "hint": "回看長安的宗教多元、胡風生活，以及課本第 90–91 頁「和離」與《虢國夫人遊春圖》騎馬打球史料。"
          },
          "seal": "你已集齊〈絲路與胡漢融合〉的三枚時光碎片：從秦漢長城與張騫絲路、永嘉南遷與北魏孝文帝漢化，到盛唐長安的多元宗教、胡風與女性自主。整理證據提交結論吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站線索寫下結案結論：從秦漢到魏晉南北朝，農耕與遊牧民族如何透過衝突、遷徙與漢化逐步融合？這種長期互動又在盛唐長安留下了哪些宗教、生活與女性風氣特色？",
        "example": "秦漢時期農牧互動兼具衝突與交流：秦始皇修長城防禦匈奴成為農牧分界線，漢武帝派張騫通西域開闢絲路，讓中國絲綢遠銷羅馬並引進西域物產與佛教。311 年永嘉之禍引發北方漢人南遷、加速江南開發與經濟重心南移；北方鮮卑北魏孝文帝則遷都洛陽、改漢姓、穿漢服並開鑿龍門石窟，大幅促成胡漢融合。到了唐代，唐太宗獲尊「天可汗」，百萬人口的棋盤格首都長安不僅佛教（玄奘取經譯經）、伊斯蘭教與三夷教並存，更吹起葡萄酒、胡麻餅、胡服與琵琶等「胡風」，連唐代女性都在胡風影響下展現較高自主性，能協議「和離」並大方騎馬郊遊、打馬球。",
        "sources": [
          "unescoSilkRoads",
          "unescoMogao",
          "unescoLongmen",
          "metTangHu"
        ]
      }
    },
    {
      "event": "taika",
      "kicker": "八年級上學期・第 2 課｜2-2 中國文化外傳與東亞文化圈",
      "sourceIntro": "八年級東亞史（第 2 課）｜隋唐與東亞文化圈：文成公主和親吐蕃、751 年怛羅斯之戰造紙術西傳大食、新羅君子國與《禮賓圖》、日本遣唐使、假名與大化革新、東亞文化圈四大要素。",
      "title": "隋唐與東亞文化圈",
      "checked": "2026-12-31",
      "film": ["taikaVideo", "taikaPoster", "taikaTranscript"],
      "filmCaption": "〈隋唐與東亞文化圈〉35mm 真人實拍歷史開場影片（960×540・約 39.5 秒｜和親吐蕃與造紙西傳、新羅君子國、遣唐使、大化革新與假名創製、東亞文化圈四大支柱，附年代資訊卡與同詞繁中字幕）。",
      "subtitle": "從長安鴻臚寺走向吐蕃、大食、新羅與日本，中國文化如何形塑東亞文化圈？",
      "era": "隋唐時期（西元 7–9 世紀）",
      "scene": "7–9 世紀｜唐長安・吐蕃・大食・新羅與日本飛鳥",
      "opening": "盛唐不只熱烈吸收來自印度、波斯與中亞的外來文化，更將自身的制度、文字、宗教與技術大方傳向四面八方。在西邊，唐太宗以文成公主和親吐蕃，開啟漢藏交流；751 年唐軍在怛羅斯之戰敗給大食（阿拉伯帝國），卻意外讓造紙工匠把造紙術西傳歐洲。在東邊，朝鮮半島的新羅全面引進唐制被讚為「君子國」，日本更屢派遣唐使、推動效法唐朝律令的「大化革新」，並從漢字衍化出平假名與片假名。啟動三個座標，追查橫跨數國的「東亞文化圈」如何成形。",
      "bridge": "第 2 課 2-2 問：「隋唐文化外傳時，周邊國家是全盤照抄，還是會結合本土需求改造？」從鴻臚寺外交長桌、飛鳥原木官署到長安藏書閣，你將用文物與制度證據回答這個核心問題。",
      "method": "區分西傳（吐蕃、大食）與東傳（新羅、日本）路徑，歸納東亞文化圈共同要素",
      "insight": "隋唐文化外傳兼具多元管道：和親（文成公主入吐蕃）、戰爭俘虜（751 怛羅斯之戰造紙術經大食西傳）、使節與留學生（新羅君子國、日本遣隋使／遣唐使與僧侶圓仁）。日本在 7 世紀中葉推行「大化革新」（唐化運動）仿效唐代律令與都城，並依漢字楷書偏旁與草書創製片假名、平假名；最終以「漢字、儒學、佛教、律令制度」四大支柱形成影響深遠的東亞文化圈。",
      "cue": "先走進長安鴻臚寺的外交接待長廊，檢視和親吐蕃的嫁妝箱、西傳大食的抄紙竹簾與新羅使節禮器。",
      "steps": [
        {
          "id": "taika-west",
          "label": "追查吐蕃、大食與新羅交流",
          "fragment": "四方使節",
          "year": "西元 7–8 世紀",
          "place": "唐長安鴻臚寺・吐蕃・怛羅斯・新羅",
          "title": "和親、戰事與使節往來，各自把什麼唐代文化帶往吐蕃、大食與新羅？",
          "lead": "你走進長安鴻臚寺（接待外賓的中央官署）的長廊。依序點選左側的紅漆嫁妝箱、中央的抄紙竹簾與濕紙，以及右側的青瓷執壺與新羅朝服，核對三條截然不同的外傳路線。",
          "investigation": {
            "media": "taikaWest",
            "alt": "唐代長安鴻臚寺接待長桌情境重建：左側敞開的紅漆嫁妝箱裝著穀種布袋、茶磚、草藥與絲綢捲並旁置高原路線圖，中央擺著竹製抄紙簾框、微濕桑皮紙與西域商道卷，右側陳列鎏金外交符牌、折疊新羅絲質朝服與青瓷執壺。",
            "caption": "文成公主和親吐蕃、造紙術西傳大食與新羅外交禮賓情境重建",
            "points": [
              {
                "clue": "west-tibet",
                "label": "和親吐蕃",
                "x": 18,
                "y": 42
              },
              {
                "clue": "west-talas",
                "label": "造紙西傳",
                "x": 50,
                "y": 80
              },
              {
                "clue": "west-silla",
                "label": "新羅君子國",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "west-tibet",
              "title": "左側紅漆嫁妝箱｜唐太宗文成公主和親吐蕃，促進漢藏交流",
              "excerpt": [
                "zh-Hant",
                "唐朝西鄰青藏高原上的「吐蕃」（今西藏一帶）。唐太宗採取和親政策，將「文成公主」嫁給吐蕃贊普松贊干布。文成公主入藏時隨行攜帶中原穀物種子、農工技藝、醫藥典籍、茶葉與佛像書籍，不僅維繫漢藏和平，更大幅促進高原與中原的文化經濟交流。",
                "漢藏和親 · 依課本第 87 頁整理"
              ],
              "note": "和親不只是政治聯姻，隨行的工匠、典籍、茶葉與農技更成為跨高原文化傳播的重要載體。",
              "sources": [
                "metTangHu"
              ]
            },
            {
              "id": "west-talas",
              "title": "中央竹簾與桑皮紙｜751 年怛羅斯之戰與造紙術西傳大食",
              "excerpt": [
                "zh-Hant",
                "西元 8 世紀（751 年），向西擴張的唐朝軍隊與中亞強權「大食」（阿拉伯帝國）在「怛羅斯」爆發戰役，唐軍戰敗。隨軍被俘的中國造紙工匠被帶往撒馬爾罕等地設廠造紙，使中國發明的造紙術透過阿拉伯世界一路西傳至北非與歐洲，對後來歐洲文藝復興與知識普及影響深遠。",
                "怛羅斯與造紙術 · 依課本第 87 頁整理"
              ],
              "note": "跨冊連結九上第 3 課！阿拉伯帝國正是在獲得這項造紙術後，結合巴格達翻譯運動，把大量知識保存並傳回歐洲。",
              "sources": [
                "unescoSilkRoads"
              ]
            },
            {
              "id": "west-silla",
              "title": "右側朝服與青瓷｜朝鮮半島「新羅」引進唐制，獲讚「君子國」",
              "excerpt": [
                "zh-Hant",
                "朝鮮半島的「新羅」與唐朝往來極為密切，大量派遣使節與留學生赴長安學習，全面引進中國的儒學、佛教、衣冠禮儀、曆法、律令制度與漢字，國內文化水準與禮儀教化深受唐朝肯定，因此被唐人譽為「君子國」。唐章懷太子墓壁畫《禮賓圖》即忠實描繪唐代鴻臚寺官員接待包含新羅、東羅馬、吐蕃等地外賓的盛況。",
                "新羅與禮賓圖 · 依課本第 87 頁整理"
              ],
              "note": "點選下方唐章懷太子墓壁畫《禮賓圖》放大觀察：左側三位唐朝鴻臚寺官員正神情從容地接待右側三名服飾、帽冠截然不同的外國使節！",
              "image": {
                "media": "g8l2Libintu",
                "alt": "唐代章懷太子墓壁畫《禮賓圖》真跡照片，左側三名唐朝鴻臚寺官員正與右側三名服飾各異的外國使節交談。",
                "credit": "唐・章懷太子墓壁畫《禮賓圖》（陝西歷史博物館藏）· Wikimedia Commons 公有領域",
                "page": "https://commons.wikimedia.org/wiki/File:Li_Xian%27s_tomb,_ambassadors.jpg",
                "zoomLabel": "放大唐代《禮賓圖》壁畫"
              },
              "sources": [
                "metTangHu"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "對照鴻臚寺長桌的三組史料，將三個往來對象與其代表性的文化傳播成果正確配對",
            "rows": [
              [
                "tibet",
                "青藏高原・吐蕃（文成公主和親）"
              ],
              [
                "arab",
                "中亞西亞・大食（751 年怛羅斯之戰）"
              ],
              [
                "silla",
                "朝鮮半島・新羅（使節與留學生）"
              ]
            ],
            "options": [
              [
                "paper",
                "唐軍戰敗後隨軍工匠被俘，使中國造紙術經阿拉伯帝國一路西傳至歐洲。"
              ],
              [
                "gentleman",
                "引進儒學、佛教、衣冠、曆法、律令與漢字，因重視禮儀教化被唐人讚為「君子國」。"
              ],
              [
                "marriage",
                "帶來中原穀種、工藝、醫藥、茶葉與書籍，開啟深遠的漢藏和平與文化交流。"
              ]
            ],
            "answer": [
              "marriage",
              "paper",
              "gentleman"
            ],
            "hint": "分別對應「吐蕃＝文成公主和親」、「大食＝怛羅斯之戰造紙術西傳」、「新羅＝全面引進唐制被稱君子國」。"
          },
          "seal": "你已掌握唐文化向吐蕃、大食與新羅傳播的三條路徑。接下來跨海東渡日本飛鳥時代的原木官署，看看日本如何把唐文化吸收並改造成自己的文字與制度！",
          "nextLabel": "東渡日本追查遣唐使與大化革新"
        },
        {
          "id": "taika-japan",
          "label": "解密遣唐使、假名與大化革新",
          "fragment": "唐化與創新",
          "year": "西元 7–9 世紀",
          "place": "日本・飛鳥與奈良",
          "title": "日本學習盛唐時，如何一方面推動「大化革新」，又創製出本土的假名？",
          "lead": "你站在雲霧繚繞的日本飛鳥時期原木官署走廊。依序點選左側的遣唐使船與茶碗、中央的和紙硯台與木簡，以及右側的朱印詔書與戶籍木簡，辨認「引進」與「創新」。",
          "investigation": {
            "media": "taikaJapan",
            "alt": "7 世紀日本飛鳥時代原木官署走廊情境重建：遠景是霧中青山，左側放著木製遠洋遣唐使船模型、陶製綠茶碗與佛經卷，中央攤開手工和紙、黑硯台、毛筆與書寫練習木簡，右側擺著蓋有朱印的絲質改革詔書、量地木尺與成捆戶籍木簡。",
            "caption": "日本遣唐使、假名創製與 645 年大化革新情境重建",
            "points": [
              {
                "clue": "jp-envoys",
                "label": "遣唐使東傳",
                "x": 18,
                "y": 42
              },
              {
                "clue": "jp-kana",
                "label": "假名源漢字",
                "x": 50,
                "y": 80
              },
              {
                "clue": "jp-taika",
                "label": "大化革新",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "jp-envoys",
              "title": "左側使船與茶碗｜遣隋使、遣唐使與鑑真／圓仁的跨海交流",
              "excerpt": [
                "zh-Hant",
                "為了學習中國先進文化與制度，日本自隋唐起屢次冒險渡海派遣「遣隋使」與「遣唐使」，隨行包含大批留學生與留學僧（如日僧圓仁留下珍貴見聞錄《入唐求法巡禮行記》），將唐代的飲茶習慣、建築藝術、書法、服飾與佛法帶回日本；唐代高僧鑑真亦六度東渡赴日傳授佛法，在奈良興建仿唐式樣的唐招提寺。",
                "遣唐使交流 · 聯合國教科文組織與課本第 87 頁"
              ],
              "note": "點選下方日本奈良「唐招提寺金堂」實景照放大檢視：這座 8 世紀由鑑真和尚創建的寺院，至今仍完整保留盛唐宏偉舒展的斗拱與歇山屋頂木構美學！",
              "image": {
                "media": "g8l2Toshodaiji",
                "alt": "日本奈良唐招提寺金堂實景照片，展現盛唐時期宏偉平緩的瓦頂、朱柱與斗拱木造建築特色。",
                "credit": "日本奈良唐招提寺金堂（UNESCO 世界遺產）· Wikimedia Commons CC0",
                "page": "https://commons.wikimedia.org/wiki/File:Toshodai-ji,_kondou.jpg",
                "zoomLabel": "放大日本奈良唐招提寺金堂"
              },
              "sources": [
                "unescoToshodaiji"
              ]
            },
            {
              "id": "jp-kana",
              "title": "中央和紙與硯台｜從漢字楷書偏旁與草書創製「片假名」與「平假名」",
              "excerpt": [
                "zh-Hant",
                "日本原本沒有自己的文字，起初借用漢字記錄日語。為了更方便書寫日語發音，日本人逐步改造漢字：取漢字「楷書」的偏旁部首創製出筆畫剛直的「片假名」（如「阿」→ア、「伊」→イ），又將漢字「草書」簡化為筆畫圓潤流暢的「平假名」（如「安」→あ、「以」→い），展現吸收外來文化後的本土創新。",
                "假名創製 · 依課本第 87 頁圖解整理"
              ],
              "note": "這是考試常考重點：片假名來自漢字「楷書」偏旁、平假名來自漢字「草書」簡化——外來文化傳入後往往會結合本土語言再創造！",
              "sources": [
                "columbiaTaika"
              ]
            },
            {
              "id": "jp-taika",
              "title": "右側朱印詔書與戶籍簡｜7 世紀中葉「大化革新」（唐化運動）",
              "excerpt": [
                "zh-Hant",
                "西元 7 世紀中葉（645 年起），日本朝廷借鏡隋唐強盛的治理經驗，推動全面性的「大化革新」（大化改新）：頒布改革詔書、效法唐代中央集權官制與律令制度，重新規劃地方行政、清查編造戶籍並管理土地稅收。這場全盤引進唐朝制度與文化的改革，史稱「唐化運動」，大幅強化了日本天皇與中央朝廷的統治力量。",
                "大化革新 · 哥倫比亞大學史料與課本第 87 頁"
              ],
              "note": "把 645 年日本大化革新和八上第 1 課秦代郡縣編戶連起來看：透過清查戶籍、管理土地與重組地方官制，都是把分散權力收歸中央的核心手段。",
              "sources": [
                "columbiaTaika"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 2,
            "prompt": "對照日本飛鳥官署的三組史料，哪兩項敘述正確呈現了隋唐時期日本吸收與改造中國文化的史實？",
            "options": [
              [
                "reform",
                "日本多次派遣隋使與遣唐使赴中學習，並於 7 世紀中葉推動效法唐代律令與中央官制的「大化革新」（唐化運動）。"
              ],
              [
                "kana",
                "日本以漢字為基礎發展本土文字，由漢字楷書偏旁創製「片假名」、由漢字草書簡化創製「平假名」。"
              ],
              [
                "ban",
                "日本在大化革新後全面禁止漢字、佛教與飲茶，拒絕與唐朝往來。"
              ],
              [
                "conquer",
                "日本是因派遣軍隊攻占唐朝首都長安，才將唐代律令與建築帶回本土。"
              ]
            ],
            "answer": [
              "reform",
              "kana"
            ],
            "hint": "同時抓住「遣唐使＋大化革新（唐化運動）」與「楷書偏旁→片假名、草書→平假名」兩項核心史實。"
          },
          "seal": "你已看懂日本如何透過遣唐使、大化革新與假名創製，把唐文化融入本土。最後一站回到俯瞰棋盤大道與大雁塔的長安藏書閣露臺，總結整個「東亞文化圈」的四大共同支柱！",
          "nextLabel": "登上長安藏書閣總結東亞文化圈"
        },
        {
          "id": "taika-sphere",
          "label": "總結東亞文化圈四大共同支柱",
          "fragment": "東亞文化圈",
          "year": "隋唐以降",
          "place": "中國長安與東亞各國（韓、日、越等）",
          "title": "為什麼說隋唐奠定了「東亞文化圈」？它共享哪四大核心要素？",
          "lead": "你登上俯瞰長安棋盤大道與大雁塔的藏書閣露臺。依序點選左側的雕版與典籍、中央的香爐佛經與木塔，以及右側的黃綾律令與棋盤都城模型，拼出東亞文化圈全圖。",
          "investigation": {
            "media": "taikaSphere",
            "alt": "唐代長安皇家藏書閣石欄露臺情境重建：遠景俯瞰筆直林蔭大道與多層方形大雁塔，前景左側放著木雕印版、毛筆與儒學經典，中央是鎏金香爐、翻譯佛經與木製佛塔模型，右側擺著黃綾包覆的律令卷軸與長安棋盤格都城木雕模型。",
            "caption": "東亞文化圈四大支柱：漢字、儒學、佛教與律令都城情境重建",
            "points": [
              {
                "clue": "sphere-writing",
                "label": "漢字與儒學",
                "x": 18,
                "y": 80
              },
              {
                "clue": "sphere-buddhism",
                "label": "佛教交流",
                "x": 50,
                "y": 42
              },
              {
                "clue": "sphere-law",
                "label": "律令與都城",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "sphere-writing",
              "title": "左側雕版與經典｜「漢字」與「儒學」成為東亞共通書面語與倫理基礎",
              "excerpt": [
                "zh-Hant",
                "以中國文化為核心，周邊的朝鮮半島、日本與越南等地長期共享四大文化支柱。首先是「漢字」——在各國本土文字尚未普及前，漢字是東亞跨國外交、史書與學術的共通書寫工具；其次是「儒學」——重視孝悌、禮義與修身治國的儒家經典，成為東亞各國官員養成與社會倫理的共同語言。",
                "漢字與儒學 · 依課本第 87 頁整理"
              ],
              "note": "即使口語完全不通，當年長安街頭的唐朝文人、新羅留學生與日本遣唐使，只要拿出紙筆寫下漢字「筆談」，就能順暢交流！",
              "sources": [
                "metTangHu"
              ]
            },
            {
              "id": "sphere-buddhism",
              "title": "中央香爐與木塔｜「漢化佛教」與西安大雁塔見證的跨國信仰網",
              "excerpt": [
                "zh-Hant",
                "第三大支柱是經中國翻譯與在地化後的「佛教」。發源於印度的佛教在中國歷經玄奘等高僧譯經與宗派發展後，再由中國向東傳往朝鮮半島與日本（如新羅與日本高僧皆赴長安求法，日本更建立唐招提寺與東大寺），使大乘漢化佛教成為東亞共享的信仰與藝術語言。",
                "漢化佛教 · 聯合國教科文組織與課本第 86–87 頁"
              ],
              "note": "點選下方西安「大雁塔」實景照片放大檢視：這座建於唐高宗永徽年間的磚塔，正是當年玄奘法師存放自印度帶回的佛經與譯經之處，是盛唐佛教與絲路交流的永恆地標。",
              "image": {
                "media": "g8l2Dayanta",
                "alt": "陝西西安大雁塔七層方形磚塔實景照片，建於唐代長安大慈恩寺，為玄奘存放與翻譯佛經之處。",
                "credit": "西安大雁塔（UNESCO 絲路世界遺產）· Wikimedia Commons CC BY-SA 4.0",
                "page": "https://commons.wikimedia.org/wiki/File:Giant_Wild_Goose_Pagoda,_Xi%27an,_May,_2018-1.jpg",
                "zoomLabel": "放大西安大雁塔實景"
              },
              "sources": [
                "unescoDayanta",
                "unescoToshodaiji"
              ]
            },
            {
              "id": "sphere-law",
              "title": "右側黃綾律令與棋盤模型｜「律令制度」與長安棋盤都城的跨國影響",
              "excerpt": [
                "zh-Hant",
                "第四大支柱是完備的「律令制度」（刑律與行政法令體系）與典章城市規劃。唐代健全的中央官制、律令法典，以及整齊對稱的長安棋盤格都城格局，深受新羅與日本景仰——日本大化革新仿效唐代律令，連後來的平城京（奈良）與平安京（京都）也以長安為藍本營建，共同形塑影響千年的「東亞文化圈」。",
                "律令與都城 · 依課本第 87、89 頁整理"
              ],
              "note": "請牢記「東亞文化圈」四大核心要素：漢字、儒學、佛教、律令制度——周邊各國並非被動複製，而是在這套共同框架上發展出各自的民族特色。",
              "sources": [
                "columbiaTaika",
                "unescoDayanta"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "對照長安藏書閣的三組線索，將東亞文化圈的核心支柱與其在周邊國家的具體展現配對",
            "rows": [
              [
                "writing",
                "漢字與儒學"
              ],
              [
                "buddhism",
                "漢化佛教交流"
              ],
              [
                "law",
                "唐代律令與棋盤都城"
              ]
            ],
            "options": [
              [
                "cityLaw",
                "成為日本大化革新（唐化運動）建立中央官制，以及營建奈良、京都都城的典範。"
              ],
              [
                "script",
                "成為東亞各國跨國筆談、史籍書寫與倫理教育的共同基礎，日本更據以創製平片假名。"
              ],
              [
                "monk",
                "經玄奘於長安大雁塔譯經發展後東傳韓日，日僧赴唐求法、鑑真東渡興建唐招提寺。"
              ]
            ],
            "answer": [
              "script",
              "monk",
              "cityLaw"
            ],
            "hint": "將「漢字儒學→共通書寫與假名源頭」、「漢化佛教→大雁塔譯經與唐招提寺」、「律令都城→大化革新與奈良京都」一一對應。"
          },
          "seal": "你已集齊〈隋唐與東亞文化圈〉的三枚時光碎片：看懂了吐蕃、大食與新羅的交流路徑，解密了日本遣唐使、假名與大化革新，更完整拼出東亞文化圈四大支柱！整理證據提交結論吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站線索寫下結案結論：隋唐文化如何透過不同途徑傳向吐蕃、大食、新羅與日本？周邊國家又如何共享「東亞文化圈」四大核心要素並融入本土創新？",
        "example": "隋唐文化透過多元途徑外傳：唐太宗以文成公主和親吐蕃，帶去穀種、茶葉、醫藥與工藝促進漢藏交流；751 年怛羅斯之戰唐軍敗於大食，隨軍造紙工匠被俘，意外促成造紙術經阿拉伯帝國西傳歐洲。在東亞方面，新羅引進儒學、佛教、衣冠、律令與漢字而被讚為「君子國」；日本則屢派遣隋使、遣唐使，推動效法唐代律令與中央官制的「大化革新」（唐化運動），並依漢字楷書偏旁創製片假名、依草書創製平假名。最終以「漢字、儒學、佛教、律令制度」四大要素為核心，結合各國本土改造，形塑出影響深遠的「東亞文化圈」。",
        "sources": [
          "unescoSilkRoads",
          "metTangHu",
          "columbiaTaika",
          "unescoToshodaiji",
          "unescoDayanta"
        ]
      }
    },
    {
      "event": "mongol-empire",
      "kicker": "八年級上學期・第 3 課｜3-1 遼宋金的國際互動與 3-2 蒙古帝國崛起與元朝統治",
      "sourceIntro": "八年級東亞史（第 3 課）｜遼宋金與蒙古帝國：契丹建遼與燕雲十六州、澶淵之盟對等外交、靖康之禍與南宋、成吉思汗三次西征與四大汗國、忽必烈建元滅南宋、元朝四種族等級與歐亞驛站。",
      "title": "遼宋金與蒙古帝國",
      "checked": "2027-01-01",
      "film": ["mongolVideo", "mongolPoster", "mongolTranscript"],
      "filmCaption": "〈遼宋金與蒙古帝國〉35mm 真人實拍歷史開場影片（960×540・約 39.5 秒｜燕雲十六州與澶淵之盟、靖康南遷、蒙古西征四大汗國、忽必烈建元與四種族等級驛站，附年代資訊卡與同詞繁中字幕）。",
      "subtitle": "從遼宋金戰和並立到蒙古跨洲帝國，多民族政權如何重塑歐亞秩序？",
      "era": "宋元時期（西元 10–14 世紀）",
      "scene": "960–1368 年｜長城燕雲・汴京・臨安・元大都",
      "opening": "唐朝滅亡後，中國不再只有單一強權獨大，而是進入契丹（遼）、北宋、西夏、女真（金）與南宋長期並立、時戰時和的多元格局。契丹取得燕雲十六州讓長城失去屏障，北宋以「澶淵之盟」歲幣換來百年和平與對等外交；但聯金滅遼反引來 1127 年「靖康之禍」，宋室南遷臨安。13 世紀初，鐵木真統一蒙古獲尊「成吉思汗」，與繼位者發動三次西征建立四大汗國；其孫忽必烈定都大都建元滅宋，成為第一個統治全中國的草原民族，卻也以四種族等級統治埋下動盪。啟動三個座標，追查四百年間政權版圖如何劇烈翻轉。",
      "bridge": "第 3 課提問：「契丹、女真與漢人間如何交流互動？13 世紀的蒙古人又如何建立跨越歐亞的帝國？」課本第 96 頁更以六張演變圖考驗我們串聯遼、宋、西夏、金與蒙古的關係。透過三站現場調查，把每場戰和因果一次看懂。",
      "method": "比對邊疆形勢、盟約文書與族群等級制度，串聯遼宋金至元朝的政權演變",
      "insight": "契丹建遼取燕雲十六州使長城失守；北宋重文輕武，與遼訂「澶淵之盟」以歲幣換和平並確立君主兄弟對等外交；東北女真建金，北宋聯金滅遼後反遭 1127 年靖康之禍滅亡，南宋與金隔長江對峙。13 世紀初成吉思汗統一蒙古並與後繼者三次西征建四大汗國、聯宋滅金；忽必烈建元定都大都、1279 年滅南宋統治全中國，設蒙古人／色目人／漢人／南人四等級並廣設驛站，後因財政紊亂與災荒民變滅亡。",
      "cue": "先登上十至十二世紀的北方關隘烽火臺石桌，核對燕雲十六州、澶淵之盟與靖康之禍三組檔案。",
      "steps": [
        {
          "id": "mongol-liao-song",
          "label": "查明遼宋金的戰和與南遷",
          "fragment": "遼宋金對峙",
          "year": "西元 10–12 世紀",
          "place": "燕雲十六州・汴京（開封）・臨安（杭州）",
          "title": "北宋為何與遼訂立「澶淵之盟」？又為何會在「靖康之禍」後南遷？",
          "lead": "你站在俯瞰北方山關的邊塞石桌前。依序點選左側的獵鷹皮手套與反曲弓、中央的銀錠絲絹與黃綾和約，以及右側的鐵盔與長江水系圖，釐清遼、宋、金的戰和轉折。",
          "investigation": {
            "media": "mongolLiaoSong",
            "alt": "十至十二世紀北方關隘軍事石桌情境重建：左側放著契丹獵鷹皮手套、反曲複合弓與燕雲十六州邊關地圖，中央擺著銀錠、染色絲綢捲與蓋有對等雙紅印的黃綾盟約，右側放著官印、宋軍鐵盔與長江流域地圖，遠景為連綿山關與長城。",
            "caption": "契丹燕雲十六州、澶淵之盟歲幣盟約與靖康之禍南遷情境重建",
            "points": [
              {
                "clue": "ls-yanyun",
                "label": "契丹與燕雲",
                "x": 18,
                "y": 42
              },
              {
                "clue": "ls-chanyuan",
                "label": "澶淵之盟",
                "x": 50,
                "y": 80
              },
              {
                "clue": "ls-jingkang",
                "label": "靖康與南宋",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "ls-yanyun",
              "title": "左側獵鷹手套與邊防圖｜契丹建遼與「燕雲十六州」使長城失守",
              "excerpt": [
                "zh-Hant",
                "唐朝滅亡後，北方草原的「契丹人」（習俗採髡髮、圓領窄袖、擅長攜鷹出獵）趁勢建立遼國，並南下取得兼具農業與軍事戰略價值的「燕雲十六州」（今北京、山西北部一帶）。由於燕雲十六州位於長城以南，契丹占領此地後，長城便失去原本阻擋北方騎兵南下的防禦功能；西北西夏與東北女真皆曾向強盛的遼國稱臣。",
                "契丹建遼 · 依課本第 94 頁與圖 2-3-2 整理"
              ],
              "note": "點選下方位於燕雲十六州「應州」境內的遼代「山西應縣木塔」（佛宮寺釋迦塔）實景放大觀察：這座建於遼清寧二年（1056 年）的世界現存最高古木塔，見證了契丹遼國控制燕雲十六州後的雄厚國力與胡漢工藝交融。",
              "image": {
                "media": "g8l3Khitan",
                "alt": "山西應縣遼代佛宮寺釋迦塔（應縣木塔）實景照片，八角九層純木構樓閣高聳入雲，建於遼代統治下的燕雲十六州應州。",
                "credit": "山西應縣遼代佛宮寺釋迦塔（燕雲十六州・應州）· Wikimedia Commons CC BY 2.0",
                "page": "https://commons.wikimedia.org/wiki/File:Fogong_Pagoda_1.jpg",
                "zoomLabel": "放大遼代應縣木塔實景"
              },
              "sources": [
                "unescoYingxian"
              ]
            },
            {
              "id": "ls-chanyuan",
              "title": "中央銀錠、絲絹與雙印盟約｜北宋重文輕武與「澶淵之盟」對等外交",
              "excerpt": [
                "zh-Hant",
                "西元 960 年，趙匡胤建立宋朝，定都汴京（今河南開封），史稱「北宋」（宋太祖）。北宋鑑於唐末五代武人專權而偏重文人政治，影響軍事戰力，多次收復燕雲十六州未果。宋真宗時遼軍大舉南下，雙方在澶州（澶淵）訂立「澶淵之盟」：北宋每年支付遼國銀、絹作為「歲幣」換取百年和平，雙方劃定疆界且君主以「兄弟」互稱，打破傳統中原帝國以天朝自居的對外關係，建立「對等外交」。",
                "澶淵之盟 · 依課本第 95 頁正文與充電站整理"
              ],
              "note": "抓住兩個關鍵詞：「歲幣」（以財物換和平、帶動兩國長期安定與邊境貿易）以及「兄弟互稱」（對等外交，不同於傳統冊封朝貢）。",
              "sources": [
                "metSongYuan"
              ]
            },
            {
              "id": "ls-jingkang",
              "title": "右側宋軍鐵盔與長江圖｜聯金滅遼反召「靖康之禍」，宋室南遷成南宋",
              "excerpt": [
                "zh-Hant",
                "北宋晚期，原居中國東北的「女真人」建立金國並攻遼。北宋一度採取「聯金滅遼」策略，卻在並肩作戰中暴露宋軍衰弱。金滅遼後立刻轉向攻宋，於西元 1127 年（北宋靖康 2 年）攻破汴京、俘虜宋朝皇室，史稱「靖康之禍」。殘餘宋室南遷定都臨安（今杭州）建立「南宋」；金兵無法控制長江以南，雙方議和形成長期南北對峙。南宋抗金名將岳飛正是在此背景下寫下《滿江紅》「靖康恥，猶未雪」。",
                "靖康之禍與南宋 · 依課本第 95 頁正文與想一想整理"
              ],
              "note": "記住課本圖 2-3-4 三步劇變：① 北宋聯金滅遼 → ② 金南下滅北宋（1127 靖康之禍）→ ③ 宋室南遷建立南宋，南北長期對峙。",
              "sources": [
                "metSongYuan"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "對照邊塞石桌的三組檔案，將遼宋金互動的關鍵事件與其歷史意義正確配對",
            "rows": [
              [
                "yanyun",
                "契丹遼國取得「燕雲十六州」"
              ],
              [
                "chanyuan",
                "北宋與遼訂立「澶淵之盟」"
              ],
              [
                "jingkang",
                "1127 年女真金國引發「靖康之禍」"
              ]
            ],
            "options": [
              [
                "treaty",
                "北宋每年付銀、絹「歲幣」換取和平，兩國君主以兄弟互稱，建立對等外交關係。"
              ],
              [
                "south",
                "金兵攻破汴京俘虜宋室，迫使宋室南遷臨安建立南宋，形成長期南北對峙並激發岳飛抗金。"
              ],
              [
                "wallLost",
                "使草原強權勢力越過長城以南，讓長城失去原有阻擋北方騎兵南下的防禦功能。"
              ]
            ],
            "answer": [
              "wallLost",
              "treaty",
              "south"
            ],
            "hint": "分別對應「燕雲十六州→長城失去防禦功能」、「澶淵之盟→歲幣與兄弟對等外交」、「靖康之禍→攻破汴京、宋室南遷」。"
          },
          "seal": "你已釐清遼、北宋、金與南宋間的百年戰和。接下來跨進 13 世紀的蒙古大汗王帳，追查成吉思汗三次西征、四大汗國與忽必烈建立元朝的歐亞大變局！",
          "nextLabel": "走進蒙古王帳追查西征與建元"
        },
        {
          "id": "mongol-conquest",
          "label": "追蹤蒙古西征、汗國與建元",
          "fragment": "歐亞蒙古帝國",
          "year": "西元 13 世紀（1206–1279 年）",
          "place": "蒙古草原・歐亞大陸・元大都（北京）",
          "title": "13 世紀的蒙古人如何跨越歐亞建立四大汗國，又如何由忽必烈統一全中國？",
          "lead": "你走進俯瞰草原騎兵的蒙古行軍王帳。依序點選左側的毛邊戰盔與彎刀、中央的歐亞行軍羊皮紙地圖，以及右側的北方大都城樓模型與玉璽，拼齊帝國擴張時間線。",
          "investigation": {
            "media": "mongolConquest",
            "alt": "十三世紀蒙古王帳軍事案桌情境重建：遠景為遼闊草原上馳騁的騎兵與蒙古包，左側擺著毛邊戰盔、彎刀與馬尾纛穗，中央攤開標有騎兵木棋與銅規的歐亞行軍羊皮紙地圖，右側放著玉璽、大都城門木模型與長江水師海圖。",
            "caption": "成吉思汗崛起、三次西征四大汗國與忽必烈建元滅宋情境重建",
            "points": [
              {
                "clue": "mc-genghis",
                "label": "成吉思汗",
                "x": 18,
                "y": 80
              },
              {
                "clue": "mc-campaigns",
                "label": "西征與汗國",
                "x": 50,
                "y": 42
              },
              {
                "clue": "mc-kublai",
                "label": "元滅南宋",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "mc-genghis",
              "title": "左側戰盔與彎刀｜13 世紀初鐵木真統一蒙古，獲尊「成吉思汗」",
              "excerpt": [
                "zh-Hant",
                "南宋中期（13 世紀初），「鐵木真」憑藉卓越的組織與軍事能力統一蒙古草原各部族，建立蒙古國，被各部首領尊稱為「成吉思汗」（蒙古語意為「像大海一樣偉大的君主」）。強大的蒙古騎兵迅速改變了原本南宋、金、西夏鼎立的東亞局勢。",
                "蒙古崛起 · 國立故宮博物院與課本第 96 頁"
              ],
              "note": "點選下方國立故宮博物院藏元代《成吉思汗像》放大檢視：這正是課本圖 2-3-6 收錄的經典元代宮廷肖像真跡。",
              "image": {
                "media": "g8l3Genghis",
                "alt": "國立故宮博物院藏元代宮廷畫冊《元太祖（成吉思汗）半身像》，身穿白袍、神情沉毅。",
                "credit": "國立故宮博物院典藏｜元《元太祖（成吉思汗）像》· Wikimedia Commons 公有領域",
                "page": "https://commons.wikimedia.org/wiki/File:YuanEmperorAlbumGenghisPortrait.jpg",
                "zoomLabel": "放大故宮藏《成吉思汗像》"
              },
              "sources": [
                "npmGenghis"
              ]
            },
            {
              "id": "mc-campaigns",
              "title": "中央歐亞羊皮紙地圖｜三次西征建立四大汗國，並聯宋滅金",
              "excerpt": [
                "zh-Hant",
                "成吉思汗及其繼位者（如拔都、旭烈兀）陸續發動「三次西征」，兵鋒橫掃中亞花剌子模、俄羅斯、東歐波蘭匈牙利與西亞巴格達，在歐亞大陸建立「欽察汗國、窩闊臺汗國、察合臺汗國、伊兒汗國」四大汗國，打破既有疆域界線。同時蒙古先滅西夏，並與南宋合作「聯蒙滅金」（1234 年），取代金國在黃河流域的統治，形成橫跨歐、亞的蒙古帝國。",
                "三次西征與四大汗國 · 依課本第 96–97 頁與圖 2-3-7 整理"
              ],
              "note": "注意南宋重演了當年北宋「聯金滅遼」的歷史悲劇：南宋「聯蒙滅金」後失去北方緩衝，立刻必須直接面對強大的蒙古大軍！",
              "sources": [
                "metSongYuan"
              ]
            },
            {
              "id": "mc-kublai",
              "title": "右側大都城門與玉璽｜忽必烈建立元朝、滅南宋，首位草原民族統一全中國",
              "excerpt": [
                "zh-Hant",
                "1259 年蒙古大汗蒙哥過世後，成吉思汗之孫「忽必烈」擊敗弟弟阿里不哥取得大位。1271 年忽必烈定國號為「大元」，定都「大都」（今北京），是為「元世祖」。1279 年元軍南下滅亡南宋、控制長江以南，使蒙古人成為**中國歷史上第一個統治全中國的草原民族**。除了軍事，忽必烈也重視商業，整修運河連結江南與大都，發行紙幣並健全驛站與海外貿易。",
                "忽必烈建元 · 依課本第 96、103 頁課後閱讀整理"
              ],
              "note": "比較一下：北魏、遼、金都只統治中國北方半壁，**元朝（忽必烈）**才是第一個將長江以南納入版圖、統治全中國的草原政權！",
              "sources": [
                "npmKublai",
                "metSongYuan"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "對照課本第 96 頁兩宋與周邊民族演變脈絡，依時間先後排列四次關鍵政權更替",
            "options": [
              [
                "lianmeng",
                "蒙古先滅西夏，再與南宋合作「聯蒙滅金」，取代金國統治黃河流域"
              ],
              [
                "jingkang",
                "女真金國滅遼後南下攻破汴京（「靖康之禍」），迫使宋室南遷建立南宋"
              ],
              [
                "yuan",
                "忽必烈定都大都建立元朝，並於 1279 年南下滅南宋，成為第一個統治全中國的草原民族"
              ],
              [
                "lianjin",
                "北宋與東北女真建立的金國合作「聯金滅遼」，卻暴露自身軍力衰弱"
              ]
            ],
            "answer": [
              "lianjin",
              "jingkang",
              "lianmeng",
              "yuan"
            ],
            "hint": "順著兩宋聯手對象的悲劇循環排開：① 北宋聯金滅遼 → ② 金南下滅北宋（靖康之禍）→ ③ 南宋聯蒙滅金 → ④ 元滅南宋。"
          },
          "seal": "你已完整掌握遼、宋、西夏、金到蒙古帝國與元朝的政權接力！最後一站來到元代大都郊外的驛站木廊，檢視元朝的四種族等級制度與貫穿歐亞的驛站系統。",
          "nextLabel": "前往元代驛站查驗種族等級與交通網"
        },
        {
          "id": "mongol-yuan-rule",
          "label": "檢視元朝四種族等級與歐亞驛站",
          "fragment": "元朝秩序",
          "year": "西元 1271–1368 年",
          "place": "元朝大都與歐亞驛道",
          "title": "元朝如何以四種族等級鞏固統治？龐大的驛站網又如何同時服務帝國與商旅？",
          "lead": "你站在馬匹往來穿梭的元代驛站木廊前。依序點選左側的虎頭銀牌與刺繡官帽、中央的四疊分色戶籍木簡，以及右側的皮囊公文筒與馬鐙，檢驗元朝的統治與盛衰。",
          "investigation": {
            "media": "mongolYuanRule",
            "alt": "元代大都官道驛站木廊案桌情境重建：遠景是揚塵驛道與備鞍換乘的驛馬，左側放著銀製虎頭牌子、刺繡官帽與青銅天秤銀錢，中央整齊擺著四疊以不同色麻繩綑紮的戶籍木簡與筆硯，右側是裝滿密封公文筒的皮馬鞍袋、銅馬鈴與鐵馬鐙。",
            "caption": "元朝蒙古／色目／漢人／南人四等級制度與歐亞驛站系統情境重建",
            "points": [
              {
                "clue": "yr-top",
                "label": "蒙古與色目",
                "x": 18,
                "y": 42
              },
              {
                "clue": "yr-bottom",
                "label": "漢人與南人",
                "x": 50,
                "y": 80
              },
              {
                "clue": "yr-post",
                "label": "驛站與衰亡",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "yr-top",
              "title": "左側銀牌、官帽與天秤｜高居特權階層的「蒙古人」與「色目人」",
              "excerpt": [
                "zh-Hant",
                "元朝建立後，為鞏固少數蒙古人的政治優勢，將全國人民依族群與歸順先後分為四個等級。最高層是「蒙古人」，掌握朝廷與地方最重要軍政官職；第二層是「色目人」（指西域中亞、西亞等各民族），因受蒙古信任且精通商貿算學，大多負責帝國財政與稅務職務。蒙古人與色目人在政治、法律上享有較多特權。",
                "元朝統治 · 國立故宮博物院與課本第 97 頁圖 2-3-8"
              ],
              "note": "點選下方國立故宮博物院藏元代《忽必烈像》放大觀察：忽必烈統治龐大跨區帝國時，一面重用蒙古親貴與西域色目財政官員，一面也修運河、印紙鈔活絡歐亞商貿。",
              "image": {
                "media": "g8l3Kublai",
                "alt": "國立故宮博物院藏元代宮廷畫冊《元世祖（忽必烈）半身像》，戴白色貂皮暖帽、面容圓潤威嚴。",
                "credit": "國立故宮博物院典藏｜元《元世祖（忽必烈）像》· Wikimedia Commons 公有領域",
                "page": "https://commons.wikimedia.org/wiki/File:YuanEmperorAlbumKhubilaiPortrait.jpg",
                "zoomLabel": "放大故宮藏《忽必烈像》"
              },
              "sources": [
                "npmKublai"
              ]
            },
            {
              "id": "yr-bottom",
              "title": "中央四疊戶籍木簡｜「漢人」與「南人」的區別與差別待遇",
              "excerpt": [
                "zh-Hant",
                "元朝第三等級「漢人」，並非只指血統上的漢族，而是泛指**原本受金國統治**的北方漢人、契丹人與女真人；第四等級「南人」則指最後才被征服、**原本受南宋統治**的人民與其他南方各族，地位最低。漢人與南人在官職升遷、法律量刑與科舉名額上均備受限制，種族不平等加深了社會矛盾。",
                "四種族等級 · 依課本第 97 頁圖 2-3-8 整理"
              ],
              "note": "這是超愛考的陷阱題！在元朝的分類裡，原本金朝統治下的「契丹人、女真人」被歸為**漢人**，原本南宋治下的人民才是地位最低的**南人**！",
              "sources": [
                "metSongYuan"
              ]
            },
            {
              "id": "yr-post",
              "title": "右側公文皮囊與馬鈴｜貫通歐亞的「驛站」與元末民變滅亡",
              "excerpt": [
                "zh-Hant",
                "蒙古西征打通歐亞陸路後，帝國在境內各地廣設「驛站」（配發通行牌符，提供信使、官員與旅人歇息換馬），一路遠達西亞與歐洲。驛站原本便於軍事傳令與統治，卻也意外為各國商人提供安全補給，極大促進歐亞經貿與東西文化交流。然而元朝後期財政紊亂、賦役繁重加上連年災荒，引發各地民變紛起，最終於 1368 年滅亡。",
                "驛站與衰亡 · 依課本第 97–98、103 頁整理"
              ],
              "note": "雙面解讀元朝統治：對內種族分化與後期苛政導致不到百年就滅亡；對外則透過四大汗國與龐大驛站網，把歐亞大陸連成前所未有的大網絡！",
              "sources": [
                "metSongYuan"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 2,
            "prompt": "對照元代驛站的三組史料，哪兩項敘述最正確說明了元朝的統治制度與歐亞交通影響？",
            "options": [
              [
                "caste",
                "元朝將人民分為蒙古人、色目人、漢人、南人四等級，其中原屬金國治下的契丹、女真歸為「漢人」，原屬南宋治下者為地位最低的「南人」。"
              ],
              [
                "equal",
                "元朝廢除一切族群差異，讓所有南方人民與蒙古貴族完全平等分享最高官職與科舉名額。"
              ],
              [
                "station",
                "蒙古帝國廣設遠達西亞與歐洲的「驛站」系統，除便利官方傳令統治外，也有助於商旅經貿與東西文化交流。"
              ],
              [
                "closed",
                "蒙古西征後徹底封鎖中亞陸路商道，切斷中國與西亞、歐洲之間的所有往來。"
              ]
            ],
            "answer": [
              "caste",
              "station"
            ],
            "hint": "核對「漢人＝原金國治下漢／契丹／女真、南人＝原南宋治下」以及「驛站兼利統治與歐亞商貿文化交流」兩項史實。"
          },
          "seal": "你已集齊〈遼宋金與蒙古帝國〉的三枚時光碎片：從燕雲十六州、澶淵之盟與靖康之禍，到成吉思汗西征、忽必烈建元、四種族等級與歐亞驛站。整理證據提交結論吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站線索寫下結案結論：從遼宋金並立到蒙古帝國與元朝建立，北方草原民族與漢人政權的互動歷經哪些關鍵轉折？元朝的統治與驛站網又帶來什麼影響？",
        "example": "唐末契丹建遼取得燕雲十六州使長城失守，北宋因重文輕武與遼訂「澶淵之盟」，以歲幣換取和平並建立兄弟互稱的對等外交；但北宋聯金滅遼反引發 1127 年靖康之禍，宋室南遷臨安建立南宋與金對峙。13 世紀初鐵木真（成吉思汗）統一蒙古並與後繼者三次西征建立四大汗國，又與南宋聯蒙滅金；其孫忽必烈定都大都建元，於 1279 年滅南宋成為第一個統治全中國的草原民族。元朝對內實施蒙古人、色目人、漢人（原金治下漢、契丹、女真）、南人（原南宋治下）四等級統治，後期因財政紊亂與災荒民變滅亡；對外則以廣設的歐亞驛站系統串聯東西商旅，大幅促進跨洲經貿與文化交流。",
        "sources": [
          "unescoYingxian",
          "npmGenghis",
          "npmKublai",
          "metSongYuan"
        ]
      }
    },
    {
      "event": "quanzhou",
      "kicker": "八年級上學期・第 3 課｜3-3 商貿網絡、伊斯蘭交流、科技與理學",
      "sourceIntro": "八年級東亞史（第 3 課）｜宋元商貿與文化交流：打破坊市與夜市紙幣、《清明上河圖》、廣州泉州市舶司、泉州清淨寺與回回司天監／《回回藥方》、指南針／畢昇活字版／火藥西傳、朱熹《四書集注》理學東傳。",
      "title": "宋元海陸商貿與科技文化",
      "checked": "2027-01-02",
      "film": [
        "quanzhouVideo",
        "quanzhouPoster",
        "quanzhouTranscript"
      ],
      "filmCaption": "〈宋元海陸商貿與科技文化〉35mm 真人實拍歷史開場影片（960×540・約 39.5 秒｜汴京夜市紙幣、泉州市舶司與伊斯蘭交流、三大發明西傳與朱熹理學，附年代資訊卡與同詞繁中字幕）。",
      "subtitle": "從汴京夜市、泉州清淨寺到三大發明與朱熹理學，世界網絡如何改變生活？",
      "era": "宋元時期（西元 11–14 世紀）",
      "scene": "宋元時期｜汴京・泉州港・元大都・嶽麓書院",
      "opening": "雖然宋朝在軍事上屢受北方政權挑戰，但宋元兩代卻締造了中國古代最耀眼的商業與科技高峰。北宋汴京拆除坊牆與宵禁，開啟不限時空的夜市與紙幣時代；東南沿海的廣州、泉州設立市舶司，在指南針與先進造船術助攻下成為世界級海貿樞紐。大批阿拉伯與波斯商人在泉州建起清淨寺，更把伊斯蘭天文曆法（回回司天監）與醫藥（《回回藥方》）帶入元朝；同時，指南針、畢昇活字版印刷與火藥陸續西傳世界，南宋朱熹集大成的理學也向朝鮮、日本擴散。啟動三個座標，追查宋元如何把中國連進世界網絡。",
      "bridge": "第 3 課 3-3 問：「宋元時期有哪些情況利於商貿交流？」第 102 頁學習會考〈繁華的宋朝〉更問我們：「宋代城市商貿如何影響現代的夜市生活？」走完汴京夜市、泉州清淨寺與宋代書院三站，答案將一目了然。",
      "method": "對照城市商業變革、港市宗教與科技典籍文物，串聯海陸貿易與跨區知識交流",
      "insight": "宋朝廢除坊市分離制度與宵禁促成不限時空的夜市盛行（如《清明上河圖》），宋元並發展出紙幣（如元「至元通行寶鈔」）解決銅錢攜帶不便；海貿在造船進步與指南針運用下興盛，於廣州、泉州設「市舶司」管理收稅。信仰伊斯蘭教的商人建立阿拉伯風格的泉州清淨寺，並影響元代「回回司天監」曆法與《回回藥方》醫學；指南針、北宋畢昇活字版印刷與火藥持續發展並西傳世界，南宋朱熹《四書集注》集理學大成，成為元代科舉標準本並東傳朝鮮與日本。",
      "cue": "先走進華燈初上的北宋汴京運河夜市木鋪，檢視打破坊市、宋元紙幣與市舶司海貿線索。",
      "steps": [
        {
          "id": "quanzhou-city",
          "label": "走訪汴京夜市、紙幣與市舶司",
          "fragment": "繁華商貿",
          "year": "西元 11–14 世紀",
          "place": "北宋汴京（開封）・廣州・泉州港",
          "title": "宋元城市為何出現通宵夜市與紙幣？東南沿海又如何靠市舶司迎向世界？",
          "lead": "你站在北宋汴京運河街邊燈火通明的商鋪櫃檯前。依序點選左側的油紙燈籠與說書驚堂木、中央的紙鈔與銅錢，以及右側的青瓷碗與海關帳簿，拆解宋元商業革命。",
          "investigation": {
            "media": "quanzhouCity",
            "alt": "北宋汴京運河畔夜市商鋪長櫃情境重建：背景為燈火通明的熱鬧街市與石橋，左側放著發光油紙燈籠、竹籠包子、茶碗與說書驚堂木，中央擺著桑皮紙鈔、雕版印板與串起銅錢，右側堆著草繩捆紮的青瓷碗、海貿貨單帳冊與官印。",
            "caption": "北宋打破坊市與夜市盛況、宋元紙幣與市舶司海貿情境重建",
            "points": [
              {
                "clue": "city-night",
                "label": "打破坊市",
                "x": 18,
                "y": 42
              },
              {
                "clue": "city-paper",
                "label": "宋元紙幣",
                "x": 50,
                "y": 80
              },
              {
                "clue": "city-port",
                "label": "市舶司海貿",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "city-night",
              "title": "左側燈籠與說書木｜廢除「坊市制度」，不受時空限制的夜市盛行",
              "excerpt": [
                "zh-Hant",
                "唐代中期以前，城市嚴格實行「坊市制度」：商業區（市）與住宅區（坊）以高牆隔開、實施宵禁並限制營業時間。北宋以來，因商貿熱絡、人口密集，政府拆除坊牆、廢除坊市分離與市禁，大街小巷隨處可開商店（前店後宅），不受時間與地點限制的「夜市」蓬勃興盛，酒樓飯館、客棧與聽說書等娛樂遍布全城——這正是現代華人世界「夜市文化」的歷史源頭！",
                "坊市崩解與夜市 · 依課本第 98、102 頁學習會考整理"
              ],
              "note": "點選下方北宋張擇端《清明上河圖》虹橋局部放大觀察：橫跨汴河的木拱虹橋上下人潮摩肩接踵，橋邊酒樓攤販林立、商船穿梭，正是北宋首都汴京打破坊市限制後最生動的縮影！",
              "image": {
                "media": "g8l3Qingming",
                "alt": "北宋畫家張擇端《清明上河圖》虹橋與汴河兩岸繁華商貿街景局部，橋上攤販行人雲集，河中商船穿橋而過。",
                "credit": "北宋・張擇端《清明上河圖》（虹橋局部）· Wikimedia Commons 公有領域",
                "page": "https://commons.wikimedia.org/wiki/File:Qingming_shanghe_tu_bridge.jpg",
                "zoomLabel": "放大《清明上河圖》虹橋局部"
              },
              "sources": [
                "npmQingming",
                "metSongYuan"
              ]
            },
            {
              "id": "city-paper",
              "title": "中央紙鈔與印板｜為解決銅錢笨重，宋元發展出世界最早的「紙幣」",
              "excerpt": [
                "zh-Hant",
                "宋元時期跨區長途貿易規模龐大，攜帶大量金屬銅錢既笨重又危險。為因應龐大交易需求，北宋四川地區率世界之先發展出紙幣；元朝忽必烈更由國家統一發行通行全國的「至元通行寶鈔」（鈔面印有面額如「貳貫」及「偽造者處死」警語），搭配整修南北運河，大幅推升商業帝國的資金與商品周轉效率。",
                "宋元紙幣 · 依課本第 98–99、103 頁與圖 2-3-10 整理"
              ],
              "note": "想想看：為什麼「紙幣」會出現在宋元而不是更早？因為商業交易金額變大、跨區長途商旅增多，沈重銅錢已跟不上市場速度！",
              "sources": [
                "metSongYuan"
              ]
            },
            {
              "id": "city-port",
              "title": "右側青瓷與貨單帳冊｜造船、指南針與廣州、泉州「市舶司」",
              "excerpt": [
                "zh-Hant",
                "唐中葉以來，阿拉伯商人主導印度洋、南海到中國東南沿海的海上商路。宋元時期因造船技術進步且廣泛運用指南針導航，海外貿易空前興盛；政府在廣州、泉州（北宋 1087 年設）等大港設立「市舶司」，職掌招徠外商、管理商船、檢查入港貨物與徵收關稅（性質類似今日的海關）。元代泉州繁榮的跨國海貿，更讓遠道而來的馬可波羅在遊記中留下深刻讚嘆。",
                "市舶司海貿 · 聯合國教科文組織與課本第 98、103 頁"
              ],
              "note": "別把「市舶司」想成軍港或寺廟——它是宋元管理海外商船、檢查貨物與課稅的**古代海關**，也是政府積極參與並受惠於海貿的鐵證！",
              "sources": [
                "unescoQuanzhou"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 2,
            "prompt": "對照課本第 102 頁〈繁華的宋朝〉與汴京商鋪三組線索，哪兩項敘述最能準確說明宋元商貿繁榮的特色？",
            "options": [
              [
                "nightMarket",
                "北宋起打破「坊市分離」並解除宵禁，商業活動不受時間與地點限制，促成夜市盛行與《清明上河圖》的繁華街景。"
              ],
              [
                "strictWalls",
                "宋元政府築起更高大的坊牆徹底分隔住宅區與東西市，嚴格禁止夜間營業與街邊攤販。"
              ],
              [
                "paperPort",
                "為因應龐大貿易與遠洋需求，宋元發展出紙幣解決銅錢攜帶不便，並在廣州、泉州設「市舶司」管理海貿與徵稅。"
              ],
              [
                "noForeign",
                "宋元朝廷禁止阿拉伯海商靠岸，切斷東南沿海與印度洋之間的海上往來。"
              ]
            ],
            "answer": [
              "nightMarket",
              "paperPort"
            ],
            "hint": "抓住兩大核心：「打破坊市→不受時空限制的夜市」與「紙幣解決銅錢不便＋市舶司管理海貿徵稅」。"
          },
          "seal": "你已看懂宋元城市夜市、紙幣與市舶司的商業活力。接下來走進泉州清淨寺的石砌尖拱門樓，檢視伊斯蘭商旅帶來的宗教、天文曆法與醫學交流！",
          "nextLabel": "走進泉州清淨寺探查伊斯蘭交流"
        },
        {
          "id": "quanzhou-islam",
          "label": "探查清淨寺、天文曆法與藥學",
          "fragment": "伊斯蘭交流",
          "year": "西元 11–14 世紀",
          "place": "福建泉州清淨寺・元大都司天監",
          "title": "伊斯蘭商旅來到宋元中國，在宗教、天文曆法與醫學上留下哪些印記？",
          "lead": "你站在泉州石砌尖拱門樓旁的學者長桌前。依序點選左側的尖拱門樓石雕與禮拜毯、中央的黃銅星盤與星圖，以及右側的草藥、石臼與《回回藥方》，對照三大領域交流。",
          "investigation": {
            "media": "quanzhouIslam",
            "alt": "宋元泉州花崗岩尖拱門樓庭院書案情境重建：左側放著阿拉伯式尖拱清真寺門樓石雕模型、青花提燈與禮拜毯，中央立著黃銅伊斯蘭星盤、青銅小渾天儀與星圖，右側擺著乾燥薄荷等草藥、石臼、玻璃藥瓶、線裝藥方書與皮行囊。",
            "caption": "泉州清淨寺、元代回回司天監與《回回藥方》跨文化交流情境重建",
            "points": [
              {
                "clue": "is-mosque",
                "label": "清淨寺門樓",
                "x": 18,
                "y": 80
              },
              {
                "clue": "is-astro",
                "label": "回回司天監",
                "x": 50,
                "y": 42
              },
              {
                "clue": "is-med",
                "label": "回回藥方",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "is-mosque",
              "title": "左側尖拱模型與禮拜毯｜北宋「泉州清淨寺」，中國現存最早阿拉伯式清真寺",
              "excerpt": [
                "zh-Hant",
                "宋元時期，大批信仰伊斯蘭教的阿拉伯與波斯商旅沿陸路與海路來到中國，在泉州、廣州、杭州等商貿聚集地興建清真寺，使伊斯蘭信仰廣泛傳播。建於北宋年間的「泉州清淨寺」門樓以花崗岩砌成，保有顯著的阿拉伯式尖拱穹頂與伊斯蘭書法雕刻，是中國現存最早具有阿拉伯建築風格的清真寺，現為世界遺產核心遺址。",
                "宗教建築 · 聯合國教科文組織與課本第 100 頁圖 2-3-12"
              ],
              "note": "點選下方福建「泉州清淨寺門樓」實景照放大觀察：石牆上高懸金色阿拉伯文《古蘭經》書法石刻，下方則是標準的伊斯蘭尖拱門洞，與唐代中式飛簷的廣州懷聖寺展現出截然不同的交流風景！",
              "image": {
                "media": "g8l3Qingjing",
                "alt": "福建泉州清淨寺門樓實景照片，灰白花崗岩牆面上嵌有金色阿拉伯文書法石刻與尖拱門洞。",
                "credit": "福建泉州清淨寺門樓（UNESCO 世界遺產）· Wikimedia Commons CC BY-SA 3.0",
                "page": "https://commons.wikimedia.org/wiki/File:Qingjing_Mosque_-_a_gate_-_DSCF8685.JPG",
                "zoomLabel": "放大泉州清淨寺門樓實景"
              },
              "sources": [
                "unescoQuanzhou"
              ]
            },
            {
              "id": "is-astro",
              "title": "中央星盤與渾天儀｜元代「回回司天監」，伊斯蘭天文曆法走入宮廷",
              "excerpt": [
                "zh-Hant",
                "元代將信仰伊斯蘭教的各族群統稱為「回回」。根據《元史・百官志》記載，元朝中央特別設立並專門聘用回回天文學者（如波斯天文學家扎瑪哩鼎）擔任「回回司天監」官職，引進西域先進天文儀器，負責觀測天象、推算曆法，大幅促進宋元以後中國天文曆法的精進。",
                "天文曆法 · 依課本第 100 頁圖 2-3-13 整理"
              ],
              "note": "跨冊對照九上第 3 課！當時伊斯蘭世界（巴格達、波斯）正是歐亞天文與數學的領先中心，元朝透過色目與回回學者直接引進了這套尖端知識！",
              "sources": [
                "metSongYuan"
              ]
            },
            {
              "id": "is-med",
              "title": "右側草藥石臼與藥方書｜《回回藥方》裡的波斯語與阿拉伯語醫學智慧",
              "excerpt": [
                "zh-Hant",
                "除了宗教與天文，伊斯蘭世界對草藥與醫術的認識也深度融入中國醫學。元末明初留傳下來的《回回藥方》書中，便記載了大量直接音譯自阿拉伯語或波斯語的藥材名稱，例如阿拉伯語的薄荷譯為「夫荅那知」、波斯語的鴉片譯為「安崩」。此外，歐亞暢通的環境也讓義大利旅人馬可波羅將元朝大都與泉州見聞帶回歐洲。",
                "醫學與行旅 · 依課本第 100 頁圖 2-3-14 與第 103 頁整理"
              ],
              "note": "讀懂古書裡的「音譯詞」就是讀懂歷史交流的密碼——一本《回回藥方》同時出現中文字與阿拉伯／波斯藥名，證明醫學知識曾跨越萬里相遇！",
              "sources": [
                "metSongYuan",
                "unescoQuanzhou"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "對照課本第 100 頁三大面向，將三件宋元伊斯蘭交流史料與所屬領域正確配對",
            "rows": [
              [
                "qingjing",
                "北宋泉州清淨寺（阿拉伯式尖拱與書法石刻）"
              ],
              [
                "sitian",
                "《元史》記載的元代「回回司天監」與扎瑪哩鼎"
              ],
              [
                "yaofang",
                "收錄「夫荅那知（薄荷）」「安崩」的《回回藥方》"
              ]
            ],
            "options": [
              [
                "med",
                "醫學與藥物交流：將阿拉伯語、波斯語藥材知識融入中國傳統醫書。"
              ],
              [
                "rel",
                "宗教與建築交流：信仰伊斯蘭教的商旅在東南港市建寺，留下中國現存最早阿拉伯式清真寺。"
              ],
              [
                "ast",
                "天文與曆法交流：元朝專門聘用回回天文學者觀測天象並推算曆法。"
              ]
            ],
            "answer": [
              "rel",
              "ast",
              "med"
            ],
            "hint": "將「清淨寺→宗教建築」、「回回司天監→天文曆法」、「回回藥方→醫學藥物」一一對應即可！"
          },
          "seal": "你已掌握宋元伊斯蘭文化在宗教、天文與醫學上的三大印記。最後一站登上松林環繞的宋代書院木廊，解密指南針、畢昇活字版、火藥西傳，以及朱熹理學如何影響整個東亞！",
          "nextLabel": "登上宋代書院解密三大科技與理學"
        },
        {
          "id": "quanzhou-tech",
          "label": "解密三大科技西傳與朱熹理學",
          "fragment": "科技與理學",
          "year": "西元 11–14 世紀",
          "place": "北宋汴京・長沙嶽麓書院・東亞與歐亞",
          "title": "宋元哪三大科技改變了世界史？南宋朱熹的「理學」又為何深刻影響東亞？",
          "lead": "你站在松風陣陣的宋代書院木廊工作桌前。依序點選左側的水浮指南針與火藥陶彈、中央的泥活字排版框，以及右側的四冊線裝《四書》與筆硯，拼完本課最後一塊拼圖。",
          "investigation": {
            "media": "quanzhouTech",
            "alt": "宋代山間書院松林木廊工作桌情境重建：左側擺著浮有燈芯草磁針的陶碗（水浮法指南針）與三個深色火藥陶彈及引信，中央是填滿泥活字的木製排版框、墨滾筒與剛印好的書頁，右側整齊疊著四本藍布線裝《四書》典籍、筆架與硯台。",
            "caption": "宋代水浮指南針、火藥陶彈、畢昇活字印刷與朱熹《四書集注》情境重建",
            "points": [
              {
                "clue": "tech-compass",
                "label": "指南針火藥",
                "x": 18,
                "y": 42
              },
              {
                "clue": "tech-print",
                "label": "畢昇活字版",
                "x": 50,
                "y": 80
              },
              {
                "clue": "tech-zhuxi",
                "label": "朱熹與理學",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "tech-compass",
              "title": "左側水浮磁針與陶彈｜「指南針」助開新航路，「火藥」隨戰事演進西傳",
              "excerpt": [
                "zh-Hant",
                "北宋廣泛發展「水浮法指南針」（以磁石磨針穿過燈芯草，浮於水碗指明南北）並實際運用於遠洋航海，後由阿拉伯商旅帶往歐洲，成為日後歐洲開啟大航海時代新航路的重要利器。同時，「火藥」在宋代廣泛應用於戰爭（如十三、十四世紀將火藥填入容器引爆的陶彈），在宋、金、蒙古連年交戰中火器持續升級，並隨後輾轉西傳歐亞各地。",
                "指南針與火藥 · 依課本第 101 頁圖 2-3-15、2-3-17 整理"
              ],
              "note": "請留意歷史的雙向流動：阿拉伯商旅不只把天文醫學帶進中國，也把中國的指南針與造紙術帶向歐洲，間接串起了九上第 4 課的大航海時代！",
              "sources": [
                "metSongYuan"
              ]
            },
            {
              "id": "tech-print",
              "title": "中央活字排版框｜北宋平民「畢昇」發明活字版印刷術，加速知識普及",
              "excerpt": [
                "zh-Hant",
                "雕版印刷雖然早有發展，但只要刻錯一個字整塊木板就得作廢。北宋時期，工匠「畢昇」發明以膠泥燒製單字印模的「活字版印刷術」，讓每個文字都可以重複拆解、重新組合排版印刷，大幅提升印書效率並降低成本，有力推動了宋元以後知識傳播與教育普及。",
                "畢昇活字印刷 · 依課本第 101–102 頁圖 2-3-16 整理"
              ],
              "note": "比一比九上第 4 課古騰堡！北宋畢昇在 11 世紀就已提出「單字可重組」的活字理念，領先歐洲四百多年。",
              "sources": [
                "metSongYuan"
              ]
            },
            {
              "id": "tech-zhuxi",
              "title": "右側四冊線裝典籍｜南宋「朱熹」集理學大成，《四書集注》影響元代與東亞",
              "excerpt": [
                "zh-Hant",
                "宋代知識分子吸收當時盛行的佛學等思辨思想，融入傳統儒家經典，形成注重內心修養與宇宙義理的新學術，稱為「理學」（又稱「新儒學」）。南宋學者「朱熹」集理學大成（曾於北宋興建的湖南長沙「嶽麓書院」授課講學），他為《論語》《大學》《孟子》《中庸》（合稱「四書」）撰寫的《四書集注》，更成為元朝恢復科舉後的考試標準本。此後，理學陸續傳往朝鮮與日本，深刻塑造近代東亞儒學面貌。",
                "朱熹與理學 · 依課本第 101 頁圖 2-3-18 與充電站整理"
              ],
              "note": "點選下方湖南長沙「嶽麓書院」實景照放大觀察：大門懸掛「嶽麓書院」匾額與「惟楚有材，於斯為盛」名聯，當年朱熹就曾在此講學論道、培育無數理學門生！",
              "image": {
                "media": "g8l3Yuelu",
                "alt": "湖南長沙嶽麓書院正門實景照片，懸掛「嶽麓書院」匾額與「惟楚有材，於斯為盛」對聯，為南宋朱熹講學重鎮。",
                "credit": "湖南長沙嶽麓書院大門（朱熹講學處）· Wikimedia Commons CC BY-SA 4.0",
                "page": "https://commons.wikimedia.org/wiki/File:Changsha_Yuelu_Shuyuan_2014.03.04_08-09-37_(adjusted).jpg",
                "zoomLabel": "放大長沙嶽麓書院實景"
              },
              "sources": [
                "britannicaZhuXi"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "對照書院工作桌的三組成果，將宋元科技與學術突破與其歷史影響正確配對",
            "rows": [
              [
                "navFire",
                "宋代水浮法指南針與火藥武器"
              ],
              [
                "bisheng",
                "北宋畢昇發明活字版印刷術"
              ],
              [
                "zhuxi",
                "南宋朱熹集理學（新儒學）大成並著《四書集注》"
              ]
            ],
            "options": [
              [
                "eastAsia",
                "融合佛學等思想於儒學，成為元代科舉考試標準本，並陸續傳往朝鮮與日本影響當地儒學。"
              ],
              [
                "westward",
                "前者經阿拉伯商旅西傳歐洲助開新航路，後者在宋金蒙交戰中持續演進並輾轉西傳。"
              ],
              [
                "movable",
                "讓文字可拆解重組印刷，克服傳統雕版刻錯一字整塊報廢的限制，促進知識與教育普及。"
              ]
            ],
            "answer": [
              "westward",
              "movable",
              "eastAsia"
            ],
            "hint": "分別對應「指南針火藥→西傳助開新航路與火器演進」、「畢昇活字版→文字可重組促知識普及」、「朱熹四書集注→元代科舉標準本並傳朝鮮日本」。"
          },
          "seal": "你已集齊〈宋元海陸商貿與科技文化〉的三枚時光碎片：看懂了汴京夜市紙幣與泉州市舶司、伊斯蘭宗教天文醫學交流，以及三大科技西傳與朱熹理學東亞影響。整理證據提交結論吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站線索寫下結案結論：宋元時期哪些制度、交通與技術條件促成了繁榮的海陸商貿網絡？這張跨區網絡又如何帶動伊斯蘭文化傳入，以及中國三大科技與理學的外傳？",
        "example": "宋元商貿繁榮得益於多重條件：對內北宋廢除坊市分離與宵禁，開啟不受時空限制的夜市生活（如《清明上河圖》），並發展紙幣（如元「至元通行寶鈔」）解決銅錢不便；對外靠造船進步、指南針導航、廣州／泉州市舶司管理海貿，加上蒙古廣設歐亞驛站與整修運河，打通海陸大網絡。這張網絡促使信仰伊斯蘭教的商人於泉州興建阿拉伯風格的清淨寺，並影響元代「回回司天監」天文曆法與《回回藥方》醫學；同時，指南針由阿拉伯商旅西傳助開歐洲新航路，北宋畢昇活字版印刷與宋金蒙戰事演進的火藥也影響深遠，而南宋朱熹《四書集注》集理學大成，成為元代科舉標準本並東傳朝鮮與日本。",
        "sources": [
          "npmQingming",
          "unescoQuanzhou",
          "metSongYuan",
          "britannicaZhuXi"
        ]
      }
    },
    {
      "event": "zheng-he",
      "kicker": "八年級上學期・第 4 課｜4-1 明清帝國的建立與擴張、4-2 朝貢與海商",
      "sourceIntro": "八年級東亞史（第 4 課）｜明清盛世與朝貢海商：明朝興亡與遷都北京、1644 清兵入關與康雍乾懷柔高壓及盛世疆域、天朝朝貢貿易與鄭和七下西洋、明初海禁與亦盜亦商的倭寇海商。",
      "title": "明清盛世與朝貢海商",
      "checked": "2026-12-04",
      "poster": [
        "zhengheOpening",
        "zhengheTranscript",
        "十五世紀初長江口劉家港清晨海霧中的明代多桅巨型寶船，官員與水手裝載青花瓷與絲綢，紅旗隨海風翻飛，35mm 電影實拍情境重建。",
        "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"
      ],
      "subtitle": "從明清易代、康雍乾懷柔高壓到鄭和寶船與海禁海商，天朝如何應對內外變局？",
      "era": "明清前期（西元 14–18 世紀）",
      "scene": "1368–1795 年｜北京紫禁城・南京劉家港・東南沿海",
      "opening": "1368 年朱元璋推翻元朝建立明朝，明成祖為了防範北方蒙古重修長城、遷都北京，並於 1405 年派鄭和率龐大寶船隊七下西洋，以「朝貢貿易」展現天朝聲威。然而，明朝一方面對民間實施海禁，卻擋不住東南沿海亦盜亦商的「倭寇」與漢人海商；另一方面在蒙古、滿洲（後金／清國）與明末流寇李自成夾擊下滅亡。1644 年清兵入關後，康熙、雍正、乾隆三帝恩威並施，將臺灣、蒙古、西藏與新疆納入版圖。啟動三個座標，追查天朝體制與東亞海域的雙重脈絡。",
      "bridge": "第 4 課提問：「清帝國對漢人的統治有著什麼樣的特色？明清時期東亞海域的商貿活動如何發展？」課本第 110 頁學習會考更考驗我們比較陸路絲路、鄭和下西洋與歐洲新航路的先後順序！透過三站調查一次破解。",
      "method": "區分清初懷柔與高壓策略，對比官方朝貢貿易與民間海商走私的互動",
      "insight": "朱元璋建明定都南京，明成祖修長城遷北京並派鄭和七下西洋推動朝貢貿易；明末受倭寇、蒙古、滿洲與流寇（李自成）夾擊而亡。1644 年吳三桂引清兵入關，康雍乾採懷柔（禮遇明遺臣、科舉籠絡）與高壓（薙髮留辮、大興文字獄）並行，將臺灣、蒙古、西藏、新疆納入版圖。明初為防倭寇行海禁，但 16 世紀「倭寇」實多為亦盜亦商的中國海商，平定後局部解禁，漢人海商貿易網遍及中日與東南亞。",
      "cue": "先登上北京紫禁城紅柱露臺，檢視明朝興亡、清初懷柔與高壓統治及康雍乾疆域檔案。",
      "steps": [
        {
          "id": "zhenghe-ming-qing",
          "label": "拆解明清更迭與康雍乾統治",
          "fragment": "懷柔與高壓",
          "year": "西元 1368–1795 年",
          "place": "南京・北京紫禁城與清代疆域",
          "title": "明朝為何在內憂外患中滅亡？清初三帝又如何用懷柔與高壓統治漢人？",
          "lead": "你站在俯瞰金瓦宮殿的北京紫禁城紅柱露臺。依序點選左側的明軍鐵盔與長城模型、中央的科舉黃冊與辮髮禁書，以及右側的清代盛世疆域圖，檢驗明清統治特色。",
          "investigation": {
            "media": "zhengheMingQing",
            "alt": "北京紫禁城紅柱露臺檔案桌情境重建：遠景是金瓦宮殿與燕山，左側擺著明軍鐵盔、長城烽樓木模型與邊防圖，中央放著黃綾科舉冊、盤捲黑髮辮、剃刀與紅蠟密封文字獄卷宗，右側攤開涵蓋臺灣、蒙古、西藏與新疆的清代盛世疆域圖與翡翠玉璽。",
            "caption": "明朝興亡、清初懷柔高壓政策與康雍乾盛世疆域情境重建",
            "points": [
              {
                "clue": "mq-ming",
                "label": "明朝興亡",
                "x": 18,
                "y": 42
              },
              {
                "clue": "mq-policy",
                "label": "清兵與統治",
                "x": 50,
                "y": 80
              },
              {
                "clue": "mq-territory",
                "label": "康雍乾盛世",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "mq-ming",
              "title": "左側鐵盔與長城模型｜朱元璋建明、成祖遷北京，與明末內憂外患",
              "excerpt": [
                "zh-Hant",
                "元末群雄並起，朱元璋建立明朝、定都應天（今南京），為明太祖。為防範退居塞北的蒙古勢力（瓦剌、韃靼），明成祖重修長城並將首都遷往北京。明中葉以後，東南沿海有倭寇騷擾，北方有蒙古侵犯，東北女真再度崛起並改名「滿洲」建立清國；明末又遇連年用兵與大饑荒，災民與飢兵合流成為「流寇」，最終由勢力最大的李自成攻陷北京，明朝滅亡（1644 年）。",
                "明朝興亡 · 依課本第 104 頁與圖 2-4-2 整理"
              ],
              "note": "注意明朝不是被滿洲直接推翻的——是先遭明末流寇「李自成」攻陷北京而亡，隨後清兵才趁勢入關！",
              "sources": [
                "unescoForbiddenCity"
              ]
            },
            {
              "id": "mq-policy",
              "title": "中央科舉冊、髮辮與禁卷｜1644 清兵入關，康雍乾「懷柔與高壓並行」",
              "excerpt": [
                "zh-Hant",
                "西元 1644 年，清兵因明將吳三桂投降得以進入山海關，隨後逐一消滅流寇與南明勢力。清初康熙、雍正、乾隆三帝善用「懷柔」與「高壓」並行策略鞏固對廣大漢人的統治：懷柔方面，禮遇明朝遺臣並利用科舉籠絡漢人士人；高壓方面，強迫漢人男子「薙髮」（剃光前額、腦後留一條辮子）並大興「文字獄」（因詩文觸犯禁忌而遭入獄誅殺），徹底消滅反清意識。",
                "懷柔與高壓 · 依課本第 105 頁與充電站整理"
              ],
              "note": "「胡蘿蔔（懷柔：科舉＋禮遇遺臣）」配「大棒（高壓：薙髮＋文字獄）」，正是課本第 104 頁提問「清帝國對漢人統治特色」的核心答案！",
              "sources": [
                "metMingQing"
              ]
            },
            {
              "id": "mq-territory",
              "title": "右側清代疆域圖與玉璽｜康雍乾盛世將臺灣、蒙古、西藏、新疆納入版圖",
              "excerpt": [
                "zh-Hant",
                "康熙（1662–1722）、雍正（1723–1735）、乾隆（1736–1795）三帝在位期間，社會經濟安定、文治武功鼎盛，史稱「康雍乾盛世」。清朝並將**臺灣（康熙年間 1683–1684 納入）**、蒙古、西藏、新疆等地相繼納入帝國版圖，奠定後來中國廣大疆域格局。",
                "康雍乾盛世 · 聯合國教科文組織與課本第 105 頁圖 2-4-6"
              ],
              "note": "點選下方北京明清紫禁城實景放大檢視：這座始建於明成祖遷都北京、延用至清代康雍乾盛世的宮殿群，見證了五百年間天朝帝國權力的起落。",
              "image": {
                "media": "g8l4ForbiddenCity",
                "alt": "北京紫禁城金瓦宮殿與青銅龜瑞獸實景照片，始建於明成祖時期並為清代康雍乾三朝政治中樞。",
                "credit": "北京明清皇宮紫禁城（UNESCO 世界遺產）· Wikimedia Commons CC BY-SA 3.0",
                "page": "https://commons.wikimedia.org/wiki/File:Beijing_China_Forbidden-City-03.jpg",
                "zoomLabel": "放大北京明清紫禁城實景"
              },
              "sources": [
                "unescoForbiddenCity"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "對照紫禁城檔案桌的三組證據，將明清政局與統治策略正確配對",
            "rows": [
              [
                "fall",
                "明末內憂外患與 1644 年政局"
              ],
              [
                "carrotStick",
                "清初康雍乾對漢人的懷柔與高壓策略"
              ],
              [
                "empire",
                "康雍乾盛世的版圖擴張"
              ]
            ],
            "options": [
              [
                "tactics",
                "一方面禮遇明遺臣、以科舉籠絡士人，另一方面強迫漢人薙髮並大興文字獄消滅反清意識。"
              ],
              [
                "borders",
                "先後將臺灣（康熙年間）、蒙古、西藏與新疆納入清朝版圖，國勢達於極盛。"
              ],
              [
                "collapse",
                "東南倭寇、北方蒙古與滿洲夾擊，加上饑荒流寇四起，李自成攻陷北京後吳三桂引清兵入關。"
              ]
            ],
            "answer": [
              "collapse",
              "tactics",
              "borders"
            ],
            "hint": "分別對應「流寇李自成與吳三桂引清兵」、「懷柔科舉＋高壓薙髮文字獄」、「臺灣／蒙古／西藏／新疆納入版圖」。"
          },
          "seal": "你已釐清明清易代與康雍乾盛世的統治脈絡。接下來前往明代航海亭，對照鄭和七下西洋的「朝貢貿易」與 15 世紀末歐洲新航路的先後與差異！",
          "nextLabel": "前往明代航海亭查驗鄭和下西洋"
        },
        {
          "id": "zhenghe-voyages",
          "label": "比對朝貢貿易、鄭和下西洋與新航路",
          "fragment": "寶船與航線",
          "year": "西元 1405–15 世紀末",
          "place": "南京劉家港・東南亞・印度洋・東非",
          "title": "明朝為何派鄭和七下西洋？這條路線與古代絲路、歐洲新航路有何先後差別？",
          "lead": "你走進俯瞰紅帆寶船的明代航海亭。依序點選左側的朝貢錦盒與金牌、中央的寶船模型與過洋海圖，以及右側三條絲帶標示的歐亞海陸地圖，破解跨洲航線時序。",
          "investigation": {
            "media": "zhengheVoyages",
            "alt": "明代海港航海亭長桌情境重建：左側放著裝滿錦緞、玉佩與鎏金冊封金牌的朝貢漆盒，中央立著多桅明代寶船木模型、銅羅盤與印度洋海圖，右側海圖上鋪著三條彩色絲帶對照陸上絲路、鄭和下西洋與好望角新航路。",
            "caption": "明朝朝貢貿易、鄭和七下西洋與歐亞海陸三大路線對照情境重建",
            "points": [
              {
                "clue": "zh-tribute",
                "label": "天朝朝貢",
                "x": 18,
                "y": 80
              },
              {
                "clue": "zh-fleet",
                "label": "鄭和下西洋",
                "x": 50,
                "y": 42
              },
              {
                "clue": "zh-routes",
                "label": "三大航線序",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "zh-tribute",
              "title": "左側錦盒與冊封金牌｜以中國為中心的「天朝」與「朝貢貿易」",
              "excerpt": [
                "zh-Hant",
                "明清帝國以「天朝」自居，建立以中國為中心的世界觀，規定只有接受中國皇帝冊封的國家，才能以進貢方物的名義來華通商，稱為「朝貢貿易」。前來朝貢的各國不僅能獲得皇帝遠超貢品價值的豐厚賞賜，還能得到天朝的政治保護。",
                "朝貢貿易 · 依課本第 106 頁整理"
              ],
              "note": "注意朝貢貿易的特徵：政治宣揚國威重於商業營利，往往「厚往薄來」——皇帝回贈的賞賜比外國帶來的貢品更豐厚！",
              "sources": [
                "metMingQing"
              ]
            },
            {
              "id": "zh-fleet",
              "title": "中央寶船模型與羅盤｜1405 年明成祖派鄭和下西洋，最遠達東非與進貢麒麟",
              "excerpt": [
                "zh-Hant",
                "15 世紀前期（1405–1433 年），明成祖派鄭和先後七度率龐大寶船隊前往「西洋」（今東南亞、印度洋、波斯灣、紅海至非洲東岸麻林一帶）。沿途如榜葛剌（今孟加拉）曾進貢被明人視為祥瑞「麒麟」的長頸鹿，各國受通商與賞賜利益吸引，紛紛至中國朝貢貿易。",
                "鄭和下西洋 · 依課本第 106 頁圖 2-4-7、2-4-8 整理"
              ],
              "note": "點選下方明代沈度《瑞應麒麟圖》（榜葛剌進貢長頸鹿）真品放大觀察：這隻來自東非、經孟加拉進貢到南京宮廷的長頸鹿，正是鄭和串聯印度洋朝貢網的傳奇見證！",
              "image": {
                "media": "g8l4Giraffe",
                "alt": "明代沈度《瑞應麒麟圖》真跡，描繪身著異域服飾的使者牽著來自東非與榜葛剌進貢的長頸鹿（麒麟）。",
                "credit": "明・沈度《瑞應麒麟圖》（榜葛剌進貢長頸鹿）· Wikimedia Commons 公有領域",
                "page": "https://commons.wikimedia.org/wiki/File:Tribute_Giraffe_with_Attendant_cropped.jpg",
                "zoomLabel": "放大明代《瑞應麒麟圖》"
              },
              "sources": [
                "npmGiraffe"
              ]
            },
            {
              "id": "zh-routes",
              "title": "右側三色路線海圖｜比較陸上絲路、鄭和下西洋與歐洲新航路的時間先後",
              "excerpt": [
                "zh-Hant",
                "對照課本第 110 頁學習會考〈東西方的交流〉三條跨洲交通脈絡：最早形成的是漢代張騫開通、唐宋元延續的「歐亞陸上絲路」（乙）；其次是 15 世紀前期（1405 年起）明初「鄭和下西洋」的印度洋航線（甲）；最晚才是 15 世紀末（1488–1498 年）歐洲人繞過非洲好望角直航印度與東亞的「新航路」（丙）。鄭和下西洋比哥倫布與達伽馬早了半個多世紀，但前者為官方朝貢遠航、未進行海外殖民，後者則徹底開啟全球貿易與殖民時代。",
                "學習會考路線比較 · 依課本第 110 頁整理"
              ],
              "note": "牢記時間序：陸上絲路（西漢起）→ 鄭和下西洋（1405 明初）→ 歐洲繞好望角新航路（15 世紀末）！",
              "sources": [
                "metMingQing"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "對照課本第 110 頁〈東西方的交流〉，依形成或發生的時間先後排列四個跨海陸互動事件",
            "options": [
              [
                "newRoute",
                "15 世紀末歐洲葡萄牙與西班牙開闢繞過好望角與橫渡大西洋的「新航路」"
              ],
              [
                "zhenghe",
                "15 世紀前期（1405 年起）明成祖派鄭和率寶船隊七下西洋，推動印度洋朝貢貿易"
              ],
              [
                "openSea",
                "16 世紀中期明朝平定東南沿海倭寇後局部解除海禁，漢人海商遍及中日與東南亞"
              ],
              [
                "silkRoad",
                "漢代張騫通西域打通歐亞「陸上絲路」，唐宋元持續串聯東西物產與文化"
              ]
            ],
            "answer": [
              "silkRoad",
              "zhenghe",
              "newRoute",
              "openSea"
            ],
            "hint": "順序為：① 漢代起歐亞陸上絲路 → ② 1405 年明初鄭和下西洋 → ③ 15 世紀末歐洲新航路 → ④ 16 世紀中期明朝局部解除海禁。"
          },
          "seal": "你已精準排清東西方三大跨洲路線的先後與差異。第三站走出官方寶船碼頭，來到 16 世紀暮色下的福建石碼頭，揭開明朝「海禁」、「倭寇」與漢人海商的真實面貌！",
          "nextLabel": "前往福建石碼頭追查海禁與海商"
        },
        {
          "id": "zhenghe-merchants",
          "label": "揭開海禁、倭寇與漢人海商真相",
          "fragment": "海禁與海商",
          "year": "西元 14–17 世紀",
          "place": "中國東南沿海（福建・廣東）・日本・東南亞",
          "title": "明朝實施海禁為何禁不住走私？十六世紀的「倭寇」究竟是誰？",
          "lead": "你站在暮色低垂的福建石碼頭木案前。依序點選左側的海禁木牌與麻纜、中央並排的倭刀與算盤帳冊，以及右側裝滿青花瓷的竹籃與東亞海圖，拆解民間海貿實力。",
          "investigation": {
            "media": "zhengheMerchants",
            "alt": "十六世紀福建沿海石碼頭木案情境重建：左側放著紅封海禁木牌、粗麻纜繩與風燈，中央擺著彎曲鐵刀緊靠著銅算盤、皮錢袋與走私貿易帳冊，右側竹籃裡裝著外銷青花瓷瓶與茶磚並旁置連結福建、日本與東南亞的海圖。",
            "caption": "明初海禁、亦盜亦商的十六世紀倭寇與漢人海商貿易網情境重建",
            "points": [
              {
                "clue": "hm-ban",
                "label": "海禁與走私",
                "x": 18,
                "y": 42
              },
              {
                "clue": "hm-wokou",
                "label": "倭寇即海商",
                "x": 50,
                "y": 80
              },
              {
                "clue": "hm-network",
                "label": "東亞海域網",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "hm-ban",
              "title": "左側海禁木牌與纜繩｜明初防倭行「海禁」，沿海生計迫使民間走私",
              "excerpt": [
                "zh-Hant",
                "明朝初期為了防備「倭寇」騷擾東南沿海，實施嚴格的「海禁」政策，禁止民間百姓擅自造船出海貿易，只准外國以官方朝貢名義往來。然而，福建、廣東等東南沿海山地多、耕地少，居民世代靠海維生，迫於生計仍有大批沿海百姓甘冒禁令私自出海走私。",
                "海禁與走私 · 依課本第 106 頁整理"
              ],
              "note": "官方想靠一紙「海禁」切斷海上往來，但卻無法消除東南沿海居民謀生與中日東南亞市場龐大的商品需求！",
              "sources": [
                "metMingQing"
              ]
            },
            {
              "id": "hm-wokou",
              "title": "中央長刀與算盤帳冊｜16 世紀「倭寇」多為中國人，亦盜亦商實為「海商」",
              "excerpt": [
                "zh-Hant",
                "「倭寇」最初確實是指來自日本的海盜。但到了明朝中期（16 世紀）以後，這批在中國東南沿海劫掠與走私的武裝集團，其組成分子除了日本人外，**絕大多數其實是中國沿海百姓與武裝商人**！明朝官方仍統稱他們為「倭寇」，現代史學家基於他們平時做走私生意、遭官兵追捕或談不攏便武力劫掠的「亦盜亦商」性質，更常稱之為「海商」。",
                "倭寇與海商 · 依課本第 106 頁超連結整理"
              ],
              "note": "這段一定要看仔細！16 世紀的「倭寇」≠ 全是日本人；刀劍旁邊放著算盤與帳冊，正是他們「亦盜亦商」的雙重身分寫照！",
              "sources": [
                "metMingQing"
              ]
            },
            {
              "id": "hm-network",
              "title": "右側青花瓷籃與東亞海圖｜16 世紀中期局部解禁，漢人海商串聯全球",
              "excerpt": [
                "zh-Hant",
                "16 世紀中期，明朝平定倭寇之亂後宣布「局部解除海禁」（開放福建月港等地供民船合法出海貿易），東南沿海貿易再度蓬勃興起。此時漢人海商的貿易網絡已遍及中國、日本與東南亞各地，並將大批精美的中國外銷青花瓷、絲綢與茶葉銷往海外，正面迎上大航海時代東來的歐洲商隊！",
                "東亞海商網絡 · 荷蘭國立博物館與課本第 106–107 頁"
              ],
              "note": "點選下方荷蘭國立博物館珍藏的明清外銷青花瓷瓶放大觀察：這類高雅青花瓷正是經由東南亞港口與荷蘭東印度公司船隊銷往歐洲宮廷的夢幻逸品！",
              "image": {
                "media": "g8l4Porcelain",
                "alt": "荷蘭國立博物館典藏明清外銷青花葫蘆瓶真品照片，潔白瓷胎上以鈷藍繪有人物山水紋飾。",
                "credit": "荷蘭國立博物館（Rijksmuseum）｜明清外銷青花瓷瓶（CC0）",
                "page": "https://commons.wikimedia.org/wiki/File:Kalebasfles_Kalebasvormige_vaas_met_een_Chinese_dame_en_heer_met_hun_gevolg_in_een_landschap,_AK-NM-13171.jpg",
                "zoomLabel": "放大荷蘭館藏明清外銷青花瓷"
              },
              "sources": [
                "rijksPorcelain"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 2,
            "prompt": "對照福建碼頭的三組線索，哪兩項敘述最能準確還原明朝海禁、倭寇與漢人海商的歷史真相？",
            "options": [
              [
                "wokouReal",
                "明朝中期（16 世紀）以後的「倭寇」成員絕大多數其實是中國人，因兼具走私貿易與劫掠的「亦盜亦商」性質，現代學者稱之為「海商」。"
              ],
              [
                "banTotal",
                "明初宣布海禁後，福建、廣東居民完全遵守禁令，長達兩百年沒有任何民間船隻出海貿易。"
              ],
              [
                "partialOpen",
                "16 世紀中期明朝平定倭寇後局部解除海禁，漢人海商的貿易網絡迅速遍及中國、日本與東南亞。"
              ],
              [
                "japanOnly",
                "16 世紀的倭寇全部由日本幕府正規軍組成，與中國沿海走私貿易毫無關聯。"
              ]
            ],
            "answer": [
              "wokouReal",
              "partialOpen"
            ],
            "hint": "抓住「16 世紀倭寇多為亦盜亦商的中國海商」以及「明中期平定倭寇後局部解除海禁、海商網絡遍及中日與東南亞」兩項史實。"
          },
          "seal": "你已集齊〈明清盛世與朝貢海商〉的三枚時光碎片！提交結論後，就能直接沿著海商航線追蹤大航海後明清與西方世界的物種、白銀、戰爭與西學大衝擊！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站線索寫下結案結論：清朝入關後如何以懷柔與高壓鞏固統治？明朝官方的「朝貢貿易／海禁」與民間「倭寇／海商」又如何在東亞海域交織互動？",
        "example": "明朝由朱元璋建立、明成祖遷都北京重修長城，但明末遭倭寇、蒙古、滿洲與流寇李自成夾擊而亡；1644 年吳三桂引清兵入關，康熙、雍正、乾隆三帝採懷柔（禮遇遺臣、科舉籠絡）與高壓（薙髮、文字獄）並行鞏固統治，並將臺灣、蒙古、西藏與新疆納入版圖。在海洋互動上，明清自居天朝實行「朝貢貿易」（明成祖派鄭和七下西洋最遠抵東非），並於明初行海禁；但東南沿海居民迫於生計持續走私，16 世紀「倭寇」多為亦盜亦商的中國海商，直到 16 世紀中期明朝局部解除海禁，漢人海商網絡更遍及中日與東南亞，直接銜接大航海後的全球商貿浪潮。",
        "sources": [
          "unescoForbiddenCity",
          "npmGiraffe",
          "rijksPorcelain",
          "metMingQing"
        ]
      }
    },
    {
      "event": "euclid-ming",
      "kicker": "八年級上學期・第 4 課｜4-2 國際貿易與 4-3 東西文化交流與衝擊",
      "sourceIntro": "八年級東亞史（第 4 課）｜大航海後的明清與西方：葡西荷亞洲據點與海上角力戰爭、美洲白銀流入換取絲綢瓷器茶葉、番薯玉米馬鈴薯救飢作物交換、耶穌會利瑪竇徐光啟《幾何原本》《坤輿萬國全圖》與中學西傳、清初禮儀之爭禁教、日本長崎出島鎖國與馬尼拉殖民。",
      "title": "大航海後的明清與西方",
      "checked": "2026-12-04",
      "poster": [
        "euclidOpening",
        "euclidTranscript",
        "十七世紀初中國東南商港清晨，歐洲高桅蓋倫帆船與明代福船並泊海灣，歐洲商旅開箱展示美洲銀幣換取青花瓷與絲綢，身穿明代儒服的耶穌會傳教士捧著世界地圖步上石碼頭，35mm 電影實拍情境重建。",
        "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"
      ],
      "subtitle": "大航海時代開啟後，物種交換、白銀貿易、海上戰爭與西學如何改寫明清東亞？",
      "era": "西元 16–18 世紀",
      "scene": "16–18 世紀｜澳門・馬尼拉・巴達維亞・北京・長崎出島",
      "opening": "15 世紀末歐洲開闢新航路後，明清中國與東亞不再是封閉的天朝舞台，而是被直接捲入前所未有的全球交流與角力。葡萄牙占澳門、西班牙據馬尼拉、荷蘭設巴達維亞總部並進駐臺灣大員，既與明軍、鄭成功爆發海上衝突與戰爭，也以滾滾美洲白銀搶購中國絲綢、瓷器與茶葉，並把高產耐旱的美洲番薯、玉米與馬鈴薯帶入中國「救飢」。同時，耶穌會傳教士利瑪竇穿起儒服與徐光啟合譯《幾何原本》、繪製《坤輿萬國全圖》，把儒學與中國園林傳回歐洲，卻在清初「禮儀之爭」後迎來禁教轉折。啟動三個座標，完整追查明清與西方的互動與衝擊！",
      "bridge": "本關深入強化「大航海後明清與西方世界的互動」：從物種交換、白銀貿易與海上據點戰爭，到西學東漸、中學西傳，最後比較清朝禁教、日本長崎出島鎖國與菲律賓馬尼拉西班牙殖民三條截然不同的東亞路徑。",
      "method": "串聯經濟貿易（白銀／物種）、武裝角力（據點／戰爭）與文化宗教（西學／禁教）三重互動",
      "insight": "大航海後葡（澳門）、西（馬尼拉）、荷（巴達維亞、臺灣大員）東來競逐貿易並伴隨海戰與殖民衝突（如明葡屯門之戰、鄭成功驅荷之役、西班牙殖民菲律賓）；歐洲商人以美洲白銀大量購買中國絲綢、瓷器、茶葉，同時美洲番薯、玉米、馬鈴薯傳入中國緩和糧食危機（見徐光啟《農政全書》）。耶穌會利瑪竇尊重祭祖祀孔，引進曆法、《幾何原本》與《坤輿萬國全圖》，也將儒學典籍與中國園林傳回歐洲；但清初「禮儀之爭」與宮廷政爭導致雍正禁教、中西交流沉寂，鄰國日本則採鎖國限中荷於長崎出島通商。",
      "cue": "先走進 17 世紀東亞海港的跨國貿易商行，檢視歐洲據點艦砲、美洲白銀與絲瓷茶，以及番薯玉米救飢籃。",
      "steps": [
        {
          "id": "euclid-silver-crops",
          "label": "追蹤海戰據點、白銀與物種交換",
          "fragment": "白銀與物種",
          "year": "西元 16–18 世紀",
          "place": "澳門・馬尼拉・巴達維亞・臺灣・中國沿海",
          "title": "大航海後西方東來，如何在明清引發據點角力、白銀浪潮與美洲作物革命？",
          "lead": "你走進 17 世紀面對帆影港灣的跨國商行。依序點選左側的青銅艦砲與據點海圖、中央的美洲銀幣與青花瓷茶葉，以及右側盛滿番薯玉米馬鈴薯的竹籃，看懂全球連結。",
          "investigation": {
            "media": "euclidSilverCrops",
            "alt": "十七世紀東亞海港商行柚木長桌情境重建：左側擺著歐洲青銅艦砲模型、黃銅望遠鏡與標示澳門、馬尼拉、巴達維亞與臺灣的海圖，中央堆著閃亮西班牙美洲銀幣、青花瓷杯、彩色絲綢與茶葉罐，右側竹籃盛滿番薯、玉米、馬鈴薯與辣椒並旁置《農政全書》。",
            "caption": "葡西荷據點與海戰角力、美洲白銀換絲瓷茶與救飢作物大交換情境重建",
            "points": [
              {
                "clue": "sc-ports",
                "label": "據點與海戰",
                "x": 18,
                "y": 42
              },
              {
                "clue": "sc-silver",
                "label": "白銀絲瓷茶",
                "x": 50,
                "y": 80
              },
              {
                "clue": "sc-crops",
                "label": "美洲救飢糧",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "sc-ports",
              "title": "左側青銅艦砲與海圖｜葡、西、荷搶占亞洲據點與海上武裝衝突",
              "excerpt": [
                "zh-Hant",
                "15 世紀末新航路開通後，歐洲武裝商隊陸續進入東亞競逐基地：葡萄牙占領**澳門**、西班牙占領菲律賓**馬尼拉**作為對中、日貿易據點，17 世紀初荷蘭東印度公司在**巴達維亞**（今雅加達）設亞洲總部並於 1624 年占領臺灣大員。西方東來絕非純粹和平買賣，更伴隨頻繁武裝衝突與戰爭——例如明朝水師曾在廣東屯門擊退葡萄牙人、於澎湖逼退荷蘭人；1661–1662 年鄭成功更跨海圍攻熱蘭遮城，經過九個月激戰驅逐荷蘭人收復臺灣。",
                "據點與戰爭 · 依課本第 107 頁超連結與臺灣東亞海戰史實整理"
              ],
              "note": "把「貿易」與「戰爭」合起來看：歐洲商船同時裝載火砲與貨物，在澳門、馬尼拉、澎湖與臺灣海域，與明軍和鄭氏海商不斷上演談判、競逐與砲火對決！",
              "sources": [
                "metMingQing",
                "dutchVoc"
              ]
            },
            {
              "id": "sc-silver",
              "title": "中央美洲銀幣與青花瓷｜「白銀貿易時代」：美洲白銀大量流入中國",
              "excerpt": [
                "zh-Hant",
                "16 至 18 世紀，東亞國際貿易普遍以**白銀**作為結算貨幣。當時歐洲與全球市場對中國的**絲綢、瓷器與茶葉**趨之若鶩；西班牙與葡萄牙、荷蘭商人將南美洲（如波托西銀礦）開採的大批美洲白銀，經由馬尼拉大帆船、澳門與巴達維亞運到東亞，大量購買中國絲、瓷、茶再轉銷歐美賺取巨額利潤，使美洲與日本白銀源源不斷流入明清中國，徹底改變中國貨幣與稅收（如明代一條鞭法改徵白銀）！",
                "白銀流入中國 · 依課本第 107 頁與圖 2-4-9 整理"
              ],
              "note": "點選下方 17 世紀南美波托西鑄造的西班牙美洲八里亞爾銀幣真品放大檢視：這枚遠在安地斯山脈開採鑄造的銀幣，橫渡太平洋來到馬尼拉與中國沿海，成了明清市場搶手的通貨！",
              "image": {
                "media": "g8l4SilverCoin",
                "alt": "十七世紀南美洲波托西銀礦鑄造的西班牙八里亞爾銀幣（Piece of Eight）正反面真品照片，並附公分比例尺。",
                "credit": "西班牙美洲波托西八里亞爾銀幣文物 · Wikimedia Commons CC BY-SA 4.0",
                "page": "https://commons.wikimedia.org/wiki/File:Post-Medieval_Coin,_Spanish_America,_Potosi,_Carlos_II_(8-reales)_(FindID_389734).jpg",
                "zoomLabel": "放大西班牙美洲波托西銀幣"
              },
              "sources": [
                "pasSilverCoin",
                "metMingQing"
              ]
            },
            {
              "id": "sc-crops",
              "title": "右側番薯玉米籃與《農政全書》｜高產耐旱美洲作物「救飢」養活明清人口",
              "excerpt": [
                "zh-Hant",
                "大航海時代的物種交換同樣深刻改變了明清百姓的餐桌與命運！原產於美洲的高產量、耐貧瘠耐旱作物——**番薯（地瓜）、玉米、馬鈴薯**（以及辣椒、花生等），透過呂宋（菲律賓馬尼拉）與海商陸續傳入中國。明末農學家**徐光啟**在《農政全書》中便明確記錄番薯具有「救飢」之功，讓農民能在原本無法種稻麥的丘陵山地耕作，大幅緩和了明清人口暴增帶來的糧食不足危機！",
                "物種大交換 · 依課本第 107 頁與圖 2-4-10 整理"
              ],
              "note": "連結九上第 4 課〈大航海時代〉：美洲作物讓清朝康雍乾盛世人口得以突破三億，這正是世界史與東亞史緊密咬合的鐵證！",
              "sources": [
                "metMingQing"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "對照跨國商行的三組物證，將大航海後明清與西方的互動面向與歷史影響正確配對",
            "rows": [
              [
                "warPorts",
                "葡占澳門、西占馬尼拉、荷據巴達維亞與臺灣"
              ],
              [
                "silverFlow",
                "16–18 世紀歐洲商人以美洲白銀購買絲綢、瓷器、茶葉"
              ],
              [
                "newCrops",
                "原產美洲的番薯、玉米與馬鈴薯傳入明清中國"
              ]
            ],
            "options": [
              [
                "food",
                "因耐旱高產且可種於丘陵，徐光啟記其具「救飢」功效，大幅緩和人口暴增的糧食危機。"
              ],
              [
                "conflict",
                "建立對中日東南亞貿易據點，並與明軍、鄭成功及當地社會爆發多次海上衝突與殖民戰爭。"
              ],
              [
                "bullion",
                "促成龐大白銀源源不斷流入中國，讓明清深嵌進以白銀結算的全球貿易網絡。"
              ]
            ],
            "answer": [
              "conflict",
              "bullion",
              "food"
            ],
            "hint": "分別對應「據點→貿易與海戰殖民衝突」、「白銀換絲瓷茶→海量白銀流入中國」、「番薯玉米馬鈴薯→救飢緩和糧食不足」。"
          },
          "seal": "你已看懂大航海後明清與西方在戰爭據點、白銀與物種上的劇烈互動。接下來走進 1607 年北京的書房，親眼見證利瑪竇與徐光啟如何展開「西學東漸」與「中學西傳」的雙向知識交流！",
          "nextLabel": "走進北京書房探查西學東漸與中學西傳"
        },
        {
          "id": "euclid-science",
          "label": "見證利瑪竇、幾何原本與雙向交流",
          "fragment": "西學與中學",
          "year": "西元 1541–18 世紀",
          "place": "澳門・日本・北京・歐洲",
          "title": "耶穌會傳教士為何穿起儒服？利瑪竇與徐光啟促成了哪種雙向中西交流？",
          "lead": "你走進陽光灑落的 1607 年北京榆木書房。依序點選左側的儒服方巾與十字架、中央的《幾何原本》與《坤輿萬國全圖》，以及右側的拉丁文儒籍與中國園林圖，拼出雙向交流。",
          "investigation": {
            "media": "euclidScience",
            "alt": "1607 年北京書房榆木案桌情境重建：左側放著明代深藍儒服與方巾緊鄰木製念珠十字架與機械懷錶，中央攤開繪有幾何圓形三角形圖解的中文木刻版《幾何原本》、銅圓規與橢圓形經緯世界地圖，右側擺著拉丁文精裝書、青花茶杯與中國園林建築圖卷。",
            "caption": "耶穌會利瑪竇儒服適應、合譯《幾何原本》與《坤輿萬國全圖》及中學西傳情境重建",
            "points": [
              {
                "clue": "sci-jesuit",
                "label": "耶穌會穿儒服",
                "x": 18,
                "y": 80
              },
              {
                "clue": "sci-ricci",
                "label": "幾何與世界圖",
                "x": 50,
                "y": 42
              },
              {
                "clue": "sci-westward",
                "label": "中學西傳歐洲",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "sci-jesuit",
              "title": "左側儒服方巾與十字架｜耶穌會沙勿略與利瑪竇「適應中國傳統」",
              "excerpt": [
                "zh-Hant",
                "16 世紀歐洲宗教改革後，天主教「耶穌會」積極向外傳教。1541 年西班牙傳教士**沙勿略**先赴印度再抵日本，成為首位踏上日本的天主教傳教士；1582 年義大利傳教士**利瑪竇**抵達澳門。他起初穿僧衣自稱天竺僧而被誤認佛教徒，後來改穿中國儒生服飾、戴方巾、習漢語讀儒經，更「尊重中國傳統，允許中國教徒繼續祭祖、祀孔」，成功贏得明代知識分子尊重並落腳北京。",
                "耶穌會策略 · 依課本第 108、111 頁課後閱讀整理"
              ],
              "note": "想想利瑪竇為何脫下僧袍改穿儒服？因為在明清社會，要讓士大夫願意對話，就必須理解並尊重儒家禮俗與學術語言！",
              "sources": [
                "metMingQing"
              ]
            },
            {
              "id": "sci-ricci",
              "title": "中央《幾何原本》與世界地圖｜西學東漸：數學、曆法與《坤輿萬國全圖》",
              "excerpt": [
                "zh-Hant",
                "利瑪竇以當時歐洲的西方科學知識（數學、天文曆法、地圖學）與士大夫交流並藉機傳教，深深吸引徐光啟（1603 年受洗）、李之藻等人。1607 年利瑪竇口譯、徐光啟筆受合譯歐幾里得《幾何原本》前六卷，成為來華傳教士翻譯的第一本數學名著；利瑪竇並繪製中國第一幅具有經緯度、五大洲與地球圓形概念的世界地圖《坤輿萬國全圖》呈獻萬曆皇帝！",
                "西學東漸 · 美國國會圖書館與課本第 92–93、108、111 頁"
              ],
              "note": "點選下方明代摹本《坤輿萬國全圖》放大檢視：這正是本單元扉頁（第 92–93 頁）的大地圖！利瑪竇巧手把太平洋與明帝國放在中央，讓明朝君臣首次看見五大洲與赤道經緯的真實地球！",
              "image": {
                "media": "g8l4Kunyu",
                "alt": "利瑪竇繪製之《坤輿萬國全圖》明代摹繪本全圖，呈現亞洲、歐洲、非洲、南北美洲與經緯線，並將中國置於地圖中央偏左。",
                "credit": "利瑪竇《坤輿萬國全圖》（明代摹本）· Wikimedia Commons 公有領域",
                "page": "https://commons.wikimedia.org/wiki/File:Kunyu_Wanguo_Quantu_(%E5%9D%A4%E8%BC%BF%E8%90%AC%E5%9C%8B%E5%85%A8%E5%9C%96).jpg",
                "zoomLabel": "放大《坤輿萬國全圖》全圖"
              },
              "sources": [
                "locKunyu",
                "geometry"
              ]
            },
            {
              "id": "sci-westward",
              "title": "右側拉丁文典籍與園林圖｜「中學西傳」：儒學、園林、瓷器與醫藥風靡歐洲",
              "excerpt": [
                "zh-Hant",
                "明末清初的中西交流並非單向輸入！耶穌會傳教士同時將中國的儒家典籍（如 17 世紀出版拉丁文《中國哲學家孔子》）、中國園林建築美學、精美瓷器與醫藥知識傳回歐洲。18 世紀法國畫家與歐洲啟蒙思想家（如伏爾泰）均深受中國哲學與美學啟發，在歐洲上流社會掀起「中國熱」！",
                "中學西傳 · 依課本第 108 頁圖 2-4-13 整理"
              ],
              "note": "歷史從來不是單行道：當徐光啟在學西方幾何學時，歐洲哲學家也正捧著傳教士譯出的《孔子》討論理性政治與中國園林！",
              "sources": [
                "metMingQing"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 2,
            "prompt": "對照北京書房的三組文物，哪兩項敘述最能準確說明明末耶穌會東來帶來的文化交流？",
            "options": [
              [
                "ricciWay",
                "利瑪竇改穿儒服、尊重祭祖祀孔，並與徐光啟合譯《幾何原本》、繪製具經緯度的《坤輿萬國全圖》，開啟西學東漸。"
              ],
              [
                "oneWay",
                "耶穌會傳教士只把歐洲數學帶進中國，從未向歐洲介紹過任何中國典籍、瓷器或園林。"
              ],
              [
                "twoWay",
                "交流是雙向的：傳教士同時將儒家典籍（《中國哲學家孔子》）、中國園林建築、瓷器與醫藥傳入歐洲，引發歐洲對中國文化的高度興趣。"
              ],
              [
                "forced",
                "利瑪竇靠歐洲艦隊武力占領北京，強迫萬曆皇帝下令全國立即改信天主教。"
              ]
            ],
            "answer": [
              "ricciWay",
              "twoWay"
            ],
            "hint": "選出同時呈現「利瑪竇穿儒服引進《幾何原本》與《坤輿萬國全圖》」以及「儒學、園林與瓷器回傳歐洲的雙向交流」的兩項。"
          },
          "seal": "你已見證 17 世紀最璀璨的中西雙向知識對話。最後一站走進 18 世紀的東亞外交檔案室，追查這場交流為何在清朝突然中斷，並比較中國、日本與菲律賓面對西方衝擊的三種命運！",
          "nextLabel": "前往東亞檔案室比較清、日、菲回應"
        },
        {
          "id": "euclid-rites-asia",
          "label": "比較清初禁教、日本出島與馬尼拉",
          "fragment": "衝擊與抉擇",
          "year": "西元 16–18 世紀",
          "place": "清帝國北京・日本長崎出島・菲律賓馬尼拉",
          "title": "中西交流為何在清初趨於沉寂？鄰近的日本與菲律賓又如何回應西方衝擊？",
          "lead": "你站在 18 世紀東亞外交檔案長桌前。依序點選左側的祖先牌位與清朝禁教詔書、中央的長崎扇形「出島」木模型，以及右側的馬尼拉西班牙教堂石雕，對照三地命運。",
          "investigation": {
            "media": "euclidRitesAsia",
            "alt": "十八世紀東亞外交檔案長桌情境重建：左側立著祖先牌位、銅香爐與紅封雍正禁教詔書，中央擺著日本長崎扇形人工島「出島」木模型與微型荷蘭三色旗商船，右側放著菲律賓馬尼拉西班牙巴洛克教堂石雕、銀念珠與大帆船海圖。",
            "caption": "清初禮儀之爭與雍正禁教、日本長崎出島鎖國與菲律賓馬尼拉殖民對照情境重建",
            "points": [
              {
                "clue": "ra-china",
                "label": "禮儀之爭禁教",
                "x": 18,
                "y": 42
              },
              {
                "clue": "ra-japan",
                "label": "長崎出島鎖國",
                "x": 50,
                "y": 80
              },
              {
                "clue": "ra-philippines",
                "label": "馬尼拉殖民",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "ra-china",
              "title": "左側祖先牌位與紅封詔書｜清初「禮儀之爭」與雍正嚴厲禁教",
              "excerpt": [
                "zh-Hant",
                "利瑪竇之後的傳教士多沿用尊重祭祖的做法。然而清康熙年間，羅馬教廷推翻先例、嚴禁中國天主教徒祭祖與祀孔，引發劇烈的「禮儀之爭」，令原本支持傳教士的康熙皇帝極為不滿。後來又因傳教士捲入清朝宮廷繼位政爭，**雍正皇帝於 1723 年展開全面嚴厲禁教**（只留少數西洋工匠技師供職宮廷），使延續百餘年的中西科學文化交流從此趨於沉寂！",
                "禮儀之爭與禁教 · 依課本第 109、111 頁整理"
              ],
              "note": "把時間對上西方世界：就在清朝 1723 年禁教、交流沉寂之際，歐洲正邁向啟蒙運動與 18 世紀下半葉的工業革命，東西方科技與國力差距就此迅速拉開！",
              "sources": [
                "metMingQing"
              ]
            },
            {
              "id": "ra-japan",
              "title": "中央扇形人工島模型｜日本鎖國限制傳教，築長崎「出島」僅許中、荷貿易",
              "excerpt": [
                "zh-Hant",
                "鄰近的日本在沙勿略傳教後，同樣擔憂天主教與歐洲武裝殖民威脅統治，江戶幕府於是查禁天主教並採取嚴格管制（鎖國政策）。西元 1636 年，日本在長崎港外興建一座扇形人工島**「出島」**作為荷蘭商館，全國僅允許**中國**與不傳教的**荷蘭**商船到長崎貿易，且荷蘭商人嚴格限定只能在出島商館內活動。",
                "日本長崎出島 · 依課本第 109 頁圖 2-4-14 整理"
              ],
              "note": "記清楚日本長崎出島的兩個例外國家：**中國**與**荷蘭**——透過出島這扇小窗口，日本後來仍得以吸收荷蘭醫學與科學（「蘭學」）。",
              "sources": [
                "dutchVoc"
              ]
            },
            {
              "id": "ra-philippines",
              "title": "右側巴洛克教堂石雕｜菲律賓馬尼拉遭西班牙殖民，建築與信仰深刻歐化",
              "excerpt": [
                "zh-Hant",
                "相較於明清帝國與日本幕府得以實施禁教或限制通商，東南亞群島則直接迎來歐洲人的長期武力殖民統治。16 世紀起，西班牙人占領菲律賓並於**馬尼拉**興建堅固的西班牙王城區與天主教堂，以大帆船貿易串聯美洲白銀與中國商品；西班牙數百年殖民深刻改寫當地文化，使馬尼拉遍布歐式教堂建築，菲律賓居民至今仍多信奉天主教。",
                "馬尼拉殖民影響 · 聯合國教科文組織與課本第 109 頁圖 2-4-15"
              ],
              "note": "點選下方菲律賓馬尼拉王城區主教堂實景照片放大觀察：高聳鐘樓與羅馬拱廊矗立在東南亞熱帶椰影之間，一眼就看見大航海殖民如何重塑東南亞地景與信仰！",
              "image": {
                "media": "g8l4Manila",
                "alt": "菲律賓馬尼拉王城區（Intramuros）馬尼拉主教座堂實景照片，展現典雅西班牙殖民時期石造拱門與鐘樓建築。",
                "credit": "菲律賓馬尼拉王城區主教堂 · Wikimedia Commons CC BY 4.0",
                "page": "https://commons.wikimedia.org/wiki/File:Manila_Cathedral,_Intramuros_Manila.jpg",
                "zoomLabel": "放大菲律賓馬尼拉王城區主教堂"
              },
              "sources": [
                "unescoManila"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "對照東亞檔案室的三組史料，配對清帝國、日本與菲律賓面對 16–18 世紀西方衝擊的不同發展",
            "rows": [
              [
                "qing",
                "清朝（康熙、雍正年間）"
              ],
              [
                "japan",
                "日本（江戶幕府時期）"
              ],
              [
                "phil",
                "東南亞菲律賓（馬尼拉）"
              ]
            ],
            "options": [
              [
                "dejima",
                "嚴禁天主教並限制外商，1636 年築長崎人工島「出島」，僅准中國與荷蘭商船貿易。"
              ],
              [
                "colony",
                "16 世紀遭西班牙殖民統治並建立王城區與教堂，當地居民至今仍多信奉天主教。"
              ],
              [
                "ritesBan",
                "因教宗禁中國信徒祭祖祀孔引發「禮儀之爭」及宮廷政爭，雍正展開禁教使中西交流趨於沉寂。"
              ]
            ],
            "answer": [
              "ritesBan",
              "dejima",
              "colony"
            ],
            "hint": "分別對應「清朝→禮儀之爭與雍正禁教」、「日本→長崎出島僅准中荷貿易」、「菲律賓馬尼拉→西班牙殖民與天主教」。"
          },
          "seal": "你已集齊〈大航海後的明清與西方〉的三枚時光碎片！從海上據點角力、美洲白銀與番薯救飢、利瑪竇西學東漸，到清日菲三地抉擇全都拼齊了！整理證據提交結論吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站線索寫下結案結論：大航海時代後，西方勢力在「貿易與物種交換」、「海上衝突與殖民」以及「西學與宗教交流」三方面如何影響明清中國與東亞各國？",
        "example": "15 世紀末新航路開通後，葡萄牙占澳門、西班牙據馬尼拉、荷蘭設巴達維亞總部並進駐臺灣，一方面與明軍、鄭成功爆發海上角力與戰爭並殖民菲律賓馬尼拉（改寫建築與天主教信仰），另一方面以美洲白銀大量搶購中國絲綢、瓷器與茶葉，使滾滾白銀流入明清，並把原產美洲的高產耐旱作物番薯、玉米與馬鈴薯傳入中國（徐光啟《農政全書》記其救飢）緩和糧食危機。文化上，耶穌會利瑪竇穿儒服、尊重祭祖祀孔，與徐光啟合譯《幾何原本》、繪製《坤輿萬國全圖》，也將儒學典籍、園林與瓷器傳回歐洲；但清初因「禮儀之爭」與宮廷政爭導致雍正 1723 年嚴厲禁教、中西交流沉寂，鄰國日本則採鎖國並於長崎建出島僅許中荷通商。",
        "sources": [
          "pasSilverCoin",
          "locKunyu",
          "unescoManila",
          "metMingQing",
          "dutchVoc",
          "geometry"
        ]
      }
    },
    {
      "event": "nanjing-treaty",
      "kicker": "八年級上學期・第 5 課｜5-1 晚清以來的東西方接觸與自強運動",
      "sourceIntro": "八年級東亞史（第 5 課）｜鴉片戰爭、英法聯軍與自強運動：乾隆限口廣州與馬加爾尼交涉、中英印三角貿易與鴉片暴增、1842《南京條約》四大主權喪失、1857–1860 英法聯軍入內地、1861 總理衙門與自強運動的成就與限制。",
      "title": "鴉片戰爭、英法聯軍與自強運動",
      "checked": "2026-12-04",
      "poster": [
        "nanjingOpening",
        "nanjingTranscript",
        "1840 年晨霧中的廣州十三行珠江碼頭，西洋商館國旗林立，遠方英軍蒸汽帆艦駛來，清官與外商在茶箱前對峙，35mm 電影實拍情境重建。",
        "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"
      ],
      "subtitle": "從廣州限口、鴉片戰爭到英法聯軍，清廷為何啟動師夷長技的自強運動？",
      "era": "西元 1793–1894 年",
      "scene": "1840–1880 年代｜廣州十三行・南京・北京・沿海口岸",
      "opening": "乾隆年間，清朝為便於管理將外商限縮於廣州一地通商。工業革命後的英國大量購買中國茶葉、絲綢與瓷器，卻賣不出工業品，1793 年派馬加爾尼來華交涉又因天朝跪拜禮儀無功而返。英國遂轉從印度大量走私鴉片至中國，造成白銀逆轉外流並毒害百姓。1839 年林則徐奉命禁菸，英國藉此發動 1840 年鴉片戰爭，迫使清廷簽下《南京條約》割讓香港、五口通商並喪失多項主權；1850 年代英法聯軍更將列強勢力推入中國內地。痛定思痛的清廷於 1861 年設總理衙門、展開仿效西方船堅砲利的「自強運動」。啟動三個座標，追查晚清變局的第一波衝擊！",
      "bridge": "第 5 課 5-1 問：「中國與英國為何會爆發鴉片戰爭？自強運動又有哪些利弊？」透過廣州海關、康華麗號軍艦與現代船廠三站檔案，你將精準拆解每一項條約特權與器物改革得失。",
      "method": "對照中英貿易數據、四大不平等特權定義，以及自強運動的成就與結構限制",
      "insight": "乾隆限口廣州、英國貿易失衡與馬加爾尼禮儀衝突後，英商改從印度走私鴉片致中國白銀外流；林則徐禁菸引發 1840 鴉片戰爭，1842《南京條約》開五口割香港，列強並獲領事裁判權、協定關稅、租界、片面最惠國待遇；1857–1860 英法聯軍開放內地與臺灣四口。清廷遂於 1861 設總理衙門、推自強運動仿效西方器物技藝（兵工廠、北洋艦隊、鐵路、同文館與留學幼童），雖因缺乏通盤規劃、地方各自為政與守舊反對成效有限，仍培育出一批外交與科技新人才。",
      "cue": "先走進 1839 年的廣州珠江海關迴廊，檢視廣州一口通商、中英三角貿易與林則徐禁菸檔案。",
      "steps": [
        {
          "id": "nt-opium",
          "label": "追查廣州貿易、鴉片走私與禁菸",
          "fragment": "鴉片導火線",
          "year": "西元 1793–1840 年",
          "place": "廣州十三行・珠江口",
          "title": "原本白銀流進中國，為何反轉成大量外流並引爆 1840 年鴉片戰爭？",
          "lead": "你站在 1839 年廣州海關木廊案桌前。依序點選左側的茶箱與英國國書、中央的鴉片木箱與三角貿易圖，以及右側的紅封禁菸詔書與銷菸濃煙，理清戰爭起點。",
          "investigation": {
            "media": "ntOpium",
            "alt": "1839 年廣州海關迴廊長桌情境重建：左側放著茶葉箱、青花茶杯與金繩綑綁的英國外交國書，中央擺著鴉片木箱、白銀元寶、棉布捲與中英印三角貿易地圖，右側是紅蠟密封道光禁菸詔書、查封鐵鍊，後院正冒起銷毀鴉片的濃煙。",
            "caption": "廣州一口通商、中英印三角貿易與林則徐查禁鴉片情境重建",
            "points": [
              {
                "clue": "op-canton",
                "label": "廣州限口交涉",
                "x": 18,
                "y": 42
              },
              {
                "clue": "op-triangle",
                "label": "中英三角貿易",
                "x": 50,
                "y": 80
              },
              {
                "clue": "op-lin",
                "label": "林則徐禁菸",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "op-canton",
              "title": "左側茶箱與英國國書｜乾隆限口廣州，1793 馬加爾尼使團因禮儀無功而返",
              "excerpt": [
                "zh-Hant",
                "乾隆年間，清廷為方便管理外商，規定西洋商船只能集中於「廣州」一口通商（廣州十三行）。當時英國向中國大量採購茶葉、絲綢與瓷器，中國卻對英國工業品需求有限，導致英國嚴重貿易逆差。1793 年英國派**馬加爾尼**使節團來華交涉擴大通商，卻因清朝「天朝體制」觀念與跪拜禮儀衝突而毫無成果。",
                "廣州一口與交涉 · 麻省理工視覺檔案與課本第 112–114 頁"
              ],
              "note": "點選下方 19 世紀廣州十三行外國商館歷史油畫放大檢視：這幅與課本扉頁同期的寫實畫作，生動呈現美、英、荷、法等國商館旗幟在珠江畔並立的限口通商景觀。",
              "image": {
                "media": "g8l5Canton",
                "alt": "十九世紀廣州十三行外國商館與珠江港口歷史油畫真跡，可見歐洲式白色商館建築與多國國旗並立岸邊。",
                "credit": "19 世紀廣州十三行商館港口油畫 · Wikimedia Commons 公有領域",
                "page": "https://commons.wikimedia.org/wiki/File:View_of_Canton_factories_2.jpg",
                "zoomLabel": "放大 19 世紀廣州十三行商館畫作"
              },
              "sources": [
                "mitCanton"
              ]
            },
            {
              "id": "op-triangle",
              "title": "中央鴉片箱與元寶｜英商從印度走私鴉片，白銀反轉外流毒害百姓",
              "excerpt": [
                "zh-Hant",
                "為扭轉對華貿易失衡，英國商人構築了「中英印三角貿易」：把英國工業棉織品銷往印度，再將印度生產的大量**鴉片**走私輸入中國換取白銀。1799 年輸華鴉片僅 4,113 箱，到了 1839 年暴增近十倍達 40,200 箱！這不僅讓中國白銀逆轉大量外流、財政危機加深，更嚴重摧殘中國人民健康。",
                "三角貿易與數據 · 依課本第 114 頁圖 2-5-2、2-5-3 整理"
              ],
              "note": "對比第 4 課與第 5 課的戲劇反轉：16–18 世紀美洲白銀滾滾流入中國；19 世紀初卻因印度鴉片走私暴增，反轉為中國白銀大量外流！",
              "sources": [
                "namOpiumWar"
              ]
            },
            {
              "id": "op-lin",
              "title": "右側禁菸詔書與濃煙｜1839 林則徐廣州禁菸，英國藉口發動鴉片戰爭",
              "excerpt": [
                "zh-Hant",
                "面對白銀外流與吸食成癮的國難，道光皇帝於西元 1839 年派遣欽差大臣**林則徐**前往廣州嚴厲查禁鴉片並銷毀沒收的煙土，使英國鴉片商人蒙受巨大損失。英國國會藉「保護僑商」為由決定出兵，1840 年（道光 20 年）正式爆發**鴉片戰爭**，企圖以堅船利砲強行打開中國通商大門！",
                "林則徐禁菸 · 依課本第 114–115 頁整理"
              ],
              "note": "看懂戰爭本質：林則徐禁菸是直接導火線，真正深層動機則是工業革命後的英國急欲打破廣州限口、全面打開中國商品市場！",
              "sources": [
                "namOpiumWar"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "對照廣州海關的三組史料，將 18–19 世紀中英衝突的關鍵環節與其歷史結果正確配對",
            "rows": [
              [
                "canton",
                "乾隆限口廣州與 1793 馬加爾尼使團交涉"
              ],
              [
                "opium",
                "英商從印度大量走私鴉片來華（1799→1839 暴增近十倍）"
              ],
              [
                "lin",
                "1839 年道光帝派林則徐赴廣州嚴厲查禁鴉片"
              ]
            ],
            "options": [
              [
                "war",
                "英商蒙受巨大損失，英國藉此於 1840 年出兵發動鴉片戰爭，企圖打開中國通商大門。"
              ],
              [
                "drain",
                "造成中國原本順差逆轉為白銀大量外流，並嚴重殘害人民身心健康。"
              ],
              [
                "deadlock",
                "英國賣不出工業品又因天朝體制與跪拜禮儀衝突談判無果，貿易失衡持續擴大。"
              ]
            ],
            "answer": [
              "deadlock",
              "drain",
              "war"
            ],
            "hint": "順著因果配對：「限口與跪拜衝突→談判無果」、「走私鴉片→白銀外流與殘害健康」、「林則徐禁菸→1840 鴉片戰爭爆發」。"
          },
          "seal": "你已釐清鴉片戰爭爆發的完整因果鏈。接下來登上停泊南京江面的英軍戰艦木艙，檢視 1842 年《南京條約》四大主權喪失與英法聯軍如何把列強推入中國內地！",
          "nextLabel": "登上南京江面軍艦檢視條約主權"
        },
        {
          "id": "nt-treaties",
          "label": "拆解南京條約特權與英法聯軍",
          "fragment": "主權喪失",
          "year": "西元 1842–1860 年",
          "place": "南京・五口通商・長江內地與臺灣四口",
          "title": "《南京條約》與附約奪走了中國哪些主權？英法聯軍又帶來何種擴大衝擊？",
          "lead": "你走進 1842 年南京江面英艦木艙的簽約桌。依序點選左側的紅蠟條約與五口圖、中央的法槌關稅帳冊與租界界碑，以及右側的 1860 年長江內地地圖，拆解不平等條約。",
          "investigation": {
            "media": "ntTreaties",
            "alt": "十九世紀中期南京江面英艦木艙長桌情境重建：左側放著紅蠟雙語《南京條約》與標示五口及香港的海圖，中央擺著銅法槌、西方法典、關稅帳冊砝碼與租界木界碑，右側攤開深入長江漢口、天津與臺灣四口的 1860 年《北京條約》地圖。",
            "caption": "1842《南京條約》五口割港、四大不平等特權與英法聯軍深入內地情境重建",
            "points": [
              {
                "clue": "tr-nanjing",
                "label": "南京條約五口",
                "x": 18,
                "y": 80
              },
              {
                "clue": "tr-four",
                "label": "四大特權喪失",
                "x": 50,
                "y": 42
              },
              {
                "clue": "tr-anglo",
                "label": "英法聯軍內地",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "tr-nanjing",
              "title": "左側紅蠟條約與五口圖｜1842《南京條約》開五口通商、割讓香港島",
              "excerpt": [
                "zh-Hant",
                "1842 年（道光 22 年），清廷在鴉片戰爭戰敗，被迫於停泊南京江面的英艦康華麗號上簽訂中國近代第一份不平等條約——**《南京條約》**：開放**廣州、廈門、福州、寧波、上海**五個通商口岸（打破廣州一口限制），並**割讓香港島**給英國，從此深刻改寫東亞與中國的國際地位。",
                "南京條約 · 英國國家陸軍博物館與課本第 115 頁"
              ],
              "note": "點選下方 1842 年英艦康華麗號簽署《南京條約》中英代表歷史版畫放大細看：這是歷史課本中極為珍貴的當代紀實版畫，詳細標明了中英雙方簽約官員的姓名與座位。",
              "image": {
                "media": "g8l5Nanking",
                "alt": "1842 年於英艦康華麗號船艙內簽署《南京條約》之中英代表人物索引版畫原件。",
                "credit": "1842 年《南京條約》簽約代表索引版畫 · Wikimedia Commons 公有領域",
                "page": "https://commons.wikimedia.org/wiki/File:The_Signing_of_the_Treaty_of_Nanking_(Key).jpg",
                "zoomLabel": "放大 1842《南京條約》簽約版畫"
              },
              "sources": [
                "namOpiumWar"
              ]
            },
            {
              "id": "tr-four",
              "title": "中央法槌、砝碼與界碑｜「領事裁判權、協定關稅、租界、片面最惠國待遇」",
              "excerpt": [
                "zh-Hant",
                "透過《南京條約》與後續附約，列強陸續攫取四大關鍵特權：① **領事裁判權**：外僑在華犯罪不由中國審理、改由該國領事依本國法處理，**破壞司法獨立**；② **協定關稅**：中國訂定進口稅率須與外國協商，**喪失關稅經濟自主**；③ **租界**：口岸劃地供外僑居住經商、不受中國管轄如「國中之國」，**破壞領土主權完整**；④ **片面最惠國待遇**：中國日後給予任何新國優惠，享有此權之國一體均霑，中國卻無法獲得對等待遇！",
                "四大特權 · 依課本第 115 頁充電站整理"
              ],
              "note": "這四個名詞是國中會考的超級高頻考點！務必把「領事裁判權＝司法」、「協定關稅＝關稅經濟」、「租界＝國中之國領土」牢牢配對！",
              "sources": [
                "namOpiumWar"
              ]
            },
            {
              "id": "tr-anglo",
              "title": "右側 1860 長江地圖｜英法聯軍簽《天津》《北京》條約，勢力深入內地與臺灣",
              "excerpt": [
                "zh-Hant",
                "鴉片戰爭後，英國不滿市場開放仍有限，要求修約遭清廷拒絕。1857–1860 年，英國聯合法國兩度派兵東來（「英法聯軍」），甚至攻入北京，清廷被迫簽訂《天津條約》（1858）與《北京條約》（1860），開放長江沿岸（如漢口、九江）與北方天津、營口等**內地通商口岸**（臺灣亦於此時開放**淡水、雞籠、安平、打狗**四口！），列強勢力從東南沿海徹底深入中國內地，激起士大夫強烈危機感。",
                "英法聯軍 · 依課本第 115 頁與圖 2-5-5 整理"
              ],
              "note": "連結七年級臺灣史！臺灣「開港通商」出口茶、糖、樟腦，正是 1858–1860 英法聯軍《天津》《北京》條約的直接結果！",
              "sources": [
                "namOpiumWar"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "對照課本第 115 頁充電站，將三項不平等條約特權與所破壞的中國主權正確配對",
            "rows": [
              [
                "consular",
                "領事裁判權"
              ],
              [
                "tariff",
                "協定關稅"
              ],
              [
                "concession",
                "租界與片面最惠國待遇"
              ]
            ],
            "options": [
              [
                "econ",
                "中國必須與外國協商才能訂定進口貨物稅率，嚴重喪失關稅與經濟自主權。"
              ],
              [
                "territ",
                "前者在通商口岸形成不受中國管轄的「國中之國」破壞領土完整；後者使各國單方面共享中國給予他國的新權利。"
              ],
              [
                "judicial",
                "外國僑民在中國犯罪時不受中國法律管束，改由該國領事依其本國法律處理，破壞司法獨立。"
              ]
            ],
            "answer": [
              "judicial",
              "econ",
              "territ"
            ],
            "hint": "對應關鍵詞：「領事裁判權→司法獨立」、「協定關稅→進口稅率與經濟自主」、「租界／片面最惠國→國中之國領土與單方共享權利」。"
          },
          "seal": "你已徹底破解不平等條約奪走中國主權的機制。第三站走進晚清造船廠工程大廳，檢驗清廷在英法聯軍震驚下啟動的「自強運動」做了哪些現代化建設，又為何成效有限！",
          "nextLabel": "走進晚清造船廠檢驗自強運動"
        },
        {
          "id": "nt-self-strengthening",
          "label": "檢驗總理衙門與自強運動得失",
          "fragment": "師夷長技",
          "year": "西元 1861–1894 年",
          "place": "北京總理衙門・上海・福州・天津與臺灣",
          "title": "自強運動引進了哪些西方器物建設？為何三十年後仍未能徹底救亡？",
          "lead": "你走進 19 世紀後半的晚清現代船廠工程廳。依序點選左側的鐵甲艦模型與鋼軌、中央的英漢字典與留美幼童皮箱，以及右側分散地圖的官印與傳統科舉卷冊，評估改革利弊。",
          "investigation": {
            "media": "ntSelfStrengthening",
            "alt": "十九世紀後期晚清船廠工程廳長桌情境重建：窗外可見蒸汽鐵艦與磚造煙囪，左側擺著北洋鐵甲艦模型、鋼鐵鐵軌與船艦藍圖，中央放著英漢翻譯字典、圓規與貼有海外標籤的留美幼童皮箱，右側地圖上散落各省官員木印並對照舊式科舉卷冊。",
            "caption": "總理衙門、北洋艦隊、唐胥鐵路、同文館與自強運動限制情境重建",
            "points": [
              {
                "clue": "ss-arms",
                "label": "外交軍工鐵路",
                "x": 18,
                "y": 42
              },
              {
                "clue": "ss-edu",
                "label": "學堂留美幼童",
                "x": 50,
                "y": 80
              },
              {
                "clue": "ss-limit",
                "label": "成效有限原因",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "ss-arms",
              "title": "左側鐵甲艦與鋼軌｜1861 設「總理衙門」，仿效西方器物建軍工、北洋艦隊與鐵路",
              "excerpt": [
                "zh-Hant",
                "英法聯軍期間，負責交涉與作戰的清朝官員親見西方「船堅砲利」的威力，遂於 1861 年成立「總理各國事務衙門」（匾額題字「中外禔福」，標誌中國開始納入現代外交體系），並啟動「自強運動」：集中在通商口岸附近興辦兵工廠、福州船政局、建立當時中國最現代化的**北洋艦隊**，並修築唐胥鐵路、創辦輪船招商局與開平礦務（臺灣的沈葆楨、劉銘傳現代化建設亦屬自強運動一環！）。",
                "自強運動建設 · 大英百科與課本第 116 頁圖 2-5-6～2-5-10"
              ],
              "note": "點選下方 1883 年德製北洋艦隊主力鐵甲艦「定遠艦」艦體內部設計原圖放大觀察：自強運動重金購置與仿造西方最新鐵甲戰艦，確實展現清廷追求「器物現代化」的決心。",
              "image": {
                "media": "g8l5Beiyang",
                "alt": "1883 年德製北洋艦隊主力鐵甲艦「定遠艦」（Dingyuan）艦體內部結構設計歷史原圖。",
                "credit": "北洋艦隊定遠艦內部結構設計原圖（1883 年）· Wikimedia Commons 公有領域",
                "page": "https://commons.wikimedia.org/wiki/File:Dingyuan_Ting-Yuen_internal_arrangement.png",
                "zoomLabel": "放大北洋艦隊定遠艦設計原圖"
              },
              "sources": [
                "britannicaSelfStr"
              ]
            },
            {
              "id": "ss-edu",
              "title": "中央字典與留美皮箱｜設同文館、廣方言館並選派幼童留美，培育新人才",
              "excerpt": [
                "zh-Hant",
                "為培養翻譯外交與工程科技專才，清廷在北京設同文館、上海設廣方言館，以及福州船政學堂、水師學堂等新式學校；1872 年更破天荒選派幼童赴美國留學。這批見識過西方現代文明的學童與學生（如後來修建京張鐵路的詹天佑），成為推動中國日後現代化建設的重要先驅！",
                "新式人才培育 · 依課本第 116、122 頁圖 2-5-9 整理"
              ],
              "note": "評估歷史改革要兼看短中長期：自強運動在戰場上雖受挫，但這批新式學堂與留學生卻默默為近代中國播下了外交與科技的種子。",
              "sources": [
                "britannicaSelfStr",
                "cem1872"
              ]
            },
            {
              "id": "ss-limit",
              "title": "右側分散官印與科舉卷｜缺乏通盤規劃、各自為政、守舊派反對致成效有限",
              "excerpt": [
                "zh-Hant",
                "為何自強運動歷時三十餘年卻仍功敗垂成？歸納三大結構局限：① 僅止於**仿效西方器物技藝**，未觸及腐敗的政治與官僚制度；② 領導者**缺乏通盤改革規劃**，各省督撫地方官員**各自為政**（彼此資源互不相通）；③ 遭遇朝野**守舊派人士強烈反對**。這些弱點在 1894 年甲午戰爭中徹底暴露無遺。",
                "自強運動限制 · 依課本第 116、122 頁整理"
              ],
              "note": "對照第 122 頁探究活動〈奮起！東亞的救國之道〉：日本明治維新從天皇政權、議政局與法律全面改制；中國自強運動則停留在器物與零星機構，埋下甲午勝負伏筆！",
              "sources": [
                "britannicaSelfStr"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 2,
            "prompt": "對照晚清船廠的三組檔案，哪兩項敘述最能客觀兼顧自強運動的成就與限制？",
            "options": [
              [
                "achieve",
                "1861 年設總理各國事務衙門統籌外交，並透過兵工廠、北洋艦隊、鐵路、新式學堂與留學幼童，培養出一批外交與科技新人才。"
              ],
              [
                "political",
                "自強運動的核心目標是立刻廢除皇帝制度、頒布現代憲法並召開全國國會選舉。"
              ],
              [
                "limits",
                "因領導者缺乏通盤規劃、地方官員各自為政，加上守舊派反對且僅重視西方器物技藝，整體改革成效有限。"
              ],
              [
                "inland",
                "自強運動的各項建設刻意全部建在遠離海岸的西北沙漠，完全避開通商口岸地區。"
              ]
            ],
            "answer": [
              "achieve",
              "limits"
            ],
            "hint": "同時抓住「總理衙門＋器物軍工鐵路學堂留美培育人才」與「缺乏通盤規劃、各自為政、守舊反對致成效有限」兩大面向。"
          },
          "seal": "你已集齊〈鴉片戰爭、英法聯軍與自強運動〉的三枚時光碎片！提交結論後，就能直接追蹤 1894 年甲午戰爭如何徹底引爆晚清的制度救亡與革命浪潮！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站線索寫下結案結論：為何中英會爆發鴉片戰爭？《南京條約》與英法聯軍對中國主權造成什麼衝擊？清廷後續推動的「自強運動」又有哪些貢獻與限制？",
        "example": "乾隆年間清廷限外商於廣州通商，英國工業品滯銷、1793 年馬加爾尼交涉又因天朝跪拜禮儀無果，英商遂自印度大量走私鴉片至中國造成白銀外流；1839 年林則徐禁菸成為導火線，爆發 1840 年鴉片戰爭。1842 年《南京條約》割香港、開五口，列強陸續取得領事裁判權（破壞司法）、協定關稅（喪失關稅自主）、租界（破壞領土）與片面最惠國待遇；1857–1860 英法聯軍更開放長江內地與臺灣四口。清廷遂於 1861 年設總理衙門並推行仿效西方器物技藝的「自強運動」（北洋艦隊、兵工廠、鐵路、同文館與留美幼童），雖因缺乏通盤規劃、各自為政與守舊反對而成效有限，但仍為中國培育出一批外交與科技新人才。",
        "sources": [
          "mitCanton",
          "namOpiumWar",
          "britannicaSelfStr",
          "cem1872"
        ]
      }
    },
    {
      "event": "late-qing-reform",
      "kicker": "八年級上學期・第 5 課｜5-2 甲午戰爭後的政治改革與立憲轉折",
      "sourceIntro": "八年級東亞史（第 5 課）｜甲午劇變與晚清救亡：明治維新擴張與 1894 甲午戰爭《馬關條約》、列強瓜分風潮與美國門戶開放、1898 戊戌變法百日維新、1900 義和團八國聯軍《辛丑和約》、庚子後新政廢科舉、日俄戰爭刺激立憲與皇族內閣轉向革命。",
      "title": "甲午劇變與晚清救亡",
      "checked": "2026-12-04",
      "poster": [
        "lateqingOpening",
        "lateqingTranscript",
        "1895 年春霧籠罩的日本馬關海峽春帆樓石階，海面灰影戰艦列陣，清廷官員與日本洋裝外交官迎面步上石階，35mm 電影實拍情境重建。",
        "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"
      ],
      "subtitle": "從甲午戰敗、戊戌百日維新、八國聯軍到預備立憲，晚清改革為何最終走向革命？",
      "era": "西元 1894–1911 年",
      "scene": "1894–1911 年｜馬關春帆樓・北京紫禁城・新式學堂",
      "opening": "1868 年日本明治維新後國力驟增，積極擴張勢力。1894 年朝鮮東學黨事件爆發，清廷與日本同時出兵，日本拒撤兵引發甲午戰爭；清軍海陸皆敗，1895 年《馬關條約》割讓臺灣與澎湖、准日人於通商口岸設廠，更掀起俄、德、法等列強劃分勢力範圍的「瓜分危機」。驚醒的中國士人從器物轉向制度改革——1898 年光緒帝與康有為、梁啟超推動戊戌變法卻百日夭折；1900 年義和團「扶清滅洋」招來八國聯軍與《辛丑和約》；戰後慈禧雖推庚子後新政廢科舉、並受日俄戰爭刺激預備立憲，但「皇族內閣」讓立憲派徹底寒心、轉向革命。啟動三個座標，追查大清最後十七年的生死轉折！",
      "bridge": "第 5 課 5-2 問：「甲午戰爭的結果帶給中國社會何種衝擊？」並融入課本第 120 頁學習會考〈中國面臨的瓜分風潮〉、第 121 頁〈改變東亞的甲午戰爭〉與第 123 頁西方漫畫探究活動！",
      "method": "沿著「甲午戰敗 → 瓜分危機 → 戊戌變法 → 義和團八國聯軍 → 新政廢科舉與立憲」追蹤晚清救亡升級",
      "insight": "日本明治維新後崛起，1894 年藉朝鮮東學黨事件引發甲午戰爭，1895 年《馬關條約》承認朝鮮自主、割臺澎、准日設廠，引爆列強租借港灣與劃分勢力範圍的瓜分危機（後因美國提門戶開放政策免遭瓜分）。1898 年光緒任用康、梁推動戊戌變法（設京師大學堂），百日後遭慈禧政變終結；1900 年山東義和團「扶清滅洋」引來八國聯軍與 1901《辛丑和約》；慈禧隨後推庚子後新政廢除千年科舉、受 1904–1905 日俄戰爭（君主立憲勝君主專制）刺激下詔預備立憲，但 1911 年「皇族內閣」令立憲派大失所望、轉而支持革命。",
      "cue": "先走進 1895 年霧氣瀰漫的馬關議和廳，檢視《馬關條約》、列強瓜分勢力範圍圖與西方時事漫畫。",
      "steps": [
        {
          "id": "lqr-jiawu",
          "label": "查明甲午戰爭、馬關條約與瓜分危機",
          "fragment": "甲午與瓜分",
          "year": "西元 1894–1899 年",
          "place": "朝鮮・馬關春帆樓・臺灣・膠州灣與東北",
          "title": "甲午戰敗為何引爆列強瓜分中國的危機？又為何最終沒有遭到直接瓜分？",
          "lead": "你走進 1895 年面海的馬關談判室。依序點選左側的條約與東亞海圖、中央插滿旗幟的中國瓜分勢力範圍圖，以及右側的西方報刊與門戶開放通牒，理清國際巨變。",
          "investigation": {
            "media": "lqrJiawu",
            "alt": "1895 年馬關會議室胡桃木長桌情境重建：左側放著朱印《馬關條約》與朝鮮、遼東、臺灣海圖，中央攤開標註列強租借港灣與山東東北勢力範圍的彩色插旗地圖，右側擺著西方政治漫畫期刊、放大鏡與美國門戶開放外交通牒。",
            "caption": "1895《馬關條約》、列強劃分勢力範圍瓜分危機與美國門戶開放政策情境重建",
            "points": [
              {
                "clue": "jw-treaty",
                "label": "甲午馬關條約",
                "x": 18,
                "y": 42
              },
              {
                "clue": "jw-carve",
                "label": "瓜分與門戶開放",
                "x": 50,
                "y": 80
              },
              {
                "clue": "jw-punch",
                "label": "西方漫畫視角",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "jw-treaty",
              "title": "左側條約與東亞海圖｜1894 甲午戰敗簽《馬關條約》，割臺澎、准日設廠",
              "excerpt": [
                "zh-Hant",
                "日本 1868 年明治維新後國力驟增（1874 牡丹社事件、1879 併吞琉球），積極介入朝鮮。1894 年朝鮮「東學黨」起義，中日同出兵，亂平後日本拒撤兵引爆**甲午戰爭**。清軍海陸慘敗，1895 年李鴻章赴日本馬關（下關）春帆樓與伊藤博文簽訂**《馬關條約》**：承認朝鮮自主、割讓遼東半島與**臺灣、澎湖**、巨額賠款，並**允許日人在各通商口岸設廠製造商品**，使中國民生經濟遭外資工廠嚴重衝擊！",
                "甲午與馬關條約 · 大英百科與課本第 117、121 頁"
              ],
              "note": "點選下方 1895 年《馬關條約》後「日軍進駐臺北城」歷史畫作放大觀察：一場因朝鮮東學黨引發的中日戰爭，結果卻使臺灣與澎湖淪入日本長達五十年的殖民統治！",
              "image": {
                "media": "g8l5Shimonoseki",
                "alt": "1895 年《馬關條約》簽訂後，日本軍隊騎馬進入臺北城的歷史畫作，街道兩旁可見清末臺北建築與居民。",
                "credit": "1895 年日軍進駐臺北城歷史畫作 · Wikimedia Commons 公有領域",
                "page": "https://commons.wikimedia.org/wiki/File:Japanese_soldiers_entering_Taipei,_1895.jpg",
                "zoomLabel": "放大 1895 日軍進駐臺北城畫作"
              },
              "sources": [
                "britannicaJiawu"
              ]
            },
            {
              "id": "jw-carve",
              "title": "中央插旗勢力地圖｜三國干涉還遼引爆「瓜分危機」，美國提「門戶開放」",
              "excerpt": [
                "zh-Hant",
                "《馬關條約》原定割讓遼東半島給日本，但俄、德、法三國聯合干預（「三國干涉還遼」），迫使日本讓清廷以三千萬兩白銀贖回。此後俄國藉口有功強租東北，刺激列強爭相租借港灣、劃分勢力範圍（如德國強租膠州灣並將**山東**納為勢力範圍，享鐵路採礦利權），中國陷入遭瓜分亡國的危機！直到**美國提出尊重中國主權與領土完整的「門戶開放政策」**（要求各國在華機會均等），中國才免於遭直接瓜分。",
                "瓜分風潮與門戶開放 · 依課本第 117、120 頁學習會考整理"
              ],
              "note": "直接對應課本第 120 頁會考三題：瓜分原因＝中國戰敗引列強侵略；山東勢力範圍＝德國；免於瓜分關鍵＝美國「門戶開放政策」！",
              "sources": [
                "britannicaJiawu"
              ]
            },
            {
              "id": "jw-punch",
              "title": "右側報刊與放大鏡｜西方漫畫隔岸觀虎鬥，也映出列強對日本「脫亞入歐」的冷眼",
              "excerpt": [
                "zh-Hant",
                "透過 1894–1895 年英國《Punch》雜誌漫畫可見，西方列強對東亞兩強的甲午戰爭抱持「隔岸觀虎鬥」態度；戰後日本一躍成為亞洲帝國，甚至有思想家鼓吹「脫亞入歐」、模仿西洋列強侵略中國與朝鮮，但 1902 年法國政治漫畫卻生動描繪西方各國對穿木屐的日本仍投以斜眼與歧視。這場慘敗徹底驚醒中國知識分子，促使救亡之路從「器物」全面升級為「制度變法」與「革命」！",
                "西方視角探究 · 依課本第 123 頁探究活動整理"
              ],
              "note": "看懂時事漫畫的史料價值：既要看畫裡畫了誰（小武士 vs 大將軍、穿木屐的日本），更要讀懂畫家與當時西方輿論的傲慢立場！",
              "sources": [
                "britannicaJiawu"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "對照課本第 120 頁〈中國面臨的瓜分風潮〉與馬關檔案，將三項關鍵發展與歷史影響正確配對",
            "rows": [
              [
                "maguan",
                "1895 年中日簽訂《馬關條約》"
              ],
              [
                "spheres",
                "俄德法干涉還遼後，列強紛租借港灣（如德占膠州灣與山東）"
              ],
              [
                "openDoor",
                "美國向列強提出「門戶開放政策」"
              ]
            ],
            "options": [
              [
                "saved",
                "主張尊重中國主權與領土完整、各國商貿機會均等，使中國免於遭到列強直接瓜分。"
              ],
              [
                "taiwan",
                "承認朝鮮自主、割讓臺灣與澎湖，並准日人在通商口岸設廠製造，重創中國民生經濟。"
              ],
              [
                "crisis",
                "暴露中國戰敗弱點，引發各國在中國劃分勢力範圍、享有鐵路採礦利權的瓜分危機。"
              ]
            ],
            "answer": [
              "taiwan",
              "crisis",
              "saved"
            ],
            "hint": "分別對應「馬關條約→割臺澎准日設廠」、「干涉還遼租借港灣→劃分勢力範圍瓜分危機」、「美國門戶開放→免於直接瓜分」。"
          },
          "seal": "你已掌握甲午戰爭與瓜分風潮的國際震撼。接下來走進 1898–1900 年的北京四合院書房，追查「戊戌百日維新」為何功敗垂成，以及義和團如何招來八國聯軍！",
          "nextLabel": "走進北京四合院追查變法與拳亂"
        },
        {
          "id": "lqr-wuxu",
          "label": "解密戊戌變法、義和團與八國聯軍",
          "fragment": "變法與拳亂",
          "year": "西元 1898–1901 年",
          "place": "北京紫禁城・山東・西安",
          "title": "為何戊戌變法僅維持百日就告終？義和團「扶清滅洋」又帶來什麼災難？",
          "lead": "你走進 1900 年夕陽斜照的北京四合院。依序點選左側的變法黃冊與學堂木模、中央的紅布頭巾與長矛，以及右側多重火漆印的《辛丑和約》，串聯連環風暴。",
          "investigation": {
            "media": "lqrWuxu",
            "alt": "1900 年北京木造庭院書案情境重建：遠景可見紫禁城角樓，左側放著黃綾戊戌變法詔書與京師大學堂木模型，中央散落義和團紅布頭巾、腰帶與矛頭，右側擺著蓋滿多國火漆印的 1901《辛丑和約》卷宗、銀兩天秤與北京使館區圖。",
            "caption": "1898 戊戌變法百日維新、1900 義和團扶清滅洋與八國聯軍《辛丑和約》情境重建",
            "points": [
              {
                "clue": "wx-reform",
                "label": "百日維新政變",
                "x": 18,
                "y": 80
              },
              {
                "clue": "wx-boxer",
                "label": "義和團滅洋",
                "x": 50,
                "y": 42
              },
              {
                "clue": "wx-allies",
                "label": "八國聯軍辛丑",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "wx-reform",
              "title": "左側黃冊與學堂模型｜1898 戊戌變法（百日維新），唯「京師大學堂」保留",
              "excerpt": [
                "zh-Hant",
                "甲午戰後，**康有為、梁啟超**等人鑑於自強運動成效有限，於 1895 年聯合應考舉人上書主張從**制度層面**改革。1898 年（戊戌年），**光緒皇帝**任用康、梁推動「戊戌變法」（精簡政府機構裁汰冗員、設立**京師大學堂**革新教育等）。但因步調急促龐雜、觸動守舊派既得利益，僅推行約一百天（「百日維新」），掌握晚清實權的**慈禧太后**便發動「戊戌政變」，軟禁光緒皇帝、捕殺維新派（康、梁流亡英日），除京師大學堂（今北京大學前身）外，其餘新政全遭廢除。",
                "戊戌變法 · 大英百科與課本第 118 頁圖 2-5-13～2-5-15"
              ],
              "note": "點選下方 1903 年慈禧太后宮廷歷史照片原件放大檢視：這正是課本圖 2-5-14 掌管晚清政治大權數十年的關鍵人物，她先發動戊戌政變阻止變法、又於兩年後默許義和團招來八國聯軍。",
              "image": {
                "media": "g8l5Cixi",
                "alt": "1903 年清末慈禧太后端坐宮廷寶座歷史實拍照片原件。",
                "credit": "1903 年清末慈禧太后宮廷歷史照片 · Wikimedia Commons 公有領域",
                "page": "https://commons.wikimedia.org/wiki/File:Empress_Dowager_Cixi_-_Hair_2_-_Dress_4_-_Pic_1.jpg",
                "zoomLabel": "放大 1903 慈禧太后歷史照片"
              },
              "sources": [
                "britannicaWuxu"
              ]
            },
            {
              "id": "wx-boxer",
              "title": "中央紅巾與矛頭｜1900 山東義和團「扶清滅洋」，仇洋情緒全面爆發",
              "excerpt": [
                "zh-Hant",
                "英法聯軍後，西方傳教士得以深入內地傳教，且常為拓展教務袒護教民，激起底層民眾強烈仇洋反教情緒；加上戊戌政變後守舊派痛恨庇護康、梁的英日列強。1900 年（庚子年），源起山東的民間組織**「義和團」**打著**「扶清滅洋」**口號湧入京津一帶，焚燒教堂、拆毀鐵路電線、殺害傳教士甚至德國公使，清廷守舊派更一度試圖利用義和團對抗外國！",
                "義和團事件 · 依課本第 118–119 頁與圖 2-5-16 整理"
              ],
              "note": "記住兩層背景：底層民教衝突＋戊戌後慈禧與守舊派仇視庇護康梁的列強，兩股排外怒火在 1900 年庚子年匯流引爆！",
              "sources": [
                "britannicaWuxu"
              ]
            },
            {
              "id": "wx-allies",
              "title": "右側火漆條約與天秤｜八國聯軍攻陷北京，1901《辛丑和約》重創國防財政",
              "excerpt": [
                "zh-Hant",
                "義和團排外暴動與清廷向列強宣戰，立刻引發英、美、法、德、俄、日、義、奧**「八國聯軍」**出兵攻陷北京，慈禧太后挾光緒皇帝倉皇西逃西安（同時俄軍趁機侵占東北）。1901 年清廷被迫簽訂極為屈辱的**《辛丑和約》**，背負龐大庚子賠款並允許外國在北京使館區與京津沿線駐軍，造成清朝國防與財政空前重創。",
                "八國聯軍與辛丑和約 · 依課本第 119 頁圖 2-5-17 整理"
              ],
              "note": "從 1842 割地五口 → 1860 深入內地 → 1895 割臺澎准設廠 → 1901 外國駐軍首都並背負天價賠款，晚清危機步步逼近崩潰邊緣！",
              "sources": [
                "britannicaWuxu"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "依時間先後，排列 1894 至 1901 年間環環相扣的四場晚清劇變",
            "options": [
              [
                "boxer",
                "1900 年山東義和團喊出「扶清滅洋」，焚教堂殺公使引發八國聯軍攻陷北京"
              ],
              [
                "wuxu",
                "1898 年光緒帝任用康有為、梁啟超推動戊戌變法，百日後遭慈禧政變軟禁"
              ],
              [
                "xinchou",
                "1901 年清廷被迫簽訂《辛丑和約》重創國防財政，慈禧隨後展開庚子後新政"
              ],
              [
                "jiawu",
                "1894–1895 年甲午戰敗簽訂《馬關條約》，割讓臺灣澎湖並引發列強瓜分危機"
              ]
            ],
            "answer": [
              "jiawu",
              "wuxu",
              "boxer",
              "xinchou"
            ],
            "hint": "沿年份排開：1894–1895 甲午馬關 → 1898 戊戌變法政變 → 1900 義和團與八國聯軍 → 1901《辛丑和約》與庚子後新政。"
          },
          "seal": "你已串起 1894–1901 年間晚清最驚心動魄的連環風暴。最後一站走進清末新式學堂，揭開為何慈禧在庚子後廢除千年科舉、甚至承諾立憲，卻仍無法挽救大清走向革命的命運！",
          "nextLabel": "走進清末學堂檢視廢科舉與皇族內閣"
        },
        {
          "id": "lqr-constitution",
          "label": "檢視廢科舉、日俄刺激與皇族內閣",
          "fragment": "立憲轉革命",
          "year": "西元 1901–1911 年",
          "place": "北京新式學堂・日俄東北戰場・出洋憲政團",
          "title": "清廷明明推動了廢科舉與預備立憲，為何立憲派最終反而轉向支持革命？",
          "lead": "你走進 20 世紀初的北京新式學堂與檔案室。依序點選左側擱置的舊科舉竹籃與地球儀、中央的歐日憲法書與出洋皮箱，以及右側的內閣名冊與革命報刊，找到壓垮清朝的最後一根稻草。",
          "investigation": {
            "media": "lqrConstitution",
            "alt": "二十世紀初北京新式學堂書桌情境重建：左側將舊式科舉竹籃擱置一旁，擺著科學課本、地球儀與鋼筆，中央放著歐日憲法書、出洋考察憲政皮箱與懷錶，右側是蓋紅印的皇族內閣名冊、革命報紙與電報機。",
            "caption": "庚子後新政廢科舉、日俄戰爭刺激預備立憲與皇族內閣情境重建",
            "points": [
              {
                "clue": "cn-keju",
                "label": "新政廢除科舉",
                "x": 18,
                "y": 42
              },
              {
                "clue": "cn-russo",
                "label": "日俄戰與立憲",
                "x": 50,
                "y": 80
              },
              {
                "clue": "cn-cabinet",
                "label": "皇族內閣失望",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "cn-keju",
              "title": "左側科學書與舊考籃｜1901「庚子後新政」廢除千年科舉，培育新知識分子",
              "excerpt": [
                "zh-Hant",
                "八國聯軍與《辛丑和約》重創清廷威信後，慈禧太后為收攬人心，自 1901 年起推行比戊戌變法更深入的**「庚子後新政」**。其中最具歷史意義的轉折，便是**廢除自隋唐以來實行千餘年的科舉制度**（1905 年），全面推廣新式學堂與出國留學，迅速培養出一大批接受現代自由平等與救國思潮的「新知識分子」！",
                "庚子後新政 · 依課本第 119 頁整理"
              ],
              "note": "點選下方 1872 年晚清首批官派赴美留學幼童歷史老照片放大觀察：從自強運動的留美幼童到庚子新政廢科舉後的大批留日、留美學生，新式教育徹底重塑了晚清青年的世界觀！",
              "image": {
                "media": "g8l5Commission",
                "alt": "1872 年晚清自強運動首批赴美留學幼童抵達加州的歷史合影老照片，見證晚清留學與新知識分子的崛起。",
                "credit": "1872 年晚清首批赴美留學幼童歷史照片 · Wikimedia Commons 公有領域",
                "page": "https://commons.wikimedia.org/wiki/File:Six_First_Detachment_students_on_arrival_in_California.jpg",
                "zoomLabel": "放大 1872 晚清留美幼童歷史老照片"
              },
              "sources": [
                "cem1872",
                "britannicaWuxu"
              ]
            },
            {
              "id": "cn-russo",
              "title": "中央憲法書與出洋皮箱｜1904–1905「日俄戰爭」證明君主立憲優勢，清廷預備立憲",
              "excerpt": [
                "zh-Hant",
                "1904–1905 年，日本與俄國為爭奪中國東北權益爆發**「日俄戰爭」**，結果小國日本竟擊敗龐大的俄國！中國朝野普遍解讀這場勝利證明了**「日本的君主立憲優於俄國的君主專制」**（君主立憲保留君主，但透過憲法與國會監督內閣達成君民共治）。在全國輿論強烈要求下，清廷於 1905 年派遣大臣出國考察憲政，隨後正式下詔**「預備立憲」**。",
                "日俄戰爭與立憲 · 依課本第 119 頁正文與充電站整理"
              ],
              "note": "看懂日俄戰爭的連鎖效應：不只改變東北局勢，更成為中國朝野力促「君主立憲」的最大催化劑！",
              "sources": [
                "britannicaWuxu"
              ]
            },
            {
              "id": "cn-cabinet",
              "title": "右側內閣名冊與革命報｜1911「皇族內閣」讓立憲派徹底寒心，轉而支持革命",
              "excerpt": [
                "zh-Hant",
                "然而清廷面對立憲訴求始終拖延敷衍。1911 年成立號稱改革成果的「責任內閣」時，十三名閣員竟多數由滿族親貴出任，被全國輿論痛斥為毫無改革誠意的**「皇族內閣」**！原本期望清廷和平轉型君主立憲的國內立憲派徹底大失所望，紛紛轉而同情並支持推翻清朝的**革命運動**，直接點燃數月後的武昌起義！",
                "皇族內閣與轉向革命 · 依課本第 119 頁整理"
              ],
              "note": "總結第 5 課完整演變：鴉片與英法聯軍→自強運動（器物）→甲午戰敗→戊戌變法（制度）→八國聯軍→庚子新政廢科舉→日俄戰促立憲→皇族內閣逼使人心全面倒向革命！",
              "sources": [
                "britannicaWuxu"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 2,
            "prompt": "對照清末學堂的三組檔案，哪兩項敘述最能準確解釋庚子後新政與立憲運動最終推向革命的過程？",
            "options": [
              [
                "abolish",
                "八國聯軍後慈禧推動庚子後新政，廢除實行千餘年的科舉制度並推展新式教育，培養出一批新知識分子。"
              ],
              [
                "russoLose",
                "1904 年日俄戰爭中君主專制的俄國徹底擊敗日本，使清廷決定永久放棄立憲改革。"
              ],
              [
                "royalCab",
                "受日俄戰爭日本獲勝刺激，清廷雖下詔預備立憲，但新設責任內閣多為滿族親貴（「皇族內閣」），使立憲派大失所望轉而支持革命。"
              ],
              [
                "keepKeju",
                "為了培養新式科技人才，庚子後新政決定大幅擴大傳統八股科舉考試的名額。"
              ]
            ],
            "answer": [
              "abolish",
              "royalCab"
            ],
            "hint": "抓住「庚子後新政廢除千年科舉、推新式教育」以及「日俄戰爭日本勝俄促立憲，但皇族內閣令立憲派轉向革命」兩大關鍵。"
          },
          "seal": "你已集齊〈甲午劇變與晚清救亡〉的三枚時光碎片！從馬關條約瓜分危機、戊戌百日維新、義和團八國聯軍，到廢科舉與皇族內閣全都串齊了！整理證據提交結論吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站線索寫下結案結論：1894 年甲午戰敗如何觸發列強瓜分危機與戊戌變法？八國聯軍後清廷又推行了哪些新政與立憲改革，最後為何仍難挽立憲派轉向革命？",
        "example": "1894 年甲午戰敗後，1895 年《馬關條約》割讓臺灣、澎湖並准日人在通商口岸設廠，俄德法干涉還遼後列強競相租借港灣、劃分勢力範圍（如德占山東），引發瓜分危機（後因美國提出門戶開放政策免於直接瓜分）。驚醒的康有為、梁啟超獲光緒帝支持於 1898 年發動「戊戌變法」（設京師大學堂），卻在百日後遭慈禧政變終結。1900 年義和團「扶清滅洋」引來八國聯軍與 1901《辛丑和約》重創國防財政；慈禧雖推動庚子後新政廢除千年科舉、興新式教育，並在 1904–1905 日俄戰爭日本君主立憲獲勝刺激下預備立憲，但 1911 年組建的責任內閣多為滿族親貴（「皇族內閣」），令立憲派徹底失望，轉而支持推翻清朝的革命運動。",
        "sources": [
          "britannicaJiawu",
          "britannicaWuxu",
          "cem1872"
        ]
      }
    },
    {
      "event": "shenbao",
      "kicker": "八年級上學期・第 6 課｜6-1 城市新風貌與近代報刊",
      "sourceIntro": "八年級東亞史（第 6 課）｜上海城市新風貌與近代報刊：五口通商後上海租界自來水／電燈／電話／電車、城鄉差距擴大、西洋樓房／西餐咖啡／西式公園賽馬、以及《申報》《萬國公報》《新民叢報》推動公共輿論。",
      "title": "上海城市新風貌與近代報刊",
      "checked": "2026-12-04",
      "poster": [
        "shenbaoOpening",
        "shenbaoTranscript",
        "1908 年藍色暮光中的上海南京路，高聳電氣路燈照耀如月、有軌電車沿鐵軌緩行，長袍西服行人與報童擦肩而過，35mm 電影實拍情境重建。",
        "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"
      ],
      "subtitle": "開港通商之後，電燈電車、西餐賽馬與近代報刊如何改寫晚清都市生活？",
      "era": "19 世紀中後期–20 世紀初",
      "scene": "1870–1910 年代｜上海租界・四馬路・跑馬廳・報館",
      "opening": "《南京條約》開放五口通商後，通商口岸成為接觸西方文明最重要的窗口，而上海正是最耀眼的代表。當廣大中國農村仍過著點油燈、日出而作的傳統生活時，上海租界裡已經率先引進自來水、電燈、電話與有軌電車，吸引鄉村人口移入就業。街頭蓋起西洋樓房，市民穿起西服、走進四馬路番菜館「一品香」吃西餐喝咖啡、假日逛公園看賽馬；同時《申報》、《萬國公報》與梁啟超創辦的《新民叢報》陸續問世，把世界新知與政治革新思潮送入千萬讀者眼中。啟動三個座標，親歷晚清上海的現代化劇變！",
      "bridge": "第 6 課 6-1 問：「中國開港通商後，出現何種城市新風貌？」並完整融入課本第 128 頁學習會考〈小說大觀園〉裡的上海賽馬場、吳淞鐵路、電氣燈與一品香番菜館咖啡茶史料！",
      "method": "比對都市現代化設施與農村傳統生活差距，並區分三份晚清代表報刊的定位",
      "insight": "《南京條約》開港通商後，上海租界引進自來水、電燈、電話、電車並吸引鄉村人口移入，但大部分鄉村仍維持傳統生活，導致城鄉差距擴大。洋人定居帶動西洋樓房、洋貨、西服洋裝、吃西餐喝咖啡（如四馬路一品香）以及逛西式公園與觀看賽馬等新娛樂；同時《申報》、美國傳教士創辦的《萬國公報》與梁啟超流亡日本創辦的《新民叢報》蓬勃發展，成為接觸西方思想與推動政治革新的重要平臺。",
      "cue": "先站上 1900 年代上海租界市政陽臺，檢視開港通商、電燈電話電車與隔河相望的城鄉差距。",
      "steps": [
        {
          "id": "sb-shanghai",
          "label": "對照上海現代設施與城鄉差距",
          "fragment": "摩登租界",
          "year": "19 世紀末–20 世紀初",
          "place": "上海租界與周邊鄉村",
          "title": "五口通商後上海出現哪些現代化設施？又對中國城鄉結構帶來什麼變化？",
          "lead": "你站在 1900 年代上海租界市政辦事處陽臺。依序點選左側的通商口岸地圖、中央發光的電燈泡與電話電車模型，以及右側的竹油燈與農村鐮刀，看清摩登背後的對比。",
          "investigation": {
            "media": "sbShanghai",
            "alt": "1900 年代上海租界陽臺長桌情境重建：左側放著標示上海與通商口岸的地圖與懷錶，中央立著發光愛迪生電燈泡、立式電話、自來水閥與有軌電車木模型，右側擺著農村竹油燈、粗麻布與鐮刀，窗外一側為西洋樓房、河對岸則是傳統茅屋農田。",
            "caption": "上海租界自來水、電燈、電話、電車現代化與城鄉差距情境重建",
            "points": [
              {
                "clue": "sh-port",
                "label": "口岸與租界",
                "x": 18,
                "y": 42
              },
              {
                "clue": "sh-infra",
                "label": "電燈與電車",
                "x": 50,
                "y": 80
              },
              {
                "clue": "sh-gap",
                "label": "城鄉差距大",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "sh-port",
              "title": "左側口岸地圖與懷錶｜《南京條約》五口通商，上海躍為中西融合大都會",
              "excerpt": [
                "zh-Hant",
                "1842 年《南京條約》開放廣州、廈門、福州、寧波、上海五口通商後（英法聯軍再增內地與臺灣口岸），通商口岸成為接觸西方物質文明與現代思想的窗口。其中**上海**憑藉長江口優越位置，在各國租界形成、國際貿易與工商業蓬勃發展後，提供大量多樣化就業機會，吸引大批鄉村人口移居城市，逐漸成為融合中西文化的代表性新興都會。",
                "通商口岸興起 · 依課本第 124 頁與圖 2-6-1 整理"
              ],
              "note": "請牢記課本第 128 頁學習會考考點：19 世紀末上海摩登景象的歷史源頭，正是 1842 年鴉片戰爭戰敗簽訂《南京條約》開放五口通商！",
              "sources": [
                "rijksBund"
              ]
            },
            {
              "id": "sh-infra",
              "title": "中央電燈泡、電話與電車｜自來水、電燈、電話與電車點亮近代上海",
              "excerpt": [
                "zh-Hant",
                "19 世紀末至 20 世紀初，上海各國租界率先引進**自來水、電燈、電話、電車**（並曾通車吳淞鐵路），大幅加速城市現代化。當時文人驚嘆黃浦灘與大馬路、四馬路繁盛處「十字街頭皆矗立高柱，裝電氣燈，照耀如一輪明月」，連演出傳統京劇的「京戲戲園」裡也都裝上了西洋電燈，展現極具張力的中西交融！",
                "現代化設施 · 依課本第 124 頁圖 2-6-2 與第 128 頁資料二整理"
              ],
              "note": "點選下方 1908 年上海有軌電車開通歷史老照片放大觀察：叮噹行駛在鐵軌上的西洋電車旁，站著穿傳統長衫留辮子的市民與制服車掌，同一張照片凝結了新舊時代的交會！",
              "image": {
                "media": "g8l6Tram",
                "alt": "1908 年上海街頭有軌電車開通初期歷史實拍老照片，車旁站著身穿制服的車掌與長袍市民。",
                "credit": "1908 年上海有軌電車歷史實拍 · Wikimedia Commons 公有領域",
                "page": "https://commons.wikimedia.org/wiki/File:Tram_in_Shanghai,_1908.jpg",
                "zoomLabel": "放大 1908 上海有軌電車老照片"
              },
              "sources": [
                "shanghaiTram1908"
              ]
            },
            {
              "id": "sh-gap",
              "title": "右側竹油燈與鐮刀｜廣大鄉村仍維持傳統生活，**城鄉差距**急遽擴大",
              "excerpt": [
                "zh-Hant",
                "儘管上海、天津、漢口等少數通商口岸燈火通明、電車穿梭，但中國廣大內陸與絕大部分**鄉村**依然維持著世代相傳的傳統農耕與生活方式。物質文明與思想觀念在沿海通商城市快速躍進，卻與內陸鄉村脫節，造成近代中國**城市與鄉村之間的差距愈拉愈大**。",
                "城鄉差距擴大 · 依課本第 124 頁整理"
              ],
              "note": "閱讀近代史切忌「以偏概全」：看見上海有電燈與電車，不代表全中國農村都已現代化——城鄉發展嚴重失衡正是晚清民初的重要社會特徵！",
              "sources": [
                "rijksBund"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 2,
            "prompt": "對照上海陽臺的三組線索，哪兩項敘述最能準確描述開港通商後的晚清城市變遷？",
            "options": [
              [
                "modernSh",
                "《南京條約》開港後，上海租界陸續出現自來水、電燈、電話、電車等現代設施，工商業發達並吸引鄉村人口移入。"
              ],
              [
                "allRural",
                "19 世紀末全中國每座偏遠農村都已全面鋪設自來水、電燈與有軌電車，毫無城鄉差距。"
              ],
              [
                "urbanGap",
                "現代化集中於少數通商口岸，大部分鄉村仍維持傳統生活方式，使城市與鄉村的差距更為擴大。"
              ],
              [
                "banTech",
                "上海京戲戲園與市民一致拒絕使用電燈等西方器物，使上海始終維持純傳統面貌。"
              ]
            ],
            "answer": [
              "modernSh",
              "urbanGap"
            ],
            "hint": "抓住「上海租界出現自來水／電燈／電話／電車並吸引人口移入」以及「鄉村仍維持傳統、城鄉差距擴大」兩大重點。"
          },
          "seal": "你已看清上海租界的現代化魅力與城鄉差距。接下來走進四馬路西洋餐廳陽臺，體驗洋樓、洋貨、西餐咖啡與賽馬場如何顛覆晚清市民的食衣住行與娛樂！",
          "nextLabel": "走進四馬路餐廳體驗西式生活與賽馬"
        },
        {
          "id": "sb-lifestyle",
          "label": "體驗西洋樓房、西餐咖啡與賽馬場",
          "fragment": "時尚消費",
          "year": "19 世紀末",
          "place": "上海外灘・四馬路一品香・跑馬廳",
          "title": "洋人定居通商口岸後，為市民帶來哪些衣、食、住與娛樂的新風氣？",
          "lead": "你走進遠眺上海跑馬廳的西洋餐廳陽臺。依序點選左側的懷錶西服與洋貨、中央的銀咖啡壺與西餐刀叉，以及右側的觀賽望遠鏡與馬票，完整盤點時尚新生活。",
          "investigation": {
            "media": "sbLifestyle",
            "alt": "十九世紀末上海西洋餐廳陽臺長桌情境重建：遠景是陽光下的上海賽馬場草坪與看臺，左側放著西式懷錶、皮鞋、毛料西服與香水洋貨，中央擺著白瓷餐盤、銀刀叉與冒熱氣的銀咖啡壺咖啡杯，右側放著銅望遠鏡、賽馬票與馬鞭。",
            "caption": "上海西洋樓房與洋貨西服、一品香西餐咖啡及西式公園賽馬情境重建",
            "points": [
              {
                "clue": "ls-goods",
                "label": "洋樓與西服",
                "x": 18,
                "y": 80
              },
              {
                "clue": "ls-dining",
                "label": "西餐與咖啡",
                "x": 50,
                "y": 42
              },
              {
                "clue": "ls-racing",
                "label": "公園與賽馬",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "ls-goods",
              "title": "左側西服、皮鞋與洋貨｜西洋樓房林立，用洋貨、穿西服成身分象徵",
              "excerpt": [
                "zh-Hant",
                "隨著愈來愈多洋人在上海等通商口岸定居經商，原本的中式傳統建築逐漸出現**西洋樓房**取代的街景；各式外國商品（洋布、鐘錶、洋火、香水等）充斥商場，使用**洋貨**一度成為身分地位的象徵；同時，**西服與洋裝**也逐漸衝擊傳統服飾，使都市人的審美觀出現顯著變化。",
                "建築與衣飾變遷 · 荷蘭國立博物館與課本第 125 頁"
              ],
              "note": "點選下方荷蘭國立博物館珍藏的 19 世紀末上海外灘歷史老照片放大細看：寬闊林蔭馬路旁一字排開歐式柱廊建築，江面停泊西洋蒸汽輪船，一眼就看懂「十里洋場」的由來！",
              "image": {
                "media": "g8l6Racecourse",
                "alt": "荷蘭國立博物館典藏 19 世紀末上海外灘江畔西洋建築群、林蔭大道與蒸汽輪船歷史老照片。",
                "credit": "荷蘭國立博物館（Rijksmuseum）｜19 世紀末上海外灘歷史老照片（CC0）",
                "page": "https://commons.wikimedia.org/wiki/File:Gezicht_op_de_Bund-havenkade_in_Shanghai,_RP-F-F01197-B.jpg",
                "zoomLabel": "放大 19 世紀末上海外灘老照片"
              },
              "sources": [
                "rijksBund"
              ]
            },
            {
              "id": "ls-dining",
              "title": "中央銀咖啡壺與刀叉｜四馬路「一品香」番菜館，吃西餐喝咖啡成時尚",
              "excerpt": [
                "zh-Hant",
                "西方人士也帶入全新的飲食風氣。19 世紀末上海出現許多西洋餐館（當時稱為「番菜館」），清朝官員與富商會與洋人同桌用刀叉吃西餐；當時小說更生動描繪眾人在上海四馬路最著名的番菜館「一品香」點用「炸板魚」「芥辣雞飯」「元蛤湯」，席終還送上「咖啡茶」。**吃西餐、喝咖啡**蔚為摩登時尚！",
                "飲食新風氣 · 依課本第 125 頁圖 2-6-3 與第 128 頁資料三整理"
              ],
              "note": "留意古人有趣的新譯詞：當時稱西餐館為「番菜館」、咖啡為「咖啡茶」，正是外來文化初入中國社會的語言活化石！",
              "sources": [
                "rijksBund"
              ]
            },
            {
              "id": "ls-racing",
              "title": "右側望遠鏡與馬票｜遊覽西式公園、觀看**賽馬**成為都市新娛樂",
              "excerpt": [
                "zh-Hant",
                "由於都市工商業發達、市民消費力大增，休閒方式也與傳統大異其趣：西方國家將**賽馬**引入上海興建跑馬場後，每逢賽馬日總是人山人海、群眾圍觀；搭配**遊覽西式公園**，讓晚清上海市民的公共休閒生活變得前所未有的多元豐富！",
                "市民新娛樂 · 依課本第 125 頁圖 2-6-4 與第 128 頁資料一整理"
              ],
              "note": "直接呼應課本第 128 頁學習會考第 3 題：馬車、點燭火、京戲戲園都是中國原本就有的事物，**「賽馬」**才是 19 世紀末隨西方傳入的全新都市娛樂！",
              "sources": [
                "rijksBund"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "對照課本第 125、128 頁〈小說大觀園〉，將三項晚清上海新風尚與其生活層面正確配對",
            "rows": [
              [
                "wear",
                "西洋樓房林立、使用洋貨與穿著西服洋裝"
              ],
              [
                "eat",
                "四馬路「一品香」番菜館點炸板魚並於席終喝咖啡茶"
              ],
              [
                "play",
                "假日遊覽西式公園並赴上海跑馬廳圍觀賽馬"
              ]
            ],
            "options": [
              [
                "ent",
                "市民新興休閒娛樂：隨西方引入成為上海大眾圍觀消費的新焦點。"
              ],
              [
                "food",
                "西式飲食新風氣：吃西餐、喝咖啡逐漸成為通商口岸時尚生活的表現。"
              ],
              [
                "arch",
                "住居與服飾審美轉變：外國商品成為身分象徵，衝擊傳統建築與衣著習慣。"
              ]
            ],
            "answer": [
              "arch",
              "food",
              "ent"
            ],
            "hint": "分別對應「洋樓洋貨西服→住居服飾審美」、「一品香番菜館咖啡→西式飲食風氣」、「公園與賽馬→市民新興休閒娛樂」。"
          },
          "seal": "你已親身走過晚清上海的食衣住行與娛樂變遷。第三站走進鉛字鏗鏘作響的晚清報館編輯室，解密《申報》、《萬國公報》與《新民叢報》如何翻轉中國人的思想視野！",
          "nextLabel": "走進上海報館解密三大近代報刊"
        },
        {
          "id": "sb-press",
          "label": "解密申報、萬國公報與新民叢報",
          "fragment": "報刊輿論",
          "year": "西元 1872–1900 年代",
          "place": "上海租界與日本橫濱",
          "title": "近代報紙與雜誌蓬勃發展後，如何把世界新知與政治革新送進中國社會？",
          "lead": "你走進墨香四溢的晚清報館。依序點選左側剛印好的商業報紙與鉛字盤、中央的教會月刊與地球儀，以及右側自日本寄來的紅繩政論雜誌，分辨三份關鍵報刊。",
          "investigation": {
            "media": "sbPress",
            "alt": "十九世紀末上海報館編輯長桌情境重建：背景為鉛字排版與印刷機，左側堆著剛印好的中文商業報紙、鉛字盤與銅鈴，中央擺著傳教士月刊《萬國公報》與小地球儀，右側放著紅繩綑紮的旅日政論期刊《新民叢報》、鋼筆與圓框眼鏡。",
            "caption": "《申報》、《萬國公報》與梁啟超《新民叢報》三大晚清報刊情境重建",
            "points": [
              {
                "clue": "pr-shenbao",
                "label": "商業報紙申報",
                "x": 18,
                "y": 42
              },
              {
                "clue": "pr-wanguo",
                "label": "萬國公報新知",
                "x": 50,
                "y": 80
              },
              {
                "clue": "pr-xinmin",
                "label": "梁啟超新民報",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "pr-shenbao",
              "title": "左側鉛字盤與報紙｜1872 年《申報》創刊，讓大眾即時掌握時事與新觀念",
              "excerpt": [
                "zh-Hant",
                "1872 年英商等人出資在上海創刊中文商業報紙**《申報》**，以淺白文字報導國內外時事、商情行情與各式洋貨廣告，迅速風行通商口岸與各地。報紙的普及讓一般市民不再侷限於狹小鄉里，得以同步得知國內外新觀念與流行資訊，形塑出全新的近代公共閱讀社群！",
                "上海《申報》 · 依課本第 125 頁與《申報》創刊史料整理"
              ],
              "note": "點選下方 1872 年《申報》創刊號頭版原件放大檢視：這份創刊於同治十一年、存續長達七十七年的報紙，完整記錄了從晚清到民國的每一次時代脈動！",
              "image": {
                "media": "g8l6Shenbao",
                "alt": "1872 年（同治十一年）在上海創刊之中文商業報紙《申報》創刊號頭版原件影像。",
                "credit": "1872 年《申報》創刊號頭版原件 · Wikimedia Commons 公有領域",
                "page": "https://commons.wikimedia.org/wiki/File:%E7%94%B3%E6%8A%A5%E5%88%9B%E5%88%8A%E5%8F%B7.jpg",
                "zoomLabel": "放大 1872《申報》創刊號頭版"
              },
              "sources": [
                "shenbao1872"
              ]
            },
            {
              "id": "pr-wanguo",
              "title": "中央月刊與地球儀｜美國傳教士辦《萬國公報》，成接觸西方思想重要管道",
              "excerpt": [
                "zh-Hant",
                "**《萬國公報》**原名《教會新報》，由美國傳教士（林樂知）於上海創辦。初期側重宣揚基督教義，後來轉而大量介紹西方各國的**地理、歷史、政治制度與科學新知**，並刊登改革建言，連晚清維新派與官員都爭相閱讀，成為中國知識分子接觸西方思想的關鍵橋梁！",
                "《萬國公報》 · 依課本第 125 頁圖 2-6-5 整理"
              ],
              "note": "記住這個轉變：《教會新報》→《萬國公報》，從純傳教跨足介紹西方政治歷史地理，大大開拓了晚清讀者的世界視野！",
              "sources": [
                "shenbao1872"
              ]
            },
            {
              "id": "pr-xinmin",
              "title": "右側紅繩政論期刊｜梁啟超流亡日本創《新民叢報》，強力推動政治革新",
              "excerpt": [
                "zh-Hant",
                "1898 年戊戌變法失敗後，**梁啟超**逃往日本橫濱，於 1902 年創辦**《新民叢報》**，以極具感染力的筆調暢談政治、經濟、國民素質與古今中外新知，風靡海內外華人知識界。報刊雜誌讓知識分子得以突破官府封鎖、公開針砭時局，成為推動晚清政治革新與思想啟蒙的強大引擎！",
                "《新民叢報》 · 依課本第 125 頁圖 2-6-6 整理"
              ],
              "note": "想想報刊的雙重力量：商業報紙（《申報》）改變了日常資訊流通，傳教士與政論期刊（《萬國公報》《新民叢報》）則直接點燃了政治改革的火種！",
              "sources": [
                "liangPortrait"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "對照上海報館的三組檔案，將三份晚清代表性報刊與其特色及歷史作用正確配對",
            "rows": [
              [
                "sb",
                "1872 年上海創刊的《申報》"
              ],
              [
                "wg",
                "美國傳教士創辦的《萬國公報》（原名《教會新報》）"
              ],
              [
                "xm",
                "戊戌後梁啟超流亡日本創辦的《新民叢報》"
              ]
            ],
            "options": [
              [
                "reform",
                "內容涵蓋政治、經濟與古今中外知識，讓知識分子發表時局看法並推動政治革新。"
              ],
              [
                "westInfo",
                "由初期傳教轉為廣泛介紹西方各國地理、歷史與政治，成為接觸西方思想的重要管道。"
              ],
              [
                "news",
                "具影響力的中文商業報紙，刊登國內外新聞、商業行情與廣告，讓民眾得知新觀念與流行資訊。"
              ]
            ],
            "answer": [
              "news",
              "westInfo",
              "reform"
            ],
            "hint": "分別對應「《申報》→中文商業新聞與流行資訊」、「《萬國公報》→美國傳教士介紹西方政史地」、「《新民叢報》→梁啟超流亡日本推動政治革新」。"
          },
          "seal": "你已集齊〈上海城市新風貌與近代報刊〉的三枚時光碎片！提交結論後，就接著走進晚清女子學堂，看西方新知與報刊如何徹底改寫中國家族與婦女角色！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站線索寫下結案結論：開港通商後，晚清上海出現哪些現代設施、消費生活與報刊新風貌？這種劇變又對城鄉差距與政治思潮產生什麼影響？",
        "example": "1842 年《南京條約》開放五口通商後，上海租界成為接觸西方文明的窗口，陸續引進自來水、電燈、電話、電車並吸引鄉村人口移入，但廣大鄉村仍維持傳統生活，使城鄉差距擴大。市民生活也出現巨變：西洋樓房與洋貨西服興起，在四馬路「一品香」等番菜館吃西餐喝咖啡成為時尚，逛西式公園與看賽馬更成為熱門娛樂。同時，中文商業報紙《申報》、美國傳教士創辦介紹西方政史地的《萬國公報》，以及梁啟超流亡日本創辦的《新民叢報》蓬勃發展，不僅讓大眾吸收新知，更讓知識分子得以公開評論時局、推動政治革新。",
        "sources": [
          "shanghaiTram1908",
          "rijksBund",
          "shenbao1872",
          "liangPortrait"
        ]
      }
    },
    {
      "event": "qiu-jin",
      "kicker": "八年級上學期・第 6 課｜6-2 家族與婦女角色的變化",
      "sourceIntro": "八年級東亞史（第 6 課）｜晚清家族與婦女角色的變化：傳統男主外女主內與三從四德／纏足、傳教士女學與 1898 經正女學、梁啟超（國家富強）與林樂知（女性能力平權）興女學觀點比較、秋瑾 1904 留日辦《白話報》革命與唐群英爭男女平權。",
      "title": "晚清家族與婦女角色的變化",
      "checked": "2026-12-04",
      "poster": [
        "qiujinOpening",
        "qiujinTranscript",
        "二十世紀初上海紅磚女子學堂晨光庭院，脫去纏足束縛、身穿藍衫黑裙的女學生捧著書報步出校門，與門外傳統木轎形成對比，35mm 電影實拍情境重建。",
        "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"
      ],
      "subtitle": "從三從四德、纏足束縛到興女學與秋瑾革命，晚清女性如何走向自主？",
      "era": "19 世紀末–20 世紀初",
      "scene": "1890–1912 年｜福州與上海女學・報社・東京留學生宿舍",
      "opening": "在傳統中國宗族社會裡，強調「男主外、女主內」，婦女須遵守「三從四德」、忍受纏足束縛，婚姻更遵從父母之命，長期附屬於家庭。開港通商後，西方傳教士率先端出報刊與女子學校，提倡女子受教育擁有自主權；梁啟超也在救亡圖存下疾呼解纏足、興女學以「保國強種」。進入 20 世紀初，女權意識全面覺醒——1904 年出身官宦之家的秋瑾衝破婚姻束縛赴日留學，創辦《白話報》鼓吹男女平等並投身革命；留日女學生唐群英更為爭取平權直闖黨大會質問領袖！啟動三個座標，追查近代中國女性的覺醒之路。",
      "bridge": "第 6 課 6-2 問：「在西方文化的影響下，婦女在家族及社會的角色出現何種變化？」並完整收錄課本第 126 頁「梁啟超 vs 林樂知」史料比較、第 127 頁秋瑾生平，以及第 129 頁課後閱讀〈女學生的出現〉！",
      "method": "比較中西雙方提倡興女學的不同動機，從秋瑾與女學生案例看見婦女角色轉變",
      "insight": "傳統社會要求婦女守「三從四德」、男主外女主內與纏足並服從父母之命婚姻；開港通商後西方傳教士創辦女子中小學與女子大學（如福州女校、中西女中、金陵女大），國人亦創上海經正女學（1898）。梁啟超倡解纏足、興女學係從「國家富強／保國強種」出發，傳教士林樂知則著眼「發揮女子才能與地位平等」。隨女權意識抬頭，秋瑾於 1904 年突破傳統婚姻赴日留學、辦《白話報》倡男女平等並投身革命，女留學生如唐群英亦力爭男女平權，儘管仍遭部分男性知識分子質疑，已大幅翻轉女性在家族與社會的地位。",
      "cue": "先走進 20 世紀初的教會女子學堂教室，對照纏足繡鞋、傳教士女學課本與平底女學生布鞋。",
      "steps": [
        {
          "id": "qj-tradition",
          "label": "對照傳統束縛與新式女子學堂",
          "fragment": "興辦女學",
          "year": "19 世紀末–20 世紀初",
          "place": "中國沿海通商口岸（福州・上海・南京）",
          "title": "傳統社會對女性有哪些規範？開港後的女子學校又如何動搖舊倫理？",
          "lead": "你走進陽光灑落的清末女子學堂教室。依序點選左側的纏足小繡鞋與家訓書、中央的英漢課本與黑板，以及右側的大腳平底布鞋與女學名冊，見證教育解放的起點。",
          "investigation": {
            "media": "qjTradition",
            "alt": "二十世紀初教會女子學校拱窗教室長桌情境重建：左側放著小巧繡花纏足鞋、繡繃與傳統禮教書，中央擺著英漢讀本、寫字石板粉筆與銅校鈴，右側放著素面平底自然大腳布鞋、女學生點名冊與毛筆。",
            "caption": "傳統三從四德與纏足、西方傳教士女學與國人經正女學情境重建",
            "points": [
              {
                "clue": "tr-three",
                "label": "三從四德纏足",
                "x": 18,
                "y": 42
              },
              {
                "clue": "tr-mission",
                "label": "傳教士辦女學",
                "x": 50,
                "y": 80
              },
              {
                "clue": "tr-jingzheng",
                "label": "國人自辦女學",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "tr-three",
              "title": "左側小繡鞋與繡繃｜「男主外、女主內」、三從四德與纏足束縛",
              "excerpt": [
                "zh-Hant",
                "傳統中國社會重視孝道宗族倫理，強調「男主外、女主內」，要求婦女遵守**「三從四德」**——「三從」是未嫁從父、出嫁從夫、夫死從子；「四德」是婦德（品德）、婦言（言語）、婦容（儀態）、婦功（紡織刺繡）。加上**纏足**陋習限制女性行動，傳統女子即便受教育也多僅限家中私塾，長期扮演順從溫婉、附屬家族的角色。",
                "傳統角色 · 依課本第 126、129 頁與充電站整理"
              ],
              "note": "記清楚「三從（父、夫、子）」與「四德（德、言、容、功）」——正是這套千年框架，把傳統女性緊緊鎖在家庭內院。",
              "sources": [
                "mctyeireSchool"
              ]
            },
            {
              "id": "tr-mission",
              "title": "中央英漢課本與銅校鈴｜西方傳教士率先辦女學，喚起婦女權利意識",
              "excerpt": [
                "zh-Hant",
                "開港通商以來，西方傳教士透過報刊宣揚新思想，並率先在中國設立**女子中小學**（如福建福州英語女子宣教學校、1892 年林樂知等人在上海創辦的中西女中），進而興建**女子大學**（華北協和女子大學、華南女子大學與金陵女子大學），提倡女子必須接受正規學校教育，才能走出家庭擁有自主權利，逐漸喚起中國婦女的權利意識！",
                "教會女學先驅 · 依課本第 126 頁圖 2-6-8 與第 129 頁整理"
              ],
              "note": "點選下方由美國傳教士林樂知等人創辦的上海「中西女中」（今市三女中五一禮堂）歷史校舍放大觀察：正是這類教會女校率先打破「女子無才便是德」，開啟中國正規女子學校教育！",
              "image": {
                "media": "g8l6Girlschool",
                "alt": "上海中西女中（1892 年由美國傳教士林樂知等人創辦）五一禮堂歐式紅瓦建築實景照片。",
                "credit": "上海中西女中歷史校舍（林樂知等創辦）· Wikimedia Commons CC BY-SA 4.0",
                "page": "https://commons.wikimedia.org/wiki/File:Shanghai_No._3_Girls%27_High_School,_Five-One_lecture_hall.jpg",
                "zoomLabel": "放大上海中西女中歷史校舍"
              },
              "sources": [
                "mctyeireSchool"
              ]
            },
            {
              "id": "tr-jingzheng",
              "title": "右側大腳布鞋與名冊｜1898 上海「經正女學」，國人自辦女學風氣漸開",
              "excerpt": [
                "zh-Hant",
                "除了教會學校，中國人自己籌辦的第一所女學校是 **1898 年設立於上海的「經正女學」**（雖僅辦三年因財務關門，卻開風氣之先）。此後各地女子學堂如雨後春筍陸續開辦，連晚年的慈禧太后都曾親自提倡興女學，使女性接受正規學校教育從此成為不可逆轉的時代趨勢！",
                "國人自辦女學 · 依課本第 129 頁課後閱讀整理"
              ],
              "note": "從「家中私學」→「傳教士辦女校與女大」→「1898 國人自辦經正女學」，女子教育一步步鬆動了傳統家族倫理！",
              "sources": [
                "mctyeireSchool"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 2,
            "prompt": "對照女子學堂的三組線索，哪兩項敘述最正確說明了晚清女子教育萌芽的背景與意義？",
            "options": [
              [
                "oldRule",
                "傳統中國強調男主外女主內、要求婦女守「三從四德」並盛行纏足，女性長期附屬於家族缺乏自主權。"
              ],
              [
                "missionFirst",
                "開港通商後，西方傳教士率先設立女子中小學與女子大學，提倡女子受教育走出家庭，逐漸喚起婦女權利意識。"
              ],
              [
                "ancientUni",
                "唐宋時期朝廷早已在全國各縣普遍設立公立女子大學並鼓勵女子考取科舉狀元。"
              ],
              [
                "noLocal",
                "晚清所有中國知識分子與官方始終全面禁止開辦女校，沒有任何國人自辦女學出現。"
              ]
            ],
            "answer": [
              "oldRule",
              "missionFirst"
            ],
            "hint": "選出正確呈現「傳統三從四德與纏足」以及「開港後傳教士辦女學喚起婦女權利意識」的兩項。"
          },
          "seal": "你已看懂女子學校如何推開解放的第一扇門。接下來走進上海維新派閱覽室，細讀梁啟超與傳教士林樂知兩段原典史料，找出中西雙方提倡興女學背後截然不同的出發點！",
          "nextLabel": "走進上海閱覽室比較中西興女學觀點"
        },
        {
          "id": "qj-debate",
          "label": "比較梁啟超與林樂知的興女學觀點",
          "fragment": "中西視角",
          "year": "西元 1896–1920 年代",
          "place": "上海維新閱覽室與民初報界",
          "title": "梁啟超與西方傳教士都大力提倡「興女學」，但兩者的核心出發點有何不同？",
          "lead": "你走進 1890 年代末的上海閱覽室。依序點選左側的解纏足白布與變法論稿、中央的西方女學書與天秤，以及右側的民初報刊，精準判讀三種立場。",
          "investigation": {
            "media": "qjDebate",
            "alt": "十九世紀末上海閱覽室榆木長桌情境重建：左側放著解纏足白布條、毛筆與《變法通議》稿本，中央擺著西方女學精裝書、英文本聖經與銅天秤，右側攤開民初上海報紙評論與茶杯算盤。",
            "caption": "梁啟超保國強種、林樂知女權平權與民初報刊新舊拉扯情境重建",
            "points": [
              {
                "clue": "db-liang",
                "label": "梁啟超保國強種",
                "x": 18,
                "y": 80
              },
              {
                "clue": "db-allen",
                "label": "林樂知女權平等",
                "x": 50,
                "y": 42
              },
              {
                "clue": "db-tension",
                "label": "新舊觀念拉扯",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "db-liang",
              "title": "左側白布條與論稿｜梁啟超從「國家富強、保國強種」出發倡解纏足興女學",
              "excerpt": [
                "zh-Hant",
                "面對甲午戰敗後的亡國危機，**梁啟超**在《變法通議・論女學》中疾呼：「國家積弱的根本，是因為中國婦女多半不受教育，故婦女受教育與否關係到國家強弱之根本。」清末維新知識分子援引西方經驗，大力提倡**解纏足、興女學**，核心出發點是為了**「保國強種、國家富強」**——認為受過教育的母親才能培養出優秀強壯的下一代國民！",
                "梁啟超觀點 · 依課本第 126 頁正文與想一想整理"
              ],
              "note": "點選下方晚清維新思想家「梁啟超」歷史肖像原照放大檢視：他同時在《新民叢報》推動政治革新，也在《論女學》把女子教育提升到國家興亡的高度！",
              "image": {
                "media": "g8l6Liang",
                "alt": "晚清維新思想家梁啟超歷史肖像原照，身著西服領結、目光炯炯。",
                "credit": "晚清思想家梁啟超歷史肖像 · Wikimedia Commons 公有領域",
                "page": "https://commons.wikimedia.org/wiki/File:Liang_Qichao_portrait.jpg",
                "zoomLabel": "放大梁啟超歷史肖像原照"
              },
              "sources": [
                "liangPortrait"
              ]
            },
            {
              "id": "db-allen",
              "title": "中央精裝書與天秤｜傳教士林樂知著眼「發揮女子才能與男女平等地位」",
              "excerpt": [
                "zh-Hant",
                "相對地，創辦《萬國公報》與中西女中的美國傳教士**林樂知**則指出：「凡奉基督教而立國者，必興辦女學以成就女子，使女人得以各就其所能獲得適切的發展，成為有用之材，更可能勝於男人，表明女子亦為可敬可重之人。」可見西方傳教士的出發點重在**成就女性個人能力、提升女子地位，使之能與男子相提並論**！",
                "林樂知觀點 · 依課本第 126 頁想一想史料整理"
              ],
              "note": "這道超經典史料對比題一定要抓牢：同樣支持興女學——**梁啟超＝為「國家富強／保國強種」**；**傳教士林樂知＝為「女性個人能力與男女平權地位」**！",
              "sources": [
                "mctyeireSchool"
              ]
            },
            {
              "id": "db-tension",
              "title": "右側報紙評論與算盤｜女學生增加引發男性焦慮，卻反證女性愈來愈自由",
              "excerpt": [
                "zh-Hant",
                "隨著受過教育的女學生走入街頭、職場與社交場合，竟也引發許多傳統男性知識分子的焦慮——他們原以為女學只是要培養更好的「賢妻良母」，見到女學生追求時髦或與男學生往來，便在民初報紙上猛烈批評「踰矩、不夠自愛」。然而，這些批評恰好反面印證了：**女性正透過教育在社會中取得前所未有的自由與重要地位！**",
                "女學生的挑戰 · 依課本第 129 頁課後閱讀整理"
              ],
              "note": "讀史料的進階功力：有時候，反對派愈是焦慮批評的報紙文章，反而最直接證明了新時代女性已經真正走出內院、撼動了舊秩序！",
              "sources": [
                "shenbao1872"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "對照課本第 126 頁想一想與第 129 頁史料，將三方人物與其對女子教育的核心立場正確配對",
            "rows": [
              [
                "liang",
                "清末知識分子梁啟超（《變法通議・論女學》）"
              ],
              [
                "allen",
                "美國傳教士林樂知（興辦《萬國公報》與女學）"
              ],
              [
                "critics",
                "民國初年在報紙上批評女學生穿著與社交的保守評論"
              ]
            ],
            "options": [
              [
                "equal",
                "認為女子受教育能發揮個人才能、成為有用之材甚至勝於男子，提升女性與男子平起平坐的地位。"
              ],
              [
                "anxiety",
                "原以為女學只為培養「賢妻良母」，對女性衝擊傳統性別分工感到焦慮，卻反面映照出女性愈來愈自由。"
              ],
              [
                "nation",
                "站在救亡圖存與「國家富強、保國強種」觀點出發，認為婦女受教育攸關國家強弱根本。"
              ]
            ],
            "answer": [
              "nation",
              "equal",
              "anxiety"
            ],
            "hint": "記住三方差異：梁啟超＝國家富強保國強種；林樂知＝發揮女子才能與地位平等；民初保守批評＝賢妻良母焦慮反證女性自由提升。"
          },
          "seal": "你已精準拆解中西與新舊雙方對女學的觀點交鋒！最後一站跨海來到 1905 年東京的留學生木屋，見證秋瑾與唐群英如何把女權覺醒化為改變歷史的真實行動！",
          "nextLabel": "前往東京留學宿舍見證秋瑾與平權行動"
        },
        {
          "id": "qj-qiujin",
          "label": "追查秋瑾留日辦報與女性參政先聲",
          "fragment": "女權覺醒",
          "year": "西元 1875–1912 年",
          "place": "中國・日本東京・上海",
          "title": "出身官宦之家的秋瑾如何衝破傳統婚姻束縛，成為近代女性參政與革命先聲？",
          "lead": "你走進窗外櫻花盛開的 1905 年東京留學生木屋。依序點選左側擱置的紅色傳統婚書與海圖、中央的《白話報》與留學皮箱，以及右側的短刀與平權黨綱筆記，拼齊女性解放的最終章。",
          "investigation": {
            "media": "qjQiujin",
            "alt": "1905 年東京木造留學生書桌情境重建：窗外見櫻花與木屋頂，左側擱置拆開的紅絲傳統婚書與赴日航線圖，中央擺著剛印好的《白話報》、鋼筆墨水與留學皮箱，右側放著帶鞘短刀、銅懷錶與女權黨綱筆記本。",
            "caption": "突破傳統婚姻、1904 秋瑾留日辦《白話報》革命與唐群英爭平權情境重建",
            "points": [
              {
                "clue": "qj-marriage",
                "label": "突破傳統婚姻",
                "x": 18,
                "y": 42
              },
              {
                "clue": "qj-tokyo",
                "label": "秋瑾留日革命",
                "x": 50,
                "y": 80
              },
              {
                "clue": "qj-suffrage",
                "label": "女留學生平權",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "qj-marriage",
              "title": "左側紅絲婚書與木簪｜批判男尊女卑，反抗「父母之命」的傳統婚姻",
              "excerpt": [
                "zh-Hant",
                "傳統婚姻強調「父母之命、媒妁之言」，婚娶多以傳宗接代為目的，女性失去自主權。西元 1875 年出身官宦之家的**秋瑾**，長大後同樣奉父母之命嫁給富紳之子並育有一對兒女；但接觸到晚清新思潮後，她對傳統婚姻加諸女性的重重束縛深感不滿，決心衝破家庭牢籠。",
                "突破婚姻束縛 · 依課本第 127 頁圖文整理"
              ],
              "note": "隨著女權意識抬頭，知識分子開始批判男尊女卑，主張女性應享有婚姻自主、就業與參政機會，秋瑾正是親身踏出第一步的代表！",
              "sources": [
                "qiujinPortrait"
              ]
            },
            {
              "id": "qj-tokyo",
              "title": "中央《白話報》與留學皮箱｜1904 秋瑾衝破反對留日，辦報倡平權投身革命",
              "excerpt": [
                "zh-Hant",
                "受留日學生介紹日本明治維新開化思想啟發，秋瑾於**西元 1904 年**不顧家庭強烈反對，毅然東渡日本留學。她創辦白話報刊**《白話報》**，大力鼓吹**男女平等、解放纏足、求學自立、反對傳統婚姻束縛**，更痛斥清廷腐敗、親自投入反清革命運動，成為近代中國女性參政與解放的偉大先聲！",
                "秋瑾留日與革命 · 依課本第 127 頁圖 2-6-9 與想一想整理"
              ],
              "note": "點選下方清末女革命家「秋瑾」留日時期手持短刀的經典歷史肖像放大細看：堅定無懼的眼神打破了一切「順從溫婉」的刻板框架，成為新時代女性永恆的象徵！",
              "image": {
                "media": "g8l6Qiujin",
                "alt": "清末革命女俠秋瑾留日時期手持短刀之經典歷史肖像原照。",
                "credit": "清末女革命家秋瑾歷史肖像 · Wikimedia Commons 公有領域",
                "page": "https://commons.wikimedia.org/wiki/File:Qiu_Jin.jpg",
                "zoomLabel": "放大秋瑾留日經典歷史肖像"
              },
              "sources": [
                "qiujinPortrait"
              ]
            },
            {
              "id": "qj-suffrage",
              "title": "右側短刀與平權筆記｜留日女學生與「唐群英」直闖黨大會爭取男女平權",
              "excerpt": [
                "zh-Hant",
                "秋瑾絕非孤身一人——當時與她同在東京留學的中國女學生有數十位，她們積極學習新知並投身革命。其中女革命家**唐群英**在辛亥革命期間極為活躍；1912 年國民黨舉辦成立大會時，黨綱竟刪去男女平權條文，唐群英氣得直接衝上主席臺質問主席宋教仁！她們用行動推動婚姻自主與男女平等，徹底改變了近代中國的性別風氣。",
                "女學生與唐群英 · 依課本第 129 頁課後閱讀整理"
              ],
              "note": "這也正是八年級上學期的壓軸回聲：從商周封建到清末女權覺醒，歷史不只屬於帝王將相，更屬於每一位勇於爭取尊嚴與未來的普通人！",
              "sources": [
                "qiujinPortrait"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "對照課本第 127 頁秋瑾生平，依時間先後排列她蛻變為新時代女性代表的四個階段",
            "options": [
              [
                "japan",
                "1904 年衝破傳統家庭反對，毅然東渡日本留學吸收維新與平權新知"
              ],
              [
                "born",
                "1875 年出身傳統官宦之家，長大後奉父母之命嫁入富紳家並生下兒女"
              ],
              [
                "rev",
                "創辦《白話報》鼓吹男女平等、解纏足自立、反對婚姻束縛並走上反清革命之路"
              ],
              [
                "awake",
                "對傳統婚姻帶來的束縛深感不滿，受留日學生影響嚮往日本明治維新開化思想"
              ]
            ],
            "answer": [
              "born",
              "awake",
              "japan",
              "rev"
            ],
            "hint": "順著人生轉折排開：1875 出身成婚 → 不滿束縛嚮往維新 → 1904 赴日留學 → 辦《白話報》倡平權投身革命。"
          },
          "seal": "恭喜你集齊〈晚清家族與婦女角色的變化〉的三枚時光碎片，也圓滿走完八年級上學期全六課歷史旅程！整理證據提交結論吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站線索寫下結案結論：在西方文化與晚清危機衝擊下，中國婦女的角色如何從傳統「三從四德、纏足」轉向「興女學、婚姻自主與參政革命」？梁啟超與西方傳教士提倡女學的出發點又有何不同？",
        "example": "傳統中國強調男主外女主內、要求婦女守「三從四德」、纏足並服從父母之命婚姻，女性長期附屬於家族。開港通商後，西方傳教士率先創辦女子中小學與女子大學（如福州女校、中西女中、金陵女大），國人也於 1898 年在上海籌辦經正女學；其中美國傳教士林樂知主張興女學是為發揮女子才能、提升男女平等地位，而梁啟超等清末知識分子則從救亡圖存出發，主張解纏足、興女學以達「保國強種、國家富強」。隨女權意識覺醒，女性逐漸走出家庭求學就業，如秋瑾於 1904 年衝破婚姻束縛赴日留學、創辦《白話報》倡男女平等並投身革命，唐群英等女留學生更積極爭取男女平權，開創近代女性自主參政的新頁。",
        "sources": [
          "mctyeireSchool",
          "liangPortrait",
          "qiujinPortrait",
          "shenbao1872"
        ]
      }
    },
    {
      "event": "wuchang",
      "kicker": "八年級下學期・第 1 課｜1-1 中華民國的建立",
      "sourceIntro": "八年級東亞史（八下第 1 課）｜中華民國的建立：甲午戰後救國路線（康梁君主立憲 vs 孫中山興中會／同盟會民主共和）、1911 四川保路運動與 10 月 10 日武昌起事、1912 年 1 月 1 日南京中華民國臨時政府與《中華民國臨時約法》內閣制、南北和議與袁世凱迫清帝溥儀退位。",
      "title": "中華民國的建立",
      "checked": "2026-12-04",
      "poster": [
        "wuchangOpening",
        "wuchangTranscript",
        "1911 年 10 月 10 日深夜武昌雨夜，臂繫白布的湖北新軍衝出磚造兵營大門，火光映照濕滑石板街，35mm 電影實拍情境重建。",
        "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"
      ],
      "subtitle": "武昌一聲槍響，為何能在短短數月內終結中國兩千多年的帝制？",
      "era": "1911–1912 年",
      "scene": "1911–1912 年｜武昌起義暗室・南京臨時政府・北京宮廳",
      "opening": "甲午戰爭後，中國社會開始尋找救國出路：康有為、梁啟超鼓吹君主立憲，孫中山則陸續成立興中會、中國革命同盟會，主張以武力推翻滿清、建立主權在民的民主共和國。1911 年（辛亥年）清廷強行將鐵路收歸國有，四川爆發保路運動，清廷急調湖北新軍入川鎮壓，卻讓武昌防務空虛！10 月 10 日深夜武昌起事爆發，長江以南各省接連宣布獨立。隔年 1 月 1 日，中華民國臨時政府在南京成立，接著又透過南北和議與《中華民國臨時約法》，走過終結兩千年帝制的關鍵轉折。立刻出發查證這三道歷史關卡！",
      "bridge": "緊扣八下第 1 課 1-1「中華民國建立的意義為何？」與 1-2 北京政府成立、課後閱讀〈袁世凱的發跡與掌權〉，親眼檢視湖北軍政府、南京五色旗與清室《退位詔書》原件！",
      "method": "釐清救國路線差異、保路運動到武昌起事的連鎖效應，以及《臨時約法》牽制權力的制度設計",
      "insight": "甲午戰後救國分兩路：康梁倡君主立憲，孫中山立興中會、同盟會倡民主共和。1911 年清廷鐵路國有政策引發四川保路運動，調動湖北新軍鎮壓造成武昌空虛，革命黨遂於 10 月 10 日武昌起事（辛亥革命），長江以南各省相繼獨立。1912 年 1 月 1 日中華民國臨時政府於南京成立，推舉孫中山為臨時大總統，開啟民主共和體制。為促成清帝溥儀退位，臨時政府與手握北洋新軍的袁世凱和議，孫中山卸任前頒布《中華民國臨時約法》將總統制改為內閣制以牽制袁世凱；袁世凱迫使清帝退位結束兩千多年帝制後，卻拒赴南京而在北京就職，政府隨之北遷。",
      "cue": "先潛入 1911 年武昌的秘密聯絡室，從鐵路股票、長江獨立形勢圖與起義星旗找出辛亥革命爆發的連鎖引信。",
      "steps": [
        {
          "id": "wc-uprising",
          "label": "追查保路運動與武昌起事",
          "fragment": "辛亥槍響",
          "year": "西元 1911 年 10 月",
          "place": "四川與湖北武昌",
          "title": "孫中山的共和主張如何落地？為何四川鐵路糾紛會引爆武昌起事？",
          "lead": "油燈照亮武昌城內的秘密會議桌。依序點選左側的同盟會綱領、中央的四川鐵路股票與長江形勢圖，以及右側的湖北新軍與十八星旗，還原辛亥年秋天的連鎖風暴。",
          "investigation": {
            "media": "wuchangUprising",
            "alt": "1911 年武昌暗室油燈下，青年革命黨人與身穿灰呢軍服的新軍軍官圍聚木桌，桌上攤開長江地圖、鐵路股票與紅黑十八星起義旗，35mm 電影實拍情境重建。",
            "caption": "1911 年救國路線、四川保路運動與武昌起事暗室情境重建",
            "points": [
              {
                "clue": "wc-route",
                "label": "立憲與共和",
                "x": 18,
                "y": 42
              },
              {
                "clue": "wc-railway",
                "label": "四川保路潮",
                "x": 50,
                "y": 80
              },
              {
                "clue": "wc-mutiny",
                "label": "武昌新軍起事",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "wc-route",
              "title": "左側革命小冊子｜君主立憲 vs 民主共和，興中會與同盟會",
              "excerpt": [
                "zh-Hant",
                "甲午戰爭後，中國社會積極尋找救國途徑：**康有為、梁啟超**鼓吹保留皇帝但限制王權的**君主立憲**；**孫中山**（名文、號逸仙，旅日化名中山樵）等人則主張推翻滿清，建立**民主共和體制**——強調國家主權屬於人民、國家元首由人民選出而非世襲王位，並陸續成立**興中會**與**中國革命同盟會（簡稱同盟會）**，號召以武力革命！",
                "救國路線分歧 · 依課本第 84 頁與充電站整理"
              ],
              "note": "分清兩個核心政治體制：「君主立憲」仍有世襲君主；「民主共和」則無皇帝，主權在民且元首由選舉產生。",
              "sources": [
                "hubeiMilitaryGov"
              ]
            },
            {
              "id": "wc-railway",
              "title": "中央鐵路股票與長江地圖｜四川保路運動抽空湖北防務",
              "excerpt": [
                "zh-Hant",
                "1911 年（辛亥年），清廷宣布將民間集資修築的鐵路強行收歸國有，卻未給予合理補償，引發各省士紳民眾激烈反對，尤其**四川省爆發大規模保路運動**。清廷情急之下，調動鄰近的**湖北省新軍**西進四川鎮壓，反而讓武昌城內的清軍防務出現巨大空隙！",
                "保路運動引信 · 依課本第 84 頁圖 2-1-2 整理"
              ],
              "note": "歷史上的突發大事件往往需要「結構背景＋直接契機」：清廷抽調湖北新軍入川鎮壓保路運動，成了武昌起事一舉成功的大好機會。",
              "sources": [
                "hubeiMilitaryGov"
              ]
            },
            {
              "id": "wc-mutiny",
              "title": "右側新軍臂章與十八星旗｜10 月 10 日武昌起事，江南各省獨立",
              "excerpt": [
                "zh-Hant",
                "1911 年 **10 月 10 日深夜**，潛伏在湖北新軍內部的革命黨人趁機發動**武昌起事**，迅速占領武昌並成立湖北軍政府，揭開**辛亥革命**的序幕。短短兩個月內，湖南、陝西、江西、山西、雲南、江蘇、浙江、廣東、四川等**長江以南各省相繼宣告獨立**，脫離清朝統治！",
                "武昌起事擴散 · 依課本第 84 頁圖 2-1-2 整理"
              ],
              "note": "點選下方 1911 年武昌「湖北軍政府」真實歷史照片放大觀察：門前高懸象徵十八省起義的鐵血十八星旗，新軍士兵列隊守衛，正式宣告清朝統治土崩瓦解。",
              "image": {
                "media": "g8dl1HubeiGov",
                "alt": "1911 年武昌起事後成立的湖北軍政府大門與高懸兩面鐵血十八星旗、新軍士兵列隊守衛的歷史黑白照片。",
                "caption": "1911 年武昌湖北軍政府與十八星旗歷史照片（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "hubeiMilitaryGov"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "依因果與時間先後，將 1911 年辛亥革命從導火線到全國擴散的四個關鍵步驟排回正確順序",
            "options": [
              [
                "wuchang",
                "10 月 10 日深夜潛伏於湖北新軍的革命黨人發動武昌起事"
              ],
              [
                "provinces",
                "長江以南十餘省在兩個月內陸續宣告獨立，脫離清廷統治"
              ],
              [
                "railway",
                "清廷宣布鐵路收歸國有且未合理補償，引發四川保路運動"
              ],
              [
                "troops",
                "清廷緊急調動鄰近的湖北省新軍前往四川鎮壓，導致武昌防務空虛"
              ]
            ],
            "answer": [
              "railway",
              "troops",
              "wuchang",
              "provinces"
            ],
            "hint": "沿著連鎖效應排：鐵路國有引發四川保路 → 調湖北新軍鎮壓 → 武昌起事 → 長江以南各省獨立。"
          },
          "seal": "第一枚時光碎片「辛亥槍響」入手！快搭上長江輪船前往 1912 年元旦的南京，直擊中華民國臨時政府誕生與《臨時約法》的憲政機關！",
          "nextLabel": "前往 1912 年南京臨時政府大廳"
        },
        {
          "id": "wc-nanjing",
          "label": "查證南京臨時政府與臨時約法",
          "fragment": "共和肇建",
          "year": "西元 1912 年 1–3 月",
          "place": "江蘇南京",
          "title": "中華民國成立象徵什麼突破？孫中山為何卸任前要把總統制改為內閣制？",
          "lead": "冬日陽光斜照進南京紅磚議事廳，五色旗正高掛廳堂。依序檢查中央五色旗與就職宣誓、左側《中華民國臨時約法》條文，以及右側的北洋軍電報，看清體制誕生與權力博弈。",
          "investigation": {
            "media": "wuchangNanjing",
            "alt": "1912 年南京臨時政府紅磚拱窗大廳，牆上高掛紅黃藍白黑五色旗，穿西裝與長衫的各省代表圍桌簽署《中華民國臨時約法》，35mm 電影實拍情境重建。",
            "caption": "1912 年南京中華民國臨時政府、五色旗與《臨時約法》情境重建",
            "points": [
              {
                "clue": "nj-republic",
                "label": "南京臨時政府",
                "x": 18,
                "y": 80
              },
              {
                "clue": "nj-flag",
                "label": "五色旗與共和",
                "x": 50,
                "y": 42
              },
              {
                "clue": "nj-law",
                "label": "臨時約法內閣制",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "nj-republic",
              "title": "左側就職典禮卷宗｜1912 年 1 月 1 日，中華民國臨時政府在南京成立",
              "excerpt": [
                "zh-Hant",
                "西元 **1912 年 1 月 1 日（民國元年）**，**中華民國臨時政府**在**南京**正式成立，各省代表推舉**孫中山**為臨時大總統。這是中國歷史上首度建立**民主共和體制**，告別君主世襲，正式展開對民主、自由與憲政理念的實踐與追求。",
                "民國誕生 · 依課本第 84 頁整理"
              ],
              "note": "記準關鍵時間地點：1912 年（民國元年）1 月 1 日、南京、臨時大總統孫中山。",
              "sources": [
                "sunNanjing1912"
              ]
            },
            {
              "id": "nj-flag",
              "title": "中央紅黃藍白黑旗幟｜民國元年至 17 年的國旗「五色旗」",
              "excerpt": [
                "zh-Hant",
                "中華民國建立後至民國 17 年（1928 年）北伐統一前，使用紅、黃、藍、白、黑橫條組成的**「五色旗」**為國旗，象徵漢、滿、蒙、回、藏「五族共和」，期望在推翻滿清帝制後，將原本多民族的清帝國轉化為團結平等的現代共和國。",
                "五色旗與五族共和 · 依課本第 82–83 頁圖說整理"
              ],
              "note": "點選下方 1912 年南京真實歷史照片放大觀察：孫中山立於中央，身後交叉懸掛著十八星旗與五色旗，見證革命走向建國的歷史瞬間。",
              "image": {
                "media": "g8dl1SunNanjing",
                "alt": "1912 年孫中山在南京與各省軍政代表合影，身後懸掛十八星旗與中華民國五色旗的歷史照片。",
                "caption": "1912 年南京孫中山與五色旗歷史照片（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "sunNanjing1912"
              ]
            },
            {
              "id": "nj-law",
              "title": "右側約法草案｜頒布《中華民國臨時約法》，改總統制為內閣制",
              "excerpt": [
                "zh-Hant",
                "南京臨時政府雖已成立，卻缺乏足以單獨擊敗北洋軍的軍事與財政實力。當臨時政府同意在清帝退位後讓袁世凱接任臨時大總統時，孫中山在卸任前特別頒布**《中華民國臨時約法》**，將原本的**總統制改為內閣制**，由國會產生的內閣掌握實際政治權力，藉此防範並牽制握有重兵的**袁世凱**獨裁！",
                "制度牽制設計 · 依課本第 85 頁整理"
              ],
              "note": "這是八下會考超高頻考點：《臨時約法》改總統制為「內閣制」的核心目的，就是為了「牽制袁世凱」的總統權力！",
              "sources": [
                "sunNanjing1912"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "民國元年孫中山在卸任臨時大總統前，臨時政府緊急頒布《中華民國臨時約法》並將總統制改為內閣制。這項制度設計最主要的目的為何？",
            "options": [
              [
                "yuan",
                "讓由國會組成的內閣掌握實際政治權力，藉此牽制即將接任臨時大總統、握有北洋重兵的袁世凱"
              ],
              [
                "emperor",
                "為了恢復清朝皇帝的世襲實權，讓宣統帝繼續擔任名義上的國家元首"
              ],
              [
                "move",
                "為了立刻將首都遷往北京，把全國軍權與財權全部集中到總統一人手中"
              ]
            ],
            "answer": [
              "yuan"
            ],
            "hint": "課本第 85 頁明確指出：《臨時約法》將總統制改為內閣制，讓內閣掌握實權，目的是為了「牽制袁世凱」。"
          },
          "seal": "第二枚時光碎片「共和肇建」到手！最後一站北上 1912 年雪中的北京宮廳，直擊手握北洋新軍的袁世凱如何逼清帝退位並讓政府北遷！",
          "nextLabel": "前往 1912 年北京宮廳查證清帝退位"
        },
        {
          "id": "wc-abdication",
          "label": "解密南北和議與清帝退位",
          "fragment": "帝制終結",
          "year": "西元 1912 年 2–3 月",
          "place": "北京",
          "title": "袁世凱如何從小站練兵崛起、迫使清帝退位並把臨時政府遷往北京？",
          "lead": "雪後的北京議事廳氣氛緊繃。依序點選左側的北洋新軍兵籍冊、中央的宣統《退位詔書》，以及右側的北京就職電報，看懂兩千年帝制落幕與民初權力轉移的真相。",
          "investigation": {
            "media": "wuchangAbdication",
            "alt": "1912 年初北京雪景紅柱宮廳內，穿深色大衣的北洋將領與清朝官員隔木桌而坐，桌上攤開黃綾退位詔書與電報，35mm 電影實拍情境重建。",
            "caption": "1912 年南北和議、北洋新軍施壓與清帝退位詔書情境重建",
            "points": [
              {
                "clue": "ab-beiyang",
                "label": "小站北洋新軍",
                "x": 18,
                "y": 42
              },
              {
                "clue": "ab-edict",
                "label": "清帝退位詔書",
                "x": 50,
                "y": 80
              },
              {
                "clue": "ab-beijing",
                "label": "拒南下遷北京",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "ab-beiyang",
              "title": "左側北洋軍官名冊｜甲午戰後小站練兵，坐擁近代最強實力派武力",
              "excerpt": [
                "zh-Hant",
                "甲午戰敗後，清廷採用西式武器與訓練改組軍隊（稱為**新軍**）。其中**袁世凱**於 1895 年起在**天津小站**督練新建陸軍，聘外國教官、軍紀嚴明且深得士兵擁戴，後來擴編為最具戰鬥力的**「北洋新軍」**。1908 年宣統帝即位後袁雖被攝政王載灃罷免，但 1911 年武昌起事爆發，清廷無奈再度起用他為內閣總理大臣，讓他握住左右南北局勢的籌碼！",
                "北洋新軍崛起 · 依課本第 84 頁充電站與第 89 頁課後閱讀整理"
              ],
              "note": "想想課本第 89 頁延伸思考：袁世凱被免職後為何能重新獲重用？因為清廷面對革命急需他親手練成、唯他馬首是瞻的北洋新軍。",
              "sources": [
                "qingAbdicationEdict"
              ]
            },
            {
              "id": "ab-edict",
              "title": "中央黃綾詔書｜1912 年 2 月 12 日清帝溥儀退位，兩千年帝制落幕",
              "excerpt": [
                "zh-Hant",
                "袁世凱並無意替清廷拼死效忠，而是率軍攻下數城卻未攻武昌，轉而與南京臨時政府展開**南北和議**。臨時政府承諾：只要袁世凱能說服清帝**溥儀**退位，便推舉他擔任臨時大總統。雙方達成共識後，袁世凱鼓動北洋將領聯名致電清廷「贊成共和」；隆裕太后四面楚歌下，於 1912 年 2 月 12 日以宣統皇帝名義頒布**《退位詔書》**，正式結束中國自秦始皇以來**兩千多年的帝制**！",
                "清帝退位 · 依課本第 85、89 頁整理"
              ],
              "note": "點選下方 1912 年清宣統三年十二月二十五日《退位詔書》真跡放大細看：詔書明寫「特率皇帝將統治權公諸全國，定為共和立憲國體」，左下角第一位署名正是「內閣總理大臣臣袁世凱」！",
              "image": {
                "media": "g8dl1AbdicationEdict",
                "alt": "1912 年清宣統帝《退位詔書》原件照片，毛筆楷書直排寫明將統治權公諸全國、定為共和立憲國體，左下有內閣總理大臣袁世凱等人署名與印信。",
                "caption": "1912 年清室《退位詔書》原件（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "qingAbdicationEdict"
              ]
            },
            {
              "id": "ab-beijing",
              "title": "右側電報紙｜袁世凱不願南下，北京政府正式登場",
              "excerpt": [
                "zh-Hant",
                "依照原先約定，袁世凱應南下至革命派重鎮**南京**宣誓就職，並受南京參議院與《臨時約法》內閣制監督。然而袁世凱的軍政根基全在北方，他不願離開北洋勢力圈，藉故堅持在**北京**就任臨時大總統，臨時政府因此被迫遷往北京，開啟了風雲詭譎的**「北京政府」**時期！",
                "政府北遷 · 依課本第 85 頁整理"
              ],
              "note": "記住這個轉折：南京代表革命派與約法理想，北京代表北洋實力派的地盤。政府北遷，已為下一關的憲政危機埋下伏筆！",
              "sources": [
                "qingAbdicationEdict"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "把民國建立前後的三股關鍵力量與其在 1911–1912 年間的歷史作為正確配對",
            "rows": [
              [
                "sun",
                "孫中山與南京臨時政府"
              ],
              [
                "yuan",
                "袁世凱與北洋新軍"
              ],
              [
                "qing",
                "隆裕太后與宣統帝溥儀"
              ]
            ],
            "options": [
              [
                "opt_qing",
                "面對各省獨立與北洋將領聯名致電贊成共和，頒布《退位詔書》結束中國兩千多年帝制。"
              ],
              [
                "opt_sun",
                "1912 年元旦成立民主共和政體，為促成全國統一同意和議，卸任前頒《臨時約法》改內閣制牽制。"
              ],
              [
                "opt_yuan",
                "手握清末最強新軍，與臨時政府達成協議迫使清帝退位，但不願南下而改在北京就任臨時大總統。"
              ]
            ],
            "answer": [
              "opt_sun",
              "opt_yuan",
              "opt_qing"
            ],
            "hint": "孫中山＝建民國、頒臨時約法改內閣制；袁世凱＝握北洋軍逼退位、北京就職；清廷＝頒退位詔書結束帝制。"
          },
          "seal": "恭喜集齊〈中華民國的建立〉三枚時光碎片！整理三站證據提交結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：1911 年武昌起事為何能迅速推翻清朝、建立中華民國？這場政體更替有何歷史意義，而《臨時約法》與政府北遷又預告了哪些隱憂？",
        "example": "甲午戰後孫中山成立興中會、同盟會倡議民主共和。1911 年清廷將鐵路收歸國有引發四川保路運動，調動湖北新軍鎮壓造成武昌防務空虛，革命黨遂於 10 月 10 日武昌起事（辛亥革命），長江以南各省相繼宣告獨立。1912 年 1 月 1 日中華民國臨時政府於南京成立，推舉孫中山為臨時大總統，並透過南北和議由袁世凱迫使清帝溥儀退位，正式結束中國兩千多年帝制、建立主權在民的民主共和體制。然而為防範握有北洋新軍的袁世凱獨裁，臨時政府雖頒布《中華民國臨時約法》改為內閣制牽制，袁世凱仍拒赴南京而在北京就職使政府北遷，讓年輕共和國立刻面臨武人干政的挑戰。",
        "sources": [
          "hubeiMilitaryGov",
          "sunNanjing1912",
          "qingAbdicationEdict"
        ]
      }
    },
    {
      "event": "beiyang-warlords",
      "kicker": "八年級下學期・第 1 課｜1-2 北京政府的政局發展",
      "sourceIntro": "八年級東亞史（八下第 1 課）｜北京政府的政局發展：1912 國民黨成立、1913 宋教仁遇刺與二次革命、解散國會廢臨時約法、1914 一戰日本占山東、1915 日本「二十一條」五九國恥、1916 袁世凱洪憲帝制失敗病逝、軍閥割據（1916–1928）與 1917 段祺瑞拒恢復臨時約法／對德宣戰、孫中山廣州護法運動南北分裂。",
      "title": "北京政府與軍閥割據",
      "checked": "2026-12-04",
      "poster": [
        "beiyangOpening",
        "beiyangTranscript",
        "1916 年陰天北京紅磚國會外，五色旗飄揚，北洋軍官走過貼滿號外的磚牆，憂心市民聚集閱讀，35mm 電影實拍情境重建。",
        "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"
      ],
      "subtitle": "推翻皇帝後，為何不到四年又出現「洪憲帝制」與長達十餘年的軍閥混戰？",
      "era": "1913–1917 年",
      "scene": "1913–1918 年｜上海車站與國會・北京談判廳・華北軍閥鐵道",
      "opening": "1912 年中華民國雖然推翻了滿清帝制，但憲政之路才剛起步就狂風驟雨！國民黨贏得國會大選後，主導黨務的宋教仁卻在上海火車站遇刺身亡，引發討袁「二次革命」卻慘遭鎮壓；隨後袁世凱解散國會、廢除《臨時約法》，還在第一次世界大戰日本提出「二十一條」的外患壓力下，野心勃勃宣布改國號為「中華帝國」稱帝！當洪憲帝制在眾叛親離下破滅、袁世凱病逝後，中國卻陷入各省將領擁兵自重的「軍閥割據」與南北分裂。走進三個現場，查清民初共和如何一步步跌入危機！",
      "bridge": "緊扣八下第 1 課 1-2 提問「民初北京政府的政局如何發展？」與課本第 88 頁學習會考〈二十世紀前期的中國政局〉，把袁世凱仕途四階段、五九國恥與南北護法分裂一次打通！",
      "method": "運用時序軸與史料歸因，分辨民初憲政崩解、列強外患與軍閥割據三者間的因果關聯",
      "insight": "1912 年以同盟會為基礎改組的國民黨成立，1913 年贏得國會選舉，但主導黨務的宋教仁遇刺（輿論指向袁世凱），國民黨發動「二次革命」討袁失敗。袁世凱趁機脅迫國會改選其為正式大總統，接著解散國會、廢除《臨時約法》獨攬大權。1914 年一戰爆發日本趁機占領德國在山東的勢力範圍，1915 年更提出「二十一條」要求，袁世凱於 5 月 9 日被迫接受大部分條文（五九國恥），隨後著手稱帝，改 1916 年為洪憲元年，卻遭部屬與列強反對，僅 83 天即撤銷帝制並病逝。袁死後地方將領私募軍隊、掌控財政，1916–1928 年陷入「軍閥割據」；1917 年段祺瑞掌北京政權拒恢復《臨時約法》並對德宣戰參加一戰，孫中山遂號召議員南下廣州發動「護法運動」，形成南北分裂。",
      "cue": "先來到 1913 年霧色籠罩的上海火車站與國會書桌，從選票名冊、宋教仁遇刺號外與約法廢止令追查憲政如何被武力擊碎。",
      "steps": [
        {
          "id": "by-constitution",
          "label": "追查宋教仁案與二次革命",
          "fragment": "憲政受挫",
          "year": "西元 1912–1913 年",
          "place": "上海與北京",
          "title": "國民黨贏得國會選舉後，為何卻爆發「二次革命」並導致約法被廢？",
          "lead": "1913 年的夜霧籠罩站台與議場。依序點選左側的國會選票名冊、中央的宋教仁遇刺號外，以及右側的解散國會令，看袁世凱如何一步步拆解內閣制約束。",
          "investigation": {
            "media": "beiyangConstitution",
            "alt": "1913 年上海車站霧夜月台與議桌前，穿西裝的國會議員緊握選票與號外報紙神情凝重，背景有警戒巡捕，35mm 電影實拍情境重建。",
            "caption": "1913 年國會選舉、宋教仁遇刺與二次革命情境重建",
            "points": [
              {
                "clue": "by-song",
                "label": "宋教仁與政黨",
                "x": 18,
                "y": 42
              },
              {
                "clue": "by-second",
                "label": "二次革命失敗",
                "x": 50,
                "y": 80
              },
              {
                "clue": "by-abolish",
                "label": "廢約法擴總統權",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "by-song",
              "title": "左側選票名冊｜1912 年國民黨成立，宋教仁倡議政黨政治卻遭暗殺",
              "excerpt": [
                "zh-Hant",
                "民國元年（1912 年），以同盟會成員為基礎改組的**國民黨**成立，由**宋教仁**實際主導黨務。宋教仁主張依《臨時約法》建立真正的**政黨政治與責任內閣**，以國會多數黨組閣來約束總統權限。民國 2 年（1913 年）國民黨果然贏得國會選舉，不料宋教仁卻在上海火車站準備北上組閣時**遭人暗殺**，全國輿論多指向袁世凱為主謀！",
                "宋教仁遇刺 · 依課本第 85 頁圖 2-1-3 整理"
              ],
              "note": "宋教仁案是民初憲政從「和平議會競爭」轉向「武力內戰」的重大轉折點。",
              "sources": [
                "yuanShikaiPortrait"
              ]
            },
            {
              "id": "by-second",
              "title": "中央討袁號外｜國民黨發動「二次革命」討袁，卻因軍力懸殊失敗",
              "excerpt": [
                "zh-Hant",
                "宋教仁遇刺且袁世凱陸續免除國民黨籍地方都督職務後，國民黨忍無可忍，於民國 2 年（1913 年）發動**「二次革命」**號召武力討袁。然而討伐各省未能齊心合力，加上兵力與財源遠不如裝備精良的北洋軍，討袁行動迅速失敗，革命黨人再度流亡海外。",
                "二次革命失敗 · 依課本第 85、88 頁整理"
              ],
              "note": "點選下方袁世凱歷史肖像放大觀察：鎮壓二次革命後，這位手握北洋新軍的強人徹底失去了南方武力制衡，開始加速集權。",
              "image": {
                "media": "g8dl1YuanPortrait",
                "alt": "袁世凱歷史黑白肖像照。",
                "caption": "袁世凱歷史肖像（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "yuanShikaiPortrait"
              ]
            },
            {
              "id": "by-abolish",
              "title": "右側解散命令｜逼選正式大總統、解散國會、廢除《臨時約法》",
              "excerpt": [
                "zh-Hant",
                "二次革命失敗後，袁世凱先是派軍警包圍議場，**脅迫國會改選他為正式大總統**（1913 年 10 月）；隨後更進一步下令**解散國會**、**廢除《中華民國臨時約法》**，大幅擴大總統職權，使民初共和名存實亡，開始公然醞釀恢復帝制！",
                "獨裁與醞釀帝制 · 依課本第 85 頁「袁世凱的仕途發展」整理"
              ],
              "note": "記熟課本第 85 頁的仕途階梯：內閣總理大臣 → 逼溥儀退位當臨時大總統 → 二次革命後逼選正式大總統 → 解散國會廢臨時約法 → 洪憲帝制！",
              "sources": [
                "yuanShikaiPortrait"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "對照課本第 85 頁「袁世凱的仕途發展」，依時間先後排列袁世凱一步步走向獨裁與帝制的四個關鍵階段",
            "options": [
              [
                "formal",
                "鎮壓二次革命後，脅迫國會改選自己為正式大總統"
              ],
              [
                "emperor",
                "解散國會、廢除《臨時約法》並偽造勸進民意，宣布洪憲帝制"
              ],
              [
                "premier",
                "辛亥革命爆發後獲清廷起用為內閣總理大臣，掌握北洋軍政大權"
              ],
              [
                "provisional",
                "與南京臨時政府達成和議，迫使清帝溥儀退位後就任臨時大總統"
              ]
            ],
            "answer": [
              "premier",
              "provisional",
              "formal",
              "emperor"
            ],
            "hint": "順著課本圖表排：內閣總理大臣 → 逼退位任臨時大總統 → 二次革命後逼選正式大總統 → 廢約法推洪憲帝制。"
          },
          "seal": "第一枚時光碎片「憲政受挫」入手！下一站走進 1915 年陰霾密布的北京外交談判廳，查證日本「二十一條」如何成為「五九國恥」並與洪憲帝制交錯！",
          "nextLabel": "前往 1915 年北京外交談判廳"
        },
        {
          "id": "by-demands",
          "label": "解密二十一條與洪憲帝制",
          "fragment": "五九洪憲",
          "year": "西元 1914–1916 年",
          "place": "山東與北京",
          "title": "第一次世界大戰為何讓日本染指山東？袁世凱的洪憲帝制又為何迅速破產？",
          "lead": "北京外交長桌上攤開著膠州灣地圖與雙語條約草案。依序點選左側的山東膠州灣地圖、中央的「二十一條」條約文本，以及右側的洪憲勸進表，揭開內憂外患交織的 1915–1916 年。",
          "investigation": {
            "media": "beiyangDemands",
            "alt": "1915 年北京外交長廳中，中外交涉代表圍坐攤開山東海岸地圖與條約草案的長桌嚴肅對峙，窗外灰濛北京屋簷，35mm 電影實拍情境重建。",
            "caption": "1914–1916 年一戰山東問題、二十一條談判與洪憲帝制情境重建",
            "points": [
              {
                "clue": "dm-shandong",
                "label": "一戰日占山東",
                "x": 18,
                "y": 80
              },
              {
                "clue": "dm-21",
                "label": "二十一條五九國恥",
                "x": 50,
                "y": 42
              },
              {
                "clue": "dm-hongxian",
                "label": "洪憲帝制失敗",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "dm-shandong",
              "title": "左側山東膠州灣地圖｜一戰爆發，日本藉對德宣戰攻占山東",
              "excerpt": [
                "zh-Hant",
                "甲午戰爭後列強在中國劃分勢力範圍，當時**德國**租借膠州灣、取得山東地區特權。民國 3 年（**1914 年**），**第一次世界大戰**在歐洲爆發，歐洲列強無暇東顧，**日本**遂藉口向德國宣戰，派兵登陸並強占德國在**山東**的勢力範圍，這也埋下日後**「山東問題」與五四運動**的導火線！",
                "山東問題起源 · 依課本第 86 頁與充電站整理"
              ],
              "note": "把世界史和東亞史連起來：1914 年歐洲一戰一開打，日本就趁西方列強自顧不暇，立刻在東亞擴張勢力！",
              "sources": [
                "twentyOneDemands1915"
              ]
            },
            {
              "id": "dm-21",
              "title": "中央條約草案｜1915 年日本提出「二十一條」，5 月 9 日「五九國恥」",
              "excerpt": [
                "zh-Hant",
                "民國 4 年（**1915 年**），日本進一步向北京政府提出極為苛刻的**「二十一條」**要求，意圖全面擴張在**東北與山東**的利益，內容包括日本繼承德國在山東權益，甚至企圖要求中國聘請日人擔任政府顧問。袁世凱雖多次周旋談判，但在日本最後通牒威脅下，於 **5 月 9 日**被迫接受大部分條文，國人痛稱為**「五九國恥」**！",
                "五九國恥 · 依課本第 86 頁整理"
              ],
              "note": "點選下方 1915 年中日代表簽署「二十一條」談判桌歷史照片放大觀察：下方毛筆還寫著中國外交總長陸徵祥與次長曹汝霖的名字——四年後的五四運動，民眾憤怒矛頭正指向曹汝霖！",
              "image": {
                "media": "g8dl1TwentyOneDemands",
                "alt": "1915 年中日談判代表在北京外交會議桌簽署二十一條後的歷史合影，照片下方註有陸徵祥、曹汝霖等代表姓名。",
                "caption": "1915 年中日代表簽署「二十一條」歷史照片（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "twentyOneDemands1915"
              ]
            },
            {
              "id": "dm-hongxian",
              "title": "右側勸進表與登基詔書｜1916 年「中華帝國」洪憲帝制僅 83 天即瓦解",
              "excerpt": [
                "zh-Hant",
                "儘管國難當頭，袁世凱對總統之位仍不滿足，命人宣傳共和不適合中國並偽造「勸進」民意，宣布將國號改為**「中華帝國」**，以民國 5 年（**1916 年**）為**「洪憲元年」**準備登基稱帝。此舉激起全國反對（護國軍起義），連他原本的北洋部屬與外國列強都不支持，袁世凱被迫於同年 3 月撤銷帝制，不久便憂憤病逝。",
                "洪憲帝制失敗 · 依課本第 86、88 頁整理"
              ],
              "note": "袁世凱稱帝慘敗證明了一件大事：辛亥革命後，「民主共和」已成為不可逆的時代潮流，任何想開倒車當皇帝的人都會眾叛親離！",
              "sources": [
                "twentyOneDemands1915"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "1915 年日本趁歐洲列強深陷第一次世界大戰，向北京政府提出「二十一條」要求，最終迫使北京政府在 5 月 9 日接受大部分條文。下列關於「二十一條」與同時期政局的敘述，何者正確？",
            "options": [
              [
                "true",
                "「二十一條」意圖擴張日本在東北與山東的利益，成為五九國恥與日後五四運動的重要背景；袁世凱隨後強推洪憲帝制，遭部屬與列強反對而失敗"
              ],
              [
                "false1",
                "袁世凱因拒絕所有條文、擊敗日本軍隊收復山東，因此全國一致擁戴他建立中華帝國並順利統治十餘年"
              ],
              [
                "false2",
                "「二十一條」是德國在戰勝日本後向南京臨時政府提出，要求將香港與澳門割讓給德國"
              ]
            ],
            "answer": [
              "true"
            ],
            "hint": "抓住三個史實：日本趁一戰占德國山東勢力範圍並提二十一條（五九國恥）→ 袁世凱推洪憲帝制 → 遭部屬及列強反對、同年 3 月撤銷並病逝。"
          },
          "seal": "第二枚時光碎片「五九洪憲」到手！最後一站踏上 1917–1918 年塵土飛揚的華北軍閥鐵道，查證袁世凱死後為何陷入軍閥混戰與南北分裂！",
          "nextLabel": "前往華北鐵道查證軍閥割據與護法運動"
        },
        {
          "id": "by-warlords",
          "label": "追查軍閥割據與南北護法分裂",
          "fragment": "軍閥亂象",
          "year": "西元 1916–1928 年",
          "place": "北京、華北與廣州",
          "title": "袁世凱死後為何出現「軍閥割據」？段祺瑞與孫中山又為何造成南北分裂？",
          "lead": "灰暗的華北鐵道旁，裝甲列車正載滿軍火與重稅箱。依序點選左側的農村流民與募兵告示、中央的北洋軍閥鐵甲車，以及右側的段祺瑞對德宣戰與廣州護法宣言，看清動盪根源。",
          "investigation": {
            "media": "beiyangWarlords",
            "alt": "1918 年華北灰暗鐵道旁，不同派系軍閥士兵正往鐵甲列車搬運軍火箱，一旁背負包袱的失地農民焦慮望向鐵軌，35mm 電影實拍情境重建。",
            "caption": "1916–1928 年軍閥割據、段祺瑞掌權與南北分裂情境重建",
            "points": [
              {
                "clue": "wl-bg",
                "label": "軍閥形成背景",
                "x": 18,
                "y": 42
              },
              {
                "clue": "wl-duan",
                "label": "段祺瑞與一戰",
                "x": 50,
                "y": 80
              },
              {
                "clue": "wl-south",
                "label": "廣州護法分裂",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "wl-bg",
              "title": "左側失地農民與軍費箱｜私募軍隊、掌控財政與列強扶植，演變為軍閥割據",
              "excerpt": [
                "zh-Hant",
                "晚清以來戰亂連年、農村生活困苦，大量無以為生的人民被迫從軍。辛亥革命後，各地軍事將領趁機**私募私人軍隊、掌控地方財政**，並往往獲得不同外國列強的軍火與借款支持。1916 年能鎮住北洋各派的袁世凱病逝後，民國 5 至 17 年（1916–1928 年）遂演變成以武力爭奪中央或地盤的**「軍閥割據」**混戰局面！",
                "軍閥形成背景 · 依課本第 87–88 頁整理"
              ],
              "note": "看懂軍閥的三大特徵：私人軍隊、控制地方稅收財政、用武力而非選票解決政治紛爭，背後常有列強角力。",
              "sources": [
                "beiyangArmyPhoto"
              ]
            },
            {
              "id": "wl-duan",
              "title": "中央北洋操練旗幟｜1917 年段祺瑞掌北京政權，拒恢復《臨時約法》並對德宣戰",
              "excerpt": [
                "zh-Hant",
                "民國 6 年（**1917 年**），北洋軍事將領**段祺瑞**掌握北京政權後，**拒絕恢復《中華民國臨時約法》**與原本的國會；隨後更代表北京政府**對德國宣戰，參加第一次世界大戰**（協約國陣營），希望能藉此成為戰勝國、在戰後和會收回德國在山東的權益。",
                "段祺瑞與參加一戰 · 依課本第 87 頁整理"
              ],
              "note": "點選下方北洋軍操練與五色旗歷史照片放大觀察：當軍力取代法治成為統治基礎，誰握有最多師旅，誰就能左右北京中央政府。",
              "image": {
                "media": "g8dl1BeiyangArmy",
                "alt": "民國初年北洋軍在軍營廣場整齊操練、後方懸掛五色旗的歷史黑白照片。",
                "caption": "民國初年北洋軍操練與五色旗歷史照片（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "beiyangArmyPhoto"
              ]
            },
            {
              "id": "wl-south",
              "title": "右側護法通電｜孫中山號召議員南下廣州「護法」，形成南北分裂",
              "excerpt": [
                "zh-Hant",
                "不滿段祺瑞毀棄《臨時約法》，**孫中山**於 1917 年號召原國會議員南下**廣州**，發起**「護法運動」**並另立軍政府，誓言維護約法與共和制度。自此北京政府與廣州政府長期對峙，形成**南北分裂**的局勢，各方大小軍閥混戰日益激烈，人民苦不堪言！",
                "護法運動與南北分裂 · 依課本第 87 頁圖 2-1-5 整理"
              ],
              "note": "區分清楚：北方的北京政府由段祺瑞等北洋軍閥主導；南方的廣州政府由孫中山號召「護法」另立，國家陷入長達十餘年的分裂。",
              "sources": [
                "beiyangArmyPhoto"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將民國 5–6 年（1916–1917 年）民初政局的三組關鍵角色與事件正確配對",
            "rows": [
              [
                "duan",
                "北方北京政權的軍事將領段祺瑞"
              ],
              [
                "sun",
                "南下廣州號召國會議員的孫中山"
              ],
              [
                "warlords",
                "袁世凱死後各省私募軍隊的軍事將領"
              ]
            ],
            "options": [
              [
                "opt_warlords",
                "掌控地方財政、以私人武力彼此混戰並受列強影響，造成民國 5–17 年軍閥割據動盪。"
              ],
              [
                "opt_duan",
                "掌握北京政權卻拒絕恢復《臨時約法》，其後並宣布對德宣戰參加第一次世界大戰。"
              ],
              [
                "opt_sun",
                "高舉維護約法旗幟發起「護法運動」另立政府，與北京政府形成南北分裂局面。"
              ]
            ],
            "answer": [
              "opt_duan",
              "opt_sun",
              "opt_warlords"
            ],
            "hint": "段祺瑞＝北京拒恢復約法＋對德宣戰；孫中山＝廣州護法另立政府；各地將領＝私募軍隊控財政成軍閥割據。"
          },
          "seal": "恭喜集齊〈北京政府與軍閥割據〉三枚時光碎片！也完成了八下第 1 課全課任務！整理證據提交結論吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站線索寫下結案結論：民國初年（1912–1917 年）為什麼在推翻帝制後，反而接連爆發二次革命、五九國恥、洪憲帝制與軍閥割據的南北分裂？",
        "example": "民國成立後雖有《中華民國臨時約法》，卻缺乏制衡北洋武力的力量。1913 年國民黨贏得國會大選，主導黨務的宋教仁卻遇刺，引發討袁「二次革命」失敗；袁世凱趁機逼選正式大總統、解散國會並廢除《臨時約法》。1914 年一戰爆發日本攻占德國在山東權益，1915 年再提「二十一條」造成「五九國恥」，袁世凱更逆勢宣布 1916 年為洪憲元年稱帝，終遭部屬與列強反對而撤銷並病逝。袁死後無人能約束各省擁兵控財的將領，演變成 1916–1928 年軍閥割據；1917 年段祺瑞掌北京政權拒恢復《臨時約法》並對德宣戰，孫中山遂南下廣州發起護法運動另立政府，使中國陷入南北分裂與連年混戰。",
        "sources": [
          "yuanShikaiPortrait",
          "twentyOneDemands1915",
          "beiyangArmyPhoto"
        ]
      }
    },
    {
      "event": "new-culture",
      "kicker": "八年級下學期・第 2 課｜2-1 新文化運動＆2-3 對傳統社會的衝擊",
      "sourceIntro": "八年級東亞史（八下第 2 課）｜新文化運動與傳統社會衝擊：科舉廢除後新知識分子轉向思想文化變革、1915 陳獨秀創《青年雜誌／新青年》、蔡元培北大「思想自由，兼容並包」、德先生（民主）賽先生（科學）與共產主義、打倒孔家店、胡適《文學改良芻議》與魯迅《狂人日記》白話文及新標點、新女性自立思辨（胡適演講 vs《玲瓏》雜誌）與現代兒童教育。",
      "title": "新文化運動與社會思潮",
      "checked": "2026-12-04",
      "poster": [
        "newcultureOpening",
        "newcultureTranscript",
        "1917 年秋日金黃銀杏下的北京大學紅樓庭院，穿長衫與西裝的教授和學生抱著剛印好的雜誌熱烈交談，35mm 電影實拍情境重建。",
        "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"
      ],
      "subtitle": "從《新青年》、北大紅樓到白話文與新女性，思想革命如何撼動千年傳統？",
      "era": "1915–1920 年代",
      "scene": "1915–1920 年代｜北大紅樓書房・民初大學課堂・上海書局與學堂",
      "opening": "清朝已經推翻、共和國也成立了，為什麼國家依然深陷稱帝鬧劇與軍閥混戰？一群受過新式教育的知識分子深刻反思：光學西方的船堅砲利（器物）與議會憲法（制度）還不夠，中國必須展開一場徹底的**思想與文化變革**！1915 年陳獨秀創辦《青年雜誌》（後改名《新青年》），蔡元培接掌北京大學力行「思想自由，兼容並包」，把「德先生（民主）」、「賽先生（科學）」與白話文帶進校園與報刊，更強烈衝擊了傳統婦女觀、校園風氣與兒童教育。啟動三個座標，直擊這場改寫現代中國靈魂的文化風暴！",
      "bridge": "緊扣八下第 2 課 2-1「知識分子為何推動新文化運動？」、2-3「對傳統社會的衝擊」、課後閱讀〈蔡元培與北京大學〉與探究活動〈誰才是新文化運動的「新女性」？〉！",
      "method": "比較器物、制度到思想三層次變革，並運用史料辨讀區分「外表摩登」與「思想自立」的差異",
      "insight": "清末科舉廢除後，新知識分子反思器物與制度改革不足以救國，必須推動思想文化變革，並藉報刊媒體加速傳播。1915 年陳獨秀創《青年雜誌》（後改名《新青年》），蔡元培出任北京大學校長秉持「思想自由，兼容並包」，延攬胡適、陳獨秀與保守派辜鴻銘等學者，使北大成為新文化運動重鎮。新文化運動包含三大主軸：引進「德先生（民主）」、「賽先生（科學）」及共產主義等新思潮；批判傳統儒家禮教提出「打倒孔家店」；胡適發表《文學改良芻議》、魯迅以白話文與新式標點撰寫《狂人日記》掀起白話文運動。受此衝擊，社會出現追求戀愛婚姻自主與「自立精神」（胡適演講）的新女性思辨（相較 1930 年代《玲瓏》雜誌仍強調服侍丈夫的侷限），學生運動興盛，且更重視符合兒童心智年齡與圖文並茂的兒童教育與讀物。",
      "cue": "先推開 1916 年北京大學紅樓書房的木門，檢查《新青年》校樣、蔡元培的聘書與批判傳統的手稿。",
      "steps": [
        {
          "id": "nc-magazine",
          "label": "追查《新青年》與北大紅樓",
          "fragment": "德賽思潮",
          "year": "西元 1915–1917 年",
          "place": "上海與北京大學紅樓",
          "title": "知識分子為何推動新文化運動？北大紅樓為何能成為思想重鎮？",
          "lead": "陽光灑落在北京大學紅樓編輯室的木桌上。依序點選左側的《新青年》創刊號、中央的北大校長聘書與紅樓照，以及右側寫著德先生與賽先生的手稿，看懂新思潮的起點。",
          "investigation": {
            "media": "newcultureMagazine",
            "alt": "1916 年北京大學書房木桌前，四位學者正檢視鉛印中文雜誌校樣與筆記，暖陽光線穿過格子窗，35mm 電影實拍情境重建。",
            "caption": "1915–1917 年《新青年》、蔡元培北大改革與德賽二先生情境重建",
            "points": [
              {
                "clue": "nc-origin",
                "label": "反思器物制度",
                "x": 18,
                "y": 42
              },
              {
                "clue": "nc-pku",
                "label": "蔡元培與北大",
                "x": 50,
                "y": 80
              },
              {
                "clue": "nc-mr",
                "label": "德賽與反傳統",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "nc-origin",
              "title": "左側《青年雜誌》校樣｜從器物、制度走向「思想文化變革」",
              "excerpt": [
                "zh-Hant",
                "自清末廢除科舉後，受過新式教育的新知識分子見證了自強運動（器物）、維新與辛亥革命（制度）後國家仍動盪積弱，體認到唯有展開**思想與文化的徹底變革**，中國才能成為真正的現代化國家。民國 4 年（**1915 年**），**陳獨秀**在上海創辦**《青年雜誌》**（後改名**《新青年》**），藉日益流通的報刊媒體引進西方思潮、批判傳統，正式揭開**新文化運動**序幕！",
                "新文化起點 · 依課本第 90 頁整理"
              ],
              "note": "串起八上到八下的大脈絡：自強（器物）→ 戊戌／辛亥（制度）→ 新文化運動（思想文化），層次一層比一層深入！",
              "sources": [
                "pkuRedBuilding"
              ]
            },
            {
              "id": "nc-pku",
              "title": "中央紅樓校舍｜蔡元培秉持「思想自由，兼容並包」改造北京大學",
              "excerpt": [
                "zh-Hant",
                "**蔡元培**曾留學德國，就任**北京大學**（前身為 1898 年京師大學堂）校長後，秉持**「思想自由，兼容並包」**的原則進行改革，強調大學是研究高深學問而非做官發財之所。他不僅延攬陳獨秀、胡適等新文化健將，也聘請留辮子、穿長袍的保守派學者**辜鴻銘**任教，讓不同立場在自由學風中激盪，使北大紅樓成為推動新文化運動的重鎮！",
                "蔡元培與北大 · 依課本第 90、95 頁課後閱讀整理"
              ],
              "note": "點選下方「北京大學紅樓」（現為新文化運動紀念館）實景照片放大觀察：當年的編輯室與演講堂，就坐落在這棟紅磚建築之中。",
              "image": {
                "media": "g8dl2PkuRed",
                "alt": "北京大學紅樓紅磚歷史建築外觀實景照片，現為新文化運動紀念館。",
                "caption": "北京大學紅樓實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "pkuRedBuilding"
              ]
            },
            {
              "id": "nc-mr",
              "title": "右側編輯手稿｜「德先生、賽先生」、共產主義與「打倒孔家店」",
              "excerpt": [
                "zh-Hant",
                "新知識分子積極將**「德先生」（Democracy，民主）**與**「賽先生」（Science，科學）**，以及主張財產資源共有、消除貧富與階級差別的**共產主義**介紹進中國；同時對傳統儒家禮教展開強烈批判，甚至喊出**「打倒孔家店」**口號，抨擊專制與迷信，認為向西方學習才是邁向現代化的出路。",
                "引進新思潮與批判傳統 · 依課本第 91 頁整理"
              ],
              "note": "記清楚兩位「先生」的英文與中文原意：德先生＝Democracy（民主），賽先生＝Science（科學）；並注意共產主義也在這波思潮中被引入中國。",
              "sources": [
                "pkuRedBuilding"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將新文化運動早期的重要人物、機構與其核心貢獻正確配對",
            "rows": [
              [
                "chen",
                "陳獨秀與《青年雜誌／新青年》"
              ],
              [
                "cai",
                "北京大學校長蔡元培"
              ],
              [
                "ideas",
                "新文化運動引進的核心西方思潮"
              ]
            ],
            "options": [
              [
                "opt_ideas",
                "積極推崇「德先生（民主）」、「賽先生（科學）」與共產主義，並喊出「打倒孔家店」批判專制迷信。"
              ],
              [
                "opt_chen",
                "1915 年創辦雜誌引進西方新思潮、批判傳統文化，揭開新文化運動的序幕。"
              ],
              [
                "opt_cai",
                "秉持「思想自由，兼容並包」，同時延攬新派胡適、陳獨秀與保守學者辜鴻銘，使北大成為重鎮。"
              ]
            ],
            "answer": [
              "opt_chen",
              "opt_cai",
              "opt_ideas"
            ],
            "hint": "陳獨秀＝創辦新青年揭序幕；蔡元培＝思想自由兼容並包（連辜鴻銘都聘）；核心思潮＝德先生、賽先生與共產主義。"
          },
          "seal": "第一枚時光碎片「德賽思潮」入手！下一站走進 1918 年的民初大學課堂，看看胡適與魯迅如何用白話文和新式標點掀起閱讀革命！",
          "nextLabel": "前往民初課堂見證白話文革命"
        },
        {
          "id": "nc-vernacular",
          "label": "查證白話文運動與新式標點",
          "fragment": "白話革命",
          "year": "西元 1917–1918 年",
          "place": "北京大學課堂",
          "title": "白話文運動為何能讓新知識迅速普及？胡適與魯迅各自扮演什麼角色？",
          "lead": "課堂黑板上寫著淺白有力的現代句子與標點。依序點選左側的線裝文言古書、中央的胡適《文學改良芻議》八大主張，以及右側的魯迅《狂人日記》原刊，對比語言的巨變。",
          "investigation": {
            "media": "newcultureVernacular",
            "alt": "1918 年民初大學教室，教授在黑板寫白話文句子與新式標點，學生在木桌上對照線裝古書與白話期刊做筆記，35mm 電影實拍情境重建。",
            "caption": "1917–1918 年胡適文學改良、魯迅《狂人日記》與新式標點情境重建",
            "points": [
              {
                "clue": "vn-hushi",
                "label": "胡適八大主張",
                "x": 18,
                "y": 80
              },
              {
                "clue": "vn-luxun",
                "label": "魯迅狂人日記",
                "x": 50,
                "y": 42
              },
              {
                "clue": "vn-punct",
                "label": "新式標點普及",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "vn-hushi",
              "title": "左側手抄講義｜胡適《文學改良芻議》提出八大主張，以白話代文言",
              "excerpt": [
                "zh-Hant",
                "傳統文章多用艱澀難懂的**文言文**，且堆砌典故、少用標點，一般民眾極難閱讀。**胡適**、陳獨秀等人大力鼓吹**白話文運動**；胡適在**《文學改良芻議》**中提出改良文章的八大主張（如須言之有物、不摹倣古人、不作無病之呻吟、不用典、不講對仗、不避俗字俗語等），主張用淺顯易懂的現代白話文寫作！",
                "文學改良 · 依課本第 91 頁圖 2-2-3 整理"
              ],
              "note": "語言文字決定了誰能接近知識：改用貼近口語的白話文，才能打破少數文人對知識的壟斷。",
              "sources": [
                "madmanDiaryPrint"
              ]
            },
            {
              "id": "vn-luxun",
              "title": "中央原刊翻拍｜魯迅《狂人日記》成白話文小說典範，撼動舊禮教",
              "excerpt": [
                "zh-Hant",
                "1918 年，**魯迅**在《新青年》發表**《狂人日記》**，以流暢生動的白話文搭配新式標點，透過「狂人」的視角尖銳批判封建傳統與禮教吃人，被公認為**中國現代白話文創作的典範**，在全國青年與讀者間獲得廣大迴響！",
                "白話文典範 · 依課本第 91 頁圖 2-2-4 整理"
              ],
              "note": "點選下方魯迅《狂人日記》登載於《新青年》的真實原刊頁放大觀察：你可以直接讀出「今天晚上，很好的月光……」搭配清楚的逗號、分號、問號與句號！",
              "image": {
                "media": "g8dl2MadmanDiary",
                "alt": "魯迅《狂人日記》發表於《新青年》雜誌上的原始印刷書頁翻拍，可見直排白話文與新式標點符號。",
                "caption": "魯迅《狂人日記》於《新青年》原刊頁（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "madmanDiaryPrint"
              ]
            },
            {
              "id": "vn-punct",
              "title": "右側黑板標點符號｜報刊倡導新式標點，加速新知傳播與教育普及",
              "excerpt": [
                "zh-Hant",
                "隨著白話文與報刊媒體的積極倡導，過去古書缺乏斷句的閱讀障礙被**新式標點符號**（逗號、句號、分號、問號、驚嘆號等）打破。白話文加上新式標點，不只讓文學創作耳目一新，更大幅降低了閱讀與學習門檻，**有助於現代知識的快速傳播與流通**！",
                "新式標點意義 · 依課本第 91 頁整理"
              ],
              "note": "想像一下：如果沒有白話文與新式標點，後來的新聞報紙、學生傳單和小學國語課本都不可能那麼快讓大眾一眼看懂！",
              "sources": [
                "madmanDiaryPrint"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "新文化運動期間，胡適發表《文學改良芻議》、魯迅撰寫《狂人日記》，並搭配報刊推廣新式標點符號。這場「白話文運動」帶來最核心的社會影響為何？",
            "options": [
              [
                "spread",
                "打破艱澀文言文與無斷句的閱讀門檻，讓現代知識與新思潮能更迅速普及與流通於社會大眾"
              ],
              [
                "classic",
                "要求全國學校全面廢除口語與標點，只准背誦模仿古人與堆砌典故的駢文"
              ],
              [
                "only_art",
                "僅限少數宮廷詩人私下寫作欣賞，與報刊媒體、現代教育及公共討論毫無關聯"
              ]
            ],
            "answer": [
              "spread"
            ],
            "hint": "課本第 91 頁強調：淺顯易懂的白話文加上新式標點符號逐漸流行，最關鍵的影響是「有助於知識的傳播與流通」。"
          },
          "seal": "第二枚時光碎片「白話革命」到手！最後一站來到 1920–1930 年代的上海書局與學堂，探究新思潮如何改寫「新女性」理想與現代兒童教育！",
          "nextLabel": "前往上海學堂探究新女性與兒童教育"
        },
        {
          "id": "nc-society",
          "label": "思辨新女性理想與兒童教育革新",
          "fragment": "社會新風",
          "year": "西元 1918–1930 年代",
          "place": "北京與上海",
          "title": "打扮時髦就是「新女性」嗎？新思潮又如何改變兒童教育與校園風氣？",
          "lead": "陽光透進民國學堂與街角書局。依序點選左側的胡適演講稿、中央的《良友／玲瓏》畫報摩登女郎封面，以及右側的圖文並茂國語讀本，完成課本最精采的史料思辨！",
          "investigation": {
            "media": "newcultureSociety",
            "alt": "1920 年代明亮的上海教室與書局窗邊，穿淺藍布衣黑裙的女老師向孩童展示圖文並茂的國語讀本，架上陳列畫報與兒童故事書，35mm 電影實拍情境重建。",
            "caption": "1920–1930 年代新女性觀念衝擊、摩登畫報與現代兒童教育情境重建",
            "points": [
              {
                "clue": "sc-hushi-women",
                "label": "胡適談女性自立",
                "x": 18,
                "y": 42
              },
              {
                "clue": "sc-modern",
                "label": "摩登畫報的侷限",
                "x": 50,
                "y": 80
              },
              {
                "clue": "sc-children",
                "label": "現代兒童教育",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "sc-hushi-women",
              "title": "左側《新青年》演講稿｜胡適〈美國的婦人〉：新女性核心是「自立精神」",
              "excerpt": [
                "zh-Hant",
                "新文化運動帶動婦女勇於追求**戀愛自由、婚姻自主**。民國 7 年（1918 年），胡適在北京女子師範學校發表〈美國的婦人〉演講（刊登於《新青年》），批判傳統「男主外、女主內」，指出真正的新女性應具備**「超於良妻賢母的人生觀」——也就是「自立」的精神**：無論已婚未婚，都能發展個人才性、獨立生活、替社會做事，男女同為自由獨立的「人」！",
                "新女性理想 · 依課本第 93、96 頁探究活動資料一整理"
              ],
              "note": "注意胡適的判斷標準：是不是「新女性」，不取決於穿得有多時髦，而在於有沒有「超於良妻賢母的自立精神」！",
              "sources": [
                "liangyouCover1926"
              ]
            },
            {
              "id": "sc-modern",
              "title": "中央民國畫報封面｜《良友》《玲瓏》的「摩登女性」與現實拉鋸",
              "excerpt": [
                "zh-Hant",
                "1920–1930 年代上海月分牌、《良友》畫報與《玲瓏》雜誌展現了剪短髮、穿旗袍洋裝的**「摩登女性」**外型。但細讀《玲瓏》雜誌言論卻發現，編者仍強調「女子出嫁後要幫助丈夫、學縫紉烹飪管理家政，因為這是男子所希望的」。可見**外表時髦不等於思想徹底平等**，1930 年代社會對女性的期待仍未完全符合胡適「超於良妻賢母」的自立理想！",
                "摩登與傳統拉鋸 · 依課本第 97 頁探究活動資料二、三整理"
              ],
              "note": "點選下方 1926 年上海《良友》畫報真實封面放大觀察：這正是課本第 97 頁用來對照清末與民國摩登女性形象的經典刊物！",
              "image": {
                "media": "g8dl2LiangyouCover",
                "alt": "1926 年上海《良友》畫報（The Young Companion）第 8 期原版彩色封面，印有民國現代年輕女性肖像。",
                "caption": "民國 15 年上海《良友》畫報封面（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "liangyouCover1926"
              ]
            },
            {
              "id": "sc-children",
              "title": "右側圖文國語讀本｜關注兒童心智年齡與興趣，催生專屬兒童讀物",
              "excerpt": [
                "zh-Hant",
                "除了女性自主與大學生積極參與校園及社會改革外，新思潮也深刻改變了**兒童教育**！過去只讓孩童背誦大人經典、教導處事禮儀；民國以後則開始重視**兒童的生活經驗與閱讀興趣**，強調教材編寫須**符合心智年齡、講究圖文並茂**（如民國 18 年《新中華教科書—國語讀本》〈聰明的老鴉〉），並出現專屬兒童的文學讀物，大大擴展孩童視野！",
                "兒童教育革新 · 依課本第 93 頁圖 2-2-10 整理"
              ],
              "note": "記得把 2-3 的三大社會衝擊一次串起來：新女性（戀愛婚姻自主與自立思辨）、學生運動興盛、關注兒童教育（心智年齡＋圖文並茂）。",
              "sources": [
                "liangyouCover1926"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "對照課本第 96–97 頁探究活動：胡適在〈美國的婦人〉提倡新女性精神，而 1930 年代《玲瓏》雜誌則稱摩登女子仍須學縫紉烹飪以迎合丈夫期待。據此判斷，下列推論何者最準確？",
            "options": [
              [
                "both",
                "女性外表打扮時髦不一定就是胡適期許的新女性；《玲瓏》雜誌言論顯示 1930 年代社會仍受「良妻賢母」觀念牽絆，尚未完全實現女性「自立」理想"
              ],
              [
                "clothes",
                "只要剪短髮、穿旗袍且會跳交際舞，就代表中國婦女在 1930 年代已經達成完全的兩性平等"
              ],
              [
                "same",
                "胡適與《玲瓏》雜誌立場完全相同，兩者都大力主張「男主外、女主內」與服從丈夫"
              ]
            ],
            "answer": [
              "both"
            ],
            "hint": "對應課本第 97 頁探究題第 4–5 題：外表時髦「不一定」等於新女性，要看是否具「超於良妻賢母的自立人生觀」；而《玲瓏》仍強調配合男子所希望的家政技能，尚未完全符合。"
          },
          "seal": "恭喜集齊〈新文化運動與社會思潮〉三枚時光碎片！整理證據提交調查結論吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：新文化運動為何從思想與文字切入改革？它透過《新青年》、北大與白話文推動了哪些轉變，又如何衝擊女性角色與兒童教育？",
        "example": "清末科舉廢除後，新知識分子體認器物與制度改革不足以擺脫積弱，須從思想文化徹底革新。1915 年陳獨秀創辦《新青年》，蔡元培以「思想自由，兼容並包」改造北京大學成為重鎮，力推「德先生（民主）」、「賽先生（科學）」與共產主義並批判傳統禮教；同時由胡適《文學改良芻議》、魯迅《狂人日記》及新式標點掀起白話文運動，大幅降低閱讀門檻、促進知識流通。受此衝擊，社會湧現追求戀愛婚姻自主與胡適所倡「自立精神」的新女性思辨（雖然 1930 年代《玲瓏》雜誌仍見良妻賢母的傳統拉鋸），學生運動興盛，兒童教育也轉向符合心智年齡、圖文並茂的現代教材與讀物。",
        "sources": [
          "pkuRedBuilding",
          "madmanDiaryPrint",
          "liangyouCover1926"
        ]
      }
    },
    {
      "event": "may-fourth",
      "kicker": "八年級下學期・第 2 課｜2-2 五四運動＆2-3 學生運動興盛",
      "sourceIntro": "八年級東亞史（八下第 2 課）｜五四運動：甲午戰後德國租借膠州灣、1914 一戰日軍攻占山東、1915 二十一條、1919 巴黎和會決議將山東權益讓與日本、5 月 4 日北京十三校三千餘名學生遊行（「外爭主權、內除國賊」「還我青島」「廢除二十一條」）、火燒曹宅與被捕、上海率先罷工罷市與全國抵制日貨、北京政府拒簽對德和約、五四後學運興盛與 1921 年中國共產黨成立。",
      "title": "五四運動與思潮轉折",
      "checked": "2026-12-04",
      "poster": [
        "mayfourthOpening",
        "mayfourthTranscript",
        "1919 年 5 月 4 日午後北京天安門前廣場，數百名大學生高舉手寫抗議橫幅與旗幟昂首前行，35mm 電影實拍情境重建。",
        "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"
      ],
      "subtitle": "遠在巴黎的一紙和會決議，如何點燃北京街頭抗爭並改寫現代中國政局？",
      "era": "1919–1921 年",
      "scene": "1919–1921 年｜巴黎和會長廳・北京上海商街・上海石庫門",
      "opening": "1917 年中國參加第一次世界大戰、成為戰勝國之一，國人滿懷期待能在 1919 年的**巴黎和會**收回德國原本在山東的權益。沒想到列強私相授受，竟決議把山東權益讓與日本！消息傳回北京，長期受新文化運動洗禮的青年學生怒火中燒。**1919 年 5 月 4 日**，北京大學等十三校三千餘名學生衝上街頭，高喊「外爭主權、內除國賊」、「還我青島」，隨即引發全國罷課、罷工、罷市與抵制日貨，首度以群眾力量迫使政府拒絕簽署對德和約，更在兩年後催生了影響東亞深遠的中國共產黨！啟動三個座標，直擊 1919 年的歷史現場。",
      "bridge": "緊扣八下第 2 課 2-2 提問「為何會爆發五四運動？」、圖表「五四運動始末」、課本第 94 頁學習會考〈愛國的抗爭行動〉，並連結 1919 歐洲凡爾賽和約原件！",
      "method": "分辨長期思想背景與國際外交導火線，追蹤群眾動員如何從校園擴散至全國工商各界",
      "insight": "甲午戰後德國租借膠州灣劃山東為勢力範圍，1914 年一戰爆發日本趁機占領山東，1915 年又迫袁世凱接受「二十一條」大部分條文。1919 年一戰後巴黎和會召開，中國以戰勝國身分要求收回山東權益，列強卻允許日本繼承德國特權，成為五四運動直接導火線。1919 年 5 月 4 日北京大學等十三校三千餘名學生集結抗議，提出「外爭主權、內除國賊」、「廢除二十一條」、「還我青島」並痛擊親日官員曹汝霖宅第；當局逮捕學生後，上海率先罷工、罷市，全國各界罷課、罷工、罷市並焚燒抵制日貨，終於迫使北京政府釋放學生、免除曹汝霖等職務並拒絕簽署對德和約。五四運動是學生首度以群眾力量迫使政府改變政策的成功案例，此後各地學生運動興盛，且接受共產主義的知識分子受思潮影響於 1921 年成立中國共產黨，徹底改變中國政局。",
      "cue": "先飛往 1919 年春天的巴黎外交長廳，從山東勢力範圍圖、《凡爾賽和約》書影與電報追查五四運動的國際導火線。",
      "steps": [
        {
          "id": "m4-paris",
          "label": "追查巴黎和會與山東危機",
          "fragment": "外交導火",
          "year": "西元 1914–1919 年春",
          "place": "山東膠州灣與法國巴黎",
          "title": "中國明明是一戰戰勝國，為何在 1919 年巴黎和會遭遇重大外交挫敗？",
          "lead": "巴黎凡爾賽外交長廳內鋪著山東半島與青島港灣地圖。依序點選左側的山東歷史檔案、中央的 1919《凡爾賽和約》原件，以及右側發往北京的緊急電報，理清山東問題始末。",
          "investigation": {
            "media": "mayfourthParis",
            "alt": "1919 年春巴黎外交廳長桌攤開山東膠州灣與青島地圖，東西方外交官神情凝重交涉，35mm 電影實拍情境重建。",
            "caption": "1919 年巴黎和會山東權益交涉與對德和約情境重建",
            "points": [
              {
                "clue": "m4-shandong",
                "label": "德占到日侵山東",
                "x": 18,
                "y": 42
              },
              {
                "clue": "m4-treaty",
                "label": "巴黎和會割讓",
                "x": 50,
                "y": 80
              },
              {
                "clue": "m4-trigger",
                "label": "背景與導火線",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "m4-shandong",
              "title": "左側膠州灣檔案｜甲午德租膠州灣 → 1914 日占山東 → 1915 二十一條",
              "excerpt": [
                "zh-Hant",
                "要看懂五四運動，必須拉開「山東問題」的時間線：甲午戰後瓜分風潮下，**德國**租借膠州灣將山東劃為勢力範圍；民國 3 年（**1914 年**）一戰爆發，**日本**進占德國在山東的勢力範圍；民國 4 年（**1915 年**）袁世凱又被迫同意日本**「二十一條」**大部分條文，替日後的外交爭端埋下炸藥！",
                "五四始末前半段 · 依課本第 92 頁圖 2-2-5 與時間軸整理"
              ],
              "note": "注意看課本第 94 頁地圖會考題：山東半島位在華北黃河下游出海口、膠州灣（青島）面臨黃海，千萬別和東北或江南混淆！",
              "sources": [
                "versaillesTreaty1919"
              ]
            },
            {
              "id": "m4-treaty",
              "title": "中央和約書影｜1919 年巴黎和會，列強竟將德國山東特權轉讓日本",
              "excerpt": [
                "zh-Hant",
                "第一次世界大戰結束後，戰勝列強於民國 8 年（**1919 年**）召開**巴黎和會**解決戰後問題。中國曾在 1917 年對德宣戰、派出大批華工赴歐，滿懷希望以**戰勝國**身分收回德國在山東的特權；然而列強基於私下密約與強權政治，竟在對德和約中決議**允許日本繼承德國在山東的權益**，讓「公理戰勝強權」的期待徹底破滅！",
                "巴黎和會外交挫敗 · 依課本第 92 頁整理"
              ],
              "note": "點選下方 1919 年協約國對德《凡爾賽和約》（The Treaty of Peace）原版封面放大觀察：正是這份和約裡的山東條款，引爆了北京街頭的怒火！",
              "image": {
                "media": "g8dl2VersaillesTreaty",
                "alt": "1919 年 6 月 28 日簽署的《凡爾賽和約》英文原版印刷書封面。",
                "caption": "1919 年對德《凡爾賽和約》原版書影（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "versaillesTreaty1919"
              ]
            },
            {
              "id": "m4-trigger",
              "title": "右側加急電報｜長期新思潮土壤 ＋ 巴黎和會外交挫折 ＝ 五四爆發",
              "excerpt": [
                "zh-Hant",
                "為什麼遠在歐洲的會議決定能在北京瞬間引爆全國運動？因為自 1915 年起，**新文化運動**已透過報刊、白話文與大學校園培養出高度關心公共事務的新世代青年（長期背景）；當 1919 年**巴黎和會山東權益讓與日本**的電報傳回北京，這道直接導火線立刻點燃了醞釀已久的救國能量！",
                "因果分層 · 依課本第 90–92 頁整合"
              ],
              "note": "歷史分析黃金公式：新文化運動（長期思想與媒介準備）＋巴黎和會山東外交失敗（直接導火線）＝1919 五四運動！",
              "sources": [
                "versaillesTreaty1919"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "對照課本第 92 頁「五四運動始末」，依時間先後排出引爆五四運動的四道歷史連鎖事件",
            "options": [
              [
                "paris",
                "民國 8 年（1919）巴黎和會決議允許日本繼承德國在山東的特權"
              ],
              [
                "day1914",
                "民國 3 年（1914）一次大戰爆發，日本藉口出兵進占德國在山東的勢力範圍"
              ],
              [
                "may4",
                "民國 8 年 5 月 4 日北京各大學學生集結抗議，爆發五四運動"
              ],
              [
                "demands",
                "民國 4 年（1915）日本向北京政府提出「二十一條」，袁世凱接受大部分條文"
              ]
            ],
            "answer": [
              "day1914",
              "demands",
              "paris",
              "may4"
            ],
            "hint": "順著課本年份排：1914 日侵山東 → 1915 接受二十一條 → 1919 巴黎和會讓與日本 → 5 月 4 日五四運動爆發。"
          },
          "seal": "第一枚時光碎片「外交導火」入手！下一站馬上回到 1919 年 5 月群情激憤的北京與上海街頭，見證三罷浪潮如何迫使北京政府拒簽和約！",
          "nextLabel": "前往 1919 北京與上海街頭見證三罷"
        },
        {
          "id": "m4-protest",
          "label": "直擊五四遊行與全國三罷拒簽",
          "fragment": "外爭主權",
          "year": "西元 1919 年 5–6 月",
          "place": "北京天安門與上海商街",
          "title": "北京學生提出哪些口號？這場抗議又如何從校園擴大成迫使政府拒簽的全國行動？",
          "lead": "街頭木箱上，學生正揮手散發油印傳單，周邊商號紛紛拉下門板。依序點選左側的《北京全體學界通告》、中央的天安門遊行歷史照，以及右側的上海罷工罷市與拒簽公文。",
          "investigation": {
            "media": "mayfourthProtest",
            "alt": "1919 年 5 月北京與上海商街上，大學生站在木箱高舉油印傳單向商人、工人與人力車夫宣講，商鋪拉下木門板響應罷市，35mm 電影實拍情境重建。",
            "caption": "1919 年五四傳單演講、三罷響應與抵制日貨街頭情境重建",
            "points": [
              {
                "clue": "pr-slogans",
                "label": "五四口號傳單",
                "x": 18,
                "y": 80
              },
              {
                "clue": "pr-march",
                "label": "天安門三千學生",
                "x": 50,
                "y": 42
              },
              {
                "clue": "pr-strikes",
                "label": "三罷迫使拒簽",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "pr-slogans",
              "title": "左側油印傳單｜「外爭主權、內除國賊」「還我青島」「廢除二十一條」",
              "excerpt": [
                "zh-Hant",
                "民國 8 年（1919 年）5 月 4 日，北京大學等十三所大專學校三千餘名學生集結抗議，散發**《北京全體學界通告》**，高呼**「外爭主權、內除國賊」**、**「廢除二十一條」**、**「還我青島」**等口號，疾呼「中國的土地可以征服而不可以斷送！中國的人民可以殺戮而不可以低頭！」隨後學生前往負責與日交涉的交通總長**曹汝霖**宅第聲討，憤怒之下火燒曹宅，多位學生遭到軍警逮捕。",
                "五四口號與行動 · 依課本第 92 頁圖 2-2-6 與第 94 頁整理"
              ],
              "note": "看懂「外爭主權、內除國賊」兩半句：「外」是反對列強與日本侵占山東青島；「內」是要求懲辦曾參與二十一條交涉的曹汝霖等親日官員！",
              "sources": [
                "mayFourthMarch1919"
              ]
            },
            {
              "id": "pr-march",
              "title": "中央天安門示威照片｜學生罷課宣講，遭政府逮捕千餘人反激怒全國",
              "excerpt": [
                "zh-Hant",
                "北京學生被捕後，各地學生以集體**罷課**並組織演講團向民眾宣講聲援；清華大學師生更焚燒日貨進行抵制。北京政府一度強硬限令返校並大舉逮捕千餘名學生，反而激起全國工商業與市民階層的強烈義憤！",
                "學界動員 · 依課本第 92 頁圖 2-2-7、2-2-8 與第 94 頁整理"
              ],
              "note": "點選下方 1919 年 5 月 4 日北京天安門「國民大會」抗議學生真實歷史照片放大觀察：密密麻麻的學生與市民舉著旗幟，讓這場愛國行動震撼全城！",
              "image": {
                "media": "g8dl2May4March",
                "alt": "1919 年 5 月 4 日大批北京學生與民眾集結於天安門前高舉抗議布條示威的歷史黑白照片。",
                "caption": "1919 年 5 月 4 日北京天安門學生示威歷史照（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "mayFourthMarch1919"
              ]
            },
            {
              "id": "pr-strikes",
              "title": "右側關門罷市商號｜上海率先罷工罷市，迫使政府釋放學生並拒簽和約",
              "excerpt": [
                "zh-Hant",
                "6 月初，經濟重鎮**上海率先發動罷工、罷市**聲援學生，全國各大城市紛紛跟進形成**罷課、罷工、罷市（三罷）**與全面**抵制日貨**浪潮。在強大民意與經濟癱瘓壓力下，北京當局不得不釋放被捕學生、免除曹汝霖等親日官員職務，並於 6 月 28 日**拒絕在對德和約（《凡爾賽和約》）上簽字**！",
                "三罷與歷史結果 · 依課本第 92、94 頁整理"
              ],
              "note": "課本第 94 頁特別點出關鍵意義：這是中國現代史上，**學生首度結合社會各界群眾力量，成功迫使政府改變政策**的里程碑！",
              "sources": [
                "mayFourthMarch1919"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "對照課本第 92、94 頁關於 1919 年五四運動的過程與結果，下列哪一項說明完全符合史實？",
            "options": [
              [
                "refuse",
                "北京大學等校學生抗議並遭逮捕後，上海率先罷工、罷市並獲全國響應，最終迫使北京政府釋放學生、免除曹汝霖等職務且拒絕簽署對德和約"
              ],
              [
                "signed",
                "北京政府強硬逮捕學生後成功鎮壓全國，順利在巴黎和會的對德和約上簽字並保留曹汝霖官職"
              ],
              [
                "only_students",
                "這場抗議自始至終僅限北京校園內的文人寫文章抗議，完全沒有工人、商人罷工罷市或抵制日貨的參與"
              ]
            ],
            "answer": [
              "refuse"
            ],
            "hint": "檢核三項最終結果：釋放被捕學生、免除曹汝霖等職務、拒絕在對德和約上簽字！"
          },
          "seal": "第二枚時光碎片「外爭主權」到手！最後一站走進 1921 年夏夜上海石庫門的老宅閣樓，追查五四思潮如何催生學運浪潮與中國共產黨成立！",
          "nextLabel": "前往 1921 年上海石庫門查證思潮轉折"
        },
        {
          "id": "m4-ccp",
          "label": "追查學運興盛與中國共產黨成立",
          "fragment": "政局轉折",
          "year": "西元 1919–1921 年",
          "place": "北京與上海",
          "title": "五四運動之後，中國的學生運動與政治版圖出現了哪些深遠轉變？",
          "lead": "上海石庫門灰紅磚老宅閣樓亮起吊燈。依序點選左側的全國學運報紙、中央的共產主義小冊子與中共一大會址，以及右側的國共未來路徑圖，拼完八下第 2 課的最終拼圖。",
          "investigation": {
            "media": "mayfourthCcp",
            "alt": "1921 年夏夜上海法租界石庫門老宅閣樓，一盞吊燈照亮長木桌，十餘位年輕知識分子穿長袍與素色西裝激烈討論政治小冊子，35mm 電影實拍情境重建。",
            "caption": "1919–1921 年五四後學生運動興盛與中國共產黨成立情境重建",
            "points": [
              {
                "clue": "cp-students",
                "label": "各地學運興盛",
                "x": 18,
                "y": 42
              },
              {
                "clue": "cp-found",
                "label": "1921 中共成立",
                "x": 50,
                "y": 80
              },
              {
                "clue": "cp-shift",
                "label": "思想轉向政治",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "cp-students",
              "title": "左側校園剪報｜五四成為典範，全國各地大學興起多元訴求的學生運動",
              "excerpt": [
                "zh-Hant",
                "在舊傳統與新思潮的激盪下，年輕學生接受了更為多元的教育，勇於表達獨立的思想主張。自 1919 年五四運動首度以群眾力量扭轉外交決策後，學生不僅持續在國家主權議題上挺身抗議（如同年 11 月再度集結天安門抗議日本侵擾），也積極要求改革校園制度，使全國各地大學興起不同訴求的**學生運動**！",
                "學生運動興盛 · 依課本第 93 頁圖 2-2-9 整理"
              ],
              "note": "從「讀聖賢書、不問世事」到「主動上街發聲、改革校園」，五四讓青年學生正式登上近代中國的公共政治舞台。",
              "sources": [
                "ccpFirstCongress"
              ]
            },
            {
              "id": "cp-found",
              "title": "中央上海石庫門會址｜受五四思潮影響，1921 年中國共產黨成立",
              "excerpt": [
                "zh-Hant",
                "巴黎和會中西方民主列強竟然犧牲中國山東權益，讓部分原對西方模式寄予厚望的知識分子深感失望，轉而擁抱主張消除階級壓迫與帝國主義的**共產主義**。受五四運動思潮影響，接受共產主義的知識分子於民國 10 年（**1921 年**）在上海召開會議，正式成立**中國共產黨**，為此後中國與東亞政局帶來翻天覆地的變化！",
                "中共成立 · 依課本第 91–92 頁整理"
              ],
              "note": "點選下方上海「中國共產黨第一次全國代表大會會址」石庫門紅黑磚建築實景放大觀察：1921 年夏天，改變 20 世紀東亞歷史的政黨就在這裡誕生。",
              "image": {
                "media": "g8dl2CcpFirst",
                "alt": "上海法租界石庫門建築風格的中國共產黨第一次全國代表大會會址紅黑磚門樓實景照片。",
                "caption": "1921 年上海中共一大會址實景（Wikimedia Commons，CC BY 2.0）"
              },
              "sources": [
                "ccpFirstCongress"
              ]
            },
            {
              "id": "cp-shift",
              "title": "右側時代路線圖｜從思想啟蒙到政黨對決，開啟下一課「現代國家的挑戰」",
              "excerpt": [
                "zh-Hant",
                "回顧整場 1915–1921 年的思潮劇變：新文化運動以《新青年》與白話文開啟文化啟蒙，五四運動將思想力量轉化為愛國群眾行動，並使中國知識分子走向不同救國道路——既有繼續推動自由教育與漸進改革者，也有於 1921 年建立中國共產黨、準備與南方國民黨合作或競爭的革命勢力，直接串起第 3 課的聯俄容共、北伐統一與國共衝突！",
                "承先啟後 · 依課本第 83、92 頁年表整理"
              ],
              "note": "記住關鍵年份鏈：1915 新文化運動 → 1919 五四運動 → 1921 中國共產黨成立 → 1923 聯俄容共 → 1926 國民政府北伐！",
              "sources": [
                "ccpFirstCongress"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將 1915–1921 年間三項重大事件與其最具代表性的歷史意義正確配對",
            "rows": [
              [
                "nc",
                "1915 年起的新文化運動"
              ],
              [
                "m4",
                "1919 年的五四運動"
              ],
              [
                "ccp",
                "1921 年中國共產黨成立"
              ]
            ],
            "options": [
              [
                "opt_ccp",
                "受五四思潮與共產主義吸引的知識分子組黨，深刻改變往後中國與東亞的政治版圖。"
              ],
              [
                "opt_nc",
                "以《新青年》、北大紅樓與白話文引進民主與科學，動搖傳統禮教並奠定青年公共意識。"
              ],
              [
                "opt_m4",
                "因巴黎和會山東外交挫敗引爆，學生首度結合全國三罷群眾力量迫使政府拒簽對德和約。"
              ]
            ],
            "answer": [
              "opt_nc",
              "opt_m4",
              "opt_ccp"
            ],
            "hint": "1915 新文化＝思想文字啟蒙；1919 五四＝巴黎和會引爆、三罷迫使拒簽和約；1921 中共成立＝共產主義知識分子組黨改寫政局。"
          },
          "seal": "恭喜集齊〈五四運動與思潮轉折〉三枚時光碎片！也圓滿完成八下第 1–2 課全部四座完整密室！整理證據提交結論吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站線索寫下結案結論：1919 年五四運動為何爆發？它如何透過學生與全國各界的力量迫使政府改變政策，又對往後的學生運動與中國政局產生哪些深遠影響？",
        "example": "甲午戰後德國租借膠州灣，1914 年一戰爆發日本進占山東並於 1915 年迫北京政府接受「二十一條」。1919 年中國雖以戰勝國參與巴黎和會，列強卻決議將德國在山東的特權讓與日本，加上此前新文化運動已培育出熱切關心公共事務的新世代青年，遂於 5 月 4 日引爆北京大學等校三千餘名學生遊行抗議，高喊「外爭主權、內除國賊」、「還我青島」。政府逮捕學生後，上海率先罷工、罷市，全國各界罷課、罷工、罷市並抵制日貨，首度以群眾力量迫使北京政府釋放學生、免除曹汝霖等職務並拒絕簽署對德和約。此後各地校園與社會學生運動興盛，接受共產主義的知識分子更於 1921 年成立中國共產黨，徹底改變中國政局走向。",
        "sources": [
          "versaillesTreaty1919",
          "mayFourthMarch1919",
          "ccpFirstCongress"
        ]
      }
    },
    {
      "event": "nanjing-1928",
      "kicker": "八年級下學期・第 3 課｜3-1 國家的統一與建設",
      "sourceIntro": "八年級東亞史（八下第 3 課）｜國家的統一與建設：1923 孫中山聯俄容共、1924 廣州黃埔陸軍軍官學校（蔣中正校長）、1925 廣州國民政府、1926 誓師北伐、1927 寧漢分裂與上海清黨、1928 東北張學良歸順完成統一；1928–1937 黃金十年：軍政→訓政→憲政三階段與《中華民國訓政時期約法》以黨治國爭議、收回關稅自主權與發行法幣、鐵路公路與航空交通建設。",
      "title": "北伐統一與黃金十年",
      "checked": "2026-12-04",
      "poster": [
        "nanjing1928Opening",
        "nanjing1928Transcript",
        "1926 年廣州晨霧中的陸軍軍官學校校門外，身著卡其軍服的學員整齊列隊準備北伐，35mm 電影實拍情境重建。",
        "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"
      ],
      "subtitle": "國民政府如何從廣州北伐完成統一，並在「黃金十年」推動哪些現代化建設？",
      "era": "1923–1937 年",
      "scene": "1923–1937 年｜廣州黃埔軍校・南京議事廳・黃金十年建設部會",
      "opening": "經歷十餘年軍閥割據與南北分裂後，孫中山深感沒有自己的革命武力就無法統一國家。1923 年他主張「聯俄容共」，在蘇聯協助下於 1924 年在廣州黃埔創辦**陸軍軍官學校**（蔣中正任校長）。1926 年蔣中正誓師北伐，歷經 1927 年「清黨」與寧漢分合，終於在 1928 年迎來東北張學良歸順，讓中華民國歸於統一！隨後的 1928–1937 年史稱**「黃金十年」**，國民政府一面推行訓政、一面收回關稅自主權、發行法幣、廣建鐵公路與航空網。啟動三個座標，見證現代國家建構的契機與爭議！",
      "bridge": "緊扣八下第 3 課 3-1 提問「國民政府如何完成中國的統一？」、圖 2-3-3 北伐路線圖、圖 2-3-4 容共與清黨示意圖，以及圖 2-3-6 軍政／訓政／憲政三階段！",
      "method": "運用時間軸與路線圖拆解「聯俄容共 → 北伐 → 清黨 → 東北歸順 → 黃金十年」的政治與經濟脈絡",
      "insight": "1923 年孫中山為抗衡軍閥採取「聯俄容共」，允許中共黨員以個人身分加入國民黨；1924 年在蘇聯協助下於廣州黃埔成立陸軍軍官學校（蔣中正校長）；1925 年孫中山逝世後廣州政府改組為國民政府。1926 年蔣中正誓師北伐，1927 年因武漢國民政府遭親共人士把持，蔣中正在上海「清黨」並於南京另立國民政府，後武漢政府結束與中共合作併入南京。1928 年東北軍閥張學良（父親張作霖遭日人炸死後）宣布歸順南京國民政府，中華民國歸於統一。1928–1937 年為「黃金十年」：政治依孫中山《建國大綱》由軍政轉訓政、頒布《中華民國訓政時期約法》由國民黨以黨治國而引發批評；經濟取消協定關稅收回關稅自主權並發行法幣統一幣制；交通積極興建鐵路、公路與開辦航空運輸。",
      "cue": "先來到 1926 年廣州黃埔軍校作戰室，檢查聯俄容共文件、黃埔校門歷史照與北伐路線圖。",
      "steps": [
        {
          "id": "nj-beifa",
          "label": "追查聯俄容共與誓師北伐",
          "fragment": "黃埔北伐",
          "year": "西元 1923–1926 年",
          "place": "廣州黃埔與華南",
          "title": "孫中山為何採取「聯俄容共」？黃埔軍校如何開啟北伐統一之路？",
          "lead": "晨光穿過廣州作戰室木百葉窗。依序點選左側的聯俄容共協議、中央的黃埔陸軍軍官學校歷史照，以及右側的北伐行軍路線圖，還原 1923–1926 年的關鍵佈局。",
          "investigation": {
            "media": "nanjing1928Beifa",
            "alt": "1926 年廣州軍事作戰室內，穿卡其軍服的年輕軍官與顧問圍著華南與長江作戰地圖商議北伐路線，35mm 電影實拍情境重建。",
            "caption": "1923–1926 年聯俄容共、黃埔建軍與誓師北伐情境重建",
            "points": [
              {
                "clue": "bf-ally",
                "label": "聯俄容共背景",
                "x": 18,
                "y": 42
              },
              {
                "clue": "bf-whampoa",
                "label": "黃埔陸軍軍校",
                "x": 50,
                "y": 80
              },
              {
                "clue": "bf-march",
                "label": "改組與誓師北伐",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "bf-ally",
              "title": "左側合作備忘｜民國 12 年「聯俄容共」：同意共產黨員以個人身分加入國民黨",
              "excerpt": [
                "zh-Hant",
                "南北分裂與軍閥混戰多年後，民國 12 年（**1923 年**）**孫中山**為求與強大軍閥抗衡、尋求外援與組織力量，主張**「聯俄容共」**（國共第一次合作），同意中國共產黨黨員以**「個人身分」**加入中國國民黨，共同致力推翻軍閥！",
                "聯俄容共 · 依課本第 98 頁整理"
              ],
              "note": "注意細節：「容共」是讓共產黨員以「個人身分」加入國民黨（黨內合作），這也為幾年後雙方理念衝突與「清黨」埋下伏筆。",
              "sources": [
                "whampoaAcademy1924"
              ]
            },
            {
              "id": "bf-whampoa",
              "title": "中央軍校門樓｜民國 13 年於廣州黃埔成立陸軍軍官學校，蔣中正任校長",
              "excerpt": [
                "zh-Hant",
                "在蘇聯的軍事顧問與經費武器協助下，民國 13 年（**1924 年**）於廣州**黃埔**成立**陸軍軍官學校**（俗稱黃埔軍校），由**蔣中正**出任校長，專門培養紀律嚴明的革命軍官與武力，徹底擺脫過去只能依賴南方軍閥作戰的困境！",
                "黃埔建軍 · 依課本第 98 頁圖 2-3-1 整理"
              ],
              "note": "點選下方 1924 年廣州黃埔「陸軍軍官學校」校門歷史照片放大觀察：正是這所軍校培育出的骨幹，構成日後北伐的核心戰力。",
              "image": {
                "media": "g8dl3Whampoa",
                "alt": "1924 年廣州黃埔陸軍軍官學校開學典禮後，孫中山、蔣中正等師生步出「陸軍軍官學校」牌樓校門的歷史黑白照片。",
                "caption": "1924 年廣州黃埔陸軍軍官學校校門歷史照（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "whampoaAcademy1924"
              ]
            },
            {
              "id": "bf-march",
              "title": "右側北伐地圖｜1925 年成立廣州國民政府，1926 年蔣中正誓師北伐",
              "excerpt": [
                "zh-Hant",
                "民國 14 年（**1925 年**）孫中山逝世後，廣州政府正式改組為**國民政府**。隔年民國 15 年（**1926 年**），**蔣中正**在廣州誓師**北伐**，率領國民革命軍由珠江流域一路北上進軍長江（武漢、南京、上海）與黃河流域，陸續擊潰各地盤據的軍閥勢力！",
                "廣州國府與北伐 · 依課本第 98–99 頁圖 2-3-2、2-3-3 整理"
              ],
              "note": "記清楚連續四年大事：1923 聯俄容共 → 1924 黃埔軍校 → 1925 孫中山逝世改組國民政府 → 1926 廣州誓師北伐！",
              "sources": [
                "whampoaAcademy1924"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "對照課本第 98–99 頁時間軸，將國民政府從籌建武力到發動北伐的四個關鍵年份事件依先後排序",
            "options": [
              [
                "gov",
                "民國 14 年（1925）孫中山逝世，廣州政府正式改組為國民政府"
              ],
              [
                "beifa",
                "民國 15 年（1926）蔣中正在廣州誓師北伐，陸續打敗各地軍閥"
              ],
              [
                "ally",
                "民國 12 年（1923）孫中山為抗衡軍閥主張「聯俄容共」"
              ],
              [
                "whampoa",
                "民國 13 年（1924）在蘇聯協助下於廣州黃埔成立陸軍軍官學校，蔣中正任校長"
              ]
            ],
            "answer": [
              "ally",
              "whampoa",
              "gov",
              "beifa"
            ],
            "hint": "沿著 1923 → 1924 → 1925 → 1926 排列：聯俄容共 → 黃埔軍校 → 廣州國民政府成立 → 誓師北伐。"
          },
          "seal": "第一枚時光碎片「黃埔北伐」入手！下一站前進 1927–1928 年的南京議事廳，解密北伐途中的「清黨」分裂與東北張學良易幟統一！",
          "nextLabel": "前往南京議事廳追查清黨與統一"
        },
        {
          "id": "nj-unify",
          "label": "解密清黨分裂與東北易幟統一",
          "fragment": "全國歸一",
          "year": "西元 1927–1928 年",
          "place": "上海、武漢、南京與東北",
          "title": "北伐進行到一半為何出現武漢與南京兩個政府？全國最後如何歸於統一？",
          "lead": "南京拱窗議事廳桌上攤著全中國版圖與東北加急電報。依序點選左側的寧漢分裂示意卡、中央的清黨與合併檔案，以及右側的東北歸順電文，拼出統一全貌。",
          "investigation": {
            "media": "nanjing1928Unify",
            "alt": "1928 年南京國民政府大廳長桌，穿中山裝的官員與軍官圍著全中國統一地圖檢視來自東北的電報，35mm 電影實拍情境重建。",
            "caption": "1927–1928 年上海清黨、寧漢合流與東北張學良易幟統一情境重建",
            "points": [
              {
                "clue": "un-split",
                "label": "武漢親共與清黨",
                "x": 18,
                "y": 80
              },
              {
                "clue": "un-merge",
                "label": "寧漢合流再北伐",
                "x": 50,
                "y": 42
              },
              {
                "clue": "un-northeast",
                "label": "張學良東北歸順",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "un-split",
              "title": "左側上海清黨令｜民國 16 年武漢親共，蔣中正於上海「清黨」另立南京國府",
              "excerpt": [
                "zh-Hant",
                "北伐軍攻下長江流域後，民國 16 年（**1927 年**）原國民政府遷往**武漢**，卻被親共人士把持，國共矛盾全面激化。**蔣中正**遂決定在**上海清除黨內的共產黨分子（史稱「清黨」）**，並在**南京另立國民政府**，一時形成武漢（親共）與南京（反共）對峙的局面！",
                "清黨與另立南京國府 · 依課本第 99 頁圖 2-3-4 整理"
              ],
              "note": "看懂圖 2-3-4：1923「容共」是國共第一次合作，1927「清黨」則是國共正式決裂分共的轉折點。",
              "sources": [
                "northernExpedition1928"
              ]
            },
            {
              "id": "un-merge",
              "title": "中央會師照片｜武漢結束與中共合作併入南京，繼續北伐直指華北",
              "excerpt": [
                "zh-Hant",
                "不久之後，武漢國民政府也因內部矛盾決定結束與中國共產黨的合作，宣布**併入南京國民政府**。國民黨完成清黨並重整合流後，隨即**繼續北伐**，突破山東與華北，於 1928 年攻克北京，瓦解北洋軍閥中央政權！",
                "合流再北伐 · 依課本第 99 頁整理"
              ],
              "note": "點選下方 1928 年北伐統一會師歷史照片放大觀察：國民政府正式結束十餘年北洋北京政府時代，政治重心移往南京。",
              "image": {
                "media": "g8dl3Unify",
                "alt": "1928 年北伐進抵華北後蔣中正與各路將領會師合影的歷史黑白照片。",
                "caption": "1928 年北伐統一會師歷史照片（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "northernExpedition1928"
              ]
            },
            {
              "id": "un-northeast",
              "title": "右側奉天易幟電報｜民國 17 年張學良宣布東北歸順，中華民國完成統一",
              "excerpt": [
                "zh-Hant",
                "東北原為奉系軍閥張作霖地盤，1928 年張作霖在退回瀋陽途中遭到日本人炸死（皇姑屯事件）。其子**張學良**繼承東北大權後，頂住日本威脅，於民國 17 年（**1928 年**）底宣布撤下五色旗、改懸青天白日滿地紅國旗（東北易幟），正式**歸順南京國民政府**，中華民國至此**歸於統一**！",
                "東北歸順與統一 · 依課本第 99 頁圖 2-3-5 整理"
              ],
              "note": "記住這個轉折：五色旗（1912–1928）正式謝幕，東北歸順標誌著民國 5–17 年的軍閥割據名義上畫下句點！",
              "sources": [
                "northernExpedition1928"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "民國 16–17 年（1927–1928 年）間，北伐從「寧漢分裂」走向「中華民國歸於統一」，最關鍵的最後一步歷史事件是下列何者？",
            "options": [
              [
                "zhang",
                "國民黨清黨合流並繼續北伐後，東北軍閥張學良於民國 17 年在父親遭日人炸死後宣布歸順南京國民政府"
              ],
              [
                "yuan",
                "袁世凱在民國 17 年發動二次革命並與段祺瑞共同宣布廢除五色旗"
              ],
              [
                "ccp_merge",
                "中國共產黨在民國 17 年與武漢國民政府合併，共同定都北京結束北伐"
              ]
            ],
            "answer": [
              "zhang"
            ],
            "hint": "課本第 99 頁圖 2-3-5：民國 17 年東北軍閥張學良在父親遭日本人炸死後歸順南京國民政府，中華民國至此歸於統一。"
          },
          "seal": "第二枚時光碎片「全國歸一」到手！最後一站走進 1930 年代明亮的南京現代建設部會，檢視「黃金十年」的訓政體制、法幣、關稅自主與交通革新！",
          "nextLabel": "前往南京部會查證黃金十年建設"
        },
        {
          "id": "nj-golden",
          "label": "檢視黃金十年的政治、經濟與交通建設",
          "fragment": "黃金十年",
          "year": "西元 1928–1937 年",
          "place": "南京與全國",
          "title": "「黃金十年」在政治、經濟與交通帶來哪些現代化突破？為何「訓政」卻引發批評？",
          "lead": "陽光灑滿南京財政與鐵道部會的長桌。依序點選左側的《訓政時期約法》與建國三階段圖、中央的 1936 年法幣鈔票與海關稅冊，以及右側的鐵路公路藍圖，驗收十年建設成績單。",
          "investigation": {
            "media": "nanjing1928Golden",
            "alt": "1930 年代南京明亮辦公室內，官員與工程師圍著攤開法幣、海關關稅表與鐵路鋼橋藍圖的木桌工作，窗外蒸汽火車駛過鐵橋，35mm 電影實拍情境重建。",
            "caption": "1928–1937 年黃金十年訓政約法、法幣關稅與交通建設情境重建",
            "points": [
              {
                "clue": "gd-tutelage",
                "label": "軍政訓政憲政",
                "x": 18,
                "y": 42
              },
              {
                "clue": "gd-econ",
                "label": "關稅自主與法幣",
                "x": 50,
                "y": 80
              },
              {
                "clue": "gd-trans",
                "label": "鐵公路與航空網",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "gd-tutelage",
              "title": "左側約法卷宗｜依《建國大綱》由軍政改行「訓政」，以黨治國引發批評",
              "excerpt": [
                "zh-Hant",
                "國民政府依據孫中山《建國大綱》，規劃**軍政（武力掃除軍閥）→ 訓政（訓練人民參政）→ 憲政（依據憲法行政）**三階段。民國 17 年北伐統一後，國民政府由軍政改行**訓政**，頒布**《中華民國訓政時期約法》**，由**中國國民黨代為行使政府職權（以黨領政／以黨治國）**。這種一黨訓政安排雖然力求集中施政，但也壓縮了其他政黨與民權空間，引發許多批評！",
                "政治發展與爭議 · 依課本第 99 頁圖 2-3-6 整理"
              ],
              "note": "記熟三階段分界：軍政（至民 17 北伐完成）→ 訓政（以黨領政）→ 憲政（直到民 36 年公布實施憲法）！",
              "sources": [
                "fabiNote1936"
              ]
            },
            {
              "id": "gd-econ",
              "title": "中央壹圓紙鈔與海關冊｜取消協定關稅收回自主權，發行「法幣」統一幣制",
              "excerpt": [
                "zh-Hant",
                "在經濟建設方面，國民政府透過外交交涉**取消自《南京條約》以來的「協定關稅」**，成功**收回關稅自主權**，大幅增加國家財政收入並保護本土工商業；同時推動幣制改革，統一發行國家法定貨幣**「法幣」**，解決了晚清與軍閥時期銀兩、銀圓與地方雜鈔並存、幣制長期混亂的困局！",
                "經濟改革 · 依課本第 99 頁圖 2-3-7 整理"
              ],
              "note": "點選下方民國 25 年（1936 年）中央銀行壹圓「法幣」真品正反面放大觀察：統一貨幣是現代國家建立全國經濟市場不可或缺的基石。",
              "image": {
                "media": "g8dl3Fabi",
                "alt": "民國 25 年（1936 年）中央銀行發行的壹圓法幣正反面彩色原件照片。",
                "caption": "1936 年中央銀行壹圓法幣原件（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "fabiNote1936"
              ]
            },
            {
              "id": "gd-trans",
              "title": "右側鋼橋藍圖與火車｜廣修鐵路、公路並開辦航空運輸，強化經濟與統治",
              "excerpt": [
                "zh-Hant",
                "在交通建設方面，國民政府在民國 17–26 年間積極修建全國**鐵路與公路**幹線，並首度開辦民用**航空運輸**。四通八達的現代交通網不僅大幅促進區域物資流通與經濟發展，也讓南京中央政府更有效掌握各地行政與軍調，進一步強化國家統治力！",
                "交通建設 · 依課本第 99 頁整理"
              ],
              "note": "十年建設正好在 1937 年（民國 26 年）七七事變爆發時被迫中斷，卻替中國撐過八年抗戰打下了寶貴的財政與交通基礎。",
              "sources": [
                "fabiNote1936"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將「黃金十年」（1928–1937 年）國民政府三大面向建設與其具體內容正確配對",
            "rows": [
              [
                "pol",
                "政治發展（訓政時期）"
              ],
              [
                "eco",
                "經濟建設（關稅與貨幣）"
              ],
              [
                "trn",
                "交通建設（陸空運輸）"
              ]
            ],
            "options": [
              [
                "opt_trn",
                "積極修建鐵路與公路幹線並開辦航空運輸，促進經濟流通且強化中央統治。"
              ],
              [
                "opt_pol",
                "頒布《中華民國訓政時期約法》，由中國國民黨以黨治國代為行使職權，引發許多批評。"
              ],
              [
                "opt_eco",
                "取消協定關稅、收回關稅自主權，並統一發行「法幣」解決長期幣制混亂。"
              ]
            ],
            "answer": [
              "opt_pol",
              "opt_eco",
              "opt_trn"
            ],
            "hint": "政治＝訓政約法以黨治國；經濟＝收回關稅自主權＋發行法幣；交通＝鐵路、公路與航空運輸。"
          },
          "seal": "恭喜集齊〈北伐統一與黃金十年〉三枚時光碎片！整理證據提交調查結論吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站線索寫下結案結論：國民政府如何從 1923 年「聯俄容共」一步步走到 1928 年完成全國統一？隨後 1928–1937 年的「黃金十年」又帶來哪些建設突破與政治爭議？",
        "example": "為掃除割據軍閥，1923 年孫中山主張「聯俄容共」，1924 年在蘇聯協助下創辦廣州黃埔陸軍軍官學校（蔣中正任校長）；1925 年成立廣州國民政府後，蔣中正於 1926 年誓師北伐。1927 年因武漢國民政府遭親共勢力把持，蔣中正在上海清黨另立南京國民政府，後武漢結束容共併入南京繼續北伐；1928 年東北軍閥張學良宣布歸順，中華民國歸於統一。1928–1937 年「黃金十年」期間，國民政府經濟上取消協定關稅收回關稅自主權並發行法幣統一幣制，交通上廣建鐵路公路與開辦航空，大幅推進現代化；政治上則依《建國大綱》進入訓政、頒布《訓政時期約法》，但因由國民黨以黨治國而引發許多批評。",
        "sources": [
          "whampoaAcademy1924",
          "northernExpedition1928",
          "fabiNote1936"
        ]
      }
    },
    {
      "event": "xian-incident",
      "kicker": "八年級下學期・第 3 課｜3-2 十年建設期間的內憂外患",
      "sourceIntro": "八年級東亞史（八下第 3 課）｜十年建設期間的內憂外患：內憂——清黨後中共江西建政權、1930–1934 國軍圍剿與中共二萬五千里長征抵陝北；外患——1929 世界經濟危機與日本軍國主義高漲、1931 九一八事變日占東北、1932 扶植溥儀於長春立滿洲國；1936 年 12 月西安事變（先安內後攘外 vs 停止內戰一致抗日、《中央日報》vs《西北文化日報》立場對照、停止剿共與抗日共識）。",
      "title": "內憂外患與西安事變",
      "checked": "2026-12-04",
      "poster": [
        "xianIncidentOpening",
        "xianIncidentTranscript",
        "1936 年 12 月大雪紛飛的古城西安鐘樓街頭，報童高舉緊急號外奔跑、軍車駛過灰磚城牆，35mm 電影實拍情境重建。",
        "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"
      ],
      "subtitle": "面對中共擴張與日本侵華的雙重夾擊，「先安內後攘外」為何在西安迎來戲劇性逆轉？",
      "era": "1929–1936 年",
      "scene": "1929–1936 年｜西南長征山道・瀋陽九一八鐵軌・西安議事室",
      "opening": "正當南京國民政府在 1930 年代埋首「黃金十年」建設時，兩股巨大危機卻同時夾擊而來！**內憂**方面，國民黨清黨後中國共產黨在江西山區建立政權，國軍屢次圍剿迫使中共展開「二萬五千里長征」撤往陝北；**外患**方面，1929 年世界經濟大恐慌重創日本，助長其軍國主義，1931 年「九一八事變」一舉強占全東北並扶植溥儀建立「滿洲國」！究竟該「先安內後攘外」還是「停止內戰，一致抗日」？1936 年 12 月，張學良在西安扣押蔣中正，引爆扭轉現代中國命運的**西安事變**！立刻出發查證三站史料。",
      "bridge": "緊扣八下第 3 課 3-2 提問「日本為何出現軍國主義？」、想一想（南京《中央日報》vs 西安《西北文化日報》）、學習會考〈先剿共還是先抗日？〉與課後閱讀〈張學良與西安事變〉！",
      "method": "比對不同政治立場報紙標題與史料比喻，分析 1930 年代內政與外交抉擇如何牽動戰局",
      "insight": "黃金十年期間面臨內憂外患。內憂：清黨後中共在江西瑞金一帶建立政權，1930 年起國民政府多次圍剿，迫使中共於 1934 年撤離江西、1935 年抵達陝西北部（延安一帶），史稱「二萬五千里長征」。外患：1929 年世界經濟危機重創日本，日本企圖以軍事擴張掠奪資源，軍國主義高漲；1931 年 9 月 18 日日軍藉口瀋陽郊外鐵路被炸攻打瀋陽（九一八事變），占領全東北，1932 年扶植溥儀於長春建立「滿洲國」。蔣中正視中共為「心腹之患」、日本為「皮膚瘡毒」，採「先安內後攘外」策略；但在民眾反日高漲、蘇聯與中共鼓吹「停止內戰，一致抗日」下，奉命剿共的張學良於 1936 年 12 月 12 日在西安兵諫扣押蔣中正（西安事變）。事變後南京《中央日報》斥為叛變、西安《西北文化日報》呼應一致抗日；最終國民政府停止剿共，中共轉危為安，全國凝聚一致抗日共識，卻也讓日本深感憂慮而加緊全面侵華。",
      "cue": "先翻越 1934–1935 年濃霧籠罩的西南峻嶺，查證清黨後國共十年剿共與「二萬五千里長征」的空間路線。",
      "steps": [
        {
          "id": "xi-longmarch",
          "label": "追查江西圍剿與二萬五千里長征",
          "fragment": "內憂長征",
          "year": "西元 1930–1935 年",
          "place": "江西山區至陝西北部",
          "title": "國民黨清黨後中共勢力如何轉移？「二萬五千里長征」從哪裡撤往哪裡？",
          "lead": "霧氣盤踞在西南險峻山脊。依序點選左側的江西瑞金檔案、中央的紅軍行軍隊伍與陝北歷史照，以及右側的「先安內後攘外」比喻史料，理解內憂的由來。",
          "investigation": {
            "media": "xianIncidentLongmarch",
            "alt": "1935 年中國西南濃霧懸崖山道上，身著灰布軍服背著斗笠步槍的紅軍隊伍艱難長途行軍，35mm 電影實拍情境重建。",
            "caption": "1930–1935 年江西圍剿與中共二萬五千里長征撤至陝北情境重建",
            "points": [
              {
                "clue": "lm-jiangxi",
                "label": "江西建政與圍剿",
                "x": 18,
                "y": 42
              },
              {
                "clue": "lm-yanan",
                "label": "長征撤抵陝北",
                "x": 50,
                "y": 80
              },
              {
                "clue": "lm-policy",
                "label": "心腹之患與安內",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "lm-jiangxi",
              "title": "左側江西瑞金檔案｜清黨後中共在江西建政權，民國 19 年起國軍多次圍剿",
              "excerpt": [
                "zh-Hant",
                "1927 年國民黨清黨反共後，中國共產黨轉入農村發展，在**江西山區（瑞金一帶）**建立武裝割據政權並不斷擴張勢力。自民國 19 年（**1930 年**）起，南京國民政府視其為內部重大威脅，先後多次派大軍展開「圍剿」行動。",
                "江西圍剿 · 依課本第 100 頁圖 2-3-8 整理"
              ],
              "note": "對照課本第 100 頁地圖 2-3-8：起點在東南方的「江西瑞金」，切記不要跟起點終點顛倒！",
              "sources": [
                "redArmyYanan1936"
              ]
            },
            {
              "id": "lm-yanan",
              "title": "中央陝北將領照｜民國 23 年撤離江西、次年抵陝北，即「二萬五千里長征」",
              "excerpt": [
                "zh-Hant",
                "在國軍第五次重兵圍剿壓力下，中共被迫於民國 23 年（**1934 年**）放棄江西根據地突圍西撤，途經貴州遵義、四川毛兒蓋等崎嶇山川，歷經慘重折損後於次年民國 24 年（**1935 年**）抵達**陝西北部（吳起鎮、延安一帶）**，這段大撤退即中共所稱的**「二萬五千里長征」**。",
                "二萬五千里長征 · 依課本第 100 頁整理"
              ],
              "note": "點選下方 1936 年抵達陝北後的紅軍將領真實歷史照片放大觀察：原本實力大減的中共在陝北落腳，即將迎來關鍵轉機。",
              "image": {
                "media": "g8dl3Longmarch",
                "alt": "1936 年二萬五千里長征結束抵達陝西北部後，紅軍將領在大樹前合影的歷史黑白照片。",
                "caption": "1936 年抵達陝北之紅軍將領歷史照片（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "redArmyYanan1936"
              ]
            },
            {
              "id": "lm-policy",
              "title": "右側作戰訓令｜視中共為「心腹之患」、日本為「皮膚瘡毒」，採「先安內後攘外」",
              "excerpt": [
                "zh-Hant",
                "面對中共擴張與日本侵略雙重夾擊，蔣中正認為「日本人侵略是外來的，像皮膚上漸漸潰爛的瘡毒；中共搗亂是內發的，像內臟有了毛病，是**心腹之患**」，因此決定採取**「先安內後攘外」**策略——主張先集中兵力消滅中共，再對付日本侵略，卻也因此激起愈來愈多不滿內戰、渴望立刻抗日的民意聲浪！",
                "先安內後攘外 · 依課本第 101–102 頁學習會考資料整理"
              ],
              "note": "超常考史料判讀！看到「皮膚瘡毒（日本）vs 內臟心腹之患（中共）」，立刻就能鎖定這是十年建設期間國民政府的「先安內後攘外」策略！",
              "sources": [
                "redArmyYanan1936"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "1930 年代一則史料寫道：「外來侵略如同皮膚漸漸潰爛的瘡毒，內部動亂則是內臟毛病、心腹之患；若內疾不除，外來毛病就算醫好也無濟於事。」這段話最貼切反映當時國民政府哪一時期與策略？",
            "options": [
              [
                "an_nei",
                "十年建設期間面對中共擴張與日本侵略，國民政府採取「先安內後攘外」策略"
              ],
              [
                "ally_ccp",
                "1923 年孫中山推動「聯俄容共」、與蘇聯合作籌辦黃埔軍校的策略"
              ],
              [
                "postwar",
                "1945 年日本投降後，美國馬歇爾來華調停並立即展開行憲的政策"
              ]
            ],
            "answer": [
              "an_nei"
            ],
            "hint": "對應課本第 102 頁學習會考：十年建設（1928–1937）期間同時面臨日本占東北（外患）與中共擴張（內憂），國民政府採取「先安內後攘外」。"
          },
          "seal": "第一枚時光碎片「內憂長征」入手！下一站跳到 1931 年 9 月 18 日寒氣逼人的瀋陽郊外鐵軌，查證日本軍國主義崛起與九一八事變、滿洲國的真相！",
          "nextLabel": "前往 1931 年瀋陽查證九一八事變"
        },
        {
          "id": "xi-mukden",
          "label": "追查日本軍國主義、九一八與滿洲國",
          "fragment": "九一八危機",
          "year": "西元 1929–1932 年",
          "place": "日本與中國東北（瀋陽・長春）",
          "title": "日本為何在 1930 年代走向軍國主義？「九一八事變」如何讓東北落入日軍手中？",
          "lead": "探照燈照亮瀋陽郊外扭曲的鐵軌。依序點選左側的 1929 經濟大恐慌與軍國主義檔案、中央的九一八鐵路現場照片，以及右側的長春「滿洲國」溥儀資料，揭露侵略步驟。",
          "investigation": {
            "media": "xianIncidentMukden",
            "alt": "1931 年 9 月 18 日秋夜瀋陽郊外受損鐵軌，探照燈刺破寒霧，外軍沿灰磚車站推進，35mm 電影實拍情境重建。",
            "caption": "1929 經濟大恐慌、1931 九一八事變與 1932 滿洲國情境重建",
            "points": [
              {
                "clue": "mk-crisis",
                "label": "大恐慌軍國主義",
                "x": 18,
                "y": 80
              },
              {
                "clue": "mk-918",
                "label": "1931 九一八事變",
                "x": 50,
                "y": 42
              },
              {
                "clue": "mk-manchukuo",
                "label": "扶植溥儀滿洲國",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "mk-crisis",
              "title": "左側經濟報表｜1929 年世界經濟大恐慌重創日本，刺激軍國主義高漲",
              "excerpt": [
                "zh-Hant",
                "日本自明治維新後國力迅速成長，1894 甲午戰爭已奪取臺灣並介入朝鮮。西元 **1929 年**，**世界性經濟危機（經濟大恐慌）**爆發，嚴重衝擊高度仰賴外貿的日本經濟與社會。為轉移國內危機並搶奪礦產糧食資源，日本**軍國主義**（利用強大軍事力量向外擴張以獲取國家利益或建立霸權）迅速高漲，資源豐富的鄰國中國成為首要目標！",
                "日本軍國主義成因 · 依課本第 100 頁提問與充電站整理"
              ],
              "note": "回答課本第 100 頁核心提問「日本為何出現軍國主義？」：1929 年世界經濟危機重創日本，促使其想藉武力對外擴張掠奪資源！",
              "sources": [
                "mukdenRailway1931"
              ]
            },
            {
              "id": "mk-918",
              "title": "中央鐵路現場照｜民國 20 年 9 月 18 日「九一八事變」，日軍占領全東北",
              "excerpt": [
                "zh-Hant",
                "民國 20 年（**1931 年**）**9 月 18 日**，日本關東軍自導自演，指稱中國人炸毀瀋陽郊外（柳條湖）一段南滿鐵路，隨即以此為藉口猛烈攻打瀋陽，史稱**「九一八事變」**。當時國民政府顧忌實力與內憂、忍耐等待國際聯盟裁決，東北軍未能全力抵抗，不久日本便占領**全中國東北**！",
                "九一八事變 · 依課本第 100、114 頁整理"
              ],
              "note": "點選下方 1931 年 9 月瀋陽柳條湖鐵路爆炸現場調查真實歷史照片放大觀察：一段被炸的鐵軌，竟成了日本吞併整個東北的侵略藉口。",
              "image": {
                "media": "g8dl3Mukden",
                "alt": "1931 年 9 月九一八事變後人員站在瀋陽郊外柳條湖受損鐵軌旁勘查的歷史黑白照片。",
                "caption": "1931 年九一八事變瀋陽鐵路破壞現場歷史照（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "mukdenRailway1931"
              ]
            },
            {
              "id": "mk-manchukuo",
              "title": "右側長春公報｜民國 21 年（1932）日本扶植清廢帝溥儀建立傀儡「滿洲國」",
              "excerpt": [
                "zh-Hant",
                "占領東北的次年（民國 21 年，**1932 年**），日本為掩飾赤裸裸的侵略並長期控制東北資源，特別扶植已退位的末代清帝**溥儀**為傀儡皇帝，在**長春**成立**「滿洲國」**，並以此為跳板不斷向華北滲透，擴大對中國的侵略！",
                "滿洲國成立 · 依課本第 100 頁圖 2-3-10 整理"
              ],
              "note": "把時間與地點記牢：1931 九一八事變攻「瀋陽」占東北 → 1932 扶植「溥儀」於「長春」立「滿洲國」！",
              "sources": [
                "mukdenRailway1931"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "依時間與因果先後，將日本軍國主義崛起並侵占中國東北的四個關鍵事件排回正確順序",
            "options": [
              [
                "mukden",
                "1931 年 9 月 18 日日軍藉口瀋陽郊外鐵路被炸發動九一八事變，占領全東北"
              ],
              [
                "manchukuo",
                "1932 年日本扶植清廢帝溥儀在長春成立傀儡政權「滿洲國」，擴大侵華"
              ],
              [
                "depression",
                "1929 年爆發世界性經濟危機，嚴重衝擊日本社會與經濟"
              ],
              [
                "militarism",
                "日本企圖藉由武力向外擴張掠奪資源，國內軍國主義急遽高漲"
              ]
            ],
            "answer": [
              "depression",
              "militarism",
              "mukden",
              "manchukuo"
            ],
            "hint": "沿因果軸排：1929 世界經濟危機 → 軍國主義高漲 → 1931 九一八事變占東北 → 1932 扶植溥儀立滿洲國。"
          },
          "seal": "第二枚時光碎片「九一八危機」到手！最後一站衝入 1936 年 12 月寒冬的西安石室，比對兩份立場截然相反的頭版報紙，解密「西安事變」如何改寫中國命運！",
          "nextLabel": "前往 1936 年西安解密西安事變"
        },
        {
          "id": "xi-xian",
          "label": "比對兩報立場，解密西安事變轉折",
          "fragment": "一致抗日",
          "year": "西元 1936 年 12 月",
          "place": "陝西西安",
          "title": "張學良為何發動西安事變？南京與西安兩家報社的報導為何南轅北轍？",
          "lead": "西安公館長桌上並排攤開著兩份 1936 年 12 月的報紙。依序點選左側的《中央日報》與《西北文化日報》對照、中央的《大公報》公開信原版，以及右側的停止剿共與抗日結果。",
          "investigation": {
            "media": "xianIncidentDebate",
            "alt": "1936 年 12 月西安石牆司令室內，火爐旁長桌並陳南京《中央日報》與西安《西北文化日報》，穿軍大衣將官激辯抗日大局，35mm 電影實拍情境重建。",
            "caption": "1936 年 12 月西安事變、兩報頭版立場對比與停止剿共轉折情境重建",
            "points": [
              {
                "clue": "xn-papers",
                "label": "兩報標題立場",
                "x": 18,
                "y": 42
              },
              {
                "clue": "xn-cause",
                "label": "張學良兵諫始末",
                "x": 50,
                "y": 80
              },
              {
                "clue": "xn-impact",
                "label": "停止剿共與影響",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "xn-papers",
              "title": "左側兩份頭版報紙｜南京《中央日報》斥「叛變」 vs 西安《西北文化日報》喊「救國」",
              "excerpt": [
                "zh-Hant",
                "民國 25 年（1936 年）12 月西安事變爆發，兩家報紙標題截然相反：南京**《中央日報》**大書「張學良舉部叛變！國府下令奪職嚴辦」，反映**中國國民黨**原本堅持「先安內後攘外」與法紀的立場；西安**《西北文化日報》**則寫「爭取中華民族生存，張楊昨發動對蔣兵諫，通電全國發表救國主張」，符合當時**中國共產黨**鼓吹「停止內戰，一致抗日」的訴求！",
                "報紙立場判讀 · 依課本第 101 頁想一想圖 2-3-12、2-3-13 整理"
              ],
              "note": "史料判讀必學技巧：同一天發生的同一個事件，因雙方對國民政府「先安內後攘外」策略看法不同，報紙用語一個叫「叛變」、一個叫「兵諫救國」！",
              "sources": [
                "takungpaoXian1936"
              ]
            },
            {
              "id": "xn-cause",
              "title": "中央《大公報》原版社評｜家鄉東北淪陷，張學良扣押蔣中正兵諫抗日",
              "excerpt": [
                "zh-Hant",
                "隨著日軍步步進逼華北，蘇聯亦擔憂日本威脅遠東，指示中共於 1935 年呼籲「抗日民族統一戰線」。家鄉東北早已淪陷、奉命率東北軍前往陝西剿共的**張學良**深感「東北軍不該打內戰、應打回老家抗日」，多方勸諫無效後，於 **1936 年 12 月 12 日**在西安扣押前來督戰的蔣中正（**西安事變**），要求停止剿共、領導全民抗日。12 月 26 日張學良擔心引發新內戰而釋放蔣中正並伴飛回南京，隨後遭長期軟禁。",
                "西安事變始末 · 依課本第 101、103 頁課後閱讀整理"
              ],
              "note": "點選下方 1936 年 12 月 18 日《大公報》真實社評〈給西安軍界的公開信〉原版放大細讀：當年全中國都在屏息關注這 14 天會不會把國家推向更大內戰！",
              "image": {
                "media": "g8dl3Xian",
                "alt": "1936 年 12 月 18 日《大公報》社評〈給西安軍界的公開信〉原版中文報紙掃描影像。",
                "caption": "1936 年 12 月《大公報》西安事變社評原版（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "takungpaoXian1936"
              ]
            },
            {
              "id": "xn-impact",
              "title": "右側大事記軸線｜停止剿共讓中共轉危為安，一致抗日卻促日本加緊侵華",
              "excerpt": [
                "zh-Hant",
                "西安事變產生兩大深遠影響：(1) 國民政府自此**停止剿共**，原本困守陝北的**中共局勢轉危為安**，開啟國共第二次合作（聯共抗日）；(2) **「一致抗日」成為全國共識**、中國內部紛爭漸息。然而日本眼見中國走向團結抗日深感憂慮，反而決定**加緊全面侵略中國**，七個月後便引爆七七盧溝橋事變！",
                "事變雙重影響 · 依課本第 101 頁圖 2-3-14 整理"
              ],
              "note": "記住課本第 101 頁完整軸線：容共（民 12）→ 清黨（民 16）→ 剿共（民 19–25）→ 西安事變（民 25）→ 聯共抗日（民 26）！",
              "sources": [
                "takungpaoXian1936"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "對照課本第 101 頁「想一想」與 3-2 課文，將西安事變中的三方立場與報導／行動正確配對",
            "rows": [
              [
                "central",
                "南京《中央日報》標題「張學良舉部叛變！國府下令奪職嚴辦」"
              ],
              [
                "northwest",
                "西安《西北文化日報》標題「張楊發動兵諫、救國主張」"
              ],
              [
                "japan",
                "見證西安事變後中國停止剿共、一致抗日成共識的日本"
              ]
            ],
            "options": [
              [
                "opt_japan",
                "深感中國內部團結將阻礙其擴張，反而加緊對中國的全面軍事侵略。"
              ],
              [
                "opt_central",
                "反映中國國民黨原堅持「先安內後攘外」與維護政府法紀的政治立場。"
              ],
              [
                "opt_northwest",
                "較符合中國共產黨當時鼓吹「停止內戰，一致抗日」的政治訴求。"
              ]
            ],
            "answer": [
              "opt_central",
              "opt_northwest",
              "opt_japan"
            ],
            "hint": "中央日報＝中國國民黨立場；西北文化日報＝符合中共停止內戰一致抗日訴求；日本＝深感憂慮反而加緊侵華。"
          },
          "seal": "恭喜集齊〈內憂外患與西安事變〉三枚時光碎片！也完成了八下第 3 課全部兩座密室！整理證據提交結論吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：1930 年代國民政府同時面臨哪些「內憂」與「外患」？「先安內後攘外」的爭議如何演變成 1936 年的西安事變，又如何改變國共局勢與日本侵華腳步？",
        "example": "黃金十年期間，國民政府同時承受嚴重內憂與外患。內憂方面，清黨後中共在江西建政權，1930–1934 年國軍多次圍剿迫使中共「二萬五千里長征」撤至陝西北部；外患方面，1929 年世界經濟大恐慌重創日本並刺激軍國主義高漲，1931 年日本發動九一八事變占領全東北，1932 年扶植溥儀在長春成立「滿洲國」。蔣中正原本採取「先安內後攘外」策略，但在反日情緒高漲與中共鼓吹「停止內戰，一致抗日」下，奉命剿共的張學良於 1936 年 12 月發動西安事變扣押蔣中正兵諫。事變後國民政府停止剿共使中共轉危為安，全國凝聚一致抗日共識，卻也促使深感憂慮的日本加速在 1937 年發動全面侵華。",
        "sources": [
          "redArmyYanan1936",
          "mukdenRailway1931",
          "takungpaoXian1936"
        ]
      }
    },
    {
      "event": "marco-polo-bridge",
      "kicker": "八年級下學期・第 4 課｜4-1 中日戰爭",
      "sourceIntro": "八年級東亞史（八下第 4 課）｜中日戰爭與二戰亞洲戰場：1937/7/7 七七事變（盧溝橋事變）、日軍速戰速決進攻上海、中國以空間換取時間遷都重慶與故宮文物南遷、1937/12 南京大屠殺；1941/12 美國石油禁運與珍珠港事變引爆太平洋戰爭（與二戰合流）、1943 美英平等新約與開羅會議（東北臺澎歸還）、1945 雅爾達會議犧牲中國東北、1945/8 廣島長崎原子彈與日本無條件投降；戰火下的人民（平民死傷、輻射、饑荒、苦力慰安婦、高砂義勇隊、東南亞占領與戰時物資管制）。",
      "title": "中日戰爭與二戰亞洲戰場",
      "checked": "2026-12-04",
      "poster": [
        "marcoPoloOpening",
        "marcoPoloTranscript",
        "1937 年 7 月 7 日黎明薄霧中的北平盧溝橋石獅欄杆，中國守軍握緊步槍戒備遠方火光，35mm 電影實拍情境重建。",
        "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"
      ],
      "subtitle": "盧溝橋的槍聲如何演變成八年抗戰與二戰亞洲戰場？戰火下的平民又承受了什麼苦難？",
      "era": "1937–1945 年",
      "scene": "1937–1945 年｜長江遷都碼頭・開羅外交長廳・戰時平民防空站",
      "opening": "1937 年 7 月 7 日，日軍在北平近郊盧溝橋演習，藉口士兵失蹤要求進入宛平城搜查，遭中國守軍拒絕後引爆**七七事變**，長達八年的中日戰爭全面開打！面對企圖「速戰速決」並製造南京大屠殺的日軍，中國以**「以空間換取時間」**策略遷都重慶苦撐四年獨自抗戰，直到 1941 年日本偷襲珍珠港，中日戰爭才正式與第二次世界大戰合流！從 1943 年廢除百年不平等條約與開羅會議，到 1945 年犧牲中國的雅爾達會議與廣島長崎原爆終戰，這場浩劫更讓無數東亞平民、婦女、勞工成為戰火下的犧牲品。走進三站現場，親手檢視這段沉重歷史！",
      "bridge": "緊扣八下第 4 課 4-1 全節、圖 2-4-4 中日戰爭形勢圖、學習會考〈中日戰爭的歷程〉與課後閱讀〈日本南進擴張與戰時措施〉！",
      "method": "區分中國「獨自抗日（1937–1941）」與「與盟國共同作戰（1941–1945）」兩階段，並從國家戰略走進平民視角",
      "insight": "1937 年 7 月 7 日七七事變（盧溝橋事變）爆發，中日全面開戰。日軍進攻上海企圖「速戰速決」，中國採「以空間換取時間」策略於 11 月遷都重慶（政府機關、大學與北京故宮文物紛紛西遷），12 月日軍攻陷南京製造「南京大屠殺」，反而堅定抗日意志。日本積極南進威脅歐美東南亞殖民地，遭美國石油禁運後，於 1941 年 12 月偷襲夏威夷珍珠港（珍珠港事變），引爆太平洋戰爭，中國對日宣戰使中日戰爭成為二戰一環。1943 年美英與中華民國簽訂平等新約（廢除百年不平等條約），中、美、英召開「開羅會議」聲明戰後歸還東北、臺灣、澎湖；1945 年美、英、蘇「雅爾達會議」中，美國為爭取蘇聯對日宣戰卻犧牲中國，同意蘇聯取得中國東北諸多權益。1945 年 8 月美軍在廣島、長崎投下原子彈，日本宣布無條件投降。戰爭中平民死傷甚至超過軍隊，除原爆輻射、空襲與饑荒外，日軍於占領區徵調物資、苦力與逼迫婦女充當慰安婦（臺灣亦徵召高砂義勇隊與臺籍慰安婦），日本國內亦因物資枯竭連動物園都實施「猛獸處分」，顯示戰爭對侵略者與被侵略者都造成毀滅性傷害。",
      "cue": "先踏上 1937 年秋暮色中的長江碼頭，從盧溝橋歷史照、故宮文物裝箱南遷與南京大屠殺檔案，讀懂抗戰初期的苦撐策略。",
      "steps": [
        {
          "id": "mp-war",
          "label": "追查七七事變、遷都重慶與南京大屠殺",
          "fragment": "空間換時",
          "year": "西元 1937 年 7–12 月",
          "place": "北平盧溝橋・上海・南京・重慶",
          "title": "七七事變如何引爆全面戰爭？中國為何採「以空間換取時間」遷都重慶？",
          "lead": "長江石階碼頭點起提燈，數百箱國寶與公文正連夜裝船西運。依序點選左側的盧溝橋守軍歷史照、中央的故宮文物與重慶西遷木箱，以及右側的南京大屠殺見證，還原 1937 年的關鍵半年。",
          "investigation": {
            "media": "marcoPoloWar",
            "alt": "1937 年秋薄霧長江碼頭，學者、學生與官員連夜提燈將編號的故宮文物木箱搬上西遷重慶的江船，35mm 電影實拍情境重建。",
            "caption": "1937 年七七事變、上海淞滬戰、遷都重慶與南京大屠殺情境重建",
            "points": [
              {
                "clue": "mw-77",
                "label": "七七盧溝橋事變",
                "x": 18,
                "y": 42
              },
              {
                "clue": "mw-chongqing",
                "label": "空間換時間遷都",
                "x": 50,
                "y": 80
              },
              {
                "clue": "mw-nanjing",
                "label": "12 月南京大屠殺",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "mw-77",
              "title": "左側盧溝橋守軍照｜民國 26 年 7 月 7 日七七事變，揭開八年抗戰序幕",
              "excerpt": [
                "zh-Hant",
                "民國 26 年（**1937 年**）**7 月 7 日**，日軍在河北省宛平縣北平近郊**盧溝橋**附近演習，藉口一名士兵失蹤要求強行入城搜查，遭中國守軍拒絕，雙方遂爆發激烈武裝衝突，史稱**「七七事變」（又稱盧溝橋事變）**，中日八年全面戰爭正式爆發！",
                "七七事變 · 依課本第 106 頁圖 2-4-1 與充電站整理"
              ],
              "note": "點選下方 1937 年 7 月中國第二十九軍士兵在盧溝橋石獅旁伏擊反抗的真實歷史照片放大觀察：此後四年，中國都在沒有大國並肩作戰下獨自苦撐！",
              "image": {
                "media": "g8dl4Bridge",
                "alt": "1937 年 7 月中國第二十九軍守軍在盧溝橋雕花石獅欄杆後架槍反擊的歷史黑白照片。",
                "caption": "1937 年二十九軍盧溝橋抗日歷史照片（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "lugouBridge1937"
              ]
            },
            {
              "id": "mw-chongqing",
              "title": "中央裝箱國寶與檔案｜日軍求「速戰速決」，中國「以空間換取時間」遷都重慶",
              "excerpt": [
                "zh-Hant",
                "開戰初期日軍於 8 月大舉進攻**上海**，企圖靠精良裝備**「速戰速決」**逼降中國。面對強敵，國民政府善用中國廣大腹地，採取**「以空間換取時間」**的長期消耗戰略，於民國 26 年 11 月宣布**遷都重慶**；政府機關、大學師生與**北京故宮珍貴文物**紛紛裝箱長途西遷，在西南大後方堅持抗戰！",
                "遷都重慶 · 依課本第 106–107 頁圖 2-4-2、2-4-3 整理"
              ],
              "note": "對比雙方戰略：日本島國資源有限想「速戰速決」，中國以縱深腹地「以空間換取時間」把日軍拖進泥淖！",
              "sources": [
                "lugouBridge1937"
              ]
            },
            {
              "id": "mw-nanjing",
              "title": "右側 1937 年 12 月電報｜日軍攻入南京製造「南京大屠殺」，反令抗日更堅定",
              "excerpt": [
                "zh-Hant",
                "民國 26 年（1937 年）**12 月**，日軍攻陷國民政府原首都南京，展開震驚世界的大規模殘殺無辜軍民暴行，日本報紙甚至公然刊登軍官「殺人比賽」報導，史稱**「南京大屠殺」**。慘無人道的暴行並未屈服中國，反而讓全國軍民的**抗日意志更加堅定**！",
                "南京大屠殺 · 依課本第 106–107 頁圖 2-4-5 整理"
              ],
              "note": "記清楚 1937 年下半年關鍵節奏：7 月七七事變 → 8 月日軍攻上海 → 11 月遷都重慶 → 12 月南京大屠殺。",
              "sources": [
                "lugouBridge1937"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "1937 年中日全面開戰後，日軍進攻上海企圖「速戰速決」。當時國民政府採取了哪一項長期抗戰策略來化解日軍優勢？",
            "options": [
              [
                "space",
                "採取「以空間換取時間」策略，將中央政府遷都內陸重慶，政府機關、大學與故宮文物紛紛西遷堅持長期抗戰"
              ],
              [
                "surrender",
                "立刻在 1937 年底向日本投降並將長江以北併入滿洲國以換取停火"
              ],
              [
                "navy",
                "在 1937 年底發動大規模海軍登陸東京，直接迫使日本於三個月內無條件投降"
              ]
            ],
            "answer": [
              "space"
            ],
            "hint": "課本第 106 頁：日軍企圖「速戰速決」，中國則採「以空間換取時間」策略，遷都重慶持續抗戰。"
          },
          "seal": "第一枚時光碎片「空間換時」入手！下一站飛往 1943 年陽光燦爛的開羅外交會議室，追查珍珠港事變如何讓抗戰與二戰合流，以及開羅與雅爾達兩場會議的天壤之別！",
          "nextLabel": "前往開羅會議室查證二戰合流與外交"
        },
        {
          "id": "mp-allies",
          "label": "解密珍珠港、開羅與雅爾達會議",
          "fragment": "同盟終戰",
          "year": "西元 1941–1945 年",
          "place": "珍珠港・開羅・雅爾達・廣島長崎",
          "title": "中日戰爭何時成為二戰一環？開羅會議與雅爾達會議對中國的影響有何截然不同？",
          "lead": "開羅外交長桌上攤開著太平洋與東亞戰區地圖。依序點選左側的珍珠港事變戰報、中央的 1943 開羅會議歷史照與平等新約，以及右側的 1945 雅爾達密約與原爆終戰電文。",
          "investigation": {
            "media": "marcoPoloAllies",
            "alt": "1943 年開羅陽光別墅會議室內，同盟國代表圍著攤開東亞與太平洋地圖的橡木桌商議戰局與戰後安排，35mm 電影實拍情境重建。",
            "caption": "1941 珍珠港事變、1943 開羅會議、1945 雅爾達會議與終戰情境重建",
            "points": [
              {
                "clue": "al-pearl",
                "label": "珍珠港與二戰合流",
                "x": 18,
                "y": 80
              },
              {
                "clue": "al-cairo",
                "label": "平等新約與開羅",
                "x": 50,
                "y": 42
              },
              {
                "clue": "al-yalta",
                "label": "雅爾達與原爆終戰",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "al-pearl",
              "title": "左側太平洋戰報｜美國石油禁運 → 1941 年 12 月珍珠港事變，中日戰爭與二戰合流",
              "excerpt": [
                "zh-Hant",
                "日本積極推行「南進政策」（視臺灣為南進補給基地），掠奪東南亞石油與橡膠，威脅歐美在東南亞與大洋洲殖民地，**美國便對日本實施石油禁運**。日本遂於民國 30 年（**1941 年**）**12 月**突襲夏威夷美軍基地（**珍珠港事變**），美日正式宣戰引爆**太平洋戰爭**；中國隨即也正式對日宣戰，**中日戰爭自此與第二次世界大戰合流**，中華民國開始與盟國並肩作戰！",
                "太平洋戰爭合流 · 依課本第 107 頁圖 2-4-6 整理"
              ],
              "note": "分清時間點：1937–1941 年是「中華民國獨自抗日」；1941 年 12 月珍珠港事變起才進入「與盟國共同作戰」！",
              "sources": [
                "cairoConference1943"
              ]
            },
            {
              "id": "al-cairo",
              "title": "中央開羅會議照｜民國 32 年簽平等新約解百年束縛，開羅聲明歸還東北臺澎",
              "excerpt": [
                "zh-Hant",
                "民國 32 年（**1943 年**），隨著中國成為反法西斯重要盟友，**美、英與中華民國簽訂平等新約**，自鴉片戰爭《南京條約》以來長達**百年的不平等條約束縛終告解除**！同年中（蔣中正）、美（羅斯福）、英（邱吉爾）三國領袖在埃及召開**開羅會議**，聲明戰後日本應將**東北、臺灣、澎湖**等地歸還中華民國。",
                "開羅會議與平等新約 · 依課本第 108 頁圖 2-4-7 整理"
              ],
              "note": "點選下方 1943 年開羅會議中、美、英三國領袖（蔣中正、羅斯福、邱吉爾）真實歷史合影放大觀察：這是近代中國國際地位攀上高峰的重要時刻。",
              "image": {
                "media": "g8dl4Cairo",
                "alt": "1943 年 11 月開羅會議期間，中華民國蔣中正、美國羅斯福、英國邱吉爾三國領袖並肩坐於庭院的歷史黑白合影。",
                "caption": "1943 年開羅會議三國領袖合影（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "cairoConference1943"
              ]
            },
            {
              "id": "al-yalta",
              "title": "右側雅爾達密約與終戰電報｜雅爾達犧牲中國東北權益，1945/8 兩顆原子彈終戰",
              "excerpt": [
                "zh-Hant",
                "然而民國 34 年（**1945 年**）初，美（羅斯福）、英（邱吉爾）、蘇（史達林）召開**雅爾達會議**（中國未獲邀參與），美國為爭取蘇聯盡快對日宣戰以減少美軍傷亡，竟在密約中**犧牲中國主權**，同意蘇聯取得**中國東北**等地諸多權益（直接助長日後中共在東北擴張）！同年 **8 月**，美軍先後在日本**廣島與長崎投下原子彈**，日本宣布**無條件投降**，第二次世界大戰與中日八年抗戰正式結束。",
                "雅爾達會議與終戰 · 依課本第 108 頁圖 2-4-8、2-4-9 整理"
              ],
              "note": "考場必比雙會議：1943 **開羅會議**（中、美、英）＝歸還東北、臺灣、澎湖；1945 **雅爾達會議**（美、英、蘇，沒邀中國）＝為拉蘇聯對日宣戰而犧牲中國東北主權！",
              "sources": [
                "cairoConference1943"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "對照課本第 112 頁學習會考〈中日戰爭的歷程〉，將五件橫跨民國 20–34 年的關鍵史事依發生先後正確排列",
            "options": [
              [
                "cairo",
                "中、美、英三國領袖召開開羅會議，聲明戰後歸還東北、臺灣與澎湖"
              ],
              [
                "mukden",
                "日本關東軍在瀋陽附近製造爆炸，發動九一八事變侵占東北"
              ],
              [
                "yalta",
                "美、英、蘇舉行雅爾達會議，犧牲中國東北權益以換取蘇聯對日宣戰"
              ],
              [
                "pearl",
                "日本偷襲夏威夷珍珠港美軍基地，引爆太平洋戰爭"
              ],
              [
                "lugou",
                "日軍在北平近郊盧溝橋與中國軍隊衝突，引爆七七事變全面抗戰"
              ]
            ],
            "answer": [
              "mukden",
              "lugou",
              "pearl",
              "cairo",
              "yalta"
            ],
            "hint": "記準五個年份：1931 九一八 → 1937 七七盧溝橋 → 1941 珍珠港 → 1943 開羅會議 → 1945 雅爾達會議！"
          },
          "seal": "第二枚時光碎片「同盟終戰」到手！最後一站走進 1944–1945 年戰火下的平民街道與廣島和平紀念碑，記住戰爭對普通人民與生命的沉痛代價。",
          "nextLabel": "走進戰火下的東亞平民現場"
        },
        {
          "id": "mp-people",
          "label": "傾聽戰火下東亞人民的真實遭遇",
          "fragment": "和平警鐘",
          "year": "西元 1937–1945 年",
          "place": "中國・臺灣・朝鮮・東南亞・日本廣島",
          "title": "二戰為何造成平民死傷甚至超過軍隊？戰火對被侵略區與日本本國人民各自帶來哪些創傷？",
          "lead": "灰暗天色下的防空洞與糧食配給站外排起長隊。依序點選左側的廣島原爆圓頂遺址、中央的占領區勞工慰安婦與臺灣記憶，以及右側的東南亞與日本戰時管制，反思和平的珍貴。",
          "investigation": {
            "media": "marcoPoloPeople",
            "alt": "1944 年戰時防空洞與木造糧食配給站外，東亞母親抱著幼童與長者手持糧票靜靜排隊，身旁是戰火波及的磚牆，35mm 電影實拍情境重建。",
            "caption": "二次大戰平民苦難、原爆輻射、占領區徵調與戰時管制情境重建",
            "points": [
              {
                "clue": "pp-nuke",
                "label": "原爆與平民死傷",
                "x": 18,
                "y": 42
              },
              {
                "clue": "pp-occupied",
                "label": "勞工慰安婦悲歌",
                "x": 50,
                "y": 80
              },
              {
                "clue": "pp-seasia",
                "label": "南進與戰時管制",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "pp-nuke",
              "title": "左側原爆圓頂實景｜平民死傷甚於軍隊，原子彈輻射留下長遠傷痛",
              "excerpt": [
                "zh-Hant",
                "第二次世界大戰是全面性的現代總體戰，因軍事衝突、無差別轟炸與空襲，**平民死傷人數甚至多於前線軍隊**！戰爭末期美軍在廣島、長崎投下原子彈，雖迅速終結戰爭，卻造成毀滅性破壞並使當地居民長期承受**輻射傷害**；今日保留的**廣島原爆圓頂**，正是向全人類敲響反戰警鐘的歷史遺址。",
                "平民與原爆創傷 · 依課本第 108–109 頁圖 2-4-10 整理"
              ],
              "note": "點選下方日本「廣島原爆圓頂」（和平紀念碑）實景放大觀察：它靜靜佇立在河畔，提醒世人和平得來不易。",
              "image": {
                "media": "g8dl4Hiroshima",
                "alt": "日本廣島和平紀念公園內的原爆圓頂殘存磚牆遺址實景照片。",
                "caption": "廣島原爆圓頂遺址實景（Wikimedia Commons，CC0）"
              },
              "sources": [
                "hiroshimaDome"
              ]
            },
            {
              "id": "pp-occupied",
              "title": "中央配給站與徵召名冊｜工商業停頓饑荒、徵調苦力、慰安婦與臺灣高砂義勇隊",
              "excerpt": [
                "zh-Hant",
                "受戰火波及地區工商業停頓、物資嚴重短缺並引發饑荒。日本在各占領區強行徵調物資、要求人民從軍、將大批人民移往戰區充當**苦力**，更逼迫韓國、中國、臺灣與東南亞等無辜婦女充當**「慰安婦」**；在當時的日治臺灣，總督府也徵召臺灣漢人協助作戰，原住民則被編組為**「高砂義勇隊」**遠赴南洋戰場，承受極大犧牲！",
                "占領區與臺灣遭遇 · 依課本第 109 頁圖 2-4-11、2-4-12 與超連結整理"
              ],
              "note": "歷史不能只背將軍與戰役——更要看見普通婦女、勞工、臺灣原住民青年與南韓慰安婦雕像背後的真實苦難。",
              "sources": [
                "hiroshimaDome"
              ]
            },
            {
              "id": "pp-seasia",
              "title": "右側節約海報｜南進占領東南亞與嚴酷管制，連動物園都爆發「猛獸處分」",
              "excerpt": [
                "zh-Hant",
                "珍珠港事變後日軍迅速占領香港、緬甸、馬來半島、新加坡、菲律賓與荷屬東印度（今印尼），在新加坡展開殘酷的「肅清」屠殺，也有如緬甸翁山等部分領袖一度「聯日反英」盼望擺脫歐洲殖民獨立。同時日本因戰線過長資源枯竭，大力推動「節米運動」等嚴密物資管制，1943 年甚至在**東京上野動物園與臺北動物園**以毒藥或電擊處死獅子、老虎等動物（史稱**「猛獸處分」**）——證明無論侵略者或被侵略者，戰爭最終都帶來全民犧牲！",
                "南進與戰時措施 · 依課本第 113 頁課後閱讀整理"
              ],
              "note": "對應課本第 113 頁延伸思考：二戰不只重創被侵略的中國與東南亞，連發動戰爭的日本社會也在資源枯竭中陷入全面痛苦。",
              "sources": [
                "hiroshimaDome"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "綜合課本第 109 頁「戰火下的人民」與第 113 頁課後閱讀〈日本南進擴張與戰時措施〉，下列哪一項最能代表這段歷史給予當代人的核心省思？",
            "options": [
              [
                "tragedy",
                "二戰造成平民死傷甚於軍隊，無論被占領區（徵苦力、慰安婦、饑荒與新加坡肅清）或日本本國（原爆輻射、物資枯竭乃至猛獸處分），戰爭對所有人民皆造成巨大悲劇"
              ],
              [
                "only_army",
                "二戰傷亡完全侷限於前線正規軍人之間的戰鬥，後方城市平民、婦女、臺灣與東南亞民眾的生活完全不受影響"
              ],
              [
                "wealth",
                "日本因推動南進政策掠奪無限資源，1943 年後東京與臺北的日常生活物資反而比戰前更加豐裕寬鬆"
              ]
            ],
            "answer": [
              "tragedy"
            ],
            "hint": "課本第 113 頁總結：「不管是對於發動者，還是被侵略者，戰爭都造成巨大的傷害。」"
          },
          "seal": "恭喜集齊〈中日戰爭與二戰亞洲戰場〉三枚時光碎片！整理證據提交調查結論吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：1937 年七七事變後，中日戰爭如何從中國「獨自抗日」走向「與盟國共同作戰」直到日本投降？這場大戰又對中國國際地位與東亞平民造成哪些深遠影響？",
        "example": "1937 年 7 月 7 日盧溝橋七七事變引爆中日全面戰爭。面對企圖速戰速決並於 12 月製造南京大屠殺的日軍，國民政府採取「以空間換取時間」策略遷都重慶（含故宮文物西遷）獨自抗戰。1941 年 12 月日本因遭美石油禁運偷襲珍珠港，引爆太平洋戰爭，中日戰爭遂與二戰合流。1943 年美英與中華民國簽訂平等新約解除百年不平等條約，開羅會議聲明戰後歸還東北、臺灣與澎湖；但 1945 年美英蘇雅爾達會議卻為拉蘇聯對日宣戰而犧牲中國東北權益。1945 年 8 月美軍投下廣島、長崎兩枚原子彈，日本無條件投降。然而這場戰爭造成平民死傷甚於軍隊，原爆輻射、饑荒、苦力與慰安婦、臺灣高砂義勇隊與東南亞戰火，甚至日本國內物資枯竭與猛獸處分，都深刻印證戰爭對所有人民的殘酷傷害。",
        "sources": [
          "lugouBridge1937",
          "cairoConference1943",
          "hiroshimaDome"
        ]
      }
    },
    {
      "event": "civil-war-1949",
      "kicker": "八年級下學期・第 4 課｜4-2 國共內戰",
      "sourceIntro": "八年級東亞史（八下第 4 課）｜國共內戰與兩岸分治：抗戰後國共爭奪日軍投降區、美國特使馬歇爾（1945 底–1947 初）來華調停失敗、中共華北農村改革與蘇聯協助搶先接收東北；1947/1/1 頒布《中華民國憲法》並於 12/25 實行憲政（改稱中華民國政府、行憲首任總統蔣中正與副總統李宗仁）、1948 頒布《動員戡亂時期臨時條款》限制憲法擴大總統職權；官員貪汙腐化與 100 元法幣購買力從兩頭牛跌成一張紙的惡性通貨膨脹、1949 秋中共控制大陸與年底中華民國政府遷臺形成兩岸分治、國共關係變化與王鼎鈞《怒目少年》平民記憶。",
      "title": "國共內戰與兩岸分治",
      "checked": "2026-12-04",
      "poster": [
        "civilWarOpening",
        "civilWarTranscript",
        "1946 年陰天南京機場跑道上，美方特使與國共代表在螺旋槳軍機旁握手會談，背後氣氛緊繃，35mm 電影實拍情境重建。",
        "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"
      ],
      "subtitle": "抗戰勝利後為何再起內戰？中華民國政府又為何在 1949 年遷往臺灣、形成兩岸分治？",
      "era": "1945–1949 年",
      "scene": "1945–1949 年｜馬歇爾調停廳・南京國民大會堂・1949 冬霧海港",
      "opening": "1945 年 8 月日本無條件投降，歷經八年苦戰的人民原本以為終於迎來和平。不料國共雙方隨即為爭奪日軍投降地區再度爆發武裝衝突，連美國派來的特使**馬歇爾**也調停失敗！儘管戰火漫天，國民政府仍於 1947 年正式頒布實施《中華民國憲法》，卻因內戰加劇而在隔年制定《動員戡亂時期臨時條款》使憲政難以澈底落實。更致命的是，部分官員貪汙腐化加上**惡性通貨膨脹**——100 元法幣從戰前能買兩頭牛暴跌到 1949 年只買得起一張紙——讓民心迅速流失，最終導致 1949 年底**中華民國政府遷臺**、兩岸從此分治！啟動三個座標，解開 1949 大變局的關鍵密碼。",
      "bridge": "緊扣八下第 4 課 4-2 提問「中華民國政府為什麼遷到臺灣？」、圖 2-4-15 法幣購買力劇貶、圖 2-4-16 國共關係演變圖，以及第 115 頁王鼎鈞〈怒目少年〉探究史料！",
      "method": "整合政治（行憲與臨時條款）、經濟（惡性通膨）與軍事外交（蘇聯與東北）多重線索，解釋 1949 兩岸分治成因",
      "insight": "1945 年日本投降後，國共為爭奪日軍受降區再起衝突；美國於 1945 年底至 1947 年初派馬歇爾來華調停失敗，全面內戰爆發。中共在抗戰期間於華北農村實施改革贏得支持，戰後又獲蘇聯協助搶先接收東北、勢力大增。國民政府雖處內戰，仍於 1947 年（民 36）元旦頒布《中華民國憲法》、12 月 25 日正式行憲（改稱中華民國政府，翌年國民大會選舉蔣中正為行憲首任總統、李宗仁為副總統）；但因戰事激烈，1948 年（民 37）頒布《動員戡亂時期臨時條款》限制部分憲法條文並擴大總統職權（直到 1991 年民 80 才廢除），使憲政難以澈底落實。內戰初期國民政府雖握有軍事優勢，卻因部分官員貪汙腐化與嚴重通貨膨脹（100 元法幣購買力從民 26 兩頭牛跌至民 38 一張紙）導致民怨四起，局勢徹底翻轉。1949 年秋中共幾乎控制整個中國大陸（並在北京成立中華人民共和國），同年底中華民國政府遷臺，形成兩岸分治局面；國共關係也歷經「第一次合作（聯俄容共）→ 分共清黨與剿共 → 第二次合作（西安事變後抗日）→ 國共內戰」的劇烈起伏。",
      "cue": "先踏入 1946 年氣氛緊繃的停戰調停會議室，檢視馬歇爾調停歷史照、華北與東北接收地圖，看清抗戰勝利後內戰為何一觸即發。",
      "steps": [
        {
          "id": "cw-marshall",
          "label": "追查馬歇爾調停與東北接收角力",
          "fragment": "停戰破局",
          "year": "西元 1945–1946 年",
          "place": "南京、北平與東北",
          "title": "抗戰勝利後國共為何立刻再開戰？中共勢力又如何在戰後快速擴張？",
          "lead": "調停會議桌攤開著華北與東北鐵路地圖。依序點選左側的日軍受降爭議電文、中央的馬歇爾與國共代表合影，以及右側的華北農村與蘇聯協助接收東北形勢圖。",
          "investigation": {
            "media": "civilWarMarshall",
            "alt": "1946 年談判室長桌攤開東北與華北鐵路地圖，美方調停軍官坐於國共雙方代表之間協商停火，35mm 電影實拍情境重建。",
            "caption": "1945–1946 年日軍受降衝突、馬歇爾調停失敗與中共擴張情境重建",
            "points": [
              {
                "clue": "ms-surrender",
                "label": "爭奪受降區衝突",
                "x": 18,
                "y": 42
              },
              {
                "clue": "ms-envoy",
                "label": "馬歇爾調停失敗",
                "x": 50,
                "y": 80
              },
              {
                "clue": "ms-northeast",
                "label": "華北改革與東北",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "ms-surrender",
              "title": "左側受降密電｜抗戰結束，國共為爭奪日軍投降地區與武器再爆衝突",
              "excerpt": [
                "zh-Hant",
                "1945 年 8 月日本無條件投降，原本維持「第二次合作」共同抗日的國民黨與共產黨瞬間失去共同外敵，雙方為**爭奪日軍投降地區的接收權與軍備物資**，在華北、東北等地衝突不斷，和平希望迅速蒙上陰影。",
                "受降衝突 · 依課本第 110 頁整理"
              ],
              "note": "想想看：為什麼抗戰八年能合作，一打完就開戰？因為原本壓住彼此矛盾的「日本侵略」消失了，誰能主導戰後中國成為根本衝突！",
              "sources": [
                "marshallMission1946"
              ]
            },
            {
              "id": "ms-envoy",
              "title": "中央調停合影｜美國特使馬歇爾來華調停失敗，全面國共內戰爆發",
              "excerpt": [
                "zh-Hant",
                "戰後美國為穩定東亞局勢，於民國 34 年（1945 年）底至民國 36 年（1947 年）初派特使**馬歇爾**出使中國，穿梭南京、重慶、延安之間調停國共軍事衝突。然而雙方互信盡失、邊談邊打，**馬歇爾調停最終失敗**，國共內戰愈演愈烈！",
                "馬歇爾調停失敗 · 依課本第 110 頁圖 2-4-13 整理"
              ],
              "note": "點選下方 1946 年美國特使馬歇爾與國共代表（張治中、周恩來）視察調停的真實歷史照片放大觀察：短暫停火很快就在槍砲聲中破滅。",
              "image": {
                "media": "g8dl4Marshall",
                "alt": "1946 年美國特使馬歇爾與國民政府及中共代表在漢口敬禮會面的歷史黑白照片。",
                "caption": "1946 年美國特使馬歇爾調停國共衝突歷史照（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "marshallMission1946"
              ]
            },
            {
              "id": "ms-northeast",
              "title": "右側勢力擴張圖｜抗戰期華北農村改革 ＋ 戰後蘇聯協助搶先接收東北",
              "excerpt": [
                "zh-Hant",
                "對照課本第 111 頁「中共勢力發展形勢圖」可見兩大關鍵助力：(1) 抗戰期間，中共勢力深入**華北農村**並在統治區實施改革，獲得基層人民支持；(2) 抗戰結束後，蘇聯依《雅爾達密約》出兵東北，**中共獲得蘇聯協助搶先接收東北**重工業基地與日軍遺留裝備，實力由北而南迅速擴張！",
                "中共擴張關鍵 · 依課本第 111 頁圖 2-4-16 整理"
              ],
              "note": "把前面學過的《雅爾達會議》連起來：1945 雅爾達讓蘇聯進駐東北 → 戰後蘇聯協助中共搶先接收東北，直接左右了國共內戰的戰略天平！",
              "sources": [
                "marshallMission1946"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "抗戰勝利後（1945–1947 年），中國共產黨為何能從原本偏安陝北的小規模武裝，迅速成長為足以在內戰中抗衡國民政府的強大勢力？下列組合最符合課本史實的是？",
            "options": [
              [
                "both",
                "抗戰期間中共在華北農村實施改革贏得基層支持，戰後又獲蘇聯協助搶先接收東北，勢力迅速擴張"
              ],
              [
                "marshall_help",
                "美國特使馬歇爾在調停時下令將全中國所有港口與美軍軍艦交由中共接管"
              ],
              [
                "nanjing_gift",
                "南京國民政府在 1945 年主動解散所有軍隊並把長江以南各省和平移交給中共"
              ]
            ],
            "answer": [
              "both"
            ],
            "hint": "對應課本第 111 頁圖 2-4-16：民國 34 年華北農村改革獲人民支持＋民國 36 年獲蘇聯協助搶先接收東北！"
          },
          "seal": "第一枚時光碎片「停戰破局」入手！下一站走進 1947–1948 年莊嚴卻風雨飄搖的南京國民大會堂，查證《中華民國憲法》行憲與《動員戡亂時期臨時條款》的制度拉扯！",
          "nextLabel": "前往南京國民大會堂查證行憲與臨時條款"
        },
        {
          "id": "cw-constitution",
          "label": "查證行憲與動員戡亂時期臨時條款",
          "fragment": "戰時行憲",
          "year": "西元 1947–1948 年",
          "place": "南京國民大會堂",
          "title": "內戰之中為何仍堅持行憲？1948 年的《臨時條款》又對憲政帶來什麼影響？",
          "lead": "南京國民大會堂講台正中放著紅布精裝憲法與選票箱。依序點選左側的 1947 年《中華民國憲法》、中央的國民大會堂與首任正副總統選舉，以及右側的 1948《動員戡亂時期臨時條款》。",
          "investigation": {
            "media": "civilWarConstitution",
            "alt": "1947 年底南京花崗岩國民大會堂大廳內，數百名身著長衫、中山裝與西裝的國大代表注視講台上的紅布精裝憲法與票箱，35mm 電影實拍情境重建。",
            "caption": "1947 年頒布實施《中華民國憲法》與 1948 年臨時條款情境重建",
            "points": [
              {
                "clue": "cn-1947",
                "label": "1947 正式行憲",
                "x": 18,
                "y": 80
              },
              {
                "clue": "cn-hall",
                "label": "首任正副總統",
                "x": 50,
                "y": 42
              },
              {
                "clue": "cn-temp",
                "label": "1948 臨時條款",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "cn-1947",
              "title": "左側憲法文本｜民國 36 年元旦頒布《中華民國憲法》，12 月 25 日實行憲政",
              "excerpt": [
                "zh-Hant",
                "儘管國家已深陷國共內戰，國民政府仍依孫中山「軍政→訓政→憲政」建國理想，於民國 36 年（**1947 年**）**元旦**頒布**《中華民國憲法》**，並於同年 **12 月 25 日**正式開始實行憲政（即今日「行憲紀念日」由來），原本訓政時期的「國民政府」也正式改稱為**「中華民國政府」**！",
                "開始行憲 · 依課本第 99、110 頁整理"
              ],
              "note": "把前後課連起來：民國 17 年北伐完成進入「訓政」，直到民國 36 年（1947）12 月 25 日才正式進入「憲政」並改稱中華民國政府！",
              "sources": [
                "nationalAssemblyHall"
              ]
            },
            {
              "id": "cn-hall",
              "title": "中央國民大會堂照｜民國 37 年國民大會選舉蔣中正為行憲首任總統、李宗仁為副總統",
              "excerpt": [
                "zh-Hant",
                "民國 37 年（**1948 年**），第一屆國民大會在南京國民大會堂召開，依法選舉**蔣中正**為中華民國行憲後的第一任總統，**李宗仁**為副總統，象徵憲政政府正式組成。",
                "行憲總統選舉 · 依課本第 110 頁圖 2-4-14 整理"
              ],
              "note": "點選下方南京「國民大會堂」真實歷史建築照片放大觀察：憲法起草與首任行憲總統選舉都在這座雄偉大廳舉行。",
              "image": {
                "media": "g8dl4Constitution",
                "alt": "南京「國民大會堂」正面花崗岩建築與門前警衛的歷史黑白照片。",
                "caption": "南京國民大會堂歷史照片（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "nationalAssemblyHall"
              ]
            },
            {
              "id": "cn-temp",
              "title": "右側戰時條款｜民國 37 年頒布《動員戡亂時期臨時條款》，擴大總統職權使憲政受限",
              "excerpt": [
                "zh-Hant",
                "然而國共戰事日趨激烈，政府遂於民國 37 年（**1948 年**）頒布**《動員戡亂時期臨時條款》**，全國進入戰爭準備狀態。這項條款**限制了部分憲法條文的實施、大幅擴大總統職權**（連任次數與緊急處分權），使得剛剛啟動的**民主憲政難以澈底落實**——該條款更一路延續到遷臺後，直到民國 80 年（1991 年）才正式終止廢除！",
                "臨時條款影響 · 依課本第 110 頁與超連結整理"
              ],
              "note": "跨冊連結（七下臺灣史！）：1948 年（民 37）在南京制定的《動員戡亂時期臨時條款》，一路影響臺灣戒嚴與威權體制長達四十三年，直到 1991 年（民 80）才廢除！",
              "sources": [
                "nationalAssemblyHall"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將民國 36–37 年（1947–1948 年）三項憲政大事與其歷史意義正確配對",
            "rows": [
              [
                "const",
                "民國 36 年《中華民國憲法》頒布與 12/25 施行"
              ],
              [
                "elect",
                "民國 37 年第一屆國民大會於南京召開"
              ],
              [
                "temp",
                "民國 37 年頒布《動員戡亂時期臨時條款》"
              ]
            ],
            "options": [
              [
                "opt_temp",
                "因應激烈內戰限制部分憲法條文、擴大總統職權，使憲政難以澈底落實，直到民國 80 年才廢除。"
              ],
              [
                "opt_const",
                "結束訓政、正式實行憲政，原本的「國民政府」改稱為「中華民國政府」。"
              ],
              [
                "opt_elect",
                "依法選出蔣中正為行憲後第一任總統、李宗仁為副總統。"
              ]
            ],
            "answer": [
              "opt_const",
              "opt_elect",
              "opt_temp"
            ],
            "hint": "民 36 憲法＝結束訓政改稱中華民國政府；民 37 國大＝選蔣中正／李宗仁；民 37 臨時條款＝限縮憲法、擴大總統職權。"
          },
          "seal": "第二枚時光碎片「戰時行憲」到手！最後一站走進 1949 年冬霧迷漫的海港碼頭，解密法幣崩盤、南京易手、政府遷臺與國共二十多年分合悲劇！",
          "nextLabel": "前往 1949 年海港解密政府遷臺與兩岸分治"
        },
        {
          "id": "cw-taiwan",
          "label": "解密惡性通膨、政府遷臺與兩岸分治",
          "fragment": "兩岸分治",
          "year": "西元 1948–1949 年",
          "place": "上海、南京與臺灣",
          "title": "內戰初期握有軍事優勢的國民政府，為何在短短數年間失去民心並於 1949 年遷臺？",
          "lead": "冬日濃霧籠罩海港碼頭，拖著包袱與成疊紙幣的軍民陸續登船。依序點選左側的「100 元法幣購買力」物價表、中央的 1949 南京總統府易手照，以及右側的國共關係變化與王鼎鈞回憶錄。",
          "investigation": {
            "media": "civilWarTaiwan",
            "alt": "1949 年寒冬濃霧中的海港碼頭，焦慮的軍民與家庭提著布包行李和成疊貶值紙幣排隊登上渡海輪船，回望漸遠海岸，35mm 電影實拍情境重建。",
            "caption": "1948–1949 年法幣惡性通膨、國軍失利、政府遷臺與兩岸分治情境重建",
            "points": [
              {
                "clue": "tw-inflation",
                "label": "法幣崩盤民怨",
                "x": 18,
                "y": 42
              },
              {
                "clue": "tw-1949",
                "label": "1949 兩岸分治",
                "x": 50,
                "y": 80
              },
              {
                "clue": "tw-brothers",
                "label": "國共分合與平民",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "tw-inflation",
              "title": "左側百元法幣購買力表｜貪汙腐化 ＋ 惡性通膨，百元法幣從兩頭牛暴跌成一張紙",
              "excerpt": [
                "zh-Hant",
                "內戰初期，國民政府其實仍擁有明顯的軍事與裝備優勢；然而由於**部分官員貪汙腐化**，加上長期戰費濫印鈔票引爆駭人的**惡性通貨膨脹**——**100 元法幣的購買力**從民國 26 年（1937）可買**兩頭牛**，一路雪崩成民國 30 年一袋麵粉、民國 34 年兩顆雞蛋、民國 36 年一塊煤，到民國 38 年（1949）竟然**只買得起一張紙**！生計毀滅導致民怨四起，局勢徹底轉而對中共有利。",
                "貪汙與通膨危機 · 依課本第 111 頁圖 2-4-15 整理"
              ],
              "note": "超經典會考圖表（課本圖 2-4-15）：兩頭牛（民 26）→ 一頭豬（民 28）→ 一袋麵粉（民 30）→ 一隻雞（民 32）→ 兩顆雞蛋（民 34）→ 一塊煤（民 36）→ 一張紙（民 38），一目了然看見惡性通膨如何擊垮政權！",
              "sources": [
                "nanjingPalace1949"
              ]
            },
            {
              "id": "tw-1949",
              "title": "中央南京易手歷史照｜民國 38 年（1949）中共控制大陸，中華民國政府遷臺",
              "excerpt": [
                "zh-Hant",
                "中共部隊由北而南勢如破竹（1949 年 4 月攻占南京總統府），到民國 38 年（**1949 年**）秋幾乎已控制整個中國大陸，並於 10 月 1 日在北京成立**中華人民共和國**；同年底，**中華民國政府播遷來臺**，海峽兩岸自此形成長期**分治**的歷史局面！",
                "1949 兩岸分治 · 依課本第 104、111 頁整理"
              ],
              "note": "點選下方 1949 年 4 月南京總統府易手的真實歷史照片放大觀察：這座自 1912 南京臨時政府以來見證無數風雲的建築，宣告大陸政權更迭。",
              "image": {
                "media": "g8dl4Nanjing1949",
                "alt": "1949 年 4 月國共內戰期間解放軍士兵站立於南京總統府門樓頂端的歷史黑白照片。",
                "caption": "1949 年 4 月南京總統府易手歷史照片（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "nanjingPalace1949"
              ]
            },
            {
              "id": "tw-brothers",
              "title": "右側回憶錄與國共年表｜從兩度合作到兄弟相殘，老百姓身不由己的時代悲劇",
              "excerpt": [
                "zh-Hant",
                "回顧 1923–1949 年的**國共關係變化**：**第一次合作**（民 12 聯俄容共）→ **分共與剿共戰爭**（民 16 清黨、民 19 圍剿）→ **第二次合作**（民 25 西安事變後聯共抗日）→ **國共內戰**（民 34 日本投降後）。作家**王鼎鈞**在《怒目少年》回憶抗戰時一對兄弟一個熱血加入共軍八路軍、一個加入國軍中央軍，母親都感動送行，「他們怎能預料，以後竟用很多時間互相廝殺」——道盡普通人民在政治劇變下身不由己的深沉悲哀！",
                "國共關係與平民視角 · 依課本第 111 頁年表與第 115 頁探究活動資料三整理"
              ],
              "note": "熟記國共四階段節奏（合→分→合→分），也記住王鼎鈞筆下的兄弟故事：歷史課不只背輸贏，更讓我們同理大時代下平凡家庭的分離與傷痛。",
              "sources": [
                "nanjingPalace1949"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "對照課本第 111 頁「國共關係變化」年表，依時間先後將 1923–1949 年國共關係的四次轉折正確排序",
            "options": [
              [
                "coop2",
                "1936 年西安事變後停止剿共，展開「第二次合作」共同對日抗戰"
              ],
              [
                "split1",
                "1927 年國民黨在上海「清黨」分共，1930 年起展開多年「剿共戰爭」"
              ],
              [
                "civil",
                "1945 年日本投降後爭奪受降區、馬歇爾調停失敗，爆發全面「國共內戰」至 1949 兩岸分治"
              ],
              [
                "coop1",
                "1923 年孫中山主張「聯俄容共」，展開國共「第一次合作」籌建革命武力"
              ]
            ],
            "answer": [
              "coop1",
              "split1",
              "coop2",
              "civil"
            ],
            "hint": "記住「合→分→合→分」四步驟：1923 聯俄容共（第一次合作）→ 1927 清黨剿共 → 1936 西安事變（第二次合作抗日）→ 1945–1949 國共內戰！"
          },
          "seal": "恭喜集齊〈國共內戰與兩岸分治〉三枚時光碎片！也圓滿完成八下第 3–4 課全部四座完整密室！整理證據提交結論吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：1945 年抗戰勝利後為何隨即爆發國共內戰？國民政府雖於 1947 年開始行憲且初期握有軍事優勢，卻為何在 1949 年敗退遷臺、形成兩岸分治？",
        "example": "1945 年日本投降後，國共為爭奪日軍投降區再爆衝突，美國特使馬歇爾來華調停失敗，全面內戰爆發。國民政府雖於 1947 年頒布並實行《中華民國憲法》（改稱中華民國政府），但因戰火加劇於 1948 年頒布《動員戡亂時期臨時條款》擴大總統職權，使憲政難以澈底落實。雖然內戰初期國民政府具軍事優勢，卻因部分官員貪汙腐化與惡性通貨膨脹（100 元法幣購買力從民國 26 年兩頭牛崩跌至民國 38 年一張紙）導致民怨沸騰；反觀中共抗戰期於華北農村改革獲民眾支持，戰後又獲蘇聯協助搶先接收東北，勢力迅速由北向南擴張。最終 1949 年中共控制整個中國大陸並在北京建政，同年底中華民國政府遷臺，從此形成海峽兩岸分治局面。",
        "sources": [
          "marshallMission1946",
          "nationalAssemblyHall",
          "nanjingPalace1949"
        ]
      }
    },
    {
      "event": "prc-mao",
      "kicker": "八年級下學期・第 5 課｜5-1 建國初期的發展＆5-2 文化大革命",
      "sourceIntro": "八年級東亞史（八下第 5 課）｜毛澤東時期的中華人民共和國：1949/10/1 定都北京實行共產黨一黨專政、1950s 土地改革與公私合營收歸國有、言論思想控制；1958「大躍進」超英趕美、人民公社與公共食堂、浮誇虛報糧產、土法煉鋼土高爐釀成數千萬人饑荒；1966–1976「文化大革命」毛澤東奪權、青年學生「紅衛兵」、破四舊立四新、神化領袖崇拜（張戎《鴻》與凌耿自述）及「革命無罪、造反有理」影響 1968 法國學運。",
      "title": "建國初期、大躍進與文革",
      "checked": "2026-12-04",
      "poster": [
        "prcMaoOpening",
        "prcMaoTranscript",
        "1949 年秋北京天安門廣場前身著藍布棉襖的人群高舉旗幟，見證中華人民共和國建國初期的時代巨變，35mm 電影實拍情境重建。",
        "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"
      ],
      "subtitle": "從土地改革、大躍進到文化大革命，毛澤東時期為何接連爆發大饑荒與十年浩劫？",
      "era": "1949–1976 年",
      "scene": "1949–1976 年｜鄉村土改田埂・河南土高爐群・文革大字報校園",
      "opening": "1949 年 10 月 1 日，中華人民共和國成立、定都北京，由毛澤東主政實行中國共產黨一黨專政。建國初期透過土地改革與公私合營鞏固政權並全面掌控思想言論；1958 年為「超英趕美」推行**大躍進**，開辦人民公社公共食堂並號召全民「土法煉鋼」，卻因浮誇虛報與農田荒蕪釀成數千萬人死於饑荒的悲劇！大躍進失敗被迫退居二線的毛澤東，又於 1966 年發動**文化大革命**，動員青年學生組成「紅衛兵」高喊「破四舊、立四新」，展開長達十年的動盪浩劫，甚至影響了遠在歐洲的 1968 年法國學運。啟動三個座標，直擊 1949–1976 年的歷史教訓！",
      "bridge": "緊扣八下第 5 課 5-1「中華人民共和國如何統治中國呢？」、5-2「毛澤東發動文化大革命造成什麼影響呢？」、學習會考〈造成饑荒的大躍進運動〉與探究活動〈小心！神化的領袖！紅衛兵是如何誕生的？〉！",
      "method": "運用第一手回憶史料（張戎、凌耿）與經濟數據，剖析計畫經濟失控與領袖個人崇拜的危害",
      "insight": "1949 年 10 月 1 日中華人民共和國定都北京，毛澤東實行共黨一黨專政，先後推行土地改革（沒收地主土地分給貧農獲得農民支持）、公私合營將民間企業收歸國有（消除私有資本），並以監督批鬥控制知識分子言論思想。1958 年毛澤東推動「大躍進」企圖超英趕美，在農村建立「人民公社」與公共食堂平均分配削弱生產意願、各地浮誇虛報糧產，並號召全民「土法煉鋼」建土高爐，結果只煉出無用廢鐵且使農田缺乏人力農具而荒蕪，加上過度勞動釀成數千萬人死於饑荒。大躍進失敗迫毛澤東下臺，1966 年他為奪回最高權力發動「文化大革命」，透過教育與媒體宣傳塑造神化領袖形象，動員青年學生組成「紅衛兵」高倡「破四舊、立四新」（批判傳統思想、文化、風俗、習慣），導致倫理文化遭破壞、教育停頓、社會動盪與經濟衰退，直至 1976 年毛澤東逝世方告一段落；文革口號「革命無罪、造反有理」更在 1960 年代傳往海外，影響 1968 年法國學運等反政府運動。",
      "cue": "先來到 1950 年代初的中國農村田埂，從土地改革法歷史照、上海公私合營與思想控制檔案，看懂建國初期的統治手段。",
      "steps": [
        {
          "id": "pm-early",
          "label": "追查共黨專政、土改與企業國有化",
          "fragment": "建國鞏權",
          "year": "西元 1949–1956 年",
          "place": "北京、鄉村農田與上海",
          "title": "中華人民共和國建國初期如何從農村、工商與思想三方面建立一黨專政？",
          "lead": "清晨的鄉村田埂正在丈量分地。依序點選左側的 1949 建國公報、中央的《土地改革法》歷史照片，以及右側的 1956 上海公私合營與思想批鬥紀錄，拆解鞏固政權三步驟。",
          "investigation": {
            "media": "prcMaoEarly",
            "alt": "1950 年代初中國農村梯田旁，土改幹部釘下木界樁並將紙質田契發給農民，背景有村舍與紅布條，35mm 電影實拍情境重建。",
            "caption": "1949–1956 年共黨一黨專政、農村土地改革與企業公私合營情境重建",
            "points": [
              {
                "clue": "pe-state",
                "label": "一黨專政建國",
                "x": 18,
                "y": 42
              },
              {
                "clue": "pe-land",
                "label": "農村土地改革",
                "x": 50,
                "y": 80
              },
              {
                "clue": "pe-control",
                "label": "國有與思想控管",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "pe-state",
              "title": "左側建國公告｜1949 年 10 月 1 日定都北京，毛澤東主政實行一黨專政",
              "excerpt": [
                "zh-Hant",
                "西元 **1949 年 10 月 1 日**，中華人民共和國在北京天安門舉行開國典禮，正式**定都北京**，由**毛澤東**主政，全面實行**中國共產黨一黨專政**的社會主義政體。",
                "建國與一黨專政 · 依課本第 116 頁圖 2-5-1 整理"
              ],
              "note": "對照第 4 課：1949 年 10 月北京建政、同年底中華民國政府遷臺，海峽兩岸從此走上截然不同的政治與經濟制度道路。",
              "sources": [
                "prcLandReform1950"
              ]
            },
            {
              "id": "pe-land",
              "title": "中央《土地改革法》歷史照｜1950 年代推動土地改革，沒收地主土地分給貧農",
              "excerpt": [
                "zh-Hant",
                "建國初期中共迅速在全國農村推動**「土地改革」**，強制沒收地主的土地，重新分配給廣大貧苦農民（如 1950 年代四川農民歡迎土改隊），藉此瓦解傳統鄉紳勢力並贏得廣大底層農民的政治支持。",
                "土地改革 · 依課本第 116 頁圖 2-5-2 整理"
              ],
              "note": "點選下方 1950 年民眾手舉《中華人民共和國土地改革法》宣讀的真實歷史照片放大觀察：農村分地是中共早期穩固基層政權的關鍵一步。",
              "image": {
                "media": "g8dl5Landreform",
                "alt": "1950 年中國民眾集會手舉直排繁體《中華人民共和國土地改革法》宣讀的歷史黑白照片。",
                "caption": "1950 年宣讀《中華人民共和國土地改革法》歷史照（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "prcLandReform1950"
              ]
            },
            {
              "id": "pe-control",
              "title": "右側公私合營與批鬥卷宗｜民間企業收歸國有，嚴密監督批鬥知識分子思想",
              "excerpt": [
                "zh-Hant",
                "緊接著針對城市工商業，中共於 1956 年透過「公私合營」（如上海永安百貨公司）逐步將**民間企業收歸國有**，全面消除私有資本；同時在文化教育界透過**監督與批鬥**方式，嚴格控制知識分子的言論與思想，不容異議存在！",
                "國有化與言論控管 · 依課本第 116 頁圖 2-5-3 整理"
              ],
              "note": "記清楚建國初期三把抓手：農村「土地改革」、城市「企業收歸國有（公私合營）」、社會「監督批鬥控制知識分子言論思想」。",
              "sources": [
                "prcLandReform1950"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將 1949–1956 年中華人民共和國建國初期針對三大群體的統治政策正確配對",
            "rows": [
              [
                "peasant",
                "農村地主與貧苦農民"
              ],
              [
                "business",
                "城市民間工商業者（如上海永安百貨）"
              ],
              [
                "scholar",
                "全國知識分子與文化教育界"
              ]
            ],
            "options": [
              [
                "opt_scholar",
                "透過嚴密監督與批鬥方式，全面控制其言論與思想自由。"
              ],
              [
                "opt_peasant",
                "推動「土地改革」，沒收地主土地重新分配給貧苦農民，爭取農民支持。"
              ],
              [
                "opt_business",
                "藉「公私合營」逐步將民間企業收歸國有，徹底消除私有資本。"
              ]
            ],
            "answer": [
              "opt_peasant",
              "opt_business",
              "opt_scholar"
            ],
            "hint": "農村＝土地改革分地；工商業＝公私合營企業國有；知識分子＝監督批鬥控制言論思想。"
          },
          "seal": "第一枚時光碎片「建國鞏權」入手！下一站走進 1958 年濃煙滾滾的河南鄉村土高爐田野，查證「大躍進」為何會從超英趕美的狂熱演變成數千萬人死於饑荒的悲劇！",
          "nextLabel": "前往 1958 年河南鄉村查證大躍進"
        },
        {
          "id": "pm-leap",
          "label": "解密大躍進、人民公社與土法煉鋼",
          "fragment": "浮誇浩劫",
          "year": "西元 1958–1961 年",
          "place": "中國各地鄉村（河南等省）",
          "title": "毛澤東為何發動「大躍進」？「人民公社」與「土法煉鋼」如何釀成數千萬人饑荒？",
          "lead": "灰暗天色下，無數錐形黃土高爐在未收割的田野冒著黑煙。依序點選左側的「人民公社」食堂標語、中央的 1958 土高爐歷史照，以及右側的順口溜與大饑荒統計，揭開慘痛真相。",
          "investigation": {
            "media": "prcMaoLeap",
            "alt": "1958 年秋河南農村田間林立十餘座冒著黑煙的土高爐，疲憊村民捧著鐵鍋與鋤頭投入煉鋼，身後是荒蕪農田，35mm 電影實拍情境重建。",
            "caption": "1958 年大躍進、人民公社公共食堂與全民土法煉鋼情境重建",
            "points": [
              {
                "clue": "lp-commune",
                "label": "人民公社食堂",
                "x": 18,
                "y": 80
              },
              {
                "clue": "lp-steel",
                "label": "全民土法煉鋼",
                "x": 50,
                "y": 42
              },
              {
                "clue": "lp-famine",
                "label": "浮誇風大饑荒",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "lp-commune",
              "title": "左側公社食堂牆語｜1958「大躍進」求超英趕美，人民公社平均分配反削弱生產意願",
              "excerpt": [
                "zh-Hant",
                "西元 **1958 年**，毛澤東急於擺脫貧困、實現快速現代化並喊出**「超英趕美」**目標，遂推行**「大躍進」**運動。在農村建立**「人民公社」**、開辦「吃飯不花錢，努力搞生產」的**公共食堂**，實行集體生產與物資平均分配——然而無論勤勞或偷懶分得都一樣，反而**嚴重打擊農民生產意願**，使農業生產力大幅下滑！",
                "大躍進與人民公社 · 依課本第 117、122 頁圖 2-5-4 整理"
              ],
              "note": "看懂經濟人性：人民公社「吃飯不花錢」的絕對平均分配看似理想，卻讓多勞無法多得，反而讓糧食生產大崩盤。",
              "sources": [
                "backyardFurnace1958"
              ]
            },
            {
              "id": "lp-steel",
              "title": "中央 1958 土高爐照片｜號召全民「土法煉鋼」，煉出廢鐵又讓農田荒蕪",
              "excerpt": [
                "zh-Hant",
                "為追求驚人的鋼鐵產量指標，毛澤東同時號召全民**「土法煉鋼」**，在全國鄉村蓋起無數簡易**小煉鋼爐（土高爐）**。農民被迫放下農活、大舉砍樹伐林，甚至把家裡的鐵鍋與農具都砸碎投入土爐——結果不只煉出大量**毫無用處的粗糙廢鐵**，更造成農村勞動力與農具嚴重短缺，大片農田荒蕪！",
                "土法煉鋼 · 依課本第 117、122 頁圖 2-5-5 整理"
              ],
              "note": "點選下方 1958 年中國農村田野間密密麻麻「土高爐群」真實歷史照片放大觀察：這些簡易泥爐耗盡了人力、林木與農具，卻煉不出合格鋼鐵。",
              "image": {
                "media": "g8dl5Furnace",
                "alt": "1958 年大躍進時期中國鄉村田野間搭建大批簡易泥磚小煉鋼爐（土高爐）群的歷史黑白照片。",
                "caption": "1958 年大躍進農村土高爐群歷史照（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "backyardFurnace1958"
              ]
            },
            {
              "id": "lp-famine",
              "title": "右側順口溜與災報｜「稻粒賽玉米」競相虛報產量，終釀數千萬人饑荒悲劇",
              "excerpt": [
                "zh-Hant",
                "為了迎合中央不切實際的高指標，各地幹部競相**虛報、浮誇糧食產量**（流傳著「稻粒賽玉米，黃豆像地瓜；你騎千里馬，我坐火箭炮，看誰先送大捷報」的順口溜），讓中央誤以為大豐收而持續徵糧。最終在政策錯誤、浮誇風、糧食嚴重不足與過度勞動交織下，釀成**估計數千萬人民死於饑荒**的人類大悲劇！",
                "浮誇風與大饑荒 · 依課本第 117 頁想一想與第 122 頁學習會考整理"
              ],
              "note": "同時記住第 6 課會呼應的伏筆：連當時蘇聯領袖赫魯雪夫都嘲諷中共人民公社「碰得頭破血流才會有經驗」，成為中蘇交惡導火線之一！",
              "sources": [
                "backyardFurnace1958"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "1958 年大躍進期間流傳順口溜：「稻粒賽玉米，黃豆像地瓜；你躍我更躍，看誰先送大捷報。」對照課本第 117、122 頁史實，這段順口溜與當時政策造成的實際後果為何？",
            "options": [
              [
                "famine",
                "各地為迎合中央指標競相浮報產量，加上人民公社削弱農民意願、土法煉鋼只煉出廢鐵又荒廢農務，最終導致數千萬人死於大饑荒"
              ],
              [
                "superpower",
                "中國憑藉土高爐與人民公社在三年內成功「超英趕美」，成為世界第一科技與糧食出口強國"
              ],
              [
                "market",
                "農民因獲准自由買賣土地與私人設廠，糧食產量暴增十倍並徹底消除所有貧窮"
              ]
            ],
            "answer": [
              "famine"
            ],
            "hint": "課本第 117 頁想一想：以為人定勝天、各地浮報糧產、人民公社與土法煉鋼嚴重破壞農業，最終引發數千萬人死亡的大饑荒。"
          },
          "seal": "第二枚時光碎片「浮誇浩劫」到手！最後一站走進 1966 年停課且貼滿毛筆大字報的中學校園，查證毛澤東如何發動「文化大革命」與紅衛兵為何盲目狂熱！",
          "nextLabel": "前往 1966 年校園查證文化大革命與紅衛兵"
        },
        {
          "id": "pm-cultrev",
          "label": "剖析文化大革命、紅衛兵與領袖崇拜",
          "fragment": "十年浩劫",
          "year": "西元 1966–1976 年",
          "place": "北京、全國校園與 1968 法國",
          "title": "毛澤東為何發動文化大革命？「紅衛兵」是如何誕生的，又對中國與世界造成什麼影響？",
          "lead": "停課的中學校園長廊貼滿了密密麻麻的大字報。依序點選左側的紅衛兵「破四舊」檔案、中央的 1966 北大紅衛兵歷史照與張戎／凌耿自述，以及右側的 1968 歐美學運剪報。",
          "investigation": {
            "media": "prcMaoCultrev",
            "alt": "1966 年秋日中國中學校園長廊貼滿大字報、教室空蕩停課，穿綠軍服戴紅袖章的年輕學生捧著小紅本沉默站立，35mm 電影實拍情境重建。",
            "caption": "1966–1976 年文化大革命、紅衛兵破四舊與領袖崇拜反思情境重建",
            "points": [
              {
                "clue": "cr-power",
                "label": "奪權與破四舊",
                "x": 18,
                "y": 42
              },
              {
                "clue": "cr-worship",
                "label": "神化領袖探究",
                "x": 50,
                "y": 80
              },
              {
                "clue": "cr-world",
                "label": "浩劫與全球影響",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "cr-power",
              "title": "左側大字報牆｜大躍進失勢後為奪回權力，1966 發動文革號召紅衛兵「破四舊、立四新」",
              "excerpt": [
                "zh-Hant",
                "毛澤東在大躍進慘敗後被迫下臺退居二線。西元 **1966 年**，他決心奪回最高權力，發動**「文化大革命」**，利用狂熱的**青年學生**組織**「紅衛兵」**展開政治鬥爭與抄家批鬥，高倡**「破四舊、立四新」**（破除傳統的思想、文化、風俗、習慣，建立共產主義的新思想文化風俗習慣），焚毀佛像古籍、羞辱師長，群眾對毛澤東的崇拜攀上顛峰！",
                "文革起因與破四舊 · 依課本第 118 頁充電站與圖 2-5-6 至 2-5-8 整理"
              ],
              "note": "記清楚文革兩大本質：表面口號是「破四舊、立四新」，背後核心政治動機則是毛澤東在大躍進失敗下臺後「奪回最高權力」！",
              "sources": [
                "redGuards1966"
              ]
            },
            {
              "id": "cr-worship",
              "title": "中央 1966 北大遊行照｜張戎與凌耿自述：透過「教育」與「媒體宣傳」神化領袖",
              "excerpt": [
                "zh-Hant",
                "對照課本探究活動兩位親歷紅衛兵的回憶錄——14 歲的**張戎**（《鴻》）與 16 歲的**凌耿**（《天讎》）：學校停止正常教學，每天靠**教育（憶苦思甜、背毛語錄）與媒體宣傳（校園大喇叭、《人民日報》通版毛像）**把領袖塑造成不會犯錯的神；即使內心對抄家與批鬥敬愛老師感到恐懼厭惡，學生仍因**害怕自己被貼上「階級敵人／反動派」標籤或遭紅衛兵報復**而選擇沉默盲從！",
                "紅衛兵誕生探究 · 依課本第 124–125 頁探究活動整理"
              ],
              "note": "點選下方 1966 年 9 月北京大學紅衛兵高舉大字報與毛澤東巨像遊行的真實歷史照片放大觀察；並想想課本第 125 頁反思：20 世紀臺灣在戒嚴／白色恐怖時期也曾出現過「領袖至上」現象，提醒我們務必對個人崇拜保持警覺！",
              "image": {
                "media": "g8dl5Redguards",
                "alt": "1966 年 9 月文革初期北京大學青年學生高舉大字報與毛澤東畫像遊行的歷史黑白照片。",
                "caption": "1966 年 9 月北京大學文革紅衛兵遊行歷史照（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "redGuards1966"
              ]
            },
            {
              "id": "cr-world",
              "title": "右側 1968 歐美剪報｜中國陷「十年浩劫」至 1976 結束，「造反有理」更波及法國學運",
              "excerpt": [
                "zh-Hant",
                "文革嚴重破壞中國傳統倫理與文化，導致**社會動盪、道德扭曲、教育停頓（整整一代青年失學）與經濟嚴重衰退**，直到 **1976 年毛澤東逝世**，「十年浩劫」才逐漸告一段落。此外，1960 年代中共積極向外輸出革命思潮，文革**「革命無罪、造反有理」**的口號傳向世界，甚至在 **1968 年法國大規模學運**中，都有學生高舉毛澤東肖像作為反抗權威的象徵！",
                "十年浩劫與世界影響 · 依課本第 118 頁圖 2-5-9 整理"
              ],
              "note": "別漏掉這個世界史跨區連結：文革不只重創中國十年，其「造反有理」口號更在 1960 年代末席捲歐美反權威學運（如 1968 法國五月風暴）！",
              "sources": [
                "redGuards1966"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "綜合課本第 118、124–125 頁關於「文化大革命」與紅衛兵親歷者（張戎、凌耿）自述，下列哪一項分析最正確？",
            "options": [
              [
                "cult",
                "毛澤東為奪回權力發動文革，透過「教育」與「媒體宣傳」塑造神化領袖形象、動員青年學生組成紅衛兵；部分學生雖內心恐懼厭惡，卻因害怕自己成為階級敵人而保持沉默"
              ],
              [
                "army",
                "紅衛兵是由正規軍官與外國商會合組的商業團體，文革十年讓中國大學教育水準與傳統古蹟獲得最完善的保護"
              ],
              [
                "only_local",
                "文化大革命只維持了一年便結束，且其「革命無罪、造反有理」口號完全沒有傳播到中國以外的世界各地"
              ]
            ],
            "answer": [
              "cult"
            ],
            "hint": "對應課本第 125 頁探究題：神化領袖靠「教育」與「媒體宣傳」，紅衛兵由「青年學生」組成，沉默是因為害怕自己也被當成階級敵人或遭報復！"
          },
          "seal": "恭喜集齊〈建國初期、大躍進與文革〉三枚時光碎片！整理證據提交調查結論吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：1949–1976 年毛澤東主政時期，中共如何從土地改革、公私合營走向 1958 年大躍進與 1966 年文化大革命？這兩場政治運動為何分別釀成大饑荒與十年浩劫？",
        "example": "1949 年 10 月 1 日中華人民共和國定都北京並實行共產黨一黨專政，建國初期透過農村土地改革分地、公私合營將企業收歸國有以及監督批鬥知識分子來鞏固統治。1958 年毛澤東急於「超英趕美」發動大躍進，在農村設立人民公社與公共食堂削弱農民意願，又推動全民土法煉鋼只煉出廢鐵並荒廢農務，加上各地浮報產量，終釀數千萬人死於饑荒的悲劇。大躍進失敗被迫下臺的毛澤東為奪回權力，於 1966 年發動文化大革命，藉教育與媒體宣傳塑造神化領袖崇拜，動員青年學生組成紅衛兵高喊「破四舊、立四新」，破壞傳統倫理文化、導致教育停頓與經濟衰退，造成長達十年的浩劫直至 1976 年毛逝世方止，其「造反有理」口號更一度影響 1968 年法國等歐美學運。",
        "sources": [
          "prcLandReform1950",
          "backyardFurnace1958",
          "redGuards1966"
        ]
      }
    },
    {
      "event": "shenzhen",
      "kicker": "八年級下學期・第 5 課｜5-3 改革開放",
      "sourceIntro": "八年級東亞史（八下第 5 課）｜改革開放與當代中國：1978 鄧小平推動改革開放、東南沿海經濟特區（深圳、珠海、汕頭、廈門、海南）吸引外資；經濟開放但政治嚴管、1989 六四天安門事件與西方經濟制裁（對照臺灣 1990 三月野百合學運）；1990s 後加入 WTO、收回香港（1997）與澳門（1999）主權、主辦 2008 北京奧運與 2010 上海世博；21 世紀課題：貧富差距、城鄉失衡、蟻族／鼠族與北漂農民工（低端人口）及威權統治挑戰。",
      "title": "改革開放與當代中國",
      "checked": "2026-12-04",
      "poster": [
        "shenzhenOpening",
        "shenzhenTranscript",
        "1980 年代初深圳經濟特區晨曦，高樓吊車在低矮漁村水田旁拔地而起，工程師與工人沿新馬路奔忙，35mm 電影實拍情境重建。",
        "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"
      ],
      "subtitle": "從深圳經濟特區到六四天安門事件與「蟻族」，改革開放如何造就經濟奇蹟又留下深層矛盾？",
      "era": "1978–21 世紀",
      "scene": "1978–21 世紀｜深圳合資工廠・1989 北京廣場・當代摩天樓與地下室",
      "opening": "1976 年文革十年浩劫落幕後，中國經濟瀕臨崩潰。**鄧小平**逐漸掌握大權，於 **1978 年**推動劃時代的**「改革開放」**政策，改弦易轍優先發展市場經濟，在東南沿海劃設深圳、珠海、汕頭、廈門與海南等**經濟特區**吸引外商投資，使原本的小漁村深圳奇蹟般躍升為與北京、上海、廣州並稱的「北上廣深」大都會！然而，鄧小平在經濟上開放、政治上卻仍嚴格管控，導致 1989 年爆發震驚世界的**六四天安門事件**；而在 21 世紀加入 WTO、收回港澳與主辦北京奧運的耀眼光環背後，貧富差距擴大、城鄉失衡與「蟻族／鼠族／北漂農民工」的底層困境也愈演愈烈。走進三個座標，全面看懂當代中國的兩面！",
      "bridge": "緊扣八下第 5 課 5-3「中國為什麼要推行改革開放政策？」、課本第 121 頁「1989 六四事件 vs 1990 臺灣三月學運（野百合運動）」比較表，以及第 123 頁課後閱讀〈中國社會底層的困境〉！",
      "method": "同時檢視經濟開放與政治管控的張力，並跨海比較兩岸 1989–1990 年學生運動的不同結果",
      "insight": "文革災難後，鄧小平於 1978 年推動「改革開放」，優先發展經濟並轉向市場經濟，於東南沿海設立深圳、珠海、汕頭、廈門、海南等經濟特區（利用臨近港澳臺與海運便利條件）吸引外資，帶動經濟起飛，深圳躍升為「北上廣深」千萬人口大城。然而經濟開放但政治嚴格管控：隨經濟教育水準提升，1989 年北京大學生聚集天安門廣場訴求政治民主改革，政府於 6 月 4 日派軍隊鎮壓釀成「六四天安門事件」，遭美國等西方國家經濟制裁，至今仍嚴格審查相關報導；對照隔年 1990 年臺灣李登輝主政下的三月學運（野百合運動），政府承諾改革並終止動員戡亂、落實總統直選，兩岸政治走向截然不同。1990 年代以後中國延續保守威權統治與開放經濟，加入 WTO、從英葡收回香港（1997）與澳門（1999）主權、主辦 2008 北京奧運與 2010 上海世博；但在繁榮表象下，面臨貧富差距擴大、沿海與內陸發展失衡、大學生低薪棲身地下室成為「蟻族／鼠族」、龐大「農民工（民工潮／北漂）」遭貼「低端人口」標籤，以及民主人士對共黨專政的挑戰。",
      "cue": "先走進 1982 年深圳合資電子廠與特區規劃室，查證為何改革開放選擇先在東南沿海設立「經濟特區」試行。",
      "steps": [
        {
          "id": "sz-reform",
          "label": "追查鄧小平改革開放與沿海經濟特區",
          "fragment": "特區起飛",
          "year": "西元 1978–1980 年代",
          "place": "深圳、珠海、汕頭、廈門與海南",
          "title": "歷經文革後中國為何推動「改革開放」？為什麼率先在東南沿海設立經濟特區？",
          "lead": "深圳合資工廠的流水線正高速運轉，牆上掛著經濟特區地圖。依序點選左側的 1978 轉折檔案、中央的沿海五大經濟特區地圖，以及右側的今日深圳福田天際線實景。",
          "investigation": {
            "media": "shenzhenReform",
            "alt": "1982 年深圳合資電子裝配廠內女工在明亮流水線組裝電路板，牆上掛著經濟特區規劃圖與效率標語，外商與工程師正在討論投資，35mm 電影實拍情境重建。",
            "caption": "1978 年鄧小平改革開放與東南沿海經濟特區吸引外資情境重建",
            "points": [
              {
                "clue": "sr-1978",
                "label": "1978 改革開放",
                "x": 18,
                "y": 42
              },
              {
                "clue": "sr-sez",
                "label": "東南沿海五特區",
                "x": 50,
                "y": 80
              },
              {
                "clue": "sr-boom",
                "label": "北上廣深崛起",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "sr-1978",
              "title": "左側政策轉折｜文革災難後，1978 年鄧小平推動「改革開放」優先發展經濟",
              "excerpt": [
                "zh-Hant",
                "歷經大躍進與文化大革命帶來的嚴重經濟衰退與民生困頓，**鄧小平**在 1976 年毛澤東逝世後逐漸掌握大權，於西元 **1978 年**起果斷放棄封閉的計畫經濟路線，推動**「改革開放」**政策，主張優先發展經濟、轉向市場經濟並「讓一部分人先富起來」！",
                "改革開放起因 · 依課本第 119、123 頁整理"
              ],
              "note": "回答課本第 119 頁提問：為什麼要推動改革開放？因為文革十年浩劫重創經濟與民生，中國迫切需要透過開放與市場機制挽救經濟、改善生活。",
              "sources": [
                "shenzhenSkyline"
              ]
            },
            {
              "id": "sr-sez",
              "title": "中央特區分布圖｜緊鄰港澳臺與海運門戶：深圳、珠海、汕頭、廈門與海南",
              "excerpt": [
                "zh-Hant",
                "為降低體制劇變風險並發揮區位優勢，中國選擇先在**東南沿海**劃設**經濟特區**——包括廣東的**深圳**（緊鄰香港）、**珠海**（緊鄰澳門）、**汕頭**、福建的**廈門**（鄰近臺灣）以及後來的**海南省**。透過優惠稅制與土地條件大規模**吸引外商與僑胞投資**，成功把中國工廠連結到全球市場！",
                "經濟特區空間選擇 · 依課本第 119 頁圖 2-5-10 整理"
              ],
              "note": "看地圖秒懂空間選址：深圳靠香港、珠海靠澳門、廈門對臺灣，都是為了就近吸引港澳臺資金技術並便於海運出口！",
              "sources": [
                "shenzhenSkyline"
              ]
            },
            {
              "id": "sr-boom",
              "title": "右側深圳天際線｜漁村變身千萬人口大都會，躍升「北上廣深」",
              "excerpt": [
                "zh-Hant",
                "改革開放帶來驚人的經濟成長：昔日邊陲小漁村**深圳**在短短數十年間高樓林立、科技與金融業雲集，成為與北京、上海、廣州並稱**「北上廣深」**的千萬級現代化大都市，展現特區試點的巨大經濟能量！",
                "深圳轉型奇蹟 · 依課本第 123 頁整理"
              ],
              "note": "點選下方現代深圳福田中心區高樓天際線實景放大觀察：難以想像四十多年前，這裡還是一片農田與漁港。",
              "image": {
                "media": "g8dl5Shenzhen",
                "alt": "從蓮花山俯瞰深圳福田中心區與摩天大樓群的現代城市實景照片。",
                "caption": "當代深圳福田中心區天際線實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "shenzhenSkyline"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "1978 年鄧小平推行改革開放後，率先在深圳、珠海、汕頭、廈門等東南沿海設立「經濟特區」。這種空間與政策選擇最核心的考量為何？",
            "options": [
              [
                "coastal",
                "利用東南沿海鄰近香港、澳門、臺灣與海運便利的區位條件，先在指定區域試行市場優惠政策以吸引外商投資、帶動經濟起飛"
              ],
              [
                "isolate",
                "因為東南沿海完全無法對外航運，設立特區是為了徹底斷絕與外商及國際市場的一切貿易往來"
              ],
              [
                "mao1949",
                "早在 1949 年建國當天毛澤東便已在全中國所有內陸省分同步廢除國營企業、全面改行市場經濟"
              ]
            ],
            "answer": [
              "coastal"
            ],
            "hint": "抓住兩關鍵：時間是 1978 年起鄧小平主政（不是 1949），空間是利用東南沿海緊鄰港澳臺與海運條件「吸引外商投資」！"
          },
          "seal": "第一枚時光碎片「特區起飛」入手！下一站前往 1989 年春末的北京廣場，檢視「經濟開放、政治緊縮」引發的六四天安門事件，並與隔年 1990 臺灣野百合學運展開對照！",
          "nextLabel": "前往 1989 北京對照六四與臺灣三月學運"
        },
        {
          "id": "sz-tiananmen",
          "label": "對照 1989 六四事件與 1990 臺灣三月學運",
          "fragment": "民主分岔",
          "year": "西元 1989–1990 年",
          "place": "北京天安門與臺北",
          "title": "「經改開放、政治緊縮」引發什麼衝突？1989 六四與 1990 臺灣三月學運的結果為何天差地別？",
          "lead": "1989 年春末陰天，北京廣場上聚集了要求民主改革的青年學生。依序點選左側的六四事件經過、中央的天安門地標與國際反應，以及右側的兩岸學運比較表。",
          "investigation": {
            "media": "shenzhenTiananmen",
            "alt": "1989 年 5 月陰天北京寬闊石板廣場，數百名穿 1980 年代夾克毛衣的大學生和平圍坐討論改革，遠處可見紅牆屋頂，35mm 電影實拍情境重建。",
            "caption": "1989 年六四天安門事件與 1990 年臺灣三月學運歷史對照情境重建",
            "points": [
              {
                "clue": "ta-cause",
                "label": "經濟開放政治緊",
                "x": 18,
                "y": 80
              },
              {
                "clue": "ta-june4",
                "label": "六四鎮壓與制裁",
                "x": 50,
                "y": 42
              },
              {
                "clue": "ta-compare",
                "label": "對照野百合學運",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "ta-cause",
              "title": "左側學潮背景｜經改帶來教育提升與貧富差距，青年走上天安門訴求民主自由",
              "excerpt": [
                "zh-Hant",
                "鄧小平雖在經濟上採開放措施，**政治上卻仍嚴格管控**、壓制言論且不容批評執政當局。隨著經濟與教育水準提升，加上改革帶來的物價與貧富差距問題，知識分子與大學生開始追求政治民主化。西元 **1989 年 4–5 月**，北京各大學學生借紀念改革派代表逝世聚集**天安門廣場**，提出民主與政治改革訴求，群眾抗爭愈演愈烈。",
                "六四背景 · 依課本第 119、121 頁圖 2-5-11 整理"
              ],
              "note": "看懂核心矛盾：「經濟開放、政治保守威權」的張力，正是 1989 年學生走上廣場要求民主自由的深層背景。",
              "sources": [
                "tiananmenGate"
              ]
            },
            {
              "id": "ta-june4",
              "title": "中央天安門地標｜6 月 4 日派軍鎮壓，遭西方經濟制裁且至今嚴格審查",
              "excerpt": [
                "zh-Hant",
                "面對龐大的民主訴求，中國政府最終於 **1989 年 6 月 4 日**派出解放軍以武力鎮壓驅散群眾，造成許多群眾傷亡，改革派官員亦被迫去職，史稱**「六四天安門事件」**。事後中國遭到**美國等西方國家經濟制裁**，一度衝擊經濟發展；當局也嚴格審查相關報導，中國民間至今仍無法自由討論六四事件。",
                "六四結果與影響 · 依課本第 119、121 頁整理"
              ],
              "note": "點選下方北京天安門地標實景放大觀察：同一座廣場，在 1919 年見證了五四學生運動、1949 年見證了建國典禮，也在 1989 年留下難以磨滅的歷史記憶。",
              "image": {
                "media": "g8dl5Tiananmen",
                "alt": "北京天安門城樓與廣場正面實景照片。",
                "caption": "北京天安門廣場地標實景（Wikimedia Commons，CC BY-SA 3.0）"
              },
              "sources": [
                "tiananmenGate"
              ]
            },
            {
              "id": "ta-compare",
              "title": "右側兩岸對照表｜1989 六四維持威權 vs 1990 臺灣三月學運（野百合）邁向全面民主",
              "excerpt": [
                "zh-Hant",
                "對照課本第 121 頁重要比較表：幾乎同一時間，海峽兩岸學生都發起集會爭取民主，結果卻截然相反——1989 年中國**六四事件**（鄧小平主政）以軍隊武力驅散收場，延續保守威權統治；而隔年 **1990 年臺灣三月學運（野百合運動）**（李登輝主政）訴求廢除《臨時條款》、解散國民大會、召開國是會議，政府選擇**承諾政治改革**，終止動員戡亂、修憲改選國會並於 1996 年實施總統直選！",
                "兩岸學運對照 · 依課本第 121 頁想一想表格整理"
              ],
              "note": "超高頻跨冊對比考題！1989 北京六四（武力鎮壓、維持威權）vs 1990 臺北三月野百合（政府回應改革、廢除臨時條款走向總統直選）！",
              "sources": [
                "tiananmenGate"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "對照課本第 121 頁「兩岸學生改革運動對照表」，將 1989 六四事件與 1990 臺灣三月學運（野百合運動）及共同點正確配對",
            "rows": [
              [
                "june4",
                "1989 年中國北京「六四天安門事件」（鄧小平主政）"
              ],
              [
                "lily",
                "1990 年臺灣臺北「三月學運／野百合運動」（李登輝主政）"
              ],
              [
                "common",
                "兩場分別發生在 1989 與 1990 年的學生集會共同特色"
              ]
            ],
            "options": [
              [
                "opt_lily",
                "訴求廢除《臨時條款》與召開國是會議；政府承諾政治改革，進而終止動員戡亂、改選國會並實施總統直選。"
              ],
              [
                "opt_common",
                "皆由青年學生發起集會向執政當局表達政治民主改革訴求，展現公民社會覺醒。"
              ],
              [
                "opt_june4",
                "政府派出解放軍以武力鎮壓驅散並遭西方經濟制裁，此後繼續維持保守威權統治且嚴格審查報導。"
              ]
            ],
            "answer": [
              "opt_june4",
              "opt_lily",
              "opt_common"
            ],
            "hint": "六四＝武力驅散、西方制裁、維持威權審查；三月學運＝承諾改革、終止動員戡亂與總統直選；共同點＝青年學生訴求民主改革。"
          },
          "seal": "第二枚時光碎片「民主分岔」到手！最後一站走進 21 世紀光鮮摩天樓與地下室巷弄並存的當代中國，檢視國際崛起背後的貧富差距與「蟻族／農民工」課題！",
          "nextLabel": "前往 21 世紀當代都市檢視崛起與挑戰"
        },
        {
          "id": "sz-modern",
          "label": "檢視 1990 年代後崛起與社會底層課題",
          "fragment": "繁榮課題",
          "year": "西元 1990 年代–21 世紀",
          "place": "香港、澳門、北京與全國城鄉",
          "title": "1990 年代以後中國取得哪些國際經濟成就？繁榮背後又面臨哪些嚴峻的社會與政治挑戰？",
          "lead": "暮色中玻璃金融大樓與簡陋老巷地下室僅一街之隔。依序點選左側的 WTO／港澳主權／奧運檔案、中央的香港金紫荊廣場實景，以及右側的「蟻族、鼠族與農民工」專題。",
          "investigation": {
            "media": "shenzhenModern",
            "alt": "21 世紀中國超大城市黃昏，背景是閃耀玻璃高樓與高架橋，前景老舊磚巷裡提著編織袋的農民工與年輕求職者經過昏暗地下室入口，35mm 電影實拍情境重建。",
            "caption": "1990 年代以後中國經濟與國際成就，以及城鄉失衡、蟻族與農民工課題情境重建",
            "points": [
              {
                "clue": "md-global",
                "label": "入世奧運與港澳",
                "x": 18,
                "y": 42
              },
              {
                "clue": "md-hk",
                "label": "收回香港與澳門",
                "x": 50,
                "y": 80
              },
              {
                "clue": "md-gap",
                "label": "蟻族與貧富差距",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "md-global",
              "title": "左側國際年表｜延續威權政治＋開放經濟，加入 WTO、主辦 2008 北京奧運與 2010 世博",
              "excerpt": [
                "zh-Hant",
                "1990 年代以後，鄧小平之後的歷任領袖（江澤民、胡錦濤、習近平）延續**保守威權統治＋開放經濟政策**：一面強調穩定、壓制異議分子，一面憑藉龐大勞動力與市場優勢大規模引進外資、鼓勵私營企業，並積極參與國際事務——包括加入**世界貿易組織（WTO）**、主辦 **2008 年北京奧運**、**2010 年上海世界博覽會**及推動「一帶一路」，躍升全球經濟大國！",
                "1990s 後國際崛起 · 依課本第 120–121、123 頁整理"
              ],
              "note": "記清楚這組並存特徵：「政治上保守威權、經濟上高度開放融入全球化」。",
              "sources": [
                "hkBauhinia"
              ]
            },
            {
              "id": "md-hk",
              "title": "中央香港灣仔地標｜以「一國兩制」陸續從英國與葡萄牙收回香港、澳門主權",
              "excerpt": [
                "zh-Hant",
                "在主權與外交方面，中國依照鄧小平提出的「一國兩制」方針，陸續於 **1997 年從英國手中收回香港**、**1999 年從葡萄牙手中收回澳門**的主權，設立特別行政區，結束兩地長達百年以上的歐洲殖民統治。",
                "收回港澳主權 · 依課本第 120–121 頁圖 2-5-13 整理"
              ],
              "note": "點選下方香港灣仔金紫荊廣場與會展中心（1997 年主權交接儀式舉辦地）實景照片放大觀察。",
              "image": {
                "media": "g8dl5Hk1997",
                "alt": "香港灣仔海濱金紫荊廣場與香港會議展覽中心建築實景照片。",
                "caption": "香港灣仔金紫荊廣場與會展中心實景（Wikimedia Commons，CC0）"
              },
              "sources": [
                "hkBauhinia"
              ]
            },
            {
              "id": "md-gap",
              "title": "右側巷弄與地下室｜貧富差距、城鄉失衡、低薪「蟻族／鼠族」與「北漂農民工」",
              "excerpt": [
                "zh-Hant",
                "在亮麗高樓與海外「爆買」表象背後，21 世紀中國面臨三大嚴峻課題：(1) **社會貧富差距急速擴大、沿海與內陸發展失衡**；(2) 大批找不到理想工作的大學畢業生領取微薄薪水、棲身惡劣空間或地下室，被稱為**「蟻族」、「鼠族」**，而龐大離鄉進城打零工的**「農民工」（民工潮／北漂）**更常遭歧視並被貼上「低端人口」標籤；(3) 民間民主人士對共產黨一黨專政的持續挑戰。",
                "繁榮背後的隱憂 · 依課本第 120、123 頁課後閱讀整理"
              ],
              "note": "對應課本第 123 頁延伸思考：為什麼出現「蟻族」與「鼠族」？因為改革開放轉向市場經濟創造富豪的同時，也造成城鄉差距與貧富差距急速擴大！",
              "sources": [
                "hkBauhinia"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "根據課本第 120、123 頁關於 1990 年代以後與 21 世紀中國發展的敘述，為什麼在「北上廣深」高樓林立、主辦北京奧運的同時，卻出現大批棲身地下室的「蟻族」、「鼠族」與「北漂農民工」？",
            "options": [
              [
                "gap",
                "改革開放轉向市場經濟雖帶動高速成長與富豪誕生，但也造成貧富差距急速擴大與沿海／內陸城鄉發展失衡，使許多青年畢業生與農村人口只能在大城市從事低薪底層工作"
              ],
              [
                "commune",
                "因為 21 世紀中國全面恢復 1958 年人民公社與土法煉鋼，禁止任何外商投資與私營企業運作"
              ],
              [
                "no_city",
                "因為北京、上海、廣州與深圳四座城市的人口急劇減少至不到十萬人，完全缺乏工商業活動"
              ]
            ],
            "answer": [
              "gap"
            ],
            "hint": "課本第 123 頁延伸思考指出：主因是改革開放轉向市場經濟後「貧富差距迅速擴大」加上「城鄉差距（沿海與內陸失衡）」！"
          },
          "seal": "恭喜集齊〈改革開放與當代中國〉三枚時光碎片！也圓滿完成八下第 5 課全課任務！整理證據提交結論吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站線索寫下結案結論：1978 年改革開放如何透過經濟特區與全球化改變中國面貌？為何在經濟起飛的同時卻爆發 1989 六四事件，且在 21 世紀面臨貧富差距與「蟻族／農民工」等挑戰？",
        "example": "歷經文革災難後，鄧小平於 1978 年推動「改革開放」，優先發展市場經濟，善用東南沿海緊鄰港澳臺與海運便利條件設立深圳、珠海、汕頭、廈門與海南等經濟特區吸引外資，深圳更蛻變為「北上廣深」大都會。1990 年代以後中國加入 WTO、從英葡收回香港與澳門主權並主辦北京奧運與上海世博，展現驚人經濟實力。然而當局維持「經濟開放、政治保守威權」路線：1989 年面對北京學生民主訴求派軍鎮壓爆發六四天安門事件（對比隔年臺灣三月野百合學運促成民主改革），遭西方制裁且至今嚴審言論；同時高度市場化也帶來貧富差距擴大、沿海與內陸發展失衡，以及大學生「蟻族／鼠族」與「北漂農民工」等嚴峻社會底層課題。",
        "sources": [
          "shenzhenSkyline",
          "tiananmenGate",
          "hkBauhinia"
        ]
      }
    },
    {
      "event": "korea-war",
      "kicker": "八年級下學期・第 6 課｜6-1 冷戰時期的東亞局勢",
      "sourceIntro": "八年級東亞史（八下第 6 課）｜冷戰時期的東亞局勢：二戰後美蘇「冷戰」對峙；1950–1953 韓戰（北緯 38 度線、美國聯合國軍麥克阿瑟援南韓 vs 蘇聯及中共「抗美援朝」志願軍）、美國第七艦隊巡防臺海與美援、1954《中美共同防禦條約》與 1/23 反共義士一二三自由日；1954 越南脫離法國分裂（北緯 17 度線）、1960s 越戰與落葉劑環境健康傷害、1973 美軍撤軍、1975 北越統一越南；中美蘇三國關係四階段（1950s 初中蘇友好 → 1950s 末交惡與 1969 邊界衝突 → 1970s 聯美制蘇、1972 尼克森訪中與 1979 中美建交 → 1989 戈巴契夫訪中正常化）。",
      "title": "冷戰東亞局勢與大三角",
      "checked": "2026-12-04",
      "poster": [
        "koreaWarOpening",
        "koreaWarTranscript",
        "1951 年冬雪朝鮮半島北緯 38 度線木牌檢查哨，寒風中軍車與士兵戒備，見證冷戰東亞熱戰前線，35mm 電影實拍情境重建。",
        "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"
      ],
      "subtitle": "美蘇冷戰如何在東亞引爆韓戰與越戰？中美蘇大三角的合縱連橫又如何改寫臺灣與世界命運？",
      "era": "1945–1989 年",
      "scene": "1950–1989 年｜板門店停戰屋・越南叢林稻田・1972 雪中長城",
      "opening": "第二次世界大戰結束後，以美國為首的反共陣營與以蘇聯為首的共產陣營形成相互對峙卻避免直接全面大戰的**「冷戰」**格局。然而在東亞，冷戰卻兩度擦槍走火成為殘酷的區域熱戰——**1950 年韓戰**不只讓美、蘇、中捲入北緯 38 度線激戰，更促使美國派第七艦隊協防臺灣海峽、提供「美援」改寫臺灣命運；**1960 年代越戰**則讓越南成為美蘇中角力場並留下落葉劑傷痛。更戲劇性的是，中蘇竟從 1950 年代的親密盟友走向 1969 年邊界開火，促成 1972 年美國總統尼克森登上長城、「聯美制蘇」的震撼大轉折！啟動三個座標，拆解冷戰東亞大棋局！",
      "bridge": "緊扣八下第 6 課 6-1 提問「冷戰局勢中，美蘇中三國如何在東亞地區競合？」、學習會考〈中華人民共和國建國後內政與外交發展〉與課後閱讀〈韓戰與反共義士〉！",
      "method": "同時追蹤東亞兩場代理人熱戰（韓戰、越戰）與中美蘇大三角關係四階段演變，並串連臺灣冷戰地位",
      "insight": "二戰後美蘇兩大陣營形成「冷戰」。在東亞：(1) 韓戰（1950–1953）：戰後朝鮮半島以北緯 38 度線分治（美援南韓、蘇援北韓），1950 年 6 月開戰，美國率聯合國軍（麥克阿瑟指揮）援南韓，中共喊「抗美援朝」派志願軍援北韓；同時美國派第七艦隊巡防臺灣海峽並提供軍事經濟外交「美援」、1954 簽《中美共同防禦條約》，大幅提升臺灣戰略地位；1953 年板門店停戰，1954 年 1 月 23 日約一萬四千名中國戰俘來臺稱「反共義士」（一二三自由日）。(2) 越戰：1954 年越南脫離法國殖民以北緯 17 度線分裂（美扶植南越、共黨控北越），1960 年代美國派兵援南越（並噴灑落葉劑造成嚴重環境與健康傷害）、蘇中援北越；1973 年美國因反戰撤軍，1975 年 4 月北越攻占西貢（胡志明市）統一越南。(3) 中美蘇大三角四階段：1950s 初「中蘇友好」（蘇援建設）→ 1950s 末「中蘇交惡」（毛不滿蘇聯控制內政外交、赫魯雪夫批評人民公社，蘇聯撤援、1969 邊界衝突）→ 1970s「中國聯美制蘇」（1972 尼克森訪北京、1979 中美建交並與中華民國斷交）→ 1980s 以後「中蘇關係正常化」（1989 戈巴契夫訪北京會鄧小平）。",
      "cue": "先踏入 1953 年板門店的簡樸木造停戰談判室，從北緯 38 度線軍隊照、第七艦隊臺海地圖與反共義士檔案，拆解韓戰如何重塑東亞與臺灣命運。",
      "steps": [
        {
          "id": "kw-korea",
          "label": "追查韓戰爆發、停戰協定與臺灣美援",
          "fragment": "韓戰風雲",
          "year": "西元 1950–1954 年",
          "place": "朝鮮半島北緯 38 度線與臺灣海峽",
          "title": "1950 年韓戰如何體現美蘇冷戰對抗？這場戰爭為何成為臺灣命運的重大轉折點？",
          "lead": "板門店談判桌上攤開著北緯 38 度線與臺灣海峽地圖。依序點選左側的冷戰與 38 度線檔案、中央的聯合國軍跨線歷史照，以及右側的第七艦隊、美援與「一二三自由日」。",
          "investigation": {
            "media": "koreaWarPanmunjom",
            "alt": "1953 年板門店簡樸木造停戰屋內，兩張綠色毛呢長桌擺放停戰協定與朝鮮半島、臺灣海峽地圖，雙方軍事代表隔桌而坐，35mm 電影實拍情境重建。",
            "caption": "1950–1953 年韓戰、板門店停戰協定與第七艦隊協防臺海情境重建",
            "points": [
              {
                "clue": "kr-coldwar",
                "label": "冷戰與北緯38度",
                "x": 18,
                "y": 42
              },
              {
                "clue": "kr-war",
                "label": "韓戰與停戰協定",
                "x": 50,
                "y": 80
              },
              {
                "clue": "kr-taiwan",
                "label": "第七艦隊與義士",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "kr-coldwar",
              "title": "左側冷戰地圖｜二戰後美蘇陣營「冷戰」對峙，朝鮮半島以北緯 38 度線分裂",
              "excerpt": [
                "zh-Hant",
                "二戰結束後，世界分為以**美國**為首的反共陣營與以**蘇聯**為首的共產陣營，雙方相互對峙抑制卻避免爆發全面世界大戰，稱為**「冷戰」**。在東亞，朝鮮半島戰後以**北緯 38 度線**一分為二：美國支持親西方的**南韓（大韓民國）**，蘇聯則支持共產政權**北韓（朝鮮民主主義人民共和國）**。",
                "冷戰與南北韓分治 · 依課本第 126、133 頁圖 2-6-1 整理"
              ],
              "note": "記清楚關鍵經緯度界線：南北韓分界＝**北緯 38 度線**（等下一站的南北越則是北緯 17 度線，別搞混囉！）。",
              "sources": [
                "korea38Parallel"
              ]
            },
            {
              "id": "kr-war",
              "title": "中央 38 度線軍隊照｜1950 韓戰美蘇中捲入，1953 板門店僅簽「軍事停戰」未簽和約",
              "excerpt": [
                "zh-Hant",
                "西元 **1950 年 6 月**，北韓南侵引爆**韓戰**。美國結合聯合國盟友在麥克阿瑟指揮下出兵援南韓；中華人民共和國亦高喊**「抗美援朝」**派遣「人民志願軍」支援北韓，美蘇中勢力正面交鋒！激戰三年後，各方於 **1953 年**在**板門店**簽署停戰協定（設立停戰線與非軍事區，**只是停止軍事敵對、政治上仍未統一**），此後美國派兵駐守南韓並巡航東亞防堵共產擴張。",
                "韓戰經過與停戰 · 依課本第 126、133 頁圖 2-6-2 整理"
              ],
              "note": "點選下方韓戰期間聯合國軍隊準備跨越北緯 38 度線的真實歷史照片放大觀察：雙方雖在 1953 年停火，朝鮮半島至今仍處於分治狀態。",
              "image": {
                "media": "g8dl6Korea38",
                "alt": "韓戰期間聯合國軍士兵乘軍用卡車在朝鮮半島準備跨越北緯 38 度線的歷史黑白照片。",
                "caption": "韓戰聯合國軍跨越北緯 38 度線歷史照（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "korea38Parallel"
              ]
            },
            {
              "id": "kr-taiwan",
              "title": "右側臺海協防檔案｜美國派第七艦隊巡臺海與「美援」，1954 萬餘反共義士來臺",
              "excerpt": [
                "zh-Hant",
                "韓戰徹底改寫了中華民國在臺灣的命運！原本對遷臺政府不抱好感的美國，因韓戰重新評估臺灣的戰略價值，立即派遣**第七艦隊巡防臺灣海峽**、提供軍事經濟外交**「美援」**，並於 **1954 年簽訂《中美共同防禦條約》**，穩定了風雨飄搖的臺灣局勢。此外，韓戰中被俘的約一萬四千名中國士兵選擇來臺，於 **1954 年 1 月 23 日**起抵臺，政府稱其為**「反共義士」**並將 1 月 23 日定為**「一二三自由日」**！",
                "韓戰對臺灣的意義 · 依課本第 126、129 頁超連結與第 133 頁課後閱讀整理"
              ],
              "note": "對應課本第 133 頁延伸思考：韓戰讓美國把臺灣納入亞太防共島鏈、建立緊密同盟，替臺灣贏得了戰後安全保障與經濟發展的寶貴契機！",
              "sources": [
                "korea38Parallel"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "1950 年 6 月朝鮮半島爆發韓戰，原本遠在東北亞的戰火卻對海峽兩岸與臺灣產生極為關鍵的轉折影響。下列敘述何者完全符合史實？",
            "options": [
              [
                "taiwan",
                "中國高喊「抗美援朝」派志願軍援北韓；美國則重新重視臺灣戰略地位，派第七艦隊巡防臺灣海峽、提供「美援」並於 1954 年簽訂《中美共同防禦條約》"
              ],
              [
                "peace",
                "1953 年板門店簽署停戰協定後，南韓與北韓立即合併成立統一的單一中央政府，美軍也從此完全撤出東亞"
              ],
              [
                "no_us",
                "韓戰期間美國與蘇聯皆完全未介入朝鮮半島，並與臺灣斷絕了一切軍事與經濟往來"
              ]
            ],
            "answer": [
              "taiwan"
            ],
            "hint": "韓戰兩大重點：(1) 1953 板門店僅是停戰而非統一；(2) 美國派第七艦隊巡防臺海、提供美援並於 1954 簽共同防禦條約！"
          },
          "seal": "第一枚時光碎片「韓戰風雲」入手！下一站飛往 1960 年代潮濕低雲的越南稻田與叢林，解密越戰如何從反殖民獨立演變成美蘇冷戰角力場！",
          "nextLabel": "前往 1960 年代越南查證越戰與統一"
        },
        {
          "id": "kw-vietnam",
          "label": "追查南北越分裂、越戰與 1975 統一",
          "fragment": "越戰角力",
          "year": "西元 1954–1975 年",
          "place": "越南北緯 17 度線・河內與西貢",
          "title": "越南脫離法國殖民後為何爆發長達二十年的越戰？這場戰爭如何結束並留下什麼傷痕？",
          "lead": "季風低雲籠罩越南水田，遠方軍用直升機低空掠過樹梢。依序點選左側的 1954 北緯 17 度線分裂圖、中央的 1966 越戰直升機與落葉劑檔案，以及右側的 1973 撤軍與 1975 西貢易手。",
          "investigation": {
            "media": "koreaWarVietnam",
            "alt": "1960 年代末潮濕陰天的越南稻田與椰林河岸，遠方一架美軍運輸直升機低飛，戴斗笠的越南農民在田埂間仰望天空，35mm 電影實拍情境重建。",
            "caption": "1954 年南北越分裂、1960 年代越戰擴大與 1975 年北越統一越南情境重建",
            "points": [
              {
                "clue": "vn-1954",
                "label": "脫法與北緯17度",
                "x": 18,
                "y": 80
              },
              {
                "clue": "vn-orange",
                "label": "美蘇中介入落葉劑",
                "x": 50,
                "y": 42
              },
              {
                "clue": "vn-1975",
                "label": "撤軍與西貢統一",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "vn-1954",
              "title": "左側 1954 越南形勢圖｜脫離法國殖民後以北緯 17 度線分裂為北越（共產）與南越（反共）",
              "excerpt": [
                "zh-Hant",
                "西元 **1954 年**，越南成功脫離**法國**的殖民統治，卻隨即在冷戰意識形態下以**北緯 17 度線**分裂為二：北方是共產黨控制的**越南民主共和國（北越，首都河內）**，南方是美國扶植的**越南共和國（南越，首都西貢）**，雙方很快便為了統一與政體爆發內戰！",
                "越南分裂背景 · 依課本第 127 頁圖 2-6-3 整理"
              ],
              "note": "對比韓戰與越戰：韓戰（1950）分界在北緯 **38 度線**；越南（1954）脫離法國後分界在北緯 **17 度線**！",
              "sources": [
                "vietnamUh1d"
              ]
            },
            {
              "id": "vn-orange",
              "title": "中央 1966 越戰直升機照｜美援南越、蘇中援北越，美軍噴灑落葉劑釀長遠傷害",
              "excerpt": [
                "zh-Hant",
                "1960 年代，美國為防堵共產勢力在東南亞擴散，大規模派兵援助南越（1961 起派兵）；**蘇聯與中國則分別援助北越**，使越南追求統一的內戰擴大為**美蘇兩大陣營的冷戰角力場**！越戰期間美軍為清剿隱藏在熱帶叢林的越共，大量噴灑劇毒化學**「落葉劑」**，造成越南嚴重的**環境生態破壞並長期傷害人民健康**。",
                "越戰擴大與落葉劑 · 依課本第 127 頁圖 2-6-4 整理"
              ],
              "note": "點選下方 1966 年越戰美軍 UH-1D 直升機機降作戰的真實歷史照片放大觀察：現代科技投入熱帶叢林戰，讓軍民付出慘重代價。",
              "image": {
                "media": "g8dl6Vietnam",
                "alt": "1966 年越戰期間美軍 UH-1D 運輸直升機在越南草地起降支援步兵的歷史彩色照片。",
                "caption": "1966 年越戰美軍 UH-1D 直升機歷史照（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "vietnamUh1d"
              ]
            },
            {
              "id": "vn-1975",
              "title": "右側 1975 西貢電報｜1973 美國反戰撤軍，1975 北越攻占西貢（胡志明市）統一越南",
              "excerpt": [
                "zh-Hant",
                "深陷越戰泥淖造成龐大美軍傷亡與財政負擔，美國國內**反戰聲浪高漲**，終於在西元 **1973 年自越南撤軍**。失去美軍直接支援的南越迅速潰敗，西元 **1975 年 4 月**北越軍隊攻占南越首都**西貢（後改稱胡志明市）**，由共產政權**統一越南**，長達二十年的越戰正式落幕！",
                "美軍撤軍與北越統一 · 依課本第 127 頁圖 2-6-5 整理"
              ],
              "note": "比較兩場冷戰熱戰的最終結局：韓戰（1953 停戰、至今仍南北分治）vs 越戰（1973 美軍撤軍、1975 北越統一全國）！",
              "sources": [
                "vietnamUh1d"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "依時間先後排列 1954–1975 年越南從脫離歐洲殖民到國家統一的四個關鍵轉折",
            "options": [
              [
                "us_out",
                "1973 年美國因國內反戰聲浪高漲，正式自越南撤軍"
              ],
              [
                "split",
                "1954 年越南脫離法國殖民統治，卻以北緯 17 度線分裂為北越與南越"
              ],
              [
                "unify",
                "1975 年 4 月北越軍隊占領南越首都西貢（今胡志明市），統一越南結束越戰"
              ],
              [
                "escalate",
                "1960 年代美國派兵援助南越、蘇聯與中國援助北越，越戰擴大並發生噴灑落葉劑浩劫"
              ]
            ],
            "answer": [
              "split",
              "escalate",
              "us_out",
              "unify"
            ],
            "hint": "順著 1954 → 1960s → 1973 → 1975 排列：脫法分裂 → 美蘇中介入擴大 → 美國反戰撤軍 → 北越占領西貢統一。"
          },
          "seal": "第二枚時光碎片「越戰角力」到手！最後一站登上 1972 年冬雪皚皚的萬里長城，親手拆解「中美蘇大三角」從友好、翻臉到聯美制蘇的四階段外交大戲！",
          "nextLabel": "登上 1972 雪中長城解密中美蘇大三角"
        },
        {
          "id": "kw-triangle",
          "label": "拆解中美蘇三國關係的四階段劇變",
          "fragment": "大三角棋",
          "year": "西元 1950–1989 年",
          "place": "北京、長城與中蘇邊界",
          "title": "原本同屬共產陣營的中蘇為何翻臉開火？1972 年尼克森訪北京又為何震撼整個冷戰世界？",
          "lead": "冬日白雪覆蓋著萬里長城烽火台，美中代表正並肩遠眺。依序點選左側的 1950s 中蘇由友轉惡檔案、中央的 1972 尼克森登長城原照，以及右側的 1979 建交與 1989 戈巴契夫訪中。",
          "investigation": {
            "media": "koreaWarTriangle",
            "alt": "1972 年冬雪萬里長城城牆上，穿厚呢大衣的美國代表團與穿中山裝的中國外交人員握手交談，身後是皚皚雪山，35mm 電影實拍情境重建。",
            "caption": "1950–1989 年中蘇友好、交惡、1972 尼克森訪中聯美制蘇與中蘇正常化情境重建",
            "points": [
              {
                "clue": "tr-sino-sov",
                "label": "中蘇友好到交惡",
                "x": 18,
                "y": 42
              },
              {
                "clue": "tr-nixon",
                "label": "1972 聯美制蘇",
                "x": 50,
                "y": 80
              },
              {
                "clue": "tr-1989",
                "label": "1979建交與89正常化",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "tr-sino-sov",
              "title": "左側兩張海報對比｜1950s 初「中蘇友好」 → 1950s 末「中蘇交惡」至 1969 邊界開火",
              "excerpt": [
                "zh-Hant",
                "**階段一（1950 年代初期｜中蘇友好）**：中共因蘇聯支持興起，建國後採親蘇政策，蘇聯提供資金、技術與人才協助建設。**階段二（1950 年代末期｜中蘇交惡）**：毛澤東認為蘇聯企圖控制中國內政與外交（加上蘇聯領袖**赫魯雪夫**嘲諷中國人民公社「碰得頭破血流」），雙方迅速交惡，蘇聯全面撤走援助；至 **1969 年**中蘇更因邊界糾紛兵戎相見，關係降至冰點，文革時中國甚至喊出同時「反美、反蘇」！",
                "中蘇由友轉惡 · 依課本第 128、132 頁圖 2-6-6、2-6-7 整理"
              ],
              "note": "對應課本第 132 頁學習會考：赫魯雪夫批評的是 1958「大躍進」的人民公社，中共視其干涉內政，成為中蘇交惡的經典寫照！",
              "sources": [
                "nixonGreatWall1972"
              ]
            },
            {
              "id": "tr-nixon",
              "title": "中央 1972 長城原照｜1970 年代「中國聯美制蘇」：1972 尼克森訪北京震撼全球",
              "excerpt": [
                "zh-Hant",
                "**階段三（1970 年代｜中國聯美制蘇）**：面對蘇聯大軍壓境的威脅，毛澤東希望改善中美關係；而正苦於越戰與蘇聯擴張的美國，也希望拉攏中國以制衡蘇聯（「聯中制蘇」）。西元 **1972 年**，美國總統**尼克森**破冰訪問北京並登上萬里長城，結束美中二十餘年敵對，震驚世界冷戰格局！",
                "1972 尼克森訪中 · 依課本第 128 頁圖 2-6-8 整理"
              ],
              "note": "點選下方美國國家檔案館珍藏的 1972 年 2 月尼克森登上雪中長城真實原版彩照放大觀察：沒有永遠的朋友或敵人，國家利益徹底改寫了冷戰版圖。",
              "image": {
                "media": "g8dl6Nixon",
                "alt": "1972 年 2 月美國總統尼克森身著駝色毛領大衣站在覆雪萬里長城城垣遠眺的歷史彩色原照。",
                "caption": "1972 年美國總統尼克森登上長城原照（美國國家檔案館／Wikimedia Commons 公有領域）"
              },
              "sources": [
                "nixonGreatWall1972"
              ]
            },
            {
              "id": "tr-1989",
              "title": "右側 1979 與 1989 外交電文｜1979 中美建交（美臺斷交），1989 戈巴契夫訪中正常化",
              "excerpt": [
                "zh-Hant",
                "美中破冰後互動日趨頻繁，終於在西元 **1979 年**正式**建立外交關係**（美國同時與中華民國斷交，衝擊臺灣外交）。進入 **階段四（1980 年代以後｜中蘇關係正常化）**：鄧小平推動改革開放需要和平周邊環境，西元 **1989 年**蘇聯領袖**戈巴契夫**訪問北京與鄧小平會面，中蘇兩國終結三十年對峙、恢復正常交往！",
                "建交與正常化 · 依課本第 121、128 頁圖 2-6-9 整理"
              ],
              "note": "背熟四階段年份座標：1950s 初中蘇友好 → 1950s 末交惡（1969 邊界衝突）→ 1972 尼克森訪中＆1979 中美建交 → 1989 戈巴契夫訪中正常化！",
              "sources": [
                "nixonGreatWall1972"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "對照課本第 128 頁「中美蘇三國關係變化」，依時間先後排列 1950–1989 年間的四個關鍵外交階段",
            "options": [
              [
                "nixon",
                "1970 年代中國「聯美制蘇」：1972 美國總統尼克森訪問北京、1979 中美正式建交"
              ],
              [
                "split",
                "1950 年代末期「中蘇交惡」：蘇聯撤走援助，1969 年兩國因邊界糾紛兵戎相見"
              ],
              [
                "gorb",
                "1980 年代以後「中蘇關係正常化」：1989 年蘇聯領袖戈巴契夫訪問北京會見鄧小平"
              ],
              [
                "friend",
                "1950 年代初期「中蘇友好」：中華人民共和國採親蘇政策，蘇聯提供資金與技術援助建設"
              ]
            ],
            "answer": [
              "friend",
              "split",
              "nixon",
              "gorb"
            ],
            "hint": "沿著 1950s 初 → 1950s 末／1969 → 1972／1979 → 1989 排：中蘇友好 → 中蘇交惡 → 聯美制蘇 → 中蘇正常化！"
          },
          "seal": "恭喜集齊〈冷戰東亞局勢與大三角〉三枚時光碎片！整理證據提交調查結論吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站線索寫下結案結論：冷戰期間（1950–1989 年）美、蘇、中三強在韓戰、越戰與外交棋局中如何競合？這些變化又對臺灣與東亞各國帶來哪些深遠影響？",
        "example": "二戰後美蘇進入冷戰對峙，在東亞兩度爆發區域熱戰：1950 年朝鮮半島在北緯 38 度線爆發韓戰，美國率聯合國軍援南韓、中共「抗美援朝」援北韓，至 1953 年板門店停戰（維持分治）；韓戰同時促使美國派第七艦隊巡防臺灣海峽、提供「美援」並於 1954 年簽訂《中美共同防禦條約》（同年萬餘反共義士抵臺定一二三自由日），大幅鞏固臺灣安全。越南於 1954 年脫離法國殖民後以北緯 17 度線分裂，1960 年代美援南越並噴灑落葉劑、蘇中援北越，直到 1973 年美軍因反戰撤軍、1975 年北越攻占西貢統一全國。外交上中美蘇大三角則歷經 1950s 初中蘇友好、1950s 末中蘇交惡（1969 邊界衝突）、1970s 聯美制蘇（1972 尼克森訪北京、1979 中美建交並與中華民國斷交），到 1989 年戈巴契夫訪中恢復中蘇正常化，牽動整個當代東亞局勢。",
        "sources": [
          "korea38Parallel",
          "vietnamUh1d",
          "nixonGreatWall1972"
        ]
      }
    },
    {
      "event": "asean",
      "kicker": "八年級下學期・第 6 課｜6-2 東南亞地區國際組織的發展",
      "sourceIntro": "八年級東亞史（八下第 6 課）｜東南亞地區國際組織的發展：韓戰後美國太平洋島鏈防堵共產、1954 成立「東南亞公約組織（東約 SEATO）」軍事聯盟、越戰西方成員不願出兵且多數東南亞國拒依附美蘇、1977 東約解散；1967 印尼等國在泰國曼谷成立「東南亞國家協會（東協 ASEAN）」推動自主區域經濟與安全合作、至 2025 年達 11 會員國（含東帝汶）、印尼雅加達祕書處；中華民國與東協互動：華僑投資、1970s 強化經貿、1990s 臺商赴東協設廠與引進東南亞勞工、近年「新南向政策」（玉山論壇、經貿人才資源與大學志工交流）。",
      "title": "東南亞國際組織與東協",
      "checked": "2026-12-04",
      "poster": [
        "aseanOpening",
        "aseanTranscript",
        "1967 年 8 月泰國曼谷陽光外交大廳，五國代表在放有《曼谷宣言》與熱帶蘭花的長桌後握手合影，35mm 電影實拍情境重建。",
        "35mm 電影實拍情境重建 · 開場旁白與分鏡稿"
      ],
      "subtitle": "為什麼冷戰時期美國主導的「東約」黯然解散，東南亞自主成立的「東協」卻壯大成十一國經濟引擎？",
      "era": "1954–2025 年",
      "scene": "1954–2025 年｜馬尼拉東約廳・雅加達東協峰會・東南亞臺商園區",
      "opening": "冷戰初期，美國為防堵共產勢力在亞洲擴張，在 1954 年主導成立軍事聯盟**「東南亞公約組織（東約 SEATO）」**，卻因西方成員在越戰不願出兵、多數東南亞國家更不願依附美蘇兩強，最終在 1977 年走入歷史。相反地，1967 年由印尼等東南亞國家自主在泰國曼谷創立的**「東南亞國家協會（東協 ASEAN）」**，不選邊站、聚焦區域經濟與安全合作，到了 **2025 年已壯大至 11 個會員國**（納入東帝汶）！從早年華僑投資、1990 年代臺商赴南洋設廠與東南亞移工來臺，到近年臺灣的**「新南向政策」**，東協早已與我們的日常生活密不可分。走進最後三個座標，完成八年級下學期全冊時空旅程！",
      "bridge": "緊扣八下第 6 課 6-2 提問「美國如何介入東南亞局勢？東南亞國家又如何因應？」，對照圖 2-6-11 東約分布圖、圖 2-6-14 東協 11 會員國（2025 最新版）與臺灣新南向政策！",
      "method": "比較外力主導的軍事同盟（東約）與區域自主的經貿合作組織（東協），連結臺灣與東南亞的當代互動",
      "insight": "韓戰爆發後，美國為沿第一島鏈防堵共產勢力擴散，陸續與亞洲國家簽訂協防條約（含 1954 中美共同防禦條約），並於 1954 年主導成立軍事聯盟「東南亞公約組織（簡稱東約 SEATO）」，成員包括美、英、法、澳、紐、巴基斯坦及東南亞的泰國、菲律賓。但越戰期間東約西方成員不願出兵支援美軍，多數東南亞國家亦不願依附美蘇而拒入東約，隨各國陸續與中國建交，東約於 1977 年解散。1960 年代隨東亞局勢變動，東南亞各國渴望自主發展，由印尼為首的五國（印尼、馬來西亞、菲律賓、新加坡、泰國）於 1967 年在泰國曼谷成立「東南亞國家協會（簡稱東協 ASEAN）」，推動區域經濟與安全合作，祕書處設於印尼雅加達，至 2025 年已有 11 個會員國（五創始國＋汶萊、越南、寮國、緬甸、柬埔寨、東帝汶）。臺灣與東南亞往來密切：早期重視華僑投資、1970 年代加強經貿、1990 年代因應臺灣勞工短缺與土地成本提高，鼓勵臺商赴東協設廠並引進東南亞勞工；近年側重「新南向政策」（玉山論壇、經貿人才資源與志工交流），壯大中的東協成為臺灣連結全球貿易的重要夥伴。",
      "cue": "先來到 1954 年馬尼拉的冷戰外交會議室，檢查第一島鏈防務地圖與「東約（SEATO）」領袖照，找出它為何僅維持二十三年便解散。",
      "steps": [
        {
          "id": "as-seato",
          "label": "追查太平洋防堵與東約（SEATO）興衰",
          "fragment": "東約落幕",
          "year": "西元 1954–1977 年",
          "place": "菲律賓馬尼拉與西太平洋島鏈",
          "title": "美國為何在 1954 年成立「東南亞公約組織（東約）」？它又為什麼在 1977 年解散？",
          "lead": "馬尼拉白色議事廳長桌上攤開著西太平洋島鏈地圖。依序點選左側的第一島鏈協防圖、中央的東約（SEATO）馬尼拉會議歷史照，以及右側的 1977 解散公文。",
          "investigation": {
            "media": "aseanSeato",
            "alt": "1954 年馬尼拉冷戰外交會議室長桌鋪開西太平洋島鏈與東南亞地圖，歐美與亞洲代表身穿西裝與軍常服圍桌研商，35mm 電影實拍情境重建。",
            "caption": "1954–1977 年美國太平洋防共體系與東南亞公約組織（東約）興衰情境重建",
            "points": [
              {
                "clue": "se-chain",
                "label": "第一島鏈與防共",
                "x": 18,
                "y": 42
              },
              {
                "clue": "se-seato",
                "label": "1954 東約成立",
                "x": 50,
                "y": 80
              },
              {
                "clue": "se-end",
                "label": "1977 失靈解散",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "se-chain",
              "title": "左側太平洋島鏈圖｜韓戰後美國沿第一島鏈簽訂協防條約（含 1954 中美共同防禦條約）",
              "excerpt": [
                "zh-Hant",
                "1950 年韓戰爆發後，美國為防堵蘇聯與中國等共產勢力向太平洋擴散，沿著日本、臺灣、菲律賓串起西太平洋**「第一島鏈」**防線，陸續與亞洲盟國簽訂雙邊協防條約（包括 1954 年與中華民國簽訂**《中美共同防禦條約》**），將西太平洋納入反共圍堵網。",
                "太平洋防堵 · 依課本第 129 頁圖 2-6-10 與超連結整理"
              ],
              "note": "把 6-1 與 6-2 扣起來：美國在東北亞靠韓戰駐軍與雙邊防禦條約圍堵，在東南亞則想進一步組建集體軍事聯盟——東約！",
              "sources": [
                "seatoManila"
              ]
            },
            {
              "id": "se-seato",
              "title": "中央馬尼拉東約照｜1954 年美國成立軍事聯盟「東約（SEATO）」，東南亞僅兩國加入",
              "excerpt": [
                "zh-Hant",
                "西元 **1954 年**，美國主導成立**「東南亞公約組織」（簡稱「東約」，SEATO）**，企圖透過軍事聯盟把整個東南亞納入反共體系。然而細看會員國名單（美、英、法、澳、紐、巴基斯坦、泰國、菲律賓），真正位在東南亞的竟然只有**泰國與菲律賓**兩國，多數東南亞新興國家皆因不願捲入美蘇冷戰而拒絕加入！",
                "東約成立與限制 · 依課本第 129 頁圖 2-6-11 整理"
              ],
              "note": "點選下方馬尼拉東約（SEATO）會議各國領袖在菲律賓國會前合影的真實歷史照片放大觀察：名為「東南亞」公約，實則由西方大國主導。",
              "image": {
                "media": "g8dl6Seato",
                "alt": "東南亞公約組織（SEATO）馬尼拉會議期間各國代表站立於菲律賓國會建築前合影的歷史彩色照片。",
                "caption": "東約（SEATO）馬尼拉會議領袖合影（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "seatoManila"
              ]
            },
            {
              "id": "se-end",
              "title": "右側解散公告｜越戰西方盟國不願出兵、各國與中國建交，東約終在 1977 年解散",
              "excerpt": [
                "zh-Hant",
                "東約存在三大致命弱點：(1) **越戰期間，東約中的英、法等西方成員國均不願出兵支援美軍**；(2) **多數東南亞國家不願依附美國或蘇聯，拒絕加入**；(3) 1970 年代美中破冰後，東南亞各國陸續與中國建交。東約徹底失去反共軍事防堵功能，最終在西元 **1977 年正式解散**！",
                "東約解散原因 · 依課本第 129 頁整理"
              ],
              "note": "分清「東約」與「東協」這兩個只差一字的組織！東約（1954–1977）＝美國主導、冷戰反共「軍事聯盟」、已解散；東協（1967 至今）＝東南亞自主、經貿安全合作、壯大至 11 國！",
              "sources": [
                "seatoManila"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "1954 年美國主導成立「東南亞公約組織（東約，SEATO）」，卻在 1977 年宣告解散。下列哪一組原因最準確解釋東約失靈與解散的背景？",
            "options": [
              [
                "seato_fail",
                "越戰期間西方成員國不願出兵支援美軍，多數東南亞國家不願依附美蘇而拒入，加上各國陸續與中國建交使東約失去原有功能"
              ],
              [
                "merge_ussr",
                "因為蘇聯與北越在 1977 年正式加入東約並將其改組為共產經濟聯盟"
              ],
              [
                "no_trade",
                "因為東南亞十一個國家早在 1954 年就全部加入東約並統一成單一聯邦國家"
              ]
            ],
            "answer": [
              "seato_fail"
            ],
            "hint": "課本第 129 頁明確列出三大主因：越戰西方成員不願出兵、多數東南亞國不願依附美蘇拒入、各國陸續與中國建交！"
          },
          "seal": "第一枚時光碎片「東約落幕」入手！下一站走進 2025 年陽光耀眼的東南亞國際峰會大廳，見證 1967 年自主誕生的「東協（ASEAN）」如何壯大成十一國區域引擎！",
          "nextLabel": "前往東協峰會查證東協十一國崛起"
        },
        {
          "id": "as-asean",
          "label": "查證東協（ASEAN）成立與十一國版圖",
          "fragment": "東協自主",
          "year": "西元 1967–2025 年",
          "place": "泰國曼谷、印尼雅加達與吉隆坡",
          "title": "東南亞各國為何於 1967 年另創「東協」？它與「東約」本質有何不同，今日又擴大到幾個會員國？",
          "lead": "現代玻璃峰會大廳映照著東南亞十一國國旗與區域合作地圖。依序點選左側的 1967《曼谷宣言》、中央的東協峰會實景照與雅加達祕書處，以及右側的 2025 十一國版圖。",
          "investigation": {
            "media": "aseanSummit",
            "alt": "2025 年東南亞現代峰會玻璃大廳內，身著傳統蠟染花布與正式西裝的多國代表圍繞東南亞十一國合作地圖熱烈交流，35mm 電影實拍情境重建。",
            "caption": "1967 年曼谷創立東協（ASEAN）至 2025 年十一國區域合作情境重建",
            "points": [
              {
                "clue": "as-1967",
                "label": "1967 曼谷成立",
                "x": 18,
                "y": 80
              },
              {
                "clue": "as-11",
                "label": "2025 達十一國",
                "x": 50,
                "y": 42
              },
              {
                "clue": "as-diff",
                "label": "東約與東協對照",
                "x": 82,
                "y": 80
              }
            ]
          },
          "clues": [
            {
              "id": "as-1967",
              "title": "左側 1967 曼谷宣言｜不依附美蘇、追求自主發展，五國於泰國曼谷創立「東協」",
              "excerpt": [
                "zh-Hant",
                "隨著 1960 年代東亞國際局勢轉變，東南亞各國希望擺脫美蘇冷戰牽制、走向自主發展，積極推展**區域經濟、社會文化與安全合作**。由**印尼**為首的東南亞五國（印尼、馬來西亞、菲律賓、新加坡、泰國）於西元 **1967 年**在**泰國曼谷**簽署《曼谷宣言》，正式成立**「東南亞國家協會」（簡稱「東協」，ASEAN）**！",
                "東協成立 · 依課本第 130 頁整理"
              ],
              "note": "記清楚地點與核心精神：1967 年在「泰國曼谷」成立，但總部「東協祕書處」設於倡議領頭國「印尼雅加達」！",
              "sources": [
                "aseanSummit2023"
              ]
            },
            {
              "id": "as-11",
              "title": "中央峰會實景照｜至 2025 年共有 11 個會員國，涵蓋中南半島與南洋群島",
              "excerpt": [
                "zh-Hant",
                "冷戰結束後，原屬不同意識形態的越南、寮國、緬甸、柬埔寨及汶萊陸續加入，而最新成員**東帝汶**亦完成入會——**至西元 2025 年止，東協共有 11 個會員國**，人口超過六億、自然與人力資源極為豐沛，吸引世界各國高度投資與合作！",
                "東協 11 會員國 · 依課本第 130 頁圖 2-6-12 至 2-6-14 整理"
              ],
              "note": "點選下方印尼雅加達東協峰會真實照片放大觀察：114 學年度最新版課本已更新為「至 2025 年止共 11 個會員國（含東帝汶）」，別再停在舊版的十國囉！",
              "image": {
                "media": "g8dl6Asean",
                "alt": "印尼雅加達舉行之東協領袖峰會歡迎合影現場彩色實景照片，背景有 ASEAN 標誌。",
                "caption": "印尼雅加達東協（ASEAN）領袖峰會實景照（Wikimedia Commons 公有領域）"
              },
              "sources": [
                "aseanSummit2023"
              ]
            },
            {
              "id": "as-diff",
              "title": "右側比較白板｜東約（美主導軍事反共、已解散） vs 東協（自主經貿安全、持續壯大）",
              "excerpt": [
                "zh-Hant",
                "把兩組織並排比較一目了然：**東約（SEATO，1954–1977）**由美國發起、屬冷戰反共軍事聯盟、東南亞國家參與度低，終告解散；**東協（ASEAN，1967–今）**由印尼等東南亞國家自主發起、在各國保持主權獨立前提下推動經濟文化與區域和平合作，至今已成為舉足輕重的區域整合典範！",
                "組織本質對照 · 依課本第 129–130 頁整合"
              ],
              "note": "記住一個關鍵字：「自主」。因為符合區域各國共同利益而非大國冷戰棋子，東協才能走過半世紀愈發壯大！",
              "sources": [
                "aseanSummit2023"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將冷戰迄今東南亞兩大國際組織與關鍵座標正確配對，徹底釐清「東約」與「東協」差異",
            "rows": [
              [
                "seato",
                "東南亞公約組織（東約，SEATO）"
              ],
              [
                "asean",
                "東南亞國家協會（東協，ASEAN）"
              ],
              [
                "jakarta",
                "泰國曼谷與印尼雅加達在東協的角色"
              ]
            ],
            "options": [
              [
                "opt_asean",
                "1967 年由印尼等國自主倡議成立，推動區域經濟與安全合作，至 2025 年擴大為 11 個會員國。"
              ],
              [
                "opt_jakarta",
                "1967 年在泰國曼谷簽署宣言成立東協，並將常設的「東協祕書處」設在印尼雅加達。"
              ],
              [
                "opt_seato",
                "1954 年美國為防堵共產勢力成立的軍事聯盟，因成員離心與局勢轉變於 1977 年解散。"
              ]
            ],
            "answer": [
              "opt_seato",
              "opt_asean",
              "opt_jakarta"
            ],
            "hint": "東約＝1954 美國軍事聯盟、1977 解散；東協＝1967 自主成立、2025 達 11 國；曼谷成立、雅加達設祕書處！"
          },
          "seal": "第二枚時光碎片「東協自主」到手！最後一站走進當代東南亞的臺商園區與國際交流現場，探索臺灣從華僑投資、臺商南進到「新南向政策」的緊密連結！",
          "nextLabel": "走進東南亞園區探索臺灣與新南向"
        },
        {
          "id": "as-taiwan",
          "label": "連結臺灣臺商投資、移工與新南向政策",
          "fragment": "新南向橋",
          "year": "西元 1970 年代–2025 年",
          "place": "臺灣與東南亞各國",
          "title": "從 1970 年代至今，臺灣與東協各國的經濟、勞工與人才互動如何一步步深化？",
          "lead": "東南亞現代廠房與出口檢驗桌旁，臺灣工程師、當地技術員與大學國際志工正攜手合作。依序點選左側的華僑與 1990s 臺商設廠、中央的吉隆坡經貿城市實景，以及右側的 2025 新南向政策。",
          "investigation": {
            "media": "aseanTaiwan",
            "alt": "當代東南亞明亮現代成衣與電子園區廠房內，臺灣工程師、東南亞技術人員與大學交流志工在陽光檢驗桌旁檢視外銷樣品與貨運排程，35mm 電影實拍情境重建。",
            "caption": "1970 年代至 2025 年臺灣臺商投資東協、移工合作與新南向政策情境重建",
            "points": [
              {
                "clue": "tw-1990s",
                "label": "臺商設廠與移工",
                "x": 18,
                "y": 42
              },
              {
                "clue": "tw-market",
                "label": "東協龐大經濟體",
                "x": 50,
                "y": 80
              },
              {
                "clue": "tw-nsp",
                "label": "臺灣新南向政策",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "tw-1990s",
              "title": "左側外銷廠房檔案｜早年華僑投資 → 1970s 經貿 → 1990s 臺商赴東協設廠並引進移工",
              "excerpt": [
                "zh-Hant",
                "中華民國一向重視東南亞華僑工作、爭取華僑投資，1970 年代以後更強化與東協各國的經貿往來。進入 **1990 年代**，臺灣內部面臨**勞工短缺、土地成本提高**的經濟轉型困境，政府於是鼓勵**臺商前往東協國家投資設廠**（如柬埔寨成衣廠、越南與馬來西亞工廠），並正式**引進東南亞勞工**投入臺灣就業與照護市場，形成互補雙贏！",
                "1990s 臺商與移工 · 依課本第 131 頁圖 2-6-15 整理"
              ],
              "note": "把臺灣經濟史（七下）與東南亞史（八下）接軌：1990 年代臺灣勞力短缺＋地價高漲 → 臺商往東協設廠＋引進東南亞移工！",
              "sources": [
                "kualaLumpurSkyline"
              ]
            },
            {
              "id": "tw-market",
              "title": "中央吉隆坡城市實景｜人口眾多、資源豐沛，東協已成臺灣連結全球貿易的關鍵門戶",
              "excerpt": [
                "zh-Hant",
                "今日東協地區人口眾多、年輕勞動力充足且自然資源豐富，具備強大內需與製造潛力，吸引全球各大經濟體搶進投資。隨著**東協經濟體持續擴大**，它不僅是亞洲重要製造基地，更成為**臺灣分散市場、向世界各國推展貿易的重要管道**！",
                "東協經濟潛力 · 依課本第 131 頁整理"
              ],
              "note": "點選下方馬來西亞吉隆坡（2025 年第 46 屆東協領袖會議主辦城）現代高樓天際線實景放大觀察：今日東南亞早已是充滿活力的現代經濟重鎮。",
              "image": {
                "media": "g8dl6Seasia",
                "alt": "馬來西亞吉隆坡雙子塔與高樓金融區晨曦現代天際線全景實景照片。",
                "caption": "馬來西亞吉隆坡現代城市天際線實景（Wikimedia Commons，CC BY 2.0）"
              },
              "sources": [
                "kualaLumpurSkyline"
              ]
            },
            {
              "id": "tw-nsp",
              "title": "右側玉山論壇與志工團｜近年推動「新南向政策」，深化經貿、人才與資源多元交流",
              "excerpt": [
                "zh-Hant",
                "近年來中華民國政府側重推動**「新南向政策」**（並透過「玉山論壇」等國際平台深化對話），超越單純代工設廠，進一步強化臺灣與東協、南亞及紐澳國家之間在**經貿合作、雙向人才培育、科技與資源分享**，乃至大學生組團赴印尼等國參與環境保育的國際志工交流，打造休戚與共的區域夥伴關係！",
                "新南向政策 · 依課本第 131 頁圖 2-6-16、2-6-17 整理"
              ],
              "note": "看懂演變軌跡：華僑資金（早期）→ 1990s 臺商設廠＋移工（生產成本考量）→ 近年「新南向政策」（經貿、人才、資源全方位雙向交流）！",
              "sources": [
                "kualaLumpurSkyline"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "1990 年代臺灣政府為何鼓勵臺商前往東協國家投資設廠並引進東南亞勞工？近年推動的「新南向政策」又著重哪些面向？",
            "options": [
              [
                "nsp",
                "1990 年代因臺灣面臨勞工短缺與土地成本提高，透過臺商赴東協設廠與引進移工因應；近年「新南向政策」更進一步強化經貿、人才與資源的全方位交流"
              ],
              [
                "military",
                "1990 年代臺灣因重新加入東約（SEATO）而全面禁止臺商赴東南亞設廠，新南向政策只允許軍事武器買賣"
              ],
              [
                "close",
                "臺灣因東協人口稀少、毫無市場潛力，自 1970 年代起即完全中斷與東南亞各國的商業和文化往來"
              ]
            ],
            "answer": [
              "nsp"
            ],
            "hint": "對應課本第 131 頁：1990s 因應臺灣「勞工短缺、土地成本提高」→ 赴東協設廠＋引進東南亞勞工；近年「新南向」＝經貿、人才與資源交流！"
          },
          "seal": "恭喜集齊〈東南亞國際組織與東協〉三枚時光碎片，也圓滿完成八年級下學期全六課 12 座完整密室的史詩時空壯遊！整理證據提交最終結論吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：冷戰以來東南亞先後出現「東約（SEATO）」與「東協（ASEAN）」，為何兩者命運截然不同？臺灣又如何從 1990 年代到今日「新南向政策」與東協建立緊密夥伴關係？",
        "example": "韓戰後美國為防堵共產勢力沿第一島鏈擴張，於 1954 年主導成立軍事聯盟「東南亞公約組織（東約 SEATO）」；但越戰期間西方成員不願出兵，多數東南亞國家亦不願依附美蘇而拒入，隨各國與中國建交，東約於 1977 年解散。相對地，東南亞國家渴望自主發展，由印尼等五國於 1967 年在泰國曼谷創立「東南亞國家協會（東協 ASEAN）」，設祕書處於雅加達，聚焦區域經濟與安全合作，至 2025 年已壯大成 11 個會員國（含東帝汶）。臺灣與東協互動長遠且緊密：1970 年代加強經貿，1990 年代因應臺灣勞工短缺與土地成本提高，鼓勵臺商赴東協設廠並引進東南亞勞工；近年更推動「新南向政策」，透過玉山論壇、經貿投資、人才培育與國際志工深化多元交流，使快速成長的東協成為臺灣連結全球的重要橋梁。",
        "sources": [
          "seatoManila",
          "aseanSummit2023",
          "kualaLumpurSkyline"
        ]
      }
    },
    {
      "event": "beinan",
      "kicker": "七年級上學期・第 1 課｜1-1 臺灣的史前文化",
      "sourceIntro": "七年級臺灣史（七上第 1 課）｜臺灣史前文化三大時期：歷史以「有無文字記錄」劃分史前時代與歷史時代，史前文化再依「使用器物的材質與製作方式」分為舊石器（臺東長濱八仙洞長濱文化、北部網形文化：敲擊打製石器、骨角器、已知用火、採集漁獵）、新石器（早期大坌坑文化粗繩紋陶＋農耕；晚期臺北圓山文化貝塚、臺東卑南文化石板棺與人獸形玉器＋東南亞玉器互動）及金屬器（新北八里十三行文化：煉鐵作坊、鐵渣、人面陶罐、瑪瑙珠、玻璃手環、中國與東南亞銅錢海外貿易）；史前文化多以「首次發現遺址的較小地名」命名。",
      "title": "臺灣史前文化層",
      "checked": "2026-12-08",
      "film": [
        "beinanVideo",
        "beinanOpening",
        "beinanTranscript"
      ],
      "filmCaption": "35mm 電影實拍情境重建 · Callirrhoe 臺灣華語旁白 · 繁中字幕",
      "subtitle": "在文字出現之前，八仙洞、卑南玉器與十三行煉鐵如何揭開臺灣數萬年的史前生活？",
      "era": "距今約 50,000–400 年",
      "scene": "距今約 50,000–400 年｜臺東長濱八仙洞・臺東卑南遺址・新北八里十三行",
      "opening": "在文字紀錄尚未出現之前，臺灣並不是一片空白！考古學家透過地底出土的石器、陶器、玉器、石板棺與煉鐵遺跡，依「器物的材質與製作方式」拼出臺灣橫跨數萬年的三大史前文化層：從距今五萬至五千年前靠打製石器與用火維生的舊石器長濱文化，到學會磨製石器、燒陶與農耕的新石器大坌坑、圓山與卑南文化，再推進至距今兩千至四百年前已掌握煉鐵技術並與海外貿易的金屬器十三行文化。啟動三個考古座標，親手辨認每一層地底密碼！",
      "bridge": "緊扣七上第 1 課 1-1「如何了解史前人類的生活？」、充電站「史前文化的命名原則」與三時期代表文化表，把長濱、大坌坑、圓山、卑南與十三行一次串聯！",
      "method": "運用考古遺址實景與出土器物（石器、玉器、人面陶罐、外來銅錢），判讀史前人群的技術演進與對外交流",
      "insight": "歷史依「有無文字」分為史前時代與歷史時代；史前時代無文字，須靠考古發掘遺留物重建生活，並依「器物材質與製作方式」分為舊石器、新石器、金屬器三期，文化名稱多以「首次發現遺址的較小地名」命名。舊石器時代（距今約 50,000–5,000 年）以臺東長濱鄉八仙洞的長濱文化（及北部網形文化）為代表，採敲擊打製石器與骨角器、已知用火、過採集漁獵生活，尚無農耕與陶器。新石器時代（距今約 7,000–2,000 年）改採磨製石器、學會燒製陶器並出現農耕定居：早期大坌坑文化以粗繩紋陶聞名；晚期圓山文化在臺北湖畔遺留大片貝塚，卑南文化則出土大量石板棺墓葬及精美的臺灣玉管與「人獸形玉器」，且臺灣玉遠播東南亞見證早期跨海互動。金屬器時代（距今約 2,000–400 年）以新北八里十三行文化為代表，已掌握煉鐵技術（出土煉鐵作坊與鐵渣）並製作精緻人面陶罐，同時出土瑪瑙珠飾、玻璃手環、中國銅錢與東南亞青銅器，證實史前臺灣早已納入區域海外貿易網絡。",
      "cue": "先踏進距今五萬至五千年前的臺東長濱八仙洞海蝕洞穴，從石片、骨針與營火辨認舊石器人類的生存智慧。",
      "steps": [
        {
          "id": "bn-paleo",
          "label": "探勘舊石器長濱文化與八仙洞",
          "fragment": "打製星火",
          "year": "距今約 50,000–5,000 年",
          "place": "臺東長濱・八仙洞遺址",
          "title": "沒有文字的舊石器時代，長濱文化人如何靠洞穴、石片與火源在海濱生存？",
          "lead": "太平洋海風吹進高聳的海蝕洞口，洞內微弱的木柴火光映照著粗糙的礫石砍器與獸骨。依序點選左側的打製礫石器、中央的八仙洞海蝕洞實景，以及右側的史前分期與命名原則。",
          "investigation": {
            "media": "beinanPaleo",
            "alt": "臺東長濱八仙洞天然海蝕洞穴內，舊石器時代先民身披獸皮與植物纖維圍坐營火旁，地面散落敲擊打製礫石砍器、骨角器與貝殼，洞外可見太平洋海浪，35mm 電影實拍情境重建。",
            "caption": "舊石器時代臺東長濱文化洞穴用火、打製石器與採集漁獵情境重建",
            "points": [
              {
                "clue": "bp-tools",
                "label": "打製石器與用火",
                "x": 18,
                "y": 76
              },
              {
                "clue": "bp-cave",
                "label": "八仙洞海蝕洞穴",
                "x": 50,
                "y": 28
              },
              {
                "clue": "bp-rule",
                "label": "史前分期與命名",
                "x": 82,
                "y": 54
              }
            ]
          },
          "clues": [
            {
              "id": "bp-tools",
              "title": "左側洞底石片與營火｜敲擊打製石器、骨角器與已知用火，尚無農耕與陶器",
              "excerpt": [
                "zh-Hant",
                "舊石器時代（距今約 50,000–5,000 年）的長濱文化（與北部苗栗一帶的網形文化）先民，主要以敲擊法製作粗糙的打製石器並削製骨角器，已知用火熟食與取暖，過著採集、漁獵為主的移動或洞穴生活——當時還沒有農業耕作，也不會燒製陶器！",
                "舊石器時代特徵 · 依課本第 86 頁整理"
              ],
              "note": "辨別舊石器三大關鍵：『打製石器』、『已知用火』、『採集漁獵（無農耕、無陶器）』！",
              "sources": [
                "baxianCaveTaitung"
              ]
            },
            {
              "id": "bp-cave",
              "title": "中央八仙洞遺址實景｜臺東長濱海蝕洞群，保存臺灣最古老史前人類蹤跡",
              "excerpt": [
                "zh-Hant",
                "位於臺東縣長濱鄉海岸山崖的八仙洞遺址，分布著潮音洞、靈岩洞、崑崙洞、海雷洞等海拔 20 至 100 公尺的天然海蝕洞穴。考古學家在洞穴堆積地層中發掘出大量打製礫石器、骨針與燃燒灰燼，證實數萬年前已有史前人類在此避風棲息！",
                "八仙洞發掘現場 · 依課本第 84、86 頁整理"
              ],
              "note": "點選下方臺東長濱八仙洞海蝕洞穴真實照片放大觀察：為什麼海蝕洞會在高出今日海面數十公尺的山壁上？因為臺灣東部地殼抬升，讓昔日海邊洞穴被抬高保存下來！",
              "image": {
                "media": "g7ul1Baxian",
                "alt": "臺東縣長濱鄉海岸山壁上的八仙洞天然海蝕洞穴遺址實景照片，周圍綠樹環繞。",
                "caption": "臺東長濱八仙洞海蝕洞穴遺址實景（Wikimedia Commons，CC BY-SA 3.0）"
              },
              "sources": [
                "baxianCaveTaitung"
              ]
            },
            {
              "id": "bp-rule",
              "title": "右側考古手札｜依「器物材質與製作方式」分期，依「首次發現小地名」命名",
              "excerpt": [
                "zh-Hant",
                "歷史學以有無文字記錄區分「史前時代」與「歷史時代」；史前文化因沒有文字，考古學家便依據「使用器物的材質與製作方式」劃分為舊石器、新石器、金屬器三時期，並以「首先發現該遺址的較小地名」來命名（例如臺東長濱鄉→長濱文化、新北八里十三行村→十三行文化）！",
                "充電站：分期與命名原則 · 依課本第 85–86 頁整理"
              ],
              "note": "會考高頻觀念：為什麼不叫「臺東文化」而叫「長濱文化」、「卑南文化」？因為考古學慣例取『首次發現的較小地名』以利精準區分同一縣市內不同時期的文化層！",
              "sources": [
                "baxianCaveTaitung"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "考古隊在臺東長濱八仙洞底層發掘出敲擊打製的礫石砍器、動物碎骨與木炭灰燼，卻完全沒有發現陶器與鐵渣。這層文化最可能屬於哪一時期？",
            "options": [
              [
                "paleo",
                "舊石器時代的長濱文化：已知用火並以打製石器、骨角器從事採集漁獵，尚無農耕與陶器"
              ],
              [
                "neo",
                "新石器時代的卑南文化：以磨製玉管、石板棺與粗繩紋陶器為主要特徵"
              ],
              [
                "metal",
                "金屬器時代的十三行文化：具備高溫煉鐵作坊並與東南亞從事銅錢與瑪瑙珠貿易"
              ]
            ],
            "answer": [
              "paleo"
            ],
            "hint": "抓住兩大判準：使用「打製石器」、已知「用火」，但「無陶器、無鐵渣」＝舊石器時代的長濱文化！"
          },
          "seal": "第一枚時光碎片「打製星火」入手！跨過萬年歲月，來到距今七千至兩千年前的新石器河階聚落，探索磨製石器、燒陶農耕、圓山貝塚與卑南玉器的世界！",
          "nextLabel": "前往新石器卑南聚落調查磨製與玉器"
        },
        {
          "id": "bn-neo",
          "label": "解密新石器大坌坑、圓山與卑南玉器",
          "fragment": "玉管板棺",
          "year": "距今約 7,000–2,000 年",
          "place": "新北・臺北圓山・臺東卑南",
          "title": "進入新石器時代後，大坌坑、圓山與卑南文化帶來哪些劃時代的生活革命？",
          "lead": "臺東河階聚落裡，玉匠正細心鑽磨翠綠的臺灣玉管，後方族人齊力拼接灰岩板棺。依序點選左側的石板棺墓葬、中央的卑南玉器與圓山貝塚實景，以及右側的大坌坑粗繩紋陶。",
          "investigation": {
            "media": "beinanNeo",
            "alt": "新石器時代臺東卑南河階聚落中，匠人正於木工作臺上鑽磨翠綠臺灣玉管與玉玦，旁有磨製石錛與紅褐陶罐，後方族人在茅草屋旁組裝灰色石板棺，35mm 電影實拍情境重建。",
            "caption": "新石器時代磨製石器、燒製陶器、卑南玉器工藝與石板棺墓葬情境重建",
            "points": [
              {
                "clue": "bn-coffin",
                "label": "卑南石板棺與玉器",
                "x": 24,
                "y": 54
              },
              {
                "clue": "bn-park",
                "label": "圓山貝塚與卑南遺址",
                "x": 62,
                "y": 78
              },
              {
                "clue": "bn-dabk",
                "label": "大坌坑粗繩紋陶",
                "x": 86,
                "y": 64
              }
            ]
          },
          "clues": [
            {
              "id": "bn-coffin",
              "title": "左側石板棺與玉工｜卑南文化厚葬玉管與「人獸形玉器」，臺灣玉遠播東南亞",
              "excerpt": [
                "zh-Hant",
                "新石器時代晚期的臺東卑南文化（距今約 3,500–2,300 年）聚落規模龐大，出土超過一千五百座整齊排列的石板棺，棺內陪葬精細磨製並從兩端鑽孔的玉管、玉玦與聞名遐邇的「人獸形玉器」！更驚人的是，經地質比對，花蓮豐田一帶出產的臺灣玉還曾渡海傳播至菲律賓、越南等東南亞各地，見證早在數千年前臺灣便已展開跨海文化交流！",
                "卑南文化玉器與海外互動 · 依課本第 87 頁整理"
              ],
              "note": "注意看工藝與陪葬的證據：玉管兩端鑽孔展現高超磨製技術；出土於石板棺內說明玉器與當時的喪葬禮俗及身分觀念有關。",
              "sources": [
                "beinanParkTaitung"
              ]
            },
            {
              "id": "bn-park",
              "title": "中央卑南文化公園與圓山貝塚｜新石器晚期北圓山、東卑南各展聚落特色",
              "excerpt": [
                "zh-Hant",
                "新石器時代全面改用磨製石器、學會燒製陶器並發展農業耕作與定居聚落。除了臺東卑南文化，同時期位於臺北盆地的圓山文化因鄰近昔日「臺北湖」水域，先民大量採食河湖貝類，將廢棄貝殼連同獸骨、陶片日積月累傾倒在聚落邊緣，形成厚達數公尺的「貝塚」，成為研究當時飲食與生態的寶庫！",
                "圓山貝塚與卑南遺址 · 依課本第 87 頁整理"
              ],
              "note": "點選下方臺東卑南文化公園遺址實景放大觀察：今日臺東火車站旁的卑南遺址公園，正是全臺規模最大的史前石板棺墓葬群保存地。",
              "image": {
                "media": "g7ul1Beinan",
                "alt": "臺東卑南文化公園內重現的史前高腳茅草建築與廣闊綠地遺址公園實景照片。",
                "caption": "臺東卑南文化公園遺址景觀實景（Wikimedia Commons，CC BY 3.0）"
              },
              "sources": [
                "beinanParkTaitung"
              ]
            },
            {
              "id": "bn-dabk",
              "title": "右側紅褐陶罐｜新石器早期「大坌坑文化」以粗繩紋陶揭開臺灣農耕序幕",
              "excerpt": [
                "zh-Hant",
                "距今約 7,000–4,500 年的大坌坑文化（首次發現於新北八里大坌坑）是臺灣新石器時代早期代表，遍布全臺海岸與河口。最大特徵是在紅褐色陶器表面拍印粗獷的「粗繩紋」，並出現磨製石斧、石錛與早期農耕定居生活，為後來圓山與卑南文化的繁榮奠定基礎！",
                "大坌坑文化 · 依課本第 86–87 頁整理"
              ],
              "note": "記住新石器三大代表口訣：早期『大坌坑（粗繩紋陶、開農耕）』→ 晚期北『圓山（臺北湖貝塚）』、東『卑南（石板棺、人獸形玉器）』！",
              "sources": [
                "beinanParkTaitung"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將臺灣新石器時代三大代表文化與其最具辨識度的考古證據正確配對",
            "rows": [
              [
                "dabk",
                "新石器早期・大坌坑文化"
              ],
              [
                "yuanshan",
                "新石器晚期・臺北圓山文化"
              ],
              [
                "beinan_c",
                "新石器晚期・臺東卑南文化"
              ]
            ],
            "options": [
              [
                "opt_beinan",
                "出土大量整齊排列的石板棺墓葬，以及精細磨製鑽孔的玉管與「人獸形玉器」。"
              ],
              [
                "opt_dabk",
                "遍布全臺沿海與河口，以拍印「粗繩紋」的陶器揭開磨製石器與農耕生活序幕。"
              ],
              [
                "opt_yuanshan",
                "聚落鄰近昔日臺北湖水域，先民大量食用貝類後遺留厚實的「貝塚」堆積。"
              ]
            ],
            "answer": [
              "opt_dabk",
              "opt_yuanshan",
              "opt_beinan"
            ],
            "hint": "大坌坑＝粗繩紋陶；圓山＝臺北湖貝塚；卑南＝石板棺與人獸形玉器！"
          },
          "seal": "第二枚時光碎片「玉管板棺」到手！最後一站直奔距今兩千至四百年前的新北八里十三行海口，目擊熾熱煉鐵爐火與來自海外的珍奇貿易品！",
          "nextLabel": "前往新北八里十三行查證煉鐵與海貿"
        },
        {
          "id": "bn-metal",
          "label": "追查金屬器十三行煉鐵與海外貿易",
          "fragment": "十三煉鐵",
          "year": "距今約 2,000–400 年",
          "place": "新北八里・十三行遺址",
          "title": "十三行文化為何是臺灣史前與歷史交會的關鍵？從煉鐵爐與外來珍寶看懂史前海貿！",
          "lead": "淡水河口夕陽下，十三行煉鐵作坊火星四濺，竹蓆上擺滿人面陶罐、玻璃手環、瑪瑙珠與方孔銅錢。依序點選左側的人面陶罐真品、中央的煉鐵作坊，以及右側的海外貿易珍寶。",
          "investigation": {
            "media": "beinanMetal",
            "alt": "金屬器時代新北八里十三行河口煉鐵作坊，工匠操作熾熱黏土煉鐵爐並鍛打鐵器，前景草蓆上擺放人面陶罐、藍色玻璃手環、橘紅瑪瑙珠串與中國方孔銅錢，35mm 電影實拍情境重建。",
            "caption": "金屬器時代新北八里十三行文化煉鐵作坊、人面陶罐與海外貿易情境重建",
            "points": [
              {
                "clue": "bm-jar",
                "label": "人面陶罐真品",
                "x": 14,
                "y": 64
              },
              {
                "clue": "bm-iron",
                "label": "高溫煉鐵作坊",
                "x": 46,
                "y": 54
              },
              {
                "clue": "bm-trade",
                "label": "瑪瑙珠與銅錢海貿",
                "x": 76,
                "y": 78
              }
            ]
          },
          "clues": [
            {
              "id": "bm-jar",
              "title": "左側鎮館之寶｜十三行「人面陶罐」：進入金屬器時代仍持續燒製精緻陶器",
              "excerpt": [
                "zh-Hant",
                "十三行遺址出土最富代表性的文物之一便是「人面陶罐」——在紅褐色圓腹陶罐上，以細膩的線條刻畫並捏塑出凸起的眉眼、鼻樑與張開的嘴部。它提醒我們：進入金屬器時代後，鐵器逐步取代石器，但陶器並未消失，反而在造型與工藝上展現高度藝術與可能的精神信仰意涵！",
                "十三行人面陶罐 · 依課本第 88 頁整理"
              ],
              "note": "點選下方新北市立十三行博物館典藏「人面陶罐」真品實拍放大觀察：細看陶罐腹部浮雕般的五官與細緻幾何刻紋！",
              "image": {
                "media": "g7ul1Shisanhang",
                "alt": "新北市立十三行博物館典藏之十三行遺址出土紅褐色「人面陶罐」真品特寫照片。",
                "caption": "十三行遺址出土「人面陶罐」真品實拍（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "shisanhangJar"
              ]
            },
            {
              "id": "bm-iron",
              "title": "中央熾熱煉鐵爐｜距今約 2,000–400 年，已掌握高溫煉鐵技術並遺留大量鐵渣",
              "excerpt": [
                "zh-Hant",
                "距今約 2,000–400 年，臺灣北部淡水河口南岸的十三行文化跨入金屬器時代。考古學家在此發掘出臺灣罕見的史前煉鐵作坊遺構與大量高溫熔煉後的鐵渣，證實十三行人已能自行冶煉鐵器作為農具、獵具與日常工具，生產效率大幅躍升！",
                "十三行煉鐵作坊 · 依課本第 88 頁整理"
              ],
              "note": "鐵器取代石器，代表更鋒利的農具與工具；但漁獵、採集、農耕與製陶依然持續並存。",
              "sources": [
                "shisanhangJar"
              ]
            },
            {
              "id": "bm-trade",
              "title": "右側瑪瑙珠、玻璃環與銅錢｜出土大量外來物品，證明史前臺灣早已對外貿易",
              "excerpt": [
                "zh-Hant",
                "十三行遺址最令人驚豔的發現，是出土了大批臺灣本地不產的外來珍品：包括中國歷代銅錢（如唐宋銅錢）、青銅器，以及來自東南亞與南亞風格的玻璃手環、瑪瑙珠飾與金飾！這鐵證如山指出：早在荷蘭人與大量漢人到來之前，史前臺灣沿海聚落就已透過海路與中國大陸、東南亞頻繁進行貿易交流！",
                "十三行海外貿易 · 依課本第 88 頁整理"
              ],
              "note": "考試常考邏輯推理：十三行遺址為何會出現中國唐宋銅錢與東南亞風格瑪瑙珠？答案就是「史前臺灣已具備跨海對外貿易與交流關係」！",
              "sources": [
                "shisanhangJar"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "新北八里十三行遺址除了出土煉鐵作坊與人面陶罐外，還發掘出許多中國銅錢、玻璃手環與瑪瑙珠飾。這些外來遺物最能支持哪一項歷史推論？",
            "options": [
              [
                "trade",
                "早在文字歷史記載之前，金屬器時代的十三行人群就已透過海上路線與中國大陸及東南亞進行貿易交流"
              ],
              [
                "no_pottery",
                "十三行人群學會煉鐵後便完全放棄燒製陶器，因此遺址內找不到任何陶罐"
              ],
              [
                "dutch",
                "這些銅錢與瑪瑙珠都是 1624 年荷蘭人占領臺南大員後才首次帶入臺灣的"
              ]
            ],
            "answer": [
              "trade"
            ],
            "hint": "十三行距今約 2,000–400 年，出土臺灣本地不產的中國銅錢與東南亞玻璃手環、瑪瑙珠，正證明史前臺灣早已有海外貿易！"
          },
          "seal": "恭喜集齊〈臺灣史前文化層〉三枚時光碎片！把舊石器、新石器到金屬器的演變脈絡整理進考古結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：考古學家如何為臺灣無文字的史前文化分期與命名？從舊石器長濱文化、新石器大坌坑／圓山／卑南文化，到金屬器十三行文化，臺灣史前人類的技術與對外互動出現了哪些重大演變？",
        "example": "史前時代沒有文字記載，考古學家依據「使用器物的材質與製作方式」將臺灣史前文化分為舊石器、新石器與金屬器三大時期，並以「首次發現遺址的較小地名」命名。距今約 50,000–5,000 年的舊石器時代以臺東八仙洞的長濱文化為代表，先民以敲擊打製石器、骨角器與用火維生，過採集漁獵生活，尚無農耕與陶器。距今約 7,000–2,000 年的新石器時代改用磨製石器、學會燒陶並展開農耕定居，如早期大坌坑文化的粗繩紋陶、晚期臺北圓山文化的臺北湖貝塚，以及臺東卑南文化的石板棺墓葬與人獸形玉器，且臺灣玉已跨海互動至東南亞。距今約 2,000–400 年的金屬器時代以新北八里十三行文化為代表，不僅掌握高溫煉鐵技術、製作精緻人面陶罐，更出土大量中國銅錢、玻璃手環與瑪瑙珠飾，證明臺灣在進入文字歷史前早已積極參與東亞與東南亞的海上貿易交流。",
        "sources": [
          "baxianCaveTaitung",
          "beinanParkTaitung",
          "shisanhangJar"
        ]
      }
    },
    {
      "event": "austronesian-roots",
      "kicker": "七年級上學期・第 1 課｜1-2 臺灣原住民族的傳說與遷徙＆課後閱讀",
      "sourceIntro": "七年級臺灣史（七上第 1 課）｜南島語族與臺灣原住民族：臺灣原住民族屬於分布橫跨太平洋與印度洋的「南島語族」（北至臺灣、南至紐西蘭、西至馬達加斯加、東至復活節島）；無文字前透過口述傳說代代傳承歷史與族群認同（泰雅族南投仁愛鄉巨石誕生始祖傳說、布農族大蛇堵河引發洪水與螃蟹夾死大蛇傳說，以及課後閱讀全臺矮人傳說與賽夏族專屬祭典「矮靈祭 paSta'ay」）；名稱隨不同統治者視角演變：清代依納稅服勞役與否稱「熟番／生番」→ 日治依漢化與居住地稱「平埔族／高砂族」→ 戰後稱「山地同胞」（平埔族未被計入）→ 民國 80 年代正名為「原住民族」，今官方已認定 16 族。",
      "title": "南島語族與原住民族",
      "checked": "2026-12-08",
      "film": [
        "austronesianVideo",
        "austronesianOpening",
        "austronesianTranscript"
      ],
      "filmCaption": "35mm 電影實拍情境重建 · Callirrhoe 臺灣華語旁白 · 繁中字幕",
      "subtitle": "從橫跨兩大洋的南島語族、高山火堆旁的口述神話，到從番稱走向正名十六族的百年歷程！",
      "era": "史前至現代",
      "scene": "史前至現代｜太平洋南島航道・臺灣高山巨石營火・當代原住民族文化館",
      "opening": "如果把視角拉高到整個太平洋與印度洋，你會驚訝發現：臺灣正坐落在世界分布最廣闊的南島語族最北端！在文字尚未出現前，臺灣原住民族靠著代代相傳的口述神話——從泰雅族巨石誕生、布農族洪水與大蛇螃蟹，到賽夏族敬畏懷念的矮靈祭（paSta'ay）——記住山海與祖先。然而近四百年來，外來政權曾稱他們為「生番熟番」、「高砂族」、「山地同胞」，直到民國 80 年代才正式正名為「原住民族」！啟動三個座標，讀懂海洋臺灣最深層的族群記憶！",
      "bridge": "緊扣七上第 1 課 1-2「臺灣原住民族的傳說與遷徙」、名稱演變時間軸，以及課後閱讀〈臺灣原住民族的矮人傳說〉與賽夏族矮靈祭！",
      "method": "結合語言地理分布、口述神話比較與歷代稱呼演變表，練習從不同時代命名背後看懂權力視角與多元尊重",
      "insight": "臺灣原住民族在語言與文化上屬於分布橫跨太平洋與印度洋的「南島語族」，其地理四極為：北至臺灣、南至紐西蘭、西至非洲東岸的馬達加斯加、東至南美洲外海的復活節島，學者研究顯示臺灣很可能是南島語族向外擴散的重要原鄉之一。原住民族早期無文字，依靠口述傳說傳遞族群起源、生活智慧與環境記憶，例如泰雅族傳說祖先誕生於南投仁愛鄉的巨石、布農族則有大蛇堵住溪水引發洪水而由螃蟹夾死大蛇才退水的洪水傳說；課後閱讀更指出全臺多族皆有矮人傳說（中北部多屬對立作戰、南部多屬協助通婚祖先），其中賽夏族為懷念教導農耕祭儀卻因衝突離去的矮人，發展出專屬祭典「矮靈祭（paSta'ay）」。至於稱呼演變則深刻反映不同政權的統治觀點：清帝國時期依是否納稅、服勞役及歸順稱「熟番／生番」；日治時期依漢化深淺與居住地分稱「平埔族／高砂族」；戰後政府改稱「山地同胞（山胞）」，而平埔族因漢化較深未被列為原住民；直到民國 80 年代原住民族發起正名運動，終改稱尊重其主人地位的「原住民族」，目前政府已正式認定 16 族。",
      "cue": "先登上破浪前行的南島航海獨木舟，在兩大洋的風浪中定位南島語族的東西南北四極與臺灣的關鍵位置。",
      "steps": [
        {
          "id": "ar-ocean",
          "label": "定位南島語族四極與海洋連結",
          "fragment": "南島星航",
          "year": "距今約 5,000 年前起",
          "place": "臺灣・太平洋與印度洋",
          "title": "南島語族究竟分布多廣？為什麼語言學與考古學家都把目光鎖定臺灣？",
          "lead": "迎著太平洋海風，傳統航海獨木舟正駛離臺灣東岸山脈。依序點選左側的南島四極航圖、中央的達悟族拼板舟實景，以及右側的語言與海洋文化親緣證據。",
          "investigation": {
            "media": "austronesianOcean",
            "alt": "晴朗海面上，南島航海者駕馭傳統綁紮木板風帆獨木舟駛離臺灣高聳海岸山脈，年長領航員觀察海浪與海鳥，船上載著芋頭、樹皮布與木器，35mm 電影實拍情境重建。",
            "caption": "南島語族從臺灣出發、跨越太平洋與印度洋之海洋遷徙情境重建",
            "points": [
              {
                "clue": "ao-map",
                "label": "南島語族東西南北四極",
                "x": 18,
                "y": 40
              },
              {
                "clue": "ao-boat",
                "label": "達悟族拼板舟實景",
                "x": 54,
                "y": 76
              },
              {
                "clue": "ao-lang",
                "label": "臺灣原鄉與語言親緣",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "ao-map",
              "title": "左側大洋四極圖｜北臺灣、南紐西蘭、西馬達加斯加、東復活節島",
              "excerpt": [
                "zh-Hant",
                "臺灣原住民族屬於南島語族（Austronesian），是地理分布最廣闊的語族之一，橫跨太平洋與印度洋兩大洋！請牢記四個極端座標：北至臺灣、南至紐西蘭、西至非洲外海的馬達加斯加、東至南美洲外海的復活節島，展現驚人的古代遠洋航海能力！",
                "南島語族分布四極 · 依課本第 89 頁地圖整理"
              ],
              "note": "必考地圖座標：北『臺灣』、南『紐西蘭』、西『馬達加斯加』、東『復活節島』！",
              "sources": [
                "taoTatalaBoat"
              ]
            },
            {
              "id": "ao-boat",
              "title": "中央拼板舟實景｜無釘榫接與海洋星象智慧，臺灣與大洋島民共享航海文化",
              "excerpt": [
                "zh-Hant",
                "南島先民憑藉對季風、洋流、星象與候鳥的敏銳觀察，駕駛獨木舟與拼板舟逐島擴散。至今臺灣蘭嶼達悟族的傳統拼板舟（tatala）、樹皮布工藝與親海生活，仍生動保留著與太平洋南島親友血脈相連的海洋文化基因！",
                "海洋航海傳統 · 依課本第 89 頁整理"
              ],
              "note": "點選下方蘭嶼達悟族傳統拼板舟實景照片放大觀察：船身彩繪船眼紋（象徵驅邪導航）與流暢的翹首船型，正是南島海洋美學的活見證。",
              "image": {
                "media": "g7ul1Austronesian",
                "alt": "臺灣蘭嶼礫灘上的達悟族傳統彩繪拼板舟實景照片，船首高聳繪有船眼紋。",
                "caption": "蘭嶼達悟族傳統拼板舟實景（Wikimedia Commons，CC BY 3.0）"
              },
              "sources": [
                "taoTatalaBoat"
              ]
            },
            {
              "id": "ao-lang",
              "title": "右側語源對照卡｜臺灣擁有最多元古老的南島語分支，被視為擴散原鄉關鍵",
              "excerpt": [
                "zh-Hant",
                "語言學家比較各地南島語言發現，相隔萬里的臺灣原住民族、菲律賓、印尼、馬來西亞、紐西蘭毛利人與夏威夷人，在眼睛（mata）、數字（lima 五）、獨木舟等基礎詞彙高度相似；且臺灣雖面積不大，卻保存了最豐富多樣的南島語系分支，成為許多學者推論「南島語族由臺灣向南、向海擴散（出臺灣說）」的重要證據！",
                "南島語親緣與臺灣地位 · 依課本第 89 頁整理"
              ],
              "note": "換個角度看臺灣：臺灣不只是中國大陸東南外海的小島，更是整個太平洋南島語族世界的北端起點與文化搖籃！",
              "sources": [
                "taoTatalaBoat"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將南島語族橫跨太平洋與印度洋的四大地理極點正確配對",
            "rows": [
              [
                "north",
                "南島語族分布最「北」端"
              ],
              [
                "south",
                "南島語族分布最「南」端"
              ],
              [
                "west_east",
                "南島語族分布最「西」與最「東」端"
              ]
            ],
            "options": [
              [
                "opt_we",
                "西至印度洋非洲外海的馬達加斯加，東至東太平洋的復活節島。"
              ],
              [
                "opt_n",
                "臺灣（保有最豐富古老的南島語系分支，為向大洋擴散的關鍵節點）。"
              ],
              [
                "opt_s",
                "紐西蘭（毛利人承襲南島語族的航海與語言文化）。"
              ]
            ],
            "answer": [
              "opt_n",
              "opt_s",
              "opt_we"
            ],
            "hint": "順時針背起來：北臺灣、東復活節島、南紐西蘭、西馬達加斯加！"
          },
          "seal": "第一枚時光碎片「南島星航」入手！下一站走進雲霧繚繞的臺灣高山巨石營火旁，聆聽無文字時代薪火相傳的泰雅、布農與賽夏族口述神話！",
          "nextLabel": "前往高山營火聆聽原住民族口述傳說"
        },
        {
          "id": "ar-myth",
          "label": "解密泰雅、布農神話與賽夏矮靈祭",
          "fragment": "口述記憶",
          "year": "史前口述傳統延續至今",
          "place": "南投仁愛・中央山脈・新竹苗栗",
          "title": "沒有文字的年代，原住民族如何用神話傳說與祭儀記住起源、自然災害與族群互動？",
          "lead": "高山雲霧中，族中長老在覆滿青苔的巨石營火旁娓娓道來祖先故事。依序點選左側的泰雅巨石誕生傳說、中央的賽夏族矮靈祭實景，以及右側的布農族大蛇洪水傳說。",
          "investigation": {
            "media": "austronesianMyth",
            "alt": "臺灣高山雲霧林間的巨石旁，原住民族長老與青年身著紅白幾何織紋傳統服飾圍坐營火聆聽口述傳說，旁有竹編背簍與小米穗，35mm 電影實拍情境重建。",
            "caption": "原住民族無文字時代的口述歷史、泰雅巨石／布農洪水與矮靈傳說情境重建",
            "points": [
              {
                "clue": "am-atayal",
                "label": "泰雅巨石誕生傳說",
                "x": 20,
                "y": 46
              },
              {
                "clue": "am-pastaay",
                "label": "賽夏族矮靈祭實景",
                "x": 50,
                "y": 78
              },
              {
                "clue": "am-bunun",
                "label": "布農族洪水傳說",
                "x": 82,
                "y": 46
              }
            ]
          },
          "clues": [
            {
              "id": "am-atayal",
              "title": "左側巨石祖靈｜泰雅族傳說祖先誕生於南投仁愛鄉巨石，凝聚族群認同",
              "excerpt": [
                "zh-Hant",
                "早期原住民族沒有文字，遂透過口述神話與傳說將族群起源與規範世代相傳。例如泰雅族的「巨石誕生傳說」，相傳遠古時在今南投縣仁愛鄉有一塊巨大岩石裂開，從中走出男女祖先，繁衍出泰雅族人；透過口述與祭祖儀式，族人緊密凝聚對同源祖先的認同與倫理規範（Gaga）！",
                "泰雅族起源傳說 · 依課本第 90 頁整理"
              ],
              "note": "口述神話不是單純童話，而是無文字社會保存「我們從哪裡來」與凝聚族群向心力的重要歷史記憶。",
              "sources": [
                "saisiyatPastaay"
              ]
            },
            {
              "id": "am-pastaay",
              "title": "中央矮靈祭實景｜課後閱讀：各地皆有矮人傳說，賽夏族獨留「矮靈祭 paSta'ay」",
              "excerpt": [
                "zh-Hant",
                "課後閱讀指出，臺灣原住民族各地流傳多樣的矮人傳說：北部與中部族群（如泰雅、賽夏、布農等）多形容矮人為敵對作戰對象，南部部分族群則將矮人視為協助者或通婚祖先。其中賽夏族傳說黑矮人（ta'ay）曾教導族人農耕與祭儀，卻因戲弄婦女遭賽夏族人設伏報復而幾乎滅絕；事後賽夏族為懷念恩情、平息矮靈怨怒並祈求豐收，發展出極具莊嚴敬畏感的專屬祭典「矮靈祭（paSta'ay，巴斯達隘）」！",
                "課後閱讀：矮人傳說與矮靈祭 · 依課本第 93 頁整理"
              ],
              "note": "點選下方賽夏族矮靈祭（paSta'ay）夜祭實景放大觀察：族人肩背臀鈴隨古調歌舞達旦，提醒後代記取歷史教訓、謙卑敬畏。",
              "image": {
                "media": "g7ul1Myth",
                "alt": "新竹苗栗山區夜間舉行的賽夏族矮靈祭（paSta'ay）現場實景照片，身著紅白傳統服飾與肩旗的族人圍成大圓圈歌舞祭祀。",
                "caption": "賽夏族矮靈祭（paSta'ay）祭典實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "saisiyatPastaay"
              ]
            },
            {
              "id": "am-bunun",
              "title": "右側高山雲海｜布農族洪水傳說：大蛇堵河、螃蟹夾蛇退水，映照高山自然經驗",
              "excerpt": [
                "zh-Hant",
                "布農族流傳著名的洪水傳說：遠古時一條巨蛇橫躺河道堵住水流，引發淹沒大地的滔天洪水，族人紛紛逃往玉山等高山山頂避難；後來一隻勇敢的大螃蟹揮舞雙螯夾死大蛇，洪水才得以退去，大地重現生機。這類神話往往折射出原住民族對臺灣颱風豪雨、堰塞湖潰決與高山生存環境的深刻集體記憶！",
                "布農族洪水傳說 · 依課本第 90 頁整理"
              ],
              "note": "比較看看：泰雅「巨石誕生」重在族群同源；布農「洪水大蛇螃蟹」映照自然災害與山林經驗；賽夏「矮靈祭」記錄族群互動、衝突與懺悔敬畏！",
              "sources": [
                "saisiyatPastaay"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將臺灣原住民族三大經典口述傳說與其所對應的族群及文化意涵正確配對",
            "rows": [
              [
                "atayal",
                "巨石裂開誕生男女祖先（南投仁愛鄉）"
              ],
              [
                "bunun",
                "大蛇堵河成洪水、螃蟹夾死大蛇退水"
              ],
              [
                "saisiyat",
                "懷念並敬畏教導農耕的矮人，舉行 paSta'ay"
              ]
            ],
            "options": [
              [
                "opt_saisiyat",
                "賽夏族的「矮靈祭」，透過莊嚴歌舞傳承族群互動記憶並祈求農作豐收平安。"
              ],
              [
                "opt_atayal",
                "泰雅族的起源傳說，藉口述與祭儀維繫共同祖先記憶與族群認同。"
              ],
              [
                "opt_bunun",
                "布農族的洪水傳說，反映高山族群對自然水患與避難求生的集體記憶。"
              ]
            ],
            "answer": [
              "opt_atayal",
              "opt_bunun",
              "opt_saisiyat"
            ],
            "hint": "巨石誕生＝泰雅族；大蛇螃蟹洪水＝布農族；矮靈祭 paSta'ay＝賽夏族！"
          },
          "seal": "第二枚時光碎片「口述記憶」到手！最後一站走進當代原住民族文化檔案館，追查近四百年來不同政權如何替原住民族命名，以及他們如何爭取「正名」成這片土地真正的主人！",
          "nextLabel": "前往檔案館追查原住民族名稱演變"
        },
        {
          "id": "ar-name",
          "label": "追蹤從「番」到正名「原住民族」",
          "fragment": "正名十六族",
          "year": "清帝國時期至現代",
          "place": "臺灣各地",
          "title": "為什麼「熟番／生番」、「高砂族」、「山胞」會走入歷史？正名「原住民族」代表什麼意義？",
          "lead": "陽光灑進木造文化檔案館，各族長老正圍著長桌檢視歷代稱呼史料。依序點選左側的清代生熟番檔案、中央的原住民族山林實景，以及右側的日治至民國正名十六族歷程。",
          "investigation": {
            "media": "austronesianName",
            "alt": "陽光灑落的當代木造原住民族文化館內，身著不同族群傳統織布禮服的原住民族長老與青年代表圍著雪松長桌檢視歷史地圖與文化典藏，35mm 電影實拍情境重建。",
            "caption": "臺灣原住民族歷代稱呼演變、1990 年代正名運動與多元文化共榮情境重建",
            "points": [
              {
                "clue": "an-qing",
                "label": "清代熟番與生番",
                "x": 18,
                "y": 46
              },
              {
                "clue": "an-pride",
                "label": "原住民族山林主人",
                "x": 50,
                "y": 78
              },
              {
                "clue": "an-modern",
                "label": "日治、戰後到正名16族",
                "x": 82,
                "y": 46
              }
            ]
          },
          "clues": [
            {
              "id": "an-qing",
              "title": "左側清代文書｜清帝國依「是否納稅、服勞役及歸順」區分為「熟番」與「生番」",
              "excerpt": [
                "zh-Hant",
                "清帝國統治臺灣時，以統治者與漢人中心視角稱呼原住民族為「番」，並依是否向官府納稅、服勞役及接受清廷管轄，將歸順且較早與漢人接觸的平原族群稱為「熟番」，將居住在山區或東部、未納稅歸順者稱為「生番」，帶有明顯的統治便利與文化歧視色彩。",
                "清代稱呼標準 · 依課本第 91 頁整理"
              ],
              "note": "注意判斷標準：清代分『生番／熟番』看的是「是否納稅、服勞役與歸順清廷」，不是單純看住在山上或平地喔！",
              "sources": [
                "taiwanIndigenousHeritage"
              ]
            },
            {
              "id": "an-pride",
              "title": "中央山林族人實景｜「原住民族」彰顯「原本就居住在這片土地上的主人」之尊嚴",
              "excerpt": [
                "zh-Hant",
                "歷經數百年外來政權貼上「番」、「山胞」等他稱標籤後，民國 80 年代（1990 年代）在原住民族團體長期奔走發起「正名運動」下，憲法與政府正式改稱為「原住民族」！這個名稱洗刷歧視意涵，肯認各族群是臺灣最早的居民與土地主人，至今官方已正式認定 16 個原住民族！",
                "民國 80 年代正名 · 依課本第 91–92 頁整理"
              ],
              "note": "點選下方臺灣原住民族身著傳統服飾眺望山海的實景照放大觀察：從被動接受外來標籤到自己決定名字，正是臺灣走向多元文化平權的重要里程碑。",
              "image": {
                "media": "g7ul1Indigenous",
                "alt": "身著傳統紅藍刺繡與羽飾盛裝的臺灣原住民族族人坐於高山雲海岩壁上眺望遠方實景照片。",
                "caption": "臺灣原住民族傳統服飾與高山雲海實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "taiwanIndigenousHeritage"
              ]
            },
            {
              "id": "an-modern",
              "title": "右側四代稱呼表｜日治「平埔族／高砂族」→ 戰後「山地同胞」→ 民國 80 年代「原住民族」",
              "excerpt": [
                "zh-Hant",
                "對照近現代三次重大更名：日治時期起初沿用「熟蕃／生蕃」，後來改依居住地與漢化程度稱為「平埔族」（平原、漢化較深）與「高砂族」（山區與東部）；戰後中華民國政府改稱「山地同胞（簡稱山胞）」，而平埔族因漢化程度深未被計入原住民身分；直到民國 80 年代正式正名為「原住民族」，現行官方已認定阿美、排灣、泰雅等 16 族，且近年平埔族群仍持續爭取正名與文化復振！",
                "稱呼演變全貌 · 依課本第 91–92 頁整理"
              ],
              "note": "時間軸必考順序：清代「生番／熟番」→ 日治「高砂族／平埔族」→ 戰後「山地同胞」→ 民國 80 年代「原住民族（現官方認定 16 族）」！",
              "sources": [
                "taiwanIndigenousHeritage"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "請將不同時期對臺灣原住民族的官方稱呼，依歷史時間由早到晚正確排序",
            "options": [
              [
                "step_postwar",
                "戰後初期：政府統稱為「山地同胞（山胞）」，平埔族未列入"
              ],
              [
                "step_qing",
                "清帝國時期：依是否納稅、服勞役及歸順，稱為「熟番／生番」"
              ],
              [
                "step_roc80",
                "民國 80 年代迄今：正名為「原住民族」，現今官方已認定 16 族"
              ],
              [
                "step_jp",
                "日治時期：依居住地與漢化程度，改稱為「平埔族／高砂族」"
              ]
            ],
            "answer": [
              "step_qing",
              "step_jp",
              "step_postwar",
              "step_roc80"
            ],
            "hint": "由古至今四階段：清代（熟番／生番）→ 日治（平埔族／高砂族）→ 戰後（山地同胞）→ 民國 80 年代（原住民族）！"
          },
          "seal": "恭喜集齊〈南島語族與原住民族〉三枚時光碎片！把海洋遷徙、口述神話與正名意義收束進你的結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：臺灣在南島語族的海洋分布中占據什麼位置？在文字出現前，原住民族如何保存歷史與族群記憶？而近四百年來稱呼從「生熟番」演變到「原住民族」，又反映出什麼觀念轉變？",
        "example": "臺灣原住民族屬於橫跨太平洋與印度洋的南島語族（北至臺灣、南至紐西蘭、西至馬達加斯加、東至復活節島），臺灣不僅位處最北端，更保有最豐富古老的語系分支，是南島大洋遷徙的關鍵樞紐。在沒有文字的時代，各族透過口述神話與祭儀保存集體記憶與族群認同，如泰雅族南投仁愛鄉巨石誕生傳說、布農族大蛇堵河與螃蟹退水的洪水傳說，以及賽夏族懷念並敬畏矮人的專屬祭典「矮靈祭（paSta'ay）」。至於外來政權對原住民族的稱呼，從清代依納稅服勞役區分的「熟番／生番」、日治「平埔族／高砂族」、戰後「山地同胞（未計平埔族）」，直到民國 80 年代經正名運動改稱「原住民族」（現官方認定 16 族），這段更名史不僅洗刷歧視標籤，更展現臺灣社會走向尊重多元族群與肯認原住民族主人地位的歷史進步。",
        "sources": [
          "taoTatalaBoat",
          "saisiyatPastaay",
          "taiwanIndigenousHeritage"
        ]
      }
    },
    {
      "event": "tayouan",
      "kicker": "七年級上學期・第 2 課｜2-1 東亞海上貿易＆2-2 荷蘭與西班牙在臺灣",
      "sourceIntro": "七年級臺灣史（七上第 2 課）｜大航海時代各方勢力競逐臺灣：明初海禁防倭寇（多為中國人，現代稱海商），海禁鬆弛後海商轉往澎湖與臺灣（顏思齊開墾雲嘉、鄭芝龍獨霸中東南沿海—日本—東南亞—臺灣海貿）；日本稱臺灣「高山國」；歐洲人東來（葡占澳門、西占馬尼拉、荷 VOC 1602 設總部於巴達維亞），稱臺灣「福爾摩沙」。1604 荷蘭占澎湖遭明將沈有容勸退（澎湖馬公天后宮〈沈有容諭退紅毛番韋麻郎等〉碑），1624 轉占南臺大員築熱蘭遮城與赤崁普羅民遮城，以臺灣為東亞轉運站（出口米、糖、鹿皮，轉運絲綢、瓷器、香料）並募漢人開墾，但苛重稅負引發 1652 郭懷一事件；1626 西班牙占北臺雞籠（聖薩爾瓦多城）與淡水（聖多明哥城），因日本鎖國對日貿易受挫縮減守軍，1642 遭荷蘭驅離並重建淡水紅毛城（安東尼堡）。",
      "title": "大航海東亞海域與荷西競逐",
      "checked": "2026-12-09",
      "film": [
        "tayouanVideo",
        "tayouanOpening",
        "tayouanTranscript"
      ],
      "filmCaption": "35mm 電影實拍情境重建 · Callirrhoe 臺灣華語旁白 · 繁中字幕",
      "subtitle": "17 世紀東亞海商、荷蘭 VOC 熱蘭遮城與西班牙北臺城堡，如何把臺灣推上世界舞台？",
      "era": "西元 1604–1652 年",
      "scene": "西元 1604–1652 年｜澎湖天后宮碼頭・臺南大員熱蘭遮城・淡水紅毛城",
      "opening": "十六世紀起，大航海時代的帆影橫掃東亞海域！在明朝海禁鬆動後，中國海商顏思齊、鄭芝龍與日本商船穿梭臺灣海峽；歐洲的葡萄牙、西班牙與荷蘭東印度公司（VOC）也陸續東來，驚豔地稱臺灣為「福爾摩沙」。1604 年荷蘭在澎湖被明將沈有容勸退後，於 1624 年轉占臺南大員築起熱蘭遮城；兩年後 1626 年西班牙針鋒相對占領雞籠與淡水！啟動三個海權座標，拆解荷西南北競逐、轉運貿易與 1652 年郭懷一事件的關鍵轉折！",
      "bridge": "緊扣七上第 2 課 2-1「臺灣如何躍上世界舞臺？」、充電站「倭寇與海商」與 2-2「荷蘭與西班牙在臺灣的競爭與經營」，串連澎湖、臺南安平與淡水紅毛城！",
      "method": "比對東亞海貿航線、荷西據點遺址與經濟利益，分析地理位置、國際變局（日本鎖國）與殖民剝削如何左右政權興衰",
      "insight": "明朝初年因防範倭寇（充電站指出其成員多為中國人，現代史學多稱「海商」）實施海禁；後期海禁鬆弛，海商改以澎湖、臺灣為走私轉運與拓墾基地（如顏思齊開墾雲林嘉義一帶、鄭芝龍獨霸中國東南沿海—日本—東南亞—臺灣海域）。同時期日本豐臣秀吉稱臺灣「高山國」要求進貢未果，民間仍頻繁赴臺貿易；歐洲各國亦強勢東來，葡萄牙占澳門、西班牙占菲律賓馬尼拉、荷蘭聯合東印度公司（VOC，1602 成立）設亞洲總部於爪哇巴達維亞，歐洲人稱臺灣為「福爾摩沙」。荷蘭原欲占澎湖與明朝通商，1604 年遭明將沈有容勸退（今澎湖馬公天后宮仍存〈沈有容諭退紅毛番韋麻郎等〉石碑），遂於 1624 年轉占臺南大員修築熱蘭遮城（行政貿易中樞），後在赤崁建普羅民遮城管理漢人。荷蘭將臺灣經營成東亞轉運站，出口本地米、蔗糖、鹿皮，轉運中國絲綢瓷器與東南亞香料至日本長崎與歐洲，並招募漢人來臺拓墾；但因荷人壟斷土地且課徵人頭稅、狩獵稅等苛重稅負，引發 1652 年漢人郭懷一反抗事件（遭荷蘭聯合部分原住民平定）。另一邊，西班牙為對抗荷蘭、保護馬尼拉對中日貿易與傳播天主教，1626 年占領雞籠（建聖薩爾瓦多城）與淡水（建聖多明哥城）；但 1630 年代日本德川幕府厲行鎖國、禁天主教並斷絕與西班牙往來，使西班牙在北臺無利可圖而縮減守軍，終在 1642 年遭荷蘭北上驅逐，荷人並在淡水改建更堅固的安東尼堡（今紅毛城）。",
      "cue": "先來到 1604 年的澎湖馬公海濱碼頭，從沈有容石碑、海商船隊與歐洲三大據點，看懂臺灣為何捲入東亞海權風暴。",
      "steps": [
        {
          "id": "ty-traders",
          "label": "追查海商、澎湖退荷與歐洲據點",
          "fragment": "海峽樞紐",
          "year": "西元 1604–1624 年",
          "place": "澎湖馬公・東亞海域",
          "title": "臺灣為何在 17 世紀突然成為海商、日本與歐洲三強競相鎖定的海上樞紐？",
          "lead": "澎湖碼頭陰雲密布，明軍將領正與荷蘭船長對峙，背後石碑與商船見證東亞海權交鋒。依序點選左側的明代海商勢力、中央的澎湖馬公天后宮實景，以及右側的歐洲東亞三大據點。",
          "investigation": {
            "media": "tayouanTraders",
            "alt": "1604 年澎湖馬公海濱石碼頭，明軍將領身著深藍棉甲與烏紗帽站在天后宮石碑旁，面對身著毛呢披風與寬簷帽的荷蘭東印度公司船長，海面停泊中式商船與遠處荷蘭帆船，35mm 電影實拍情境重建。",
            "caption": "1604 年澎湖明荷對峙（沈有容諭退韋麻郎）與東亞海商航線情境重建",
            "points": [
              {
                "clue": "tt-merchants",
                "label": "海禁海商與高山國",
                "x": 18,
                "y": 48
              },
              {
                "clue": "tt-penghu",
                "label": "澎湖天后宮與沈有容碑",
                "x": 54,
                "y": 80
              },
              {
                "clue": "tt-euro",
                "label": "葡西荷東亞三大據點",
                "x": 82,
                "y": 46
              }
            ]
          },
          "clues": [
            {
              "id": "tt-merchants",
              "title": "左側海商航圖｜明海禁催生「海商（倭寇）」：顏思齊、鄭芝龍與日本「高山國」",
              "excerpt": [
                "zh-Hant",
                "明朝為防範沿海「倭寇」（充電站提醒：倭寇其實多為中國人，現代史學多改稱「海商」）而實行海禁；海禁鬆弛後，海商便以澎湖與臺灣為交易及落腳基地，如顏思齊率眾至雲林、嘉義一帶開墾，鄭芝龍更獨霸中國東南沿海、日本、東南亞與臺灣之間的海貿！同時期日本稱臺灣為「高山國」，雖要求進貢無功而返，日本商船仍頻繁來臺貿易！",
                "東亞海商與日本往來 · 依課本第 95–96 頁整理"
              ],
              "note": "記住兩大稱呼：日本稱臺灣「高山國」、歐洲人稱臺灣「福爾摩沙（Ilha Formosa）」；而「倭寇」多為亦商亦盜的中國海商！",
              "sources": [
                "penghuMazuTemple"
              ]
            },
            {
              "id": "tt-penghu",
              "title": "中央澎湖天后宮實景｜1604 年〈沈有容諭退紅毛番韋麻郎等〉碑，臺灣現存最古碑碣",
              "excerpt": [
                "zh-Hant",
                "荷蘭東印度公司（VOC）企圖與明朝通商，於 1604 年率艦占領澎湖。明朝將領沈有容親赴澎湖以大軍威勢和平勸退荷將韋麻郎，事後立下〈沈有容諭退紅毛番韋麻郎等〉石碑（今珍藏於澎湖馬公天后宮，為臺澎現存最古老石碑）。荷蘭兩度受挫於澎湖後，在明朝官員默許下，終於在 1624 年轉進當時非明朝領土的臺灣南部大員！",
                "1604 澎湖退荷 · 依課本第 94、97 頁整理"
              ],
              "note": "點選下方澎湖馬公天后宮實景照片放大觀察：正是這場 1604 年的澎湖交涉與後續衝突，把荷蘭人的帆船推向了 1624 年的臺南安平！",
              "image": {
                "media": "g7ul2Penghu",
                "alt": "澎湖馬公天后宮（全臺歷史最悠久媽祖廟，內藏沈有容諭退紅毛番石碑）傳統燕尾屋脊與石階正面實景照片。",
                "caption": "澎湖馬公天后宮實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "penghuMazuTemple"
              ]
            },
            {
              "id": "tt-euro",
              "title": "右側海圖羅盤｜歐洲東來三強：葡占澳門、西占馬尼拉、荷 VOC 設總部巴達維亞",
              "excerpt": [
                "zh-Hant",
                "大航海時代歐洲各國紛紛在亞洲搶設貿易據點：葡萄牙占領中國南岸的澳門；西班牙占領菲律賓馬尼拉；荷蘭聯合東印度公司（VOC，1602 成立）則將亞洲總部設在爪哇巴達維亞（今印尼雅加達）。臺灣恰好卡在澳門、馬尼拉、日本與中國東南沿海的航線正中央，自然成了各方勢力爭相卡位的戰略要地！",
                "歐洲東亞據點 · 依課本第 96 頁地圖整理"
              ],
              "note": "三組配對必考：葡萄牙→澳門；西班牙→馬尼拉（並一度占北臺）；荷蘭 VOC→巴達維亞（並占南臺大員）！",
              "sources": [
                "penghuMazuTemple"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將 16–17 世紀大航海時代進軍東亞的歐洲三強與其主要亞洲據點正確配對",
            "rows": [
              [
                "portugal",
                "葡萄牙"
              ],
              [
                "spain",
                "西班牙"
              ],
              [
                "netherlands",
                "荷蘭聯合東印度公司（VOC）"
              ]
            ],
            "options": [
              [
                "opt_nl",
                "設亞洲總部於爪哇巴達維亞，1604 澎湖受挫後於 1624 年轉占臺南大員。"
              ],
              [
                "opt_pt",
                "最早東來並在中國廣東沿海取得「澳門」作為對中、對日貿易據點。"
              ],
              [
                "opt_es",
                "以菲律賓「馬尼拉」為基地，為對抗荷蘭並傳教而於 1626 年占領北臺灣。"
              ]
            ],
            "answer": [
              "opt_pt",
              "opt_es",
              "opt_nl"
            ],
            "hint": "葡→澳門；西→馬尼拉；荷→巴達維亞與臺南大員！"
          },
          "seal": "第一枚時光碎片「海峽樞紐」入手！乘風跨過黑水溝來到 1624–1652 年的臺南大員商市，拆解熱蘭遮城如何把臺灣打造成東亞轉運站，又為何引爆郭懷一反抗！",
          "nextLabel": "前往臺南大員查證荷蘭轉運與郭懷一"
        },
        {
          "id": "ty-voc",
          "label": "解密熱蘭遮城轉運貿易與郭懷一事件",
          "fragment": "大員商堡",
          "year": "西元 1624–1652 年",
          "place": "臺南安平（大員）與赤崁",
          "title": "荷蘭 VOC 如何把臺灣經營成東亞轉運站？招募漢人墾殖又為何演變成 1652 郭懷一事件？",
          "lead": "熱蘭遮城紅磚高牆下的碼頭堆滿蔗糖、鹿皮與青花瓷，荷蘭文書官正仔細過磅核帳。依序點選左側的熱蘭遮城與普羅民遮城、中央的安平紅磚遺構實景，以及右側的轉運貿易與郭懷一事件。",
          "investigation": {
            "media": "tayouanVoc",
            "alt": "17 世紀中葉臺南大員熱蘭遮城紅磚牆下的繁華碼頭商市，漢人苦力搬運麻袋蔗糖、鹿皮綑與青花瓷器，荷蘭東印度公司文書官在黃銅天平旁清點貨單，35mm 電影實拍情境重建。",
            "caption": "荷治時期臺南大員熱蘭遮城轉運貿易、招募漢人墾殖與苛稅矛盾情境重建",
            "points": [
              {
                "clue": "tv-forts",
                "label": "熱蘭遮城與普羅民遮城",
                "x": 20,
                "y": 32
              },
              {
                "clue": "tv-wall",
                "label": "安平古堡紅磚殘牆實景",
                "x": 50,
                "y": 78
              },
              {
                "clue": "tv-guohuaiyi",
                "label": "米糖鹿皮與郭懷一事件",
                "x": 82,
                "y": 54
              }
            ]
          },
          "clues": [
            {
              "id": "tv-forts",
              "title": "左側雙城防衛｜1624 大員築熱蘭遮城（今安平古堡）、赤崁建普羅民遮城（今赤崁樓）",
              "excerpt": [
                "zh-Hant",
                "1624 年荷蘭東印度公司進駐臺南大員沙洲，興建堅固的熱蘭遮城（今安平古堡）作為全臺政治與貿易統治中心，面向外海與內灣水道，既利大船轉運又易砲火防守；隨著漢人移民聚集對岸赤崁形成商街，荷蘭又於赤崁興建普羅民遮城（今赤崁樓）就近監管漢人與市鎮！",
                "荷蘭雙城布局 · 依課本第 97–98 頁整理"
              ],
              "note": "分清雙城功能：海邊沙洲「熱蘭遮城（安平古堡）」＝行政與海貿中樞；內陸對岸「普羅民遮城（赤崁樓）」＝管理漢人與市街中心！",
              "sources": [
                "fortZeelandiaTainan"
              ]
            },
            {
              "id": "tv-wall",
              "title": "中央安平紅磚殘牆實景｜三合土砌紅磚與荷蘭「鐵剪刀」壁鎖，見證近四百年海權史",
              "excerpt": [
                "zh-Hant",
                "今日臺南安平仍巍然矗立著 17 世紀荷蘭時期遺留的熱蘭遮城外城紅磚殘牆——以糯米汁、糖漿與牡蠣殼灰調和而成的三合土黏合紅磚，牆面鑲嵌著防震加固的荷蘭「鐵剪刀」壁鎖，是臺灣大航海時代最震撼的實體見證！",
                "熱蘭遮堡遺構 · 依課本第 97 頁與實地遺址整理"
              ],
              "note": "點選下方臺南安平熱蘭遮城外城紅磚殘牆實景放大觀察：左側斑駁紅磚牆上清楚可見 S 形「鐵剪刀（壁鎖）」構件！",
              "image": {
                "media": "g7ul2Zeelandia",
                "alt": "臺南安平熱蘭遮城遺址現存 17 世紀紅磚外城殘牆與牆面荷蘭鐵剪刀壁鎖實景，右側遠景可見安平古堡瞭望臺。",
                "caption": "臺南安平熱蘭遮城紅磚殘牆與鐵剪刀壁鎖實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "fortZeelandiaTainan"
              ]
            },
            {
              "id": "tv-guohuaiyi",
              "title": "右側帳簿與訴狀｜東亞轉運米糖鹿皮、募漢人開墾，但苛重稅負引爆 1652 郭懷一事件",
              "excerpt": [
                "zh-Hant",
                "荷蘭將臺灣打造成東亞轉運站：一方面將臺灣本地出產的稻米、蔗糖、鹿皮外銷日本與亞洲，另一方面轉運中國絲綢、瓷器與東南亞香料至歐洲和日本長崎，賺取巨額利潤！為擴大米、糖產量，荷蘭積極招募中國沿海漢人來臺開墾（並引進黃牛）；然而所有土地皆歸公司所有（「王田」），又對漢人課徵沉重的人頭稅、狩獵稅等苛稅且常遭虐待，終於在 1652 年爆發漢人領袖郭懷一率眾反抗事件，最後遭荷蘭聯合部分原住民武力平定！",
                "轉運貿易與郭懷一事件 · 依課本第 98–99 頁整理"
              ],
              "note": "記清楚荷治三大臺灣出口特產：「米、糖、鹿皮」（其中鹿皮主要外銷日本製作武士鎧甲內襯）；以及 1652 郭懷一事件的主因是「重稅與壓迫」！",
              "sources": [
                "fortZeelandiaTainan"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "荷蘭東印度公司既然主動招募大批漢人來臺開墾農田，為何卻在 1652 年爆發規模龐大的「郭懷一事件」？",
            "options": [
              [
                "tax",
                "荷蘭人雖為增產米、糖而招募漢人墾殖，卻壟斷土地所有權並課徵沉重的人頭稅與各種苛稅，引發漢人強烈不滿而起事反抗"
              ],
              [
                "spain",
                "因為西班牙軍隊在 1652 年南下攻打臺南大員，並脅迫郭懷一擔任前鋒"
              ],
              [
                "ban_trade",
                "荷蘭禁止所有稻米、蔗糖與鹿皮外銷，導致臺灣成為孤立無貿易的島嶼"
              ]
            ],
            "answer": [
              "tax"
            ],
            "hint": "回想荷蘭 VOC 的本質是「營利公司」：募漢人開墾是為了賺取米、糖利潤，但苛重稅負與不平待遇引爆了 1652 年郭懷一反抗！"
          },
          "seal": "第二枚時光碎片「大員商堡」到手！最後一站直奔煙雨濛濛的北臺灣淡水河口，見證西班牙與荷蘭如何在基隆與淡水展開 16 年海權角力！",
          "nextLabel": "北上淡水紅毛城追查西荷北臺爭奪"
        },
        {
          "id": "ty-spain",
          "label": "解密西荷北臺爭奪與 1642 淡水紅毛城",
          "fragment": "北臺紅毛",
          "year": "西元 1626–1642 年",
          "place": "基隆（雞籠）與新北淡水",
          "title": "西班牙為何在 1626 年占領雞籠與淡水？短短 16 年後為何又遭荷蘭驅離北臺灣？",
          "lead": "1642 年薄霧籠罩的淡水河口山丘上，歐洲火槍兵正巡視青苔斑駁的紅磚城堡。依序點選左側的 1626 西班牙北臺雙城、中央的淡水紅毛城園區實景，以及右側的日本鎖國與 1642 荷逐西。",
          "investigation": {
            "media": "tayouanSpain",
            "alt": "1642 年薄霧籠罩的淡水河口山丘上，紅磚方形海防堡壘傲立綠坡，17 世紀歐洲火槍兵頭戴鋼盔在青苔城牆與黃銅大砲旁巡邏，俯瞰河口帆船，35mm 電影實拍情境重建。",
            "caption": "1626–1642 年西班牙占領雞籠淡水、日本鎖國衝擊與荷蘭驅逐西班牙情境重建",
            "points": [
              {
                "clue": "ts-1626",
                "label": "1626 雞籠與淡水雙城",
                "x": 20,
                "y": 46
              },
              {
                "clue": "ts-fort",
                "label": "淡水紅毛城古蹟實景",
                "x": 54,
                "y": 78
              },
              {
                "clue": "ts-1642",
                "label": "日本鎖國與 1642 荷逐西",
                "x": 82,
                "y": 42
              }
            ]
          },
          "clues": [
            {
              "id": "ts-1626",
              "title": "左側馬尼拉密令｜1626 年西班牙占領雞籠、淡水，築聖薩爾瓦多城與聖多明哥城",
              "excerpt": [
                "zh-Hant",
                "荷蘭 1624 年盤踞南臺大員後，嚴重威脅菲律賓馬尼拉與中國、日本的航路。西班牙於是於 1626 年自馬尼拉揮師北上，占領北臺灣的雞籠（今基隆和平島，建聖薩爾瓦多城）與淡水（建聖多明哥城），企圖對抗荷蘭、拓展對中國與日本的貿易，並以此為跳板向東亞傳播天主教！",
                "西班牙占北臺動機 · 依課本第 97–98 頁整理"
              ],
              "note": "比一比宗教差異：荷蘭人在南臺傳播「基督新教」，西班牙人在北臺傳播「天主教」；荷在南、西在北，臺灣出現長達 16 年的南北分治！",
              "sources": [
                "tamsuiRedFortComplex"
              ]
            },
            {
              "id": "ts-fort",
              "title": "中央淡水紅毛城古蹟園區實景｜荷蘭 1642 改建安東尼堡，「紅毛城」之名沿用至今",
              "excerpt": [
                "zh-Hant",
                "西班牙在淡水原建的木石城堡（聖多明哥城）後來遭毀，1642 年荷蘭人趕走西班牙後，便在原址以堅固的紅磚與厚牆改建為安東尼堡。因當時臺灣漢人習慣稱呼金髮碧眼的荷蘭人為「紅毛番」，這座矗立在淡水河口高地的城堡從此被稱為「紅毛城」（清末再租借給英國作為領事館並增建旁側紅磚領事官邸），見證北臺灣近四百年的國際風雲！",
                "淡水紅毛城演變 · 依課本第 97–98 頁整理"
              ],
              "note": "點選下方淡水紅毛城古蹟園區紅磚建築實景放大觀察：從 1626 西班牙聖多明哥城 → 1642 荷蘭安東尼堡（紅毛城）→ 清末英國領事館，一處山丘濃縮了臺灣近代對外史！",
              "image": {
                "media": "g7ul2Sandomingo",
                "alt": "新北淡水紅毛城古蹟園區內經典紅磚拱廊歷史建築實景照片，綠草如茵。",
                "caption": "新北淡水紅毛城古蹟園區紅磚歷史建築實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "tamsuiRedFortComplex"
              ]
            },
            {
              "id": "ts-1642",
              "title": "右側海權消長檔｜1630 年代日本鎖國禁天主教，西班牙縮軍後於 1642 遭荷蘭驅離",
              "excerpt": [
                "zh-Hant",
                "西班牙為何在北臺灣撐不到二十年？關鍵竟在日本！1630 年代日本德川幕府厲行「鎖國政策」，嚴禁天主教並斷絕與西班牙貿易（歐洲各國中只准荷蘭人在長崎出島通商）。西班牙失去對日貿易與傳教誘因，加上北臺瘴癘與軍費沉重，陸續縮減淡水與雞籠守軍；荷蘭看準時機於 1642 年揮軍北上，一舉驅逐西班牙人，獨占臺灣南北重要據點！",
                "日本鎖國與 1642 荷逐西 · 依課本第 98 頁整理"
              ],
              "note": "超精彩跨區因果：日本德川幕府鎖國（禁止天主教、只留荷蘭長崎通商）→ 西班牙北臺失去利潤與守軍 → 1642 荷蘭趁虛北上驅逐西班牙！",
              "sources": [
                "tamsuiRedFortComplex"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "將 17 世紀前半荷蘭與西班牙在臺澎海域競逐的四大關鍵事件，依時間由早到晚正確排序",
            "options": [
              [
                "e1626",
                "1626 年：西班牙自馬尼拉北上占領雞籠與淡水，築城並傳播天主教"
              ],
              [
                "e1604",
                "1604 年：荷蘭占領澎湖遭明將沈有容和平勸退，立碑於澎湖馬公"
              ],
              [
                "e1642",
                "1642 年：受日本鎖國打擊西班牙縮軍，荷蘭北上驅逐西班牙並重建淡水紅毛城"
              ],
              [
                "e1624",
                "1624 年：荷蘭東印度公司轉占臺南大員，興建熱蘭遮城展開南臺統治"
              ]
            ],
            "answer": [
              "e1604",
              "e1624",
              "e1626",
              "e1642"
            ],
            "hint": "四個黃金年份：1604 澎湖退荷 → 1624 荷占大員 → 1626 西占北臺 → 1642 荷逐西占北臺！"
          },
          "seal": "恭喜集齊〈大航海東亞海域與荷西競逐〉三枚時光碎片！把 17 世紀臺灣在東亞航網與荷西爭霸中的角色寫成結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：17 世紀為何中國海商、日本、荷蘭與西班牙都高度重視臺灣？荷蘭如何經營臺灣並引發 1652 郭懷一事件？西班牙又為何在 1642 年退出北臺灣？",
        "example": "大航海時代臺灣正位居中國東南沿海、日本與東南亞（澳門、馬尼拉、巴達維亞）航線的十字路口，因而躍上世界舞臺。明朝海禁鬆弛後，海商顏思齊、鄭芝龍穿梭臺海，日本商船亦常赴「高山國」貿易。荷蘭聯合東印度公司（VOC）1604 年在澎湖遭明將沈有容勸退後，於 1624 年轉占臺南大員築熱蘭遮城與赤崁普羅民遮城，以臺灣作為東亞轉運站，出口本地米、糖、鹿皮並轉運中國絲綢瓷器與東南亞香料，同時招募漢人來臺開墾；但因荷人壟斷土地又課徵沉重人頭稅與苛稅，終於在 1652 年引發漢人郭懷一反抗事件。另一方面，西班牙為抗衡荷蘭、維護馬尼拉對中日貿易與傳播天主教，1626 年占領雞籠與淡水；然而 1630 年代日本推行鎖國並禁天主教，使西班牙對日貿易受挫而縮減守軍，1642 年終遭荷蘭揮軍北上驅逐並重建淡水紅毛城。",
        "sources": [
          "penghuMazuTemple",
          "fortZeelandiaTainan",
          "tamsuiRedFortComplex"
        ]
      }
    },
    {
      "event": "zeelandia",
      "kicker": "七年級上學期・第 2 課｜2-2 鄭氏政權、課後閱讀＆探究活動〈從人到神〉",
      "sourceIntro": "七年級臺灣史（七上第 2 課）｜鄭氏政權建立、經營與鄭成功多元形象：1661 鄭成功在反清受挫後，趁漲潮自鹿耳門水道登陸，先取普羅民遮城再圍熱蘭遮城九個月；1662/2/1 簽訂《鄭荷和約》（共 18 條，臺灣史上第一份國際和約，稱鄭成功為 Koxinga 國姓爺，規範釋放戰俘、荷方攜私產鳴鼓撤離、公司財產交鄭氏），鄭成功改赤崁為承天府、設天興／萬年二縣，實行「軍屯」（寓兵於農：新營、左營、林鳳營等）。鄭經在陳永華協助下於臺南興建全臺首座孔廟與明倫堂推廣儒學，突破清廷海禁與遷界令走私並與英日南洋通商（出口蔗糖鹿皮、進口軍需品）；1683 施琅攻澎湖，鄭克塽降清。探究活動〈從人到神〉對照三種評價：荷蘭揆一《被遺誤的臺灣》（1675，漢布魯克牧師、負面殘暴）、清康熙帝（1699 賜輓聯「方知海外有孤忠」攏絡漢人轉正面）、民間傳說（小金門國姓井、臺中鐵砧山劍井神化為開臺聖王）。",
      "title": "鄭氏政權與鄭成功形象探究",
      "checked": "2026-12-09",
      "film": [
        "zeelandiaVideo",
        "zeelandiaOpening",
        "zeelandiaTranscript"
      ],
      "filmCaption": "35mm 電影實拍情境重建 · Callirrhoe 臺灣華語旁白 · 繁中字幕",
      "subtitle": "從 1662 臺灣首份國際和約、承天府軍屯與孔廟海貿，到拆解「從人到神」三種鄭成功面貌！",
      "era": "西元 1661–1683 年",
      "scene": "西元 1661–1683 年｜臺南熱蘭遮城談判廳・承天府軍屯孔廟・多重視角檔案室",
      "opening": "1661 年四月黎明，數百艘戰船趁著漲潮奇襲鹿耳門水道，把荷蘭人困在熱蘭遮城長達九個月！1662 年 2 月 1 日，雙方簽下臺灣史上第一份國際和約《鄭荷和約》，揭開臺灣第一個漢人政權的序幕。從承天府軍屯留下今日新營、左營地名，到陳永華興建全臺首學孔廟與突破清朝海禁的跨海貿易，再到 1683 年施琅攻臺——更耐人尋味的是：荷蘭長官揆一、清代康熙皇帝與臺灣民間百姓，為何對鄭成功留下截然不同的形象？啟動三個座標，親自查證！",
      "bridge": "緊扣七上第 2 課 2-2「鄭氏政權」、課後閱讀〈臺灣史上第一份國際和約：鄭荷和約〉與探究活動〈從人到神：鄭成功形象探究〉！",
      "method": "比對國際條約原文、地名文教證據與三方立場史料（敵方荷蘭、清廷官方、民間傳說），培養批判解讀歷史評價的能力",
      "insight": "1661 年鄭成功在反清復明受挫後，因糧餉短缺且獲通事何斌獻海圖，趁漲潮自鹿耳門水道登陸臺南，迅速攻下普羅民遮城並包圍熱蘭遮城九個月。1662 年 2 月 1 日，鄭成功（和約稱 Koxinga，源於閩南語「國姓爺」）與荷蘭長官揆一簽訂 18 條《鄭荷和約》，為臺灣史上第一份國際和約，約定雙方釋放戰俘、允許荷方攜帶私人財產與武器軍旗鳴鼓撤離，而公司財產與帳簿則悉數移交鄭方。鄭成功旋即改赤崁為承天府，下設天興、萬年二縣，建立臺灣史上第一個漢人政權；為解決軍糧不足推行「軍屯」（寓兵於農），留下新營、左營、林鳳營、前鎮等今日地名。鄭成功病逝後，子鄭經在陳永華協助下於臺南興建全臺第一座孔廟及明倫堂，建立儒學文教制度；面對清廷實施海禁與遷界令封鎖，鄭經積極展開中國沿海走私，並與英國、日本及東南亞通商，出口蔗糖與鹿皮、進口武器與軍需品。鄭經逝世後政局內訌、幼主鄭克塽繼位，1683 年清廷派鄭氏舊將施琅於澎湖海戰大敗鄭軍，鄭克塽降清，結束鄭氏二十餘年統治。探究活動〈從人到神〉則揭示不同立場如何重塑鄭成功形象：戰敗的荷蘭長官揆一於 1675 年《被遺誤的臺灣》記述漢布魯克牧師遇害，將其描繪為負面殘暴的侵略者；清廷平臺後，康熙帝於 1699 年為攏絡漢人民心，特准遷葬並賜輓聯「四鎮多貳心…方知海外有孤忠」，轉塑為忠臣典範；臺灣民間則流傳小金門國姓井、臺中鐵砧山劍井插劍湧泉等奇蹟，並於延平郡王祠尊奉為神明「開臺聖王」。",
      "cue": "先踏入 1662 年 2 月 1 日熱蘭遮城外的談判木廳，逐條檢驗臺灣史上第一份國際和約《鄭荷和約》與承天府建置！",
      "steps": [
        {
          "id": "zl-treaty",
          "label": "解密 1661 圍城與 1662《鄭荷和約》",
          "fragment": "鄭荷和約",
          "year": "西元 1661–1662 年",
          "place": "臺南鹿耳門・赤崁與熱蘭遮城",
          "title": "鄭成功如何攻克熱蘭遮城？1662 年《鄭荷和約》為何被稱為臺灣史上第一份國際和約？",
          "lead": "木廳長桌兩側，鄭軍主帥與疲憊的荷蘭長官正準備簽署蠟封條約。依序點選左側的 1661 鹿耳門登陸圍城、中央的臺南赤崁樓實景，以及右側的《鄭荷和約》關鍵條文。",
          "investigation": {
            "media": "zeelandiaTreaty",
            "alt": "1662 年 2 月 1 日臺南熱蘭遮城外木造談判廳內，身著深紅明式袍服的主帥與身著深色毛呢大衣的荷蘭長官隔著長木桌坐定，桌上攤開蠟封羊皮紙和約、硯臺毛筆與鵝毛筆，35mm 電影實拍情境重建。",
            "caption": "1662 年 2 月 1 日簽訂《鄭荷和約》（臺灣史上首份國際和約）情境重建",
            "points": [
              {
                "clue": "zt-siege",
                "label": "1661 鹿耳門登陸圍城",
                "x": 20,
                "y": 48
              },
              {
                "clue": "zt-chihkan",
                "label": "普羅民遮城（赤崁樓）",
                "x": 50,
                "y": 80
              },
              {
                "clue": "zt-clauses",
                "label": "1662 鄭荷和約 18 條",
                "x": 82,
                "y": 54
              }
            ]
          },
          "clues": [
            {
              "id": "zt-siege",
              "title": "左側海圖戰報｜1661 年鄭成功反清受挫，趁漲潮自鹿耳門登陸圍城九個月",
              "excerpt": [
                "zh-Hant",
                "1661 年，以金門、廈門為反清復明根據地的鄭成功在北伐失利、軍糧短缺之際，決定渡海攻取臺灣作為基地。他趁著大潮漲水率戰船突破險峻的鹿耳門水道，先迅速攻下赤崁的普羅民遮城，再團團包圍堅固的熱蘭遮城長達九個月，迫使援軍無望、疫病缺糧的荷蘭長官揆一開城談判！",
                "鹿耳門登陸與圍城 · 依課本第 100 頁整理"
              ],
              "note": "為什麼要打臺灣？鄭成功原本在東南沿海反清復明，因大陸戰事受挫、急需糧食與退守基地，才將目光轉向昔日父親鄭芝龍熟悉的大員！",
              "sources": [
                "fortProvintiaChihkan"
              ]
            },
            {
              "id": "zt-chihkan",
              "title": "中央赤崁樓實景｜改普羅民遮城為「承天府」，建立臺灣史上第一個漢人政權",
              "excerpt": [
                "zh-Hant",
                "攻下赤崁後，鄭成功改普羅民遮城為「承天府」作為行政中心，並在承天府之下分設天興縣（北路）與萬年縣（南路），史稱「一府二縣」，正式在臺灣建立起第一個漢人主導的政權！今日臺南赤崁樓基座，仍保留著荷蘭普羅民遮城與鄭氏承天府疊壓的歷史遺跡。",
                "承天府與一府二縣 · 依課本第 100–101 頁整理"
              ],
              "note": "點選下方臺南赤崁樓實景放大觀察：從 1653 荷蘭普羅民遮城、1661 鄭氏承天府，到清代海神廟與文昌閣，同一地基見證三代政權交替！",
              "image": {
                "media": "g7ul2Chihkan",
                "alt": "臺南赤崁樓傳統紅磚飛簷樓閣與樓前九座御龜碑實景照片，藍天白雲映襯。",
                "caption": "臺南赤崁樓（荷蘭普羅民遮城與鄭氏承天府原址，Wikimedia Commons，CC BY 2.0）"
              },
              "sources": [
                "fortProvintiaChihkan"
              ]
            },
            {
              "id": "zt-clauses",
              "title": "右側蠟封和約｜課後閱讀：1662/2/1《鄭荷和約》18 條，臺灣史上第一份國際和約",
              "excerpt": [
                "zh-Hant",
                "西元 1662 年 2 月 1 日，鄭成功（條約以閩南語「國姓爺」音譯稱 Koxinga）與荷蘭東印度公司簽署共 18 條的《鄭荷和約》，是臺灣史上第一份國際和約！條文規定：雙方互忘前嫌、釋放所有戰俘；允許荷蘭守軍高舉軍旗、敲鼓、攜帶私人財物與個人武器光榮撤離臺灣；但熱蘭遮城堡壘、大砲、倉庫貨物與公司帳簿財產須全數移交鄭方！",
                "課後閱讀：《鄭荷和約》關鍵條文 · 依課本第 103 頁整理"
              ],
              "note": "細讀條文就能發現：這不是「全數屠殺或沒收私產」的無條件投降，而是依循 17 世紀歐洲戰爭慣例、體面區分「公司公產（歸鄭氏）」與「個人私產（荷方帶走）」的現代國際條約！",
              "sources": [
                "fortProvintiaChihkan"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "根據課後閱讀 1662 年《鄭荷和約》條文，鄭成功與荷蘭東印度公司如何處理撤軍、戰俘與財產移交？",
            "options": [
              [
                "honorable",
                "雙方互釋戰俘，允許荷軍攜帶私人財物與軍旗武器體面撤離，但堡壘、公司財產與帳簿悉數移交鄭方"
              ],
              [
                "slaughter",
                "條約規定處決所有荷蘭俘虜並沒收每一名荷蘭士兵的私人衣物，荷人完全不得離臺"
              ],
              [
                "share",
                "鄭氏與荷蘭共同平分熱蘭遮城，由荷蘭繼續統治臺南並向鄭氏繳稅"
              ]
            ],
            "answer": [
              "honorable"
            ],
            "hint": "對應課本第 103 頁《鄭荷和約》：區分「公產（堡壘、公司財物歸鄭氏）」與「私產及撤軍榮譽（荷方攜私產鳴鼓撤離、互釋戰俘）」！"
          },
          "seal": "第一枚時光碎片「鄭荷和約」入手！下一站走進鄭氏承天府的水田軍營與紅牆孔廟，追查「軍屯」地名、陳永華文教、突破海禁走私貿易與 1683 施琅攻臺！",
          "nextLabel": "前往承天府追查軍屯、孔廟與海貿"
        },
        {
          "id": "zl-rule",
          "label": "追查軍屯、全臺首學、走私與施琅攻臺",
          "fragment": "首學軍屯",
          "year": "西元 1662–1683 年",
          "place": "臺南承天府與臺灣中南部",
          "title": "鄭氏政權如何靠「軍屯」、臺南孔廟與跨海貿易維繫二十餘年？又為何在 1683 年畫下句點？",
          "lead": "南臺灣水田中，捲起褲管的兵士正駕牛耕作，後方紅牆孔廟書聲琅琅。依序點選左側的寓兵於農「軍屯」、中央的臺南孔廟「全臺首學」實景，以及右側的突破海禁貿易與 1683 施琅攻臺。",
          "investigation": {
            "media": "zeelandiaRule",
            "alt": "1660–1670 年代臺南承天府郊外，身著捲袖粗藍布衣的鄭氏屯田兵士在水田中牽牛犁田，旁有竹籬營房與糧糖木桶，遠處紅牆閩南式臺南孔廟書生漫步，35mm 電影實拍情境重建。",
            "caption": "鄭氏政權「寓兵於農」軍屯拓墾、陳永華興建臺南孔廟與文教建設情境重建",
            "points": [
              {
                "clue": "zr-tuntian",
                "label": "軍屯與今日營鎮地名",
                "x": 20,
                "y": 72
              },
              {
                "clue": "zr-confucius",
                "label": "全臺首學臺南孔廟實景",
                "x": 62,
                "y": 32
              },
              {
                "clue": "zr-trade1683",
                "label": "突破海禁與 1683 施琅",
                "x": 86,
                "y": 64
              }
            ]
          },
          "clues": [
            {
              "id": "zr-tuntian",
              "title": "左側水田軍營｜「寓兵於農」軍屯制解決糧荒，留下新營、左營、林鳳營等今日地名",
              "excerpt": [
                "zh-Hant",
                "鄭成功入臺後隨行軍民高達數萬人，糧食嚴重不足。於是下令實施「軍屯」（寓兵於農）：平時派軍隊分赴各地開墾荒地種稻自給，戰時即刻集結作戰！今日臺南與高雄一帶遍布的新營、柳營、林鳳營、左營、前鎮、左鎮等帶「營」、「鎮」字樣的地名，正是當年鄭氏軍隊駐紮屯墾的歷史活化石！",
                "鄭氏軍屯與地名 · 依課本第 101 頁整理"
              ],
              "note": "超愛考的生活史題：看到南部「○○營」、「○○鎮」（如新營、左營、林鳳營、前鎮），秒連鄭氏時期「軍屯（寓兵於農）」！",
              "sources": [
                "tainanConfuciusGate"
              ]
            },
            {
              "id": "zr-confucius",
              "title": "中央「全臺首學」實景｜鄭經重用陳永華興建臺南孔廟與明倫堂，奠定漢人儒學文教",
              "excerpt": [
                "zh-Hant",
                "鄭成功攻臺不久便於 1662 年病逝，由長子鄭經繼位。鄭經在重要幕僚陳永華協助下積極經營文教，於 1665 年在臺南興建臺灣第一座孔子廟（並附設「明倫堂」作為最高學府），推行科舉與學校教育，將漢人儒家文化與文教制度正式深植臺灣！",
                "陳永華與全臺首學 · 依課本第 101 頁整理"
              ],
              "note": "點選下方臺南孔廟「全臺首學」紅牆門樓實景放大觀察：這塊高懸三百多年的「全臺首學」匾額，正是鄭經與陳永華在臺推廣儒學的起點！",
              "image": {
                "media": "g7ul2Confucius",
                "alt": "臺南孔子廟紅牆門樓與懸掛其上的黑底金字「全臺首學」古匾額實景照片，古榕枝葉掩映。",
                "caption": "臺南孔子廟「全臺首學」門樓實景（Wikimedia Commons，CC BY 4.0）"
              },
              "sources": [
                "tainanConfuciusGate"
              ]
            },
            {
              "id": "zr-trade1683",
              "title": "右側海商帳冊｜突破清朝海禁走私並與英日南洋通商；1683 年施琅攻澎湖鄭氏降清",
              "excerpt": [
                "zh-Hant",
                "為孤立反清的鄭氏政權，清廷嚴厲實施海禁與遷界令（強迫東南沿海居民內遷斷絕接濟）。然而鄭經反而發揮海商本色，一方面透過秘密管道與中國沿海走私取得日用品與絲綢，另一方面積極與英國東印度公司、日本及東南亞通商，出口臺灣蔗糖、鹿皮，換取軍火武器與軍需品！直到鄭經病逝後內部動盪、幼主鄭克塽繼位，1683 年清廷派鄭氏降將施琅率水師於澎湖海戰大敗鄭軍，鄭克塽投降，鄭氏二十餘年統治告終！",
                "對外貿易與施琅攻臺 · 依課本第 101–102 頁整理"
              ],
              "note": "重點區分：清廷海禁封鎖沒把鄭氏餓死，靠的是「沿海走私＋對英、日、東南亞貿易（出口糖、鹿皮；進口軍需品）」！最後在 1683 年由施琅攻破澎湖而降清。",
              "sources": [
                "tainanConfuciusGate"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將鄭氏政權在臺灣的農業、文教與對外經濟三大措施正確配對",
            "rows": [
              [
                "agri",
                "農業拓墾：解決數萬軍民糧食不足"
              ],
              [
                "edu",
                "文教建設：在臺灣札根漢人儒家文化"
              ],
              [
                "econ",
                "對外貿易：突破清廷海禁與遷界令封鎖"
              ]
            ],
            "options": [
              [
                "opt_econ",
                "暗中與中國沿海走私，並與英國、日本、東南亞通商，出口蔗糖鹿皮、進口軍需品。"
              ],
              [
                "opt_agri",
                "推行「軍屯（寓兵於農）」，留下新營、左營、林鳳營、前鎮等今日地名。"
              ],
              [
                "opt_edu",
                "鄭經在陳永華協助下興建臺南孔廟（「全臺首學」）與明倫堂推廣儒學。"
              ]
            ],
            "answer": [
              "opt_agri",
              "opt_edu",
              "opt_econ"
            ],
            "hint": "解決糧食＝軍屯（營／鎮地名）；札根文教＝陳永華臺南孔廟；突破海禁＝走私＋與英日南洋通商！"
          },
          "seal": "第二枚時光碎片「首學軍屯」到手！最後一站走進檔案室，並排檢視荷蘭長官、清代康熙皇帝與臺灣民間百姓三種截然不同的史料，破解鄭成功「從人到神」的形象之謎！",
          "nextLabel": "前往檔案室探究鄭成功多元形象"
        },
        {
          "id": "zl-image",
          "label": "探究活動：從人到神的三種鄭成功形象",
          "fragment": "多重視角",
          "year": "17 世紀至現代",
          "place": "荷蘭・北京・臺南與臺灣民間",
          "title": "同樣一位鄭成功，為何荷蘭、清廷康熙與臺灣民間會留下截然不同的評價與傳說？",
          "lead": "陽光長桌上並排著荷蘭古書、清帝朱印卷軸與民間香火畫稿。依序點選左側的揆一《被遺誤的臺灣》、中央的延平郡王祠與民間劍井傳說，以及右側的康熙帝輓聯。",
          "investigation": {
            "media": "zeelandiaImage",
            "alt": "陽光灑落的木質歷史檔案室長桌上，並排擺放 17 世紀荷蘭皮革古書與海圖、蓋有朱紅印章的清代書法卷軸，以及雕花木香盒與古井素描稿，35mm 電影實拍情境重建。",
            "caption": "探究活動〈從人到神〉：荷蘭、清廷與民間三種鄭成功歷史形象對照情境重建",
            "points": [
              {
                "clue": "zi-coyett",
                "label": "荷蘭揆一《被遺誤的臺灣》",
                "x": 20,
                "y": 60
              },
              {
                "clue": "zi-folk",
                "label": "延平郡王祠與劍井傳說",
                "x": 82,
                "y": 58
              },
              {
                "clue": "zi-kangxi",
                "label": "1699 康熙帝輓聯與忠臣",
                "x": 54,
                "y": 66
              }
            ]
          },
          "clues": [
            {
              "id": "zi-coyett",
              "title": "左側荷蘭古籍｜1675 揆一《被遺誤的臺灣》：敵對戰敗視角下的負面與殘暴形象",
              "excerpt": [
                "zh-Hant",
                "荷蘭末代臺灣長官揆一戰敗撤離後遭公司問責，於 1675 年匿名出版《被遺誤的臺灣》為自己辯護。書中詳細描寫荷蘭牧師漢布魯克受派勸降卻反勸城內堅守、最終遭鄭軍處決的悲壯過程，並從戰敗敵方的角度把鄭成功刻畫成兇殘、背信的海上掠奪者！",
                "敵方視角史料 · 依課本第 104 頁探究活動整理"
              ],
              "note": "讀史必問「誰寫的？寫給誰看？」：揆一是戰敗被追究責任的敵方長官，他的書自然充滿對鄭氏的負面批判，同時也為了替自己開脫責任！",
              "sources": [
                "koxingaShrineTainan"
              ]
            },
            {
              "id": "zi-kangxi",
              "title": "中央朱印卷軸｜1699 清康熙帝輓聯「方知海外有孤忠」：為攏絡漢人轉塑忠臣典範",
              "excerpt": [
                "zh-Hant",
                "清朝原本視反清的鄭氏為「海賊、逆賊」，但平定臺灣、統治穩固後，康熙皇帝在 1699 年下令將鄭成功靈柩遷葬福建南安祖墳，更親賜輓聯：「四鎮多貳心，兩島屯師，敢向東南爭半壁；諸王無寸土，一隅抗志，方知海外有孤忠」！清廷為何反過來盛讚昔日死敵？正是為了攏絡臺灣與江南漢人民心，並樹立「忠君」典範以鞏固大清統治！",
                "官方視角轉折 · 依課本第 104 頁探究活動整理"
              ],
              "note": "太經典的歷史轉折！統治穩固後把昔日敵人封為「前朝忠臣」，既能安撫反清漢人情緒，又能教導天下百姓忠於當朝君主！",
              "sources": [
                "koxingaShrineTainan"
              ]
            },
            {
              "id": "zi-folk",
              "title": "右側民間信仰與延平郡王祠實景｜國姓井、鐵砧山劍井傳說與「開臺聖王」神化",
              "excerpt": [
                "zh-Hant",
                "在臺灣與離島民間，鄭成功更進一步從歷史人物昇華為神明！例如小金門流傳「國姓井」、臺中大甲鐵砧山流傳鄭軍缺水時拔劍插地湧出甘泉的「劍井」傳說（事實上鄭成功生前並未親征中部鐵砧山）；人們也在臺南興建延平郡王祠（清末沈葆楨奏請擴建並由清廷賜匾），尊奉鄭成功為護佑土地的「開臺聖王」！",
                "民間神化視角 · 依課本第 105 頁探究活動整理"
              ],
              "note": "點選下方臺南延平郡王祠正殿實景放大觀察：透過這三份史料對比，我們學到最珍貴的歷史思考——同一個人的形象，會隨著記錄者的時代、立場與政治文化需求而不斷被重塑！",
              "image": {
                "media": "g7ul2Koxinga",
                "alt": "臺南延平郡王祠正殿內景實景照片，正中奉祀鄭成功神像，上方高懸「三圭世錫」紅底金字古匾額。",
                "caption": "臺南延平郡王祠正殿與「三圭世錫」匾額實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "koxingaShrineTainan"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將荷蘭、清廷與民間三種截然不同的鄭成功形象，與其背後的史料及立場目的正確配對",
            "rows": [
              [
                "nl_view",
                "負面殘暴形象（荷蘭揆一《被遺誤的臺灣》）"
              ],
              [
                "qing_view",
                "正面忠臣形象（1699 康熙帝賜輓聯「海外有孤忠」）"
              ],
              [
                "folk_view",
                "神明英雄形象（小金門國姓井、臺中劍井與開臺聖王）"
              ]
            ],
            "options": [
              [
                "opt_qing",
                "清廷平臺統治穩固後，藉肯定前朝忠節來攏絡漢人民心並強化忠君秩序。"
              ],
              [
                "opt_folk",
                "臺灣民間透過插劍湧泉等神蹟傳說與祠廟祭祀，將其神化為庇佑地方的開臺聖王。"
              ],
              [
                "opt_nl",
                "戰敗撤離的荷蘭長官從敵方視角記述漢布魯克牧師遇害，藉以批判鄭氏並為戰敗辯護。"
              ]
            ],
            "answer": [
              "opt_nl",
              "opt_qing",
              "opt_folk"
            ],
            "hint": "揆一＝戰敗敵方視角與辯護；康熙＝平臺後攏絡漢人樹立忠臣；民間＝劍井傳說與開臺聖王神明信仰！"
          },
          "seal": "恭喜集齊〈鄭氏政權與鄭成功形象探究〉三枚時光碎片，也圓滿完成七年級上學期第 1–2 課 4 座完整密室！整理證據寫下你的結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：鄭氏政權如何在 1662 年立足臺灣並經營二十餘年？又為什麼同一位鄭成功，在荷蘭揆一、清代康熙帝與臺灣民間眼中會呈現截然不同的形象？",
        "example": "1661 年鄭成功在反清受挫後趁漲潮由鹿耳門登陸，先取普羅民遮城並圍攻熱蘭遮城九個月，終在 1662 年 2 月 1 日簽訂臺灣史上第一份國際和約《鄭荷和約》，互釋戰俘、准荷軍攜私產鳴鼓撤離，並接收堡壘與公司財產。鄭成功設承天府（一府二縣）建立臺灣首個漢人政權，推行「軍屯」解決糧食（留下新營、左營、林鳳營等今日地名）；鄭經在陳永華協助下興建臺南孔廟（「全臺首學」）推動儒學文教，更藉中國沿海走私及與英、日、東南亞通商（出口糖、鹿皮，進口軍需品）突破清廷海禁封鎖，直到 1683 年施琅攻澎湖、鄭克塽降清為止。至於鄭成功形象的多元面貌，正源於記錄者立場不同：荷蘭戰敗長官揆一在《被遺誤的臺灣》基於敵對與辯護立場將其刻畫為殘暴掠奪者；清康熙帝在平臺統治穩固後於 1699 年賜輓聯讚其「海外有孤忠」，藉此攏絡漢人並宣揚忠君；臺灣民間則透過國姓井、鐵砧山劍井等傳說與延平郡王祠祭祀，將他神化為「開臺聖王」。",
        "sources": [
          "fortProvintiaChihkan",
          "tainanConfuciusGate",
          "koxingaShrineTainan"
        ]
      }
    },
    {
      "event": "sinkang",
      "kicker": "七年級上學期・第 3 課｜3-1 原住民與歐洲人的互動",
      "sourceIntro": "七年級臺灣史（七上第 3 課 3-1）｜荷蘭與西班牙對臺灣原住民的衝擊與互動：荷蘭先以武力壓制反抗部落（1629 麻豆社反抗事件、1635 聯合西拉雅族新港社攻打麻豆社簽約），再自 1644–1659 每年於赤崁舉行「地方會議」授與長老鑲有 VOC 徽章的籐製權杖實施間接統治（1648 年記錄荷蘭以刀叉烤肉宴請長老、長老打包帶回家的最早西餐見聞）；貿易上荷蘭與漢人合作以布匹、鹽、鐵器向原住民收購鹿皮轉賣，導致原住民原本的維生食物梅花鹿成為大宗商品、鹿群大幅減少；文化上荷蘭傳教士設教堂與男女兼收小學，以羅馬字拼寫新港社西拉雅語翻譯《馬太福音》，平埔族群至 19 世紀初仍沿用雙語土地契約「新港文書」（番仔契）；北臺灣西班牙則武力降服雞籠、淡水部落並派傳教士建教堂傳播天主教。",
      "title": "麻豆社、地方會議與新港文書",
      "checked": "2026-12-09",
      "film": [
        "sinkangVideo",
        "sinkangOpening",
        "sinkangTranscript"
      ],
      "filmCaption": "35mm 電影實拍情境重建 · Callirrhoe 臺灣華語旁白 · 繁中字幕",
      "subtitle": "荷蘭與西班牙登陸臺灣後，原住民如何經歷武力降服、地方會議間接統治、鹿皮貿易與羅馬字新港文書？",
      "era": "西元 1629–19 世紀初",
      "scene": "西元 1629–19 世紀初｜臺南麻豆社・新港社・赤崁・北臺雞籠與淡水",
      "opening": "在歐洲帆船抵達前，臺灣原住民主要靠狩獵與游耕維生，梅花鹿是全社共享的珍貴糧食。然而 17 世紀荷蘭與西班牙相繼登陸後，一切急速翻轉！荷蘭在壓制麻豆社後，為什麼要每年在赤崁召開「地方會議」、頒發籐製權杖，還請部落長老吃西式烤肉餐？為什麼荷蘭統治早已結束百餘年，清代的土地契約上卻依然出現工整的西拉雅羅馬拼音（新港文書）？啟動三個座標，解開原住民與歐洲人的衝突、結盟與文化交流密碼！",
      "bridge": "完整涵蓋七上第 3 課 3-1〈原住民與歐洲人的互動〉、學習活動〈新港文的由來與發展〉與課後閱讀〈最早吃到西餐的臺灣原住民〉！",
      "method": "判讀 1635 荷蘭古圖、1661 新港文聖經、1754 新港文書真跡與 1626 西班牙地圖，分析外來統治的間接形式與原住民的主動調適",
      "insight": "荷蘭與原住民互動的最大特色是「先武力降服，再採間接統治與間接貿易」：1629 年麻豆社因不滿壓迫爆發反抗，1635 年荷蘭聯合歸順的西拉雅族新港社攻打麻豆社並逼簽條約。1644 至 1659 年間，荷蘭每年於赤崁舉行「地方會議」，長官高坐涼亭、原住民長老坐於亭外低座，接受鑲有荷蘭聯合東印度公司徽章的籐製權杖，負責傳達政令、調解糾紛與回報治安；對原住民而言，結盟也能取得安全保障並借勢對抗敵對部落，會後更共享刀叉烤肉西式餐宴。貿易方面，荷蘭與漢人合作，由漢人以布匹、鹽、鐵器向原住民收購鹿皮轉售，使原本為維生食物的梅花鹿變為出口商品而大量銳減。宗教文字方面，荷蘭傳教士設教堂與男女兼收小學，以羅馬字母拼寫新港社語言翻譯《馬太福音》，南部平埔族群直到 19 世紀初仍持續以新港文與漢文簽訂雙語土地契約，稱為「新港文書」（番仔契）。北部西班牙則以武力降服雞籠、淡水部落並派傳教士建教堂傳播天主教，使部分北部原住民改信天主教。",
      "cue": "第一站先回到 1629–1659 年的臺南安平與赤崁，拆解麻豆社事件、地方會議權杖與鹿皮間接貿易網絡！",
      "steps": [
        {
          "id": "sk-madou",
          "label": "追查麻豆社降服、地方會議與鹿皮貿易",
          "fragment": "權杖鹿皮",
          "year": "西元 1629–1659 年",
          "place": "臺南麻豆社・新港社・赤崁",
          "title": "荷蘭如何靠「以番制番」、赤崁地方會議與漢人鹿皮貿易，對原住民實施間接控制？",
          "lead": "站在熱蘭遮城紅磚殘牆前，眼前展開 1635 荷蘭臺灣古圖與赤崁地方會議紀錄。依序點選左側的麻豆社事件、中央的地方會議權杖與西餐打包，以及右側的漢人鹿皮間接貿易。",
          "investigation": {
            "media": "sinkangMadou",
            "alt": "臺南安平熱蘭遮城紅磚古牆實景照片，見證 17 世紀荷蘭聯合東印度公司在臺南統治與召集地方會議的歷史據點。",
            "caption": "臺南安平熱蘭遮城紅磚古牆實景（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "sm-madou",
                "label": "1629–1635 麻豆社簽約",
                "x": 20,
                "y": 54
              },
              {
                "clue": "sm-landdag",
                "label": "赤崁地方會議與權杖",
                "x": 54,
                "y": 42
              },
              {
                "clue": "sm-deer",
                "label": "漢人仲介鹿皮貿易",
                "x": 82,
                "y": 66
              }
            ]
          },
          "clues": [
            {
              "id": "sm-madou",
              "title": "左側城牆檔案｜1629 麻豆社反抗與 1635 聯合新港社降服，以武力迫簽條約",
              "excerpt": [
                "zh-Hant",
                "面對荷蘭政權擴張，不願歸順的原住民部落紛起反抗。1629 年臺南麻豆社不滿荷蘭壓迫，藉機襲殺荷蘭士兵，史稱「麻豆社事件」。1635 年荷蘭除了強勢鎮壓，更善用部落間矛盾，聯合已歸順的西拉雅族新港社（今臺南新市區）攻打麻豆社，迫使麻豆社簽訂條約接受管理！",
                "武力降服 · 依課本第 108 頁整理"
              ],
              "note": "注意看荷蘭的策略：不只靠火槍硬打，更利用「歸順部落（新港社）」去打擊「反抗部落（麻豆社）」，這也是新港社想藉荷蘭聲勢提升自身部落地位的雙向選擇！",
              "sources": [
                "dutchFormosa1635"
              ]
            },
            {
              "id": "sm-landdag",
              "title": "中央古圖與地方會議｜1644–1659 頒授 VOC 籐製權杖，還有臺灣最早的「西餐打包」",
              "excerpt": [
                "zh-Hant",
                "荷蘭自 1644 至 1659 年每年在赤崁召開「地方會議」實施間接統治：荷蘭長官高坐涼亭，各部落長老坐於亭外低矮座椅（凸顯上下從屬關係），長官頒授鑲有 VOC 徽章的籐製權杖給受任命頭目，令其宣誓效忠、傳達政令並調解糾紛。有趣的是，1648 年歐洲人記載會後設有刀叉燻烤獸肉與魚肉西餐，長老們還把吃不完的食物塞進籃子與葫蘆打包帶回家，堪稱臺灣最早吃到西餐與「辦桌打包」的紀錄！",
                "間接統治與地方會議 · 依課本第 109、113 頁整理"
              ],
              "note": "點選下方 1635 年荷蘭人繪製的《福爾摩沙與周邊古地圖》放大檢視：從原住民角度看，歸順參與地方會議能獲得安全保障，並借荷蘭聲勢壓制敵對村落！",
              "image": {
                "media": "g7ul3Landdag",
                "alt": "1635 年荷蘭人繪製的福爾摩沙（臺灣）與東亞周邊海域歷史古地圖。",
                "caption": "1635 年荷蘭所繪《福爾摩沙與周邊古地圖》（Wikimedia Commons，Public Domain）"
              },
              "sources": [
                "dutchFormosa1635"
              ]
            },
            {
              "id": "sm-deer",
              "title": "右側鹿皮貿易鏈｜荷蘭借手漢人以布鹽鐵器換鹿皮，梅花鹿從維生糧食變出口商品",
              "excerpt": [
                "zh-Hant",
                "在貿易上荷蘭同樣採取間接方式：與漢人合作，由漢人以布匹、鹽、鐵器等生活物資向原住民收購鹿皮，再轉賣給荷蘭聯合東印度公司出口至日本等地。原本是平埔族全社共同狩獵、公平分配的維生食物梅花鹿，從此變成大量商業獵捕的貿易商品，導致臺灣梅花鹿群大幅減少！",
                "鹿皮間接貿易 · 依課本第 106、109 頁整理"
              ],
              "note": "雙重關鍵詞一定要記牢：荷蘭對原住民在「統治（透過各社長老）」與「貿易（透過漢人仲介）」兩個層面，皆採取間接形式！",
              "sources": [
                "dutchFormosa1635"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "綜合荷蘭在赤崁召開「地方會議」以及「由漢人向原住民收購鹿皮再轉售公司」兩項措施，下列哪一項分析最準確？",
            "options": [
              [
                "indirect",
                "荷蘭在統治與貿易層面皆採「間接」形式，分別透過原住民長老與漢人仲介運作，卻也造成臺灣梅花鹿因商業濫捕而大幅減少"
              ],
              [
                "direct",
                "荷蘭全面廢除部落長老並禁止漢人接觸原住民，由荷蘭官員親自駐村直接狩獵梅花鹿"
              ],
              [
                "equal",
                "地方會議中長官與各社長老平起平坐，顯示荷蘭完全承認原住民部落享有獨立主權"
              ]
            ],
            "answer": [
              "indirect"
            ],
            "hint": "課本第 109 頁「想一想」核心結論：統治（藉長老）與貿易（藉漢人）皆為「間接」形式，且鹿皮商品化讓鹿群驟減！"
          },
          "seal": "第一枚時光碎片「權杖鹿皮」到手！下一站走進新港社小學與 1754 年土地契約真跡，解讀跨政權流傳百年的羅馬拼音「新港文書」！",
          "nextLabel": "前往新港社查證羅馬字與番仔契"
        },
        {
          "id": "sk-writing",
          "label": "解密新港小學、聖經與雙語番仔契",
          "fragment": "新港雙語",
          "year": "西元 1636–19 世紀初",
          "place": "臺南新港社與灣裡社",
          "title": "荷蘭政權早已離開百餘年，為何清代平埔族的土地契約上仍工整寫著西拉雅羅馬字？",
          "lead": "眼前攤開的是 1754 年（清乾隆 19 年）真實留存的雙語「新港文書」土地契約，左繪田園地界圖、右列漢文與新港文！依序點選左側的男女兼收新港小學、中央的《馬太福音》雙語真跡，以及右側的清代「番仔契」土地交涉。",
          "investigation": {
            "media": "sinkangWriting",
            "alt": "1754 年清代雙語新港文書土地契約原件照片，左側繪有土地位置附圖，右側並列漢文與西拉雅語羅馬拼音文字及官印。",
            "caption": "1754 年（清乾隆 19 年）漢文與新港文並列土地契約真跡（Wikimedia Commons，Public Domain）",
            "points": [
              {
                "clue": "sw-school",
                "label": "新港社男女兼收小學",
                "x": 22,
                "y": 50
              },
              {
                "clue": "sw-bible",
                "label": "荷蘭文／新港文聖經",
                "x": 54,
                "y": 38
              },
              {
                "clue": "sw-deed",
                "label": "清代雙語「番仔契」",
                "x": 82,
                "y": 62
              }
            ]
          },
          "clues": [
            {
              "id": "sw-school",
              "title": "左側學堂史料｜荷蘭設教堂與男女兼收小學，以羅馬字母拼寫新港社語言",
              "excerpt": [
                "zh-Hant",
                "荷蘭人在臺南新港社等地設立教堂與學校，男女兼收培養學生讀寫能力。傳教士為方便宣揚基督教義，運用羅馬拼音讀本與羅馬字母拼寫當地西拉雅族新港社語言，教導教理問答、禱告詞與十誡，並配合當地文化簡化教材，這也是臺灣歷史上最早有系統引入拼音文字的紀錄！",
                "學習活動資料一 · 依課本第 110、112 頁整理"
              ],
              "note": "注意地理對應：新港社位於今臺南市新市區（臺灣西南部平原），是荷蘭傳教與文字教育最早落腳的核心區域！",
              "sources": [
                "sinkanGospelMatthew",
                "sinkanDeed1754"
              ]
            },
            {
              "id": "sw-bible",
              "title": "中央《馬太福音》真跡｜左欄荷蘭文、右欄新港文並列印刷，讓原住民語言留下文字",
              "excerpt": [
                "zh-Hant",
                "1661 年出版的荷蘭文與新港文對照《新約聖經・馬太福音》（課本圖 2-3-3），左欄為荷蘭文，右欄即是用羅馬字母拼寫的新港社西拉雅語！透過傳教與翻譯，原本無文字的原住民口語擁有了書寫工具。",
                "雙語聖經真跡 · 依課本第 110 頁整理"
              ],
              "note": "點選下方 1661 年雙語《馬太福音》珍貴掃描原件放大細看：左頁哥德體荷蘭文對照右頁西拉雅語羅馬拼音，見證 17 世紀驚人的跨文化語言工程！",
              "image": {
                "media": "g7ul3Sinkangdoc",
                "alt": "1661 年出版的荷蘭文與臺灣西拉雅語新港文對照《馬太福音》古籍內頁掃描。",
                "caption": "1661 年荷蘭文與新港文對照《馬太福音》古籍頁（Wikimedia Commons，Public Domain）"
              },
              "sources": [
                "sinkanGospelMatthew"
              ]
            },
            {
              "id": "sw-deed",
              "title": "右側 1754 契約真跡｜政權更替後平埔族仍以「新港文書（番仔契）」與漢人簽土地契約",
              "excerpt": [
                "zh-Hant",
                "荷蘭人雖在 1662 年離開臺灣，但直到 19 世紀初（清代中葉），南部平埔族群仍持續使用新港文與漢文雙語簽訂土地買賣與租佃契約，史稱「新港文書」，又稱「番仔契」！契約詳載土地四至界限（如田園、牛車路、山林、坑溝），甚至附繪地形圖，既反映當時自然生態，更證明文字能跨越政權交替被原住民靈活延續！",
                "學習活動資料二 · 依課本第 110、112 頁整理"
              ],
              "note": "小心史料陷阱：清代契約出現羅馬字絕不代表清代還是荷蘭統治，而是西拉雅人把荷治時期學到的文字工具世代傳承、轉用在清代與漢人的土地交易上！",
              "sources": [
                "sinkanDeed1754"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "一張寫於清乾隆年間（1754 年）的臺南古文書，同頁並列漢文與羅馬拼音文字，並註明田園、牛車路與坑溝四至界限。這份史料最能支持以下哪個歷史推論？",
            "options": [
              [
                "keep",
                "這是平埔族與漢人進行土地交易的「新港文書（番仔契）」，證明西拉雅人跨越政權交替保留並活用了荷治時期習得的羅馬拼音文字"
              ],
              [
                "still_dutch",
                "契約上出現羅馬字母，證明西元 1754 年荷蘭聯合東印度公司仍然統治南臺灣"
              ],
              [
                "zheng_farm",
                "這是鄭氏政權在南部推行軍屯制度、向官方登記農地收稅的帳冊"
              ]
            ],
            "answer": [
              "keep"
            ],
            "hint": "文字會跨越政權留存！清代雙語新港文書反映的是漢人與平埔族之間的土地交易交涉。"
          },
          "seal": "第二枚時光碎片「新港雙語」入手！最後一站飛往 1626 年北臺灣雞籠與淡水，比對西班牙天主教傳教與荷蘭南臺統治的異同！",
          "nextLabel": "前往北臺追查西班牙與原住民互動"
        },
        {
          "id": "sk-spain",
          "label": "追查北臺灣原住民與西班牙天主教",
          "fragment": "北臺天主",
          "year": "西元 1626–1642 年",
          "place": "基隆雞籠・淡水與三貂角",
          "title": "同一時期在臺灣北部，西班牙人如何面對原住民反抗並留下截然不同的宗教足跡？",
          "lead": "眼前是 17 世紀淡水河口與西班牙堡壘的珍貴古圖。依序點選左側的 1626 西班牙雞籠淡水圖、中央的武力服從與天主教教堂，以及右側的南北歐人互動總比較。",
          "investigation": {
            "media": "sinkangSpain",
            "alt": "17 世紀荷蘭國家檔案館藏淡水河口與原西班牙堡壘歷史手繪古圖。",
            "caption": "17 世紀原西班牙淡水據點與河口歷史古圖（Wikimedia Commons / 荷蘭國家檔案館，Public Domain）",
            "points": [
              {
                "clue": "ss-map",
                "label": "1626 雞籠淡水古圖",
                "x": 22,
                "y": 46
              },
              {
                "clue": "ss-catholic",
                "label": "武力服從與天主教傳教",
                "x": 56,
                "y": 54
              },
              {
                "clue": "ss-compare",
                "label": "南北荷西互動總整理",
                "x": 82,
                "y": 62
              }
            ]
          },
          "clues": [
            {
              "id": "ss-map",
              "title": "左側 1626 古圖真跡｜西班牙標繪三貂角、雞籠、淡水河與北部原住民部落",
              "excerpt": [
                "zh-Hant",
                "西元 1626 年西班牙人登陸北臺灣（取名「聖地牙哥」即今三貂角），陸續占領雞籠（基隆）與淡水，並繪製詳細港口與海岸地圖，清楚標出今淡水河、今三貂角與沿線原住民部落位置，作為貿易、軍事與傳教的基地！",
                "1626 西班牙地圖 · 依課本第 110 頁整理"
              ],
              "note": "點選下方 1626 年西班牙人手繪臺灣港口古圖放大觀察：三艘歐洲帆船駛入海灣，沿岸標註歐洲堡壘與當地原住民奔行身影，是珍貴的一手圖像史料！",
              "image": {
                "media": "g7ul3Spainmap",
                "alt": "1626 年西班牙人手繪臺灣港口、帆船與原住民聚落歷史彩色地圖。",
                "caption": "1626 年西班牙繪製臺灣港口與原住民古圖（Wikimedia Commons，Public Domain）"
              },
              "sources": [
                "spanishFormosa1626"
              ]
            },
            {
              "id": "ss-catholic",
              "title": "中央北臺衝突與宣教｜武力降服雞籠、淡水部落，派遣傳教士建教堂傳播天主教",
              "excerpt": [
                "zh-Hant",
                "臺灣北部原住民面對西班牙政權同樣曾採取反抗行動；西班牙則以武力服從雞籠、淡水地區的原住民部落，同時積極派遣天主教傳教士深入部落宣揚天主教信仰、興建教堂，使部分北部原住民選擇改信天主教。",
                "西班牙傳教 · 依課本第 110 頁整理"
              ],
              "note": "清楚分辨宗教派別！南臺灣荷蘭人傳播的是基督新教（基督教）並創造新港文；北臺灣西班牙人傳播的則是天主教！",
              "sources": [
                "spanishFormosa1626"
              ]
            },
            {
              "id": "ss-compare",
              "title": "右側關鍵統整｜南荷北西各有策略，共同點都是以武力為後盾並帶來信仰與生活劇變",
              "excerpt": [
                "zh-Hant",
                "綜合 17 世紀歐洲人在臺互動：不論是南部的荷蘭或北部的西班牙，面對原住民反抗皆曾動用武力；但在統治與文化上，荷蘭發展出赤崁地方會議、漢人鹿皮間接貿易與新港羅馬字，西班牙則著重北臺天主教宣教，共同開啟臺灣原住民與歐洲文明的歷史交會。",
                "3-1 綜合歸納 · 依課本第 108–110 頁整理"
              ],
              "note": "準備好把本課 3-1 四項核心史實與影響精準配對，收齊最後一枚時光碎片！",
              "sources": [
                "dutchFormosa1635",
                "sinkanDeed1754",
                "spanishFormosa1626"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將 17 世紀歐洲人與臺灣原住民互動的四項關鍵史實，與其最直接的歷史特色或影響配對",
            "rows": [
              [
                "r_landdag",
                "荷蘭在赤崁召開年度「地方會議」"
              ],
              [
                "r_deer",
                "荷蘭與漢人合作以布鹽鐵器收購鹿皮"
              ],
              [
                "r_sinkang",
                "荷蘭傳教士以羅馬字拼寫新港社語言"
              ],
              [
                "r_spain",
                "西班牙以武力服從雞籠、淡水部落並建教堂"
              ]
            ],
            "options": [
              [
                "o_catholic",
                "在臺灣北部宣揚天主教信仰，使部分當地原住民改信天主教。"
              ],
              [
                "o_deed",
                "除翻譯《馬太福音》外，平埔族更跨政權沿用至清代簽訂雙語土地契約「番仔契」。"
              ],
              [
                "o_indirect",
                "頒授 VOC 徽章籐杖並設西式餐宴，藉部落長老對歸順村落實施間接統治。"
              ],
              [
                "o_deerloss",
                "使梅花鹿由原住民維生食物變成大量出口商品，導致臺灣鹿群大幅減少。"
              ]
            ],
            "answer": [
              "o_indirect",
              "o_deerloss",
              "o_deed",
              "o_catholic"
            ],
            "hint": "地方會議＝授權杖間接統治；鹿皮收購＝鹿群大減；新港羅馬字＝番仔契；西班牙北臺＝天主教！"
          },
          "seal": "恭喜集齊〈麻豆社、地方會議與新港文書〉三枚時光碎片！整理三站史料寫下你的結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：17 世紀荷蘭與西班牙來到臺灣後，分別如何透過武力、統治、貿易與宗教文字改變臺灣原住民的生活？為什麼清代還會出現「新港文書」？",
        "example": "17 世紀荷蘭與西班牙先後在南、北臺灣建立據點，深刻改變了原住民原有生活。南部荷蘭先以武力鎮壓反抗（如 1629 麻豆社反抗後，1635 年聯合已歸順的新港社迫使麻豆社簽約），再透過 1644–1659 年間的赤崁「地方會議」頒授 VOC 權杖給部落長老實施間接統治，並由漢人以布匹、鹽、鐵器向原住民收購鹿皮轉賣，使原本全社共享維生的梅花鹿成為出口商品而大幅減少；北部西班牙同樣以武力服從雞籠、淡水部落，並建教堂宣揚天主教。在文字與宗教方面，荷蘭傳教士設教堂與男女兼收小學，以羅馬字母拼寫新港社西拉雅語翻譯《馬太福音》；荷蘭政權雖在 1662 年結束，但文字工具跨越政權交替留存下來，南部平埔族群直到 19 世紀初仍持續以新港文與漢文雙語簽訂土地契約「新港文書」（番仔契），展現原住民在變局中主動運用新工具交涉的能力。",
        "sources": [
          "dutchFormosa1635",
          "sinkanGospelMatthew",
          "sinkanDeed1754",
          "spanishFormosa1626"
        ]
      }
    },
    {
      "event": "middag-resistance",
      "kicker": "七年級上學期・第 3 課｜3-1 大肚王・3-2 原住民與鄭氏政權的互動",
      "sourceIntro": "七年級臺灣史（七上第 3 課 3-1 後半與 3-2）｜原住民傳統經濟、中部大肚王跨部落聯盟與鄭氏政權衝擊：早期原住民以狩獵、游耕（砍樹焚林作肥、數年地力耗盡另尋新地）為主，種植小米、芋頭並以竹槍弓箭捕鹿全社共享；早期漢人稱原住民部落為「社」。臺中大肚溪一帶的「大肚王」統轄約二十多個原住民部落，形成中部跨部落聯盟，曾多次抵抗向北擴張的荷蘭人，被迫約定管轄後仍面臨獨立地位危機。鄭氏時期雖有部分原住民子弟入學讀漢文、宣稱拓墾不侵占原住民土地，但隨漢人激增與軍屯逼近中部，加上繁重賦役，引發 1661 年大肚王抵抗鄭軍與 1670 年鄭氏派兵攻打中部沙轆社造成慘重傷亡；而在外來政權管轄區之外的山區原住民，仍保有原本的生活方式與信仰。",
      "title": "大肚王與沙轆社",
      "checked": "2026-12-09",
      "film": [
        "middagVideo",
        "middagOpening",
        "middagTranscript"
      ],
      "filmCaption": "35mm 電影實拍情境重建 · Callirrhoe 臺灣華語旁白 · 繁中字幕",
      "subtitle": "統轄中部二十多社的「大肚王」，如何先後面對荷蘭擴張與鄭氏軍屯拓墾？管轄區內外又有何命運分野？",
      "era": "西元 1640–1683 年",
      "scene": "西元 1640–1683 年｜臺中大肚溪・沙轆社・臺南承天府與中央山脈",
      "opening": "在 17 世紀的臺灣中部（今臺中大肚溪一帶），並不是各自孤立的小村落，而是存在著統轄約二十多個原住民部落的跨部落聯盟領袖——「大肚王」！從靠狩獵與游耕維生的古老生活，到面對荷蘭勢力由南往北進逼，再到 1661 年趕走荷蘭人的鄭氏政權派遣軍隊北上拓墾並課徵繁重賦役，大肚王與沙轆社為何接連奮起抵抗？而躲在高山深處的原住民又過著怎樣的生活？啟動三個座標，追查大肚溪畔的激盪年代！",
      "bridge": "緊扣七上第 3 課 3-1 充電站〈游耕・社・大肚王〉與 3-2〈原住民與鄭氏政權的互動〉、圖 2-3-6 與 2-3-7，完整掌握中部原住民的抗爭脈絡！",
      "method": "結合大肚溪地形、1629–1670 年代時間軸與鄭氏拓墾分布對照，理解原漢土地衝突的結構性成因與區域差異",
      "insight": "早期臺灣原住民的經濟生活以狩獵和「游耕」（先砍樹整地、焚燒林木灰燼為肥、播種小米與芋頭，使用數年地力耗盡後另尋新地）為主，平時以竹槍、弓箭圍獵梅花鹿並全社分配共享；早期漢人移民稱原住民部落為「社」。位於今臺中大肚溪流域的「大肚王」，統轄約二十多個部落，是中部強大的跨部落聯盟領袖。荷蘭勢力從臺南向北擴張時，多次對大肚王轄區發動攻擊迫其約定接受管轄，使大肚王逐漸喪失獨立地位。1661 年鄭氏政權來臺後，雖曾招收部分原住民子弟入學讀漢文並宣稱拓墾不可侵占原住民土地，但隨著漢人移民暴增與農墾面積不斷向北擴張逼近中部，加上繁重賦役壓迫，導致原漢衝突加劇：1661 年大肚王起身抵抗鄭軍，1670 年鄭氏更派兵攻打中部沙轆社並加以鎮壓，造成原住民慘重傷亡。外來政權雖迫使管轄區內的原住民生活與信仰劇變，但位於管轄區之外（如高山內山）的原住民，當時仍保有原有的生活方式與傳統信仰。",
      "cue": "第一站先回到大肚溪草原與林間，認識原住民的游耕狩獵生活與大肚王跨部落聯盟如何面對荷蘭北進！",
      "steps": [
        {
          "id": "md-hunting",
          "label": "追查游耕狩獵與大肚王跨部落聯盟",
          "fragment": "大肚聯盟",
          "year": "17 世紀前半",
          "place": "臺中大肚溪流域",
          "title": "外來勢力抵達前，原住民怎麼靠「游耕」與集體捕鹿維生？大肚王又掌握什麼力量？",
          "lead": "草坡上梅花鹿低頭覓食，遠方大肚溪蜿蜒出海。依序點選左側的游耕與全社狩獵、中央的大肚溪流域與大肚王聯盟，以及右側的荷蘭北進衝突。",
          "investigation": {
            "media": "middagHunting",
            "alt": "臺灣梅花鹿於青翠草地上低頭覓食的實景攝影，呼應 17 世紀平埔族群以集體狩獵梅花鹿維生的生態背景。",
            "caption": "臺灣梅花鹿與草原生態實景（Wikimedia Commons，CC BY-SA 3.0）",
            "points": [
              {
                "clue": "mh-swidden",
                "label": "游耕與集體狩獵分配",
                "x": 20,
                "y": 64
              },
              {
                "clue": "mh-king",
                "label": "大肚溪與大肚王聯盟",
                "x": 52,
                "y": 40
              },
              {
                "clue": "mh-dutch",
                "label": "荷蘭北進衝擊獨立性",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "mh-swidden",
              "title": "左側原鄉生計｜「游耕」燒墾種小米芋頭，全社合作捕鹿公平分配",
              "excerpt": [
                "zh-Hant",
                "原住民早期經濟生活以狩獵與「游耕」為主：所謂游耕，是指先砍樹整地，焚燒林木以灰燼作為肥料，再播種小米、芋頭等作物；耕地使用數年待地力耗盡後，便另尋新耕地。平時則以竹槍、弓箭全社共同狩獵梅花鹿並將鹿隻公平分配，顯示族人對生態與社群共享的珍視！早期漢人移民則稱原住民部落為「社」。",
                "早期經濟與充電站 · 依課本第 106、108 頁整理"
              ],
              "note": "超關鍵名詞解釋！「游耕」＝砍林焚灰作肥、地力耗盡再換地；「社」＝早期漢人對原住民部落的稱呼（如麻豆社、新港社、沙轆社）。",
              "sources": [
                "wuDaduRiverTaichung"
              ]
            },
            {
              "id": "mh-king",
              "title": "中央大肚溪流域實景｜「大肚王」統轄今臺中一帶二十多個部落的跨部落領袖",
              "excerpt": [
                "zh-Hant",
                "與臺南各自獨立的西拉雅部落不同，今臺中市大肚溪一帶存在著強大的中部跨部落聯盟，領袖被外來文獻稱為「大肚王」，轄區統轄約二十多個原住民部落（包含大肚、沙轆等社），展現臺灣原住民高度的區域組織能力！",
                "大肚王充電站 · 依課本第 108 頁整理"
              ],
              "note": "點選下方臺中烏溪（大肚溪）實景照片放大檢視：這條寬廣溪谷正是大肚王勢力縱橫中部平原的命脈，也是日後荷蘭與鄭氏北上的必經關口！",
              "image": {
                "media": "g7ul3Daduriver",
                "alt": "臺中烏溪（大肚溪）寬闊辮狀河床與周邊平原山丘實景照片。",
                "caption": "臺中烏溪（大肚溪）流域實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "wuDaduRiverTaichung"
              ]
            },
            {
              "id": "mh-dutch",
              "title": "右側勢力拉鋸｜荷蘭由南向北擴張多次攻打大肚王，迫使聯盟逐漸喪失獨立地位",
              "excerpt": [
                "zh-Hant",
                "當荷蘭的統治勢力從臺南據點向北擴張，便與中部大肚王爆發日益激烈的衝突。荷蘭多次對大肚王統轄區發動軍事攻擊，迫使大肚王與其約定接受管轄——在外來勢力壓迫下，大肚王雖一度維持地方影響力，卻也逐漸喪失原本完全獨立的地位！",
                "荷蘭與大肚王 · 依課本第 108 頁整理"
              ],
              "note": "大肚王不只是抵抗鄭氏而已！他在荷蘭時期與鄭氏時期都曾領導中部部落起身反抗外來統治。",
              "sources": [
                "wuDaduRiverTaichung"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "下列關於 17 世紀臺灣原住民早期生計與中部「大肚王」的敘述，何者完全符合課本史實？",
            "options": [
              [
                "correct",
                "原住民早期採狩獵與燒林取灰的「游耕」種植小米芋頭；中部大肚王統轄約二十多社，在荷蘭與鄭氏時期皆曾領導部落反抗"
              ],
              [
                "wrong1",
                "原住民早期便大規模開鑿水圳種植出口蔗糖，大肚王則是荷蘭人任命的臺南新港社長老"
              ],
              [
                "wrong2",
                "大肚王的勢力主要位於基隆與淡水，曾與西班牙聯手攻打臺南麻豆社"
              ]
            ],
            "answer": [
              "correct"
            ],
            "hint": "大肚王位於今「臺中市大肚溪」一帶，統轄約二十多個部落，先後抵抗荷蘭與鄭氏！"
          },
          "seal": "第一枚時光碎片「大肚聯盟」到手！下一站跳到 1661–1670 年，追查鄭氏政權的文教宣稱、軍屯北上與中部沙轆社血淚衝突！",
          "nextLabel": "前往 1661–1670 追查鄭氏拓墾與沙轆社"
        },
        {
          "id": "md-zheng",
          "label": "追查鄭氏軍屯北進與 1670 沙轆社衝突",
          "fragment": "沙轆抗爭",
          "year": "西元 1661–1670 年",
          "place": "臺南承天府與臺中沙轆社",
          "title": "鄭氏原宣稱「不侵占原住民土地」，為何仍引爆 1661 大肚王抗鄭與 1670 沙轆社重創？",
          "lead": "暮色中的臺南承天府見證政權更迭，但向北延伸的農墾界線卻迅速逼近臺中海線。依序點選左側的鄭氏雙面政策、中央的臺中大肚海線平原與 1661–1670 衝突，以及右側的武力鎮壓後果。",
          "investigation": {
            "media": "middagZheng",
            "alt": "暮色中的臺南赤崁樓（昔日鄭氏承天府所在）歷史建築實景照片。",
            "caption": "臺南赤崁樓（昔日鄭氏承天府據點）暮色實景（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "mz-policy",
                "label": "入學漢化與禁侵土地宣示",
                "x": 20,
                "y": 58
              },
              {
                "clue": "mz-clash",
                "label": "軍屯逼近與賦役壓迫",
                "x": 54,
                "y": 48
              },
              {
                "clue": "mz-shalu",
                "label": "1670 沙轆社慘重傷亡",
                "x": 82,
                "y": 54
              }
            ]
          },
          "clues": [
            {
              "id": "mz-policy",
              "title": "左側政策宣示｜鄭氏讓部分原住民子弟入學讀漢文，並曾強調拓墾不可侵占原住民土地",
              "excerpt": [
                "zh-Hant",
                "鄭氏政權在臺期間，曾安排部分原住民子弟進入設立的學校就讀、學習漢人文化；同時在鼓勵農墾初期，也公開強調拓墾過程中不可侵占原住民土地，試圖避免壓縮原住民生存空間、減少衝突爭議。",
                "鄭氏初期政策 · 依課本第 111 頁整理"
              ],
              "note": "紙上規定是一回事，現實人口與糧食壓力又是另一回事！為什麼這項原則很快就被打破了？繼續點中央線索！",
              "sources": [
                "daduCoastalPlain"
              ]
            },
            {
              "id": "mz-clash",
              "title": "中央臺中海線實景｜漢人激增、軍屯北進大肚溪加上繁重賦役，1661 大肚王起而抗鄭",
              "excerpt": [
                "zh-Hant",
                "隨著來臺漢人與鄭軍人數劇增，糧食需求迫使農墾地面積不斷向北擴大，屯田部隊一路逼近中部大肚溪與大肚王統轄區（課本圖 2-3-6、2-3-7）！中部大肚王不滿鄭軍侵入獵場與農地，又不願負擔繁重賦役，早在 1661 年便奮起抵抗鄭軍！",
                "軍屯衝突升溫 · 依課本第 107、111 頁整理"
              ],
              "note": "點選下方由大肚山俯瞰臺中海線平原（龍井、沙鹿一帶）實景照片：平坦肥沃的海岸平原，正是鄭氏拓墾急欲北進、卻也是原住民世代安身的家園！",
              "image": {
                "media": "g7ul3Shalu",
                "alt": "從臺中大肚山台地向西俯瞰龍井與沙鹿沿海平原的廣闊實景照片。",
                "caption": "由臺中大肚山俯瞰中部沿海平原實景（Wikimedia Commons，CC BY 2.0）"
              },
              "sources": [
                "daduCoastalPlain"
              ]
            },
            {
              "id": "mz-shalu",
              "title": "右側 1670 沙轆社事件｜鄭氏派兵鎮壓中部反抗部落，造成原住民慘重傷亡",
              "excerpt": [
                "zh-Hant",
                "原漢對立持續惡化，西元 1670 年鄭氏派部將領兵攻打中部沙轆社（今臺中沙鹿區）以武力平息動亂，造成當地原住民多有傷亡，大肚王跨部落聯盟的勢力也因此遭受毀滅性打擊！",
                "1670 沙轆社事件 · 依課本第 107、111 頁整理"
              ],
              "note": "串起大航海時代原住民四個關鍵抗爭年份：1629 麻豆社反抗 → 1635 荷蘭攻麻豆社簽約 → 1661 大肚王抗鄭 → 1670 鄭氏攻打中部沙轆社！",
              "sources": [
                "daduCoastalPlain"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "依時間先後順序排列 17 世紀臺灣原住民面對荷蘭與鄭氏政權的四個重大事件",
            "options": [
              [
                "e1670",
                "1670 年｜鄭氏派兵攻打中部沙轆社，造成原住民慘重傷亡"
              ],
              [
                "e1635",
                "1635 年｜荷蘭聯合新港社攻打麻豆社，迫使麻豆社簽訂條約"
              ],
              [
                "e1661",
                "1661 年｜鄭氏來臺拓墾逼近中部，大肚王率眾抵抗鄭軍"
              ],
              [
                "e1629",
                "1629 年｜臺南麻豆社不滿荷蘭壓迫，爆發麻豆社反抗事件"
              ]
            ],
            "answer": [
              "e1629",
              "e1635",
              "e1661",
              "e1670"
            ],
            "hint": "先荷蘭（1629 麻豆社反抗 → 1635 荷蘭反擊簽約），後鄭氏（1661 大肚王抗鄭 → 1670 攻打沙轆社）！"
          },
          "seal": "第二枚時光碎片「沙轆抗爭」入手！最後一站攀上雲海深處的中央山脈，對照外來政權「管轄區內」與「管轄區外」原住民截然不同的命運！",
          "nextLabel": "前往中央山脈對照管轄區內外差異"
        },
        {
          "id": "md-boundary",
          "label": "對照外來政權管轄區內外的原住民處境",
          "fragment": "山海分野",
          "year": "17 世紀中後期",
          "place": "臺灣西部平原與中央山脈內山",
          "title": "大航海時代荷、西、鄭相繼來臺，全臺灣所有原住民都立刻失去原本的生活與信仰嗎？",
          "lead": "雲海翻湧於玉山與中央山脈之巔，隔開了西部平原與高山深谷。依序點選左側的西部管轄區劇變、中央的高山部落實景與延續，以及右側的三股外來勢力總對照。",
          "investigation": {
            "media": "middagBoundary",
            "alt": "玉山與中央山脈壯闊雲海景觀實景攝影，象徵 17 世紀外來政權難以深入的臺灣高山自然屏障。",
            "caption": "臺灣中央山脈玉山雲海實景（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "mb-plains",
                "label": "西部管轄區被迫劇變",
                "x": 20,
                "y": 64
              },
              {
                "clue": "mb-mountain",
                "label": "管轄區外保有傳統文化",
                "x": 54,
                "y": 46
              },
              {
                "clue": "mb-summary",
                "label": "荷西鄭三勢力總比較",
                "x": 82,
                "y": 60
              }
            ]
          },
          "clues": [
            {
              "id": "mb-plains",
              "title": "左側西部平原｜外來統治勢力深入西岸，平埔族群生活空間、經濟與信仰被迫改變",
              "excerpt": [
                "zh-Hant",
                "荷蘭、西班牙與鄭氏勢力的軍事據點與農墾重心皆集中在西部海岸平原與河口。位於管轄區內的原住民（主要為各平埔族群）在武力、稅賦、鹿皮商業化、傳教與漢人移墾壓迫下，傳統生活、土地與宗教文化都面臨劇烈衝擊而被迫改變。",
                "西部衝擊 · 依課本第 106、111 頁整理"
              ],
              "note": "歷史從來不是鐵板一塊——外來政權統治力能及的範圍有限，這正是下一張線索要提醒我們的！",
              "sources": [
                "paiwanSlateHouse"
              ]
            },
            {
              "id": "mb-mountain",
              "title": "中央高山石板屋實景｜管轄區之外的原住民仍保有原有生活方式與信仰，未受外來者主導",
              "excerpt": [
                "zh-Hant",
                "課本特別指出：即使大航海時代外來統治者相繼登臺，仍有部分位於管轄區之外的原住民（特別是中央山脈、東部與深山部落），依然保有原本的狩獵游耕生活方式與傳統祖靈信仰，未受外來者直接影響！",
                "區域差異 · 依課本第 111 頁整理"
              ],
              "note": "點選下方臺灣原住民族傳統石板屋與文化實景照片放大檢視：這份「管轄區內外」的空間差異，一路延續到清代「熟番／生番」與「番界」劃分，是讀懂臺灣史的關鍵線索！",
              "image": {
                "media": "g7ul3Mountain",
                "alt": "臺灣排灣族傳統石板屋室內祭儀與傳統盛裝文化展示實景照片。",
                "caption": "臺灣原住民族傳統石板屋與文化實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "paiwanSlateHouse"
              ]
            },
            {
              "id": "mb-summary",
              "title": "右側總比較卡｜荷蘭、西班牙、鄭氏與管轄區外——四種面向完整拼出 17 世紀臺灣",
              "excerpt": [
                "zh-Hant",
                "回顧整課第 3 課：17 世紀臺灣同時交織著荷蘭（間接統治地方會議、鹿皮貿易、基督新教新港文）、西班牙（北臺雞籠淡水武力服從與天主教）、鄭氏（漢人激增軍屯拓墾、部分子弟入學漢化、攻打中部沙轆社）與管轄區外原住民（延續原有生活與信仰）四幅並存的歷史畫面！",
                "全課總結 · 依課本第 108–111 頁整理"
              ],
              "note": "完成最後配對任務，把第 3 課四大面向一次收進你的歷史工具箱！",
              "sources": [
                "paiwanSlateHouse",
                "daduCoastalPlain"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將 17 世紀臺灣四種不同的原住民歷史處境，與其對應的外來勢力或地理範圍精準配對",
            "rows": [
              [
                "p_dutch",
                "透過赤崁地方會議授與權杖、藉漢人收購鹿皮並教導新港羅馬字"
              ],
              [
                "p_spain",
                "在雞籠、淡水武力降服部落並建教堂傳播天主教"
              ],
              [
                "p_zheng",
                "隨漢人激增與軍屯北進引發土地衝突，1670 年出兵攻打中部沙轆社"
              ],
              [
                "p_outside",
                "因位於外來政權統治力未及之處，仍保有原有生活方式與傳統信仰"
              ]
            ],
            "options": [
              [
                "o_mtn",
                "外來政權管轄區之外的原住民族群"
              ],
              [
                "o_zg",
                "鄭氏政權統治下的中南部原住民（含大肚王轄區）"
              ],
              [
                "o_nl",
                "荷蘭聯合東印度公司統治下的南臺灣平埔部落"
              ],
              [
                "o_es",
                "西班牙統治下的北臺灣原住民部落"
              ]
            ],
            "answer": [
              "o_nl",
              "o_es",
              "o_zg",
              "o_mtn"
            ],
            "hint": "地方會議新港文＝荷蘭；北臺天主教＝西班牙；軍屯沙轆社＝鄭氏；保有原有生活＝管轄區之外！"
          },
          "seal": "恭喜集齊〈大肚王與沙轆社〉三枚時光碎片，完整通關七上第 3 課！整理證據寫下你的結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：17 世紀臺灣中部「大肚王」跨部落聯盟如何先後面對荷蘭與鄭氏政權？為什麼鄭氏時期原本宣稱不侵占原住民土地，最後仍引爆沙轆社等激烈衝突？",
        "example": "早期臺灣原住民以狩獵梅花鹿與燒林取灰的游耕維生，其中臺中大肚溪流域的「大肚王」統轄約二十多個原住民部落，形成強大的跨部落聯盟。當荷蘭勢力由南往北擴張時，多次出兵迫使大肚王約定接受管轄，使其獨立地位受創。1661 年鄭氏來臺後，雖曾讓部分原住民子弟入學學習漢文並宣稱拓墾不可侵占原住民土地，但隨著漢人移民激增與軍屯農地不斷向北擴張逼近中部，加上繁重賦役壓迫，原漢生存空間衝突急劇升高，遂爆發 1661 年大肚王抵抗鄭軍以及 1670 年鄭氏出兵鎮壓沙轆社、造成原住民慘重傷亡的事件。不過在荷、西、鄭管轄區之外的山區原住民，當時仍保有原有的生活方式與傳統信仰，顯示 17 世紀原住民的命運存在顯著的區域差異。",
        "sources": [
          "wuDaduRiverTaichung",
          "daduCoastalPlain",
          "paiwanSlateHouse"
        ]
      }
    },
    {
      "event": "qing-prefecture",
      "kicker": "七年級上學期・第 4 課｜4-1 初期治臺政策・4-2 行政區劃演變",
      "sourceIntro": "七年級臺灣史（七上第 4 課 4-1、4-2 與探究活動）｜清帝國初期「為防臺而治臺」與行政區劃演變：1683 施琅攻臺後引發朝廷「臺灣棄留爭議」，康熙採納施琅「物產豐饒、海防戰略要重」建議於 1684（康熙 23 年）納臺入版圖隸屬福建省。初期採「為防臺而治臺」：頒布渡臺禁令（需領渡臺證照、單身男子不得攜眷），造成男女失衡、「有唐山公，無唐山媽」與無業男性游民「羅漢腳」；然從《渡臺悲歌》、1804 客頭羅亞亮《帶路來臺切結書》、雍正 5 年高其倬奏摺與清代禁弛表可見禁令時嚴時鬆、偷渡不斷且確實有女性來臺。另 1722 豎石劃界並挖築「土牛溝」區隔界內（漢人、熟番）與界外（生番），但 1760《臺灣番界圖》顯示番界不斷往山區退縮。行政區則因應民變與海盜侵擾調整：1684 臺灣府轄臺灣、鳳山、諸羅（一府三縣）→ 1721 朱一貴事件後雍正增設彰化縣、淡水廳（1723）與澎湖廳（1727）（一府四縣二廳）→ 1786 林爽文事件後乾隆 1787 改諸羅為嘉義縣 → 吳沙入墾蛤仔難引發原漢衝突與海盜侵擾，1812 嘉慶設噶瑪蘭廳（一府四縣三廳）。",
      "title": "棄留之爭、渡臺禁令與一府三縣",
      "checked": "2026-12-07",
      "film": [
        "qingprefVideo",
        "qingprefOpening",
        "qingprefTranscript"
      ],
      "filmCaption": "35mm 電影實拍情境重建 · Callirrhoe 臺灣華語旁白 · 繁中字幕",
      "subtitle": "清帝國 1684 年納臺後，為何採取「為防臺而治臺」？渡臺禁令真的禁得了偷渡與女性嗎？行政區又為何步步擴張？",
      "era": "西元 1684–1812 年",
      "scene": "西元 1684–1812 年｜臺南府城・臺灣海峽・石岡土牛・彰化與噶瑪蘭",
      "opening": "1683 年施琅攻取澎湖、鄭氏降清後，大清朝廷竟一度爭論「要不要放棄臺灣」！最後康熙皇帝為何在 1684 年決定把臺灣納入版圖，卻又頒布渡臺禁令不准攜眷、甚至挖出綿延全臺的土牛溝劃界封山？更耐人尋味的是——既然嚴禁攜眷，為何 1804 年的一紙切結書上竟寫著「男婦老幼共九人」？而臺南、彰化、嘉義、宜蘭等地名，又藏著哪幾場驚天動地的民變與海防危機？啟動三個座標，親自驗證清初治臺真相！",
      "bridge": "完整融合七上第 4 課 4-1〈初期的治臺政策〉、4-2〈行政區劃演變〉、諺語分類題與壓軸探究活動〈從史料看渡臺禁令——真的禁得了嗎？〉！",
      "method": "交叉比對《渡臺悲歌》、1804 偷渡切結書、雍正奏摺、禁弛表、石岡土牛碑與清代五期行政區劃圖，訓練史料證據推論力",
      "insight": "1683 年鄭氏降清後，多數清廷大臣認為臺灣海盜盤踞、耗費財政主張放棄，但施琅力陳臺灣物產豐饒、具中國東南沿海海防戰略價值，康熙遂於 1684 年（康熙 23 年）將臺灣納入版圖、隸屬福建省。為避免臺灣再成反清基地，清初採取「為防臺而治臺」消極政策：第一，頒布「渡臺禁令」，規定須領渡臺證照且單身男子不得攜眷，造成移民男女比例嚴重失衡（出現「有唐山公，無唐山媽」與「一個某較好三個天公祖」諺語）及大量無家眷固定職業的「羅漢腳」；但透過《渡臺悲歌》（揭露偷渡船家「客頭」剝削）、1804 年《帶路來臺切結書》（男婦老幼共九人）、雍正 5 年高其倬請准搬眷奏摺與清代禁／弛年表，可證實禁令時嚴時鬆（多次開弛），清代確實有女性渡海來臺！第二，1722 年起豎石劃界並挖溝堆土成「土牛溝（番界）」區隔界內（漢人、熟番）與界外（生番），防漢人越界卻難擋人口壓力，1760 年《臺灣番界圖》顯示番界持續向山區退縮。行政區劃亦主要為因應民變與外患調整：1684 臺灣府轄臺灣、鳳山、諸羅三縣（一府三縣）→ 1721 朱一貴事件後雍正 1723 增彰化縣與淡水廳、1727 增澎湖廳（一府四縣二廳）→ 1786 清代規模最大的林爽文事件後，乾隆 1787 改諸羅為嘉義縣表揚助清平亂 → 18 世紀末吳沙入墾蛤仔難引發原漢衝突加上海盜侵擾，1812 嘉慶增設噶瑪蘭廳（一府四縣三廳）。",
      "cue": "第一站先回到 1684 年棄留爭議與清代港口檔案，拆解《渡臺悲歌》、切結書與奏摺裡的渡臺禁令真相！",
      "steps": [
        {
          "id": "qp-policy",
          "label": "追查 1684 棄留爭議與渡臺禁令真相",
          "fragment": "禁令實證",
          "year": "西元 1684–1804 年",
          "place": "臺南臺灣府城與臺灣海峽",
          "title": "康熙為何納臺卻頒布渡臺禁令？《渡臺悲歌》與 1804 切結書如何揭穿「禁令真的禁得了嗎」？",
          "lead": "1871 年約翰・湯姆生拍下的清代臺灣府城老照片在眼前展開，旁放著康熙輿圖、《渡臺悲歌》與雍正奏摺。依序點選左側的施琅留臺與康熙輿圖、中央的渡臺禁令與羅漢腳諺語，以及右側的「客頭」切結書與禁弛年表。",
          "investigation": {
            "media": "qingprefPolicy",
            "alt": "1871 年英國攝影師約翰・湯姆生拍攝的清代臺灣府城（今臺南）真實黑白歷史老照片。",
            "caption": "1871 年約翰・湯姆生拍攝之清代臺灣府城實景老照片（Wikimedia Commons / Wellcome，CC BY 4.0）",
            "points": [
              {
                "clue": "qp-keep",
                "label": "1684 施琅留臺與康熙輿圖",
                "x": 20,
                "y": 50
              },
              {
                "clue": "qp-ban",
                "label": "渡臺禁令、諺語與羅漢腳",
                "x": 52,
                "y": 46
              },
              {
                "clue": "qp-evidence",
                "label": "客頭切結書與禁弛年表",
                "x": 82,
                "y": 62
              }
            ]
          },
          "clues": [
            {
              "id": "qp-keep",
              "title": "左側《康熙臺灣輿圖》｜1684 施琅以海防戰略力主留臺，臺灣納入清帝國版圖",
              "excerpt": [
                "zh-Hant",
                "1683 年清軍攻取臺灣後，許多大臣主張放棄（認為管理不易、增加財政負擔），但施琅力陳臺灣物產豐饒且戰略地位要重，保有臺灣才能確保中國東南沿海安全！康熙皇帝採納建議，於 1684 年（康熙 23 年）正式將臺灣納入版圖、隸屬福建省。從 18 世紀《康熙臺灣輿圖》可見當時臺南府城已有紅毛樓（赤崁樓）、紅毛城（安平古堡）、屋舍田園與最早的交通工具牛車！",
                "棄留爭議與輿圖 · 依課本第 114–116 頁整理"
              ],
              "note": "點選下方 18 世紀《康熙臺灣輿圖》局部古圖放大細看：清帝國納臺的核心動機是「國防海防考量」，而非積極發展地方！",
              "image": {
                "media": "g7ul4Kangximap",
                "alt": "18 世紀清代《康熙臺灣輿圖》局部彩繪古地圖，描繪臺灣西部海岸、聚落與山川。",
                "caption": "18 世紀清代《康熙臺灣輿圖》（Wikimedia Commons，Public Domain）"
              },
              "sources": [
                "kangxiTaiwanMap"
              ]
            },
            {
              "id": "qp-ban",
              "title": "中央禁令與諺語｜「不得攜眷」造成男女失衡、羅漢腳眾多與黑水溝渡海艱辛",
              "excerpt": [
                "zh-Hant",
                "為防臺灣再成反清基地，清廷頒布「渡臺禁令」：來臺漢人男子須領渡臺證照，且單身男子不得攜眷！但閩粵人口過多生計不易，移民仍冒險橫渡黑水溝（「唐山過臺灣，心肝結歸丸」、「六死三留一回頭」）；禁令導致男女比例嚴重失衡，出現與平埔女子通婚的「有唐山公，無唐山媽」、「一個某較好三個天公祖」，以及大量無家眷、無固定職業的男性游民「羅漢腳」（「紅柿若出頭，羅漢腳目屎流」），常因爭利滋事被官府視為治安隱憂！",
                "渡臺禁令與諺語 · 依課本第 117 頁整理"
              ],
              "note": "清代諺語兩大分類考點：渡海艱辛＝「唐山過臺灣心肝結歸丸、過番剩一半過臺灣沒得看、六死三留一回頭」；男女失衡＝「一個某較好三個天公祖、番兒至老無妻、紅柿若出頭羅漢腳目屎流」！",
              "sources": [
                "kangxiTaiwanMap"
              ]
            },
            {
              "id": "qp-evidence",
              "title": "右側探究活動四史料｜客頭偷渡、1804 切結書、雍正奏摺與「時禁時弛」證明有女性來臺！",
              "excerpt": [
                "zh-Hant",
                "渡臺禁令真的禁得了嗎？交叉比對四份一手史料就見分曉：① 《渡臺悲歌》控訴專營偷渡的船家「客頭」巧言哄騙、對家眷婦人索取加倍船銀；② 1804 年《帶路來臺切結書》明載客頭羅亞亮帶「男婦老幼共九人要往臺灣」；③ 雍正 5 年（1727）浙閩總督高其倬奏摺指出諸羅、鳳山、彰化三縣移民多無妻室易生盜賊，奏請皇帝准許攜眷來臺以安民心；④ 清代禁弛年表顯示自 1684 至 1875 廢禁間歷經多次「禁／弛（准攜眷）」交替！可見禁令執行時嚴時鬆，清代確實有女性渡臺！",
                "探究活動 · 依課本第 126–127 頁整理"
              ],
              "note": "超強的歷史考證題！記得「客頭」是指從事偷渡的船家，而「有唐山公，無唐山媽」反映的是比例失衡而非「零女性」，從切結書與開弛紀錄都能找到女性渡臺鐵證！",
              "sources": [
                "kangxiTaiwanMap"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "根據《渡臺悲歌》、1804 年與「客頭」羅亞亮簽訂的《帶路來臺切結書》（男婦老幼共九人）、雍正 5 年官員奏摺與清代禁弛一覽表，下列哪一項推論最嚴謹？",
            "options": [
              [
                "yes_women",
                "「客頭」是從事偷渡的船家；清代渡臺禁令執行時嚴時鬆（多次開弛准許攜眷）且偷渡不斷，故清代確實有女性移民渡海來臺"
              ],
              [
                "no_women",
                "清代長達兩百年徹底落實禁止攜眷，歷史上沒有任何中國女性曾渡海來臺"
              ],
              [
                "customs",
                "「客頭」是清廷派駐港口查緝走私的海關官員，負責替官府核發渡臺證照"
              ]
            ],
            "answer": [
              "yes_women"
            ],
            "hint": "檢核三項鐵證：《渡臺悲歌》提及家眷船銀、切結書寫明「男婦老幼共九人」、禁弛年表多次出現「弛（准許攜眷）」！"
          },
          "seal": "第一枚時光碎片「禁令實證」入手！下一站走進臺中石岡與桃園楊梅山麓，追查 1722 年「劃界封山」與節節退縮的土牛溝番界！",
          "nextLabel": "前往石岡土牛追查劃界封山與番界"
        },
        {
          "id": "qp-border",
          "label": "追查 1722 劃界封山與土牛溝番界退縮",
          "fragment": "土牛番界",
          "year": "西元 1722–1760 年",
          "place": "臺中石岡・桃園楊梅與西部山麓",
          "title": "清廷為何挖出綿延全臺的「土牛溝」劃界封山？對照 1760 年番界圖又發現什麼變化？",
          "lead": "眼前是臺中山麓與內山起伏的丘陵谷地，昔日清廷就沿著平原與近山交界豎石挖溝。依序點選左側的土牛溝與石岡界碑、中央的界內與界外區隔，以及右側的 1760 番界東退真相。",
          "investigation": {
            "media": "qingprefBorder",
            "alt": "臺中山麓農田與近山丘陵地帶實景照片，重現清代西部平原與內山番界交會的地理風貌。",
            "caption": "臺中近山丘陵與溪谷地形實景（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "qb-tuniu",
                "label": "1722 豎石與土牛溝界碑",
                "x": 22,
                "y": 58
              },
              {
                "clue": "qb-zone",
                "label": "界內（漢・熟番）與界外（生番）",
                "x": 54,
                "y": 46
              },
              {
                "clue": "qb-retreat",
                "label": "1760 新舊番界不斷東退",
                "x": 82,
                "y": 54
              }
            ]
          },
          "clues": [
            {
              "id": "qb-tuniu",
              "title": "左側石岡界碑實景｜1722 豎石劃界並挖溝堆土成「土牛溝」，防漢人越界開墾",
              "excerpt": [
                "zh-Hant",
                "清廷為了避免原漢衝突、嚴禁漢人越界開墾山地，自 1722 年起實施「劃界封山」：以設立石碑或挖深溝、將土方堆高成如伏臥牛背般的土堤（俗稱「土牛溝」或「土牛」）來劃定「番界」！今日臺中石岡區土牛國小仍保存乾隆「土牛民番地界碑」，桃園楊梅區亦留存長約 97 公尺臺灣僅存的土牛溝遺跡！",
                "劃界封山 · 依課本第 118 頁整理"
              ],
              "note": "點選下方臺中石岡清乾隆「土牛民番地界碑」真實照片放大細看：碑文清楚記載官府丈量挖築土牛深溝、嚴禁民人私越番界的規定！",
              "image": {
                "media": "g7ul4Tuniu",
                "alt": "臺中市石岡區保存的清代乾隆年間「土牛民番地界碑」與碑文說明實景照片。",
                "caption": "臺中石岡「土牛民番地界碑」實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "tuniuBoundaryStele"
              ]
            },
            {
              "id": "qb-zone",
              "title": "中央空間劃分｜番界以西「界內」為漢人與熟番，以東「界外」為生番生活區",
              "excerpt": [
                "zh-Hant",
                "透過番界線，清廷將臺灣空間切割為兩區：界內（西部平原）居住漢人與歸順納稅服役的「熟番」（多為平埔族群）；界外（丘陵與高山）則為未歸順的「生番」生活領域，官府禁止漢人私自越界開墾或通婚交易。",
                "界內界外 · 依課本第 118 頁整理"
              ],
              "note": "還記得第 1 課學過的嗎？「生番／熟番」是清代依是否歸順官府納稅服役來區分，而非血緣差異！",
              "sources": [
                "tuniuBoundaryStele"
              ]
            },
            {
              "id": "qb-retreat",
              "title": "右側 1760《臺灣番界圖》｜從「舊番界」退向「新番界」，見證漢人越界壓縮原民空間",
              "excerpt": [
                "zh-Hant",
                "儘管官府三令五申封山，但隨著來臺漢人持續激增、平原土地開發殆盡，越界開墾的情況日益嚴重！繪於 1760 年（乾隆 25 年）的《臺灣番界圖》中，清晰可見「新番界」相較「舊番界」大幅向山區（東方）退縮，官府往往只能事後重劃界線承認既成事實，導致原住民的生存空間節節縮小！",
                "番界變遷 · 依課本第 118 頁整理"
              ],
              "note": "讀懂地圖背後的歷史趨勢：「番界線不斷往山區移動」＝漢人不斷越界侵墾＝原住民家園持續流失！",
              "sources": [
                "tuniuBoundaryStele"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將清初「為防臺而治臺」的四項歷史物證或諺語，與其所反映的社會與統治現象正確配對",
            "rows": [
              [
                "r_six",
                "諺語「六死三留一回頭」、「唐山過臺灣，心肝結歸丸」"
              ],
              [
                "r_wife",
                "諺語「一個某較好三個天公祖」、「紅柿若出頭，羅漢腳目屎流」"
              ],
              [
                "r_stele",
                "臺中石岡「土牛民番地界碑」與桃園楊梅土牛溝"
              ],
              [
                "r_shift",
                "1760 年《臺灣番界圖》上新番界較舊番界大幅向山區退縮"
              ]
            ],
            "options": [
              [
                "o_encroach",
                "漢人人口激增不斷越界開墾，壓縮原住民生存空間使番界被迫東移。"
              ],
              [
                "o_imbalance",
                "渡臺禁令不准攜眷造成男女比例嚴重失衡，產生大批無家室游民羅漢腳。"
              ],
              [
                "o_sea",
                "閩粵移民冒著黑水溝風浪與禁令風險橫渡臺灣海峽的極度艱辛。"
              ],
              [
                "o_border",
                "清廷為避免原漢衝突、防止漢人越界開墾山地而採取的「劃界封山」措施。"
              ]
            ],
            "answer": [
              "o_sea",
              "o_imbalance",
              "o_border",
              "o_encroach"
            ],
            "hint": "六死三留＝渡海艱辛；一個某／羅漢腳＝男女失衡；土牛溝＝劃界封山；新番界東退＝越界開墾壓縮原民空間！"
          },
          "seal": "第二枚時光碎片「土牛番界」到手！最後一站走進臺南府城大南門碑林，拆解清初從「一府三縣」演變到「一府四縣三廳」的行政區劃密碼！",
          "nextLabel": "前往臺南府城追查民變與行政區擴張"
        },
        {
          "id": "qp-admin",
          "label": "追查民變與清初行政區劃由南向北擴張",
          "fragment": "府縣擴張",
          "year": "西元 1684–1812 年",
          "place": "臺南府城・彰化・淡水・嘉義與噶瑪蘭",
          "title": "清廷為何從康熙「一府三縣」逐步增設彰化、淡水、嘉義與噶瑪蘭廳？背後推手是什麼？",
          "lead": "臺南府城大南門碑林裡矗立著清代修城、平亂與治理石碑。依序點選左側的 1684 一府三縣與府城門、中央的朱一貴與林爽文民變調整，以及右側的吳沙入墾與 1812 噶瑪蘭廳。",
          "investigation": {
            "media": "qingprefAdmin",
            "alt": "臺南府城大南門內清代碑林實景照片，保存眾多記載清代臺灣府行政與地方治理的珍貴石碑。",
            "caption": "臺南府城大南門清代碑林實景（Wikimedia Commons，CC BY-SA 3.0）",
            "points": [
              {
                "clue": "qa-1684",
                "label": "1684 臺灣府一府三縣",
                "x": 20,
                "y": 54
              },
              {
                "clue": "qa-rebel",
                "label": "朱一貴與林爽文民變",
                "x": 52,
                "y": 46
              },
              {
                "clue": "qa-yilan",
                "label": "1812 增設噶瑪蘭廳",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "qa-1684",
              "title": "左側大南門實景｜1684 康熙設「一府三縣」隸屬福建省，府治沿用臺南",
              "excerpt": [
                "zh-Hant",
                "1684 年（康熙 23 年）清帝國將臺灣劃歸福建省管轄，沿用昔日鄭氏重心在今臺南設立「臺灣府」，下轄臺灣縣（今臺南南部）、鳳山縣（今高屏地區）、諸羅縣（今臺南北部以北廣大區域），合稱「一府三縣」！清廷調整行政區並非先考量社會經濟需求，而是因應民變與外力海盜侵擾才被動增設！",
                "一府三縣 · 依課本第 119 頁整理"
              ],
              "note": "點選下方臺南府城大南門實景照片放大檢視：政權由鄭氏轉為清帝國，行政名稱變為「臺灣府」，但臺南依然延續全臺行政中心的地位！",
              "image": {
                "media": "g7ul4Tainangate",
                "alt": "臺南市歷史古蹟「大南門」城樓與綠蔭榕樹實景照片，為清代臺灣府城南門所在。",
                "caption": "臺南府城大南門古蹟實景（Wikimedia Commons，CC BY-SA 2.0）"
              },
              "sources": [
                "tainanGreatSouthGate"
              ]
            },
            {
              "id": "qa-rebel",
              "title": "中央民變轉折｜1721 朱一貴事件後增設彰化淡水澎湖；1786 林爽文事件後改諸羅為嘉義",
              "excerpt": [
                "zh-Hant",
                "① 1721 年（康熙 60 年）朱一貴事件：以「反清復明」號召起事，平定後雍正為加強中北部與海防控制，於 1723 年增設彰化縣、淡水廳，1727 年增設澎湖廳，成為「一府四縣二廳」！\n② 1786 年（乾隆 51 年）林爽文事件：臺灣天地會領袖起事，清廷動員十餘萬大軍才平定，是清代規模最大的抗官民變！平定後乾隆於 1787 年改諸羅縣為「嘉義縣」，表揚地方民眾助清平亂之義！",
                "民變與區劃調整 · 依課本第 119 頁整理"
              ],
              "note": "必考黃金配對！朱一貴（1721）→ 雍正增設彰化縣、淡水廳（1723）；林爽文（1786，規模最大）→ 乾隆改諸羅為嘉義縣（1787）！",
              "sources": [
                "tainanGreatSouthGate"
              ]
            },
            {
              "id": "qa-yilan",
              "title": "右側東進宜蘭｜吳沙入墾蛤仔難引發原漢衝突加海盜侵擾，1812 嘉慶增設噶瑪蘭廳",
              "excerpt": [
                "zh-Hant",
                "18 世紀末，吳沙率領漢人進入蛤仔難（今宜蘭地區）拓墾；隨著漢人漸多、與當地平埔族（噶瑪蘭族）衝突日增，加上沿海常遭海盜侵擾，清廷遂於 1812 年（嘉慶 17 年）正式設立「噶瑪蘭廳」（形成「一府四縣三廳」），開啟清廷將東北角納入正式行政體系的里程碑！",
                "噶瑪蘭設廳 · 依課本第 119 頁整理"
              ],
              "note": "仔細觀察康熙 → 雍正 → 嘉慶的行政區地圖變化：臺灣拓墾與設治清楚呈現「由南往北、由西往東」的推進方向！",
              "sources": [
                "tainanGreatSouthGate"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "依時間先後順序排列清帝國前期臺灣行政區劃演變的四個關鍵里程碑",
            "options": [
              [
                "a1787",
                "1787 年（乾隆 52 年）｜平定規模最大的林爽文事件後，改諸羅縣為嘉義縣"
              ],
              [
                "a1812",
                "1812 年（嘉慶 17 年）｜因吳沙入墾後原漢衝突加上海盜侵擾，增設噶瑪蘭廳"
              ],
              [
                "a1684",
                "1684 年（康熙 23 年）｜納臺灣入版圖隸屬福建，設臺灣府轄臺灣、鳳山、諸羅三縣"
              ],
              [
                "a1723",
                "1723 年（雍正元年）｜平定朱一貴事件後為加強控制，增設彰化縣與淡水廳（後再增澎湖廳）"
              ]
            ],
            "answer": [
              "a1684",
              "a1723",
              "a1787",
              "a1812"
            ],
            "hint": "記住皇帝順序口訣：康熙（1684 一府三縣）→ 雍正（1723 朱一貴後增彰化淡水）→ 乾隆（1787 林爽文後改嘉義）→ 嘉慶（1812 噶瑪蘭廳）！"
          },
          "seal": "恭喜集齊〈棄留之爭、渡臺禁令與一府三縣〉三枚時光碎片！整理三站證據寫下你的結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：清帝國初期為何採取「為防臺而治臺」政策？從渡臺禁令史料、土牛溝番界變遷與前期行政區調整，如何看出清廷原本的消極管制與臺灣社會現實之間的落差？",
        "example": "1684 年康熙採納施琅基於海防戰略的建議將臺灣納入版圖、隸屬福建省，但為防臺灣再成反清基地而採取「為防臺而治臺」的消極方針：一方面頒布渡臺禁令要求領照且單身男子不得攜眷，造成男女比例失衡（「有唐山公，無唐山媽」）與羅漢腳眾多；但從《渡臺悲歌》、1804 年客頭羅亞亮《帶路來臺切結書》（男婦老幼共九人）、雍正 5 年高其倬奏摺與禁弛年表可證實，禁令時嚴時鬆、偷渡難止，清代確實有女性移民來臺。另一方面清廷於 1722 年起豎石挖築「土牛溝」劃界封山以區隔界內（漢人、熟番）與界外（生番），但在漢人持續越界開墾壓力下，1760 年《臺灣番界圖》顯示番界節節向山區退縮。此外，清廷原本僅設「一府三縣」，幾乎都是因應民變與外患才被動增設行政區：1721 朱一貴事件後雍正增彰化縣、淡水廳與澎湖廳；1786 規模最大的林爽文事件後乾隆改諸羅為嘉義縣；1812 則因吳沙入墾蛤仔難後原漢衝突與海盜侵擾增設噶瑪蘭廳，反映臺灣由南往北、由西往東的實際開拓腳步。",
        "sources": [
          "kangxiTaiwanMap",
          "tuniuBoundaryStele",
          "tainanGreatSouthGate"
        ]
      }
    },
    {
      "event": "qing-reform-1874",
      "kicker": "七年級上學期・第 4 課｜4-3 對外事件與施政改革",
      "sourceIntro": "七年級臺灣史（七上第 4 課 4-3、學習活動與課後閱讀）｜晚清外力衝擊與沈葆楨、劉銘傳積極建設：1860 年代開港通商後臺灣涉外日頻。1871 年琉球船隻漂流屏東八瑤灣誤闖高士佛社因語言誤會釀 54 人遇害，1874 年日本藉口「懲辦兇手」出兵臺灣爆發「牡丹社事件」，戰後清廷賠款 50 萬兩並承認日軍為「保民義舉」，使日本據此主張琉球為日本臣民。清廷派沈葆楨（1874–1875）來臺：築安平（億載金城）、旗後新式砲臺；奏請廢除渡臺禁令與解除劃界封山、鼓勵拓墾與漢番通婚；闢北中南三路（含八通關古道）推行「開山撫番」卻引發新原漢衝突；1875（光緒元年）調整行政區增設臺北府、恆春縣、卑南廳（二府八縣四廳）。1884 年因越南問題爆發清法戰爭（臺灣俗稱「西仔反」），戰火波及基隆、淡水、澎湖；清廷遂於 1885 年宣布臺灣建省，任命劉銘傳為首任巡撫（1884–1891）：1887（光緒 13 年）調整為「三府一州十一縣三廳」（中部新設臺灣府、原臺灣府改臺南府、卑南廳升格臺東直隸州）；建基隆（海門天險）等新式砲臺、購輪船、設郵政總局、西學堂與電報學堂、架路燈與連通福州澎湖電報線、築鐵路（1891 基隆至臺北通車、1893 邵友濂任內通至新竹），同時持續推動原住民漢化並以武力征討未歸順部落。",
      "title": "牡丹社事件、清法戰爭與臺灣建省",
      "checked": "2026-12-07",
      "film": [
        "qingrefVideo",
        "qingrefOpening",
        "qingrefTranscript"
      ],
      "filmCaption": "35mm 電影實拍情境重建 · Callirrhoe 臺灣華語旁白 · 繁中字幕",
      "subtitle": "1874 牡丹社事件與 1884 清法戰爭如何迫使清廷改弦更張？沈葆楨與劉銘傳又如何把臺灣推向建省與近代化？",
      "era": "西元 1874–1893 年",
      "scene": "西元 1874–1893 年｜屏東恆春・臺南安平・基隆淡水・臺北府",
      "opening": "維持近兩百年的「消極防臺」政策，在 19 世紀後期被兩場驚濤駭浪徹底震碎！1874 年日本藉口琉球漂民事件出兵南臺灣引發「牡丹社事件」；十年後 1884 年法國艦隊又在清法戰爭（西仔反）中炮轟基隆、封鎖淡水與澎湖！外患接踵而至，清帝國終於驚覺臺灣海防至關重要，先後派出沈葆楨與劉銘傳展開大刀闊斧的改革——從廢除渡臺禁令、開山撫番，到 1885 年臺灣正式建省並鋪設電報與第一條鐵路！啟動三個座標，見證晚清臺灣的命運大轉折！",
      "bridge": "緊扣七上第 4 課 4-3〈對外事件與施政改革〉、沈葆楨 vs 劉銘傳建設對照圖、牌卡桌遊活動與課後閱讀〈臺灣原住民族與日本的第一場戰役〉！",
      "method": "比較 1875 與 1887 兩張清末行政區劃圖及砲臺、古道、鐵路實物史料，辨別沈葆楨與劉銘傳各自的改革背景與作為",
      "insight": "19 世紀中期開港通商後，外力威脅迫使清廷將治臺方針從「消極防臺」全面轉向「積極建設」：第一場轉折是 1874 年「牡丹社事件」——起因為 1871 年琉球船員遇風漂流屏東八瑤灣誤闖排灣族高士佛社，因語言不通產生誤會致 54 人遇害，當時清廷竟稱「生番」不在管轄範圍，反讓野心勃勃的日本於 1874 年以「懲辦兇手」出兵恆春、攻打石門與牡丹社（日軍雖攻陷卻因水土不服瘧疾病死五六百人），戰後和約清廷賠款 50 萬兩並承認日本出兵為「保民義舉」，使日本據以主張琉球為日本臣民！事件促使清廷派沈葆楨（1874–1875）來臺：修築安平（億載金城）與旗後新式砲臺、奏請廢除渡臺禁令與劃界封山、鼓勵拓墾並允許漢番通婚、開鑿北中南三路（含八通關古道）推行「開山撫番」（逐步控制東部卻引發新原漢衝突），並於 1875（光緒元年）增設臺北府、恆春縣、卑南廳成為「二府八縣四廳」。第二場轉折是 1884 年因越南問題爆發的「清法戰爭（西仔反）」，法軍進犯基隆、淡水、澎湖，戰後清廷於 1885 年宣布「臺灣建省」並任劉銘傳為首任巡撫：1887（光緒 13 年）擴編為「三府一州十一縣三廳」（中部新設臺灣府、原臺灣府改稱臺南府、卑南廳改臺東直隸州），興建基隆海門天險等砲臺、購置輪船、設郵政總局、西學堂與電報學堂、架設路燈與連通福州澎湖的電報線，更修築鐵路（1891 基隆至臺北通車、1893 邵友濂任內通至新竹）；同時對原住民持續推動漢化並武力征討未歸順部落。",
      "cue": "第一站先回到 1874 年牡丹社事件與八通關古道，追查沈葆楨如何廢除近兩百年的禁令並開啟「開山撫番」！",
      "steps": [
        {
          "id": "qr-mudan",
          "label": "追查 1874 牡丹社事件與沈葆楨開山撫番",
          "fragment": "開山海防",
          "year": "西元 1871–1875 年",
          "place": "屏東恆春・臺南安平與八通關",
          "title": "一場語言誤會為何演變成日本出兵臺灣的「牡丹社事件」？沈葆楨又祭出哪些大轉折政策？",
          "lead": "中央山脈濃霧中，一條石砌古道沿陡峭山壁劈開通往東部的險徑。依序點選左側的 1871–1874 牡丹社事件真相、中央的億載金城與 1875 二府八縣四廳，以及右側的廢禁令與開山撫番衝擊。",
          "investigation": {
            "media": "qingrefMudan",
            "alt": "中央山脈濃霧森林中的八通關古道石砌駁坎實景照片，見證 1875 年沈葆楨開山撫番打通東西交通的艱鉅工程。",
            "caption": "八通關古道石砌駁坎與山林遺跡實景（Wikimedia Commons，CC BY-SA 2.0）",
            "points": [
              {
                "clue": "qm-incident",
                "label": "1874 牡丹社事件與琉球",
                "x": 20,
                "y": 54
              },
              {
                "clue": "qm-fort",
                "label": "億載金城與臺北府恆春縣",
                "x": 54,
                "y": 46
              },
              {
                "clue": "qm-open",
                "label": "廢禁令與北中南三路開山",
                "x": 82,
                "y": 60
              }
            ]
          },
          "clues": [
            {
              "id": "qm-incident",
              "title": "左側事件檔案｜1871 琉球漂民誤會釀 1874 日本出兵，和約「保民義舉」反失琉球",
              "excerpt": [
                "zh-Hant",
                "1871 年琉球船隻遇颱風漂至屏東八瑤灣誤闖排灣族高士佛社，原獲地瓜招待，卻因語言不通誤以為獵人欲加害而逃跑，引發部落追擊致 54 人遇害。清廷竟稱殺害琉球人的「生番」不在管轄範圍，正中日本下懷！1874 年日本以「懲辦兇手」出兵屏東石門與牡丹社（日軍雖攻陷卻因瘧疾水土不服病死五六百人）。戰後清日簽約，清廷賠款 50 萬兩並承認日方出兵為「保民義舉」，日本遂據此聲稱琉球人為日本臣民並併吞琉球！",
                "牡丹社事件 · 依課本第 120、125 頁整理"
              ],
              "note": "超關鍵外交教訓！清廷原本以為說「生番不在管轄範圍」就能推卸責任，結果反而給了日本出兵臺灣的藉口，更讓琉球主權拱手讓人！",
              "sources": [
                "eternalGoldenCastle"
              ]
            },
            {
              "id": "qm-fort",
              "title": "中央億載金城實景｜沈葆楨築安平、旗後新式砲臺，1875 增設臺北府、恆春縣與卑南廳",
              "excerpt": [
                "zh-Hant",
                "牡丹社事件爆發後，清廷急派欽差大臣沈葆楨（1874–1875）來臺加強防務與治理：① 軍事上仿西式城堡技術修築安平（億載金城）與旗後（高雄旗津）新式砲臺；② 行政上於 1875 年（光緒元年）在北部增設臺北府、在事發的南端增設恆春縣、在東部增設卑南廳，調整為「二府八縣四廳」！",
                "沈葆楨改革 · 依課本第 121–122、124 頁整理"
              ],
              "note": "點選下方臺南安平「億載金城」實景放大觀察：這座仿西洋稜堡設計的新式紅磚砲臺，正是沈葆楨強化海防的經典代表！",
              "image": {
                "media": "g7ul4Mudanfort",
                "alt": "臺南安平歷史古蹟「億載金城」紅磚拱門與石橋實景照片。",
                "caption": "臺南安平「億載金城」（沈葆楨修築新式砲臺，Wikimedia Commons，CC BY-SA 3.0）"
              },
              "sources": [
                "eternalGoldenCastle"
              ]
            },
            {
              "id": "qm-open",
              "title": "右側開山撫番｜1875 廢渡臺禁令、解除劃界封山、允漢番通婚並闢北中南三路通東部",
              "excerpt": [
                "zh-Hant",
                "為了把「界外」真正納入大清管轄以防外國覬覦，沈葆楨徹底逆轉清初消極禁令：奏請廢除渡臺禁令、解除劃界封山、鼓勵漢人來臺拓墾並允許漢番通婚；同時開鑿北路（蘇澳—花蓮）、中路（竹山—玉里八通關古道）、南路（射寮—卑南）三條通往東部的山路推行「開山撫番」！雖逐步控制東部，卻也再度引爆新一波激烈的原漢衝突！",
                "開山撫番 · 依課本第 122、124 頁整理"
              ],
              "note": "對比牌卡考點：清初＝單身禁攜眷＋劃界封山；沈葆楨（1875）＝廢禁令鼓勵拓墾＋允許漢番通婚＋開山撫番！",
              "sources": [
                "eternalGoldenCastle"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "1874 年牡丹社事件結束後，沈葆楨之所以奏請清廷「廢除渡臺禁令、解除劃界封山並增設恆春縣與卑南廳」，最根本的戰略動機為何？",
            "options": [
              [
                "defense",
                "意識到臺灣海防與東部治理缺口易招致外力入侵，須改採積極開墾與設治以鞏固主權與國防"
              ],
              [
                "trade_stop",
                "為了全面禁止外國商船前來臺灣開港通商，重新恢復鎖國海禁"
              ],
              [
                "peace_only",
                "單純為了減少臺灣西部平原的閩粵分類械鬥，與日本出兵無關"
              ]
            ],
            "answer": [
              "defense"
            ],
            "hint": "清廷原本稱「生番不在管轄範圍」反致日軍登陸，因此沈葆楨急於開山設治、強化防範外力入侵！"
          },
          "seal": "第一枚時光碎片「開山海防」入手！下一站來到十年後的 1884 清法戰爭「西仔反」前線，見證砲火如何催生 1885 年臺灣正式建省！",
          "nextLabel": "前往 1884 追查清法戰爭與臺灣建省"
        },
        {
          "id": "qr-war",
          "label": "追查 1884 清法戰爭「西仔反」與臺灣建省",
          "fragment": "西仔建省",
          "year": "西元 1884–1887 年",
          "place": "基隆・淡水・澎湖與臺北府",
          "title": "法軍為何在 1884 年砲轟基隆、淡水與澎湖？這場「西仔反」如何催生 1885 臺灣建省？",
          "lead": "泛黃的 1880 年代滬尾礮臺老照片定格了硝煙散去後的淡水河口。依序點選左側的清法戰爭「西仔反」、中央的基隆海門天險實景，以及右側的 1885 建省與 1887 三府一州。",
          "investigation": {
            "media": "qingrefWar",
            "alt": "19 世紀末清代淡水河口滬尾礮臺防禦工事真實黑白老照片。",
            "caption": "19 世紀末淡水河口滬尾礮臺歷史老照片（Wikimedia Commons，Public Domain）",
            "points": [
              {
                "clue": "qw-xizai",
                "label": "1884 清法戰爭「西仔反」",
                "x": 20,
                "y": 54
              },
              {
                "clue": "qw-keelung",
                "label": "基隆二沙灣海門天險",
                "x": 54,
                "y": 46
              },
              {
                "clue": "qw-province",
                "label": "1885 建省與三府一州",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "qw-xizai",
              "title": "左側戰火記憶｜1884 因越南問題爆發清法戰爭，戰火波及基隆、淡水、澎湖",
              "excerpt": [
                "zh-Hant",
                "西元 1884 年（光緒 10 年），清帝國與法國因越南問題爆發清法戰爭！法軍艦隊為牽制清軍並奪取基隆煤礦補給，砲轟並封鎖臺灣，戰火直接波及基隆、淡水與澎湖。臺灣民間俗稱這場戰役為「西仔反」（「西仔」指法蘭西，「反」指戰爭動亂）！",
                "清法戰爭 · 依課本第 120 頁整理"
              ],
              "note": "注意關鍵細節：1884 清法戰爭的起因是「越南問題」，但戰場直接打到臺灣北部的基隆、淡水以及澎湖！",
              "sources": [
                "ershawanBattery"
              ]
            },
            {
              "id": "qw-keelung",
              "title": "中央「海門天險」實景｜經歷法軍封鎖苦戰，清末於基隆、淡水大舉修築新式砲臺",
              "excerpt": [
                "zh-Hant",
                "督辦臺灣軍務的劉銘傳在戰時奮力守住淡水，戰後深知海防刻不容緩，與沈葆楨當年修築安平億載金城一樣，在基隆（二沙灣礮臺「海門天險」）、淡水（滬尾礮臺）等地興建新式砲臺，以近代化岸防火力抵禦列強海軍！",
                "新式海防 · 依課本第 122、124 頁整理"
              ],
              "note": "點選下方基隆二沙灣礮臺「海門天險」石城門實景放大檢視：這正是課本牌卡遊戲中與安平億載金城並列「防範外力入侵」的關鍵地標！",
              "image": {
                "media": "g7ul4Ershawan",
                "alt": "基隆二沙灣礮臺古蹟「海門天險」石砌城門與階梯實景照片。",
                "caption": "基隆二沙灣礮臺「海門天險」古蹟實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "ershawanBattery"
              ]
            },
            {
              "id": "qw-province",
              "title": "右側 1885 建省與 1887 三府一州｜臺灣脫離福建升格行省，行政區擴至三府一州十一縣三廳",
              "excerpt": [
                "zh-Hant",
                "清法戰爭讓清廷徹底認知臺灣海防的戰略重要性，於 1885 年（光緒 11 年）正式宣布臺灣建省（不再隸屬福建），並任命劉銘傳為首任臺灣巡撫！1887 年（光緒 13 年）更將行政區由二府改為「三府一州十一縣三廳」：在中部新設「臺灣府」，將原本臺南的臺灣府改稱「臺南府」，並將卑南廳升格為「臺東直隸州」！",
                "建省與區劃 · 依課本第 120–121 頁整理"
              ],
              "note": "比較清代五張行政區劃圖（課本第 123 頁想一想）：1875（沈葆楨）與 1887（劉銘傳）兩次大調整的共通點，就是皆因「外力入侵」促使清廷積極治臺！",
              "sources": [
                "ershawanBattery"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "比較 1875 年（沈葆楨時期：二府八縣四廳）與 1887 年（臺灣建省後：三府一州十一縣三廳）兩次行政區劃調整，其共通的背景與臺灣整體開發方向為何？",
            "options": [
              [
                "foreign_sw",
                "兩次調整皆因遭受外力入侵（牡丹社事件、清法戰爭）促使清廷強化防務；清代全期開發方向則呈現「由南往北、由西往東」"
              ],
              [
                "rebel_ne",
                "兩次調整皆因林爽文民變而起，且臺灣全期開發方向呈現「由北往南、由東往西」"
              ],
              [
                "dutch_era",
                "兩次調整皆是為了收回荷蘭人在淡水留下的熱蘭遮城，並取消臺北府建置"
              ]
            ],
            "answer": [
              "foreign_sw"
            ],
            "hint": "1874 牡丹社（日本）＋ 1884 清法戰爭（法國）＝外力入侵！地圖色塊一路從臺南擴展到臺北與花蓮臺東＝由南往北、由西往東！"
          },
          "seal": "第二枚時光碎片「西仔建省」到手！最後一站走進臺北府城北門與 1887 德國製騰雲號蒸汽機車銘牌，全面檢閱劉銘傳的近代化建設並精準區分沈、劉貢獻！",
          "nextLabel": "前往臺北府檢閱劉銘傳近代化建設"
        },
        {
          "id": "qr-liu",
          "label": "追查劉銘傳鐵路、電報、郵政與西學堂",
          "fragment": "近代鐵道",
          "year": "西元 1885–1893 年",
          "place": "臺北府・基隆・新竹與福州",
          "title": "臺灣第一條鐵路、郵政總局與海底電報如何誕生？怎麼精準區分沈葆楨與劉銘傳的施政？",
          "lead": "紅磚砌成的臺北府城北門「承恩門」見證了清末臺北成為全臺政治與近代化中心。依序點選左側的鐵路與騰雲號銘牌、中央的電報郵政輪船與西學堂，以及右側的沈劉施政總比較。",
          "investigation": {
            "media": "qingrefLiu",
            "alt": "清末建成的臺北府城北門「承恩門」紅磚城樓古蹟實景照片。",
            "caption": "臺北府城北門「承恩門」古蹟實景（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "ql-rail",
                "label": "鐵路通車與騰雲號銘牌",
                "x": 20,
                "y": 54
              },
              {
                "clue": "ql-modern",
                "label": "電報、郵政總局與西學堂",
                "x": 54,
                "y": 46
              },
              {
                "clue": "ql-compare",
                "label": "沈葆楨 vs 劉銘傳總比較",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "ql-rail",
              "title": "左側騰雲號銘牌真品｜劉銘傳修築臺灣第一條鐵路，1891 基隆至臺北率先通車",
              "excerpt": [
                "zh-Hant",
                "劉銘傳深感島內陸路交通不便，大膽興築臺灣第一條官辦鐵路並向德國訂購「騰雲號」等蒸汽機車！1891 年（光緒 17 年）基隆至臺北段正式通車，後續在繼任巡撫邵友濂任內於 1893 年（光緒 19 年）延伸通車至新竹，開啟臺灣鐵道新紀元！",
                "鐵路建設 · 依課本第 122 頁整理"
              ],
              "note": "點選下方 1887 年德國 Hohenzollern 原廠鑄造的臺灣鐵路一號機車「騰雲號」金屬銘牌實拍照片：上面清楚刻著 `1887` 與 `NO.445`，是晚清臺灣引進歐洲工業科技的珍貴物證！",
              "image": {
                "media": "g7ul4Liurail",
                "alt": "1887 年德國霍亨索倫工廠鑄造之臺灣鐵路一號蒸汽機車「騰雲號」圓形原廠紅底金屬銘牌實拍照片。",
                "caption": "1887 年德國製「騰雲號」蒸汽機車原廠銘牌（Wikimedia Commons，CC BY-SA 2.0）"
              },
              "sources": [
                "tengyunLocomotivePlate"
              ]
            },
            {
              "id": "ql-modern",
              "title": "中央近代設施網｜輪船航線、電報線通福州澎湖、郵政總局、路燈與西學堂",
              "excerpt": [
                "zh-Hant",
                "除鐵路外，劉銘傳還全面推動多項近代化建設：① 購置輪船航行臺灣、中國大陸與東南亞；② 在各地鋪設電報線並鋪設水線遠及福州與澎湖；③ 設立郵政總局革新公文與書信寄遞；④ 創辦西學堂與電報學堂培育近代人才，更在臺北街頭架設路燈！至於原住民政策，則一面持續推動漢化，另一面仍以武力征討未歸順的部落。",
                "劉銘傳近代化 · 依課本第 122 頁整理"
              ],
              "note": "細心分辨！劉銘傳把臺灣建設成當時大清帝國近代化程度最高的省份之一，但對山區原住民的強硬武力征討也造成深重衝突！",
              "sources": [
                "tengyunLocomotivePlate"
              ]
            },
            {
              "id": "ql-compare",
              "title": "右側關鍵比較表｜沈葆楨（1874 牡丹社）vs 劉銘傳（1884 清法戰爭）絕不搞混！",
              "excerpt": [
                "zh-Hant",
                "國中會考超高頻考點一次鎖定：\n• 沈葆楨（1874–1875，牡丹社事件）：築安平億載金城與旗後砲臺、廢渡臺禁令、開山撫番（北中南三路八通關古道）、設臺北府與恆春縣、卑南廳（二府八縣四廳）。\n• 劉銘傳（1884–1891，清法戰爭）：臺灣建省首任巡撫、改三府一州（原臺灣府改臺南府、增臺東直隸州）、築基隆海門天險砲臺、鐵路、電報線、郵政總局、輪船、西學堂與路燈！",
                "沈劉比較 · 依課本第 121–122、124 頁整理"
              ],
              "note": "完成最後配對任務，把沈葆楨與劉銘傳的歷史座標牢牢釘在腦海裡！",
              "sources": [
                "eternalGoldenCastle",
                "ershawanBattery",
                "tengyunLocomotivePlate"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將晚清沈葆楨與劉銘傳的關鍵施政與事件背景精準配對（絕不混淆兩人貢獻！）",
            "rows": [
              [
                "p_shen_bg",
                "因應 1874 年牡丹社事件來臺，奏請廢除渡臺禁令並開鑿北中南三路「開山撫番」"
              ],
              [
                "p_shen_admin",
                "修築安平（億載金城）與旗後砲臺，於 1875 年增設臺北府、恆春縣與卑南廳"
              ],
              [
                "p_liu_bg",
                "因應 1884 年清法戰爭來臺防禦，1885 年臺灣建省後出任首任臺灣巡撫"
              ],
              [
                "p_liu_modern",
                "將行政區改為三府一州，並推動鐵路（基隆—臺北）、電報線、郵政總局、輪船與西學堂"
              ]
            ],
            "options": [
              [
                "o_liu1",
                "劉銘傳（1884–1891）的來臺背景與建省職位"
              ],
              [
                "o_shen2",
                "沈葆楨（1874–1875）的海防砲臺與「二府八縣四廳」行政區劃"
              ],
              [
                "o_liu2",
                "劉銘傳（1884–1891）的「三府一州」與近代交通文教建設"
              ],
              [
                "o_shen1",
                "沈葆楨（1874–1875）的來臺背景與廢禁令、開山政策"
              ]
            ],
            "answer": [
              "o_shen1",
              "o_shen2",
              "o_liu1",
              "o_liu2"
            ],
            "hint": "沈葆楨＝牡丹社、廢禁令、開山撫番、億載金城、設臺北府與恆春縣；劉銘傳＝清法戰爭、建省首任巡撫、三府一州、鐵路電報郵政西學堂！"
          },
          "seal": "恭喜集齊〈牡丹社事件、清法戰爭與臺灣建省〉三枚時光碎片，完整通關七上第 4 課！整理證據寫下你的結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：1874 年牡丹社事件與 1884 年清法戰爭分別如何衝擊清帝國？沈葆楨與劉銘傳又各自採取了哪些重大改革，使清末臺灣由「消極防臺」邁向「建省與近代化」？",
        "example": "1860 年代臺灣開港通商後涉外漸多，兩場外力衝擊徹底翻轉了清初「為防臺而治臺」的消極方針。1871 年琉球漂民因語言誤會於恆春遇害，清廷稱「生番」不在管轄範圍，引發 1874 年日本出兵臺灣的「牡丹社事件」，清廷更在和約中承認日方「保民義舉」而埋下日本併吞琉球伏筆。為防外患，沈葆楨（1874–1875）築安平億載金城與旗後新式砲臺，奏請廢除渡臺禁令、解除劃界封山並允許漢番通婚，開闢北中南三路（含八通關古道）推行「開山撫番」，同時在 1875 年增設臺北府、恆春縣與卑南廳（二府八縣四廳）。十年後 1884 年因越南問題爆發清法戰爭（西仔反），法軍進犯基隆、淡水與澎湖，促使清廷於 1885 年正式宣布臺灣建省並任劉銘傳為首任巡撫：1887 年改設「三府一州十一縣三廳」（原臺灣府改臺南府、中部新設臺灣府、卑南廳升格臺東直隸州），建基隆海門天險等砲臺，更推動鐵路（1891 基隆至臺北通車、1893 通新竹）、連通福州澎湖的電報線、輪船、郵政總局、路燈與西學堂，帶動清末臺灣的近代化轉型，但也對山區原住民帶來更劇烈的武力與文化衝擊。",
        "sources": [
          "eternalGoldenCastle",
          "ershawanBattery",
          "tengyunLocomotivePlate"
        ]
      }
    },
    {
      "event": "qing-waterways",
      "kicker": "七年級上學期・第 5 課｜5-1 農業發展・5-2 臺灣與中國的貿易活動",
      "sourceIntro": "七年級臺灣史（七上第 5 課 5-1、5-2 與課後閱讀）｜開港前清代臺灣農業拓墾、水利建設與兩岸行郊商貿：18 世紀中國大陸人口增加糧食短缺，閩粵移民來臺向原住民承租土地或向官府申請墾照，因資金龐大多採合資拓墾（拓墾方向由南往北、由西至東）。為穩定水稻灌溉興建四大水圳：康熙施世榜「八堡圳」（1719，彰化平原，清代灌溉面積最大）、雍正張達京「猫霧捒圳」（臺中盆地，漢人與原住民合力開鑿並共享水源）、乾隆郭錫瑠父子「瑠公圳」（1760，臺北盆地最重要渠道）、道光鳳山知縣曹謹「曹公圳」（高雄，官方主導興建）。米糖豐收但缺乏手工業，臺灣以稻米、蔗糖換取中國大陸紡織品、藥材等日用品；商人為維護利益、避免惡性競爭成立「行郊」，早期依貿易地點命名（如泉郊、廈郊），後依同類商品組糖郊、布郊。官方初僅開放鹿耳門與廈門正口對渡，隨貿易與移民北移陸續開放鹿港（對蚶江）、八里坌（對五虎門），形成「一府（臺南神農街）、二鹿（鹿港五福街）、三艋舺（萬華剝皮寮）」；1823 年曾文溪潰堤改道使台江淤積，鹿耳門失去航運功能成為滄海桑田見證。",
      "title": "合資築圳、行郊與一府二鹿三艋舺",
      "checked": "2026-12-11",
      "film": [
        "waterwaysVideo",
        "waterwaysPoster",
        "waterwaysTranscript"
      ],
      "filmCaption": "35mm 電影實拍情境重建 · Callirrhoe 臺灣華語旁白 · 繁中字幕",
      "subtitle": "清代開港通商前，移民如何靠合資築圳讓臺灣變身米糖重鎮？行郊與「一府二鹿三艋舺」又是怎麼崛起的？",
      "era": "西元 1684–1850 年代",
      "scene": "西元 1684–1850 年代｜彰化八堡圳・臺南神農街・鹿港五福街與萬華艋舺",
      "opening": "18 世紀大批閩粵移民跨海來臺，靠著申請墾照或向原住民承租土地、集結資金合資拓墾，但種植水稻最缺的就是穩定水源！從全臺灌溉面積最大的八堡圳、原漢聯手共享水源的猫霧捒圳，到臺北瑠公圳與官方主導的曹公圳，四大水利奇蹟如何讓臺灣米、糖長年豐收外銷？商人們又為何成立「泉郊、廈郊、糖郊」，並催生耳熟能詳的「一府、二鹿、三艋舺」？啟動三個座標，追查開港前臺灣最興盛的農商黃金時代！",
      "bridge": "緊扣七上第 5 課 5-1〈農業發展〉、5-2〈臺灣與中國的貿易活動〉與課後閱讀〈你所不知道的鹿耳門〉，一次掌握四大水圳、行郊與三大港市！",
      "method": "結合四大水圳歷史照片、臺南神農街、鹿港老街與剝皮寮街區，梳理「農業灌溉 → 區域分工 → 正口對渡」的經濟因果鏈",
      "insight": "開港前（1684–1850 年代）臺灣經濟的核心模式是「拓墾築圳產米糖＋行郊對渡換日用品」：18 世紀中國大陸人口激增糧食短缺，閩粵移民來臺向原住民租地或向官府申請墾照，因所需資金龐大多採「合資拓墾」，順序呈現由南往北、再由西至東。為取得穩定灌溉水源，民間與官方相繼興築重要水圳——康熙年間施世榜建「八堡圳」（1719，彰化平原，清代灌溉面積最大）、雍正年間張達京建「猫霧捒圳」（臺中盆地，漢人與原住民合力開鑿並共享水源）、乾隆年間郭錫瑠父子建「瑠公圳」（1760，臺北盆地最重要灌溉渠道）、道光年間鳳山知縣曹謹建「曹公圳」（高雄，唯一官方主導興建）。水圳大幅提高米、糖產量，而臺灣缺乏手工業，遂以稻米、蔗糖換取中國大陸紡織品、藥材等日用品；商人為維護利益、避免惡性競爭組成「行郊」（早期以貿易地點命名如泉郊、廈郊；後依同類商品組糖郊、布郊）。航運上清廷初為稽查稅收治安僅開放臺南鹿耳門與廈門正口對渡（1684），隨貿易與移民北移陸續開放鹿港、八里坌，帶動府城（臺南神農街）、鹿港（五福街）、艋舺（萬華剝皮寮）興起，留下「一府、二鹿、三艋舺」諺語；1823 年暴雨致曾文溪潰堤改道淤平台江內海，鹿耳門失去航運功能成為滄海桑田見證。",
      "cue": "第一站先來到彰化八堡圳與臺北瑠公圳水門，解密清代合資拓墾與四大水圳的獨特背景！",
      "steps": [
        {
          "id": "qw-canal",
          "label": "追查合資拓墾與清代四大水利工程",
          "fragment": "四大水圳",
          "year": "西元 1719–1840 年代",
          "place": "彰化・臺中・臺北與高雄鳳山",
          "title": "八堡圳、猫霧捒圳、瑠公圳與曹公圳，分別由誰興建、灌溉哪裡，又各藏什麼關鍵特色？",
          "lead": "清澈圳水奔騰流過彰化八堡一圳渠道，滋潤萬頃稻田。依序點選左側的合資拓墾與申請墾照、中央的瑠公圳歷史水門與八堡圳，以及右側的原漢合作猫霧捒圳與官辦曹公圳。",
          "investigation": {
            "media": "waterwaysCanal",
            "alt": "彰化清代重要灌溉水利設施八堡一圳水流與周邊農村廟宇實景照片。",
            "caption": "彰化八堡一圳灌溉水渠實景（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "qc-land",
                "label": "墾照租地與合資拓墾",
                "x": 20,
                "y": 54
              },
              {
                "clue": "qc-babao",
                "label": "八堡圳與瑠公圳水門",
                "x": 54,
                "y": 46
              },
              {
                "clue": "qc-coop",
                "label": "原漢猫霧捒圳與官辦曹公圳",
                "x": 82,
                "y": 60
              }
            ]
          },
          "clues": [
            {
              "id": "qc-land",
              "title": "左側移墾背景｜大陸缺糧閩粵來臺，向原住民租地或請墾照，因資金龐大多「合資拓墾」",
              "excerpt": [
                "zh-Hant",
                "18 世紀以後中國大陸人口激增導致糧食短缺，閩粵居民紛紛渡臺謀生。清代臺灣土地開發主要仰賴民間力量：移民可向原住民承租土地，或向官府申請「墾照」進行開發；因整地開墾耗資龐大，大多採取合資方式共同拓墾，開拓順序清楚呈現「由南往北，再由西至東」！",
                "土地拓墾 · 依課本第 130 頁整理"
              ],
              "note": "注意關鍵字：清代土地拓墾與水利工程主力是「民間合資」，唯一例外由官方主導的大型水圳是高雄的「曹公圳」！",
              "sources": [
                "liugongCanalHistoric"
              ]
            },
            {
              "id": "qc-babao",
              "title": "中央瑠公圳老照片｜康熙施世榜「八堡圳」灌溉最大；乾隆郭錫瑠「瑠公圳」澤被臺北盆地",
              "excerpt": [
                "zh-Hant",
                "① 八堡圳（康熙年間，1719 完工）：由施世榜引濁水溪興建，灌溉彰化平原，是清代灌溉面積最大的水圳！\n② 瑠公圳（乾隆年間，1760 完工）：由郭錫瑠父子引新店溪開鑿，灌溉臺北盆地，是臺北地區最重要的灌溉渠道！",
                "八堡圳與瑠公圳 · 依課本第 129–130 頁整理"
              ],
              "note": "點選下方清代臺北「瑠公圳」水門珍貴歷史黑白老照片放大細看：這些水圳徹底改變了看天吃飯的命運，讓米、糖產量倍增！",
              "image": {
                "media": "g7ul5Canal",
                "alt": "昔日臺北盆地重要水利工程「瑠公圳」歷史水門黑白老照片。",
                "caption": "臺北「瑠公圳」歷史水門老照片（Wikimedia Commons，Public Domain）"
              },
              "sources": [
                "liugongCanalHistoric"
              ]
            },
            {
              "id": "qc-coop",
              "title": "右側關鍵特色圳｜雍正張達京「猫霧捒圳」原漢合作；道光曹謹「曹公圳」官方主導！",
              "excerpt": [
                "zh-Hant",
                "③ 猫霧捒圳（雍正年間）：由張達京引大甲溪興建，灌溉臺中盆地，最大特色是「漢人與原住民合力開鑿並共享水源」（著名原漢合作案例）！\n④ 曹公圳（道光年間）：由鳳山知縣曹謹引高屏溪開鑿，灌溉高雄市一帶，最大特色是「官方主導興建的水圳」！",
                "猫霧捒圳與曹公圳 · 依課本第 130 頁整理"
              ],
              "note": "會考超級必考四大水圳口訣：八堡（施世榜・彰化・最大）、猫霧捒（張達京・臺中・原漢合作）、瑠公（郭錫瑠・臺北）、曹公（曹謹・高雄・官方主導）！",
              "sources": [
                "liugongCanalHistoric"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將清代臺灣四大水利工程與其對應的興建者、灌溉地區及關鍵特色精準配對",
            "rows": [
              [
                "c_babao",
                "八堡圳（康熙年間・1719 完工）"
              ],
              [
                "c_maowu",
                "猫霧捒圳（雍正年間）"
              ],
              [
                "c_liugong",
                "瑠公圳（乾隆年間・1760 完工）"
              ],
              [
                "c_caogong",
                "曹公圳（道光年間）"
              ]
            ],
            "options": [
              [
                "o_caogong",
                "鳳山知縣曹謹建於高雄地區，是清代少見由「官方主導」興建的水圳。"
              ],
              [
                "o_babao",
                "施世榜引濁水溪灌溉彰化平原，是清代「灌溉面積最大」的水圳。"
              ],
              [
                "o_maowu",
                "張達京建於臺中盆地，特色是「漢人與原住民合力開鑿並共享水源」。"
              ],
              [
                "o_liugong",
                "郭錫瑠父子引新店溪灌溉臺北盆地，是臺北地區最重要的灌溉渠道。"
              ]
            ],
            "answer": [
              "o_babao",
              "o_maowu",
              "o_liugong",
              "o_caogong"
            ],
            "hint": "八堡＝最大（彰化）；猫霧捒＝原漢合作（臺中）；瑠公＝臺北盆地；曹公＝官方知縣主導（高雄）！"
          },
          "seal": "第一枚時光碎片「四大水圳」到手！下一站走進臺南神農街與鹿港五福街，揭開「米糖換日用品」的兩岸貿易與行郊商業同盟！",
          "nextLabel": "前往神農街與鹿港追查行郊商貿"
        },
        {
          "id": "qw-hangjiao",
          "label": "追查兩岸米糖分工與行郊商業組織",
          "fragment": "行郊商盟",
          "year": "18 世紀",
          "place": "臺南神農街與彰化鹿港老街",
          "title": "開港前臺灣賣什麼到中國大陸、又買回什麼？商人為何組成「泉郊、廈郊、糖郊、布郊」？",
          "lead": "古色古香的臺南神農街燈火搖曳，清代這裡緊鄰五條港運河，正是府城貨品集散的核心商街！依序點選左側的兩岸區域分工、中央的鹿港老街與行郊目的，以及右側的兩類行郊命名規則。",
          "investigation": {
            "media": "waterwaysHangjiao",
            "alt": "臺南中西區清代五條港商業古街「神農街」木造街屋與紅燈籠實景照片。",
            "caption": "臺南神農街清代商業古街實景（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "qh-goods",
                "label": "米糖輸出換紡織藥材",
                "x": 20,
                "y": 54
              },
              {
                "clue": "qh-guild",
                "label": "鹿港老街與行郊目的",
                "x": 54,
                "y": 46
              },
              {
                "clue": "qh-names",
                "label": "按地點與按商品命名",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "qh-goods",
              "title": "左側商品結構｜臺灣盛產米、糖卻缺手工業，遂以米糖換取中國大陸紡織品、藥材等日用品",
              "excerpt": [
                "zh-Hant",
                "隨移民拓墾與水圳灌溉，臺灣稻米與蔗糖連年豐收，足以外銷至中國大陸；同時臺灣當時缺乏手工業，因此在臺商人便以稻米、蔗糖等農產品，換取中國大陸生產的紡織品、藥材、陶瓷等生活日用品，形成緊密的兩岸區域分工貿易！",
                "區域分工 · 依課本第 131 頁整理"
              ],
              "note": "切記分辨「開港前」與「開港後」的商品！開港前出口主力＝米、糖（銷中國大陸）；開港後出口主力＝茶、糖、樟腦（銷歐美日）！",
              "sources": [
                "lukangOldStreet"
              ]
            },
            {
              "id": "qh-guild",
              "title": "中央鹿港老街實景｜商人為「維護利益、避免惡性競爭」組成「行郊」商業公會",
              "excerpt": [
                "zh-Hant",
                "往來臺灣海峽的貿易商船風險高、競爭激烈，商人為了維護共同商業利益、協調價格與避免惡性競爭，紛紛聯合成立類似同業公會的商業組織——「行郊」！行郊不僅主導批發貿易，更出錢出力修橋造路、建廟防禦，成為清代港市最具影響力的地方領袖！",
                "行郊組織 · 依課本第 131 頁整理"
              ],
              "note": "點選下方彰化鹿港老街「三槐挺秀」古宅實景放大觀察：鹿港五福街（今中山路）曾是清代臺灣最長的商店街，正是當年行郊商船雲集的歷史縮影！",
              "image": {
                "media": "g7ul5Shennong",
                "alt": "彰化縣鹿港鎮清代古街紅磚門樓「三槐挺秀」歷史建築實景照片。",
                "caption": "彰化鹿港老街清代古宅街屋實景（Wikimedia Commons，CC BY-SA 3.0）"
              },
              "sources": [
                "lukangOldStreet"
              ]
            },
            {
              "id": "qh-names",
              "title": "右側兩類命名｜早期按「貿易地點」稱泉郊、廈郊；後按「同類商品」稱糖郊、布郊",
              "excerpt": [
                "zh-Hant",
                "行郊的名稱藏著商業演變的軌跡：① 早期成立的「郊」多以貿易對象地點命名：專門與泉州做生意的叫「泉郊」，與廈門大宗貿易的叫「廈郊」；② 隨著商業日益專業化，經營同類商品的商人也開始另組「糖郊」、「布郊」等行業行郊！",
                "充電站：泉郊廈郊 · 依課本第 131 頁整理"
              ],
              "note": "看到「泉郊、廈郊」就知道是依「貿易地點」分；看到「糖郊、布郊」就知道是依「經營商品」分！",
              "sources": [
                "lukangOldStreet"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "清代開港通商以前，臺南與鹿港的商人紛紛組織「泉郊、廈郊」與「糖郊、布郊」。關於「行郊」的成立目的與當時兩岸貿易內容，何者敘述最正確？",
            "options": [
              [
                "correct",
                "商人組行郊是為維護利益、避免惡性競爭；臺灣主要以稻米、蔗糖換取中國大陸的紡織品、藥材等日用品"
              ],
              [
                "wrong1",
                "行郊是西方國家在安平設立的貿易公司，專門進口鴉片並將臺灣烏龍茶外銷紐約"
              ],
              [
                "wrong2",
                "行郊由清朝皇帝派官兵直接經營，禁止民間商人將臺灣稻米與蔗糖賣往中國大陸"
              ]
            ],
            "answer": [
              "correct"
            ],
            "hint": "行郊＝臺灣本土商人為「維護利益、避免惡性競爭」所組！西方人開港後設立的才叫「洋行」！"
          },
          "seal": "第二枚時光碎片「行郊商盟」入手！最後一站串聯鹿耳門、鹿港與萬華艋舺，解讀「一府、二鹿、三艋舺」與鹿耳門的滄海桑田！",
          "nextLabel": "前往三大港市追查對渡與鹿耳門變遷"
        },
        {
          "id": "qw-ports",
          "label": "追查正口對渡、鹿耳門與一府二鹿三艋舺",
          "fragment": "一府二鹿",
          "year": "西元 1684–1823 年",
          "place": "臺南鹿耳門・彰化鹿港・萬華艋舺",
          "title": "清廷為何先只開鹿耳門對渡，後來卻陸續開鹿港、八里坌？「一府二鹿三艋舺」反映什麼趨勢？",
          "lead": "鹿港龍山寺長廊紅燈高掛，見證中部大港昔日的繁華歲月。依序點選左側的 1684 鹿耳門正口與滄海桑田、中央的萬華剝皮寮與「一府二鹿三艋舺」，以及右側的由南向北開發順序。",
          "investigation": {
            "media": "waterwaysPorts",
            "alt": "彰化鹿港龍山寺歷史木構紅磚長廊與紅燈籠實景照片，見證清代「二鹿」港市繁華歲月。",
            "caption": "彰化鹿港龍山寺歷史長廊實景（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "qp-luermen",
                "label": "1684 鹿耳門正口與 1823 淤積",
                "x": 20,
                "y": 54
              },
              {
                "clue": "qp-three",
                "label": "萬華剝皮寮與一府二鹿三艋舺",
                "x": 54,
                "y": 46
              },
              {
                "clue": "qp-north",
                "label": "由南向北的開發軸線",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "qp-luermen",
              "title": "左側鹿耳門故事｜1684 唯一對渡「正口」對廈門，1823 曾文溪改道淤平變「滄海桑田」",
              "excerpt": [
                "zh-Hant",
                "清廷納臺後為管控稅收與治安，1684 年最初僅開放臺南外海的鹿耳門為「正口」，與福建廈門對渡通航（因臺南早已具城鎮規模且官署齊聚）。然而西元 1823 年一場暴雨造成曾文溪潰堤改道，大量泥沙傾瀉填平台江內海，鹿耳門從昔日天險水道變為陸地（今臺南安南區），失去航運功能，成為「滄海桑田」的經典見證！",
                "課後閱讀 · 依課本第 131、135 頁整理"
              ],
              "note": "鹿耳門身兼兩大歷史名場面：1661 鄭成功趁漲潮登陸打敗荷蘭；1684 清廷指定為首座正口對渡港口，最終在 1823 因泥沙淤積走入歷史！",
              "sources": [
                "bopiliaoOldStreet"
              ]
            },
            {
              "id": "qp-three",
              "title": "中央剝皮寮實景｜陸續開放鹿港、八里坌對渡，造就「一府、二鹿、三艋舺」三大繁華港市",
              "excerpt": [
                "zh-Hant",
                "隨著中北部移民與貿易量激增，清廷陸續增開鹿港（今彰化鹿港，對福建蚶江）與八里坌（今新北八里，對五虎門）為對渡港口！商船穿梭帶動府城（臺南神農街）、鹿港（五福街）、艋舺（今臺北萬華剝皮寮一帶）三大市鎮相繼崛起，民間遂流傳「一府、二鹿、三艋舺」的諺語！",
                "對渡與三大港市 · 依課本第 131 頁整理"
              ],
              "note": "點選下方臺北萬華（昔日艋舺）剝皮寮清代紅磚老街實景放大觀察：淡水河岸的艋舺，正是清代北臺灣最早因河運商貿興起的大港市！",
              "image": {
                "media": "g7ul5Bopiliao",
                "alt": "臺北市萬華區（昔日艋舺）保存完整的清代紅磚騎樓「剝皮寮老街」實景照片。",
                "caption": "臺北萬華（艋舺）剝皮寮清代紅磚老街實景（Wikimedia Commons，CC BY 3.0）"
              },
              "sources": [
                "bopiliaoOldStreet"
              ]
            },
            {
              "id": "qp-north",
              "title": "右側歷史脈絡｜從府城→鹿港→艋舺，完整呼應臺灣由南往北的農商拓墾腳步",
              "excerpt": [
                "zh-Hant",
                "把水利與港市並排對照：1684 南臺灣鹿耳門先通航（一府）→ 1719 彰化八堡圳完工帶動中部米倉崛起，鹿港成大港（二鹿）→ 1760 臺北瑠公圳完工後北臺開發加速，八里坌與艋舺商市興盛（三艋舺）——每一座大城鎮的崛起，背後都有農業開發與航運港口的強大支撐！",
                "綜合推理 · 依課本第 129–131 頁整理"
              ],
              "note": "將清代前期農商開發由南往北的四個里程碑依序排好，就能拿下最後一枚時光碎片！",
              "sources": [
                "liugongCanalHistoric",
                "lukangOldStreet",
                "bopiliaoOldStreet"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "依時間先後與「由南往北」開發脈絡，排列清代開港前農商與港口發展的四個里程碑",
            "options": [
              [
                "m_liugong",
                "1760 年（乾隆）｜郭錫瑠父子完成瑠公圳，加速臺北盆地與北部艋舺商市興起"
              ],
              [
                "m_luermen",
                "1684 年（康熙）｜清廷指定臺南鹿耳門為正口與廈門對渡，帶動「一府」府城商貿"
              ],
              [
                "m_silted",
                "1823 年（道光）｜暴雨導致曾文溪潰堤改道，台江內海淤積使鹿耳門失去航運功能"
              ],
              [
                "m_babao",
                "1719 年（康熙）｜施世榜建成彰化八堡圳使中部米穀大增，奠定「二鹿」鹿港繁榮基礎"
              ]
            ],
            "answer": [
              "m_luermen",
              "m_babao",
              "m_liugong",
              "m_silted"
            ],
            "hint": "順序：1684 鹿耳門對渡 → 1719 八堡圳（中）→ 1760 瑠公圳（北）→ 1823 曾文溪改道淤平鹿耳門！"
          },
          "seal": "恭喜集齊〈合資築圳、行郊與一府二鹿三艋舺〉三枚時光碎片！整理證據寫下你的結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：清代開港通商之前，移民如何透過拓墾與四大水利建設發展農業？這又如何進一步帶動兩岸「行郊」貿易與「一府、二鹿、三艋舺」的崛起？",
        "example": "18 世紀閩粵移民為謀生來臺，向原住民承租土地或向官府申請墾照並多採合資方式由南往北、由西至東拓墾。為穩定水稻灌溉，民間與官方相繼修築四大名圳：康熙施世榜「八堡圳」（彰化平原，灌溉面積最大）、雍正張達京「猫霧捒圳」（臺中盆地，原漢合作共享水源）、乾隆郭錫瑠父子「瑠公圳」（臺北盆地）與道光曹謹「曹公圳」（高雄，官方主導），使稻米與蔗糖連年豐收。因臺灣缺乏手工業，商人以米、糖換取中國大陸紡織品、藥材等日用品，並為維護利益、避免惡性競爭組織「行郊」（早期依地點分泉郊、廈郊，後依商品分糖郊、布郊）。航運上清廷先於 1684 年開放臺南鹿耳門與廈門正口對渡，隨開發北移陸續開放鹿港與八里坌，造就「一府（臺南神農街）、二鹿（鹿港五福街）、三艋舺（萬華剝皮寮）」的繁盛榮景，真實呈現臺灣由南向北的開發軌跡。",
        "sources": [
          "liugongCanalHistoric",
          "lukangOldStreet",
          "bopiliaoOldStreet"
        ]
      }
    },
    {
      "event": "tea-port",
      "kicker": "七年級上學期・第 5 課｜5-3 開港後的變遷・學習活動〈李春生〉",
      "sourceIntro": "七年級臺灣史（七上第 5 課 5-3 與學習活動）｜1860 年代開港通商後的臺灣經濟劇變：19 世紀中期清帝國敗於英法聯軍被迫簽約，開放淡水、雞籠（基隆）、安平、打狗（高雄）為通商口岸。西方商人設「洋行」（如安平英商德記洋行）憑資金與運輸優勢主導進出口，主要進口鴉片、紡織品，主要出口茶、糖、樟腦至日本、東南亞與歐美。茶產於北部、淡水出口、為開港後最大宗輸出品；糖產於南部、安平與打狗出口、外銷歷史最悠久；樟腦產於中北部山區腦寮（刨削樟木加熱結晶，漢人搭隘寮防備原住民）、由淡水出口歐美、產量曾居世界第一。1878 年起臺灣進出口出現「貿易出超」（出口值大於進口值）。買辦李春生精通英語，協助英商陶德（John Dodd）引進福建安溪茶苗輔導淡水農民種植，推動「臺灣烏龍茶（Formosa Oolong Tea）」遠銷紐約大受歡迎，帶動大稻埕成為茶葉加工集散重鎮，並促使深坑、大溪、關西、大湖、東勢、集集等中北部近山市鎮興起，使全臺經濟重心由南部轉移至北部。",
      "title": "開港通商、茶糖樟腦與大稻埕",
      "checked": "2026-12-11",
      "film": [
        "teaportVideo",
        "teaportPoster",
        "teaportTranscript"
      ],
      "filmCaption": "35mm 電影實拍情境重建 · Callirrhoe 臺灣華語旁白 · 繁中字幕",
      "subtitle": "1860 年代開港四口岸後，洋行如何改寫臺灣貿易？茶、糖、樟腦與李春生又如何讓經濟重心從南部北移至大稻埕？",
      "era": "西元 1860–1895 年",
      "scene": "西元 1860–1895 年｜淡水・雞籠・安平・打狗與臺北大稻埕",
      "opening": "1860 年代一場發生在中國大陸的英法聯軍之役，卻徹底改變了臺灣的命運！清廷戰敗被迫開放淡水、雞籠、安平、打狗四座通商口岸，紅磚白牆的外國洋行進駐港口，傳統行郊逐漸讓位。從此臺灣賣向世界的不再只是運往中國大陸的米糖，而是遠銷歐美日的三大黃金商品——茶、糖、樟腦！為何臺灣從 1878 年起竟呈現「貿易出超」？廈門出身的買辦李春生與英商陶德又如何讓大稻埕一躍成為全臺經濟新霸主？啟動三個座標，解鎖晚清臺灣接軌世界的商業密碼！",
      "bridge": "完整融合七上第 5 課 5-3〈開港後的變遷〉、出口值與進出口統計圖（圖 2-5-12）以及學習活動〈臺灣烏龍茶重要的推手——李春生〉！",
      "method": "判讀 1868–1895 出口數據圖表、安平德記洋行、北部茶園與迪化街商屋，分析外銷產業如何重塑區域發展重心",
      "insight": "1860 年代清廷敗於英法聯軍簽約，被迫開放淡水、雞籠（基隆）、安平、打狗（高雄）四通商口岸，臺灣經濟從「兩岸分工」大幅轉向「全球市場」。西方商人在口岸設立「洋行」（如安平英商德記洋行），憑資金與汽輪航運優勢主導進出口：主要進口「鴉片、紡織品」，主要出口「茶、糖、樟腦」銷往日本、東南亞與歐美。三大外銷商品各具特色：① 茶葉（北部丘陵產、淡水出口，開港後最大宗出口商品）；② 蔗糖（南部平原產、安平與打狗出口，外銷歷史最悠久）；③ 樟腦（中北部山區腦寮刨削樟木加熱結晶，漢人搭隘寮防備原住民，淡水出口歐美，產量曾居世界第一）。龐大的茶、糖、樟腦外銷使臺灣自 1878 年起出口值持續大於進口值，呈現「貿易出超」！特別在北臺灣，精通英語的買辦李春生協助英商陶德（John Dodd）引進福建安溪茶苗輔導淡水農民種植，推動「臺灣烏龍茶」遠銷紐約大受歡迎，直接帶動淡水河岸的大稻埕成為茶葉加工集散重鎮，同時促使深坑、大溪、關西、大湖、東勢、集集等中北部近山市鎮興起，臺灣的經濟重心從此由南部正式轉移到北部！",
      "cue": "第一站先回到 1860 年代開港後的打狗與安平口岸，拆解英法聯軍條約、洋行崛起與進出口結構劇變！",
      "steps": [
        {
          "id": "tp-ports",
          "label": "追查英法聯軍開港四口岸與洋行崛起",
          "fragment": "開港洋行",
          "year": "1860 年代",
          "place": "淡水・雞籠・安平・打狗",
          "title": "臺灣四座港口為何在 1860 年代被迫開放？外國「洋行」進駐後帶來什麼進出口大洗牌？",
          "lead": "俯瞰高雄打狗港的紅磚圓拱洋樓，正是開港後西方領事與洋商活躍的歷史見證！依序點選左側的英法聯軍與四口岸、中央的安平德記洋行實景，以及右側的進出口商品大翻轉。",
          "investigation": {
            "media": "teaportPorts",
            "alt": "高雄旗津與鼓山畔的清末紅磚圓拱歷史古蹟「打狗英國領事館」實景照片。",
            "caption": "高雄打狗英國領事館官邸古蹟實景（Wikimedia Commons，CC BY 4.0）",
            "points": [
              {
                "clue": "tpp-four",
                "label": "英法聯軍與開港四口岸",
                "x": 20,
                "y": 54
              },
              {
                "clue": "tpp-tait",
                "label": "安平英商德記洋行",
                "x": 54,
                "y": 46
              },
              {
                "clue": "tpp-shift",
                "label": "鴉片紡織品 vs 茶糖樟腦",
                "x": 82,
                "y": 60
              }
            ]
          },
          "clues": [
            {
              "id": "tpp-four",
              "title": "左側條約背景｜19 世紀中期清廷敗於英法聯軍，被迫開放淡水、雞籠、安平、打狗四港",
              "excerpt": [
                "zh-Hant",
                "19 世紀中期（1860 年代）清帝國敗於英法聯軍被迫簽約，臺灣從過去僅與中國大陸對渡，一口氣開放北部的淡水、雞籠（今基隆）與南部的安平、打狗（今高雄）四處通商口岸，正式捲入全球海洋貿易網絡！",
                "開港背景 · 依課本第 132 頁整理"
              ],
              "note": "記住四口岸南北成雙：北＝淡水＋雞籠（基隆）；南＝安平＋打狗（高雄）！",
              "sources": [
                "taitMerchantHouse"
              ]
            },
            {
              "id": "tpp-tait",
              "title": "中央德記洋行實景｜西方商人設「洋行」，憑資金與航運優勢主導臺灣進出口貿易",
              "excerpt": [
                "zh-Hant",
                "開港通商後，西方外商紛紛在港口設立「洋行」（例如英國商人在臺南安平建立的德記洋行）。憑藉雄厚資本與近代蒸汽輪船運輸優勢，洋行迅速取代傳統行郊，成為主導臺灣對外貿易的新霸主！",
                "洋行崛起 · 依課本第 132 頁整理"
              ],
              "note": "點選下方臺南安平「原英商德記洋行」潔白拱廊古蹟實景放大細看：這是臺灣保存最完整的清末洋行建築之一！",
              "image": {
                "media": "g7ul5Tait",
                "alt": "臺南安平歷史古蹟「原英商德記洋行」白色圓拱洋樓實景照片。",
                "caption": "臺南安平「原英商德記洋行」古蹟實景（Wikimedia Commons，CC BY 2.0）"
              },
              "sources": [
                "taitMerchantHouse"
              ]
            },
            {
              "id": "tpp-shift",
              "title": "右側商品劇變｜主要進口改為鴉片與紡織品，出口改為茶、糖、樟腦遠銷歐美日",
              "excerpt": [
                "zh-Hant",
                "開港後臺灣的貿易對象不再侷限於中國大陸，商品結構也徹底洗牌：主要進口商品為鴉片與紡織品，主要出口商品則為茶、糖、樟腦，大批銷往日本、東南亞與歐美各地！",
                "進出口商品 · 依課本第 132 頁整理"
              ],
              "note": "超常考前後對照：開港前＝行郊主導、出口米糖換日用品；開港後＝洋行主導、進口鴉片紡織品、出口茶糖樟腦！",
              "sources": [
                "taitMerchantHouse"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "1860 年代臺灣因清廷敗於英法聯軍被迫開港通商後，下列哪一組描述最能精準呈現開港後的貿易新貌？",
            "options": [
              [
                "after_open",
                "開放淡水、雞籠、安平、打狗四口岸；西方「洋行」主導貿易，主要進口鴉片與紡織品、出口茶糖樟腦銷往歐美日"
              ],
              [
                "before_open",
                "僅開放鹿耳門與廈門對渡；本土「行郊」主導貿易，只以稻米和鹿皮換取中國大陸中藥材"
              ],
              [
                "closed",
                "外國船隻遭全面驅離，臺灣改由荷蘭聯合東印度公司獨占蔗糖與青花瓷轉運"
              ]
            ],
            "answer": [
              "after_open"
            ],
            "hint": "抓住開港四大關鍵：四口岸（淡雞安打）、洋行主導、進口鴉片紡織品、出口茶糖樟腦！"
          },
          "seal": "第一枚時光碎片「開港洋行」入手！下一站走進北部層疊茶園與 1871 打狗港老照片，用統計圖拆解茶、糖、樟腦三寶與 1878 年起的貿易出超奇蹟！",
          "nextLabel": "前往產區解讀茶糖樟腦與貿易出超"
        },
        {
          "id": "tp-exports",
          "label": "解密茶、糖、樟腦三寶與 1878 貿易出超",
          "fragment": "出超三寶",
          "year": "西元 1868–1895 年",
          "place": "北部丘陵茶園・山區腦寮與打狗港",
          "title": "茶、糖、樟腦各自產在哪裡、從哪座港出口？為何 1878 年起臺灣進出口出現「出超」？",
          "lead": "層層疊疊的北臺灣丘陵茶園在山霧間延伸，昔日山區更散落著提煉樟腦的腦寮與防備原住民的隘寮。依序點選左側的茶糖樟腦三強對照、中央的 1871 打狗港實景與 1878 出超統計，以及右側的山區腦寮與原漢衝突。",
          "investigation": {
            "media": "teaportExports",
            "alt": "臺灣北部丘陵層層翠綠茶園景觀實景照片，展現清末臺灣烏龍茶外銷的地理產區特色。",
            "caption": "臺灣北部丘陵茶園實景（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "tpe-three",
                "label": "茶、糖、樟腦產地與出口港",
                "x": 20,
                "y": 54
              },
              {
                "clue": "tpe-surplus",
                "label": "1871 打狗港與 1878 貿易出超",
                "x": 54,
                "y": 46
              },
              {
                "clue": "tpe-camphor",
                "label": "山區腦寮、隘寮與原漢衝突",
                "x": 82,
                "y": 60
              }
            ]
          },
          "clues": [
            {
              "id": "tpe-three",
              "title": "左側三寶排行榜｜茶（北・淡水・最大宗）、糖（南・安平打狗・最悠久）、樟腦（中北・淡水・世界第一）",
              "excerpt": [
                "zh-Hant",
                "對照課本 1868–1893 年出口總值比較圖（課本第 132 頁想一想）：\n① 茶葉（總值第一名）：產於臺灣北部丘陵，由淡水出口，為開港後最大宗輸出品！\n② 蔗糖（總值第二名）：產於臺灣南部平原，由安平、打狗出口，除了銷往中國大陸更擴及國際，是外銷歷史最悠久的商品！\n③ 樟腦：產於臺灣中、北部山區，由淡水出口至歐美（工業化學原料），產量曾居世界第一！",
                "茶糖樟腦比較 · 依課本第 132 頁整理"
              ],
              "note": "看折線圖一眼秒殺考題：曲線最高＝茶葉（北部、最大宗）；曲線居次＝糖（南部、最悠久）；曲線第三但稱霸全球＝樟腦（中北部、世界第一）！",
              "sources": [
                "takowBambooBoats1871"
              ]
            },
            {
              "id": "tpe-surplus",
              "title": "中央 1871 打狗港老照片｜外銷大幅成長，1878 年起出口值超越進口值呈「貿易出超」",
              "excerpt": [
                "zh-Hant",
                "觀察課本 1868–1895 年臺灣進出口值統計圖（圖 2-5-12）：雖然開港初期進口鴉片耗費不少白銀，但隨著茶葉、糖與樟腦外銷暴增，自 1878 年起臺灣的出口總值開始大於進口總值，呈現長期「貿易出超（順差）」，展現晚清臺灣驚人的外貿賺匯實力！",
                "貿易出超 · 依課本第 133 頁整理"
              ],
              "note": "點選下方 1871 年約翰・湯姆生實拍的打狗（高雄）海面竹筏航運老照片：19 世紀末打狗砂糖倉庫堆滿糖包，正是南部外銷重鎮的真實面貌！",
              "image": {
                "media": "g7ul5Camphorsugar",
                "alt": "1871 年英國攝影師約翰・湯姆生拍攝之臺灣打狗（高雄）海岸竹筏帆船真實歷史照片。",
                "caption": "1871 年約翰・湯姆生拍攝之打狗港竹筏老照片（Wikimedia Commons / Wellcome，CC BY 4.0）"
              },
              "sources": [
                "takowBambooBoats1871"
              ]
            },
            {
              "id": "tpe-camphor",
              "title": "右側山區腦寮與隘寮｜入山刨削樟木提煉腦砂，漢人搭「隘寮」防禦引發原漢衝突",
              "excerpt": [
                "zh-Hant",
                "樟腦必須深入中北部樟樹山區搭建「腦寮」，刨削樟木加熱蒸餾結晶成「腦砂」再運下山。但山區原是原住民族的傳統領域，漢人入山採腦往往搭建「隘寮」配置武裝防備原住民攻擊，也造成晚清近山地區原漢衝突加劇（課本第 129 頁示意圖）！",
                "山區開發 · 依課本第 129、133 頁整理"
              ],
              "note": "看懂經濟繁榮的另一面：茶園與腦寮帶動中北部近山開發與城鎮興起，同時也一步步壓縮了原住民的山林家園！",
              "sources": [
                "takowBambooBoats1871"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將清末開港通商後的「臺灣三寶」外銷商品，與其主要產區、出口港及歷史特色精準配對",
            "rows": [
              [
                "e_tea",
                "茶葉（臺灣烏龍茶）"
              ],
              [
                "e_sugar",
                "蔗糖（砂糖）"
              ],
              [
                "e_camphor",
                "樟腦（腦砂結晶）"
              ]
            ],
            "options": [
              [
                "o_camphor",
                "產於中、北部山區腦寮並須設隘寮防備原住民，由淡水出口歐美，產量曾居世界第一。"
              ],
              [
                "o_tea",
                "產於臺灣北部丘陵，經大稻埕加工並由淡水出口，是開港後總值「最大宗」的輸出品。"
              ],
              [
                "o_sugar",
                "產於臺灣南部平原，由安平與打狗倉庫出口，是臺灣「外銷歷史最悠久」的商品。"
              ]
            ],
            "answer": [
              "o_tea",
              "o_sugar",
              "o_camphor"
            ],
            "hint": "茶＝北部・淡水・最大宗；糖＝南部・安平打狗・最悠久；樟腦＝中北山區・淡水・曾居世界第一！"
          },
          "seal": "第二枚時光碎片「出超三寶」到手！最後一站走進繁華的大稻埕迪化街，追查「臺灣烏龍茶之父」陶德與買辦李春生如何推動全臺經濟重心大北移！",
          "nextLabel": "前往大稻埕解密李春生與經濟重心北移"
        },
        {
          "id": "tp-lichunsheng",
          "label": "追查陶德、李春生與北臺灣經濟重心崛起",
          "fragment": "大稻北移",
          "year": "西元 1865–1890 年代",
          "place": "臺北大稻埕與中北部近山市鎮",
          "title": "買辦李春生與英商陶德如何打響「Formosa Oolong Tea」？為何全臺經濟重心從南部轉移到北部？",
          "lead": "雕飾華麗的大稻埕迪化街牌樓下，昔日滿街都是挑選烏龍茶的女工與裝箱上船的搬運工！依序點選左側的李春生與英商陶德、中央的大稻埕歷史街屋實景，以及右側的近山市鎮與經濟重心北移。",
          "investigation": {
            "media": "teaportLichunsheng",
            "alt": "臺北大稻埕迪化街華麗雕飾牌樓歷史街屋立面實景照片，見證晚清茶商與洋行雲集的繁華。",
            "caption": "臺北大稻埕迪化街歷史街屋實景（Wikimedia Commons，CC BY 4.0）",
            "points": [
              {
                "clue": "tl-dodd",
                "label": "買辦李春生與英商陶德",
                "x": 20,
                "y": 54
              },
              {
                "clue": "tl-dadao",
                "label": "大稻埕茶葉加工集散地",
                "x": 54,
                "y": 46
              },
              {
                "clue": "tl-north",
                "label": "近山市鎮崛起與重心北移",
                "x": 82,
                "y": 60
              }
            ]
          },
          "clues": [
            {
              "id": "tl-dodd",
              "title": "左側關鍵人物｜買辦「李春生」助英商「陶德」引進安溪茶苗，臺灣烏龍茶風靡紐約！",
              "excerpt": [
                "zh-Hant",
                "李春生（1838–1924）出身福建廈門，因精通英語、熟悉洋務而受聘為洋行「買辦」（仲介外商與本地商品買賣）。他協助英國商人陶德（John Dodd）從福建安溪引進茶苗、輔導淡水一帶農民種植並建立製茶業，將「臺灣烏龍茶（Formosa Oolong Tea）」由淡水出口遠銷美國紐約大受歡迎，使他致富並贏得「番勢李仔春」美譽，日後更出資協助劉銘傳修築臺北城與鐵路！",
                "學習活動 · 依課本第 134 頁整理"
              ],
              "note": "看懂李春生致富密碼：他不是靠傳統行郊，而是扮演精通外語與商務的洋行買辦，串起農村茶農、大稻埕加工與歐美外銷市場！",
              "sources": [
                "dadaochengHistoric"
              ]
            },
            {
              "id": "tl-dadao",
              "title": "中央大稻埕實景｜茶葉加工與集散重鎮，淡水河口接軌全球市場取代艋舺",
              "excerpt": [
                "zh-Hant",
                "隨著烏龍茶出口暴增，淡水河畔的大稻埕迅速崛起成為茶葉精製、揀選、包裝與洋行聚集的商業重鎮，提供大量揀茶女工與搬運就業機會，不僅躍升北臺灣核心商圈，更透過淡水河航運把茶箱直運淡水港登上遠洋商船！",
                "大稻埕興盛 · 依課本第 133–134 頁整理"
              ],
              "note": "點選下方臺北大稻埕迪化街歷史洋樓商行實景放大觀察：每一塊華麗雕花磚牆，背後都是 19 世紀末臺灣茶葉外銷滾滾而來的白銀！",
              "image": {
                "media": "g7ul5Dadaocheng",
                "alt": "臺北大稻埕迪化街清末洋樓式紅磚雕花商業街屋實景照片。",
                "caption": "臺北大稻埕迪化街歷史商屋實景（Wikimedia Commons，CC0）"
              },
              "sources": [
                "dadaochengHistoric"
              ]
            },
            {
              "id": "tl-north",
              "title": "右側空間大洗牌｜深坑、大溪、關西、大湖、東勢、集集興起，全臺經濟重心由南移北！",
              "excerpt": [
                "zh-Hant",
                "由於最賺錢的茶葉與樟腦兩大出口明星都集中在臺灣中、北部，連帶催生鄰近茶區與腦區的近山市鎮（如深坑、大溪、關西、大湖、東勢、集集）蓬勃發展，徹底改寫過去「南重北輕」的格局——臺灣的經濟重心正式由南部轉移至北部，與晚清設臺北府、建省政治重心北移相互呼應！",
                "北部崛起 · 依課本第 133–134 頁整理"
              ],
              "note": "雙重重心北移串聯完成！政治上（第 4 課）：臺北府與建省；經濟上（第 5 課）：茶與樟腦帶動大稻埕與北部崛起！",
              "sources": [
                "dadaochengHistoric"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "根據李春生協助英商陶德引進福建安溪茶苗並將臺灣烏龍茶遠銷紐約的史實，這段發展對清末臺灣的商業模式與空間格局帶來哪一項最關鍵的轉變？",
            "options": [
              [
                "north_shift",
                "買辦協助洋行仲介外銷，帶動大稻埕與中北部近山市鎮繁榮，使臺灣經濟重心由南部轉移至北部"
              ],
              [
                "south_stay",
                "行郊重新壟斷全臺茶葉外銷，使「一府二鹿三艋舺」更加鞏固且經濟重心永久停留在臺南"
              ],
              [
                "no_export",
                "因進口鴉片過多，臺灣直到 1895 年始終處於嚴重入超，北部山區無人前往開發"
              ]
            ],
            "answer": [
              "north_shift"
            ],
            "hint": "關鍵三連環：買辦＋洋行 → 大稻埕與近山市鎮崛起 → 臺灣經濟重心「由南往北移」！"
          },
          "seal": "恭喜集齊〈開港通商、茶糖樟腦與大稻埕〉三枚時光碎片，完整通關七上第 5 課！整理證據寫下你的結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：1860 年代開港通商後，臺灣的貿易主導者、主要進出口商品與區域經濟重心分別發生了哪些重大變遷？李春生與大稻埕在其中扮演什麼角色？",
        "example": "1860 年代清廷敗於英法聯軍被迫開放淡水、雞籠、安平、打狗四處通商口岸後，臺灣經濟由過去「行郊主導、對中國大陸出口米糖」轉為接入全球市場：外國商人在口岸設立「洋行」（如安平德記洋行），憑資金與航運優勢主導貿易，主要進口鴉片與紡織品，主要出口茶、糖、樟腦銷往日本、東南亞與歐美。其中茶葉產於北部、由淡水出口，為開港後最大宗出口商品；蔗糖產於南部、由安平打狗出口，外銷歷史最悠久；樟腦產於中北部山區腦寮、由淡水出口，產量曾居世界第一。龐大外銷使臺灣自 1878 年起呈現出口大於進口的「貿易出超」。在北臺灣，精通英語的買辦李春生協助英商陶德引進福建安溪茶苗輔導農民種植，成功將「臺灣烏龍茶」遠銷紐約，不僅讓淡水河畔的大稻埕躍升為茶葉加工與集散重鎮，也帶動深坑、大溪、關西、大湖、東勢、集集等近山市鎮興起，最終促使清末臺灣的經濟重心正式由南部轉移至北部。",
        "sources": [
          "taitMerchantHouse",
          "takowBambooBoats1871",
          "dadaochengHistoric"
        ]
      }
    },
    {
      "event": "longshan",
      "kicker": "七年級上學期・第 6 課｜6-1 變動的移民社會・6-2 西方文化的再傳入",
      "sourceIntro": "七年級臺灣史（七上第 6 課 6-1、6-2、學習活動與課後閱讀）｜清代移民社會衝突、在地化與西方傳教醫教：早期漢人移民主要為福建泉漳「閩南人」與閩西粵東「客家人」，同鄉聚居並因爭水、田地、商業碼頭引發「械鬥」（閩粵械鬥、漳泉械鬥、艋舺頂下郊拚，鹿港設「隘門」防禦）；因吏治腐敗、男女失衡與秘密會黨盛行引發反抗官府「民變」（「三年一小反，五年一大亂」：1721 朱一貴、1786 林爽文規模最大／赤崁樓乾隆紀功碑、1862 戴潮春歷時三年多最久／八卦會／霧峰林家／雲林北港義民廟；1888 施九緞清丈土地暴動屬民變）。隨著定居與經濟穩定，移民社會走向在地化：信仰由原鄉守護神（漳州開漳聖王、潮州三山國王、泉州觀音／保生大帝及無主孤魂「有應公廟」）發展為跨祖籍共同信仰（媽祖、王爺、土地公）；宗族由不具血緣同姓「唐山祖」轉向具血緣修族譜建祠堂祭祀來臺祖先的「開臺祖」；科舉文風漸盛、舉人進士大增（新竹「開臺進士」鄭用錫進士第）。開港後基督教長老教會以醫療教育傳教：南馬雅各（1865 臺南府城看西街醫館／今新樓醫院前身、太平境教會）與北馬偕（1872 淡水學閩南語、免費拔牙治瘧疾、偕醫館於清法戰爭救治傷兵、1882 理學堂大書院／牛津學堂與淡水女學堂）。",
      "title": "械鬥、民變、宗族信仰與洋教醫療",
      "checked": "2026-12-14",
      "film": [
        "longshanVideo",
        "longshanPoster",
        "longshanTranscript"
      ],
      "filmCaption": "35mm 電影實拍情境重建 · Callirrhoe 臺灣華語旁白 · 繁中字幕",
      "subtitle": "清代臺灣為何流傳「三年一小反，五年一大亂」？移民社會又如何透過信仰、開臺祖、科舉與西方醫教走向新生？",
      "era": "西元 1721–1888 年",
      "scene": "西元 1721–1888 年｜臺北艋舺・彰化鹿港・臺南赤崁樓・新竹與淡水",
      "opening": "清代初期的臺灣，是一座既充滿機會又動盪不安的移民社會：來自福建泉州、漳州的閩南人與閩西、粵東的客家人同鄉聚居，爭水爭地爭碼頭動輒引發分類械鬥，貪官污吏更引爆朱一貴、林爽文、戴潮春三大民變！然而走過衝突，移民們如何從祭拜原鄉神與唐山祖，一步步走向跨族群共祀媽祖與開臺祖、誕生開臺進士鄭用錫？1860 年代開港後，馬雅各與馬偕又如何靠一把拔牙鉗與西式醫院走進臺灣人心裡？啟動三個座標，親身走讀清代社會的蛻變！",
      "bridge": "完整涵蓋七上第 6 課 6-1〈變動的移民社會〉、6-2〈西方文化的再傳入〉、學習活動〈上帝的僕役——馬偕〉與課後閱讀〈戴潮春事件〉！",
      "method": "運用赤崁樓贔屭碑、鹿港隘門、新竹進士第與 1880 年代馬偕師生合照等一手古蹟照片，辨別「械鬥 vs 民變」及社會在地化證據",
      "insight": "清代漢人移民主要來自福建泉漳（閩南人）與閩西粵東（客家人），初期常同鄉聚居。社會動盪可分兩類：①「械鬥」（民間同鄉／同姓族群間因爭奪水源、田地、商業碼頭利益的集體武鬥，如閩粵械鬥、漳泉械鬥、艋舺泉州頂下郊拚，鹿港遂築「隘門」防禦）；②「民變」（因吏治不良、男女失衡與秘密會黨盛行引發的反抗官府事件，「三年一小反，五年一大亂」：1721 朱一貴、1786 規模最大的林爽文、1862 歷時三年多最久的戴潮春八卦會事件——霧峰林家主力遠赴大陸平亂致拖延三年多，北港義民廟即祭祀助官戰死地方人士；1888 施九緞反對草率清丈土地亦屬民變）。隨著定居與經濟穩定，移民社會逐步「在地化（土著化）」：信仰從原鄉守護神（開漳聖王、三山國王、觀音）及無主孤魂「有應公廟」，擴展為跨祖籍共同信仰（媽祖、王爺、土地公）；宗族從凝聚不一定有血緣的同姓「唐山祖」，轉向具血緣、修族譜建祠堂祭祀來臺祖先的「開臺祖」；文教日興使舉人進士人數大增（如新竹「開臺進士」鄭用錫進士第）。1860 年代開港後西方文化再傳入，基督教長老教會以醫療與教育傳教：南有馬雅各（1865 臺南府城看西街醫館即今新樓醫院前身、太平境教會），北有馬偕（1872 淡水學閩南語、免費拔牙治瘧疾、偕醫館在清法戰爭救治傷兵、1882 理學堂大書院／牛津學堂與淡水女學堂），深刻開啟臺灣近代醫療與教育。",
      "cue": "第一站先來到臺南赤崁樓乾隆紀功碑與鹿港隘門，拆解清代「分類械鬥」與「三大民變」的本質差別！",
      "steps": [
        {
          "id": "ls-conflict",
          "label": "追查閩粵漳泉械鬥與清代三大民變",
          "fragment": "隘門紀功",
          "year": "西元 1721–1888 年",
          "place": "臺南赤崁樓・彰化鹿港與雲林北港",
          "title": "「械鬥」和「民變」怎麼一眼分辨？朱一貴、林爽文與戴潮春三大民變又各自創下什麼紀錄？",
          "lead": "夜色中臺南赤崁樓前九座贔屭馱負著乾隆皇帝紀念平定林爽文事件的紀功碑，彷彿仍迴盪著 18 世紀的戰鼓。依序點選左側的鹿港隘門與分類械鬥、中央的三大民變與赤崁樓石碑，以及右側的課本「想一想」實戰判別。",
          "investigation": {
            "media": "longshanConflict",
            "alt": "臺南赤崁樓前乾隆皇帝為紀念平定林爽文事件所頒賜之九座贔屭御製紀功石碑實景照片。",
            "caption": "臺南赤崁樓乾隆平定林爽文事件紀功碑實景（Wikimedia Commons，CC BY 3.0）",
            "points": [
              {
                "clue": "lc-feud",
                "label": "鹿港隘門與閩粵漳泉械鬥",
                "x": 20,
                "y": 54
              },
              {
                "clue": "lc-rebel",
                "label": "朱一貴・林爽文・戴潮春",
                "x": 54,
                "y": 46
              },
              {
                "clue": "lc-diff",
                "label": "頂下郊拚 vs 施九緞判別",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "lc-feud",
              "title": "左側鹿港隘門實景｜同鄉為爭水、爭地、爭碼頭爆發「械鬥」，鹿港建隘門自保",
              "excerpt": [
                "zh-Hant",
                "清代漢人移民主要為福建泉漳的閩南人與閩西粵東的客家人。隨著拓墾接觸頻繁，彼此常為了爭奪水源、田地與商業利益，各自糾集同祖籍或同姓群眾展開集體武力衝突，稱為「械鬥」，其中最頻繁的是閩粵械鬥與漳泉械鬥！彰化鹿港歷經多次械鬥，商人與士紳更在巷口修築「隘門」以防禦保衛地方安全！",
                "分類械鬥 · 依課本第 138 頁整理"
              ],
              "note": "點選下方彰化鹿港「門迎後車」紅磚隘門實景放大觀察：厚實磚門與門楣橫額，正是清代社會族群緊張與街區自衛的實體證據！",
              "image": {
                "media": "g7ul6Aimen",
                "alt": "彰化縣鹿港鎮清代為防禦械鬥與盜匪所建的紅磚「隘門（門迎後車）」古蹟實景照片。",
                "caption": "彰化鹿港「門迎後車」清代隘門實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "lukangAimenGate"
              ]
            },
            {
              "id": "lc-rebel",
              "title": "中央三大民變｜官逼民反「三年一小反，五年一大亂」：1721 朱一貴、1786 林爽文、1862 戴潮春",
              "excerpt": [
                "zh-Hant",
                "由於官吏貪汙腐敗、男女失衡與秘密會黨盛行，反抗官府的「民變」頻傳：\n① 1721 朱一貴事件（康熙末）：起於南臺灣，平定後雍正增設彰化縣與淡水廳。\n② 1786 林爽文事件（乾隆末）：天地會起事，清廷動員十餘萬大軍平定，是清代規模最大的民變，乾隆賜建赤崁樓紀功碑並改諸羅為嘉義。\n③ 1862 戴潮春事件（同治初）：臺中北屯富家子弟戴潮春因官府清剿八卦會被推舉起事，因霧峰林家主力外調大陸平亂、清軍兵力不足，費時三年多（1862–1865）才平定，是清代歷時最久的民變，雲林北港義民廟即祭祀助官戰死者！",
                "三大民變 · 依課本第 136、139、145 頁整理"
              ],
              "note": "三大民變紀錄口訣：朱一貴（最早、1721）→ 林爽文（規模最大、1786）→ 戴潮春（歷時最久三年多、1862）！",
              "sources": [
                "lukangAimenGate"
              ]
            },
            {
              "id": "lc-diff",
              "title": "右側實戰判別｜「對抗民間他群＝械鬥（如頂下郊拚）；反抗官府＝民變（如施九緞）」",
              "excerpt": [
                "zh-Hant",
                "檢驗課本第 139 頁「想一想」兩則真實案例：\n• 資料一（艋舺頂下郊拚）：泉州同安人組成的下郊與三邑人組成的頂郊，為爭奪艋舺碼頭商業利益爆發激烈武鬥 → 屬於民間群體間爭利的「械鬥」！\n• 資料二（1888 施九緞事件）：因官方急於清丈土地草率引發士紳包圍縣城抗議演變為暴動 → 屬於人民反抗官府的「民變」！",
                "想一想判別 · 依課本第 139 頁整理"
              ],
              "note": "一秒辨別絕不失分：看衝突對象！民對民爭地爭水爭碼頭＝械鬥；民反抗官府暴政＝民變！",
              "sources": [
                "lukangAimenGate"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將清代臺灣的四起重大社會衝突事件，與其正確性質（械鬥或民變）及歷史紀錄配對",
            "rows": [
              [
                "r_topdown",
                "19 世紀艋舺泉州三邑「頂郊」與同安「下郊」為爭碼頭利益爆發武鬥"
              ],
              [
                "r_shijiuduan",
                "1888 年地方士紳施九緞因不滿官方清丈土地草率，率眾包圍縣城"
              ],
              [
                "r_lin",
                "1786 年天地會林爽文起事，清廷動員十餘萬大軍平定並立赤崁樓紀功碑"
              ],
              [
                "r_dai",
                "1862 年臺中八卦會戴潮春起事，因清廷兵力不足拖延至 1865 年才平定"
              ]
            ],
            "options": [
              [
                "o_dai",
                "民變｜清帝國時期「歷時最久（三年多）」的抗官事件。"
              ],
              [
                "o_feud",
                "械鬥｜民間同籍或商業群體間爭奪利益所引發的集體衝突。"
              ],
              [
                "o_lin",
                "民變｜清帝國時期「規模最大」的抗官事件，事後改諸羅縣為嘉義縣。"
              ],
              [
                "o_shi",
                "民變｜針對清廷官府行政措施（清丈土地）不滿所引發的反抗官府事件。"
              ]
            ],
            "answer": [
              "o_feud",
              "o_shi",
              "o_lin",
              "o_dai"
            ],
            "hint": "頂下郊拚＝民對民（械鬥）；施九緞＝反官府（民變）；林爽文＝規模最大；戴潮春＝歷時最久！"
          },
          "seal": "第一枚時光碎片「隘門紀功」到手！下一站走進新竹「開臺進士」鄭用錫進士第與艋舺龍山寺，見證移民社會從衝突走向「在地化」的三大文化標誌！",
          "nextLabel": "前往進士第與龍山寺追查社會在地化"
        },
        {
          "id": "ls-localize",
          "label": "追查共同信仰、開臺祖與開臺進士鄭用錫",
          "fragment": "開臺文風",
          "year": "18–19 世紀",
          "place": "臺北艋舺龍山寺與新竹進士第",
          "title": "移民社會如何逐漸放下祖籍對立走向「在地化」？廟宇、宗族祠堂與科舉榜單藏著哪些證據？",
          "lead": "新竹燕尾翹脊的紅磚古宅高懸著「進士第」匾額，見證清代臺灣文教從拓墾荒地邁向科舉大盛。依序點選左側的艋舺龍山寺與共同信仰、中央的唐山祖到開臺祖，以及右側的開臺進士鄭用錫與舉人進士成長圖。",
          "investigation": {
            "media": "longshanLocalize",
            "alt": "新竹市清代「開臺進士」鄭用錫故居古蹟「進士第」燕尾紅磚宅院實景照片。",
            "caption": "新竹「開臺進士」鄭用錫故居「進士第」實景（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "ll-gods",
                "label": "原鄉神、有應公與共同信仰",
                "x": 20,
                "y": 54
              },
              {
                "clue": "ll-clan",
                "label": "唐山祖演變為開臺祖",
                "x": 54,
                "y": 46
              },
              {
                "clue": "ll-exam",
                "label": "開臺進士鄭用錫與科舉成長",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "ll-gods",
              "title": "左側艋舺龍山寺實景｜從原鄉神（開漳聖王、三山國王）與有應公，邁向媽祖、王爺、土地公共同信仰",
              "excerpt": [
                "zh-Hant",
                "早期移民面對拓墾危機，在同鄉聚落建廟供奉原鄉守護神（如泉州三邑在艋舺建龍山寺拜觀音、漳州拜開漳聖王、潮州拜三山國王），並設「有應公廟」祭祀拓墾與械鬥喪命的無主孤魂。隨著定居融合，媽祖、王爺、土地公逐漸超越祖籍界線，成為全臺各地共同信奉的守護神！",
                "宗教信仰演變 · 依課本第 140 頁整理"
              ],
              "note": "點選下方臺北艋舺龍山寺俯瞰古蹟實景放大檢視：由單一原鄉守護神走向跨族群共同信仰，正是移民社會「在地化」的第一大指標！",
              "image": {
                "media": "g7ul6Longshan",
                "alt": "臺北市萬華區清代古蹟「艋舺龍山寺」完整傳統廟宇建築群俯瞰實景照片。",
                "caption": "臺北艋舺龍山寺古蹟全景（Wikimedia Commons，Attribution）"
              },
              "sources": [
                "mengjiaLongshan"
              ]
            },
            {
              "id": "ll-clan",
              "title": "中央宗族轉型｜由不具血緣的同姓「唐山祖」，演變為有血緣、建祠堂祭祀來臺祖先的「開臺祖」",
              "excerpt": [
                "zh-Hant",
                "清初單身移民多、缺乏血親，常集合不一定有血緣關係的同姓者，共同祭祀中國大陸原鄉的同姓先祖，稱為「唐山祖」；後來定居日久、開枝散葉，具有相同血緣關係的族人開始修族譜、建祠堂並設祖產公費，改以紀念第一代來臺開發的祖先為中心，稱為「開臺祖」！",
                "充電站：唐山祖與開臺祖 · 依課本第 140 頁整理"
              ],
              "note": "超經典考題比較！「唐山祖」＝同姓不一定有血緣、祭大陸原鄉祖（移墾初期）；「開臺祖」＝同姓且有血緣、祭來臺開發祖先（定居在地化）！",
              "sources": [
                "mengjiaLongshan"
              ]
            },
            {
              "id": "ll-exam",
              "title": "右側鄭用錫進士第｜經濟穩定帶動文教興盛，舉人進士大增、新竹誕生「開臺進士」",
              "excerpt": [
                "zh-Hant",
                "清初移民忙於拓墾文風不盛，但隨著經濟日漸富裕穩定，加上官方與地方仕紳提倡，臺灣通過科舉的人數大幅攀升！對照課本舉人進士成長圖：康熙雍正僅 15 名舉人、0 名進士；到了咸豐至光緒年間躍升至 106 名舉人、21 名進士！新竹的鄭用錫更成為首位臺籍進士（「開臺進士」），其宅第「進士第」至今屹立新竹！",
                "文教發展 · 依課本第 140 頁整理"
              ],
              "note": "從「移墾武鬥」到「建祠修譜、舉人進士輩出」，就是清代臺灣社會一步步生根成熟的鐵證！",
              "sources": [
                "mengjiaLongshan"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "歷史學者常用「由移墾社會走向在地化（土著化）定居社會」形容清代中後期的臺灣漢人社會。下列哪一組史實最能具體證明這項轉變？",
            "options": [
              [
                "localized",
                "宗族組織由不具血緣的「唐山祖」演變為修族譜建祠堂的「開臺祖」，信仰出現媽祖、王爺、土地公等跨祖籍共同信仰，且科舉進士人數大增"
              ],
              [
                "still_feud",
                "移民全面廢除媽祖與土地公信仰，改規定每座村莊只能祭拜各自大陸原鄉的同姓唐山祖"
              ],
              [
                "no_school",
                "清末臺灣因忙於拓墾導致舉人與進士人數跌至零人，從未誕生過臺籍進士"
              ]
            ],
            "answer": [
              "localized"
            ],
            "hint": "在地化三大證據：唐山祖→開臺祖、原鄉神→共同信仰（媽祖王爺土地公）、科舉舉人進士大幅成長（開臺進士鄭用錫）！"
          },
          "seal": "第二枚時光碎片「開臺文風」到手！最後一站回到 1865–1884 年的臺南新樓與淡水牛津學堂，認識以醫療與教育贏得臺灣人信任的南馬雅各與北馬偕！",
          "nextLabel": "前往臺南與淡水追查馬雅各與馬偕"
        },
        {
          "id": "ls-missionary",
          "label": "追查開港後馬雅各與馬偕的醫療與教育",
          "fragment": "醫教宣愛",
          "year": "西元 1865–1884 年",
          "place": "臺南府城與新北淡水",
          "title": "開港通商後西方傳教士再度踏上臺灣，為何「南馬雅各、北馬偕」能化解排外敵意、深耕醫教？",
          "lead": "1880 年代淡水牛津學堂紅磚廊前，蓄著長鬚的馬偕博士正與一群臺灣本地學生合影留念！依序點選左側的南馬雅各與看西街醫館、中央的淡水牛津學堂實景與北馬偕，以及右側的清法戰爭救傷與學習活動。",
          "investigation": {
            "media": "longshanMissionary",
            "alt": "1880 年代加拿大傳教士馬偕（George Leslie Mackay）與臺灣學生在淡水理學堂大書院（牛津學堂）前的真實歷史合照。",
            "caption": "馬偕與臺灣學生在淡水牛津學堂前歷史合照（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "lm-maxwell",
                "label": "1865 南馬雅各與新樓前身",
                "x": 20,
                "y": 54
              },
              {
                "clue": "lm-mackay",
                "label": "1872 北馬偕、拔牙與牛津學堂",
                "x": 54,
                "y": 46
              },
              {
                "clue": "lm-war",
                "label": "偕醫館清法戰爭救治傷兵",
                "x": 82,
                "y": 60
              }
            ]
          },
          "clues": [
            {
              "id": "lm-maxwell",
              "title": "左側南臺灣宣教｜1865「馬雅各」在臺南府城辦看西街醫館（今新樓醫院前身）與太平境教會",
              "excerpt": [
                "zh-Hant",
                "1860 年代開港通商後西方文化「再」傳入臺灣（首次是 17 世紀荷西時期），其中以基督教長老教會傳播最廣，並以「醫療、教育」作為傳教方式！在南部，英國蘇格蘭醫師馬雅各（James L. Maxwell）於 1865 年在臺南府城開辦看西街醫館（全臺灣第一家西式醫院，即今臺南新樓醫院前身），並創立全臺早期教會之一的太平境教會！",
                "馬雅各 · 依課本第 141 頁整理"
              ],
              "note": "地理位置必背口訣：「南馬雅各（臺南・1865・看西街醫館→新樓醫院・太平境教會）」！",
              "sources": [
                "oxfordCollegeTamsui"
              ]
            },
            {
              "id": "lm-mackay",
              "title": "中央牛津學堂實景｜1872「馬偕」抵淡水學閩南語、免費拔牙，創牛津學堂與淡水女學堂",
              "excerpt": [
                "zh-Hant",
                "在北部，來自加拿大的馬偕（George L. Mackay）於 1872 年自淡水上岸，跟放牛牧童聊天苦學閩南語布道；初期雖遭艋舺排外民眾拆教堂、丟石塊，他卻以免費拔牙（「臺灣口腔外科先驅」）與贈送瘧疾藥化解敵意贏得信任！並創辦北部最早西式醫院「偕醫館」，於 1882 年落成理學堂大書院（牛津學堂）（教授生理、解剖與聖經，畢業生贈西藥一箱返鄉行醫）及淡水女學堂，開啟臺灣新式教育與女子教育！",
                "馬偕與學習活動 · 依課本第 141、144 頁整理"
              ],
              "note": "點選下方淡水「理學堂大書院（牛津學堂）」融合中西建築特色的紅磚古蹟實景：屋頂竟是傳統閩南瓦片與西式百葉窗的絕妙結合！",
              "image": {
                "media": "g7ul6Oxford",
                "alt": "新北市淡水區 1882 年落成之「理學堂大書院（牛津學堂）」中西合璧紅磚古蹟建築實景照片。",
                "caption": "淡水理學堂大書院（牛津學堂）古蹟實景（Wikimedia Commons，CC BY-SA 3.0）"
              },
              "sources": [
                "oxfordCollegeTamsui"
              ]
            },
            {
              "id": "lm-war",
              "title": "右側戰火仁心｜1884 清法戰爭法軍砲轟淡水，馬偕的偕醫館全力救治無數清軍傷兵",
              "excerpt": [
                "zh-Hant",
                "課本第 144 頁學習活動特別記載：當 1884 年清法戰爭爆發、法軍砲轟淡水造成清軍傷亡慘重之際，馬偕留守淡水所建的偕醫館敞開大門，日以繼夜救治了無數清兵生命，贏得官方與民間深深敬重！",
                "學習活動 · 依課本第 144 頁整理"
              ],
              "note": "跨課超連結！第 4 課的 1884 清法戰爭淡水之役，剛好和第 6 課馬偕偕醫館救治傷兵無縫對接！",
              "sources": [
                "oxfordCollegeTamsui"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將開港通商後南、北兩位長老教會代表人物「馬雅各」與「馬偕」的事蹟精準配對",
            "rows": [
              [
                "m_south1",
                "1865 年於臺南府城開辦看西街醫館，為全臺第一家西式醫院（今新樓醫院前身）"
              ],
              [
                "m_south2",
                "於臺南府城創立全臺早期教會之一的太平境教會"
              ],
              [
                "m_north1",
                "1872 年抵淡水學閩南語、免費拔牙治瘧疾，其偕醫館於清法戰爭救治清軍傷兵"
              ],
              [
                "m_north2",
                "1882 年在淡水建成理學堂大書院（牛津學堂）並創辦淡水女學堂推廣新式教育"
              ]
            ],
            "options": [
              [
                "o_mackay2",
                "北臺灣・加拿大傳教士馬偕（教育貢獻）"
              ],
              [
                "o_maxwell1",
                "南臺灣・蘇格蘭醫師馬雅各（醫療貢獻）"
              ],
              [
                "o_mackay1",
                "北臺灣・加拿大傳教士馬偕（宣教與醫療貢獻）"
              ],
              [
                "o_maxwell2",
                "南臺灣・蘇格蘭醫師馬雅各（教會創建）"
              ]
            ],
            "answer": [
              "o_maxwell1",
              "o_maxwell2",
              "o_mackay1",
              "o_mackay2"
            ],
            "hint": "南馬雅各（臺南・看西街醫館／新樓醫院・太平境教會）；北馬偕（淡水・拔牙・偕醫館・牛津學堂・淡水女學堂）！"
          },
          "seal": "恭喜集齊〈械鬥、民變、宗族信仰與洋教醫療〉三枚時光碎片！整理三站史料寫下你的結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：清代臺灣移民社會如何區分「械鬥」與「民變」？社會又如何從衝突走向在地化？開港後馬雅各與馬偕分別透過什麼方式傳教並影響臺灣？",
        "example": "清代閩南（泉漳）與客家（閩西粵東）移民同鄉聚居，初期社會動盪包含兩類：一是民間因爭水源、田地或碼頭利益爆發的「械鬥」（如閩粵、漳泉械鬥與艋舺頂下郊拚，鹿港更建隘門自衛）；二是因官吏貪腐、男女失衡與會黨盛行引發反抗官府的「民變」，以 1721 朱一貴、1786 規模最大的林爽文（赤崁樓留乾隆紀功碑）及 1862 歷時三年多最久的戴潮春為三大民變。隨著定居與經濟穩定，漢人社會逐步走向在地化：宗教由原鄉守護神（開漳聖王、三山國王）擴展為媽祖、王爺、土地公等共同信仰；宗族由不具血緣的同姓「唐山祖」演變為修族譜、建祠堂祭祀來臺始祖的「開臺祖」；科舉文教大盛，舉人進士激增並誕生新竹「開臺進士」鄭用錫。1860 年代開港通商後西方文化再傳入，基督教長老教會以醫療與教育傳教：南有馬雅各於 1865 年在臺南創看西街醫館（全臺首家西式醫院、今新樓醫院前身）與太平境教會；北有馬偕於 1872 年在淡水學閩南語、免費拔牙治瘧疾、建偕醫館（清法戰爭時救治傷兵）並興辦 1882 牛津學堂與淡水女學堂，深遠開啟臺灣近代醫療與教育。",
        "sources": [
          "lukangAimenGate",
          "mengjiaLongshan",
          "oxfordCollegeTamsui"
        ]
      }
    },
    {
      "event": "qing-indigenous-change",
      "kicker": "七年級上學期・第 6 課｜6-3 原住民社會文化的變遷・探究活動",
      "sourceIntro": "七年級臺灣史（七上第 6 課 6-3 與壓軸探究活動）｜清代原住民族經濟文化變遷、大港口事件與多重視角：清代隨漢人移民激增，平埔族學習漢人水田稻作改變傳統狩獵游耕（乾隆中葉《番社采風圖》）；因漢人越界開墾導致土地流失、生存空間壓縮，19 世紀起平埔族群展開四次大遷徙（①中部平埔入蘭陽平原、②中部平埔移墾南投埔里盆地、③南部平埔入臺東花蓮、④噶瑪蘭族遷至花蓮）。平埔族也在互動中改漢姓（常見「潘」，少見兵、機、力、印）、學漢字加速漢化，開港後部分接受西方宗教（如佩十字架與保護馬偕入宜蘭三星的噶瑪蘭人）。19 世紀後期清廷「開山撫番」重創山地與東部原住民：1877 年（光緒 3 年）清廷強開花蓮水尾（瑞穗）至大港口（豐濱）道路引發阿美族反抗遭清軍殺害，史稱「大港口（Cepo'）事件」（2014 於花蓮靜浦國小立碑追思）。壓軸探究活動〈漢人開拓家園？原住民族離根失土？〉並排施添福（資料一：1835 新竹金廣福墾號與峨眉萬善祠／大墓公，呈現漢人拓墾艱辛犧牲視角）與周婉窈（資料二：平原原為平埔家園、番界東移迫使遷徙，批判「漢人開發血淚史」忽略原住民族視角），引導以同理心與多元視角閱讀歷史。",
      "title": "平埔遷徙、大港口事件與多重視角",
      "checked": "2026-12-14",
      "film": [
        "qingindigVideo",
        "qingindigPoster",
        "qingindigTranscript"
      ],
      "filmCaption": "35mm 電影實拍情境重建 · Callirrhoe 臺灣華語旁白 · 繁中字幕",
      "subtitle": "清代漢人拓墾與「開山撫番」如何改變平埔族與山地原住民的命運？同一段開發史，漢人與原住民為何寫出截然不同的故事？",
      "era": "18–19 世紀末",
      "scene": "18–19 世紀末｜埔里盆地・蘭陽平原・花蓮大港口與新竹北埔",
      "opening": "1871 年，英國攝影師約翰・湯姆生揹著濕版相機走進南臺灣木柵，拍下了真實的清代平埔族聚落影像。就在這兩百年間，平埔族群學會水田耕作、改姓「潘」、接受西方信仰，卻也在土地流失下被迫展開四次跨越中央山脈的大遷徙；而 1877 年清廷「開山撫番」強築道路，更在花蓮秀姑巒溪口釀成阿美族悲劇——大港口（Cepo'）事件！最後，我們將並排兩份觀點迥異的史學文本：新竹金廣福與萬善祠的漢人開發艱辛，對上原住民族離根失土的記憶——啟動三個座標，用雙重眼睛讀懂最深沉的清代臺灣史！",
      "bridge": "完整涵蓋七上第 6 課 6-3〈原住民社會文化的變遷〉、大港口事件與全冊壓軸探究活動〈漢人開拓家園？原住民族離根失土？〉！",
      "method": "運用 1871 約翰・湯姆生平埔老照片、花蓮大港口地景與北埔金廣福古蹟，練習「多重視角史料對讀」與歷史同理心",
      "insight": "清代兩百年間，原住民族面臨前所未有的經濟、空間與文化劇變：首先在西部平原，平埔族群與漢人接觸日頻，學習水田稻作技術改變了傳統狩獵游耕（如乾隆《番社采風圖》所繪），同時因漢人不斷越界拓墾而失去土地，19 世紀起在無法抵禦侵壓下展開四次大遷徙（中部平埔入蘭陽平原與南投埔里盆地、南部平埔進入臺東花蓮、噶瑪蘭族南遷花蓮）；文化上平埔族逐步改漢姓（常見如「潘」，少見如兵、機、力、印）、學漢字加速漢化，開港後亦有部分改信西方基督教（如胸掛十字架的平埔女性、護送馬偕入宜蘭三星的噶瑪蘭族人）。其次在 19 世紀後期，清廷推動「開山撫番」強勢進入東部與山區，1877 年（光緒 3 年）因強開花蓮水尾（瑞穗）至大港口（豐濱）道路引發阿美族反抗，清軍殺害當地族人釀成「大港口（Cepo'）事件」（2014 年政府於花蓮靜浦國小古戰場立紀念碑追思），迫使更多山地原住民移居更深山或他處。透過壓軸探究活動並讀兩種史觀：資料一（漢人視角）以 1835 年新竹金廣福墾號交戰數十次與峨眉萬善祠／大墓公，呈現較晚來臺的漢人深入近山拓墾的艱辛與犧牲；資料二（原住民族視角）則提醒過去的「漢人開發血淚史」往往忽略平原原本是平埔族家園、番界東移迫使原住民失土遷徙的遭遇。唯有並置不同族群觀點、懷抱同理心，才能看見更全面真實的歷史！",
      "cue": "第一站先走進南投埔里盆地與 1871 平埔族民居老照片，追查平埔族群的經濟改變、四次大遷徙與漢化改姓！",
      "steps": [
        {
          "id": "qi-pingpu",
          "label": "追查《番社采風圖》、平埔遷徙與改姓信教",
          "fragment": "平埔遷徙",
          "year": "18–19 世紀",
          "place": "西部平原・埔里盆地・蘭陽與花東",
          "title": "清代平埔族群在經濟、居住空間與傳統文化上，分別經歷了哪三重翻天覆地的轉變？",
          "lead": "群山環抱的南投埔里盆地，正是 19 世紀中部平埔族群遠離西部平原、翻山尋找新家園的重要落腳處。依序點選左側的《番社采風圖》水田耕作、中央的 1871 平埔民居老照片與四次大遷徙，以及右側的改漢姓與信奉西方宗教。",
          "investigation": {
            "media": "qingindigPingpu",
            "alt": "群山環抱的南投埔里盆地俯瞰實景照片，見證 19 世紀臺灣中部平埔族群大規模遷徙拓墾的歷史場域。",
            "caption": "南投埔里盆地俯瞰實景（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "qp-paddy",
                "label": "《番社采風圖》學水田耕作",
                "x": 20,
                "y": 54
              },
              {
                "clue": "qp-migrate",
                "label": "1871 老照片與四次大遷徙",
                "x": 54,
                "y": 46
              },
              {
                "clue": "qp-culture",
                "label": "改漢姓「潘」與改信基督教",
                "x": 82,
                "y": 60
              }
            ]
          },
          "clues": [
            {
              "id": "qp-paddy",
              "title": "左側經濟轉變｜《番社采風圖》描繪平埔族學習漢人水田稻作，改變傳統狩獵游耕",
              "excerpt": [
                "zh-Hant",
                "隨著來臺漢人日增，原漢接觸日益頻繁。清乾隆中葉繪製的《番社采風圖・耕種》，生動描繪了臺灣南部平埔族操作犁具、駕牛學習漢人水田稻作技術的畫面——平埔族群傳統的狩獵與游耕生活方式，從此發生根本轉變！",
                "經濟改變 · 依課本第 142 頁整理"
              ],
              "note": "仔細看這組連環影響：學水田耕作（經濟變）→ 失土大遷徙（空間變）→ 改漢姓信西教（文化變）！",
              "sources": [
                "thomsonPepohoan1871"
              ]
            },
            {
              "id": "qp-migrate",
              "title": "中央 1871 平埔聚落原拍｜漢人越界失土壓迫，19 世紀平埔族群展開四次大遷徙",
              "excerpt": [
                "zh-Hant",
                "漢人不斷越界開墾使平埔族土地大量流失、生存空間遭壓縮，19 世紀以來平埔族群在無法抵禦漢人侵壓下，被迫展開四次大規模遷徙（課本圖 2-6-14）：① 中部平埔族翻山入蘭陽平原；② 中部平埔族移墾南投埔里盆地；③ 南部平埔族越嶺進入臺東、花蓮；④ 宜蘭噶瑪蘭族南遷至花蓮！",
                "平埔遷徙 · 依課本第 142 頁整理"
              ],
              "note": "點選下方 1871 年約翰・湯姆生實拍的清代平埔族民居黑白老照片放大觀察：珍貴的 19 世紀真實影像，為課本歷史留下第一手見證！",
              "image": {
                "media": "g7ul6Pingpu",
                "alt": "1871 年英國攝影師約翰・湯姆生拍攝之清代臺灣平埔族傳統茅屋民居真實黑白照片。",
                "caption": "1871 年約翰・湯姆生拍攝之清代平埔族民居老照片（Wikimedia Commons，Public Domain）"
              },
              "sources": [
                "thomsonPepohoan1871"
              ]
            },
            {
              "id": "qp-culture",
              "title": "右側文化轉折｜改漢姓（常見潘，少見兵機力印）、學漢字漢化，開港後部分改信西方宗教",
              "excerpt": [
                "zh-Hant",
                "在與漢人互動中，平埔族逐漸改漢姓、學漢字加速漢化——改漢姓最常見的是「潘」，較少見的則有「兵、機、力、印」等獨特姓氏！1860 年代開港通商後，西方傳教士也走入平埔聚落，部分平埔族因而接受基督宗教（課本收錄 19 世紀胸掛十字架的平埔女性照片，以及護送馬偕前往宜蘭三星傳教的武裝噶瑪蘭族人照片）！",
                "文化變遷 · 依課本第 143 頁整理"
              ],
              "note": "記住有趣又愛考的知識點：平埔族改漢姓最常見＝「潘」（「水＋番」的字形聯想）；較少見＝兵、機、力、印！",
              "sources": [
                "thomsonPepohoan1871"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "關於清帝國時期臺灣平埔族群在經濟、空間與文化上遭遇的變遷，下列哪一項敘述完全符合史實？",
            "options": [
              [
                "all_three",
                "學習漢人水田耕作改變狩獵游耕；因失土被迫遷往埔里盆地、蘭陽與花東；逐漸改漢姓（如潘）、學漢字，開港後亦有部分改信西方宗教"
              ],
              [
                "none",
                "因清廷土牛溝完全阻絕漢人越界，平埔族群直到清末始終保有西部全部土地、從未遷徙也未漢化"
              ],
              [
                "west_move",
                "19 世紀平埔族群集體從花蓮與埔里向西遷往福建泉州與廈門定居"
              ]
            ],
            "answer": [
              "all_three"
            ],
            "hint": "經濟（學水田）＋空間（遷往埔里、蘭陽、花東）＋文化（改漢姓學漢字＋部分改信西方宗教）＝三重巨變！"
          },
          "seal": "第一枚時光碎片「平埔遷徙」到手！下一站翻越中央山脈直抵花蓮豐濱秀姑巒溪出海口，追查 1877 年「開山撫番」下的大港口（Cepo'）事件！",
          "nextLabel": "前往花蓮大港口追查 1877 開山衝擊"
        },
        {
          "id": "qi-cepo",
          "label": "追查 1877 大港口（Cepo'）事件與開山撫番",
          "fragment": "大港追思",
          "year": "西元 1874–1890 年代",
          "place": "花蓮瑞穗水尾至豐濱大港口",
          "title": "19 世紀後期清廷推行「開山撫番」後，山地與東部原住民為何面臨比清初更嚴重的衝擊？",
          "lead": "太平洋海浪拍打著花蓮豐濱的陡峭海岸與秀姑巒溪口。依序點選左側的開山撫番衝擊、中央的奚卜蘭島與 1877 大港口（Cepo'）事件，以及右側的清代原漢關係演變時間軸。",
          "investigation": {
            "media": "qingindigCepo",
            "alt": "臺灣東部花蓮太平洋海岸陡峭山海交界景觀實景照片，呼應 19 世紀後期清廷開山撫番深入東部引發的歷史衝突。",
            "caption": "花蓮東部太平洋海岸地景實景（Wikimedia Commons，CC BY-SA 2.0）",
            "points": [
              {
                "clue": "qc-open",
                "label": "晚清開山撫番衝擊山地",
                "x": 20,
                "y": 54
              },
              {
                "clue": "qc-cepo",
                "label": "1877 大港口（Cepo'）事件",
                "x": 54,
                "y": 46
              },
              {
                "clue": "qc-timeline",
                "label": "清代原漢關係四階段",
                "x": 82,
                "y": 60
              }
            ]
          },
          "clues": [
            {
              "id": "qc-open",
              "title": "左側晚清轉折｜19 世紀後期「開山撫番」打破封山，迫使山地原住民遭鎮壓或退入更深山",
              "excerpt": [
                "zh-Hant",
                "清代前期因封山政策，東部與高山原住民所受直接干預相對較少；然而 1874 年牡丹社事件後，清廷改採「開山撫番」開路入山、武力討伐未歸順部落並強推漢化，造成部分原住民遭到殺害，或被迫遷往他處與更高的山區，傳統社會與文化承受比以往更沉重的衝擊！",
                "山地原住民處境 · 依課本第 143 頁整理"
              ],
              "note": "對照第 4 課與第 6 課：對清廷來說「開山撫番」是鞏固國防；但對東部與山地原住民族來說，卻是家園被強行切開、生命文化遭受重創的劇變！",
              "sources": [
                "cepoXiuguluanMouth"
              ]
            },
            {
              "id": "qc-cepo",
              "title": "中央秀姑巒溪口實景｜1877 清軍強開水尾至大港口道路，鎮壓殺害阿美族人釀「大港口事件」",
              "excerpt": [
                "zh-Hant",
                "西元 1877 年（光緒 3 年），清廷在東部強行開闢水尾（今花蓮縣瑞穗鄉）至大港口（今花蓮縣豐濱鄉）的道路，引發當地阿美族部落群起反抗，結果清軍設局武力鎮壓並殺害大批阿美族人，史稱「大港口（Cepo'）事件」！西元 2014 年中華民國政府為追思這段歷史傷痛，特別在古戰場處的花蓮縣靜浦國小校區內設立「大港口事件紀念碑」！",
                "大港口事件 · 依課本第 143 頁整理"
              ],
              "note": "點選下方花蓮豐濱秀姑巒溪出海口與奚卜蘭島實景放大觀察：這片壯麗的溪口海灣，正是當年阿美族 Cepo' 部落世代生活的祖居地！",
              "image": {
                "media": "g7ul6Cepo",
                "alt": "花蓮縣豐濱鄉秀姑巒溪出海口與奚卜蘭島（阿美族 Cepo' 大港口歷史場域）實景照片。",
                "caption": "花蓮豐濱秀姑巒溪出海口與奚卜蘭島（大港口 Cepo' 場域，Wikimedia Commons，CC BY 2.0）"
              },
              "sources": [
                "cepoXiuguluanMouth"
              ]
            },
            {
              "id": "qc-timeline",
              "title": "右側歷史脈絡｜從 1722 劃界、1760 番界退縮、19 世紀平埔遷徙到 1877 大港口事件",
              "excerpt": [
                "zh-Hant",
                "把清代兩百年的原漢互動串成一條清晰時間軸：1722 清廷豎石劃界築土牛溝防越界 → 1760 番界不斷往山區退縮、平埔族學水田耕作 → 19 世紀起平埔族群被迫四次大遷徙至埔里與花東 → 1875 沈葆楨廢封山開山撫番、1877 引爆花蓮大港口事件！",
                "縱向演變 · 依課本第 118、122、142–143 頁整理"
              ],
              "note": "依時間順序重建這四個關鍵節點，即可解開第二枚時光碎片！",
              "sources": [
                "cepoXiuguluanMouth"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "依時間先後順序排列清帝國時期臺灣原住民族處境變遷的四個關鍵節點",
            "options": [
              [
                "t_cepo",
                "1877 年（光緒 3 年）｜清廷「開山撫番」強開花蓮水尾至大港口道路，釀成阿美族大港口事件"
              ],
              [
                "t_retreat",
                "1760 年（乾隆中葉）｜《臺灣番界圖》顯示番界往山區退縮，《番社采風圖》記錄平埔學水田耕作"
              ],
              [
                "t_tuniu",
                "1722 年（康熙末）｜清廷開始豎石劃界並挖築土牛溝，實施劃界封山試圖防漢人越界"
              ],
              [
                "t_migrate",
                "19 世紀前半｜平埔族群在土地流失與漢人侵壓下，陸續遷徙至蘭陽平原、埔里盆地與花東"
              ]
            ],
            "answer": [
              "t_tuniu",
              "t_retreat",
              "t_migrate",
              "t_cepo"
            ],
            "hint": "順序：1722 劃界封山 → 1760 番界退縮 → 19 世紀前半平埔大遷徙 → 1877 晚清開山撫番大港口事件！"
          },
          "seal": "第二枚時光碎片「大港追思」到手！最後一站來到新竹北埔金廣福公館，並排對讀課本壓軸探究活動——漢人開拓家園？還是原住民族離根失土？",
          "nextLabel": "前往北埔金廣福對讀雙重歷史視角"
        },
        {
          "id": "qi-perspectives",
          "label": "探究活動：漢人開拓家園？原住民族離根失土？",
          "fragment": "多元史觀",
          "year": "19 世紀至現代",
          "place": "新竹北埔金廣福・峨眉與全臺",
          "title": "同一段清代土地開發史，為何在兩位學者的筆下呈現出「拓墾血淚」與「離根失土」截然不同的面貌？",
          "lead": "新竹北埔慈天宮與金廣福公館見證了 1835 年近山開墾的風雲歲月。依序點選左側的資料一（金廣福與漢人拓墾視角）、中央的金廣福公館實景與資料二（原住民族失土視角），以及右側的歷史同理心反思。",
          "investigation": {
            "media": "qingindigPerspectives",
            "alt": "新竹縣北埔鄉清代開墾信仰中心「北埔慈天宮」古蹟廟宇實景照片。",
            "caption": "新竹北埔慈天宮古蹟實景（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "qp-han",
                "label": "資料一：1835 新竹金廣福視角",
                "x": 20,
                "y": 54
              },
              {
                "clue": "qp-indig",
                "label": "資料二：原住民族離根失土視角",
                "x": 54,
                "y": 46
              },
              {
                "clue": "qp-empathy",
                "label": "多元史觀與歷史同理心",
                "x": 82,
                "y": 60
              }
            ]
          },
          "clues": [
            {
              "id": "qp-han",
              "title": "左側資料一（漢人視角）｜1835「金廣福」入墾新竹近山交戰數十次，峨眉萬善祠見證開墾艱辛",
              "excerpt": [
                "zh-Hant",
                "改寫自施添福研究的資料一指出：較晚來臺的漢人移民因平原地區幾乎已被開墾殆盡，只能往靠山地區拓墾，面臨嚴峻挑戰——例如 1835 年（道光 15 年）組成的「金廣福」墾號入墾新竹靠山地區時，曾與原住民族激烈交戰十數次，當地至今留存許多祭祀無主遺骸的「大墓公」或新竹峨眉「萬善祠」，呈現漢人先民為生存冒險拓墾的艱辛與慘重犧牲！",
                "探究活動資料一 · 依課本第 146 頁整理"
              ],
              "note": "辨識書寫立場的線索：文中反覆強調「漢人拓墾艱辛、死傷慘重、面臨被襲擊的危險」，顯然是站在漢人移民的角度書寫！",
              "sources": [
                "beipuJinguangfu"
              ]
            },
            {
              "id": "qp-indig",
              "title": "中央金廣福實景與資料二（原民視角）｜「漢人開發血淚史」背後，卻是平埔與高山族家園流失！",
              "excerpt": [
                "zh-Hant",
                "改寫自周婉窈《臺灣歷史圖說》的資料二提出了震撼對照：過去常被寫成「漢人開發血淚史」的清代臺灣史，在平埔族群與高山族原住民族眼中，漢人眼裡「未開發的平原荒地」其實原本就是平埔族群的家園！一兩百年內土地幾乎落入漢人手中，迫使平埔村社遷往內山與東臺灣；即便有劃界封山，番界仍不斷東移，連高山族也難逃被壓迫的命運——這段原住民族的遭遇，在過去的歷史書寫中卻常常被忽略！",
                "探究活動資料二 · 依課本第 147 頁整理"
              ],
              "note": "點選下方新竹北埔「金廣福公館」古蹟實景放大檢視：這座全臺唯一官民合組的粵閩武裝墾號總部，同時承載著客閩墾民的血汗與賽夏、泰雅族人的失土記憶！",
              "image": {
                "media": "g7ul6Jinguangfu",
                "alt": "新竹縣北埔鄉國定古蹟「金廣福公館」牌匾與傳統紅燈籠實景照片。",
                "caption": "新竹北埔「金廣福公館」古蹟實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "beipuJinguangfu"
              ]
            },
            {
              "id": "qp-empathy",
              "title": "右側終極歷史課｜並讀不同立場史料、學會換位思考，才不會在單一敘事中忽略他人！",
              "excerpt": [
                "zh-Hant",
                "課本延伸探究給全冊七年級上學期畫下最動人的句點：就像日常生活中不同報社報導同一件事會帶有不同立場，閱讀歷史時也必須學會問「這是從哪一個族群的角度寫的？誰的聲音被放大、誰的處境被忽略了？」——用同理心並讀多元觀點，才能看見完整而立體的臺灣史！",
                "延伸探究 · 依課本第 147 頁整理"
              ],
              "note": "完成這最後一組多重視角配對，你將成為完整征服七年級上學期第 1–6 課全冊 12 座密室的頂尖時空調查員！",
              "sources": [
                "beipuJinguangfu",
                "thomsonPepohoan1871",
                "cepoXiuguluanMouth"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將課本壓軸探究活動中三項歷史線索與觀點，與其背後的書寫立場或歷史思考方法精準配對",
            "rows": [
              [
                "v_han",
                "以 1835 年新竹「金廣福」墾號與峨眉萬善祠為證據，強調拓墾艱辛與犧牲慘重"
              ],
              [
                "v_indig",
                "指出漢人眼中的平原荒地原是平埔家園，番界東移迫使平埔與高山族失土遷徙"
              ],
              [
                "v_method",
                "同時並讀漢人拓墾血淚與原民失土記憶，反思單一族群敘事可能忽略的聲音"
              ]
            ],
            "options": [
              [
                "o_empathy",
                "多元視角與歷史同理心：避免僅從單一立場評斷事件，更全面理解臺灣史。"
              ],
              [
                "o_han",
                "漢人移民視角：呈現平原開墾殆盡後，較晚來臺的漢人深入近山求生的艱難處境。"
              ],
              [
                "o_indig",
                "原住民族視角：提醒歷史書寫不應忽略平埔族與高山族家園流失與被迫遷移的遭遇。"
              ]
            ],
            "answer": [
              "o_han",
              "o_indig",
              "o_empathy"
            ],
            "hint": "金廣福萬善祠＝漢人移民視角；家園流失番界東移＝原住民族視角；並讀反思＝多元視角與同理心！"
          },
          "seal": "恭喜集齊〈平埔遷徙、大港口事件與多重視角〉三枚時光碎片，也圓滿通關七年級上學期第 1–6 課全冊 12 座完整密室！寫下你的壓軸結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：清帝國時期平埔族群與山地原住民分別遭遇哪些衝擊？又為什麼我們在閱讀清代臺灣開發史時，需要同時對照「漢人開拓家園」與「原住民族離根失土」兩種觀點？",
        "example": "清帝國兩百年間，臺灣原住民族面臨劇烈變遷：西部平埔族群與漢人接觸日深，一方面學習水田耕作改變傳統狩獵游耕（如《番社采風圖》所繪），並逐漸改漢姓（常見「潘」）、學漢字與部分改信基督宗教；另一方面因漢人不斷越界開墾流失土地，19 世紀起被迫展開四次大遷徙，移往蘭陽平原、埔里盆地與花東地區。19 世紀後期清廷推動「開山撫番」，衝擊更波及山地與東部原住民，1877 年強開花蓮水尾至大港口道路便引爆阿美族反抗遭清軍殺害的「大港口（Cepo'）事件」，許多部落被迫退往更深山。回顧這段歷史，不同立場留下截然不同的記憶：站在漢人移民視角（如 1835 新竹金廣福墾號與峨眉萬善祠），較晚來臺者因平原已滿而被迫深入近山，過程艱辛且傷亡慘重；但站在原住民族視角，漢人眼中待開發的土地原本正是平埔族家園，番界不斷東移造成平埔與高山族失土與被迫遷徙。唯有並讀不同族群的史料、懷抱同理心，才能避免在單一敘事中忽略他人，看見真實而立體的臺灣史。",
        "sources": [
          "thomsonPepohoan1871",
          "cepoXiuguluanMouth",
          "beipuJinguangfu"
        ]
      }
    },
    {
      "event": "taiwan-1895",
      "kicker": "七年級下學期・第 1 課｜1-1 殖民統治體制的建立",
      "sourceIntro": "七年級臺灣史（七下第 1 課 1-1 與學習活動）｜割臺與日治殖民統治體制：1894 中日因朝鮮問題爆發甲午戰爭，1895 清廷戰敗簽訂《馬關條約》將臺灣、澎湖割讓給日本。臺灣官民籌組「臺灣民主國」（國旗「藍地黃虎旗」、年號「永清」，推舉唐景崧為總統、丘逢甲為義軍統領、劉永福為大將軍）抗拒接收，後因軍力懸殊領袖離臺瓦解，開啟日本五十年殖民統治。總督府為最高機構，日本國會頒布「六三法」（法律第六十三號）授權總督公布具法律效力命令，集行政、立法與指揮軍隊大權形成總督專制；基層則靠廣設派出所的警察「大人」（千手觀音六大職責：左側通行、思想取締、犯人逮捕、惡疫預防、蕃人授產、救助救護）配合沿用清代的「保甲制度」（十戶一甲、十甲一保、連坐法與壯丁團）嚴密控管。治臺三階段：1895–1919 無方針主義（武官總督、尊重舊慣並鎮壓抗日，1915 余清芳西來庵／噍吧哖事件規模最大，其後轉向非武裝）→ 1919–1937 內地延長主義（一戰後民族自決影響、文官總督、日臺合一但臺日仍同工不同酬）→ 1937–1945 皇民化運動（武官總督、中日戰爭動員、說國語改日本姓名參拜神社、徵召臺籍兵與慰安婦）。",
      "title": "割臺、臺灣民主國與總督專制",
      "checked": "2026-12-14",
      "film": [
        "tw95Video",
        "tw95Poster",
        "tw95Transcript"
      ],
      "filmCaption": "35mm 電影實拍情境重建 · Callirrhoe 臺灣華語旁白 · 繁中字幕",
      "subtitle": "1895 年一紙《馬關條約》如何改寫臺灣命運？日本又如何透過六三法、警察保甲與三階段政策統治臺灣五十年？",
      "era": "西元 1895–1945 年",
      "scene": "西元 1895–1945 年｜臺北臺灣總督府・臺南噍吧哖與全臺各地",
      "opening": "西元 1895 年春天，遠在日本馬關簽下的一紙條約，把臺灣與澎湖割讓給日本。島上官民不甘被割讓，迅速高舉藍地黃虎旗成立「臺灣民主國」，然而短短數月即告瓦解，臺灣步入長達五十年的日本殖民統治。總督如何憑藉「六三法」成為集行政、立法、軍權於一身的「土皇帝」？無所不管的「警察大人」與「保甲連坐」如何密布全臺？又為何五十年間先後歷經無方針主義、內地延長主義與皇民化運動三大轉折？啟動三個座標，解開日治統治機密！",
      "bridge": "緊扣七下第 1 課 1-1〈殖民統治體制的建立〉、警察千手觀音圖、1927 工資比較表與學習活動〈走進日治時期的時光機〉！",
      "method": "運用藍地黃虎旗真品、總督府建築、1915 西來庵歷史照與三階段紀錄史料，分析殖民體制的權力結構與時代演變",
      "insight": "1894 年中日因朝鮮問題爆發甲午戰爭，1895 年 4 月清廷戰敗簽訂《馬關條約》割讓臺灣與澎湖。同年 5 月臺灣官民成立「臺灣民主國」（國旗「藍地黃虎旗」、年號「永清」意為永遠效忠清帝國，推唐景崧為總統、丘逢甲為義軍統領、劉永福為大將軍）武裝抗日，至 10 月劉永福離臺瓦解。日本建立「總督專制體制」：日本國會頒布「法律第六十三號（六三法）」授權臺灣總督發布具法律效力之命令，使其集行政、立法、指揮軍隊大權於一身；基層則由廣設派出所、身兼交通／治安／思想取締／防疫／救災等職責的「警察大人」，搭配沿用清代、以十戶一甲、十甲一保實施連坐罰並組壯丁團的「保甲制度」嚴密掌控。治臺政策分三階段：①無方針主義時期（1895–1919，武官總督）：採漸進尊重舊慣與武力鎮壓並重，1915 年余清芳藉宗教發動規模最大、傷亡最重的西來庵（噍吧哖）事件，此後漢人改採非武裝抗爭；②內地延長主義時期（1919–1937，文官總督）：受一戰後威爾遜「民族自決」思潮影響，標榜「日臺合一」延長日本法律，然臺人在薪資與政治上仍受差別待遇（如 1927 臺北木工、石工臺人日薪僅約日人一半）；③皇民化運動時期（1937–1945，武官總督）：因應中日戰爭與二戰動員，推動國語（日語）家庭、改日本姓名、參拜神社，並徵召臺籍兵協助作戰，亦有臺灣婦女被迫充當慰安婦。",
      "cue": "第一站先回到 1895 年的臺北與馬關，核對甲午戰敗、藍地黃虎旗與臺灣民主國興亡的關鍵證據！",
      "steps": [
        {
          "id": "tw95-republic",
          "label": "追查 1895 馬關條約與臺灣民主國抗日",
          "fragment": "黃虎永清",
          "year": "西元 1894–1895 年",
          "place": "馬關・臺北・彰化與臺南",
          "title": "清廷在馬關割讓臺灣後，臺灣官民為何高舉「藍地黃虎旗」成立臺灣民主國？結局如何？",
          "lead": "國立臺灣博物館內珍藏著威武的「藍地黃虎旗」歷史摹本。依序點選左側的 1894 甲午戰爭與馬關條約、中央的藍地黃虎旗與「永清」年號，以及右側的日軍攻臺路線與武裝抗日。",
          "investigation": {
            "media": "tw95Republic",
            "alt": "國立臺灣博物館典藏之 1895 年臺灣民主國國旗「藍地黃虎旗」歷史文物展示實景照片。",
            "caption": "國立臺灣博物館藏「藍地黃虎旗」（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "tr-treaty",
                "label": "1894 甲午戰爭與馬關條約",
                "x": 20,
                "y": 54
              },
              {
                "clue": "tr-flag",
                "label": "藍地黃虎旗與年號「永清」",
                "x": 52,
                "y": 44
              },
              {
                "clue": "tr-fall",
                "label": "領袖離臺與五十年殖民開端",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "tr-treaty",
              "title": "左側條約檔案｜1894 因朝鮮問題爆發甲午戰爭，1895 年 4 月簽《馬關條約》割讓臺澎",
              "excerpt": [
                "zh-Hant",
                "光緒 20 年（1894 年，歲次甲午），中、日為協助朝鮮平定內亂出兵，亂平後日方圖謀朝鮮拒不撤兵而爆發甲午戰爭。隔年（1895 年 4 月）清廷戰敗，被迫與日本簽訂《馬關條約》，將臺灣與澎湖永久割讓給日本！",
                "甲午戰爭與馬關條約 · 依課本第 82 頁整理"
              ],
              "note": "切記時間軸先後：1894 甲午戰爭爆發 → 1895 年 4 月簽訂馬關條約 → 1895 年 5 月臺灣民主國成立！",
              "sources": [
                "g7dFormosaFlag"
              ]
            },
            {
              "id": "tr-flag",
              "title": "中央藍地黃虎旗｜臺灣官民成立「臺灣民主國」，年號「永清」意為永遠效忠清帝國",
              "excerpt": [
                "zh-Hant",
                "1895 年 5 月臺灣官民不願受日本統治，籌組「臺灣民主國」，以「藍地黃虎旗」為國旗、定年號為「永清」（表達永遠效忠清帝國、期待列強干涉收回），並推舉末代巡撫唐景崧為總統、丘逢甲為義軍統領、黑旗軍劉永福為大將軍！",
                "臺灣民主國 · 依課本第 82 頁整理"
              ],
              "note": "點選下方藍地黃虎旗圖像放大細看：為什麼選擇「虎」而不是「龍」？因為清帝國國旗為黃龍旗，用「黃虎」象徵臣屬大清而非僭越稱帝！",
              "image": {
                "media": "g7dl1Flag",
                "alt": "1895 年臺灣民主國國旗「藍地黃虎旗」彩色歷史旗幟復原圖像。",
                "caption": "1895 年臺灣民主國「藍地黃虎旗」（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "g7dFormosaFlag"
              ]
            },
            {
              "id": "tr-fall",
              "title": "右側接收戰火｜日軍自澳底登陸一路南下，兵力懸殊下領袖相繼離臺、民主國瓦解",
              "excerpt": [
                "zh-Hant",
                "日軍自北臺灣澳底登陸後一路攻占基隆、臺北、新竹、彰化八卦山直至臺南。由於兵力與武器裝備遠不如日本，唐景崧、丘逢甲與劉永福（1895 年 10 月離臺）先後內渡，臺灣民主國隨之瓦解，日本正式展開在臺灣五十年的殖民統治。",
                "乙未抗日 · 依課本第 82 頁整理"
              ],
              "note": "紙上條約簽完並不代表立刻完成統治——日軍仍花了近半年激戰才逐一平定各地反抗！",
              "sources": [
                "g7dFormosaFlag"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "1895 年清廷簽訂《馬關條約》割讓臺灣、澎湖後，臺灣官民迅速成立「臺灣民主國」、定年號「永清」並高舉藍地黃虎旗。這項行動最核心的歷史意義為何？",
            "options": [
              [
                "resist",
                "抗拒日本接收並表達仍效忠清帝國的立場，反映紙上割讓條約與實際建立統治之間仍歷經地方武裝反抗"
              ],
              [
                "indep_qing",
                "為了推翻清朝光緒皇帝、與日本聯手驅逐歐洲洋行勢力"
              ],
              [
                "success",
                "成功擊退登陸澳底的日軍，讓臺灣自 1895 年起維持獨立共和國長達五十年"
              ]
            ],
            "answer": [
              "resist"
            ],
            "hint": "年號「永清」＝永遠效忠清帝國；目的是抗拒日本接收，但終因軍力懸殊於同年 10 月瓦解！"
          },
          "seal": "第一枚時光碎片「黃虎永清」入手！下一站走進臺灣總督府與街頭派出所，拆解六三法、千手觀音警察大人與連坐保甲制度！",
          "nextLabel": "前往總督府追查六三法與警察保甲"
        },
        {
          "id": "tw95-control",
          "label": "解密總督專制六三法與警察保甲網",
          "fragment": "六三保甲",
          "year": "西元 1896–1945 年",
          "place": "臺北臺灣總督府與全臺街庄",
          "title": "為什麼日治時期的臺灣總督權傾一時？基層民眾又為何既敬畏警察「大人」又害怕「連坐法」？",
          "lead": "威嚴聳立的臺灣總督府紅磚塔樓俯瞰著臺北城。依序點選左側的「六三法」總督專制、中央的「千手觀音」警察大人職責，以及右側的保甲連坐與壯丁團。",
          "investigation": {
            "media": "tw95Control",
            "alt": "1919 年落成之臺灣總督府（今總統府）歷史建築實景老照片。",
            "caption": "臺灣總督府（今總統府）歷史建築實景（Wikimedia Commons，CC BY 2.0）",
            "points": [
              {
                "clue": "tc-63",
                "label": "總督府與「六三法」大權",
                "x": 20,
                "y": 54
              },
              {
                "clue": "tc-police",
                "label": "千手觀音「警察大人」",
                "x": 52,
                "y": 46
              },
              {
                "clue": "tc-baojia",
                "label": "保甲連坐法與壯丁團",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "tc-63",
              "title": "左側權力核心｜日本國會頒布「六三法」，總督集行政、立法、軍權於一身成專制體制",
              "excerpt": [
                "zh-Hant",
                "日本統治之初視臺灣為有別於日本內地的特殊殖民地，設立臺灣總督府作為最高統治機構（1919 年落成之建築即今總統府）。日本國會更頒布「法律第六十三號」，簡稱「六三法」，授權臺灣總督可自行公布等同法律效力的命令！總督因此掌握行政、立法與指揮軍隊三大權力，形成高度集權的「總督專制體制」！",
                "總督專制 · 依課本第 82 頁整理"
              ],
              "note": "點選下方臺灣總督府歷史實景放大檢視：「六三法」打破了現代民主的行政立法分權，讓總督在臺灣擁有近乎不受制衡的統治大權！",
              "image": {
                "media": "g7dl1Gov",
                "alt": "日治時期臺灣總督府紅磚建築與塔樓歷史照片。",
                "caption": "日治時期臺灣總督府（今總統府）歷史實景（Wikimedia Commons）"
              },
              "sources": [
                "g7dSotokufu"
              ]
            },
            {
              "id": "tc-police",
              "title": "中央「千手觀音」海報｜警察廣設派出所無所不管，臺人敬畏稱「大人」",
              "excerpt": [
                "zh-Hant",
                "總督府在全臺廣設派出所實施嚴密警察制度。當年官方宣傳海報甚至把警察畫成「千手觀音」，細數其六大職責：①左側通行（交通管理）、②思想取締（監控言論與政治活動）、③犯人逮捕（治安與鎮壓抗日）、④惡疫預防（現代衛生防疫）、⑤蕃人授產（進駐山區推農耕）、⑥救助救護（防災救災）——警察無所不管，臺灣民眾極為敬畏，尊稱為「大人」！",
                "警察制度 · 依課本第 83 頁整理"
              ],
              "note": "記住課本圖 2-1-4 的超經典意象：警察＝「千手觀音」＝無所不管的「大人」！",
              "sources": [
                "g7dSotokufu"
              ]
            },
            {
              "id": "tc-baojia",
              "title": "右側基層監控｜沿用清代「保甲制度」（十戶一甲、十甲一保＋連坐法）與青年「壯丁團」",
              "excerpt": [
                "zh-Hant",
                "為了把控制力深入每一戶人家，總督府巧妙沿用清代地方組織實施「保甲制度」：以十戶為一甲（設甲長）、十甲為一保（設保正），負責輔佐警察、傳達政令、調查戶口、監督衛生、監修道路，更厲害的是實施「連坐法」——只要一家或一人犯罪，同保甲民眾都要連帶受罰！另將保甲內青壯年男子編成「壯丁團」協助救災與地方事務，使人民彼此互相監視、人人自危！",
                "保甲與壯丁團 · 依課本第 83、88 頁整理"
              ],
              "note": "日治初期最牢固的統治鐵三角：上層「總督六三法」＋基層「警察大人」＋民間連坐「保甲與壯丁團」！",
              "sources": [
                "g7dSotokufu"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將日治時期建立殖民統治秩序的四項核心制度，與其運作方式或歷史影響精準配對",
            "rows": [
              [
                "r_63",
                "法律第六十三號（六三法）"
              ],
              [
                "r_police",
                "廣設派出所的警察「大人」（千手觀音海報）"
              ],
              [
                "r_baojia",
                "沿用清代組織的「保甲制度」"
              ],
              [
                "r_youth",
                "由保甲內青壯年男子組成的「壯丁團」"
              ]
            ],
            "options": [
              [
                "o_youth",
                "在保甲體系下協助救災、維護治安與執行地方基層事務。"
              ],
              [
                "o_63",
                "授權臺灣總督發布具法律效力命令，集行政、立法、軍權於一身成總督專制。"
              ],
              [
                "o_baojia",
                "十戶一甲、十甲一保並採「連坐法」，一家犯罪同保甲連帶受罰以嚴控社會。"
              ],
              [
                "o_police",
                "身兼交通、思想取締、逮捕、防疫、蕃人授產與救災，深入管理臺灣日常。"
              ]
            ],
            "answer": [
              "o_63",
              "o_police",
              "o_baojia",
              "o_youth"
            ],
            "hint": "六三法＝總督大權；警察＝千手觀音無所不管；保甲＝十戶一甲連坐法；壯丁團＝青壯年助救災與地方事務！"
          },
          "seal": "第二枚時光碎片「六三保甲」到手！最後一站搭上課本學習活動的時光機，一口氣看透日本治臺五十年的三大政策階段！",
          "nextLabel": "前往三階段時光機解密西來庵與皇民化"
        },
        {
          "id": "tw95-stages",
          "label": "解密治臺三階段：無方針、內地延長到皇民化",
          "fragment": "三階轉折",
          "year": "西元 1895–1945 年",
          "place": "臺南噍吧哖・臺北與桃園神社",
          "title": "從武裝抗日西來庵事件、文官總督「日臺合一」到戰時「皇民化運動」，日本治臺為何三度轉彎？",
          "lead": "桃園神社古木參天、石階通往木造拜殿，見證了 1937 年後皇民化運動遍建神社的戰時歲月。依序點選左側的無方針與 1915 西來庵事件、中央的內地延長與差別工資，以及右側的 1937 皇民化動員。",
          "investigation": {
            "media": "tw95Stages",
            "alt": "日治時期保存最完整的日本神社建築「桃園神社（今桃園忠烈祠）」石階與木造拜殿實景照片。",
            "caption": "桃園神社（今桃園忠烈祠）歷史建築實景（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "ts-1",
                "label": "1895–1919 無方針與西來庵",
                "x": 20,
                "y": 54
              },
              {
                "clue": "ts-2",
                "label": "1919–1937 內地延長主義",
                "x": 52,
                "y": 46
              },
              {
                "clue": "ts-3",
                "label": "1937–1945 皇民化與二戰動員",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "ts-1",
              "title": "左側第一階段｜無方針主義（1895–1919・武官總督）與 1915 余清芳「西來庵（噍吧哖）事件」",
              "excerpt": [
                "zh-Hant",
                "治臺初期採「無方針主義」（武官總督），依臺灣實際情況漸進施政，一面尊重舊慣收攬人心、一面武力鎮壓抗日。1915 年余清芳以臺南西來庵為基地、藉宗教組織攻打噍吧哖（今臺南玉井）派出所，爆發漢人規模最大、傷亡最慘重的武裝抗日「西來庵事件（噍吧哖事件）」！事後漢人體認武力懸殊，轉向以非武裝政治社會運動爭取權益！",
                "無方針主義 · 依課本第 84–85 頁整理"
              ],
              "note": "點選下方 1915 年西來庵（噍吧哖）事件珍貴歷史報導照片放大觀察：這場事件是漢人武裝抗日與非武裝民權運動的重大分水嶺！",
              "image": {
                "media": "g7dl1Xilai",
                "alt": "1915 年西來庵（噍吧哖）事件後臺南噍吧哖街區與審判歷史剪報照片。",
                "caption": "1915 年西來庵（噍吧哖）事件歷史照片（Wikimedia Commons，Public Domain）"
              },
              "sources": [
                "g7dTapani1915"
              ]
            },
            {
              "id": "ts-2",
              "title": "中央第二階段｜內地延長主義（1919–1937・文官總督）：受民族自決衝擊，號稱「日臺合一」卻仍不平等",
              "excerpt": [
                "zh-Hant",
                "第一次世界大戰（1914–1918）後美國總統威爾遜提倡「民族自決」思潮席捲全球，臺灣知識分子紛紛爭取自治。日本政府遂改派文官總督，採行「內地延長主義」——強調臺灣是日本內地延伸、標榜「日臺合一」並延長日本本國法律以安撫民心。但對照課本 1927 年臺北市一日工資表，臺人木工（1.8 圓）、石工（2 圓）日薪仍只有日人（3.5 圓、4 圓）的一半左右，差別待遇從未真正消失！",
                "內地延長主義 · 依課本第 84–85、88 頁整理"
              ],
              "note": "超愛考的關鍵轉折！看到「一戰後」「民族自決」「文官總督」「日臺合一」＝第二階段「內地延長主義（1919–1937）」！",
              "sources": [
                "g7dTapani1915"
              ]
            },
            {
              "id": "ts-3",
              "title": "右側第三階段｜皇民化運動（1937–1945・武官總督）：中日開戰動員，說日語改姓名參拜神社與從軍",
              "excerpt": [
                "zh-Hant",
                "1937 年中日全面戰爭爆發（1939 二戰開打），日本為充分動員臺灣人力物資，改回武官總督並強推「皇民化運動」：要求臺人說國語（認證「國語家庭」）、改日本姓名（如「高」改「高森」）、參拜神社並毀損傳統廟宇、鼓勵日式生活，欲將臺人改造成效忠天皇的皇國子民！同時徵召臺灣青年出征協助作戰，亦有臺灣婦女被迫充當「慰安婦」，成為戰火下的無辜犧牲者。",
                "皇民化運動 · 依課本第 85、88 頁整理"
              ],
              "note": "總督任用順序很好記：武官（無方針）→ 文官（內地延長）→ 武官（皇民化戰爭動員）！",
              "sources": [
                "g7dTapani1915"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "依時間先後順序排列日治時期臺灣政治與社會變遷的四個關鍵情境（對應課本時光機活動！）",
            "options": [
              [
                "s_koumin",
                "1937 年起皇民化運動（武官總督）：推廣國語家庭、改日本姓、參拜神社並徵召臺籍青年從軍"
              ],
              [
                "s_extend",
                "1919 年起內地延長主義（文官總督）：因應一戰後「民族自決」思潮，標榜日臺合一並延用日本法制"
              ],
              [
                "s_1895",
                "1895 年清廷簽訂馬關條約割臺，臺人籌組臺灣民主國抗日未果，開啟殖民統治"
              ],
              [
                "s_xilai",
                "1895–1919 年無方針主義（武官總督）：藉警察保甲連坐控管，1915 年鎮壓規模最大的余清芳西來庵事件"
              ]
            ],
            "answer": [
              "s_1895",
              "s_xilai",
              "s_extend",
              "s_koumin"
            ],
            "hint": "順序：1895 割臺民主國 → 1895–1919 無方針＋1915 西來庵 → 1919–1937 內地延長（民族自決）→ 1937–1945 皇民化！"
          },
          "seal": "恭喜集齊〈割臺、臺灣民主國與總督專制〉三枚時光碎片！整理證據寫下你的結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：1895 年《馬關條約》後日本如何建立起嚴密的總督專制與基層控制網？五十年殖民統治又為何依序轉變為無方針主義、內地延長主義與皇民化運動三個階段？",
        "example": "1894 年甲午戰爭清廷戰敗，1895 年簽訂《馬關條約》割讓臺澎；臺灣官民雖籌組「臺灣民主國」（藍地黃虎旗、年號「永清」）抵抗，仍因軍力懸殊瓦解。日本隨即建立「總督專制體制」，藉日本國會頒布的「六三法」授與總督行政、立法與軍權，在基層則以廣設派出所、無所不管的警察「大人」配合實施連坐法的「保甲制度」與「壯丁團」嚴控社會。日本治臺依國內外局勢分為三階段：初期（1895–1919）採無方針主義與武官總督，鎮壓武裝抗日（1915 余清芳西來庵事件規模最大，其後漢人改採非武裝）；一戰後（1919–1937）受「民族自決」思潮衝擊，改派文官總督推行「內地延長主義」標榜日臺合一，但臺人薪資與權益仍受差別待遇；1937 年中日開戰後（1937–1945）改回武官總督強推「皇民化運動」，推廣日語、改姓、參拜神社並徵召臺籍兵與慰安婦以支應總體戰。",
        "sources": [
          "g7dFormosaFlag",
          "g7dSotokufu",
          "g7dTapani1915"
        ]
      }
    },
    {
      "event": "wushe-1930",
      "kicker": "七年級下學期・第 1 課｜1-2 「理蕃」政策與霧社事件",
      "sourceIntro": "七年級臺灣史（七下第 1 課 1-2 與課後閱讀）｜日治「理蕃」政策與 1930 霧社事件：初期總督府全力鎮壓漢人抗日，對山區採「安撫（設校、1911 招待頭目赴日參訪）與防堵（架鐵絲網、築木籬）」並重；1910 年為掠奪山區林木與樟腦資源，推行「五年理蕃計畫」，動員軍警武力迫使原住民歸順、收繳武器彈藥、架電話線測量開發山林，原住民被迫以勞力換物資並飽受警察虐待與繁重勞役。1930 年 10 月 27 日，南投霧社賽德克族（當時被歸為泰雅族）馬赫坡社頭目莫那魯道領導爆發規模最大的原住民抗日「霧社事件」，總督府出動軍警、大砲、毒氣、飛機鎮壓致原民慘重傷亡。事件震撼海內外：官方《臺灣日日新報》稱「凶蕃」並審查刪白臺人《臺灣新民報》批評勞役報導，1931 年 1 月臺灣民眾黨發電報給日本國會揭露長期壓榨與警察殘暴，迫使臺灣總督下臺。事後總督府調整政策，強調善待卻將山區原住民大規模「集團移住」至山下便於監視並強推農耕教育，徹底改變部落組織；二戰後期部分原住民自願或受徵調組成「高砂義勇隊」赴南洋作戰（今新北烏來設紀念園區）。",
      "title": "五年理蕃計畫與 1930 霧社事件",
      "checked": "2026-12-16",
      "film": [
        "wusheVideo",
        "wushePoster",
        "wusheTranscript"
      ],
      "filmCaption": "35mm 電影實拍情境重建 · Callirrhoe 臺灣華語旁白 · 繁中字幕",
      "subtitle": "總督府為何發動「五年理蕃計畫」深入山林？1930 年霧社事件如何震撼日本帝國，又怎樣改寫原住民族的命運？",
      "era": "西元 1910–1945 年",
      "scene": "西元 1910–1945 年｜南投霧社・臺灣中央山區與新北烏來",
      "opening": "清末沈葆楨開山撫番未能完全控制的臺灣高山林野，到了日治時期因蘊藏龐大的木材與樟腦資源，成為總督府勢在必得的寶庫！從初期的「安撫與防堵」，到 1910 年大舉動員軍警入山的「五年理蕃計畫」，原住民不只失去武器與獵場，更被迫承受沉重勞役與警察羞辱。1930 年 10 月 27 日，南投霧社馬赫坡社頭目莫那魯道終於率族人憤而起事！總督府為何動用飛機與毒氣鎮壓？當時的官方報紙、臺灣新民報與臺灣民眾黨又各自發出什麼聲音？啟動三個座標，直擊霧社事件真相！",
      "bridge": "緊扣七下第 1 課 1-2〈「理蕃」政策與霧社事件〉與課後閱讀〈震撼總督府的霧社事件〉，培養媒體立場對讀能力！",
      "method": "對讀《臺灣日日新報》、《臺灣新民報》與臺灣民眾黨電報三方史料，辨識殖民媒體審查與多元觀點",
      "insight": "日治初期總督府忙於平定平地漢人抗日，對山區原住民先採「安撫與防堵」政策：一面設校、1911 年招待歸順頭目前往日本參訪現代化成果以攏絡，一面架設鐵絲網、築木籬防堵反抗部落。1910 年起，為大規模掠奪山區林木與樟腦資源，推行「五年理蕃計畫」，動員軍警武力深入山區迫使部落歸順、收繳武器彈藥並架設電話線嚴密掌控；山林資源被奪走後原住民被迫靠勞力換取物資，更飽受駐山警察虐待與繁重勞役。長期壓迫終在 1930 年 10 月 27 日引爆規模最大的原住民抗日「霧社事件」：賽德克族馬赫坡社頭目莫那魯道率眾襲擊日人，總督府竟動用軍警、大砲、飛機與毒氣血腥鎮壓造成慘重傷亡。面對危機，官方《臺灣日日新報》將起事者貶為「凶蕃」，臺人創辦的《臺灣新民報》因批評勞役壓榨遭審查大量刪文；1931 年 1 月臺灣民眾黨致電日本國會揭露警察殘暴與長期壓榨，國內外強大輿論壓力迫使臺灣總督下臺！事後總督府雖調整政策強調「一視同仁」，實際上卻將山區原住民大規模「集團移住」至山下新部落嚴密監視並改變傳統文化；二戰後期更將部分原住民編成「高砂義勇隊」遠赴南洋叢林作戰。",
      "cue": "第一站先走入 1910 年代的臺灣山林，拆解安撫防堵與「五年理蕃計畫」如何一步步壓縮原住民的生存與尊嚴！",
      "steps": [
        {
          "id": "ws-policy",
          "label": "追查安撫防堵與 1910「五年理蕃計畫」",
          "fragment": "理蕃掠林",
          "year": "西元 1895–1920 年代",
          "place": "臺灣中央山脈與原住民部落",
          "title": "日本對原住民為何從「安撫防堵」轉為 1910 年「五年理蕃計畫」？這對部落生計造成什麼衝擊？",
          "lead": "歷史鏡頭定格了日治初期臺灣原住民山區部落的身影。依序點選左側的安撫參訪與鐵絲網防堵、中央的 1910 五年理蕃計畫掠奪林木樟腦，以及右側的武器收繳、勞役與警察虐待。",
          "investigation": {
            "media": "wushePolicy",
            "alt": "日治時期臺灣原住民族與山區聚落珍貴黑白歷史照片。",
            "caption": "日治時期臺灣原住民歷史影像（Wikimedia Commons，Public Domain）",
            "points": [
              {
                "clue": "wp-early",
                "label": "初期安撫參訪與鐵絲網防堵",
                "x": 20,
                "y": 54
              },
              {
                "clue": "wp-5yr",
                "label": "1910 五年理蕃計畫奪林木樟腦",
                "x": 52,
                "y": 46
              },
              {
                "clue": "wp-labor",
                "label": "收繳武器、勞役與警察虐待",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "wp-early",
              "title": "左側初期雙軌｜一面設校、1911 招待頭目赴日參訪「安撫」，一面築鐵絲網木籬「防堵」",
              "excerpt": [
                "zh-Hant",
                "日治初期總督府全力對付漢人武裝抗日，對山區先採「安撫與防堵」：一方面設學校引進現代文明、甚至在 1911 年招待歸順的部落「頭目」赴日本參訪見識國力以資籠絡；另一方面則在山區架設通電鐵絲網、築木籬（隘勇線）防堵未歸順原住民並限制其活動範圍！",
                "安撫與防堵 · 依課本第 86 頁整理"
              ],
              "note": "「頭目」正是日治時期對原住民部落領袖的統稱；招待赴日參訪（內地觀光）既是示好，也是展示帝國威懾力！",
              "sources": [
                "g7dWushePolicy"
              ]
            },
            {
              "id": "wp-5yr",
              "title": "中央 1910 五年理蕃計畫｜為掠奪山區林木與樟腦資源，動員軍警武力深入山區架電話線",
              "excerpt": [
                "zh-Hant",
                "平地秩序漸穩後，總督府垂涎臺灣山區豐富的林木與樟腦資源，遂於西元 1910 年推動「五年理蕃計畫」：大舉動員軍警力量深入山區武力逼降，並收繳原住民賴以狩獵自衛的武器與彈藥，同步展開測量、架設山區電話線，積極開發山林資源！",
                "五年理蕃計畫 · 依課本第 86 頁整理"
              ],
              "note": "點選下方日治時期臺灣原住民珍貴歷史照片放大觀察：當山林被劃為國有並交給日本資本家開發，原住民的傳統領域瞬間淪為殖民資源庫！",
              "image": {
                "media": "g7dl1Wspolicy",
                "alt": "日治時期臺灣原住民部落族人珍貴歷史黑白照片。",
                "caption": "日治時期臺灣原住民歷史影像（Wikimedia Commons，Public Domain）"
              },
              "sources": [
                "g7dWushePolicy"
              ]
            },
            {
              "id": "wp-labor",
              "title": "右側壓迫根源｜山林被奪被迫勞力換物資，加上沉重勞役與駐山警察虐待積怨爆發",
              "excerpt": [
                "zh-Hant",
                "隨著山區資源被大量採伐，原住民原本自給自足的狩獵生活被迫崩解，只能靠出賣勞力換取生活物資；再加上駐紮山地的日本警察握有生殺大權、動輒虐待羞辱，又強徵原住民扛運木材負擔繁重勞役，終於埋下反抗的火種！",
                "壓迫與積怨 · 依課本第 86 頁整理"
              ],
              "note": "看見因果鏈了嗎？掠奪林木樟腦（動機）→ 1910 五年理蕃計畫（手段）→ 勞役壓榨與警察虐待（積怨）→ 1930 霧社事件爆發！",
              "sources": [
                "g7dWushePolicy"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "西元 1910 年臺灣總督府之所以從初期的「安撫與防堵」轉為大規模武力推進「五年理蕃計畫」，最關鍵的經濟與統治動機為何？",
            "options": [
              [
                "resource",
                "為了掠奪山區豐富的林木與樟腦資源，動員軍警武力逼降部落、收繳武器並加強對山林的掌控"
              ],
              [
                "protect",
                "為了協助原住民劃設保護區並歸還清代被漢人侵占的西部平原土地"
              ],
              [
                "retreat",
                "為了全面撤離山區所有日本警察與電話線，讓部落恢復完全獨立自治"
              ]
            ],
            "answer": [
              "resource"
            ],
            "hint": "課本第 86 頁開宗明義點破：1910 年推動「五年理蕃計畫」的核心目的是「掠奪山區林木及樟腦資源」！"
          },
          "seal": "第一枚時光碎片「理蕃掠林」入手！下一站直奔 1930 年 10 月 27 日的南投霧社山城，目擊莫那魯道起事與帝國無情的現代武器鎮壓！",
          "nextLabel": "前往 1930 霧社追查莫那魯道起事"
        },
        {
          "id": "ws-uprising",
          "label": "追查 1930 莫那魯道與霧社事件鎮壓",
          "fragment": "霧社悲歌",
          "year": "西元 1930 年 10 月",
          "place": "南投仁愛鄉・霧社馬赫坡社",
          "title": "1930 年莫那魯道為何率賽德克族人發動「霧社事件」？總督府又動用了哪些現代武器鎮壓？",
          "lead": "歷史老照片凝結了 1930–1931 年霧社山區動盪後的族人身影。依序點選左側的賽德克族頭目莫那魯道、中央的 1930 霧社起事與現代武器鎮壓，以及右側的總督下臺震撼。",
          "investigation": {
            "media": "wusheUprising",
            "alt": "1931 年霧社事件後南投山區原住民族人集會歷史黑白照片。",
            "caption": "1931 年霧社事件相關歷史影像（Wikimedia Commons，Public Domain）",
            "points": [
              {
                "clue": "wu-mona",
                "label": "馬赫坡社頭目莫那魯道",
                "x": 20,
                "y": 54
              },
              {
                "clue": "wu-attack",
                "label": "大砲、毒氣與飛機鎮壓",
                "x": 52,
                "y": 46
              },
              {
                "clue": "wu-fall",
                "label": "國際譴責迫使總督下臺",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "wu-mona",
              "title": "左側部落領袖｜莫那魯道（1882–1930）為賽德克族馬赫坡社頭目（當時被歸為泰雅族）",
              "excerpt": [
                "zh-Hant",
                "位於今南投縣仁愛鄉霧社地區的馬赫坡社頭目莫那魯道（賽德克族，日治當時被歸類為泰雅族），因族人長期承受沉重木材勞役、工資遭剋扣及警察暴力壓迫，終在西元 1930 年 10 月 27 日聯合霧社六個部落趁公學校聯合運動會襲殺日人，引發日治時期規模最大的原住民武裝抗日事件——「霧社事件」！",
                "莫那魯道 · 依課本第 87 頁整理"
              ],
              "note": "點選下方霧社馬赫坡社莫那魯道故居實景照片：細心辨認族名——莫那魯道是「賽德克族」（2008 年獲正名），日治當時被歸在泰雅族！",
              "image": {
                "media": "g7dl1Wsmona",
                "alt": "南投縣仁愛鄉霧社事件領袖莫那魯道故居入口實景照片。",
                "caption": "莫那魯道故居實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "g7dMonaRudao"
              ]
            },
            {
              "id": "wu-attack",
              "title": "中央慘烈鎮壓｜總督府出動大批軍警，竟動用大砲、飛機與毒氣造成族人慘重傷亡",
              "excerpt": [
                "zh-Hant",
                "霧社事件爆發後，臺灣總督府顏面盡失，立刻出動大批軍警圍剿；面對熟悉高山險境的賽德克戰士，日軍竟然違反國際公約動用大砲、轟炸飛機與毒氣（催淚性毒氣彈）等先進武器強力鎮壓，造成起事部落男女老幼傷亡極為慘重！",
                "武力鎮壓 · 依課本第 87 頁整理"
              ],
              "note": "對比兩個「規模最大」的抗日事件：漢人武裝抗日規模最大＝1915 余清芳「西來庵事件」；原住民武裝抗日規模最大＝1930 莫那魯道「霧社事件」！",
              "sources": [
                "g7dMonaRudao"
              ]
            },
            {
              "id": "wu-fall",
              "title": "右側政治地震｜日本國內與國際輿論同聲譴責殘酷鎮壓，臺灣總督被迫引咎下臺",
              "excerpt": [
                "zh-Hant",
                "霧社原被總督府吹噓為「理蕃模範區」，卻爆發震驚全球的大規模起事與毒氣鎮壓！日本國內媒體、國會在野黨與國際輿論紛紛嚴詞譴責並追究政治責任，最終迫使臺灣總督與相關高官引咎下臺，重創日本殖民神話！",
                "震動總督府 · 依課本第 87、89 頁整理"
              ],
              "note": "這起事件究竟如何在當時的報紙上掀起輿論大戰？下一站我們就來對讀三種截然不同的歷史報導！",
              "sources": [
                "g7dMonaRudao"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "比較 1915 年「西來庵事件」與 1930 年「霧社事件」，下列哪一項說明完全符合課本史實？",
            "options": [
              [
                "both",
                "西來庵事件由余清芳領導，為漢人規模最大武裝抗日；霧社事件由賽德克族莫那魯道領導，為原住民規模最大武裝抗日並迫使臺灣總督下臺"
              ],
              [
                "swap",
                "西來庵事件發生於南投霧社、由莫那魯道領導；霧社事件發生於臺南玉井、由余清芳領導"
              ],
              [
                "peace",
                "兩起事件皆採非武裝請願方式向日本國會遞交陳情書，並未發生任何流血衝突"
              ]
            ],
            "answer": [
              "both"
            ],
            "hint": "1915 臺南玉井余清芳＝漢人最大武裝抗日（西來庵）；1930 南投莫那魯道＝原住民最大武裝抗日（霧社）！"
          },
          "seal": "第二枚時光碎片「霧社悲歌」入手！最後一站對讀官民報紙如何報導霧社事件，並追查事後的「集團移住」與二戰「高砂義勇隊」！",
          "nextLabel": "對讀霧社媒體視角與高砂義勇隊"
        },
        {
          "id": "ws-media",
          "label": "對讀霧社媒體視角、集團移住與高砂義勇隊",
          "fragment": "輿論移住",
          "year": "西元 1930–1945 年",
          "place": "臺北報社・南投川中島與新北烏來",
          "title": "同樣一場霧社事件，為何官報、臺人報紙與臺灣民眾黨各說各話？事後原住民命運又如何被改寫？",
          "lead": "新北烏來的高砂義勇隊紀念園區靜立山谷，見證原住民從霧社起事、被迫移住到遠征南洋的滄桑。依序點選左側的官民媒體報導立場對讀、中央的集團移住政策調整，以及右側的二戰高砂義勇隊。",
          "investigation": {
            "media": "wusheMedia",
            "alt": "新北市烏來區「高砂義勇隊主題紀念園區」入口碑石與山林實景照片。",
            "caption": "新北烏來高砂義勇隊主題紀念園區實景（Wikimedia Commons，Public Domain）",
            "points": [
              {
                "clue": "wm-press",
                "label": "官報、新民報與民眾黨電報",
                "x": 20,
                "y": 54
              },
              {
                "clue": "wm-move",
                "label": "集團移住山下與文化變遷",
                "x": 52,
                "y": 46
              },
              {
                "clue": "wm-vol",
                "label": "二戰「高砂義勇隊」赴南洋",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "wm-press",
              "title": "左側媒體對讀｜《臺灣日日新報》稱「凶蕃」；《臺灣新民報》批評勞役遭刪白；民眾黨致電日本國會",
              "excerpt": [
                "zh-Hant",
                "課後閱讀揭開了 1930 年的媒體角力：\n① 代表官方立場的《臺灣日日新報》稱起事原住民為「凶蕃」，營造文明對抗野蠻的敘事；\n② 臺灣人創辦的《臺灣新民報》站在同情原住民立場，批評總督府強迫沉重勞役，卻遭新聞審查大量刪文留白；\n③ 1931 年 1 月臺灣民眾黨更直接發電報給日本國會政要與在野黨，痛批事件起因是長期壓榨與駐山警察殘暴貪婪，直接催化總督下臺！",
                "課後閱讀 · 依課本第 89 頁整理"
              ],
              "note": "讀史金律再次驗證：不同立場的媒體報導同一件事，用詞與歸因截然不同——學會交叉比對才不被單一宣傳牽著走！",
              "sources": [
                "g7dTakasago"
              ]
            },
            {
              "id": "wm-move",
              "title": "中央政策調整｜表面宣稱「一視同仁」，實則將山區原住民大規模「集團移住」至山下嚴密監視",
              "excerpt": [
                "zh-Hant",
                "霧社事件後新任總督檢討理蕃政策，表面強調警察應善待原住民、對待「一視同仁」，實際上卻將山區原住民大規模「集團移住」到山下新規劃的聚落，就近實施嚴密監視並加強日語教育與定耕農作，使原住民原有的部落組織形態與傳統文化遭到更劇烈的改變！",
                "政策調整 · 依課本第 87、89 頁整理"
              ],
              "note": "別被「善待、一視同仁」字眼騙了——集團移住山下讓原住民離開熟悉的高山祖居地，其實讓殖民控制變得更深入徹底！",
              "sources": [
                "g7dTakasago"
              ]
            },
            {
              "id": "wm-vol",
              "title": "右側烏來紀念園區實景｜二戰後期原住民自願或受徵調組成「高砂義勇隊」赴南洋戰場作戰",
              "excerpt": [
                "zh-Hant",
                "霧社事件後原住民意識到難以靠武力對抗日本，逐漸接受統治並受皇民化教育影響。二次大戰（1939–1945）後期，日本看中臺灣原住民優異的山林叢林適應與作戰能力，許多原住民自願或受徵調組成「高砂義勇隊」遠赴菲律賓、新幾內亞等南洋戰場浴血奮戰，今日新北市烏來區即設有高砂義勇隊紀念園區追思陣亡族人。",
                "高砂義勇隊 · 依課本第 87 頁整理"
              ],
              "note": "點選下方新北烏來高砂義勇隊紀念園區實景放大觀察：短短十餘年間，原住民竟從反抗殖民者變成被帝國推上南洋戰場的先鋒，充滿歷史滄桑！",
              "image": {
                "media": "g7dl1Wstakasago",
                "alt": "新北市烏來區高砂義勇隊紀念園區主體紀念碑與園區步道實景照片。",
                "caption": "新北烏來高砂義勇隊紀念園區實景（Wikimedia Commons，Public Domain）"
              },
              "sources": [
                "g7dTakasago"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將 1930 年霧社事件前後的四個歷史關鍵方或政策，與其正確立場或歷史作為配對",
            "rows": [
              [
                "p_nichi",
                "代表官方立場的《臺灣日日新報》"
              ],
              [
                "p_minpo",
                "臺灣人創辦的《臺灣新民報》與臺灣民眾黨"
              ],
              [
                "p_move",
                "霧社事件後總督府推行的「集團移住」"
              ],
              [
                "p_taka",
                "二次世界大戰後期的「高砂義勇隊」"
              ]
            ],
            "options": [
              [
                "o_taka",
                "原住民自願或受徵調遠赴南洋叢林戰場協助日軍作戰，多人陣亡異鄉。"
              ],
              [
                "o_nichi",
                "以「凶蕃」形容起事原住民，試圖將事件定調為不受教化族群的突發暴動。"
              ],
              [
                "o_move",
                "將山區部落大規模遷至山下新規劃聚落以嚴密監視、推行定耕與教育，衝擊傳統組織。"
              ],
              [
                "o_minpo",
                "揭露長期勞役壓榨與警察殘暴（報導屢遭刪文），並電告日本國會促成總督下臺。"
              ]
            ],
            "answer": [
              "o_nichi",
              "o_minpo",
              "o_move",
              "o_taka"
            ],
            "hint": "日日新報＝官方稱凶蕃；新民報／民眾黨＝揭壓榨致電國會；集團移住＝遷山下監視；高砂義勇隊＝赴南洋作戰！"
          },
          "seal": "恭喜集齊〈五年理蕃計畫與 1930 霧社事件〉三枚時光碎片，完整通關七下第 1 課！整理證據寫下結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：總督府的「理蕃」政策如何一步步引爆 1930 年霧社事件？事件爆發後官方媒體、臺灣人輿論與殖民統治政策又出現哪些劇烈衝擊與調整？",
        "example": "日治初期總督府對山區原住民採安撫（設校、1911 頭目赴日參訪）與防堵（鐵絲網、木籬）並重，但為掠奪山林木材與樟腦資源，1910 年推動「五年理蕃計畫」，動員軍警武力逼降、收繳武器並開發山林，使原住民喪失傳統生計並飽受警察虐待與繁重勞役。1930 年 10 月 27 日，賽德克族馬赫坡社頭目莫那魯道率眾發動規模最大的原住民抗日「霧社事件」，日軍竟出動大砲、飛機與毒氣鎮壓致慘重傷亡。面對輿論角力，官方《臺灣日日新報》貶稱「凶蕃」，臺人《臺灣新民報》批評勞役遭審查刪白，1931 年臺灣民眾黨更致電日本國會揭露警察殘暴與長期壓榨，迫使臺灣總督引咎下臺。事後總督府雖改口「善待」，實則將部落大規模「集團移住」至山下嚴密監控並改變傳統文化；二戰後期許多原住民更自願或受徵調組成「高砂義勇隊」赴南洋作戰，深刻見證原住民在殖民帝國下的沉重命運。",
        "sources": [
          "g7dWushePolicy",
          "g7dMonaRudao",
          "g7dTakasago"
        ]
      }
    },
    {
      "event": "rail-1908",
      "kicker": "七年級下學期・第 2 課｜2-1 基礎建設・探究活動〈坐火車玩穿越〉",
      "sourceIntro": "七年級臺灣史（七下第 2 課 2-1、課後閱讀與探究活動）｜日治專賣、三大調查、統一貨幣與鐵道建設：治臺初期臺灣財政仰賴日本國庫補助，民政長官後藤新平將鴉片、樟腦等列入專賣（1897 鴉片專賣），1896–1906 財政圖顯示收入大增達成財政獨立。總督府推動三大調查：① 1905 第一次人口普查掌握人力；② 土地調查確立地籍使田賦大增；③ 林野調查將大量林野收歸國有賣給資本家開發，壓縮原住民生存空間。1899 成立臺灣銀行發行銀行券統一貨幣解決清代幣制混亂。交通上：1908 完成基隆至高雄西部縱貫鐵路（總工程師長谷川謹介、臺中公園全通式、臺北臺灣鐵道飯店），打破南北溪流阻隔、催生鐵路便當觀光與「島內一體」集體意識；並整建基隆港（全臺首座現代化港口）與高雄港、設郵局電報。探究活動〈坐火車玩穿越〉對照四條鐵道：1890 劉銘傳獅球嶺隧道（客貨運）、1909 鹽水港製糖新營五分車（運甘蔗）、1912 總督府阿里山森鐵（運木材）、1921 臺陽礦業基隆顏家平溪線（運煤礦），揭示鐵道除官方外亦有民間出資，且常導致部分傳統港口衰退、車站成新市鎮中心與周邊地價上漲。",
      "title": "專賣、三大調查與西部縱貫鐵路",
      "checked": "2026-12-16",
      "film": [
        "rail08Video",
        "rail08Poster",
        "rail08Transcript"
      ],
      "filmCaption": "35mm 電影實拍情境重建 · Callirrhoe 臺灣華語旁白 · 繁中字幕",
      "subtitle": "後藤新平如何讓殖民政府達成財政獨立？1908 年西部縱貫鐵路與滿布全臺的產業支線，又如何改寫臺灣的空間與認同？",
      "era": "西元 1897–1921 年",
      "scene": "西元 1897–1921 年｜臺北・基隆・臺中・阿里山與高雄",
      "opening": "日本剛接管臺灣時，每年還得從日本國庫掏出大筆預算補貼臺灣！民政長官後藤新平接手後，只花不到十年就讓臺灣轉虧為盈、甚至支撐起龐大的鐵路、港口與調查工程——他的秘密武器究竟是什麼？從鴉片樟腦專賣、1905 首次人口普查、土地林野調查與臺灣銀行統一貨幣，到 1908 年基隆直達高雄的西部縱貫鐵路全通，這條鐵軌不只運載米糖貨物，竟還意外在臺灣人心裡種下了「島內一體」的共同意識！啟動三個座標，登上穿越百年的鐵道列車！",
      "bridge": "完整融合七下第 2 課 2-1〈基礎建設〉、課後閱讀〈基隆打狗一日通〉與壓軸探究活動〈坐火車，玩穿越〉！",
      "method": "判讀 1896–1906 臺灣財政圖、臺灣銀行券與四條鐵道興築表，分析基礎建設在殖民經濟與空間變遷上的雙重效應",
      "insight": "日本治臺初期臺灣財政仰賴國庫補助，後藤新平任民政長官後將鴉片（1897）、樟腦等收歸「專賣」，財政收入劇增並擺脫日本國庫補助（1896–1906 財政圖）。為建立統治基礎與資本家投資環境，總督府展開三大基礎工程：①三大調查：1905 第一次人口普查（掌握人口與人力資源）、土地調查（確立地籍使田賦收入暴增）、林野調查（將大批無契山林收歸國有再售予資本家，壓縮原住民生活空間）；②統一貨幣：1899 成立臺灣銀行發行銀行券，終結清代各國貨幣混亂局面；③交通通訊建設：總工程師長谷川謹介歷時九年於 1908 年完成基隆至高雄的「西部縱貫鐵路」（於臺中公園辦全通式、臺北建全臺首座西式「臺灣鐵道飯店」），另整建基隆港與高雄港並廣設郵局電報。縱貫線打破東西向溪流對南北陸路的阻隔，既便利軍政控制與產業運輸，也孕育月臺便當、鐵道旅遊文化，更讓各地民眾頻繁交流而逐漸形成「島內一體」的臺灣人共同體意識！透過探究活動比對四條鐵道（1890 清末劉銘傳獅球嶺隧道、1909 鹽水港製糖新營五分車運甘蔗、1912 總督府阿里山森鐵運木材、1921 臺陽礦業基隆顏家平溪線運煤礦），可見臺灣鐵道早於清末起步、日治大舉擴張與資源開發緊密相關、且除官方外亦有民間資本興築，並造成傳統河港衰退、車站成新市鎮中心及周邊地價上升。",
      "cue": "第一站先回到 1897–1905 年的臺北金融與行政中心，解密後藤新平專賣財政、三大調查與臺灣銀行統一貨幣！",
      "steps": [
        {
          "id": "rl-survey",
          "label": "追查專賣財政、三大調查與臺灣銀行",
          "fragment": "專賣銀券",
          "year": "西元 1897–1905 年",
          "place": "臺北總督府與全臺山林田野",
          "title": "總督府如何靠專賣制度達成財政獨立？人口、土地、林野三大調查與臺灣銀行各帶來什麼影響？",
          "lead": "日治時期臺北城內聳立著三井物產與臺灣銀行等金融商社建築。依序點選左側的後藤新平專賣與財政圖、中央的臺灣銀行券統一貨幣，以及右側的 1905 人口普查、土地與林野調查。",
          "investigation": {
            "media": "rail08Survey",
            "alt": "日治時期臺北城內歷史商社建築「原三井物產株式會社舊廈」實景照片，展現殖民金融與企業投資環境。",
            "caption": "日治時期臺北金融商業街區歷史建築（Wikimedia Commons，CC0）",
            "points": [
              {
                "clue": "rs-mono",
                "label": "後藤新平專賣與財政獨立",
                "x": 20,
                "y": 54
              },
              {
                "clue": "rs-bank",
                "label": "1899 臺灣銀行統一貨幣",
                "x": 52,
                "y": 46
              },
              {
                "clue": "rs-three",
                "label": "人口、土地與林野三大調查",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "rs-mono",
              "title": "左側財政曲線｜後藤新平將鴉片、樟腦列入「專賣」，1905 年前後擺脫日本國庫補助",
              "excerpt": [
                "zh-Hant",
                "日治初期臺灣財政長期依賴日本國庫巨額補助。民政長官後藤新平上任後，自 1897 年起陸續將鴉片、樟腦、食鹽、菸酒等高利潤商品收歸政府「專賣」！對照課本 1896–1906 臺灣財政圖，總督府歲入一路飆升、國庫補助逐年歸零，成功達成財政獨立以支撐龐大建設！",
                "專賣與財政 · 依課本第 92 頁整理"
              ],
              "note": "看見日本殖民統治的精明算盤：不是日本母國掏錢養臺灣，而是透過專賣與田賦讓臺灣自己出錢養政府、蓋建設！",
              "sources": [
                "g7dBankTaiwan"
              ]
            },
            {
              "id": "rs-bank",
              "title": "中央臺灣銀行券真品｜1899 成立「臺灣銀行」發行統一貨幣，終結清代幣制混亂",
              "excerpt": [
                "zh-Hant",
                "清代臺灣市場上同時流通各國銀圓與銅錢，換算找錢極為麻煩。總督府遂於西元 1899 年成立「臺灣銀行」，統一發行「臺灣銀行券」作為標準貨幣，大幅減少市場交易爭議，也為日本民間資本家來臺投資掃清障礙！",
                "統一貨幣 · 依課本第 91–92 頁整理"
              ],
              "note": "點選下方 1906 年臺灣銀行發行壹圓紙鈔真品掃描放大細看：統一貨幣與度量衡，正是資本主義現代化市場的基石！",
              "image": {
                "media": "g7dl2Bank",
                "alt": "日治時期臺灣銀行發行之壹圓紙幣正反面歷史文物掃描。",
                "caption": "1906 年臺灣銀行壹圓銀行券正反面（Wikimedia Commons，Public Domain）"
              },
              "sources": [
                "g7dBankTaiwan"
              ]
            },
            {
              "id": "rs-three",
              "title": "右側三大調查｜1905 首次人口普查、土地調查增田賦、林野調查收國有壓縮原民空間",
              "excerpt": [
                "zh-Hant",
                "總督府同步展開三項徹底的現代化基礎調查：① 戶口調查（1905 年實施臺灣史上第一次人口普查，掌握詳細人口與人力資源）；② 土地調查（清查隱田與確立地籍，讓田賦收入大增）；③ 林野調查（將大量欠缺書面所有權狀的林野收歸國有並售予資本家開發山區資源，卻嚴重剝奪並壓縮了原住民的傳統生活空間）！",
                "三大調查 · 依課本第 92 頁整理"
              ],
              "note": "超關鍵區分！土地調查＝清查農地增加田賦；林野調查＝把山林收歸國有賣資本家，直接衝擊原住民生存空間！",
              "sources": [
                "g7dBankTaiwan"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將日治初期後藤新平與總督府推行的四項基礎措施，與其最直接的歷史效果正確配對",
            "rows": [
              [
                "b_mono",
                "1897 年起將鴉片、樟腦等商品收歸「專賣」"
              ],
              [
                "b_census",
                "1905 年實施全臺第一次「人口普查」"
              ],
              [
                "b_land",
                "展開「土地調查」與「林野調查」"
              ],
              [
                "b_bank",
                "1899 年成立「臺灣銀行」發行銀行券"
              ]
            ],
            "options": [
              [
                "o_bank",
                "解決清代各國貨幣混亂問題，統一交易貨幣以減少商業爭議。"
              ],
              [
                "o_land",
                "確立地籍使田賦大增，並將大量山林收歸國有售予資本家而壓縮原民空間。"
              ],
              [
                "o_mono",
                "大幅增加總督府財政收入，讓臺灣迅速擺脫日本國庫補助達成財政獨立。"
              ],
              [
                "o_census",
                "建立全臺詳實的戶口人口資料，有助殖民統治與人力資源動員。"
              ]
            ],
            "answer": [
              "o_mono",
              "o_census",
              "o_land",
              "o_bank"
            ],
            "hint": "專賣＝財政獨立；人口普查＝掌握人力；土地林野＝增田賦＋山林國有壓縮原民；臺灣銀行＝統一貨幣！"
          },
          "seal": "第一枚時光碎片「專賣銀券」到手！下一站登上 1908 年「基隆打狗一日通」的西部縱貫鐵路，走進臺中公園全通式與基隆高雄雙港！",
          "nextLabel": "前往 1908 西部縱貫鐵路與基隆高雄港"
        },
        {
          "id": "rl-trunk",
          "label": "追查 1908 西部縱貫鐵路全通與島內一體",
          "fragment": "縱貫一體",
          "year": "西元 1899–1908 年",
          "place": "基隆港・臺北・臺中公園與高雄港",
          "title": "1908 年西部縱貫鐵路全通與基隆、高雄築港，如何同時服務殖民統治又催生「臺灣人」的共同意識？",
          "lead": "水面映照著典雅的臺中公園湖心亭——1908 年總督府就是在這裡舉辦盛大的「縱貫鐵道全通式」！依序點選左側的 1908 縱貫線與鐵道飯店、中央的基隆與高雄現代化港口，以及右側的「島內一體」共同體意識。",
          "investigation": {
            "media": "rail08Trunk",
            "alt": "臺中公園百年古蹟「湖心亭」實景照片，為 1908 年臺灣西部縱貫鐵路全通式舉辦地標。",
            "caption": "臺中公園湖心亭（1908 縱貫鐵道全通式會場，Wikimedia Commons，CC BY 4.0）",
            "points": [
              {
                "clue": "rt-1908",
                "label": "1908 全通式與臺灣鐵道飯店",
                "x": 20,
                "y": 54
              },
              {
                "clue": "rt-ports",
                "label": "基隆港、高雄港與郵電網",
                "x": 52,
                "y": 46
              },
              {
                "clue": "rt-unity",
                "label": "打破阻隔催生「島內一體」",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "rt-1908",
              "title": "左側全通盛典｜總工程師長谷川謹介耗時九年，1908 基隆直達高雄並建全臺首座西式「臺灣鐵道飯店」",
              "excerpt": [
                "zh-Hant",
                "清末劉銘傳鐵路僅修至新竹且規格受限。日治總督府自 1899 年起由總工程師長谷川謹介主導，歷時九年終於在 1908 年完成北起基隆、南至高雄的「西部縱貫鐵路」！為慶祝通車，當局在臺中公園舉辦盛大「縱貫鐵道全通式」，更在臺北火車站對面建成全臺第一座豪華西式旅館「臺灣鐵道飯店」（後於 1945 年美軍空襲受創）。",
                "課後閱讀 · 依課本第 93、99 頁整理"
              ],
              "note": "牢記 1908 年三大關聯詞：西部縱貫鐵路（基隆—高雄）、臺中公園全通式、全臺首座西式「臺灣鐵道飯店」！",
              "sources": [
                "g7dKeelungPort"
              ]
            },
            {
              "id": "rt-ports",
              "title": "中央基隆築港實景｜海陸無縫串聯：整建基隆港（距日本最近良港）與高雄港，輔以郵局電報",
              "excerpt": [
                "zh-Hant",
                "鐵路終點直接對接兩座現代化大港：北部整建天然良港且航程距日本最近的基隆港（全臺首座現代化港口，進駐日本郵船與大阪商船會社），南部整建高雄港（打狗）輸出糖米物資；同時廣設郵局（如臺南郵便局）與電報系統，構成全島海陸通訊立體網絡！",
                "海運與通訊 · 依課本第 90–91、93 頁整理"
              ],
              "note": "點選下方基隆築港殉職者紀念碑實景放大檢視：基隆港成為日治時期進出日本內地的最重要玄關門戶！",
              "image": {
                "media": "g7dl2Keelung",
                "alt": "基隆築港工程歷史紀念碑實景照片，見證日治時期將基隆建設為全臺首座現代化港口的艱鉅歷程。",
                "caption": "基隆築港歷史紀念碑實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "g7dKeelungPort"
              ]
            },
            {
              "id": "rt-unity",
              "title": "右側深遠影響｜打破東西向溪流阻隔，孕育月臺便當觀光文化，更催生「島內一體」共同體認同！",
              "excerpt": [
                "zh-Hant",
                "過去臺灣因東西流向溪流阻隔，南北往來動輒十餘日；縱貫鐵路通車後「基隆打狗一日通」，不只讓執政者便於軍政控管與資本家運貨，更讓一般民眾吃著鐵路便當搭火車旅遊交流，跨越過去漳泉閩粵的地域藩籬，逐漸醞釀出「島內一體」的群體意識，為 1920 年代臺灣人自治運動奠定認同基礎！",
                "課後閱讀 · 依課本第 99 頁整理"
              ],
              "note": "這正是歷史最迷人的「非預期後果」：殖民政府原為統治與經濟而蓋的鐵路，反而凝聚了全島民眾對「臺灣人」的共同認同！",
              "sources": [
                "g7dKeelungPort"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "西元 1908 年西部縱貫鐵路全線貫通後，對臺灣經濟、統治與社會認同分別帶來哪些影響？哪一項分析最完整？",
            "options": [
              [
                "all_impact",
                "大幅縮短南北交通時間，既便利殖民政府控管與商品港口運輸，也帶動火車旅遊與交流，逐漸凝聚出「島內一體」的臺灣人群體認同"
              ],
              [
                "only_gov",
                "縱貫鐵路僅供日本軍隊與總督搭乘，嚴禁臺灣民間旅客或農產貨物使用"
              ],
              [
                "split",
                "鐵路通車加劇了過去南北溪流阻隔與地方封閉，使各地民眾再也無法彼此往來"
              ]
            ],
            "answer": [
              "all_impact"
            ],
            "hint": "同時抓住三大層面：統治（掌握地方訊息）＋經濟（串聯港口產區）＋社會認同（跨地域交流催生「島內一體」）！"
          },
          "seal": "第二枚時光碎片「縱貫一體」到手！最後一站展開課本探究活動〈坐火車，玩穿越〉，起底四條經典鐵路的身世與它們對臺灣聚落的空間革命！",
          "nextLabel": "起底四條經典鐵道與市鎮變遷"
        },
        {
          "id": "rl-branches",
          "label": "探究活動：挖掘四條鐵道身世與空間影響",
          "fragment": "鐵道王國",
          "year": "西元 1890–1921 年",
          "place": "基隆獅球嶺・新營・阿里山與平溪",
          "title": "「鐵道王國」的支線是誰蓋的、最初用來運什麼？鐵路經過一個地方後又會怎樣改變它的命運？",
          "lead": "黑色蒸汽火車頭在阿里山森林鐵道吐出白煙，見證日治時期密布全臺的產業鐵路網！依序點選左側的 1890 獅球嶺隧道（清末）、中央的三大產業支線（糖、木、煤），以及右側的鐵道對聚落與港口的空間影響。",
          "investigation": {
            "media": "rail08Branches",
            "alt": "嘉義阿里山森林鐵路經典蒸汽火車頭實景照片，見證日治時期為開發高山木材資源修築的產業鐵路。",
            "caption": "阿里山森林鐵路蒸汽火車實景（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "rb-qing",
                "label": "1890 劉銘傳獅球嶺隧道",
                "x": 20,
                "y": 54
              },
              {
                "clue": "rb-three",
                "label": "糖廠五分車、森鐵與平溪線",
                "x": 52,
                "y": 46
              },
              {
                "clue": "rb-space",
                "label": "傳統港口衰退與車站新市鎮",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "rb-qing",
              "title": "左側獅球嶺隧道實景｜1890 年完工、由清末巡撫「劉銘傳」修築，證明鐵道始於清末而非日治！",
              "excerpt": [
                "zh-Hant",
                "課本探究活動四條鐵道第一條就是基隆「獅球嶺隧道」（1890 年完工，最初供客貨運）——它並非日本人所建，而是清末首任臺灣巡撫劉銘傳修築基隆至臺北鐵路時所鑿！這也破解了「日治時期臺灣才開始有鐵道」的常見誤解！",
                "探究活動 · 依課本第 100–101 頁整理"
              ],
              "note": "點選下方基隆「劉銘傳隧道（獅球嶺隧道）」古蹟內部實景放大檢視：磚石砌成的百年隧道見證臺灣鐵道的清末起點！",
              "image": {
                "media": "g7dl2Alishan",
                "alt": "基隆市清末劉銘傳修築之「獅球嶺隧道」磚石拱形古蹟內部實景照片。",
                "caption": "1890 年清末劉銘傳「獅球嶺隧道」古蹟實景（Wikimedia Commons，CC BY 4.0）"
              },
              "sources": [
                "g7dShihchiuling"
              ]
            },
            {
              "id": "rb-three",
              "title": "中央三大產業鐵道｜官民齊蓋開發資源：新營五分車運甘蔗、阿里山運木材、顏家平溪線運煤礦",
              "excerpt": [
                "zh-Hant",
                "日治時期除了總督府官辦鐵路，民間企業也大舉出資興建產業支線：\n• 1909 新營糖廠五分車鐵道：鹽水港製糖株式會社建，最初運送甘蔗；\n• 1912 阿里山森林鐵道：臺灣總督府建，最初運送高山檜木等木材；\n• 1921 平溪線鐵道：臺陽礦業株式會社（主要股東為臺灣本土「基隆顏家」）建，最初運送煤礦！",
                "四條鐵道對照 · 依課本第 101 頁整理"
              ],
              "note": "超精彩考點！記住兩大結論：①日治修支線與開發資源（糖、木、煤）密切相關；②臺灣鐵道中也有「民間出資修建」（如基隆顏家的平溪線與糖廠五分車）！",
              "sources": [
                "g7dShihchiuling"
              ]
            },
            {
              "id": "rb-space",
              "title": "右側空間變遷｜「鐵道王國」改變聚落格局：部分傳統河港衰退、火車站躍升新市鎮中心且地價上揚",
              "excerpt": [
                "zh-Hant",
                "當火車取代昔日帆船河運成為陸運主力，對地方空間分布帶來巨大洗牌：① 未獲鐵道經過或河道淤積的傳統港口（如鹿港、笨港）逐漸衰退；② 火車站人貨聚集，成為各地全新的商業與行政市鎮中心；③ 火車站周邊因交通便利，土地地價隨之節節上升！（但鐵路經過不代表一定是工業區喔！）",
                "空間探討 · 依課本第 101 頁整理"
              ],
              "note": "完成四條鐵道的精準身世配對，就能拿下本關最後一枚時光碎片！",
              "sources": [
                "g7dShihchiuling"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將課本探究活動〈坐火車，玩穿越〉中的四條經典鐵道工程，與其興建者及最初目的正確配對",
            "rows": [
              [
                "t_shih",
                "1890 年・基隆獅球嶺隧道"
              ],
              [
                "t_xinying",
                "1909 年・新營糖廠五分車鐵道"
              ],
              [
                "t_ali",
                "1912 年・阿里山森林鐵道"
              ],
              [
                "t_pingxi",
                "1921 年・平溪線鐵道"
              ]
            ],
            "options": [
              [
                "o_ali",
                "臺灣總督府官辦修築，最初目的為運送阿里山高山珍貴木材。"
              ],
              [
                "o_pingxi",
                "由基隆顏家為主股東的臺陽礦業株式會社（民間）出資興築，最初運送煤礦。"
              ],
              [
                "o_shih",
                "清末首任臺灣巡撫劉銘傳修築，最初供客貨運，為清代臺灣鐵道起點。"
              ],
              [
                "o_xinying",
                "日資鹽水港製糖株式會社修築，最初用於從蔗田運送甘蔗至糖廠。"
              ]
            ],
            "answer": [
              "o_shih",
              "o_xinying",
              "o_ali",
              "o_pingxi"
            ],
            "hint": "獅球嶺＝清末劉銘傳；新營五分車＝糖廠運甘蔗；阿里山＝總督府運木材；平溪線＝臺陽礦業基隆顏家運煤礦！"
          },
          "seal": "恭喜集齊〈專賣、三大調查與西部縱貫鐵路〉三枚時光碎片！整理證據寫下你的結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：總督府如何透過專賣、三大調查與統一貨幣奠定殖民財政？1908 西部縱貫鐵路與滿布全臺的產業支線，又對臺灣的經濟開發、城鎮空間與群體認同產生了哪些影響？",
        "example": "日治初期為擺脫日本國庫補助，後藤新平推動鴉片、樟腦等專賣制度使歲入大增達成財政獨立；總督府同步展開 1905 首次人口普查、土地調查（增田賦）與林野調查（山林收歸國有售資本家卻壓縮原民空間），並於 1899 成立臺灣銀行統一貨幣。交通建設上，1908 年基隆至高雄西部縱貫鐵路全通（搭配基隆、高雄現代化港口與郵電通訊），不僅便利殖民統治與物資出口，打破南北溪流阻隔後更催生鐵路便當與旅遊交流，悄然凝聚出「島內一體」的臺灣人群體認同。此外從清末劉銘傳獅球嶺隧道，到日治官民興築的新營五分車（運甘蔗）、阿里山森鐵（運木材）與基隆顏家平溪線（運煤礦），密集鐵路網雖加速資源開發，也改寫地方空間——部分傳統港口因此衰退，火車站則躍升為新市鎮中心並帶動地價上漲。",
        "sources": [
          "g7dBankTaiwan",
          "g7dKeelungPort",
          "g7dShihchiuling"
        ]
      }
    },
    {
      "event": "jianan-industry",
      "kicker": "七年級下學期・第 2 課｜2-2 工業日本，農業臺灣・2-3 工業臺灣，農業南洋",
      "sourceIntro": "七年級臺灣史（七下第 2 課 2-2、2-3 與學習活動）｜日治農業改革與南進工業化：日治前期採「工業日本，農業臺灣」分工，臺灣供應日本工業化民生需求：① 1900 成立臺灣製糖株式會社並建全臺首家現代化糖廠「橋仔頭製糖廠」（今高雄橋頭），蔗糖產量飆升獲「糖業王國」稱號，然總督府規定蔗農僅能售予指定糖廠、任由壓價秤重，留下「第一戇，種甘蔗予會社磅」俗諺；② 1922 成功培育符合日人口味的「蓬萊米」大量銷日；③ 八田與一監造「嘉南大圳」（水源烏山頭水庫，1930 完工），大幅提高嘉南平原水田比例、扭轉南部「看天吃飯」。1930 年代日本推行「南進政策」覬覦東南亞石油橡膠，改採「工業臺灣，農業南洋」將臺灣打造為南進補給基地：繼 1909 新店小粗坑發電所、1919 臺灣電力株式會社後，1934 年當時亞洲最大的「日月潭水力發電所」完工供應西半部電力，帶動紡織與鳳梨罐頭食品加工等輕工業（1934 後生產指數暴漲）以及機械、石化等軍需工業（如 1943 日本海軍第六燃料廠新竹支廠），推動臺灣由農業社會過渡至工業社會。",
      "title": "嘉南大圳、蓬萊米與日月潭發電",
      "checked": "2026-12-17",
      "film": [
        "jiananVideo",
        "jiananPoster",
        "jiananTranscript"
      ],
      "filmCaption": "35mm 電影實拍情境重建 · Callirrhoe 臺灣華語旁白 · 繁中字幕",
      "subtitle": "臺灣如何先在「工業日本，農業臺灣」下成為米糖重鎮，又為何在 1930 年代隨「南進政策」轉型為「工業臺灣」？",
      "era": "西元 1900–1945 年",
      "scene": "西元 1900–1945 年｜高雄橋頭・臺南烏山頭・南投日月潭與新竹",
      "opening": "打開日治時期的經濟藍圖，會發現一道驚人的急轉彎！前三十年，日本高喊「工業日本，農業臺灣」，在高雄蓋起全臺第一座現代化橋仔頭糖廠、培育深受日人喜愛的蓬萊米，更由八田與一耗時十年築成嘉南大圳；然而到了 1930 年代，口號卻突然換成「工業臺灣，農業南洋」，並在日月潭建起當時亞洲最大的水力發電所！為什麼經濟政策出現大轉彎？而在「糖業王國」光鮮亮麗的數字背後，農民又為何流傳著「第一戇，種甘蔗予會社磅」的無奈俗諺？啟動三個座標，解鎖殖民經濟的兩副面孔！",
      "bridge": "緊扣七下第 2 課 2-2〈工業日本，農業臺灣〉、2-3〈工業臺灣，農業南洋〉、水旱田與輕工業統計圖及學習活動分類表！",
      "method": "判讀蔗糖稻米產量圖、嘉南大圳水旱田變化圖與輕工業生產指數，辨析兩階段殖民經濟分工的轉折與影響",
      "insight": "日治時期臺灣經濟配合日本帝國需求分為兩大階段：①前期（1895–1930 年代初）「工業日本，農業臺灣」：總督府改良農業技術以供應日本本國工業化的米糖民生需求——1900 成立臺灣製糖株式會社並建全臺首座現代化「橋仔頭製糖廠」（今高雄橋頭），使臺灣躍升「糖業王國」，但官方保護糖業資本家、規定蔗農僅能賣給指定糖廠且任其秤重壓價，致蔗農備受剝削而嘆「第一戇，種甘蔗予會社磅」；稻作上於 1922 年成功培育符合日人口味的「蓬萊米」大量銷日；水利上由土木技師八田與一監造、以烏山頭水庫為水源的「嘉南大圳」於 1930 年完工，徹底扭轉嘉南平原「看天吃飯」宿命，水田占比劇增。②後期（1930 年代–1945）「工業臺灣，農業南洋」：日本發動「南進政策」侵略東南亞奪取石油橡膠，將臺灣打造為南進補給基地；繼 1909 新店小粗坑發電所、1919 臺灣電力株式會社後，1934 年當時亞洲最大的「日月潭水力發電所」完工，供應充沛電力帶動輕工業（紡織、鳳梨罐頭食品加工，1934 後生產指數陡升）與軍需工業（機械、石化，如 1943 建於新竹的日本海軍第六燃料廠支廠），奠定臺灣由農業社會轉向工業社會的基礎。",
      "cue": "第一站先走進 1900 年的高雄橋仔頭製糖廠，揭開「糖業王國」背後的現代工廠與蔗農剝削真相！",
      "steps": [
        {
          "id": "ji-sugar",
          "label": "追查橋仔頭糖廠與「種甘蔗予會社磅」",
          "fragment": "糖業會社",
          "year": "西元 1900–1930 年代",
          "place": "高雄橋頭（橋仔頭製糖廠）",
          "title": "臺灣如何靠新式糖廠躍升「糖業王國」？為何蔗農卻流傳「第一戇，種甘蔗予會社磅」的心酸俗諺？",
          "lead": "夕陽餘暉映照著高雄橋頭糖廠高聳的百年製糖鐵塔與鋼梯。依序點選左側的「工業日本，農業臺灣」分工、中央的 1900 橋仔頭糖廠實景，以及右側的會社收購剝削與俗諺真相。",
          "investigation": {
            "media": "jiananSugar",
            "alt": "高雄橋頭糖廠（全臺第一家現代化新式製糖工廠）百年鋼鐵製糖廠房歷史實景照片。",
            "caption": "高雄橋頭（橋仔頭）新式製糖廠遺構實景（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "js-div",
                "label": "工業日本、農業臺灣分工",
                "x": 20,
                "y": 54
              },
              {
                "clue": "js-factory",
                "label": "1900 橋仔頭首座新式糖廠",
                "x": 52,
                "y": 46
              },
              {
                "clue": "js-exploit",
                "label": "第一戇，種甘蔗予會社磅",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "js-div",
              "title": "左側分工格局｜日治前期「工業日本，農業臺灣」，臺灣專責供應日本工業化所需的米與糖",
              "excerpt": [
                "zh-Hant",
                "日治前期，日本將本國定位為工業生產中心、將殖民地臺灣定位為農產供應基地，建立「工業日本，農業臺灣」的殖民經濟分工體系：臺灣向日本出口稻米與蔗糖，並自日本輸入工業製成品！",
                "前期經濟分工 · 依課本第 94 頁整理"
              ],
              "note": "一句話抓住兩期差別：前期「工業日本、農業臺灣」（米糖輸日）；後期「工業臺灣、農業南洋」（南進補給基地）！",
              "sources": [
                "g7dCiaotouSugar"
              ]
            },
            {
              "id": "js-factory",
              "title": "中央橋頭糖廠實景｜1900 成立臺灣製糖株式會社，橋仔頭糖廠成全臺第一家現代化製糖工廠",
              "excerpt": [
                "zh-Hant",
                "總督府扶植日本資本家於 1900 年成立「臺灣製糖株式會社」，並在今高雄橋頭區建立全臺第一家現代化機器製糖工廠「橋仔頭製糖廠」！隨著新式糖廠遍布中南部、蔗園擴大，臺灣蔗糖產量從 1902 年一路飆升至 1939 年高峰，贏得「糖業王國」稱號！",
                "新式製糖業 · 依課本第 91、94 頁整理"
              ],
              "note": "點選下方高雄橋頭糖廠園區五分車平交道與椰林古蹟實景放大觀察：這裡不只是糖業王國起點，更是臺灣最早引進西式鋼構工廠與工業鐵道的見證！",
              "image": {
                "media": "g7dl2Sugar",
                "alt": "高雄市橋頭糖廠園區歷史入口椰林與糖業五分車鐵道實景照片。",
                "caption": "高雄橋頭（橋仔頭）製糖廠園區實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "g7dCiaotouSugar"
              ]
            },
            {
              "id": "js-exploit",
              "title": "右側充電站俗諺｜官府劃分原料採收區保護糖廠，壓價秤重讓蔗農嘆「第一戇，種甘蔗予會社磅」",
              "excerpt": [
                "zh-Hant",
                "總督府為了保障日本糖業資本家利益，規定各區域農民只能把甘蔗賣給「指定的單一糖廠」，嚴禁自由買賣！糖廠獨占收購權後，常刻意壓低收購價並在過磅秤重時動手腳，讓辛勞的臺灣蔗農備受剝削（後來更引爆彰化「二林事件」農民抗爭），民間遂流傳心酸俗諺：「第一戇，種甘蔗予會社磅（最笨的事就是種甘蔗給糖廠稱重）」！",
                "充電站 · 依課本第 94 頁整理"
              ],
              "note": "看見歷史的雙面性：糖業產量數據屢創新高，但賺走超額利潤的卻主要是受總督府保護的日本糖業會社！",
              "sources": [
                "g7dCiaotouSugar"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "日治時期臺灣民間流傳「第一戇，種甘蔗予會社磅」的俗諺，這句話最直接反映出當時哪一種殖民經濟制度問題？",
            "options": [
              [
                "monopsony",
                "總督府保護日本糖業資本家，規定農民僅能將甘蔗賣給指定糖廠、任由糖廠決定秤重與壓低收購價格"
              ],
              [
                "no_water",
                "臺灣中南部完全缺乏甘蔗種植技術，種出來的甘蔗無人願意收購"
              ],
              [
                "free_market",
                "當時甘蔗價格全由臺灣農會自由競標決定，造成糖廠紛紛破產倒閉"
              ]
            ],
            "answer": [
              "monopsony"
            ],
            "hint": "關鍵字：「僅能賣給指定糖廠、不能自由買賣」→ 糖廠得以決定秤重與壓低價格剝削蔗農！"
          },
          "seal": "第一枚時光碎片「糖業會社」入手！下一站走進 1922 蓬萊米田與 1930 八田與一監造的嘉南大圳，解讀水旱田數據如何徹底翻轉南臺灣農業！",
          "nextLabel": "前往烏山頭追查蓬萊米與嘉南大圳"
        },
        {
          "id": "ji-rice",
          "label": "追查 1922 蓬萊米與 1930 八田與一嘉南大圳",
          "fragment": "蓬萊大圳",
          "year": "西元 1922–1930 年",
          "place": "臺南烏山頭水庫與嘉南平原",
          "title": "「蓬萊米」為什麼要特別改良？1930 年完工的「嘉南大圳」又如何在統計圖上改寫嘉南平原的命運？",
          "lead": "泛黃歷史照片記錄著日治官員親臨視察宏偉的嘉南大圳興建工程現場。依序點選左側的 1922 蓬萊米改良、中央的八田與一與 1930 嘉南大圳完工，以及右側的 1929–1937 水旱田占比劇變圖。",
          "investigation": {
            "media": "jiananRice",
            "alt": "日治時期官員與工程團隊實地視察「嘉南大圳」興建工程現場之珍貴歷史黑白老照片。",
            "caption": "日治時期視察嘉南大圳施工現場歷史照片（Wikimedia Commons，Public Domain）",
            "points": [
              {
                "clue": "jr-rice",
                "label": "1922 成功培育「蓬萊米」",
                "x": 20,
                "y": 54
              },
              {
                "clue": "jr-hatta",
                "label": "1930 八田與一與嘉南大圳",
                "x": 52,
                "y": 46
              },
              {
                "clue": "jr-chart",
                "label": "扭轉看天吃飯的水田比例",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "jr-rice",
              "title": "左側稻作改良｜1922 成功培育符合日本人口味的「蓬萊米」，稻米產量與銷日量大增",
              "excerpt": [
                "zh-Hant",
                "臺灣原本種植口感偏乾鬆的在來米，不合習慣黏糯口感的日本人口味。總督府引進日本稻種與新農耕技術進行品種改良，於西元 1922 年成功培育出香黏可口的「蓬萊米」，不僅使臺灣稻米總產量大幅躍升，更能大量外銷日本母國滿足民生需求！",
                "改良稻作 · 依課本第 91、95 頁整理"
              ],
              "note": "分辨記憶：清代臺灣種的是「在來米」；1922 日治時期迎合日本人口味改良成功、至今仍是臺灣人最愛吃的是「蓬萊米」！",
              "sources": [
                "g7dHattaYoichi"
              ]
            },
            {
              "id": "jr-hatta",
              "title": "中央八田與一紀念園區｜土木技師八田與一監造「嘉南大圳」，1930 完工引烏山頭水庫灌溉",
              "excerpt": [
                "zh-Hant",
                "過去廣袤的嘉南平原缺乏穩定水源，農民只能種旱作「看天吃飯」。日本土木技師八田與一（1886–1942）發揮專業，歷時十年於西元 1930 年建成東亞規模數一數二的水利工程「嘉南大圳」（以珊瑚狀的烏山頭水庫為主要水源），並實施三年輪作制，對臺灣農業水利貢獻極為深遠！",
                "嘉南大圳 · 依課本第 95 頁整理"
              ],
              "note": "點選下方臺南烏山頭水庫八田與一夫妻紀念園區實景放大觀察：今日烏山頭水庫仍矗立著八田與一沉思銅像，供後人緬懷這位水利工程師！",
              "image": {
                "media": "g7dl2Hatta",
                "alt": "臺南烏山頭水庫園區內嘉南大圳總工程師八田與一與外代樹夫妻紀念墓碑實景照片。",
                "caption": "烏山頭水庫八田與一紀念園區實景（Wikimedia Commons，CC BY 4.0）"
              },
              "sources": [
                "g7dHattaYoichi"
              ]
            },
            {
              "id": "jr-chart",
              "title": "右側統計圖判讀｜1930 嘉南大圳完工後，嘉南平原水田占比由低谷急速超越旱田，米糖雙豐收！",
              "excerpt": [
                "zh-Hant",
                "對照課本圖 2-2-10（1929–1937 嘉南平原水旱田面積占比變化圖）：1929 年完工前「旱田」占比超過 70%、水田不到 30%；1930 年嘉南大圳通水後兩條曲線瞬間黃金交叉，水田占比飆升至近 75%，徹底改變南部農民「看天吃飯」的命運，也大幅提升稻米與甘蔗產量供應殖民母國！",
                "圖表實證 · 依課本第 95、98 頁整理"
              ],
              "note": "超常考統計圖解題法：看到 1930 年後嘉南平原「水田暴增、旱田銳減」交叉圖，立刻鎖定答案就是「嘉南大圳完工」！",
              "sources": [
                "g7dHattaYoichi"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "觀察 1929 至 1937 年「嘉南平原水旱田面積占比變化圖」，西元 1930 年以後水田占比突然大幅超越旱田、徹底改變南部農民「看天吃飯」命運，最關鍵的建設為何？",
            "options": [
              [
                "jianan",
                "八田與一監造、以烏山頭水庫為主要水源的「嘉南大圳」於 1930 年完工啟用"
              ],
              [
                "sunmoon",
                "1934 年南投日月潭水力發電所完工，將全臺稻田全數改建為石化軍需工廠"
              ],
              [
                "babao",
                "康熙年間施世榜在彰化平原修築的八堡圳延伸通水至臺南"
              ]
            ],
            "answer": [
              "jianan"
            ],
            "hint": "1930 年＋烏山頭水庫＋扭轉南部「看天吃飯」＝八田與一監造的「嘉南大圳」！"
          },
          "seal": "第二枚時光碎片「蓬萊大圳」入手！最後一站飛往 1934 年的南投日月潭與 1943 年的新竹第六燃料廠，解密「工業臺灣，農業南洋」的工業化起飛！",
          "nextLabel": "前往日月潭追查電力與南進工業化"
        },
        {
          "id": "ji-power",
          "label": "追查 1934 日月潭發電與南進工業轉型",
          "fragment": "南進電力",
          "year": "西元 1930–1945 年",
          "place": "南投日月潭・新店小粗坑與新竹",
          "title": "1930 年代日本為何改推「工業臺灣，農業南洋」？日月潭水力發電所如何點亮臺灣的輕工業與軍需工業？",
          "lead": "群山環抱的日月潭水色如鏡，水面下卻隱藏著 1934 年點亮全臺工業化的澎湃動能。依序點選左側的南進政策與政策轉彎、中央的 1934 亞洲最大日月潭發電所，以及右側的輕工業與新竹軍需燃料廠。",
          "investigation": {
            "media": "jiananPower",
            "alt": "南投日月潭湖光山色全景實景照片，1934 年完工的日月潭水力發電所曾是當時亞洲最大發電廠。",
            "caption": "南投日月潭景觀實景（Wikimedia Commons，CC BY-SA 3.0）",
            "points": [
              {
                "clue": "jp-south",
                "label": "1930s 南進政策與工業臺灣",
                "x": 20,
                "y": 54
              },
              {
                "clue": "jp-hydro",
                "label": "1934 日月潭水力發電所",
                "x": 52,
                "y": 46
              },
              {
                "clue": "jp-ind",
                "label": "輕工業與新竹軍需燃料廠",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "jp-south",
              "title": "左側戰略急轉彎｜1930 年代「南進政策」瞄準東南亞石油橡膠，政策轉為「工業臺灣，農業南洋」",
              "excerpt": [
                "zh-Hant",
                "1930 年代以來，日本為突破資源封鎖積極推動「南進政策」，將東南亞（南洋）的石油、橡膠等戰略原料視為侵略目標，遂把地理位置居中的臺灣打造為「南進補給基地」，經濟方針也從農業轉向「工業臺灣，農業南洋」，全力加速臺灣工業化！",
                "南進政策 · 依課本第 96 頁整理"
              ],
              "note": "看懂帝國版圖邏輯：因為日本打算從更南方的南洋掠奪農礦原料，臺灣角色便升級為替前線製造補給的工業基地！",
              "sources": [
                "g7dNavalFuelPlant"
              ]
            },
            {
              "id": "jp-hydro",
              "title": "中央電力心臟｜繼 1909 小粗坑、1919 臺灣電力後，1934「日月潭水力發電所」成當時亞洲最大電廠！",
              "excerpt": [
                "zh-Hant",
                "工業起飛最核心的前提是穩定電力！繼 1909 年完工的新店「小粗坑發電所」（今仍在運轉的最古老水力電廠）與 1919 年官民合資成立的「臺灣電力株式會社」後，1934 年「日月潭水力發電所」正式完工——它是當時全亞洲規模最大的發電廠，為臺灣西半部工業與民生注入充沛電力！",
                "電力開發 · 依課本第 96 頁整理"
              ],
              "note": "對照課本圖 2-2-18 輕工業生產指數圖：1934 年日月潭水力發電所完工那條垂直線之後，臺灣輕工業產量簡直一飛沖天！",
              "sources": [
                "g7dNavalFuelPlant"
              ]
            },
            {
              "id": "jp-ind",
              "title": "右側新竹燃料廠遺址｜紡織、鳳梨罐頭等「輕工業」與機械、石化「軍需工業」並進",
              "excerpt": [
                "zh-Hant",
                "在充足電力支持下，臺灣工業雙線起飛：① 輕工業（紡織、鳳梨罐頭等食品加工業）呈現爆發性成長；② 為配合戰爭需求，積極建設機械、石化等重化「軍需工業」（例如 1943 年興建的日本海軍第六燃料廠新竹支廠，雖尚未量產日本即戰敗）。日治後期的臺灣正式邁入由農業社會過渡至工業社會的關鍵轉折！",
                "輕工業與軍需工業 · 依課本第 97 頁整理"
              ],
              "note": "點選下方 1943 年「日本海軍第六燃料廠新竹支廠」紅磚遺址實景放大檢視：這正是課本圖 2-2-16 記錄的戰爭工業歷史見證！",
              "image": {
                "media": "g7dl2Fuel",
                "alt": "1943 年興建之日本海軍第六燃料廠新竹支廠紅磚廠房歷史遺址實景照片。",
                "caption": "日本海軍第六燃料廠新竹支廠遺址實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "g7dNavalFuelPlant"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將課本第 97 頁「想一想」的兩階段日治經濟政策，與其對應的代表建設與產業類型精準配對",
            "rows": [
              [
                "p_agri_c",
                "前期「工業日本，農業臺灣」代表建設"
              ],
              [
                "p_agri_i",
                "前期「工業日本，農業臺灣」核心產業"
              ],
              [
                "p_ind_c",
                "後期「工業臺灣，農業南洋」代表建設"
              ],
              [
                "p_ind_i",
                "後期「工業臺灣，農業南洋」核心產業"
              ]
            ],
            "options": [
              [
                "o_ind_c",
                "1934 年完工、當時亞洲最大的「日月潭水力發電所」供應西半部工業電力。"
              ],
              [
                "o_agri_i",
                "橋仔頭新式製糖業（「糖業王國」）與 1922 改良「蓬萊米」，米糖產量大增。"
              ],
              [
                "o_ind_i",
                "紡織與鳳梨罐頭等「輕工業」＋機械、石化、燃料廠等「軍需工業」。"
              ],
              [
                "o_agri_c",
                "1930 年八田與一監造完工的「嘉南大圳」（烏山頭水庫）擴大灌溉水田。"
              ]
            ],
            "answer": [
              "o_agri_c",
              "o_agri_i",
              "o_ind_c",
              "o_ind_i"
            ],
            "hint": "農業臺灣＝嘉南大圳＋新式製糖與蓬萊米；工業臺灣＝日月潭水力發電所＋輕工業（紡織食品）與軍需工業（機械石化）！"
          },
          "seal": "恭喜集齊〈嘉南大圳、蓬萊米與日月潭發電〉三枚時光碎片，完整通關七下第 2 課！整理證據寫下結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：日治時期的臺灣經濟為何會從「工業日本，農業臺灣」轉向「工業臺灣，農業南洋」？兩階段分別留下哪些代表建設與社會影響？",
        "example": "日治時期臺灣經濟緊密配合日本帝國需求分為兩階段：前期採「工業日本，農業臺灣」分工，為供應日本工業化民生需求，1900 年興建橋仔頭製糖廠打造「糖業王國」（但保護資本家指定收購卻讓蔗農備受剝削，流傳「第一戇，種甘蔗予會社磅」），1922 年培育出符合日人口味的「蓬萊米」，1930 年八田與一監造的「嘉南大圳」更大幅提升水田比例、扭轉南部看天吃飯的宿命。1930 年代後日本推動「南進政策」侵略東南亞掠奪石油與橡膠，將臺灣定位為南進補給基地，改採「工業臺灣，農業南洋」：1934 年當時亞洲最大的「日月潭水力發電所」完工提供充沛電力，不僅帶動紡織與鳳梨罐頭等輕工業暴增，也發展機械、石化等軍需工業（如 1943 新竹海軍第六燃料廠），使臺灣從農業社會邁向工業化轉型。",
        "sources": [
          "g7dCiaotouSugar",
          "g7dHattaYoichi",
          "g7dNavalFuelPlant"
        ]
      }
    },
    {
      "event": "culture-association",
      "kicker": "七年級下學期・第 3 課｜3-1 差別殖民教育・3-2 文化啟蒙與政治社會運動",
      "sourceIntro": "七年級臺灣史（七下第 3 課 3-1、3-2、課後閱讀《臨床講義》與探究活動《臺灣民報》）｜差別待遇殖民教育與 1920s 非武裝抗爭：初等教育採差別隔離（日人讀「小學校」、臺人讀「公學校」如艋舺公學校、原住民讀「蕃童教育所」如角板山，師資設備不如小學校；1941 配合皇民化改稱「國民學校」、1943 實施六年義務教育使臺童就學率破 70%，日語成吸收現代知識工具並留存諸多臺語日文借詞）。中等教育偏重實用（師範、醫學、農林工商），1915 林獻堂等士紳創辦首座專收臺人的「臺中中學校」（今臺中一中）；1928 設「臺北帝國大學」（今臺大）主供日人就讀，富裕臺人多赴日留學孕育新知識菁英。一戰後受「民族自決」與日本民主思潮鼓舞，展開非武裝抗爭：① 1921 林獻堂、蔣渭水創「臺灣文化協會」（「謀臺灣文化之向上」，辦講演、夏季學校、讀報社，蔣渭水發表《臨床講義》診斷臺灣為「世界文化的低能兒」，開出學校教育、補習教育、圖書館與讀報社最大量處方）；② 1921 起十五次「臺灣議會設置請願運動」雖未獲准卻喚起參政意識；③ 1927 蔣渭水組全臺首個合法政黨「臺灣民眾黨」宣揚民權並投入農工運動；④ 1930 林獻堂組「臺灣地方自治聯盟」終促成 1935 年首次地方議員選舉（半官派半民選、有限自治，為臺灣人史上首次投票權）。探究活動《臺灣民報》（1923 創刊、1930 改《臺灣新民報》）自稱「臺灣人唯一之言論機關」，聲援議會請願審判與彰化二林蔗農事件、辦模擬投票，卻屢遭總督府新聞檢查刪文留白（蔣渭水《北署遊記》全文被刪）與停刊打壓。",
      "title": "公學校、臺灣文化協會與《臺灣民報》",
      "checked": "2026-12-19",
      "film": [
        "cultassocVideo",
        "cultassocPoster",
        "cultassocTranscript"
      ],
      "filmCaption": "35mm 電影實拍情境重建 · Callirrhoe 臺灣華語旁白 · 繁中字幕",
      "subtitle": "在差別隔離的殖民教育體制下，臺灣新知識分子如何透過臺灣文化協會、議會請願、民眾黨與《臺灣民報》爭取民主自治？",
      "era": "西元 1915–1943 年",
      "scene": "西元 1915–1943 年｜臺中一中・臺北帝大・大稻埕與全臺講演場",
      "opening": "1915 年西來庵事件後，臺灣人明白以血肉對抗帝國槍砲只會換來慘痛犧牲；同一時期，一批接受現代教育與赴日留學的新知識菁英迅速崛起！面對日人讀小學校、臺人讀公學校的不平等，林獻堂創辦臺中中學校，更在 1921 年與醫師蔣渭水創立「臺灣文化協會」，為名為「臺灣島」的病人開出《臨床講義》診斷書！從十五次臺灣議會請願、首個合法政黨臺灣民眾黨、1935 年臺灣人第一次走進投票所，到被塗銷「開天窗」的《臺灣民報》，啟動三個座標，親身見證 1920 年代最波瀾壯闊的思想覺醒！",
      "bridge": "完整融合七下第 3 課 3-1〈差別待遇的殖民教育〉、3-2〈文化啟蒙與政治社會運動〉、《臨床講義》與探究活動〈《臺灣民報》的奮鬥與辛酸〉！",
      "method": "運用 1925 臺灣文化協會講演團原照、1929《臺灣民報》真跡與蔣渭水《臨床講義》，練習解讀言論審查與非武裝運動策略",
      "insight": "日治殖民教育秉持「差別待遇與隔離原則」：初等教育分流為日人「小學校」、臺人「公學校」與原住民「蕃童教育所」，師資設備懸殊；直到 1941 年配合皇民化統一改稱「國民學校」、1943 年實施六年義務教育後，臺籍兒童就學率才突破 70%，日語也成為臺人吸收現代知識的工具。中等以上教育對臺人偏重師範、醫學、農工商等實用職業教育，林獻堂等仕紳遂於 1915 年創辦第一所專收臺人子弟的「臺中中學校」（今臺中一中）；1928 年設立的「臺北帝國大學」（今臺大）主供日人就讀，富裕臺人多赴日留學並接觸新思潮。一戰後在全球「民族自決」與日本大正民主鼓舞下，新知識菁英發起多元非武裝運動：①1921 林獻堂、蔣渭水創立「臺灣文化協會」（辦講演會、夏季學校、讀報社，蔣渭水發表《臨床講義》診斷臺灣「知識營養不良」，處方為學校教育、圖書館與讀報社最大量）；②1921 起發起十五次「臺灣議會設置請願運動」，雖遭拒卻喚起民權意識；③1927 蔣渭水創立臺灣首個合法政黨「臺灣民眾黨」，投入農工運動；④1930 林獻堂成立「臺灣地方自治聯盟」，終促成 1935 年「第一次地方議員選舉」（半數官派屬有限自治，卻是臺灣史上民眾首度行使投票權），直至 1937 皇民化後才被迫終止。探究史料《臺灣民報》（1923 創刊，1930 改《臺灣新民報》）高舉「臺灣人唯一之言論機關」，聲援議會請願審判與彰化二林蔗農事件、舉辦模擬投票，卻因批評統治屢遭總督府「新聞檢查」刪文開天窗（蔣渭水《北署遊記》全文被刪）與停刊壓制。",
      "cue": "第一站先走進日治時期的校園與 1928 臺北帝國大學，拆解「差別待遇與隔離原則」下的三軌初等教育與臺中一中誕生！",
      "steps": [
        {
          "id": "ca-edu",
          "label": "追查差別殖民教育、臺中一中與臺北帝大",
          "fragment": "公學一中",
          "year": "西元 1898–1943 年",
          "place": "臺中中學校與臺北帝國大學",
          "title": "日治時期小學校、公學校與蕃童教育所差別在哪？為何林獻堂要募資創辦臺中中學校？",
          "lead": "走過百年臺大校門與歷史學府，眼前並列著三種不同族群的教室與就學率曲線。依序點選左側的三軌差別初等教育與 1943 義務教育、中央的 1915 臺中一中與 1928 臺北帝大，以及右側的新知識菁英崛起。",
          "investigation": {
            "media": "cultassocEdu",
            "alt": "日治時期 1928 年創立之臺北帝國大學（今國立臺灣大學）歷史校門古蹟實景照片。",
            "caption": "臺北帝國大學（今國立臺灣大學）校門實景（Wikimedia Commons）",
            "points": [
              {
                "clue": "ce-prim",
                "label": "小學校、公學校、蕃童教育所",
                "x": 20,
                "y": 54
              },
              {
                "clue": "ce-high",
                "label": "1915 臺中一中與 1928 臺北帝大",
                "x": 52,
                "y": 46
              },
              {
                "clue": "ce-elite",
                "label": "實用職教與留日新菁英崛起",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "ce-prim",
              "title": "左側三軌分流｜日人「小學校」、臺人「公學校」、原民「蕃童教育所」，1943 實施六年義務教育",
              "excerpt": [
                "zh-Hant",
                "日治初期的初等教育採「差別待遇與隔離原則」：在臺日人就讀「小學校」（課程與日本國內一致），臺灣人就讀「公學校」（如艋舺公學校即今老松國小），原住民則就讀「蕃童教育所」（如角板山即今介壽國小）——公學校與蕃童教育所無論師資、教材或設備皆遠不如小學校！直到 1941 年配合皇民化才一律改稱「國民學校」，1943 年實施六年義務教育後，臺籍兒童就學率突破 70%，許多日語詞彙（如壽司、歐巴桑、便當、歐兜賣）也沿用至今！",
                "初等教育 · 依課本第 104 頁整理"
              ],
              "note": "分清楚兩個重要年份：1941 改稱「國民學校」；1943 實施「六年義務教育」（就學率破 70%）！",
              "sources": [
                "g7dTaihokuUniv"
              ]
            },
            {
              "id": "ce-high",
              "title": "中央臺北帝大原照｜1915 林獻堂創首所臺人中學「臺中一中」；1928 總督府設「臺北帝國大學」",
              "excerpt": [
                "zh-Hant",
                "日治中學校原本主招日人，臺人極難入學。林獻堂等臺灣仕紳為了替臺人爭取升學機會，奔走募資於西元 1915 年創立「臺中中學校」（今臺中一中），成為全臺第一所專為臺灣人子弟設立的中學校！西元 1928 年總督府則設立臺灣最高學府「臺北帝國大學」（今國立臺灣大學），但仍以滿足在臺日人就學為主。",
                "中等與高等教育 · 依課本第 105 頁整理"
              ],
              "note": "點選下方日治時期臺北帝國大學歷史校園照放大檢視：這正是今日國立臺灣大學的前身！",
              "image": {
                "media": "g7dl3Ntu",
                "alt": "日治時期臺北帝國大學（今國立臺灣大學）歷史校園實景黑白照片。",
                "caption": "日治時期臺北帝國大學歷史校園照（Wikimedia Commons，Public Domain）"
              },
              "sources": [
                "g7dTaihokuUniv"
              ]
            },
            {
              "id": "ce-elite",
              "title": "右側實業與留日｜殖民中等教育偏重師範、醫學與農工商職校，富裕臺人赴日留學孕育民運先鋒",
              "excerpt": [
                "zh-Hant",
                "總督府不希望臺人學習政治法律，刻意將臺人中等教育導向實用原則——廣設師範學校、醫學校與農林工商職校（造就日治時期醫師與教師地位極高，如蔣渭水、樂信瓦旦皆為醫學校畢業）！家境富裕想進修法政的臺灣青年只好遠赴日本留學，反而因此接觸世界新思潮，在 1920 年代成為推動臺灣文化與自治運動的核心菁英！",
                "新知識菁英 · 依課本第 105 頁整理"
              ],
              "note": "想想為什麼日治時期那麼多社會運動領袖是「醫師」？因為醫學校正是當年臺灣人能讀到的頂尖學府之一！",
              "sources": [
                "g7dTaihokuUniv"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "下列關於日治時期臺灣教育體制的敘述，哪一項完全符合課本史實？",
            "options": [
              [
                "edu_ok",
                "初期採差別隔離分設日人小學校、臺人公學校與原住民蕃童教育所；1915 年林獻堂等創辦首所臺人中學「臺中中學校」，1928 年總督府設立臺北帝國大學"
              ],
              [
                "edu_eq",
                "日治一開始即實施臺日無差別混合教育，並優先錄取臺灣人就讀臺北帝國大學法政科系"
              ],
              [
                "edu_1943",
                "總督府早在 1895 年即實施六年義務教育，並禁止任何臺灣青年赴日本本國留學"
              ]
            ],
            "answer": [
              "edu_ok"
            ],
            "hint": "差別三軌（小／公／蕃童）＋1915 臺中中學校（林獻堂）＋1928 臺北帝大＋1943 實施六年義務教育！"
          },
          "seal": "第一枚時光碎片「公學一中」到手！下一站走進 1925 年臺灣文化協會講演團現場，追查林獻堂與蔣渭水領軍的四波非武裝自治浪潮！",
          "nextLabel": "前往 1921–1935 追查文協與自治運動"
        },
        {
          "id": "ca-movement",
          "label": "追查臺灣文化協會、議會請願與 1935 選舉",
          "fragment": "自治選票",
          "year": "西元 1921–1935 年",
          "place": "臺北・新竹・臺中與東京",
          "title": "從 1921 臺灣文化協會、十五次議會請願、臺灣民眾黨到 1935 首次選舉，知識分子如何一步步打開自治大門？",
          "lead": "1925 年臺灣文化協會講演團齊聚新竹州支部《臺灣民報》批發處留影，神情自信昂揚！依序點選左側的文化協會與蔣渭水《臨床講義》、中央的蔣渭水原照與臺灣民眾黨，以及右側的十五次請願與 1935 首次地方選舉。",
          "investigation": {
            "media": "cultassocMovement",
            "alt": "1925 年臺灣文化協會講演團於新竹州支部《臺灣民報》批發處門前之珍貴歷史大合照。",
            "caption": "1925 年臺灣文化協會講演團於《臺灣民報》批發處合影（Wikimedia Commons，Public Domain）",
            "points": [
              {
                "clue": "cm-assoc",
                "label": "1921 文化協會與《臨床講義》",
                "x": 20,
                "y": 54
              },
              {
                "clue": "cm-party",
                "label": "1927 臺灣首個政黨「民眾黨」",
                "x": 52,
                "y": 46
              },
              {
                "clue": "cm-vote",
                "label": "議會請願與 1935 首次選舉",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "cm-assoc",
              "title": "左側文化啟蒙｜1921 成立「臺灣文化協會」，蔣渭水寫《臨床講義》診斷「知識營養不良」",
              "excerpt": [
                "zh-Hant",
                "一戰後全球瀰漫「民族自決」風潮，1921 年林獻堂、蔣渭水等人以「謀臺灣文化之向上」為宗旨創立「臺灣文化協會」，透過《臺灣民報》、文化講演會、夏季學校與北港讀報社啟迪民智！同年蔣渭水更以醫師視角寫下幽默又犀利的《臨床講義》，為名為「臺灣島」的病人診斷病因是「知識營養不良」（「世界文化的低能兒」），開出「正規學校教育、補習教育、圖書館、讀報社——最大量」的對症處方！",
                "文協與臨床講義 · 依課本第 106、111 頁整理"
              ],
              "note": "會考超愛考《臨床講義》！記得診斷＝「知識營養不良（世界文化的低能兒）」；解藥處方＝大量吸收新知（學校、補習、圖書館、讀報社）！",
              "sources": [
                "g7dChiangWeishui"
              ]
            },
            {
              "id": "cm-party",
              "title": "中央蔣渭水原照｜1927 蔣渭水籌組臺灣史上第一個合法政黨「臺灣民眾黨」，積極聲援農工",
              "excerpt": [
                "zh-Hant",
                "1927 年蔣渭水等人籌組「臺灣民眾黨」，這是臺灣歷史上第一個合法成立的政黨！除了在各地宣揚民權、地方自治並於 1931 年致電日本國會揭發霧社事件壓榨外，更積極投入農民與勞工運動為基層爭取權益（後於 1931 年遭總督府下令解散）。",
                "臺灣民眾黨 · 依課本第 107 頁整理"
              ],
              "note": "點選下方蔣渭水與同志的珍貴歷史合照放大檢視：他既是行醫濟世的大稻埕大安醫院醫師，更是奔走啟蒙的「臺灣新文化運動導師」！",
              "image": {
                "media": "g7dl3Lin",
                "alt": "日治時期臺灣文化協會與臺灣民眾黨領袖蔣渭水與友人珍貴歷史黑白合照。",
                "caption": "蔣渭水與同志歷史合照（Wikimedia Commons，Public Domain）"
              },
              "sources": [
                "g7dChiangWeishui"
              ]
            },
            {
              "id": "cm-vote",
              "title": "右側十五次請願與 1935 投票｜議會請願十五次喚起民權；1930 自治聯盟促成 1935 臺灣首次地方選舉！",
              "excerpt": [
                "zh-Hant",
                "① 1921 年起林獻堂、蔣渭水等向日本國會發起「臺灣議會設置請願運動」，十餘年間堅持請願高達十五次，雖始終未獲准設議會，卻廣泛喚起臺灣民眾參政意識！\n② 1930 年林獻堂另組「臺灣地方自治聯盟」專注推動地方自治，終於迫使總督府在 1935 年舉辦「第一次地方議員選舉」！雖然半數議員仍由官派（屬有限度的地方自治），但這已是臺灣歷史上民眾第一次親手行使投票權！",
                "請願與自治選舉 · 依課本第 106–107 頁整理"
              ],
              "note": "1935 年＝臺灣史上第一次投票權（有限地方自治，半官派半民選）！但 1937 皇民化後政治社會運動即被迫全面終止。",
              "sources": [
                "g7dChiangWeishui"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將 1920–1930 年代臺灣知識分子發起的四項關鍵非武裝運動或事件，與其核心歷史定位精準配對",
            "rows": [
              [
                "m_assoc",
                "1921 年・臺灣文化協會（林獻堂、蔣渭水）"
              ],
              [
                "m_pet",
                "1921–1934 年・臺灣議會設置請願運動"
              ],
              [
                "m_party",
                "1927 年・臺灣民眾黨（蔣渭水等）"
              ],
              [
                "m_auto",
                "1930 年・臺灣地方自治聯盟（林獻堂等）"
              ]
            ],
            "options": [
              [
                "o_party",
                "臺灣歷史上第一個合法政黨，宣揚民權並積極投入農工運動爭取權益。"
              ],
              [
                "o_auto",
                "專注訴求地方自治，終促成 1935 年臺灣史上民眾首次行使投票權的地方議員選舉。"
              ],
              [
                "o_assoc",
                "以「謀臺灣文化之向上」為宗旨，辦講演、夏季學校與讀報社啟迪民智。"
              ],
              [
                "o_pet",
                "歷經十五次向日本國會遞交請願書要求設立臺灣議會，雖未獲准卻喚起參政意識。"
              ]
            ],
            "answer": [
              "o_assoc",
              "o_pet",
              "o_party",
              "o_auto"
            ],
            "hint": "文化協會＝講演讀報啟蒙；議會請願＝15 次請願；民眾黨＝首個合法政黨＋農工；地方自治聯盟＝促成 1935 首次選舉！"
          },
          "seal": "第二枚時光碎片「自治選票」到手！最後一站展開課本壓軸探究活動〈人民出頭天：《臺灣民報》的奮鬥與辛酸〉，親眼檢驗被總督府審查刪白的報紙版面！",
          "nextLabel": "解密《臺灣民報》的奮鬥與新聞審查"
        },
        {
          "id": "ca-press",
          "label": "探究活動：《臺灣民報》的奮鬥與新聞審查",
          "fragment": "言論天窗",
          "year": "西元 1923–1933 年",
          "place": "東京創刊・臺北發行《臺灣民報》",
          "title": "為什麼《臺灣民報》自稱「臺灣人唯一之言論機關」？報紙版面上為何常出現整塊刺眼的空白？",
          "lead": "眼前是 1929 年《臺灣民報》刊登林獻堂〈環球遊記〉的真實報紙掃描！依序點選左側的「臺灣人唯一之言論機關」、中央的館藏原件與聲援二林蔗農／模擬投票，以及右側的「開天窗」新聞檢查與停刊打壓。",
          "investigation": {
            "media": "cultassocPress",
            "alt": "1929 年 1 月 1 日《臺灣民報》刊登林獻堂〈環球遊記〉之珍貴原版報紙掃描。",
            "caption": "1929 年《臺灣民報》原版報紙掃描（Wikimedia Commons，Public Domain）",
            "points": [
              {
                "clue": "cp-voice",
                "label": "「臺灣人唯一之言論機關」",
                "x": 20,
                "y": 54
              },
              {
                "clue": "cp-cases",
                "label": "聲援二林事件與模擬投票",
                "x": 52,
                "y": 46
              },
              {
                "clue": "cp-censor",
                "label": "新聞檢查刪文「開天窗」",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "cp-voice",
              "title": "左側創刊號宗旨｜1923 創刊（1930 改《臺灣新民報》），強調是「唯一為臺灣人發聲的報紙」",
              "excerpt": [
                "zh-Hant",
                "《臺灣民報》於 1923 年 4 月 15 日創刊（初期因受壓制只能在東京印刷再運回臺，1930 年改稱《臺灣新民報》），在刊頭旁特別印上「臺灣人唯一之言論機關」——這並不是說當時臺灣只有這一份報紙，而是為了對比官方《臺灣日日新報》，強調它是殖民統治下唯一勇敢站在臺灣人立場發聲的報紙！",
                "探究活動資料一 · 依課本第 112–113 頁整理"
              ],
              "note": "小心閱讀陷阱！「唯一之言論機關」指的是「唯一為臺灣人發聲」，並非全臺只有這一家報紙喔！",
              "sources": [
                "g7dTaiwanMinpao"
              ]
            },
            {
              "id": "cp-cases",
              "title": "中央館藏真品｜大幅報導議會請願審判與「二林事件」蔗農抗爭，1930 更辦模擬投票有獎徵答！",
              "excerpt": [
                "zh-Hant",
                "《臺灣民報》既是提升知識水準的啟蒙報，更是聲援社運的先鋒：① 1924 年專刊聲援議會請願遭捕成員審判；② 1926 年推出「二林事件公判號」聲援抗議糖廠收購不公的彰化二林蔗農；③ 早在 1930 年便舉辦「模擬投票有獎徵答」，提早訓練臺灣民眾熟悉選舉與民主投票觀念！",
                "探究活動資料二、三 · 依課本第 112 頁整理"
              ],
              "note": "點選下方臺灣新文化運動紀念館珍藏的《臺灣民報》真品實拍放大觀察：薄薄一疊報紙，承載著整個世代爭取自治的勇氣！",
              "image": {
                "media": "g7dl3Paper",
                "alt": "臺灣新文化運動紀念館展櫃中珍藏展示之《臺灣民報》原版報紙實景照片。",
                "caption": "臺灣新文化運動紀念館藏《臺灣民報》真品（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "g7dTaiwanMinpao"
              ]
            },
            {
              "id": "cp-censor",
              "title": "右側言論鉗制｜總督府實施嚴密「新聞檢查」，蔣渭水《北署遊記》遭全文塗銷開天窗、報紙屢遭停刊",
              "excerpt": [
                "zh-Hant",
                "為封鎖不利殖民統治的言論，總督府對報紙實施嚴格「新聞檢查」：凡觸怒當局的文章一概遭塗銷刪除，使《臺灣民報》版面經常出現整大塊空白（「開天窗」）——例如 1927 年蔣渭水描寫遭拘禁入獄的《北署遊記（三）》整篇全文都被刪光！報社甚至頻繁被迫刊登「停刊啟事」，見證爭取言論自由的無比辛酸。",
                "探究活動資料四、五 · 依課本第 113 頁整理"
              ],
              "note": "透過五則報紙史料，我們不只學到事件，更親眼見證了「沒有言論自由的時代，一份報紙要付出多大的代價」！",
              "sources": [
                "g7dTaiwanMinpao"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "根據探究活動《臺灣民報》的五則史料（含二林事件公判號、模擬投票、蔣渭水《北署遊記》遭全文刪白與停刊啟事），下列哪一項解讀完全正確？",
            "options": [
              [
                "press_ok",
                "「臺灣人唯一之言論機關」強調它是唯一為臺灣人發聲的報紙；報面常出現空白與停刊，反映總督府實施嚴密新聞檢查以壓制不利統治的言論"
              ],
              [
                "press_only",
                "這表示日治時期全臺灣只有《臺灣民報》這一份報紙，總督府從未干預其印刷內容"
              ],
              [
                "press_error",
                "報紙版面出現整片空白是因為當年印刷油墨不足，與蔣渭水遭拘禁或政治審查無關"
              ]
            ],
            "answer": [
              "press_ok"
            ],
            "hint": "唯一為臺人發聲＋聲援二林蔗農與議會請願＋新聞檢查刪文開天窗與停刊＝《臺灣民報》的奮鬥與辛酸！"
          },
          "seal": "恭喜集齊〈公學校、臺灣文化協會與《臺灣民報》〉三枚時光碎片！整理證據寫下你的結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：日治時期差別待遇的殖民教育如何意外孕育出一批新知識分子？林獻堂、蔣渭水等人又如何透過社團、請願、政黨與《臺灣民報》展開 1920–1930 年代的自治抗爭？",
        "example": "日治殖民教育採差別隔離原則（日人小學校、臺人公學校、原民蕃童教育所，中等偏重師範醫學職校），林獻堂等遂於 1915 年創設首所臺人中學「臺中中學校」，許多富裕青年亦赴日留學接觸現代思潮，孕育出新知識菁英階層。一戰後受「民族自決」思潮鼓舞，林獻堂與蔣渭水於 1921 年創立「臺灣文化協會」（辦講演、夏季學校、讀報社，蔣渭水更以《臨床講義》診斷臺灣「知識營養不良」），同時展開十五次「臺灣議會設置請願運動」；1927 年蔣渭水成立全臺首個合法政黨「臺灣民眾黨」投入農工運動，1930 年林獻堂創「臺灣地方自治聯盟」終促成 1935 年臺灣史上首次地方議員選舉（有限地方自治）。作為「臺灣人唯一之言論機關」的《臺灣民報》（後改《臺灣新民報》）積極聲援二林蔗農與議會請願並辦模擬投票，雖屢遭總督府新聞檢查刪文「開天窗」與停刊打壓，仍為臺灣留下了彌足珍貴的民主啟蒙遺產。",
        "sources": [
          "g7dTaihokuUniv",
          "g7dChiangWeishui",
          "g7dTaiwanMinpao"
        ]
      }
    },
    {
      "event": "modern-life-1930s",
      "kicker": "七年級下學期・第 3 課｜3-3 社會文化的變革與調適・學習活動〈戶口調查簿〉",
      "sourceIntro": "七年級臺灣史（七下第 3 課 3-3 與學習活動）｜日治社會風俗、現代公衛與都會文化：總督府視纏足、辮髮、吸食鴉片為臺灣「三大陋習」，初期避免反彈採漸進方式，後藉仕紳倡導放足斷髮帶動洋裝西服風氣，對鴉片採「漸禁政策」（須領許可證方能購買）；並透過山地警察強制原住民廢除出草、文面、室內葬等傳統習俗。學習活動〈日治時期的戶口名簿〉（1905–1940，源於人口普查）註記種族（福／廣／生／熟）、種痘（「天」表曾患天花）、纏足（「纏」到媳婦仔標「解」反映放足變遷）。衛生防疫上定期環境清掃、建自來水與下水道、設公立醫院與 1930s 健民運動，使臺灣死亡率大降、人口快速成長（1905–1943 人口圖）。制度上引入西方司法法院與警察保甲養成守法習慣，引進 24 小時標準時間制與一週七天星期制（如新竹火車站大鐘）養成守時觀念。都市計畫催生臺北、高雄、臺南大都市，隨假日出現興起都會休閒文化：臺北新公園（全臺首座西式都市公園，內含總督府博物館即今國立臺灣博物館、音樂臺、棒球場）、北投公共浴場（今北投溫泉博物館）、百貨公司、咖啡館、跳舞、日本料理歌謠與鐵道觀光，以及畫家陳澄波名作《嘉義公園》。",
      "title": "放足斷髮、戶口調查簿與都會新生活",
      "checked": "2026-12-20",
      "film": [
        "modlifeVideo",
        "modlifePoster",
        "modlifeTranscript"
      ],
      "filmCaption": "35mm 電影實拍情境重建 · Callirrhoe 臺灣華語旁白 · 繁中字幕",
      "subtitle": "從戶口調查簿裡的「解纏與種痘」、死亡率驟降的人口曲線，到新竹車站大鐘與北投溫泉，臺灣人的日常生活如何一步步現代化？",
      "era": "西元 1905–1943 年",
      "scene": "西元 1905–1943 年｜臺北新公園・北投溫泉・臺大醫院舊館與新竹火車站",
      "opening": "打開一本 1905 至 1940 年間的日治「戶口調查簿」，竟能像偵探一樣讀出整座島嶼的生活革命！為什麼阿嬤和媽媽在「纏足」欄寫著「纏」，到了媳婦仔那一欄卻變成了「解」？為什麼 1905 到 1943 年間臺灣人口竟然翻倍暴增？又為什麼火車站正上方突然掛起一座巨大時鐘，人們開始懂得「星期天」去逛公園、看博物館、打棒球、泡北投溫泉？啟動三個座標，親身體驗百年前臺灣日常文化的劇變與調適！",
      "bridge": "緊扣七下第 3 課 3-3〈社會文化的變革與調適〉、1905–1943 人口成長圖、陳澄波《嘉義公園》與學習活動〈日治時期的戶口名簿〉！",
      "method": "判讀《戶口調查簿》欄位代碼、人口成長統計圖與歷史建築地標，從庶民生活細節解讀現代化與殖民規訓的並存",
      "insight": "日治時期臺灣民眾的日常生活在政府政策與民間調適下出現四大現代化變革：①傳統習俗變革：總督府將纏足、辮髮、吸食鴉片列為「三大陋習」，先避劇烈反彈後由仕紳倡導「放足斷髮」，帶動西服洋裝流行；鴉片則採發給許可證的「漸禁政策」。另派駐山地警察強制原住民廢除出草、文面、室內葬，深刻改變原民傳統文化。從 1905 人口普查建立的《戶口調查簿》中（種族分福＝福建、廣＝廣東／粵、生＝高砂族、熟＝平埔族；種痘欄記「天」代表曾患天花；纏足欄由長輩「纏」轉為年輕輩「解」）即可親見社會轉型證據！②現代衛生防疫：實施定期環境清掃、興建自來水與下水道、設立公立醫院與宣導「健民運動」，使傳染病獲控、死亡率大幅降低，臺灣人口在 1905–1943 年間倍增。③守法守時觀念：引入西方法院與警察保甲嚴格執法養成守法習慣；導入一天 24 小時標準時間制與一週七天星期制（如新竹火車站大鐘與作息表），養成現代守時觀念。④都會休閒文化：推動現代都市計畫，出現臺北新公園（全臺首座西式都市公園，內含總督府博物館即今國立臺灣博物館、露天音樂臺、棒球場）、北投公共浴場溫泉文化、百貨公司、咖啡館、跳舞與鐵道觀光，呈現中西日交融的摩登都會風情。",
      "cue": "第一站先翻開日治《戶口調查簿》與三大陋習檔案，解讀放足斷髮、鴉片漸禁與原住民舊俗衝擊！",
      "steps": [
        {
          "id": "ml-customs",
          "label": "解密三大陋習改革與《戶口調查簿》密碼",
          "fragment": "放足戶籍",
          "year": "西元 1905–1940 年",
          "place": "全臺街庄與山地部落",
          "title": "總督府如何處理「纏足、辮髮、鴉片」三大陋習？翻開《戶口調查簿》又能破解哪些家族秘密？",
          "lead": "百年新竹火車站前人潮已剪去髮辮、換上西服洋裝。依序點選左側的三大陋習漸進改革、中央的《戶口調查簿》四大欄位密碼，以及右側的山地警察強制廢除原住民舊俗。",
          "investigation": {
            "media": "modlifeCustoms",
            "alt": "日治時期建成的巴洛克風格「新竹火車站」歷史古蹟實景照片。",
            "caption": "日治時期新竹火車站古蹟實景（Wikimedia Commons，Public Domain）",
            "points": [
              {
                "clue": "mc-three",
                "label": "放足斷髮與鴉片漸禁許可證",
                "x": 20,
                "y": 54
              },
              {
                "clue": "mc-koseki",
                "label": "解讀《戶口調查簿》欄位",
                "x": 52,
                "y": 46
              },
              {
                "clue": "mc-indig",
                "label": "山地警察廢出草、文面、室內葬",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "mc-three",
              "title": "左側三大陋習｜纏足、辮髮、吸食鴉片：藉仕紳倡導放足斷髮，對鴉片採許可證「漸禁政策」",
              "excerpt": [
                "zh-Hant",
                "總督府將纏足、辮髮、吸食鴉片視為臺灣「三大陋習」，初期為避免激起反抗並未硬性全面禁止，而是後來透過仕紳發起「天然足會」倡導放足斷髮，進而帶動 1940 年代女性穿洋裝、男性剪辮戴西帽的時髦風氣；對鴉片則採「漸禁政策」（搭配專賣），規定僅限原本已成癮且取得「許可證」者才能購買，逐步減少吸食人口！",
                "傳統文化變革 · 依課本第 108 頁整理"
              ],
              "note": "別搞錯鴉片政策！日治對鴉片不是「立刻全面嚴禁」，而是採「漸禁＋專賣許可證」制度，一面增加財稅一面隨老癮君子凋零而減少！",
              "sources": [
                "g7dTaipeiWater"
              ]
            },
            {
              "id": "mc-koseki",
              "title": "中央學習活動｜解讀 1905–1940《戶口調查簿》：「福／廣／生／熟」種族、種痘「天」與纏足「解」",
              "excerpt": [
                "zh-Hant",
                "源於 1905 年人口普查建立的日治《戶口調查簿》（課本第 110 頁），藏著超詳細的社會密碼：\n• 「種族」欄：福（福建）、廣（廣東／粵）、生（高砂族）、熟（平埔族）；\n• 「種痘」欄：記錄天花疫苗接種，「天」代表曾得過天花；\n• 「纏足」欄：阿嬤與妻子標註「纏」，但年輕一輩的媳婦仔改標「解」，正是臺灣婦女逐漸擺脫纏足陋習的真實鐵證！",
                "學習活動 · 依課本第 110 頁整理"
              ],
              "note": "點選下方日治臺北自來水博物館古蹟內部實景放大檢視：無論是嚴密戶口名簿還是水道防疫，都是現代國家深入管理人民身體與日常的縮影！",
              "image": {
                "media": "g7dl3Koseki",
                "alt": "日治時期臺北水道唧筒室（今臺北自來水博物館）歷史機組與建築實景照片。",
                "caption": "日治時期臺北水道（臺北自來水博物館）實景（Wikimedia Commons，CC BY 2.0）"
              },
              "sources": [
                "g7dTaipeiWater"
              ]
            },
            {
              "id": "mc-indig",
              "title": "右側山地衝擊｜總督府透過山地警察強制原住民廢除出草、文面與室內葬等傳統習俗",
              "excerpt": [
                "zh-Hant",
                "相較對平地漢人採漸進勸導，總督府對山區原住民則強硬許多：透過派駐山地的警察「教育」原住民接受現代醫療與禮儀，並強制要求廢除出草（獵首）、文面（成年榮耀標記）與室內葬（將親人葬於屋內地面下）等祖傳習俗，劇烈改寫了原住民原有的社會文化！",
                "原民習俗衝擊 · 依課本第 108 頁整理"
              ],
              "note": "看見雙重標準了嗎？對漢人舊俗由仕紳漸進倡導；對原住民則由山地警察強制廢除出草、文面與室內葬！",
              "sources": [
                "g7dTaipeiWater"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "翻閱一份 1905–1940 年間的日治《戶口調查簿》，發現某戶「種族」欄註記「廣」，且長輩女性在「纏足」欄寫「纏」、年輕媳婦欄卻改註「解」。下列推論何者完全正確？",
            "options": [
              [
                "koseki_ok",
                "這份簿冊源於 1905 年人口普查；「廣」代表祖籍廣東（粵），而由「纏」變「解」反映了臺灣婦女逐漸改變纏足陋習的歷史趨勢"
              ],
              [
                "koseki_wrong1",
                "這份簿冊源於林野調查；「廣」代表原住民高砂族，「解」代表該女子未接種天花疫苗"
              ],
              [
                "koseki_wrong2",
                "這表示總督府自 1895 年起即以死刑強制規定全臺婦女當天立刻放足並禁吸鴉片"
              ]
            ],
            "answer": [
              "koseki_ok"
            ],
            "hint": "人口普查→戶口調查簿；「廣」＝廣東（粵）；「纏」→「解」＝放足改革使纏足陋習逐漸消失！"
          },
          "seal": "第一枚時光碎片「放足戶籍」入手！下一站走進百年臺大醫院舊館與現代水道系統，解密日治時期臺灣死亡率驟降與人口倍增的衛生奇蹟！",
          "nextLabel": "前往臺大醫院舊館追查公衛與守時革命"
        },
        {
          "id": "ml-hygiene",
          "label": "追查現代公衛防疫、守法與標準時間制",
          "fragment": "公衛守時",
          "year": "西元 1905–1943 年",
          "place": "臺北帝大附屬醫院舊館與新竹車站",
          "title": "為什麼 1905 到 1943 年臺灣人口竟然從三百萬暴增至六百多萬？守法與守時觀念又從何而來？",
          "lead": "紅磚白飾的臺大醫院舊館見證了日治時期臺灣現代西醫與防疫體制的起點。依序點選左側的現代公衛與人口倍增圖、中央的新竹火車站大鐘與 24 小時標準時間制，以及右側的西方法院與守法習慣。",
          "investigation": {
            "media": "modlifeHygiene",
            "alt": "日治時期建成的熱帶文藝復興風格「臺大醫院舊館」紅磚拱廊古蹟實景照片。",
            "caption": "日治時期臺大醫院舊館古蹟實景（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "mh-pop",
                "label": "公衛防疫、自來水與人口倍增",
                "x": 20,
                "y": 54
              },
              {
                "clue": "mh-clock",
                "label": "24 小時制、星期制與守時",
                "x": 52,
                "y": 46
              },
              {
                "clue": "mh-law",
                "label": "現代法院司法與守法習慣",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "mh-pop",
              "title": "左側人口成長圖｜定期清掃、建自來水下水道與公立醫院，死亡率大降讓人口由三百萬飆破六百萬！",
              "excerpt": [
                "zh-Hant",
                "過去臺灣常受鼠疫、霍亂、瘧疾等傳染病肆虐。總督府為防治疫病，實施定期環境大清掃、興建自來水（水道）與地下排水道、廣設公立醫院並於 1930 年代推行「預防疾病，早期治療」的健民運動！現代公衛醫療體制讓死亡率大幅下降，對照課本圖 2-3-14，臺灣人口從 1905 年約 300 萬人一路躍升至 1943 年突破 650 萬人！",
                "現代衛生 · 依課本第 108 頁整理"
              ],
              "note": "看見現代公衛的驚人威力：自來水＋下水道＋防疫清掃＋公立醫院＝死亡率大降、人口倍增！",
              "sources": [
                "g7dHsinchuStation"
              ]
            },
            {
              "id": "mh-clock",
              "title": "中央新竹車站實景｜引入「一天 24 小時標準時間」與「一週七天星期制」，鐘聲與時刻表養成守時觀念",
              "excerpt": [
                "zh-Hant",
                "傳統農業社會日出而作、日落而息，沒有精確到分鐘的概念。總督府引入一天 24 小時的標準時間制與一週七天的星期制（出現「星期日」休假！），在火車站（如新竹火車站大鐘）、學校、工廠全面實施標準作息時刻表，臺灣民眾從此養成準時搭車、上學與上班的現代「守時觀念」！",
                "守時觀念 · 依課本第 109 頁整理"
              ],
              "note": "點選下方新竹火車站鐵道實景放大觀察：火車絕不等人，車站大鐘與時刻表正是把臺灣人推進現代時間節奏的最佳推手！",
              "image": {
                "media": "g7dl3Clock",
                "alt": "新竹火車站軌道與歷史車站站區實景照片，見證日治標準時間制與鐵道日常化。",
                "caption": "新竹火車站鐵道站區實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "g7dHsinchuStation"
              ]
            },
            {
              "id": "mh-law",
              "title": "右側司法制度｜引進西方現代法院審理案件，配合警察與保甲嚴格執法養成「守法習慣」",
              "excerpt": [
                "zh-Hant",
                "不同於清代知縣兼理行政與審判，總督府引進西方現代司法制度、設立專責法院審理訴訟案件，並搭配警察與保甲在基層嚴格執行法令（連行人都規範「左側通行」），雖帶有殖民高壓色彩，卻也使臺灣社會逐漸建立起尊重契約與法規的「守法習慣」！",
                "守法觀念 · 依課本第 109 頁整理"
              ],
              "note": "現代社會兩大無形基礎「守法＋守時」，就是在日治這五十年透過法院、警察、學校與火車站鐘聲深植人心的！",
              "sources": [
                "g7dHsinchuStation"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "根據 1905 至 1943 年臺灣人口成長曲線（由約 300 萬飆升至 650 萬以上），造成日治時期臺灣人口快速成長的最核心因素為何？",
            "options": [
              [
                "hygiene",
                "總督府重視防疫清掃、興建自來水與下水道並設立公立醫院建立現代醫療制度，使死亡率大幅降低"
              ],
              [
                "migrate",
                "清朝廢除渡臺禁令後，1930 年代有數百萬福建廣東移民大舉偷渡來臺"
              ],
              [
                "no_war",
                "1940 年代完全沒有爆發任何戰爭，日本本土居民全數遷居臺灣"
              ]
            ],
            "answer": [
              "hygiene"
            ],
            "hint": "課本圖 2-3-14 明確標示：注重防疫與建立現代醫療衛生制度（自來水、下水道、公立醫院）→ 死亡率大幅降低 → 人口快速增加！"
          },
          "seal": "第二枚時光碎片「公衛守時」到手！最後一站趁著星期日走進臺北新公園與北投溫泉博物館，體驗日治摩登都會的休閒娛樂新風情！",
          "nextLabel": "前往北投溫泉與新公園體驗都會文化"
        },
        {
          "id": "ml-city",
          "label": "體驗臺北新公園、北投溫泉與摩登都會文化",
          "fragment": "摩登都會",
          "year": "1920–1930 年代",
          "place": "臺北新公園・北投公共浴場與嘉義公園",
          "title": "日治時期出現「星期日」假日與現代都市計畫後，都會居民的週末都在做哪些時髦休閒活動？",
          "lead": "紅磚與都鐸半木結構交融的「北投公共浴場（今北投溫泉博物館）」飄著淡淡硫磺霧氣。依序點選左側的現代都市計畫與臺北新公園、中央的北投溫泉與日本休閒文化，以及右側的百貨、咖啡、棒球與陳澄波《嘉義公園》。",
          "investigation": {
            "media": "modlifeCity",
            "alt": "日治時期興建之「北投公共浴場（今臺北市北投溫泉博物館）」紅磚木構歷史古蹟實景照片。",
            "caption": "北投公共浴場（今北投溫泉博物館）古蹟實景（Wikimedia Commons，CC BY-SA 3.0）",
            "points": [
              {
                "clue": "mci-park",
                "label": "臺北新公園與總督府博物館",
                "x": 20,
                "y": 54
              },
              {
                "clue": "mci-onsen",
                "label": "北投公共浴場與泡湯文化",
                "x": 52,
                "y": 46
              },
              {
                "clue": "mci-modern",
                "label": "百貨、咖啡、棒球與嘉義公園",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "mci-park",
              "title": "左側臺北新公園｜現代都市計畫誕生全臺首座西式都市公園，內含博物館、音樂臺與棒球場",
              "excerpt": [
                "zh-Hant",
                "總督府引進現代都市計畫制度，使臺北、高雄、臺南發展為現代大都市，更為市民闢建休憩空間！其中「臺北新公園」（今二二八和平紀念公園）是臺灣第一座西式風格都市公園，園內設有總督府博物館（今國立臺灣博物館）、露天音樂臺與棒球場，成為都會人假日最熱門的去處！",
                "都市與公園 · 依課本第 109 頁整理"
              ],
              "note": "看課本第 102 頁提問：日治時期為何開始出現「公園」（如陳澄波筆下的《嘉義公園》）？答案正是現代都市計畫加上星期制「假日」誕生，市民開始重視公共休閒娛樂！",
              "sources": [
                "g7dBeitouBath"
              ]
            },
            {
              "id": "mci-onsen",
              "title": "中央北投浴場實景｜開發北投溫泉建公共浴場，日本溫泉、料理與歌謠文化融入臺灣日常",
              "excerpt": [
                "zh-Hant",
                "總督府看中北投豐沛硫磺泉，修建羅馬浴池風格的「北投公共浴場」（今北投溫泉博物館）並鋪設新北投鐵道支線，帶動「泡溫泉」成為席捲全臺的時尚休閒！連同日本料理、日式流行歌謠也隨之傳入並在地轉化，至今仍是臺灣生活文化的一部分。",
                "溫泉與日風 · 依課本第 109 頁整理"
              ],
              "note": "點選下方北投溫泉博物館拱形彩繪玻璃與大浴池實景放大觀察：西洋羅馬拱窗搭配日式榻榻米，堪稱日治文化混血美學的代表！",
              "image": {
                "media": "g7dl3Beitou",
                "alt": "臺北市北投溫泉博物館（原日治北投公共浴場）內部拱形彩繪玻璃窗與大浴池實景照片。",
                "caption": "北投溫泉博物館內部彩繪拱窗實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "g7dBeitouBath"
              ]
            },
            {
              "id": "mci-modern",
              "title": "右側摩登風潮｜逛百貨公司、喝咖啡、跳舞、打棒球、搭火車觀光，中西日文化交織現代臺灣",
              "excerpt": [
                "zh-Hant",
                "1930 年代的臺灣都會已展現迷人的摩登氣息：民眾週末可以搭火車觀光（如 1935 年參觀「始政四十週年紀念臺灣博覽會」）、逛菊元與林百貨等百貨公司、在咖啡館聊天聽唱片、看電影、跳舞或觀看熱血的嘉農棒球賽——日治五十年在殖民壓迫之外，也深刻塑造了臺灣邁向現代社會的日常底色！",
                "都會休閒文化 · 依課本第 80、109 頁整理"
              ],
              "note": "完成最後配對任務，你就正式通關七年級下學期第 1–3 課全部 6 座日治時期完整密室囉！",
              "sources": [
                "g7dBeitouBath",
                "g7dHsinchuStation",
                "g7dTaipeiWater"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將日治時期社會與生活變遷的四個歷史指標，與其背後的制度推動或文化影響精準配對",
            "rows": [
              [
                "l_custom",
                "《戶口調查簿》從「纏」改註「解」與鴉片許可證"
              ],
              [
                "l_health",
                "臺大醫院舊館、自來水下水道與 1905–1943 人口倍增"
              ],
              [
                "l_time",
                "新竹火車站大鐘與 24 小時制、一週七天星期制"
              ],
              [
                "l_city",
                "臺北新公園、北投公共浴場、百貨公司、棒球與咖啡館"
              ]
            ],
            "options": [
              [
                "o_time",
                "改變傳統農業日出而作的節奏，養成現代守時觀念並催生「星期日」假日。"
              ],
              [
                "o_city",
                "隨現代都市計畫與假日出現而興起的多元中西日交融都會休閒文化。"
              ],
              [
                "o_custom",
                "三大陋習改革：透過仕紳倡導放足斷髮，並對鴉片採漸禁許可制。"
              ],
              [
                "o_health",
                "建立現代公衛醫療與定期防疫清掃制度，使傳染病獲控、死亡率大幅下降。"
              ]
            ],
            "answer": [
              "o_custom",
              "o_health",
              "o_time",
              "o_city"
            ],
            "hint": "纏變解＋許可證＝三大陋習改革；自來水醫院人口倍增＝現代公衛；車站大鐘星期制＝守時與假日；新公園溫泉百貨＝都會休閒！"
          },
          "seal": "恭喜集齊〈放足斷髮、戶口調查簿與都會新生活〉三枚時光碎片，也圓滿完成七下第 1–3 課全套日治時期 6 座密室！整理證據寫下結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：日治時期臺灣在傳統習俗、公衛醫療、守法守時觀念與都會休閒文化上分別出現哪些重大轉變？這些變革同時展現了哪種殖民與現代化交織的雙重面貌？",
        "example": "日治時期臺灣社會在殖民政策與民間調適下邁向現代化：首先在風俗改革上，總督府將纏足、辮髮、吸食鴉片列為三大陋習，由仕紳倡導放足斷髮（從 1905 人口普查建立的《戶口調查簿》由「纏」改註「解」可見一斑），對鴉片則採漸禁許可制，但對山區原住民卻透過山地警察強制廢除出草、文面與室內葬。其次在公衛醫療上，興建自來水與下水道、設公立醫院並定期清掃防疫，使死亡率大降、人口於 1905–1943 年間倍增。再者透過西方法院與警察保甲養成守法習慣，並引入 24 小時標準時間與星期制（如新竹車站大鐘）建立守時觀念與週末假日。最後隨現代都市計畫，臺北新公園、北投公共浴場溫泉、百貨公司、咖啡館、棒球與鐵道觀光等都會休閒興起，讓中西日文化在殖民秩序與現代生活的交織中深植臺灣日常。",
        "sources": [
          "g7dTaipeiWater",
          "g7dHsinchuStation",
          "g7dBeitouBath"
        ]
      }
    },
    {
      "event": "february-28",
      "kicker": "七年級下學期・第 4 課｜4-1 二二八事件・學習活動〈風暴前的警示〉",
      "sourceIntro": "七年級臺灣史（七下第 4 課 4-1 與學習活動）｜戰後接收與二二八事件：1945 年 8 月日本投降，10 月 25 日中日代表於臺北公會堂（今中山堂）受降，政府訂為臺灣光復節。然接收後爆發三大危機：①行政失當：成立「臺灣省行政長官公署」由陳儀集軍政大權於一身（「總督風威受不了，省長凶煞更難當」），臺籍菁英未獲重用，部分官員軍警貪汙濫權；②經濟惡化：將臺灣米糧物資運往中國大陸支援國共內戰，致 1946 產量下降、失業暴增、物價飛漲（米價飆漲 50 倍、糖漲 20 倍、鹽漲 18 倍），民間諷刺為「五天五地」（盟軍轟炸驚天動地、臺灣光復歡天喜地、政治混亂黑天暗地、貪官汙吏花天酒地、物價飛漲呼天喚地）；③文化差異：五十年日治形成與大陸人士的語言習慣隔閡。1947 年 2 月 27 日臺北查緝私菸誤殺市民，2 月 28 日民眾赴行政長官公署抗議遭射殺，引發全臺衝突（黃榮燦版畫《恐怖的檢查》）。各地士紳要求改革，陳儀卻以叛亂請求中央派兵；國軍抵臺展開鎮壓並於 3–5 月實施「清鄉」，執行過當造成許多民眾與菁英（如報社總經理阮朝日）遇難，受害者家屬長期承受誤解排斥並留下族群傷痕。事後中央將陳儀解職改設「臺灣省政府」；民國 80 年代政府公開道歉、賠償、訂定和平紀念日並興建紀念碑撫平歷史傷痕。",
      "title": "五天五地、查緝私菸與二二八事件",
      "checked": "2026-12-21",
      "film": [
        "feb28Video",
        "feb28Poster",
        "feb28Transcript"
      ],
      "filmCaption": "〈五天五地、查緝私菸與二二八事件〉35mm 真人實拍歷史開場影片（960×540・約 39.5 秒｜光復期待、長官公署貪腐、查緝私菸衝突、省府改制與和解記憶，附年代資訊卡與同詞繁中字幕）。",
      "subtitle": "1945 年臺灣人民原本「歡天喜地」迎接光復，為何短短一年多卻因查緝私菸演變成震撼全臺的二二八歷史悲劇？",
      "era": "西元 1945–1947 年",
      "scene": "西元 1945–1947 年｜臺北中山堂・行政長官公署・二二八和平紀念公園",
      "opening": "1945 年 10 月 25 日，臺北公會堂（今中山堂）外擠滿了揮舞旗幟、歡呼「臺灣光復」的民眾。誰也沒有料到，短短十六個月後，民間竟流傳起心酸的「五天五地」順口溜，更在 1947 年 2 月 27 日一場查緝私菸誤殺市民的衝突後，引爆席捲全臺的「二二八事件」！從行政失當、運糧支應國共內戰引發的物價狂飆、文化隔閡，到國軍鎮壓「清鄉」與半世紀後的公開道歉與和平紀念日，啟動三個座標，沉靜且嚴謹地還原歷史真相。",
      "bridge": "緊扣七下第 4 課 4-1〈二二八事件〉、「五天五地」順口溜、黃榮燦版畫、阮朝日與阮美姝故事及學習活動〈風暴前的警示〉！",
      "method": "區分事件爆發的長期結構性背景（行政、經濟、文化）與直接導火線（227 查緝私菸），練習以一手史料客觀分析衝突成因",
      "insight": "二二八事件絕非單純偶發衝突，而是戰後初期三大結構性矛盾長期累積的結果：①行政失當：1945 年 10 月 25 日受降光復後，政府設「臺灣省行政長官公署」，陳儀集軍政大權於一身被民眾嘆為新總督府，臺籍菁英未獲重用且部分官員軍警貪汙濫權；②經濟惡化：公署將臺灣米糖物資運往中國大陸支援國共內戰，造成 1946 年物資短缺、失業激增與驚人物價狂飆（米漲 50 倍、糖漲 20 倍、鹽漲 18 倍），民間以「五天五地」順口溜諷刺從歡天喜地跌入呼天喚地；③文化差異：歷經五十年日治的臺灣社會與大陸來臺人員在語言與生活習慣上存在誤解隔閡。1947 年 2 月 27 日官員於臺北查緝私菸誤殺市民成為直接導火線，2 月 28 日市民赴長官公署抗議遭射殺，衝突迅速蔓延全臺（版畫家黃榮燦以《恐怖的檢查》留下歷史見證）。陳儀卻以叛亂請求派兵，國軍抵臺鎮壓並於 3–5 月展開「清鄉」，執行過當釀成無數冤案與菁英（如報社總經理阮朝日）遇難，留下深遠社會與族群裂痕。事後中央解職陳儀、改組「臺灣省政府」取代公署；民國 80 年代政府公開道歉、賠償、訂定二二八和平紀念日與興建紀念碑，攜手社會撫平傷痕。",
      "cue": "第一站先回到 1945 年 10 月的臺北中山堂，從「五天五地」順口溜與學習活動史料追查風暴前的三大警示！",
      "steps": [
        {
          "id": "f28-bg",
          "label": "追查 1945 光復接收與「五天五地」背景",
          "fragment": "光復警示",
          "year": "西元 1945–1946 年",
          "place": "臺北公會堂（中山堂）與全臺",
          "title": "從「歡天喜地」到「呼天喚地」，戰後短短一年多究竟累積了哪三大引發民怨的結構危機？",
          "lead": "歷史老照片記錄著臺北中山堂前萬人慶祝光復的熱情場景，但一年後的史料卻寫滿焦慮。依序點選左側的 1945 受降與陳儀長官公署、中央的運糧內戰與米價暴漲 50 倍，以及右側的文化隔閡與「五天五地」。",
          "investigation": {
            "media": "feb28Bg",
            "alt": "臺北中山堂（原臺北公會堂）廣場聚集大批群眾慶祝臺灣光復的歷史黑白老照片。",
            "caption": "臺北中山堂前慶祝臺灣光復歷史照片（Wikimedia Commons，Public Domain）",
            "points": [
              {
                "clue": "fb-admin",
                "label": "1945 光復與陳儀長官公署",
                "x": 20,
                "y": 54
              },
              {
                "clue": "fb-econ",
                "label": "運糧支援內戰與物價暴漲",
                "x": 52,
                "y": 46
              },
              {
                "clue": "fb-five",
                "label": "文化差異與「五天五地」",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "fb-admin",
              "title": "左側中山堂實景｜1945/10/25 受降光復，然「行政長官公署」陳儀集權被嘆猶如新總督府",
              "excerpt": [
                "zh-Hant",
                "1945 年 8 月日本無條件投降，10 月 25 日中日代表於臺北公會堂（今中山堂）舉行受降典禮，政府訂為「臺灣光復節」。然而政府設立「臺灣省行政長官公署」，由陳儀集軍政大權於一身，臺籍菁英未獲重用，加上部分官員軍警貪汙特權，民間甚至流傳打油詩：「總督風威受不了，省長凶煞更難當」，質疑公署簡直是總督專制的延續！",
                "行政失當 · 依課本第 116、122 頁整理"
              ],
              "note": "點選下方臺北中山堂古蹟實景放大檢視：當時臺灣人期待的是平等自治的新起點，面對專制貪腐的公署體制落差感極大！",
              "image": {
                "media": "g7dl41945",
                "alt": "臺北市歷史古蹟「中山堂（原臺北公會堂）」建築立面實景照片。",
                "caption": "臺北中山堂古蹟實景（Wikimedia Commons，CC BY-SA 3.0）"
              },
              "sources": [
                "g7dZhongshanHall"
              ]
            },
            {
              "id": "fb-econ",
              "title": "中央經濟惡化｜米糧運往大陸支援「國共內戰」，1946 臺灣米價竟狂飆 50 倍、糖漲 20 倍！",
              "excerpt": [
                "zh-Hant",
                "對照學習活動資料三：原本盛產米糖的臺灣，在民國 35 年（1946）竟出現嚴重民生短缺——雞蛋漲 8 倍、鹽漲 18 倍、糖漲 20 倍、米價更飆出漲 50 倍的驚人紀錄，物價甚至比上海、廈門還貴！核心主因正是國共內戰爆發，行政長官公署將大量臺灣米糧物資運往中國大陸支援內戰，引爆嚴重通貨膨脹！",
                "經濟惡化 · 依課本第 116、122 頁整理"
              ],
              "note": "會考重點考題！1946 戰後臺灣物價暴漲的核心原因＝「國共內戰爆發，臺灣米糧物資多被運往大陸支應戰爭」！",
              "sources": [
                "g7dZhongshanHall"
              ]
            },
            {
              "id": "fb-five",
              "title": "右側五天五地與文化差異｜五十年日治帶來語言習慣隔閡，順口溜道盡失望心情",
              "excerpt": [
                "zh-Hant",
                "歷經五十年日本統治，臺灣人在語言、法治習慣與社會文化上皆與大陸來臺人員不同，增加了彼此誤解隔閡。三大問題交織，催生諷刺戰後局勢的「五天五地」順口溜：「盟軍轟炸驚天動地 → 臺灣光復歡天喜地 → 政治混亂黑天暗地 → 貪官汙吏花天酒地 → 物價飛漲呼天喚地」，預示風暴一觸即發！",
                "文化差異 · 依課本第 116 頁整理"
              ],
              "note": "整理好長期三大背景（行政失當、經濟惡化、文化差異），立刻破解第一道檢核關卡！",
              "sources": [
                "g7dZhongshanHall"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "根據課本學習活動史料，民國 35 年（1946）原本是「米糖之鄉」的臺灣竟出現米價飆漲 50 倍、糖漲 20 倍的慘烈通膨，最主要的歷史成因為何？",
            "options": [
              [
                "civilwar",
                "國共內戰爆發，行政長官公署將大量臺灣米糧與物資運往中國大陸支應戰爭，致使島內民生用品嚴重短缺"
              ],
              [
                "usaid",
                "美國對臺提供過多免費小麥麵粉，導致臺灣農民集體放棄種植稻米"
              ],
              [
                "japan_tax",
                "日本臺灣總督府仍在 1946 年強徵臺灣所有稻米運往東京"
              ]
            ],
            "answer": [
              "civilwar"
            ],
            "hint": "課本第 116 與 122 頁明確指出：1946 臺灣米糖短缺暴漲導因於「國共內戰」，臺灣資源大量運往大陸支應戰爭！"
          },
          "seal": "第一枚時光碎片「光復警示」入手！下一站走進臺北二二八紀念館，還原 1947 年 2 月 27 日至 5 月從查緝私菸、抗議射殺到國軍清鄉鎮壓的經過！",
          "nextLabel": "前往 1947 還原二二八衝突與清鄉經過"
        },
        {
          "id": "f28-event",
          "label": "還原 227 查緝私菸、228 抗議與清鄉鎮壓",
          "fragment": "真相刻痕",
          "year": "西元 1947 年 2–5 月",
          "place": "臺北與臺灣各地",
          "title": "一場查緝私菸衝突如何擴大成全臺動盪？「清鄉」鎮壓又給無數家庭帶來什麼傷痛？",
          "lead": "靜謐的臺北二二八紀念館（昔日臺灣廣播電臺所在）保存著 1947 年春天的沉痛記憶。依序點選左側的 227 私菸導火線與 228 抗議、中央的歷史版畫見證，以及右側的國軍鎮壓與 3–5 月「清鄉」。",
          "investigation": {
            "media": "feb28Event",
            "alt": "臺北市二二八和平紀念公園內的「臺北二二八紀念館」歷史建築入口實景照片。",
            "caption": "臺北二二八紀念館實景（Wikimedia Commons，CC BY 2.0）",
            "points": [
              {
                "clue": "fe-227",
                "label": "2/27 查緝私菸與 2/28 射殺",
                "x": 20,
                "y": 54
              },
              {
                "clue": "fe-art",
                "label": "版畫藝術見證歷史衝突",
                "x": 52,
                "y": 46
              },
              {
                "clue": "fe-clear",
                "label": "國軍鎮壓「清鄉」與阮朝日",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "fe-227",
              "title": "左側事件引爆｜1947/2/27 臺北查緝私菸誤殺市民，2/28 赴長官公署抗議遭射殺蔓延全臺",
              "excerpt": [
                "zh-Hant",
                "民國 36 年（1947）2 月 27 日，專賣局官員在臺北查緝私菸時與民眾衝突並誤殺無辜市民；隔天（2 月 28 日）憤怒的市民前往行政長官公署請願抗議，卻遭當局開槍射殺！積壓已久的民怨瞬間點燃，抗議迅速蔓延至全臺各地，史稱「二二八事件」。",
                "事件引爆 · 依課本第 117 頁整理"
              ],
              "note": "學會區分「長期背景」與「直接導火線」：行政失當／經濟惡化／文化差異是長期背景；2/27 查緝私菸衝突則是直接觸發點！",
              "sources": [
                "g7d228Woodcut"
              ]
            },
            {
              "id": "fe-art",
              "title": "中央歷史版畫｜黃榮燦木刻版畫《恐怖的檢查》等藝術創作，為衝突現場留下永恆見證",
              "excerpt": [
                "zh-Hant",
                "來自四川的版畫家黃榮燦（1920–1952）目睹衝突後，刻下木刻版畫《恐怖的檢查》（今藏日本神奈川縣立近代美術館），成為二二八事件最具代表性的藝術象徵；這也見證當時跨省籍知識分子對歷史悲劇的真實紀錄與同理心。",
                "藝術見證 · 依課本第 117 頁整理"
              ],
              "note": "點選下方歷史版畫圖像放大檢視：除了文字檔案，藝術創作同樣能幫後人感受歷史現場的震撼與人道關懷。",
              "image": {
                "media": "g7dl4Woodcut",
                "alt": "描繪二二八事件街頭衝突情境的歷史木刻黑白版畫作品。",
                "caption": "二二八事件歷史木刻版畫（Wikimedia Commons，Public Domain）"
              },
              "sources": [
                "g7d228Woodcut"
              ]
            },
            {
              "id": "fe-clear",
              "title": "右側「清鄉」鎮壓｜陳儀電請中央派兵，3–5 月清鄉掃蕩釀無數冤案，阮朝日等菁英遇難",
              "excerpt": [
                "zh-Hant",
                "事件發生後，各地仕紳原盼推動政治改革，但陳儀卻以臺人叛亂為由密電中央請求派兵。國軍抵臺展開武力鎮壓，並於 3 至 5 月由警備總司令部實施「清鄉」（掃蕩反政府分子、收繳武器），因執行過當釀成無數冤案與殺戮——如報社總經理阮朝日即在事件中遇難，其女阮美姝長年奔走蒐集史料，才一步步拼湊出父親死因與歷史真相！",
                "清鄉與受難者 · 依課本第 117 頁整理"
              ],
              "note": "「清鄉」原本名義是維護治安收繳武器，但因濫捕濫殺造成許多優秀臺籍菁英與無辜民眾受害，使整個社會陷入長年的恐懼沉默。",
              "sources": [
                "g7d228Woodcut"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "將二二八事件從戰後背景、直接觸發點、軍事鎮壓到後續處置的四個階段依時間先後正確排序",
            "options": [
              [
                "e_clear",
                "1947 年 3–5 月｜陳儀請兵，國軍抵臺鎮壓並實施「清鄉」，許多民眾與菁英受害"
              ],
              [
                "e_227",
                "1947 年 2 月 27–28 日｜臺北查緝私菸誤殺市民，翌日赴長官公署抗議遭射殺蔓延全臺"
              ],
              [
                "e_heal",
                "事後改組臺灣省政府；民國 80 年代政府公開道歉、賠償並設二二八和平紀念日"
              ],
              [
                "e_bg",
                "1945–1946 年｜行政長官公署失當、運糧支援國共內戰致物價暴漲與文化隔閡累積民怨"
              ]
            ],
            "answer": [
              "e_bg",
              "e_227",
              "e_clear",
              "e_heal"
            ],
            "hint": "順序：戰後三大背景 → 2/27–2/28 查緝私菸引爆 → 3–5 月派兵鎮壓清鄉 → 改設省政府與民國 80 年代道歉紀念！"
          },
          "seal": "第二枚時光碎片「真相刻痕」入手！最後一站來到莊嚴的二二八和平紀念碑前，了解省政改組與民國 80 年代撫平歷史傷痕的轉型正義之路！",
          "nextLabel": "前往二二八和平紀念碑了解省政改組與和解"
        },
        {
          "id": "f28-heal",
          "label": "追查省政改組、歷史傷痕與和平紀念日",
          "fragment": "和平和解",
          "year": "西元 1947–1990 年代",
          "place": "臺北二二八和平紀念公園與全臺",
          "title": "二二八事件對臺灣政治結構與族群關係造成什麼深遠影響？政府在民國 80 年代又採取了哪些和解行動？",
          "lead": "藍天白雲下，純白的二二八和平紀念碑靜靜矗立。依序點選左側的陳儀解職與臺灣省政府改組、中央的臺北二二八紀念館實景與受害家屬處境，以及右側的民國 80 年代道歉、賠償與和平紀念日。",
          "investigation": {
            "media": "feb28Heal",
            "alt": "矗立於藍天下的二二八和平紀念碑實景照片，象徵追思受難者與促進臺灣族群和解。",
            "caption": "二二八和平紀念碑實景（Wikimedia Commons，CC BY 3.0）",
            "points": [
              {
                "clue": "fh-gov",
                "label": "解職陳儀改設臺灣省政府",
                "x": 20,
                "y": 54
              },
              {
                "clue": "fh-scar",
                "label": "受害家屬困境與族群傷痕",
                "x": 52,
                "y": 46
              },
              {
                "clue": "fh-apology",
                "label": "民國 80 年代道歉賠償紀念",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "fh-gov",
              "title": "左側制度調整｜中央將陳儀解職並派員調查，廢除行政長官公署改設「臺灣省政府」",
              "excerpt": [
                "zh-Hant",
                "二二八事件重創政府威信後，中央政府隨即將陳儀解職並派員來臺調查，同時撤銷飽受詬病的「臺灣省行政長官公署」，改制成立「臺灣省政府」取代，試圖緩和地方民怨。",
                "制度變革 · 依課本第 117 頁整理"
              ],
              "note": "注意機關名稱的變換：1945–1947＝臺灣省「行政長官公署」（陳儀）；1947 二二八後＝「臺灣省政府」！",
              "sources": [
                "g7d228Museum"
              ]
            },
            {
              "id": "fh-scar",
              "title": "中央歷史傷痛｜長達數十年的禁忌沉默，受害者家屬遭誤解排斥並造成族群隔閡",
              "excerpt": [
                "zh-Hant",
                "二二八事件不只是 1947 年春天的流血衝突，更在之後長達四十年的威權戒嚴時期成為無人敢提的禁忌；許多受難者家屬長期飽受社會誤解、監視與排斥，也對臺灣本省與外省族群之間的情感互信造成深遠的歷史裂痕。",
                "長期影響 · 依課本第 117 頁整理"
              ],
              "note": "點選下方臺北二二八紀念館實景放大檢視：唯有勇敢面對真相、傾聽受難家屬的心聲，歷史裂痕才能真正癒合。",
              "image": {
                "media": "g7dl4Monument",
                "alt": "臺北二二八紀念館紅磚綠蔭歷史館舍外觀實景照片。",
                "caption": "臺北二二八紀念館外觀實景（Wikimedia Commons，CC BY 2.0）"
              },
              "sources": [
                "g7d228Museum"
              ]
            },
            {
              "id": "fh-apology",
              "title": "右側撫平傷痕｜民國 80 年代（1990s）政府公開道歉、立法賠償、訂定和平紀念日並建紀念碑",
              "excerpt": [
                "zh-Hant",
                "隨著臺灣邁向民主化，民國 80 年代（1990 年代）政府正式針對當年處置失當向人民「公開道歉」，並陸續透過「補償／賠償」、「訂定 2 月 28 日為和平紀念日」、「興建紀念碑與紀念館」及公開檔案研究真相，期望記取教訓、撫平歷史傷痕、珍惜得來不易的和平與人權！",
                "轉型正義 · 依課本第 117 頁整理"
              ],
              "note": "完成最後選擇檢核，拿下這座深具人文關懷的密室第三枚時光碎片！",
              "sources": [
                "g7d228Museum"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "二二八事件發生後及民國 80 年代（1990 年代）民主化以來，政府先後採取了哪些重要處置與和解行動？",
            "options": [
              [
                "heal_ok",
                "事件後先將陳儀解職並以「臺灣省政府」取代行政長官公署；民國 80 年代起則公開道歉、賠償、訂定和平紀念日與興建紀念碑撫平傷痕"
              ],
              [
                "heal_no",
                "事件後改回日本總督府制度，且政府至今從未針對二二八事件發表過道歉或建立紀念館"
              ],
              [
                "heal_keep",
                "事件後由陳儀繼續擔任行政長官三十年，並廢除所有省級地方政府"
              ]
            ],
            "answer": [
              "heal_ok"
            ],
            "hint": "短期（1947）：解職陳儀、成立臺灣省政府；長期（民國 80 年代）：公開道歉、賠償、和平紀念日與紀念碑！"
          },
          "seal": "恭喜集齊〈五天五地、查緝私菸與二二八事件〉三枚時光碎片！整理證據寫下你的結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：為何 1945 年歡慶光復後不到兩年便爆發二二八事件？請清楚區分長期結構因素與直接導火線，並說明事件後與民國 80 年代政府的處置與反思。",
        "example": "1945 年 10 月 25 日日本投降交還臺灣，民眾原本歡喜迎接光復，但接收初期迅速累積三大長期矛盾：①行政失當：陳儀領導的「臺灣省行政長官公署」集軍政大權於一身，臺籍菁英未獲重用且部分官員貪汙濫權；②經濟惡化：大量米糧物資被運往中國大陸支援國共內戰，造成 1946 年米價飆漲 50 倍與「五天五地」民怨；③文化差異：歷經五十年日治形成語言與生活習慣隔閡。1947 年 2 月 27 日臺北查緝私菸誤殺市民成為直接導火線，翌日市民赴公署抗議遭射殺，衝突迅速蔓延全臺。陳儀請求中央派兵，國軍抵臺鎮壓並於 3–5 月展開「清鄉」，因執行過當造成無數民眾與菁英（如阮朝日）遇難，留下深遠的社會恐懼與族群裂痕。事後中央解職陳儀並以「臺灣省政府」取代長官公署；到了民國 80 年代民主化後，政府公開為當年處置失當道歉，並透過賠償、訂定和平紀念日與興建紀念碑，努力還原真相並撫平歷史傷痕。",
        "sources": [
          "g7dZhongshanHall",
          "g7d228Woodcut",
          "g7d228Museum"
        ]
      }
    },
    {
      "event": "taiwan-martial-law",
      "kicker": "七年級下學期・第 4 課｜4-2 戒嚴體制與白色恐怖・課後閱讀〈樂信瓦旦〉",
      "sourceIntro": "七年級臺灣史（七下第 4 課 4-2 與課後閱讀）｜戒嚴體制與白色恐怖：民國 36 年（1947）實施憲政、民國 37 年（1948）選出中央民代與總統副總統，然因國共內戰於同年制定《動員戡亂時期臨時條款》（民國 37–80 年），賦予總統緊急處分權不受憲法約束，政府遷臺後屢次修訂使總統得以一再連任、阻礙憲政發展。民國 38 年（1949）5 月 19 日臺灣省主席兼警備總司令陳誠頒布《戒嚴令》（5 月 20 日起實施至民國 76 年），封鎖多數港口、宵禁、嚴禁集會罷工遊行請願、造謠惑眾者依法處死刑，嚴重侵害憲法賦予人民的言論、出版、集會結社自由。同年 10 月 1 日中華人民共和國成立，12 月中華民國政府遷臺。民國 40–50 年代情治機關高舉「保密防諜、人人有責」，常以「反叛政府」「為匪宣傳」不依法律程序逮捕殺害異議者，不分性別、年齡、本省、外省、原住民皆有冤獄，稱為「白色恐怖」（如臺糖首任總經理沈鎮南江蘇人、臺南丁窈窕孕中入獄遇難、綠島關押政治犯思想改造與柏楊人權碑題字）。課後閱讀〈原民英魂——樂信瓦旦〉：泰雅族頭目之子、總督府醫學校畢業返鄉行醫，戰後改漢名林瑞昌任省參議員，二二八期間勸族人勿捲入衝突曾獲獎狀，卻因主張歸還原民土地於 1952 被誣為共匪槍決，連帶牽連整個家族。",
      "title": "臨時條款、戒嚴令與白色恐怖",
      "checked": "2026-12-22",
      "film": [
        "martialVideo",
        "martialPoster",
        "martialTranscript"
      ],
      "filmCaption": "〈臨時條款、戒嚴令與白色恐怖〉35mm 真人實拍歷史開場影片（960×540・約 39.5 秒｜臨時條款、全省戒嚴、白色恐怖跨族群冤獄與原民英魂樂信瓦旦，附年代資訊卡與同詞繁中字幕）。",
      "subtitle": "《動員戡亂時期臨時條款》與 1949 年《戒嚴令》如何構築起長達 38 年的威權統治？白色恐怖又為何不分族群留下無數冤獄？",
      "era": "西元 1948–1987 年",
      "scene": "西元 1948–1987 年｜臺北・景美人權園區・臺東綠島與桃園角板山",
      "opening": "綠島人權紀念碑上，作家柏楊寫下沉重題字：「在那個時代，有多少母親，為她們囚禁在這個島上的孩子，長夜哭泣。」1947 年中華民國才剛宣布行憲，為何隔年（1948）總統職權卻不受憲法約束、1949 年 5 月更頒布實施長達 38 年的《戒嚴令》？從一紙「戒字第壹號」佈告、街頭處處可見的「保密防諜」標語，到江蘇籍臺糖總經理沈鎮南、臺南母親丁窈窕與泰雅族醫師樂信瓦旦的真實遭遇，啟動三個座標，直視威權年代人權與法治的警鐘！",
      "bridge": "緊扣七下第 4 課 4-2〈戒嚴體制與白色恐怖〉、《戒嚴令》原件、柏楊題字與課後閱讀〈原民英魂——樂信瓦旦〉！",
      "method": "比對《動員戡亂時期臨時條款》與《戒嚴令》兩項法制差異，並從多族群受難者案例理解正當法律程序與人權的可貴",
      "insight": "戰後臺灣走向威權體制由兩大法律支架撐起（課本第 118 頁想一想）：①《動員戡亂時期臨時條款》（民國 37–80 年／1948–1991）：因應國共內戰制定，賦予總統緊急處分權不受憲法約束，民國 38 年 10 月中共建政、12 月中華民國政府遷臺後更屢次修訂使總統得以一再連任，擴大總統職權並阻礙憲政發展；②《戒嚴令》（民國 38–76 年／1949–1987）：1949 年 5 月 19 日由臺灣省主席兼警備總司令陳誠頒布，為防止共產勢力滲透，封鎖多數港口、實施宵禁、嚴禁集會罷工遊行請願，並侵害憲法保障的言論、出版、結社自由。在戒嚴體制與「保密防諜、人人有責」高壓氛圍下，民國 40–50 年代爆發最嚴重的「白色恐怖」：情治機關常以「反叛政府」「為匪宣傳」羅織罪名、不依法律程序逮捕或槍決，受害者不分性別年齡，也不分本省（如臺南丁窈窕遭檢舉讀禁書懷孕入獄遇難）、外省（如江蘇籍臺糖首任總經理沈鎮南遭控資共槍決）或原住民（如泰雅族醫學校公醫、戰後省參議員樂信瓦旦／林瑞昌，二二八期間助穩地方獲獎，卻因主張歸還原民土地在 1952 年被誣指共匪處決，整個家族備受牽連排擠），讓全社會長期陷入噤若寒蟬的恐懼。",
      "cue": "第一站先細讀 1949 年 5 月 19 日「戒字第壹號」佈告真跡，精準區分《臨時條款》與《戒嚴令》的兩大差別！",
      "steps": [
        {
          "id": "ml49-law",
          "label": "解密《臨時條款》與 1949《戒嚴令》原件",
          "fragment": "戒嚴法網",
          "year": "西元 1948–1949 年",
          "place": "南京與臺北",
          "title": "1948《臨時條款》與 1949《戒嚴令》各自針對什麼目的、又分別對憲政與人民自由造成什麼影響？",
          "lead": "眼前矗立著民國 38 年 5 月 19 日由主席兼總司令陳誠具名發布的《戒嚴令》歷史佈告原件。依序點選左側的 1948 臨時條款擴大總統職權、中央的 1949 戒嚴令原件條文，以及右側的政府遷臺與憲政凍結。",
          "investigation": {
            "media": "martialLaw",
            "alt": "民國 38 年（1949）5 月 19 日臺灣省政府與警備總司令部發布之「戒字第壹號」全省戒嚴令原件掃描。",
            "caption": "1949 年 5 月 19 日《臺灣省戒嚴令》佈告原件（Wikimedia Commons，Public Domain）",
            "points": [
              {
                "clue": "ml-temp",
                "label": "1948 動員戡亂時期臨時條款",
                "x": 20,
                "y": 54
              },
              {
                "clue": "ml-order",
                "label": "1949/5/19 戒字第壹號原件",
                "x": 52,
                "y": 46
              },
              {
                "clue": "ml-move",
                "label": "1949/12 政府遷臺與總統連任",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "ml-temp",
              "title": "左側臨時條款｜民國 37–80 年（1948–1991）：因國共內戰制定，擴大總統職權、不受憲法約束！",
              "excerpt": [
                "zh-Hant",
                "中華民國政府於民國 36 年（1947）實施憲政、37 年選出中央民代與總統副總統，但為因應國共內戰，同年即制定《動員戡亂時期臨時條款》，授權總統在重大變故時可作緊急處分、不受憲法約束，之後更屢次修訂取消連任限制讓總統一再連任，長期阻礙正常憲政發展（直到民國 80 年／1991 才廢除）！",
                "臨時條款 · 依課本第 118 頁整理"
              ],
              "note": "超常考區別：影響「總統職權擴大、一再連任、阻礙憲政」＝《動員戡亂時期臨時條款》（民國 37–80 年）！",
              "sources": [
                "g7dMartialOrder"
              ]
            },
            {
              "id": "ml-order",
              "title": "中央戒嚴令原件｜民國 38–76 年（1949–1987）：為防共產滲透，宵禁封港並限制言論集會自由！",
              "excerpt": [
                "zh-Hant",
                "民國 38 年（1949）5 月 19 日，臺灣省主席兼警備總司令陳誠發布「戒字第壹號」佈告，自 5 月 20 日零時起全省戒嚴：除基隆、高雄、馬公三港外其餘封鎖，實施宵禁、隨身攜身分證備查、嚴禁聚眾集會罷工遊行請願，造謠惑眾或擾亂秩序者依法處死刑！嚴重侵害憲法賦予人民的言論、出版、集會與結社自由（直到民國 76 年／1987 才解嚴）！",
                "戒嚴令原件 · 依課本第 118 頁整理"
              ],
              "note": "點選下方 1949 年《戒嚴令》真跡放大細讀第四條：連「罷工罷市」「造謠惑眾」都可依法處死刑，展現當年戒嚴法網之嚴酷！",
              "image": {
                "media": "g7dl4Order",
                "alt": "1949 年 5 月 19 日陳誠具名發布之「戒字第壹號」臺灣省戒嚴令歷史原件。",
                "caption": "1949 年臺灣省《戒嚴令》原件真跡（Wikimedia Commons，Public Domain）"
              },
              "sources": [
                "g7dMartialOrder"
              ]
            },
            {
              "id": "ml-move",
              "title": "右側關鍵年代｜1949/10/1 中華人民共和國成立，12 月中華民國政府遷臺，兩大體制疊加近四十年",
              "excerpt": [
                "zh-Hant",
                "民國 38 年（1949）10 月 1 日中華人民共和國成立，12 月中華民國政府遷臺，兩岸分治對峙。在嚴峻冷戰與內戰背景下，《臨時條款》與《戒嚴令》雙雙長期延續，加上第一屆中央民意代表無限期延任，構成戰後臺灣長達近四十年的威權體制！",
                "政府遷臺 · 依課本第 118、121 頁整理"
              ],
              "note": "先完成《臨時條款》與《戒嚴令》的精準比較配對，鎖定第一枚時光碎片！",
              "sources": [
                "g7dMartialOrder"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將課本第 118 頁「想一想」的《動員戡亂時期臨時條款》與《戒嚴令》兩項法制，與其各自時間與核心影響精準配對",
            "rows": [
              [
                "r_t1",
                "《動員戡亂時期臨時條款》實施時間與背景"
              ],
              [
                "r_t2",
                "《動員戡亂時期臨時條款》核心政治影響"
              ],
              [
                "r_m1",
                "《臺灣省戒嚴令》實施時間與目的"
              ],
              [
                "r_m2",
                "《臺灣省戒嚴令》核心社會影響"
              ]
            ],
            "options": [
              [
                "o_m2",
                "宵禁封港並嚴重侵害憲法保障之言論、出版、集會、結社與營業時間自由。"
              ],
              [
                "o_t1",
                "民國 37–80 年（1948–1991），因應國共內戰動員戡亂政軍需求而制定。"
              ],
              [
                "o_m1",
                "民國 38–76 年（1949–1987），為防止共產勢力滲透與傳播共產思想而頒布。"
              ],
              [
                "o_t2",
                "授權總統緊急處分不受憲法約束並得以一再連任，擴大總統職權、阻礙憲政發展。"
              ]
            ],
            "answer": [
              "o_t1",
              "o_t2",
              "o_m1",
              "o_m2"
            ],
            "hint": "臨時條款＝37–80 年、擴大總統職權阻礙憲政；戒嚴令＝38–76 年、防共產滲透限制人民自由！"
          },
          "seal": "第一枚時光碎片「戒嚴法網」入手！下一站走進景美人權園區與臺東綠島監獄，直面民國 40–50 年代「白色恐怖」的真實冤獄案例！",
          "nextLabel": "前往景美與綠島追查白色恐怖冤獄"
        },
        {
          "id": "ml49-terror",
          "label": "追查「保密防諜」與白色恐怖多族群冤獄",
          "fragment": "綠島淚碑",
          "year": "民國 40–50 年代（1950s–1960s）",
          "place": "臺北景美與臺東綠島",
          "title": "什麼是「白色恐怖」？為何沈鎮南、丁窈窕等不同省籍與背景的人民都難逃羅織入獄？",
          "lead": "走進昔日審判政治犯的景美人權園區與遠隔太平洋的綠島監獄。依序點選左側的「保密防諜」與不依法律程序逮捕、中央的綠島監獄實景與柏楊題字，以及右側的沈鎮南與丁窈窕跨族群案例。",
          "investigation": {
            "media": "martialTerror",
            "alt": "新北市景美人權文化園區（原白色恐怖時期軍法看守所）歷史場域建築實景照片。",
            "caption": "國家人權博物館景美人權文化園區實景（Wikimedia Commons）",
            "points": [
              {
                "clue": "mt-fear",
                "label": "保密防諜與不依法律程序",
                "x": 20,
                "y": 54
              },
              {
                "clue": "mt-green",
                "label": "綠島監獄、思想改造與柏楊碑",
                "x": 52,
                "y": 46
              },
              {
                "clue": "mt-cases",
                "label": "沈鎮南、丁窈窕跨族群冤獄",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "mt-fear",
              "title": "左側恐怖氛圍｜民國 40–50 年代最嚴重：以「為匪宣傳」「反叛政府」不依法律程序羅織冤獄",
              "excerpt": [
                "zh-Hant",
                "戒嚴實施後，街頭處處漆著「保密防諜、人人有責」標語與嚴密巡邏憲警。情治機關常以「反叛政府」「為匪宣傳」等藉口，不依正當法律程序逮捕、刑求甚至殺害異議分子，造成大量冤獄，使民眾畏懼談論政治與國事，尤以民國 40、50 年代最為慘烈，史稱「白色恐怖」！",
                "白色恐怖 · 依課本第 119 頁整理"
              ],
              "note": "抓住白色恐怖的核心本質：缺乏正當法律程序保障、特務羅織罪名，使整個社會因恐懼而自我噤聲！",
              "sources": [
                "g7dGreenIsland"
              ]
            },
            {
              "id": "mt-green",
              "title": "中央綠島監獄鳥瞰｜關押政治犯接受「思想改造」，柏楊於綠島人權紀念碑刻下母親長夜哭泣",
              "excerpt": [
                "zh-Hant",
                "許多政治受難者被送往外海的臺東綠島監獄（新生訓導處、綠洲山莊）長期關押並強制接受「思想改造教育」。曾經入獄的作家柏楊（1920–2008）日後在綠島人權紀念碑上題字，沉痛追念那個時代無數母親為囚禁島上的孩子長夜哭泣，提醒後世永不忘記人權的可貴！",
                "綠島與柏楊 · 依課本第 114–115、119 頁整理"
              ],
              "note": "點選下方臺東綠島監獄與海岸鳥瞰實景放大觀察：蔚藍海岸旁的高牆鐵網，正是臺灣從威權走向人權反省的重要地標。",
              "image": {
                "media": "g7dl4Green",
                "alt": "臺東縣綠島鄉白色恐怖時期關押政治犯之綠島監獄園區與太平洋海岸鳥瞰實景照片。",
                "caption": "臺東綠島監獄與人權文化園區鳥瞰實景（Wikimedia Commons，CC BY 2.0）"
              },
              "sources": [
                "g7dGreenIsland"
              ]
            },
            {
              "id": "mt-cases",
              "title": "右側跨省籍事例｜不分本省、外省與原住民：江蘇籍臺糖總經理沈鎮南、臺南丁窈窕同遭槍決！",
              "excerpt": [
                "zh-Hant",
                "白色恐怖受害者絕非單一族群，而是不分性別、年齡、本省、外省與原住民！課本舉出兩個震撼人心的例子：① 沈鎮南（江蘇寶山人，留美製糖專家、戰後臺糖首任總經理），民國 40 年遭指控資共槍決；② 丁窈窕（臺灣臺南人），僅因提醒朋友勿與心術不正者往來，竟遭人檢舉閱讀禁書逮捕，在獄中產下女兒後仍於民國 45 年遭槍決！",
                "受難事例 · 依課本第 119 頁整理"
              ],
              "note": "破除迷思的關鍵史實：白色恐怖是「國家威權對全體人民人權的侵害」，外省、本省與原住民都在同一個時代承受冤屈！",
              "sources": [
                "g7dGreenIsland"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "對照課本列舉的江蘇籍臺糖總經理沈鎮南、臺南女性丁窈窕與泰雅族醫師樂信瓦旦三人遭遇，下列哪一項對「白色恐怖」的歸納最正確？",
            "options": [
              [
                "all_groups",
                "情治機關常不依法律程序以「為匪宣傳」「反叛政府」等藉口羅織冤獄，受害者不分性別、年齡、本省、外省與原住民"
              ],
              [
                "only_one",
                "白色恐怖只針對特定單一省籍的男性軍官，從未波及女性、專業技術人員或原住民族"
              ],
              [
                "rule_of_law",
                "白色恐怖時期所有政治案件皆嚴格遵守公開陪審制度，並未侵害憲法基本人權"
              ]
            ],
            "answer": [
              "all_groups"
            ],
            "hint": "沈鎮南（外省江蘇）、丁窈窕（本省臺南女性）、樂信瓦旦（泰雅族原住民）＝不分性別、省籍與族群皆受害！"
          },
          "seal": "第二枚時光碎片「綠島淚碑」入手！最後一站閱讀課本課後閱讀〈原民英魂——樂信瓦旦〉，從一位泰雅族醫師的一生看懂白色恐怖的深層悲劇！",
          "nextLabel": "追讀課後閱讀：原民英魂樂信瓦旦"
        },
        {
          "id": "ml49-losin",
          "label": "課後閱讀：原民英魂——樂信瓦旦（林瑞昌）",
          "fragment": "原民英魂",
          "year": "西元 1899–1954 年",
          "place": "桃園角板山・新竹與臺北",
          "title": "一生致力溝通族群、甚至在二二八獲頒獎狀的泰雅族醫師樂信瓦旦，為何最後竟遭誣陷槍決？",
          "lead": "1999 年綠島人權紀念碑落成典禮凝望著歷史長牆。依序點選左側的泰雅族醫學校公醫、中央的 1923 樂信瓦旦原拍照片與二二八獎狀，以及右側的 1952 歸還土地訴求與家族陰影。",
          "investigation": {
            "media": "martialLosin",
            "alt": "1999 年臺東綠島人權紀念碑落成典禮歷史現場照片，紀念白色恐怖時期無數受難者。",
            "caption": "1999 年綠島人權紀念碑落成典禮（Wikimedia Commons，Attribution）",
            "points": [
              {
                "clue": "ll-doc",
                "label": "總督府醫學校畢業返鄉行醫",
                "x": 20,
                "y": 54
              },
              {
                "clue": "ll-228",
                "label": "1923 原照與二二八勸阻獲獎",
                "x": 52,
                "y": 46
              },
              {
                "clue": "ll-1952",
                "label": "主張還我土地遭誣陷與家族傷",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "ll-doc",
              "title": "左側跨時代菁英｜泰雅族頭目之子，歷經蕃童教育所與總督府醫學校成為角板山、尖石公醫",
              "excerpt": [
                "zh-Hant",
                "樂信・瓦旦（1899–1954）的父親是抗日投降的泰雅族頭目，部落土地遭總督府接管。樂信瓦旦從蕃童教育所一路考進極少原住民能進入的「臺灣總督府醫學校」，畢業後放棄都會繁華，回到桃園角板山、新竹尖石等部落擔任公醫照顧族人，更成為族人與政府溝通的重要橋梁！",
                "課後閱讀 · 依課本第 123 頁整理"
              ],
              "note": "看見跨課串聯嗎？樂信瓦旦的人生直接橫跨了第 1 課理蕃收地、第 3 課蕃童教育所與醫學校，一路走到第 4 課戰後白色恐怖！",
              "sources": [
                "g7dLosinWatan"
              ]
            },
            {
              "id": "ll-228",
              "title": "中央 1923 歷史原照｜戰後改漢名「林瑞昌」任省參議員，二二八期間勸阻族人衝突獲頒獎狀！",
              "excerpt": [
                "zh-Hant",
                "二戰後中華民國接管臺灣，樂信瓦旦改漢名為「林瑞昌」，出任第一屆省參議員與第一屆臨時省議員為原住民發聲。1947 年二二八事件期間，他擔心泰雅青年遭軍隊傷害，盡力勸阻族人勿捲入武裝衝突、維護地方和平，事後更獲新竹縣政府頒發獎狀表揚！",
                "戰後公職 · 依課本第 123 頁整理"
              ],
              "note": "點選下方 1923 年樂信・瓦旦攝於新竹州大溪郡自家庭院的真實歷史照片放大瞻仰：這是一位始終堅持和平與對話的泰雅先知！",
              "image": {
                "media": "g7dl4Losin",
                "alt": "1923 年泰雅族醫師與領袖樂信・瓦旦身著西裝站立於新竹州大溪郡自家庭院之珍貴歷史老照片。",
                "caption": "1923 年樂信・瓦旦歷史原拍照片（Wikimedia Commons，Public Domain）"
              },
              "sources": [
                "g7dLosinWatan"
              ]
            },
            {
              "id": "ll-1952",
              "title": "右側 1952 冤案｜僅因主張歸還原住民被占土地，竟遭誣指宣揚共產遭槍決、全家族受牽連排擠",
              "excerpt": [
                "zh-Hant",
                "然而就在 1952 年，這位盡力調解族群的議員竟突然遭逮捕！原來只因他主張「政府應歸還原住民昔日被占領的土地讓族人返鄉」，竟被當局羅織為「宣揚共產主義」、誣賴為共匪而於 1954 年遭到槍決！他遇害後，妻子兒女陷入困境、親友因害怕牽連紛紛遠離——白色恐怖摧毀的從來不只是一個人，而是整個家族數十年的生命！",
                "課後閱讀反思 · 依課本第 123 頁整理"
              ],
              "note": "透過樂信瓦旦的故事，我們更能深刻體會：為什麼民主、言論自由與獨立司法，是保護每一個平凡人與少數族群最根本的盾牌！",
              "sources": [
                "g7dLosinWatan"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "閱讀泰雅族醫師兼省參議員樂信・瓦旦（林瑞昌）在二二八期間獲頒獎狀，卻於 1952 年遭捕槍決且親友不敢往來的經歷，這段史料最深刻反映出白色恐怖時期何種社會氛圍？",
            "options": [
              [
                "terror_climate",
                "只要主張與當局方針不合即可能被誣指為共匪判刑，且風聲鶴唳下往往牽連整個家族長期承受孤立與困境"
              ],
              [
                "only_war",
                "只有在戰場上拿槍反抗政府的人才會受到審判，和平建言的民意代表享有完全言論免責權"
              ],
              [
                "short_term",
                "樂信瓦旦遇害後親友立刻公開平反，完全未對其家人造成任何心理或生活影響"
              ]
            ],
            "answer": [
              "terror_climate"
            ],
            "hint": "課本第 123 頁延伸思考核心：方針不合就可能被誣指共匪，且受害的往往不只是個人，而是整個家族！"
          },
          "seal": "恭喜集齊〈臨時條款、戒嚴令與白色恐怖〉三枚時光碎片！整理證據寫下你的結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：《動員戡亂時期臨時條款》與 1949 年《戒嚴令》分別如何導致戰後臺灣走向威權體制？從沈鎮南、丁窈窕與樂信瓦旦的真實事例中，我們看到白色恐怖對社會與人權造成了哪些傷害？",
        "example": "戰後臺灣威權體制建立在兩大法制之上：民國 37 年（1948）政府因應國共內戰制定《動員戡亂時期臨時條款》，授權總統緊急處分不受憲法約束，遷臺後更屢次修訂使總統一再連任、阻礙憲政發展；民國 38 年（1949）5 月 19 日臺灣省政府頒布《戒嚴令》，以防共產滲透為由實施宵禁、封港並嚴格限制憲法保障的言論、出版、集會與結社自由。在「保密防諜」高壓下，民國 40–50 年代白色恐怖最為嚴重，情治機關常不依法律程序以「反叛政府」「為匪宣傳」羅織冤獄，受害者不分性別年齡、不分本省（如臺南丁窈窕）、外省（如江蘇籍臺糖總經理沈鎮南）與原住民（如泰雅族醫學校公醫兼省參議員樂信瓦旦，雖在二二八勸阻衝突獲獎，卻因主張歸還原民土地於 1952 遭誣為共匪槍決）。這段歷史顯示威權缺乏法治保障時，不僅摧毀無數個人生命，更讓整個家族與社會長期活在恐懼與沉默陰影之中。",
        "sources": [
          "g7dMartialOrder",
          "g7dGreenIsland",
          "g7dLosinWatan"
        ]
      }
    },
    {
      "event": "first-presidential-election",
      "kicker": "七年級下學期・第 4 課｜4-3 民主化的歷程",
      "sourceIntro": "七年級臺灣史（七下第 4 課 4-3）｜戰後臺灣民主化歷程：民國 39 年（1950）起政府開放地方首長與民意代表直接民選（臺灣地方自治），為「黨外人士」（民國 60–70 年代國民黨以外政治與民主運動人士）提供發展契機。威權下的民主先驅：① 民國 49 年（1960）雷震等人辦《自由中國》批評時弊並籌組「中國民主黨」遭壓制入獄（雷震事件）；② 民國 68 年（1979）美麗島雜誌社於高雄紀念國際人權日遊行呼籲解嚴引發軍警衝突多人入獄（美麗島事件）；③ 民國 75 年（1986）黨外人士突破黨禁成立「民主進步黨」。民主化關鍵轉折：① 民國 76 年（1987）蔣經國總統順應民意宣布解除戒嚴，陸續開放黨禁、報禁保障集會結社自由；② 民國 79 年（1990）三月大學生齊聚中正紀念堂發起「野百合學運（三月學運）」訴求廢除臨時條款等改革；③ 民國 80 年（1991）李登輝總統宣布 5 月 1 日起終止動員戡亂、廢除臨時條款並修憲，推動第一屆無限期延任的中央民意代表全面改選及開放省長與直轄市長民選；④ 民國 85 年（1996）首次公民直接民選總統（由國民大會代表間接選舉改為合格選民直選，李登輝當選第一任民選總統）；⑤ 2000 年陳水扁當選完成首次政黨輪替，其後歷經 2008 馬英九、2016 蔡英文、2024 賴清德等多次和平政黨輪替，並賠償白色恐怖受難者、設人權園區落實人權公義。",
      "title": "雷震、美麗島、解嚴到總統直選",
      "checked": "2026-12-23",
      "film": [
        "democVideo",
        "democPoster",
        "democTranscript"
      ],
      "filmCaption": "〈雷震、美麗島、解嚴到總統直選〉35mm 真人實拍歷史開場影片（960×540・約 39.5 秒｜黨外先聲、解除戒嚴、野百合學運、1996 總統直選與和平政黨輪替，附年代資訊卡與同詞繁中字幕）。",
      "subtitle": "在長達 38 年的戒嚴與威權體制下，臺灣人民如何透過雷震、美麗島、解嚴、野百合與 1996 總統直選一步步實現民主？",
      "era": "西元 1950–2024 年",
      "scene": "西元 1950–2024 年｜高雄美麗島・臺北自由廣場與立法院",
      "opening": "民主從來不是天上掉下來的禮物！在戒嚴長夜裡，民國 39 年（1950）開啟的地方自治選舉點燃了一絲火苗：民國 49 年雷震辦《自由中國》試圖組黨入獄、民國 68 年高雄美麗島事件喚醒全島人權意識、民國 75 年民進黨突破黨禁成立！到了民國 76 年（1987）蔣經國宣布解嚴、民國 79 年大學生發起野百合學運、民國 80 年李登輝終止動員戡亂與國會全面改選，終於迎來民國 85 年（1996）全體合格選民親手投下第一張總統直選選票！啟動三個座標，重走臺灣寧靜革命的民主長征！",
      "bridge": "緊扣七下第 4 課 4-3〈民主化的歷程〉、民國 39–85 年民主時間軸與〈中華民國行憲後歷任總統一覽表〉！",
      "method": "運用胡適與雷震原照、民主時刻館與歷任總統政黨輪替資料，追蹤選舉參與者與憲政規則如何逐步還政於民",
      "insight": "戰後臺灣民主化是一段民間持續爭取與執政者順應改革交織的歷程：民國 39 年（1950）起政府開放地方首長與民代直選實施地方自治，給了「黨外人士」（國民黨以外民主運動者）發展空間。戒嚴時期的兩大里程碑是民國 49 年（1960）雷震等人辦《自由中國》籌組中國民主黨遭捕的「雷震事件」，與民國 68 年（1979）高雄國際人權日遊行呼籲解嚴引發軍警衝突的「美麗島事件」；其後黨外持續參選並於民國 75 年（1986）宣布成立「民主進步黨」。關鍵解凍始於民國 76 年（1987）蔣經國總統宣布解除戒嚴、開放黨禁報禁；民國 79 年（1990）3 月大學生在中正紀念堂發起「野百合學運（三月學運）」訴求廢除臨時條款與國會改革；民國 80 年（1991）李登輝總統宣布 5 月 1 日終止動員戡亂、廢除臨時條款、修憲並推動自民國 37 年起無限期延任之中央民意代表全面改選；民國 85 年（1996）更將總統選舉由國民大會代表間接選舉改為合格選民直接民選，李登輝成為第一位公民直選總統！民國 89 年（2000）陳水扁當選實現首次政黨輪替，其後歷經 2008（馬英九）、2016（蔡英文）、2024（賴清德）和平選舉，民主與人權轉型正義益加落實。",
      "cue": "第一站先回到戒嚴時期的衝撞歲月，追查 1950 地方自治、1960 雷震案、1979 美麗島事件與 1986 民進黨成立！",
      "steps": [
        {
          "id": "dm-pioneer",
          "label": "追查地方自治、雷震案與 1979 美麗島事件",
          "fragment": "黨外先聲",
          "year": "西元 1950–1986 年",
          "place": "臺北與高雄美麗島",
          "title": "戒嚴時期明明有黨禁與報禁，雷震與「黨外人士」如何從地方選舉與雜誌打開民主缺口？",
          "lead": "高雄捷運美麗島站璀璨的「光之穹頂」下方，正是 1979 年改變臺灣命運的歷史現場！依序點選左側的 1950 地方自治與「黨外」定義、中央的胡適與雷震原照及 1960 雷震案，以及右側的 1979 美麗島與 1986 民進黨成立。",
          "investigation": {
            "media": "democPioneer",
            "alt": "高雄捷運美麗島站「光之穹頂」彩繪玻璃地標實景照片，此站得名於 1979 年高雄美麗島事件歷史現場。",
            "caption": "高雄美麗島站「光之穹頂」地標實景（Wikimedia Commons，CC BY 2.0）",
            "points": [
              {
                "clue": "dp-local",
                "label": "1950 地方自治與「黨外人士」",
                "x": 20,
                "y": 54
              },
              {
                "clue": "dp-lei",
                "label": "1960 雷震與《自由中國》案",
                "x": 52,
                "y": 46
              },
              {
                "clue": "dp-formosa",
                "label": "1979 美麗島與 1986 民進黨",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "dp-local",
              "title": "左側起點火苗｜民國 39 年（1950）開放地方首長與民代直選，成為「黨外人士」發聲舞台",
              "excerpt": [
                "zh-Hant",
                "雖然中央民意代表與總統在戒嚴下長期凍結改選，但政府自民國 39 年（1950）起逐步開放縣市長、議員等地方首長與民意代表直接民選，實施「臺灣地方自治」！這讓民國 60、70 年代國民黨以外的政治與民主運動者——「黨外人士」——擁有了透過選舉與民眾對話的珍貴舞台！",
                "地方自治與充電站 · 依課本第 120 頁整理"
              ],
              "note": "記清楚「黨外人士」指的是民國 60、70 年代國民黨以外的政治勢力與民主運動人士！",
              "sources": [
                "g7dLeiChen"
              ]
            },
            {
              "id": "dp-lei",
              "title": "中央雷震原照｜1960 雷震辦《自由中國》批評時弊、籌組「中國民主黨」遭捕入獄",
              "excerpt": [
                "zh-Hant",
                "戒嚴高壓下仍有知識分子勇敢挑戰威權：雷震（1897–1979）創辦《自由中國》雜誌持續針砭政府弊端、反對總統違憲連任，民國 49 年（1960）更聯合本土仕紳試圖籌組反對黨「中國民主黨」以制衡執政黨，最終遭當局以叛亂罪壓制逮捕入獄十年，史稱「雷震事件」！",
                "雷震事件 · 依課本第 120 頁整理"
              ],
              "note": "點選下方胡適與雷震珍貴歷史合照放大檢視：這場跨省籍知識分子的組黨嘗試雖遭挫敗，卻為日後反對黨運動播下火種！",
              "image": {
                "media": "g7dl4Lei",
                "alt": "自由主義學者胡適與《自由中國》雜誌創辦人雷震之珍貴歷史黑白合照。",
                "caption": "胡適與《自由中國》創辦人雷震歷史合照（Wikimedia Commons，Public Domain）"
              },
              "sources": [
                "g7dLeiChen"
              ]
            },
            {
              "id": "dp-formosa",
              "title": "右側關鍵浪潮｜1979 高雄「美麗島事件」呼籲解嚴多人入獄；1986 黨外突破黨禁成立「民主進步黨」",
              "excerpt": [
                "zh-Hant",
                "民國 60 年代隨教育提升與經濟起飛，人民對民主的呼聲高漲。民國 68 年（1979）12 月 10 日《美麗島》雜誌社以紀念「國際人權日」為由在高雄舉行遊行呼籲解除戒嚴，過程中爆發軍警與民眾嚴重衝突，多人遭軍法大審入獄，史稱「美麗島事件」！然而民運並未停歇，受難家屬與辯護律師相繼投入選舉，終在民國 75 年（1986）突破黨禁宣布成立「民主進步黨」！",
                "美麗島與組黨 · 依課本第 120 頁整理"
              ],
              "note": "注意關鍵時間點：民進黨是在民國 75 年（1986）成立的——比民國 76 年（1987）正式解除戒嚴還早了一年！",
              "sources": [
                "g7dLeiChen"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "依時間先後順序排列戒嚴時期臺灣人民爭取民主的四個關鍵歷史事件",
            "options": [
              [
                "d_dpp",
                "1986 年（民國 75 年）｜黨外人士在解嚴前夕突破黨禁，宣布成立民主進步黨"
              ],
              [
                "d_lei",
                "1960 年（民國 49 年）｜雷震辦《自由中國》試圖籌組中國民主黨遭壓制入獄"
              ],
              [
                "d_formosa",
                "1979 年（民國 68 年）｜美麗島雜誌社於高雄國際人權日遊行呼籲解嚴引發衝突入獄"
              ],
              [
                "d_local",
                "1950 年（民國 39 年）｜政府開放地方首長與民意代表直接民選，實施地方自治"
              ]
            ],
            "answer": [
              "d_local",
              "d_lei",
              "d_formosa",
              "d_dpp"
            ],
            "hint": "順序：1950 地方自治 → 1960 雷震事件 → 1979 美麗島事件 → 1986 民主進步黨成立！"
          },
          "seal": "第一枚時光碎片「黨外先聲」入手！下一站來到 1987–1991 年的解凍狂潮，見證解除戒嚴、野百合學運與終止動員戡亂！",
          "nextLabel": "前往 1987–1991 見證解嚴與野百合學運"
        },
        {
          "id": "dm-lift",
          "label": "追查 1987 解嚴、1990 野百合與 1991 廢臨時條款",
          "fragment": "解嚴改選",
          "year": "西元 1987–1991 年",
          "place": "臺北中正紀念堂與總統府",
          "title": "1987 年解除戒嚴之後，為何 1990 年大學生仍走上街頭發起「野百合學運」？1991 年又完成了哪項關鍵憲政改革？",
          "lead": "臺灣民主時刻館穹頂凝視著民主化的轉折瞬間。依序點選左側的 1987 蔣經國宣布解嚴、中央的 1990 三月野百合學運訴求，以及右側的 1991 李登輝終止動員戡亂與國會全面改選。",
          "investigation": {
            "media": "democLift",
            "alt": "臺灣民主時刻館紀錄臺灣議會請願與民主化歷程之穹頂展示空間實景照片。",
            "caption": "臺灣民主時刻館歷史展示空間實景（Wikimedia Commons，CC BY 2.0）",
            "points": [
              {
                "clue": "dl-1987",
                "label": "1987 蔣經國解嚴、開黨禁報禁",
                "x": 20,
                "y": 54
              },
              {
                "clue": "dl-1990",
                "label": "1990 野百合學運廢臨時條款",
                "x": 52,
                "y": 46
              },
              {
                "clue": "dl-1991",
                "label": "1991 終止動員戡亂與國會改選",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "dl-1987",
              "title": "左側關鍵解凍｜民國 76 年（1987）7 月蔣經國宣布解除戒嚴，陸續開放黨禁與報禁",
              "excerpt": [
                "zh-Hant",
                "因應臺灣社會高漲的民主呼聲，民國 76 年（1987）7 月 15 日蔣經國總統正式宣布臺灣、澎湖「解除戒嚴」，結束長達 38 年的戒嚴體制！政府隨即陸續開放「黨禁」（合法組黨）與「報禁」（自由辦報增張），重新保障憲法賦予人民的集會與結社自由！",
                "解除戒嚴 · 依課本第 121 頁整理"
              ],
              "note": "分清兩位總統的歷史貢獻：蔣經國任內＝1987 宣布解嚴；李登輝任內＝1991 終止動員戡亂、國會改選、1996 首位民選總統！",
              "sources": [
                "g7dWildLily"
              ]
            },
            {
              "id": "dl-1990",
              "title": "中央民主圓頂｜1990 三月「野百合學運」大學生齊聚中正紀念堂，要求廢除臨時條款與解散老國代！",
              "excerpt": [
                "zh-Hant",
                "雖然 1987 年已經解嚴，但 1948 年制定的《動員戡亂時期臨時條款》與自民國 37 年起無限期延任的第一屆中央民意代表（「萬年國會」）依然存在！民國 79 年（1990）3 月，數千名大學生齊聚臺北中正紀念堂廣場發起「野百合學運（三月學運）」，和平訴求「廢除臨時條款」「解散國民大會」「召開國是會議」，成功推動李登輝政府加速憲政改革！",
                "野百合學運 · 依課本第 121 頁整理"
              ],
              "note": "點選下方民主時刻館穹頂實景放大觀察：解嚴只是第一步，1990 野百合學運才是徹底拆除《臨時條款》與萬年國會的催化劑！",
              "image": {
                "media": "g7dl4Lily",
                "alt": "臺灣民主時刻館紀錄百年議會請願與民主運動歷程之環形圓頂實景照片。",
                "caption": "臺灣民主時刻館民主歷程穹頂（Wikimedia Commons，CC BY 2.0）"
              },
              "sources": [
                "g7dWildLily"
              ]
            },
            {
              "id": "dl-1991",
              "title": "右側 1991 憲政新生｜李登輝宣布 5 月 1 日終止動員戡亂、廢除臨時條款並全面改選中央民代！",
              "excerpt": [
                "zh-Hant",
                "民國 80 年（1991），李登輝總統正式宣告於 5 月 1 日起「終止動員戡亂」、廢除《動員戡亂時期臨時條款》並推動修憲！此後順利實現「中央民意代表全面改選」（終結民國 37 年延任至今的萬年國會），並開放臺灣省長及北高直轄市長直接民選！",
                "終止動員戡亂 · 依課本第 121 頁整理"
              ],
              "note": "雙重解鎖記清楚：1987 解除《戒嚴令》（蔣經國）→ 1991 廢除《臨時條款》與終止動員戡亂（李登輝）！",
              "sources": [
                "g7dWildLily"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "民國 76 年（1987）臺灣已經解除戒嚴，為何民國 79 年（1990）3 月仍有大批大學生聚集在中正紀念堂廣場發起「野百合學運」？",
            "options": [
              [
                "temp_still",
                "因為當時《動員戡亂時期臨時條款》尚未廢除、第一屆中央民代仍無限期延任，學生遂要求廢除臨時條款與全面憲政改革"
              ],
              [
                "want_martial",
                "學生希望政府重新恢復 1949 年的戒嚴令與報禁制度"
              ],
              [
                "want_japan",
                "學生是為了向日本國會請願設立日治時期的臺灣議會"
              ]
            ],
            "answer": [
              "temp_still"
            ],
            "hint": "解嚴只解除 1949《戒嚴令》，1948《臨時條款》與萬年國會直到 1990 野百合學運後、1991 終止動員戡亂才正式終結！"
          },
          "seal": "第二枚時光碎片「解嚴改選」入手！最後一站走進 1996 年首次總統直選投票所與立法院，檢視選票權利革命與和平政黨輪替！",
          "nextLabel": "前往 1996 見證總統直選與政黨輪替"
        },
        {
          "id": "dm-vote",
          "label": "見證 1996 總統直接民選與多次政黨輪替",
          "fragment": "公民直選",
          "year": "西元 1996–2024 年",
          "place": "臺北立法院與全臺投票所",
          "title": "1996 年總統選舉改變了哪個關鍵環節？2000 年以來的政黨輪替又如何深化臺灣民主？",
          "lead": "中華民國立法院象徵著人民主權與國會全面改選的新時代。依序點選左側的 1996 總統直選規則改變、中央的李登輝肖像與歷任民選總統政黨輪替，以及右側的白恐賠償與人權公義。",
          "investigation": {
            "media": "democVote",
            "alt": "臺北市中華民國立法院歷史建築實景照片，見證臺灣國會全面改選與民主憲政運作。",
            "caption": "臺北市中華民國立法院實景（Wikimedia Commons）",
            "points": [
              {
                "clue": "dv-1996",
                "label": "1996 選票由國代轉歸合格選民",
                "x": 20,
                "y": 54
              },
              {
                "clue": "dv-turn",
                "label": "李登輝與 2000 首次政黨輪替",
                "x": 52,
                "y": 46
              },
              {
                "clue": "dv-rights",
                "label": "白恐賠償與人權紀念園區",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "dv-1996",
              "title": "左側制度大變革｜民國 85 年（1996）起總統由「國民大會代表」間選改為「合格選民」直接投票選出！",
              "excerpt": [
                "zh-Hant",
                "過去中華民國總統、副總統並非由民眾直接投票，而是由「國民大會代表」間接選舉產生；經憲法增修後，民國 85 年（1996）舉辦第九任總統、副總統選舉，首度由全體具資格的公民「一人一票直接選出總統」，李登輝成為臺灣歷史上第一位公民直選總統！",
                "總統直選 · 依課本第 121 頁整理"
              ],
              "note": "一眼看穿選舉制度核心變化：決定總統人選的選票，從「國民大會代表」正式還給了全體「合格選民」！",
              "sources": [
                "g7dLeeTenghui"
              ]
            },
            {
              "id": "dv-turn",
              "title": "中央李登輝肖像與歷任表｜2000 陳水扁首度政黨輪替，歷經馬英九、蔡英文到賴清德和平輪替！",
              "excerpt": [
                "zh-Hant",
                "對照課本〈中華民國行憲後歷任總統一覽表〉：\n• 蔣中正（第 1–5 任，任內戒嚴）→ 嚴家淦繼任 → 蔣經國（第 6–7 任，任內解嚴）→ 李登輝（第 7–9 任，1996 首位民選總統）；\n• 民國 89 年（2000）陳水扁當選（第 10–11 任）：首次政黨輪替（民進黨首次執政）；\n• 2008 馬英九（第 12–13 任）：第二次政黨輪替（國民黨執政）；\n• 2016 蔡英文（第 14–15 任）：第三次政黨輪替（民進黨執政）；2024 賴清德（第 16 任）延續民主選舉！",
                "政黨輪替 · 依課本第 121 頁整理"
              ],
              "note": "點選下方首位公民直選總統李登輝官方肖像放大檢視：和平透過選票完成多次政黨輪替，標誌著臺灣民主政治真正成熟落實！",
              "image": {
                "media": "g7dl4Vote",
                "alt": "中華民國第一位公民直接民選總統李登輝先生官方肖像照片。",
                "caption": "中華民國首位公民直選總統李登輝（Wikimedia Commons，CC BY 4.0）"
              },
              "sources": [
                "g7dLeeTenghui"
              ]
            },
            {
              "id": "dv-rights",
              "title": "右側人權公義｜政府補償白色恐怖受難者、設立景美與綠島人權園區，讓民主與人權同行",
              "excerpt": [
                "zh-Hant",
                "民主化不只是選舉投票，更包含對過去國家暴力的反省：政府陸續對白色恐怖受難者給予賠償與名譽回復，並將昔日關押審判政治犯的景美與綠島改建為人權紀念園區，引導臺灣社會朝向重視人權公義的方向大步前進！",
                "人權公義 · 依課本第 121 頁整理"
              ],
              "note": "完成最後配對任務，你就完整征服七下第 4 課〈戰後臺灣的政治變遷〉全部三座深度密室囉！",
              "sources": [
                "g7dLeeTenghui",
                "g7dWildLily",
                "g7dLeiChen"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將臺灣民主化歷程中的四個關鍵年份與領導人物／事件，與其最核心的制度意義精準配對",
            "rows": [
              [
                "v_1987",
                "1987 年（民國 76 年）・蔣經國總統"
              ],
              [
                "v_1991",
                "1991 年（民國 80 年）・李登輝總統"
              ],
              [
                "v_1996",
                "1996 年（民國 85 年）・第九任總統選舉"
              ],
              [
                "v_2000",
                "2000 年（民國 89 年）・第十任總統選舉"
              ]
            ],
            "options": [
              [
                "o_2000",
                "民進黨籍陳水扁當選，實現中華民國臺灣歷史上「第一次政黨輪替」。"
              ],
              [
                "o_1987",
                "順應民意宣布臺灣、澎湖「解除戒嚴」，陸續開放黨禁與報禁。"
              ],
              [
                "o_1996",
                "選票首度由國民大會代表轉交合格選民「直接民選總統」，李登輝當選。"
              ],
              [
                "o_1991",
                "宣告「終止動員戡亂」、廢除《臨時條款》並修憲推動中央民代全面改選。"
              ]
            ],
            "answer": [
              "o_1987",
              "o_1991",
              "o_1996",
              "o_2000"
            ],
            "hint": "1987 蔣經國解嚴 → 1991 李登輝終止動員戡亂 → 1996 首次公民直選總統 → 2000 首次政黨輪替！"
          },
          "seal": "恭喜集齊〈雷震、美麗島、解嚴到總統直選〉三枚時光碎片，完整通關七下第 4 課！整理證據寫下結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：戰後臺灣如何從戒嚴威權體制一步步走向公民直選總統與多次和平政黨輪替？在這個歷程中，民間運動與執政者改革各自扮演了什麼角色？",
        "example": "戰後臺灣民主化是民間長期奔走與憲政改革逐步匯聚的成果。民國 39 年（1950）開放地方首長與民代直選實施地方自治，提供黨外人士參與政治的起點；戒嚴期間雖有高壓管制，仍有民國 49 年（1960）雷震辦《自由中國》籌組中國民主黨遭捕的「雷震事件」，與民國 68 年（1979）高雄國際人權日遊行呼籲解嚴的「美麗島事件」，黨外勢力更於民國 75 年（1986）突破黨禁成立民主進步黨。關鍵轉折始於民國 76 年（1987）蔣經國總統宣布解除戒嚴、開放黨禁報禁；民國 79 年（1990）大學生在中正紀念堂發起「野百合學運」訴求廢除臨時條款，促成民國 80 年（1991）李登輝總統終止動員戡亂、廢除臨時條款並推動中央民代全面改選。民國 85 年（1996）臺灣首度由合格選民直接投票選出總統（取代過去國民大會代表選舉），並自 2000 年起歷經多次和平政黨輪替與白恐平反，使民主與人權真正扎根臺灣。",
        "sources": [
          "g7dLeiChen",
          "g7dWildLily",
          "g7dLeeTenghui"
        ]
      }
    },
    {
      "event": "cross-strait-1987",
      "kicker": "七年級下學期・第 5 課｜5-1 兩岸關係的演變・學習活動〈戰後臺灣歲月〉",
      "sourceIntro": "七年級臺灣史（七下第 5 課 5-1 與桌遊學習活動）｜兩岸關係三階段演變：①武力對峙期（民國 38–68 年／1949–1979）：1949/10/1 中華人民共和國成立、隨後共軍進攻金門爆發「古寧頭戰役」，12 月中華民國政府遷臺分治對峙；中共堅持「武力解放臺灣」，我方高喊「反攻大陸、消滅共匪」；1958/8/23 中共密集砲轟金門爆發「八二三砲戰」，國軍奮力抵抗，戰後兩岸不再有大規模軍事對戰。②政治對峙期（民國 68–76 年／1979–1987）：1979 年中共與美國建交後改採「和平統戰」，提出「三通四流」（通郵通航通商／經濟文化科技體育交流）與「一國兩制」；我方以「三不政策」（不接觸、不談判、不妥協）與「三民主義統一中國」回應，軍事趨緩但政治立場持續對立。③民間交流期（民國 76 年／1987–今）：1987 解嚴後政府開放赴中國大陸探親揭開交流序幕；1991 我國設官方「大陸委員會（陸委會）」委託民間「海峽交流基金會（海基會）」，對應中共國臺辦委託的「海峽兩岸關係協會（海協會）」；1993 海基會董事長辜振甫與海協會會長汪道涵在新加坡舉行首次「辜汪會談」破冰；2001 開放金馬澎與大陸東南沿海「小三通」，2008 全面開放「大三通」與陸客來臺，金門馬祖從前線轉為交流通道，然中共堅持「一個中國」且不放棄武力犯臺，使兩岸關係仍充滿變數。",
      "title": "古寧頭、八二三到開放探親與三通",
      "checked": "2026-12-24",
      "film": [
        "cstraitVideo",
        "cstraitPoster",
        "cstraitTranscript"
      ],
      "filmCaption": "〈古寧頭、八二三到開放探親與三通〉35mm 真人實拍歷史開場影片（960×540・約 39.5 秒｜武力對峙、政治對峙、1987 開放探親、辜汪會談與大小三通，附年代資訊卡與同詞繁中字幕）。",
      "subtitle": "從金門砲火連天的古寧頭與八二三，到「三不政策」與「一國兩制」交鋒，再到 1987 開放探親與大小三通，兩岸如何走過三大階段？",
      "era": "西元 1949–2008 年",
      "scene": "西元 1949–2008 年｜金門古寧頭・大膽島・水頭碼頭與新加坡",
      "opening": "1949 年中華民國政府遷臺後，寬僅一百多公里的臺灣海峽成了冷戰世界最緊繃的火藥庫之一。從 1949 古寧頭戰役與 1958 八二三砲戰的「武力對峙」，到 1979 年中美建交後中共喊出「三通四流、一國兩制」、我方以「三不政策、三民主義統一中國」抗衡的「政治對峙」，再到 1987 年解嚴開放探親、1993 新加坡辜汪會談與大小三通的「民間交流」——金門與馬祖竟從砲火前線變成了兩岸往來通道！啟動三個座標，解碼兩岸關係的三段歷史轉折！",
      "bridge": "緊扣七下第 5 課 5-1〈兩岸關係的演變〉、陸委會／海基會架構圖與桌遊學習活動〈戰後臺灣歲月面面觀〉！",
      "method": "運用金門落彈分布圖、大膽島心戰標語與海基海協溝通架構圖，精準區分武力對峙、政治對峙與民間交流三時期特徵",
      "insight": "戰後兩岸關係深受國際局勢牽動，清楚劃分為三大階段：①武力對峙期（民國 38–68 年／1949–1979）：1949 年 10 月 1 日中華人民共和國成立、隨即進攻金門爆發「古寧頭戰役」，12 月中華民國政府遷臺；中共主張「武力解放臺灣」，我方高喊「反攻大陸」；1958 年 8 月 23 日中共密集砲轟金門引爆「八二三砲戰」，國軍奮力守住金馬，戰後兩岸不再有大規模軍事交鋒。②政治對峙期（民國 68–76 年／1979–1987）：1979 年中共與美國建交後改採「和平統戰」，提出「三通四流」（通郵通航通商／經濟文化科技體育）與「一國兩制」；我方以「三不政策」（不接觸、不談判、不妥協）與「三民主義統一中國」回應，軍事趨緩但政治持續對立。③民間交流期（民國 76 年／1987–今）：1987 年臺灣解嚴後開放赴中國大陸探親揭開交流序幕；1991 年我國設官方「陸委會」委託民間「海基會」，中共則由國務院臺辦委託「海協會」展開制度化協商，1993 年海基會董事長辜振甫與海協會會長汪道涵於新加坡舉行首次破冰「辜汪會談」；2001 年開放金馬澎與大陸東南沿海「小三通」，2008 年全面實施「大三通」並開放陸客來臺，金馬由防禦據點轉為交流通道。然而中華人民共和國始終堅持「一個中國」且不放棄武力犯臺，使兩岸關係仍充滿挑戰與變數。",
      "cue": "第一站先踏上 1949 與 1958 年硝煙彌漫的金門前線，追查古寧頭戰役與八二三砲戰如何守住臺海防線！",
      "steps": [
        {
          "id": "cs-war",
          "label": "追查武力對峙：1949 古寧頭與 1958 八二三砲戰",
          "fragment": "金門烽火",
          "year": "西元 1949–1979 年",
          "place": "金門古寧頭與八二三戰史館",
          "title": "1949 古寧頭戰役與 1958 八二三砲戰為何至關重要？武力對峙時期兩岸各自高喊什麼口號？",
          "lead": "金門八二三戰史館牆上標滿密密麻麻的「金門落彈分布圖」，44 天內數十萬發砲彈傾瀉小島！依序點選左側的 1949 古寧頭戰役與政府遷臺、中央的古寧頭戰史館實景與雙方口號，以及右側的 1958 八二三砲戰轉折。",
          "investigation": {
            "media": "cstraitWar",
            "alt": "金門八二三戰史館展示之民國 47 年（1958）八二三砲戰「金門落彈分布圖」實景照片。",
            "caption": "金門八二三戰史館「金門落彈分布圖」（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "cw-1949",
                "label": "1949 古寧頭戰役與遷臺",
                "x": 20,
                "y": 54
              },
              {
                "clue": "cw-slogan",
                "label": "解放臺灣 vs 反攻大陸",
                "x": 52,
                "y": 46
              },
              {
                "clue": "cw-823",
                "label": "1958 八二三砲戰定格分治",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "cw-1949",
              "title": "左側 1949 決戰｜10 月中共建政隨即進攻金門爆發「古寧頭戰役」，12 月中華民國政府遷臺",
              "excerpt": [
                "zh-Hant",
                "民國 38 年（1949）10 月 1 日中華人民共和國成立後，共軍隨即於同月 25 日渡海進攻金門，國軍奮戰擊退登陸共軍，史稱「古寧頭戰役」，成功穩住臺灣外圍防線！同年 12 月，中華民國政府正式播遷來臺，開啟兩岸長期分治對峙格局。",
                "武力對峙 · 依課本第 126 頁整理"
              ],
              "note": "時間先後看清楚：1949/10/1 中共建政 → 1949/10 古寧頭戰役 → 1949/12 中華民國政府遷臺！",
              "sources": [
                "g7dGuningtou"
              ]
            },
            {
              "id": "cw-slogan",
              "title": "中央古寧頭戰史館實景｜民國 38–68 年「武力對峙期」：中共喊「武力解放臺灣」、我方喊「反攻大陸」",
              "excerpt": [
                "zh-Hant",
                "民國 38 至 68 年（1949–1979）屬於「武力對峙期」：海峽西岸的中華人民共和國堅持以「武力解放臺灣」；海峽東岸的中華民國則高喊「反攻大陸、消滅共匪」，民國 47 年臺北國慶大遊行更萬人高舉支援金馬前線標語，雙方劍拔弩張！",
                "雙方口號 · 依課本第 124–126 頁整理"
              ],
              "note": "點選下方金門古寧頭戰史館正面實景放大觀察：這些厚實花崗岩坑道與戰史館，承載著冷戰最前線的歷史記憶！",
              "image": {
                "media": "g7dl5War",
                "alt": "金門古寧頭戰史館城堡式入口與戰士雕塑正面實景照片。",
                "caption": "金門古寧頭戰史館正面實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "g7dGuningtou"
              ]
            },
            {
              "id": "cw-823",
              "title": "右側 1958 八二三砲戰｜中共密集砲轟金門，國軍在美援協防下頑強守住，此後不再有大規模對戰",
              "excerpt": [
                "zh-Hant",
                "民國 47 年（1958）8 月 23 日，中華人民共和國對金門發動猛烈密集砲擊，國軍奮力反擊並獲美國援助物資砲彈支援，成功守住金門，史稱「八二三砲戰」！砲戰結束後，雙方再也沒有爆發大規模軍事對戰，海峽兩岸分治格局至此定型。",
                "八二三砲戰 · 依課本第 126 頁整理"
              ],
              "note": "記住重要分水嶺：1958 八二三砲戰結束後，兩岸便不再有大規模軍事對戰！",
              "sources": [
                "g7dGuningtou"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "關於民國 38–68 年（1949–1979）海峽兩岸「武力對峙期」的歷史事實，下列哪一項敘述完全正確？",
            "options": [
              [
                "war_ok",
                "歷經 1949 古寧頭戰役與 1958 八二三砲戰，中共主張「武力解放臺灣」、我方高喊「反攻大陸」，八二三砲戰後雙方不再有大規模軍事對戰"
              ],
              [
                "war_wrong1",
                "1958 年八二三砲戰結束後，兩岸立刻在隔年開放全面直航「大三通」與陸客來臺"
              ],
              [
                "war_wrong2",
                "1949 年古寧頭戰役爆發於臺北淡水河口，由臺灣民主國與共軍交戰"
              ]
            ],
            "answer": [
              "war_ok"
            ],
            "hint": "武力對峙期（1949–1979）關鍵標誌：1949 古寧頭、1958 八二三砲戰、解放臺灣 vs 反攻大陸！"
          },
          "seal": "第一枚時光碎片「金門烽火」入手！下一站跳到 1979 年金門大膽島心戰牆前，解讀中美建交後從「砲彈」變成「標語」的政治對峙期！",
          "nextLabel": "前往 1979 解密「三通四流」與「三不政策」"
        },
        {
          "id": "cs-pol",
          "label": "追查政治對峙：三通四流、一國兩制與三不政策",
          "fragment": "政治攻防",
          "year": "西元 1979–1987 年",
          "place": "金門馬山・大膽島與海峽兩岸",
          "title": "1979 年中美建交後，中共為何改提「三通四流」與「一國兩制」？我方又為何祭出「三不政策」？",
          "lead": "金門馬山「還我河山」照壁與大膽島面向廈門的巨型標語牆，見證了不開砲卻依然激烈交鋒的政治心戰歲月！依序點選左側的 1979 和平統戰轉向、中央的大膽島標語與三不政策，以及右側的課本桌遊牌卡分類。",
          "investigation": {
            "media": "cstraitPol",
            "alt": "金門馬山觀測所前「還我河山」歷史精神標語牆實景照片。",
            "caption": "金門馬山「還我河山」歷史標語（Wikimedia Commons，CC BY-SA 3.0）",
            "points": [
              {
                "clue": "cp-1979",
                "label": "1979 三通四流與一國兩制",
                "x": 20,
                "y": 54
              },
              {
                "clue": "cp-three-no",
                "label": "三不政策與三民主義統一中國",
                "x": 52,
                "y": 46
              },
              {
                "clue": "cp-cards",
                "label": "精準區分三階段桌遊牌卡",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "cp-1979",
              "title": "左側中共轉向｜1979 與美建交後改採「和平統戰」，提「三通四流」與「一國兩制」",
              "excerpt": [
                "zh-Hant",
                "民國 68 年（1979）中華人民共和國與美國正式建交後，對臺策略從武力解放轉為「和平統戰」：一方面喊出「三通四流」（三通＝通郵、通航、通商；四流＝經濟、文化、科技、體育交流），另一方面提出「一國兩制」（一國指僅有中華人民共和國一個中國，兩制指統一後維持不同政治制度），企圖以此模式處理臺港澳問題。",
                "政治對峙 · 依課本第 126–127 頁整理"
              ],
              "note": "把名詞拆開背超簡單：三通＝郵、航、商；四流＝經、文、科、體！",
              "sources": [
                "g7dKinmenSlogan"
              ]
            },
            {
              "id": "cp-three-no",
              "title": "中央大膽島標語實景｜我方堅持「三不政策」（不接觸、不談判、不妥協）與「三民主義統一中國」",
              "excerpt": [
                "zh-Hant",
                "面對中共的和平統戰攻勢，中華民國政府採取「三不政策」（不接觸、不談判、不妥協）並提出「三民主義統一中國」口號強勢回應！民國 68 至 76 年（1979–1987）間兩岸軍事衝突雖已趨緩，但雙方在政治立場上依然尖銳對峙！",
                "三不政策 · 依課本第 126–127 頁整理"
              ],
              "note": "點選下方金門大膽島面向廈門的「三民主義統一中國」心戰牆實景放大觀察：當年兩岸隔著狹窄水道，互相豎立巨型標語牆打心理戰！",
              "image": {
                "media": "g7dl5Slogan",
                "alt": "金門大膽島面向廈門海域矗立之「三民主義統一中國」白色歷史心戰標語牆實景照片。",
                "caption": "金門大膽島「三民主義統一中國」心戰牆（Wikimedia Commons，CC BY-SA 3.0）"
              },
              "sources": [
                "g7dKinmenSlogan"
              ]
            },
            {
              "id": "cp-cards",
              "title": "右側學習活動密技｜一眼辨別三時期牌卡：砲戰反攻＝武力；三通四流／三民主義＝政治；探親辜汪＝民間交流！",
              "excerpt": [
                "zh-Hant",
                "破解課本第 130 頁桌遊活動的黃金口訣：\n• 「反攻大陸消滅共匪」「金門砲火」→ 武力對峙（1949–1979）；\n• 「三通四流」「三民主義統一中國」「三不政策」「一國兩制」→ 政治對峙（1979–1987）；\n• 「終於回故鄉探親」「辜振甫汪道涵破冰會談」「大小三通」→ 民間交流（1987–今）！",
                "學習活動 · 依課本第 130 頁整理"
              ],
              "note": "特別小心別掉進陷阱：「三通四流」是 1979 年中共喊的政治對峙口號；實際落地通航的「小三通（2001）、大三通（2008）」才屬於民間交流期！",
              "sources": [
                "g7dKinmenSlogan"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "依課本第 130 頁「戰後臺灣歲月」桌遊規則，將四張歷史牌卡正確歸入兩岸關係的三個演變階段",
            "rows": [
              [
                "k_war",
                "「反攻大陸，消滅共匪」遊行標語與金門八二三砲戰"
              ],
              [
                "k_pol1",
                "中共提出「三通四流」與「一國兩制」和平統戰口號"
              ],
              [
                "k_pol2",
                "我方回應「三不政策」並於大膽島立起「三民主義統一中國」標語"
              ],
              [
                "k_ex",
                "1987 開放探親「時隔數十年回故鄉」與 1993 辜汪破冰會談"
              ]
            ],
            "options": [
              [
                "o_ex",
                "民間交流期（民國 76 年／1987–現今）"
              ],
              [
                "o_war",
                "武力對峙期（民國 38–68 年／1949–1979）"
              ],
              [
                "o_pol_a",
                "政治對峙期（民國 68–76 年／1979–1987，中共政策）"
              ],
              [
                "o_pol_b",
                "政治對峙期（民國 68–76 年／1979–1987，我方回應）"
              ]
            ],
            "answer": [
              "o_war",
              "o_pol_a",
              "o_pol_b",
              "o_ex"
            ],
            "hint": "反攻大陸砲戰＝武力對峙；三通四流一國兩制／三不三民主義＝政治對峙；探親與辜汪會談＝民間交流！"
          },
          "seal": "第二枚時光碎片「政治攻防」入手！最後一站來到 1987 開放探親、1993 新加坡辜汪會談與金門水頭碼頭，見證金馬如何從前線變交流通道！",
          "nextLabel": "前往水頭碼頭追查探親、辜汪與大小三通"
        },
        {
          "id": "cs-exchange",
          "label": "追查 1987 探親、海基海協與大小三通",
          "fragment": "破冰三通",
          "year": "西元 1987–2008 年",
          "place": "臺北・金門水頭碼頭與新加坡",
          "title": "1987 年解嚴後兩岸如何一步步開啟民間交流？陸委會、海基會、海協會又是怎麼分工協商的？",
          "lead": "金門水頭碼頭客輪往返廈門，昔日滿布反登陸軌條砦的戰地海濱已成繁忙交流門戶。依序點選左側的 1987 開放探親與陸委會／海基會架構、中央的 1993 辜汪會談破冰，以及右側的 2001 小三通、2008 大三通與現存變數。",
          "investigation": {
            "media": "cstraitExchange",
            "alt": "金門海岸與小三通往返門戶水頭碼頭海域實景照片，展現前線島嶼轉型為兩岸交流通道的變遷。",
            "caption": "金門海岸與小三通航運門戶實景（Wikimedia Commons）",
            "points": [
              {
                "clue": "ce-1987",
                "label": "1987 開放探親與陸委會海基會",
                "x": 20,
                "y": 54
              },
              {
                "clue": "ce-1993",
                "label": "1993 新加坡首次「辜汪會談」",
                "x": 52,
                "y": 46
              },
              {
                "clue": "ce-2001",
                "label": "2001 小三通、2008 大三通與變數",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "ce-1987",
              "title": "左側破冰架構｜1987 開放赴大陸探親；1991 設官方「陸委會」委託民間「海基會」對應「海協會」",
              "excerpt": [
                "zh-Hant",
                "民國 76 年（1987）解嚴後，政府於 11 月正式開放國人赴中國大陸探親，讓分隔近四十年的無數家庭得以重逢，揭開兩岸民間交流序幕！民國 80 年（1991）為處理日益頻繁的民間事務，我國設立官方「大陸委員會（陸委會）」，並委託民間「海峽交流基金會（海基會）」作為白手套，與中共國臺辦委託的「海峽兩岸關係協會（海協會）」展開協商！",
                "民間交流機制 · 依課本第 127 頁整理"
              ],
              "note": "背熟四個單位對應表：我方官方＝陸委會 → 委託民間＝海基會；中共官方＝國務院臺辦 → 委託民間＝海協會！",
              "sources": [
                "g7dKooWang"
              ]
            },
            {
              "id": "ce-1993",
              "title": "中央協商里程碑｜民國 82 年（1993）海基會辜振甫與海協會汪道涵在新加坡舉行首次「辜汪會談」",
              "excerpt": [
                "zh-Hant",
                "在海基會與海協會機制下，民國 82 年（1993）我方海基會董事長辜振甫與中共海協會會長汪道涵在第三地新加坡舉行歷史性首次「辜汪會談」，針對文書驗證與掛號信件等民生事務達成協議，被視為兩岸隔絕四十餘年來的破冰式會談！",
                "辜汪會談 · 依課本第 127 頁整理"
              ],
              "note": "點選下方海基會協商歷史影像放大檢視：透過授權民間團體協商，雙方得以在不觸及主權承認僵局下務實解決民眾交流問題。",
              "image": {
                "media": "g7dl5Koowang",
                "alt": "海基會代表參與兩岸制度化協商交流之歷史檔案照片。",
                "caption": "海基會推動兩岸制度化協商影像（Wikimedia Commons，Public Domain）"
              },
              "sources": [
                "g7dKooWang"
              ]
            },
            {
              "id": "ce-2001",
              "title": "右側小大三通與變數｜2001 金馬澎「小三通」、2008 全面「大三通」與陸客來臺，然中共不放棄武力仍存變數",
              "excerpt": [
                "zh-Hant",
                "民國 90 年（2001）起政府開放金門、馬祖、澎湖與大陸東南沿海直接通航通商，稱「小三通」；民國 97 年（2008）更全面開放兩岸直航通郵、通航、通商的「大三通」與陸客來臺，使昔日戰地金馬轉型為交流通道！但至今中華人民共和國始終堅持「一個中國」主張且不放棄武力犯臺，讓兩岸關係在互動之外仍充滿挑戰與變數。",
                "小大三通與現況 · 依課本第 127 頁整理"
              ],
              "note": "清楚分辨大小三通：2001「小三通」＝僅限離島金門、馬祖、澎湖對大陸東南沿海；2008「大三通」＝臺灣本島全面直航通郵通商！",
              "sources": [
                "g7dKooWang"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "民國 76 年（1987）臺灣開放赴中國大陸探親後，政府為了處理兩岸日益頻繁的民間往來與協商，建立了哪一套對口溝通機制與交通開放步驟？",
            "options": [
              [
                "ex_ok",
                "1991 設官方陸委會委託民間海基會對應中共海協會，1993 舉行新加坡辜汪會談，其後依序於 2001 開放金馬澎「小三通」、2008 實施全面「大三通」"
              ],
              [
                "ex_swap",
                "1987 年立刻全面廢除陸委會並實施「大三通」，直到 2008 年才首度開放民眾赴大陸探親"
              ],
              [
                "ex_army",
                "全程交由金門駐軍直接與對岸軍方談判，完全沒有設立海基會或陸委會等機構"
              ]
            ],
            "answer": [
              "ex_ok"
            ],
            "hint": "順序：1987 開放探親 → 1991 陸委會／海基會 → 1993 辜汪會談 → 2001 金馬澎小三通 → 2008 全面大三通！"
          },
          "seal": "恭喜集齊〈古寧頭、八二三到開放探親與三通〉三枚時光碎片！整理證據寫下你的結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：1949 年以來海峽兩岸關係如何依序歷經「武力對峙」「政治對峙」與「民間交流」三大階段？金門、馬祖的角色又發生了什麼轉變？",
        "example": "1949 年以來海峽兩岸關係依序經歷三大階段：①武力對峙期（1949–1979）：中共建政後爆發 1949 古寧頭戰役、12 月中華民國政府遷臺，雙方互喊「武力解放臺灣」與「反攻大陸」，至 1958 八二三砲戰國軍守住金門後不再有大規模軍事對戰；②政治對峙期（1979–1987）：1979 年中美建交後中共改採和平統戰提出「三通四流」與「一國兩制」，我方則以「三不政策（不接觸、不談判、不妥協）」與「三民主義統一中國」回應；③民間交流期（1987–今）：1987 解嚴後政府開放赴大陸探親，1991 成立陸委會委託民間海基會對應中共海協會，1993 於新加坡舉行首次「辜汪會談」破冰，並於 2001 開放金馬澎「小三通」、2008 實施全面「大三通」與陸客來臺。昔日砲火連天的金門、馬祖因此從軍事防禦前線轉型為兩岸交流通道，但因中共始終堅持「一個中國」且不放棄武力犯臺，兩岸互動至今仍充滿變數。",
        "sources": [
          "g7dGuningtou",
          "g7dKinmenSlogan",
          "g7dKooWang"
        ]
      }
    },
    {
      "event": "taiwan-diplomacy",
      "kicker": "七年級下學期・第 5 課｜5-2 政府遷臺後的對外關係・課後閱讀〈美援與美食〉",
      "sourceIntro": "七年級臺灣史（七下第 5 課 5-2 與課後閱讀）｜戰後臺灣外交三階段與美援影響：①鞏固外交期（民國 38–60 年／1949–1971）：政府遷臺初期岌岌可危，1950 年 6 月「韓戰」爆發，美國為防堵共產擴張派第七艦隊協防臺海並提供軍事、經濟、外交援助（「美援」），穩定經濟與民生（協助興築 1956 東西橫貫公路、提供軍援砲彈與免費小麥麵粉，推廣麵包、學校營養午餐與「多福餅」甜甜圈，麵粉袋甚至被裁成衣褲，政府並為外銷稻米賺外匯而鼓勵「多吃麵、少吃米」）；1954 簽訂《中美共同防禦條約》納臺灣入西太平洋反共防線。②彈性外交期（民國 60–77 年／1971–1988）：1971 聯合國通過中華人民共和國取代我國席位，大批友邦斷交（邦交國由高峰銳減）；1979 美國與中共建交並與我斷交、廢止《中美共同防禦條約》，美國國會另立《臺灣關係法》維繫非官方往來；我國改採「彈性外交」發展非邦交國經貿文化關係。③務實外交期（民國 77 年／1988–今）：1988 李登輝繼任後面對中共外交打壓，不再堅持唯一代表中國，強調兩岸分治對等政治實體；積極參與國際會議、鼓勵民間援外並爭取百餘國免簽待遇（課本 2006–2024 免簽圖增至 140 餘國），開創多元外交活路。",
      "title": "韓戰美援、退出聯合國與務實外交",
      "checked": "2026-12-25",
      "film": [
        "diplomVideo",
        "diplomPoster",
        "diplomTranscript"
      ],
      "filmCaption": "〈韓戰美援、退出聯合國與務實外交〉35mm 真人實拍歷史開場影片（960×540・約 39.5 秒｜韓戰美援與多福餅、退出聯合國與彈性外交、務實外交與百國免簽，附年代資訊卡與同詞繁中字幕）。",
      "subtitle": "1950 年韓戰與美援如何挽救危急的臺灣並悄悄改變我們的飲食？面對 1971 退出聯合國與斷交潮，臺灣又如何走出務實外交活路？",
      "era": "西元 1950–現代",
      "scene": "西元 1950–現代｜太魯閣中橫公路・紐約聯合國總部與臺北外交部",
      "opening": "1949 年底中華民國政府剛遷臺時，國際處境岌岌可危；沒想到半年後 1950 年 6 月朝鮮半島一聲砲響（「韓戰」爆發），美國立刻派出第七艦隊協防臺海並注入大批「美援」——這筆援助不只守住了防線、蓋起東西橫貫公路，竟然還把甜甜圈（「多福餅」）與麵包帶進了臺灣人的餐桌！然而國際風雲瞬息萬變，1971 年退出聯合國、1979 年臺美斷交接踵而至，臺灣又如何從「鞏固外交」靈活轉向「彈性外交」與「務實外交」，讓中華民國護照今日得以免簽通行全球百餘國？啟動三個座標，解碼戰後臺灣的國際求生術！",
      "bridge": "緊扣七下第 5 課 5-2〈政府遷臺後的對外關係〉、邦交國與免簽國雙統計圖及課後閱讀〈美援與美食〉！",
      "method": "比對 1950–2024 邦交國數與免簽國數變化圖，理解冷戰局勢與臺灣外交從「唯一代表」轉向「務實多元」的演進",
      "insight": "戰後臺灣對外關係隨國際冷戰格局演變分為三階段：①鞏固外交期（民國 38–60 年／1949–1971）：1950 年 6 月韓戰爆發，美國為圍堵共產勢力派第七艦隊協防臺海並提供「美援」（軍援武器、經濟資金、協助 1956 興建東西橫貫公路，並為推銷剩餘小麥援助大量麵粉，催生麵包烘焙、學校營養午餐、甜甜圈「多福餅」與麵粉袋衣褲；政府亦因外銷稻米賺外匯而鼓勵「多吃麵、少吃米」），1954 年更簽訂《中美共同防禦條約》將臺灣納入西太平洋反共防線。②彈性外交期（民國 60–77 年／1971–1988）：民國 60 年（1971）聯合國通過中華人民共和國取代我國席位，眾多邦交國紛紛斷交；民國 68 年（1979）美國與中共建交並與我斷交、廢止《中美共同防禦條約》，美國國會另通過《臺灣關係法》維繫非官方安全與經貿往來；我國遂改採「彈性外交」拓展與非邦交國之經濟文化關係。③務實外交期（民國 77 年／1988–今）：1988 李登輝繼任總統後面對外交封鎖，不再堅持「唯一代表中國」，強調兩岸為分治對等政治實體；積極參與國際會議、鼓勵民間團體投入援外交流，雖正式邦交國受打壓減少，免簽國家數卻由民國 95 年 42 國大幅攀升至 140 餘國，讓國人得以自由往來世界多數國家！",
      "cue": "第一站先走進 1950 年代美援開鑿的太魯閣中橫峽谷，揭開韓戰第七艦隊、共同防禦條約與「多福餅」甜甜圈的冷戰密碼！",
      "steps": [
        {
          "id": "dp-usaid",
          "label": "追查 1950 韓戰、美援與「多吃麵少吃米」",
          "fragment": "韓戰美援",
          "year": "西元 1950–1965 年",
          "place": "臺灣海峽與東西橫貫公路",
          "title": "1950 年韓戰為何讓風雨飄搖的臺灣轉危為安？「美援」又怎麼從砲彈、公路一路影響到臺灣人吃麵包？",
          "lead": "雄偉的太魯閣大理石峽谷間蜿蜒著東西橫貫公路，正是美援建設的經典地標！依序點選左側的 1950 韓戰第七艦隊與 1954 防禦條約、中央的美艦臺海巡航與中橫建設，以及右側的〈美援與美食〉甜甜圈與「多吃麵少吃米」。",
          "investigation": {
            "media": "diplomUsaid",
            "alt": "太魯閣峽谷中橫（東西橫貫公路）懸崖公路景觀實景照片，此公路於 1956 年獲美援協助開工修築。",
            "caption": "太魯閣峽谷東西橫貫公路實景（Wikimedia Commons）",
            "points": [
              {
                "clue": "du-1950",
                "label": "1950 韓戰與 1954 防禦條約",
                "x": 20,
                "y": 54
              },
              {
                "clue": "du-aid",
                "label": "第七艦隊與中橫公路美援",
                "x": 52,
                "y": 46
              },
              {
                "clue": "du-food",
                "label": "美援麵粉袋、多福餅與多吃麵",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "du-1950",
              "title": "左側冷戰大逆轉｜1950 韓戰爆發美派第七艦隊協防，1954 簽《中美共同防禦條約》穩固外交",
              "excerpt": [
                "zh-Hant",
                "政府遷臺初期處境岌岌可危，但民國 39 年（1950）6 月北韓入侵南韓爆發「韓戰」，美國為防堵共產勢力擴張，立刻派遣「第七艦隊」協防臺灣海峽並恢復「美援」（軍事、經濟、外交全面支持），讓臺灣轉危為安！民國 43 年（1954）雙方更簽訂《中美共同防禦條約》，將臺灣納入西太平洋反共防線，鞏固民國 38–60 年的「鞏固外交期」！",
                "韓戰與防禦條約 · 依課本第 128 頁整理"
              ],
              "note": "超關鍵轉折年份：1950 韓戰（第七艦隊＋美援起點）→ 1954《中美共同防禦條約》！",
              "sources": [
                "g7dUsStrait"
              ]
            },
            {
              "id": "du-aid",
              "title": "中央美援建設｜軍援武器、經濟資金與 1956 開工的「東西橫貫公路」穩定臺灣社會與基建",
              "excerpt": [
                "zh-Hant",
                "「美援」項目涵蓋軍需武器（包含八二三砲戰繫著美援標籤的砲彈）、資金借貸、民生農產品及基礎建設援助——民國 45 年（1956）開工、貫通臺灣東西部的「東西橫貫公路（中橫）」，便是在美援資金與機具協助下完成，大幅穩定戰後經濟與社會秩序！",
                "美援建設 · 依課本第 128 頁整理"
              ],
              "note": "點選下方美艦巡航臺灣海峽實景放大觀察：自 1950 年韓戰起，臺灣海峽的安全便與美國西太平洋戰略深度相連。",
              "image": {
                "media": "g7dl5Usaid",
                "alt": "美國海軍軍艦官兵航行穿越臺灣海峽眺望海面之實景照片。",
                "caption": "美艦巡航臺灣海峽實景（Wikimedia Commons，CC BY 2.0）"
              },
              "sources": [
                "g7dUsStrait"
              ]
            },
            {
              "id": "du-food",
              "title": "右側〈美援與美食〉｜美推銷剩餘小麥引進麵包與甜甜圈「多福餅」，我政府為賣米賺外匯喊「多吃麵少吃米」！",
              "excerpt": [
                "zh-Hant",
                "課後閱讀揭開趣味飲食史：過去臺灣主食是米飯，但美援期間美國為推銷剩餘農產品小麥，大力援助免費麵粉、協助建麵粉廠與烘焙訓練班、供應學校麵包營養午餐，更引進油炸甜甜圈（當時稱「多福餅」），民眾甚至把美援麵粉袋裁成上衣短褲！而我政府之所以也鼓勵「多吃麵，少吃米」，是因為美援麵粉免費，省下來的臺灣稻米就能外銷賺取寶貴外匯！",
                "課後閱讀 · 依課本第 131 頁整理"
              ],
              "note": "太經典的延伸思考題！政府喊「多吃麵、少吃米」的經濟算盤＝「吃免費美援麵粉＋賣臺灣稻米賺外匯」！",
              "sources": [
                "g7dUsStrait"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "1950 年代美援時期，美國在臺大力推廣麵包與「多福餅」（甜甜圈），中華民國政府也同步鼓勵民眾「多吃麵，少吃米」。背後最主要的歷史與經濟背景為何？",
            "options": [
              [
                "wheat_rice",
                "1950 韓戰後美國提供美援並推銷剩餘小麥麵粉，臺灣吃免費麵粉可省下本土稻米外銷以賺取外匯"
              ],
              [
                "no_rice",
                "因為 1950 年代臺灣稻田全數改種小麥，已經完全不生產稻米"
              ],
              [
                "japan_order",
                "這是日本總督府在皇民化運動期間為了配合南進政策推行的飲食改革"
              ]
            ],
            "answer": [
              "wheat_rice"
            ],
            "hint": "課本第 131 頁核心答案：美援提供免費小麥麵粉＋1950 年代臺灣需要外銷稻米賺外匯＝「多吃麵、少吃米」！"
          },
          "seal": "第一枚時光碎片「韓戰美援」入手！下一站飛往 1971 年紐約聯合國大會堂與 1979 年華府，直擊退出聯合國與臺美斷交的雙重外交震撼！",
          "nextLabel": "前往紐約聯合國追查 1971 與 1979 外交巨變"
        },
        {
          "id": "dp-1971",
          "label": "追查 1971 退出聯合國、1979 斷交與彈性外交",
          "fragment": "彈性突圍",
          "year": "西元 1971–1988 年",
          "place": "紐約聯合國總部與華盛頓",
          "title": "1971 退出聯合國與 1979 美國斷交如何衝擊臺灣外交版圖？《臺灣關係法》與「彈性外交」又起了什麼作用？",
          "lead": "曼哈頓東河畔巍然聳立的聯合國總部大樓，見證了 1971 年冷戰外交板塊的劇烈震盪。依序點選左側的 1971 退出聯合國與邦交國驟減、中央的聯合國大會堂實景與 1979 斷交／《臺灣關係法》，以及右側的彈性外交轉型。",
          "investigation": {
            "media": "diplom1971",
            "alt": "美國紐約東河畔的聯合國總部大樓建築群實景照片。",
            "caption": "紐約聯合國總部大樓實景（Wikimedia Commons，CC BY 4.0）",
            "points": [
              {
                "clue": "d71-un",
                "label": "1971 聯合國代表權變動",
                "x": 20,
                "y": 54
              },
              {
                "clue": "d71-usa",
                "label": "1979 臺美斷交與《臺灣關係法》",
                "x": 52,
                "y": 46
              },
              {
                "clue": "d71-flex",
                "label": "1971–1988「彈性外交」突圍",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "d71-un",
              "title": "左側 1971 衝擊｜民國 60 年聯合國通過中共取代我國席位，邦交國數由 65 國劇降至 22 國！",
              "excerpt": [
                "zh-Hant",
                "中華人民共和國建政後積極爭取進入聯合國。民國 60 年（1971），聯合國大會表決通過由中華人民共和國取代中華民國的中國代表權席位（2758 號決議），我國宣布退出聯合國！隨後眾多友邦紛紛與我斷交轉建交北京，對照課本邦交國統計圖：我國邦交國在民國 50–60 年代急劇下滑，而中共邦交國則迅速攀升破百！",
                "退出聯合國 · 依課本第 129 頁整理"
              ],
              "note": "對照課本圖 2-5-8 邦交國長條圖：民國 60 年（1971）正是兩岸邦交國數黃金交叉逆轉的重大歷史分水嶺！",
              "sources": [
                "g7dUNHall"
              ]
            },
            {
              "id": "d71-usa",
              "title": "中央聯合國大會堂實景｜1979 美國與中共建交並與我斷交、廢共同防禦條約，國會另立《臺灣關係法》",
              "excerpt": [
                "zh-Hant",
                "民國 68 年（1979），最大盟友美國宣布與中華人民共和國建交、與我國斷絕正式外交關係，並廢止 1954 年的《中美共同防禦條約》！不過為維繫臺海和平與實質互動，美國國會隨即通過國內法《臺灣關係法》，作為臺美之間持續維持非官方安全、經濟與文化往來的法律基礎！",
                "臺美斷交 · 依課本第 129 頁整理"
              ],
              "note": "點選下方紐約聯合國大會堂實景放大檢視：務必記清兩份美國法規的銜接——1954《中美共同防禦條約》（斷交廢止）→ 1979《臺灣關係法》（維繫非官方往來）！",
              "image": {
                "media": "g7dl5Un",
                "alt": "美國紐約聯合國大會堂內部宏偉席次與講臺實景照片。",
                "caption": "紐約聯合國大會堂實景（Wikimedia Commons，CC BY-SA 2.0）"
              },
              "sources": [
                "g7dUNHall"
              ]
            },
            {
              "id": "d71-flex",
              "title": "右側政策調整｜民國 60–77 年（1971–1988）改採「彈性外交」，致力發展非邦交國經貿文化關係",
              "excerpt": [
                "zh-Hant",
                "面對退出聯合國與接連斷交的嚴峻孤立，中華民國政府不再只依賴正式邦交，自民國 60 至 77 年（1971–1988）改採「彈性外交」政策，主動以實質經貿、觀光、體育與文化交流為橋梁，維繫並拓展與眾多非邦交國家之間的互惠關係！",
                "彈性外交 · 依課本第 129 頁整理"
              ],
              "note": "記清楚外交三階段名稱與起訖年：鞏固外交（1949–1971）→ 彈性外交（1971–1988）→ 務實外交（1988–今）！",
              "sources": [
                "g7dUNHall"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "民國 68 年（1979）美國與中華人民共和國建交、與我國斷交並廢止《中美共同防禦條約》後，臺美之間改依哪一項美國法律維持非官方關係？我方當時的外交方針為何？",
            "options": [
              [
                "tra_flex",
                "美國國會通過《臺灣關係法》維持非官方往來；我國在 1971–1988 年間則採「彈性外交」發展與非邦交國的經貿文化關係"
              ],
              [
                "tra_none",
                "臺美從此徹底斷絕所有民間與經貿往來，我國則立刻簽訂新的《中美共同防禦條約》"
              ],
              [
                "tra_un",
                "我國在 1979 年重返聯合國常任理事國，因此無須調整外交政策"
              ]
            ],
            "answer": [
              "tra_flex"
            ],
            "hint": "1979 斷交廢止《中美共同防禦條約》→ 美國國會通過《臺灣關係法》；我方 1971–1988 採「彈性外交」！"
          },
          "seal": "第二枚時光碎片「彈性突圍」入手！最後一站走進臺北景福門旁的中華民國外交部，檢驗 1988 年起「務實外交」如何帶出全球百餘國免簽奇蹟！",
          "nextLabel": "前往外交部追查務實外交與百國免簽"
        },
        {
          "id": "dp-pragmatic",
          "label": "追查 1988 務實外交、民間援外與免簽成長",
          "fragment": "務實免簽",
          "year": "西元 1988 年–現今",
          "place": "臺北外交部與全球國際舞台",
          "title": "1988 年後臺灣的「務實外交」與過去有何根本不同？為何邦交國雖少，臺灣護照卻能免簽通行百餘國？",
          "lead": "古色古香的臺北府城東門「景福門」後方，正是運籌帷幄全球關係的中華民國外交部。依序點選左側的 1988 李登輝「務實外交」轉向、中央的中華民國護照與免簽成長圖，以及右側的戰後外交三階段總整理。",
          "investigation": {
            "media": "diplomPragmatic",
            "alt": "臺北市景福門（臺北府城東門）與後方中華民國外交部大樓建築群實景照片。",
            "caption": "臺北景福門與中華民國外交部實景（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "dpr-1988",
                "label": "1988 務實外交：對等政治實體",
                "x": 20,
                "y": 54
              },
              {
                "clue": "dpr-pass",
                "label": "護照免簽國躍升破 140 國",
                "x": 52,
                "y": 46
              },
              {
                "clue": "dpr-sum",
                "label": "戰後三階段外交總比較",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "dpr-1988",
              "title": "左側關鍵轉變｜1988 李登輝繼任改採「務實外交」：不再堅持唯一代表中國，強調兩岸分治對等實體",
              "excerpt": [
                "zh-Hant",
                "民國 77 年（1988）李登輝繼任總統後，面對中華人民共和國持續的外交封鎖與打壓，推動更具突破性的「務實外交」：不再堅持中華民國是「代表中國的唯一合法政府」（漢賊不兩立），而是務實強調兩岸是「分治分立的對等政治實體」，積極爭取參與各式國際組織與國際會議！",
                "務實外交 · 依課本第 129 頁整理"
              ],
              "note": "看見「務實」二字的真諦：面對現實、不拘泥於唯一代表名義，用各種彈性名稱與管道走向世界！",
              "sources": [
                "g7dRocPassport"
              ]
            },
            {
              "id": "dpr-pass",
              "title": "中央護照實景與免簽圖｜鼓勵民間援外與多元互動，護照免簽國從 2006 年 42 國躍升至 140 餘國！",
              "excerpt": [
                "zh-Hant",
                "政府同時鼓勵醫療、慈善、科技與文化等民間團體投入國際援助與交流，讓世界看見臺灣的軟實力！對照課本圖 2-5-9（中華民國免簽國數量演變圖）：民國 95 年（2006）免簽僅 42 國，到了民國 101 年後躍破百國，至民國 113 年（2024）已達 141 國，國人憑護照即可在世界大多數國家自由通行！",
                "免簽成長 · 依課本第 129 頁整理"
              ],
              "note": "點選下方中華民國（臺灣）護照實景放大檢視：這本墨綠色護照能暢行全球 140 多國，正是臺灣經濟實力、民主形象與務實外交的結晶！",
              "image": {
                "media": "g7dl5Passport",
                "alt": "中華民國（臺灣）新版墨綠色晶片護照封面實景照片。",
                "caption": "中華民國（臺灣）護照實景（Wikimedia Commons，Public Domain）"
              },
              "sources": [
                "g7dRocPassport"
              ]
            },
            {
              "id": "dpr-sum",
              "title": "右側三階段總整理｜鞏固（1949–1971）→ 彈性（1971–1988）→ 務實（1988–今）一次鎖定！",
              "excerpt": [
                "zh-Hant",
                "把戰後外交三大時期一次串聯：\n① 鞏固外交（1949–1971）：1950 韓戰美援＋1954《中美共同防禦條約》穩固聯合國席位與友邦；\n② 彈性外交（1971–1988）：1971 退出聯合國、1979 臺美斷交改《臺灣關係法》，轉攻非邦交經貿文化；\n③ 務實外交（1988–今）：不再堅持唯一代表中國，強調兩岸分治對等實體、民間援外與百國免簽！",
                "外交三階段 · 依課本第 128–129 頁整理"
              ],
              "note": "完成最後配對任務，你就圓滿通關七下第 5 課〈戰後臺灣的兩岸關係與外交〉兩座密室囉！",
              "sources": [
                "g7dUsStrait",
                "g7dUNHall",
                "g7dRocPassport"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將戰後臺灣對外關係的四個關鍵歷史階段或法規，與其時代背景及政策特色精準配對",
            "rows": [
              [
                "f_1950",
                "鞏固外交期（1949–1971）・韓戰與《中美共同防禦條約》"
              ],
              [
                "f_1971",
                "1971 年退出聯合國與 1979 年臺美斷交"
              ],
              [
                "f_flex",
                "彈性外交期（1971–1988）"
              ],
              [
                "f_prag",
                "務實外交期（1988–現今）"
              ]
            ],
            "options": [
              [
                "o_prag",
                "不再堅持唯一代表中國、強調兩岸對等政治實體，積極參與國際會議並獲百餘國免簽。"
              ],
              [
                "o_1950",
                "獲美國第七艦隊協防與美援穩定政經，納入西太平洋反共防線並鞏固邦交。"
              ],
              [
                "o_flex",
                "面對大批友邦斷交困境，改致力拓展與非邦交國家間的實質經貿與文化往來。"
              ],
              [
                "o_1971",
                "外交遭受重挫、防禦條約廢止，美國國會另立《臺灣關係法》維繫非官方關係。"
              ]
            ],
            "answer": [
              "o_1950",
              "o_1971",
              "o_flex",
              "o_prag"
            ],
            "hint": "鞏固＝韓戰美援防禦條約；1971/1979＝退聯斷交臺灣關係法；彈性＝非邦交經貿文化；務實＝分治對等與百國免簽！"
          },
          "seal": "恭喜集齊〈韓戰美援、退出聯合國與務實外交〉三枚時光碎片，完整通關七下第 5 課！整理證據寫下結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：國際冷戰格局的變化如何牽動戰後臺灣歷經「鞏固外交」「彈性外交」與「務實外交」三個階段？美援時期又如何深刻影響臺灣的基建與日常生活？",
        "example": "戰後臺灣的對外關係深受冷戰格局左右：①鞏固外交期（1949–1971）：1950 年韓戰爆發使美國派第七艦隊協防臺海並提供美援，1954 年更簽訂《中美共同防禦條約》納臺灣入西太平洋反共防線；美援不僅協助修築東西橫貫公路、穩定軍經秩序，也因美方推銷剩餘小麥麵粉與我方為外銷稻米賺外匯，推行「多吃麵、少吃米」並引進麵包與「多福餅」甜甜圈，深刻改變臺灣飲食。②彈性外交期（1971–1988）：1971 年聯合國由中華人民共和國取代我國席位、友邦銳減，1979 年美國與中共建交並與我斷交、廢止共同防禦條約（美國國會另立《臺灣關係法》維繫非官方往來），我國遂改採「彈性外交」拓展非邦交國經貿文化關係。③務實外交期（1988–今）：李登輝繼任後不再堅持唯一代表中國，強調兩岸為分治對等政治實體，積極參與國際會議與鼓勵民間援外，雖面臨外交打壓，仍讓國人護照免簽通行全球 140 餘國，走出多元外交活路。",
        "sources": [
          "g7dUsStrait",
          "g7dUNHall",
          "g7dRocPassport"
        ]
      }
    },
    {
      "event": "export-zone",
      "kicker": "七年級下學期・第 6 課｜6-1 經濟變遷・學習活動〈被遺忘的女工身影〉",
      "sourceIntro": "七年級臺灣史（七下第 6 課 6-1 與學習活動）｜戰後臺灣經濟改革與五階段奇蹟：二戰末期遭美軍轟炸設施受損、物資匱乏通膨嚴重。政府先於民國 38 年（1949）發行「新臺幣」（舊臺幣四萬元換新臺幣一元）穩住金融，並推動三階段土地改革：①民國 38 年（1949）「三七五減租」（地租不逾年收穫量千分之 375）；②民國 40 年（1951）「公地放領」（佃農優先承購公有耕地）；③民國 42 年（1953）「耕者有其田」（徵收地主部分土地由實際耕作者認購），使佃農變自耕農，土地被徵收的地主則在政府引導下轉向工商業發展。經濟發展五階段：①民國 40 年代「進口替代」（以農業培養工業，外銷農產賺外匯進口原料設備發展輕工業減少進口）；②民國 50 年代「出口導向」（鼓勵紡織、家電出口並設高雄等加工出口區吸引外資，大量國小國中畢業女工離鄉撐起工廠與家庭代工，流行閩南語歌《孤女的願望》反映女工青春奉獻）；③民國 60 年代「十大建設」（中東戰爭引發兩次國際石油能源危機衝擊商貿，政府推動十大建設——中山高、中正國際機場、鐵路電氣化、北迴鐵路、臺中港、蘇澳港、中鋼、中船、石化工業、核一廠——帶動重化工業，與南韓、香港、新加坡並稱「亞洲四小龍」）；④民國 70 年代至今「產業升級」（因應工資上漲與國際競爭，1980 成立新竹科學工業園區／今新竹科學園區發展高科技產業）；⑤民國 80 年代以後「自由化與國際化」（降低貿易限制，1991 加入亞太經濟合作會議 APEC、2002 加入世界貿易組織 WTO）。",
      "title": "土地改革、加工出口區到竹科 WTO",
      "checked": "2026-12-26",
      "film": [
        "expzoneVideo",
        "expzonePoster",
        "expzoneTranscript"
      ],
      "filmCaption": "〈土地改革、加工出口區到竹科 WTO〉35mm 真人實拍歷史開場影片（960×540・約 39.5 秒｜幣制與土地改革、加工出口區女工、十大建設四小龍到竹科與 WTO，附年代資訊卡與同詞繁中字幕）。",
      "subtitle": "從滿目瘡痍的戰後通膨，到「亞洲四小龍」與全球科技重鎮，臺灣經濟如何靠五大階段完成驚人轉型？",
      "era": "西元 1949–2002 年",
      "scene": "西元 1949–2002 年｜高雄港・中山高速公路・臺中港與新竹科學園區",
      "opening": "1945 年二戰剛結束時，臺灣工廠歷經美軍轟炸滿目瘡痍、通貨膨脹驚人，幾乎沒有人敢想像這座小島會在半世紀內躍升為「亞洲四小龍」與全球半導體核心！從 1949 年「舊臺幣四萬換一元」新臺幣改革與「三七五減租、公地放領、耕者有其田」土地改革，到 1960 年代《孤女的願望》女工們在高雄加工出口區日夜打拚、1970 年代對抗石油危機的「十大建設」，一路升級到 1980 年新竹科學園區與加入 APEC、WTO——啟動三個座標，解鎖臺灣經濟奇蹟的五階段密碼！",
      "bridge": "緊扣七下第 6 課 6-1〈經濟變遷〉、十大建設分布圖與學習活動〈被遺忘的女工身影——孤女的願望〉！",
      "method": "梳理民國 40–90 年代經濟五階段因果脈絡，結合《孤女的願望》歌詞與地標照片，兼看宏觀數據與基層勞工身影",
      "insight": "戰後臺灣經濟奇蹟始於 1949 年的金融與土地基礎改革：①發行「新臺幣」（舊臺幣四萬元兌換新臺幣一元）穩住惡性通膨；②土地改革三部曲：民國 38 年（1949）三七五減租（地租不超過年收 375‰）→ 民國 40 年（1951）公地放領 → 民國 42 年（1953）耕者有其田，讓佃農變自耕農提高生產意願，被徵收土地之地主亦獲公營事業股票轉向工商業投資。隨後展開五階段經濟轉型：①民國 40 年代「進口替代」：採「以農業培養工業」，外銷農產賺外匯買進原料設備發展本土輕工業減少進口；②民國 50 年代「出口導向」：鼓勵紡織、家電等外銷輕工業並設立高雄（1966）、楠梓、臺中等「加工出口區」以退稅設廠吸引外資，大量低薪勤奮的女工投入工廠與家庭代工（閩南語歌《孤女的願望》即道出離鄉女工奉獻青春撐起經濟奇蹟的心聲）；③民國 60 年代「十大建設」：因應中東戰爭引發之兩次國際石油能源危機，推動中山高速公路、桃園機場、北迴鐵路、鐵路電氣化、臺中港、蘇澳港、中鋼、中船、石化、核一廠等交通與重化建設，助臺灣躍升「亞洲四小龍」（臺、韓、港、新）；④民國 70 年代至今「產業升級」：面對工資上漲，於 1980 設新竹科學工業園區（今新竹科學園區）發展高科技；⑤民國 80 年代以後「自由化與國際化」：降低貿易限制，1991 加入 APEC、2002 加入 WTO 全面接軌全球市場。",
      "cue": "第一站先回到 1949–1953 年的臺灣農村與銀行，拆解「四萬換一元」新臺幣改革、土地改革三部曲與「進口替代」！",
      "steps": [
        {
          "id": "ez-reform",
          "label": "追查 1949 新臺幣、土地改革與進口替代",
          "fragment": "幣改耕田",
          "year": "西元 1949–1959 年",
          "place": "臺灣銀行與全臺農村",
          "title": "戰後通膨危機怎麼止血？「三七五減租→公地放領→耕者有其田」如何同時翻轉佃農與地主的命運？",
          "lead": "泛黃的民國 38 年（1949）臺灣地方收據文獻，定格了戰後幣制動盪的關鍵一年。依序點選左側的 1949 發行新臺幣、中央的土地改革三部曲順序，以及右側的民國 40 年代「進口替代」。",
          "investigation": {
            "media": "expzoneReform",
            "alt": "1949 年（民國 38 年）臺灣地方歷史收據文獻原件掃描，見證戰後舊臺幣換發新臺幣之金融改革年代。",
            "caption": "1949 年臺灣地方收據歷史文獻（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "er-ntd",
                "label": "1949 發行新臺幣（四萬換一）",
                "x": 20,
                "y": 54
              },
              {
                "clue": "er-land",
                "label": "土地改革三階段順序",
                "x": 52,
                "y": 46
              },
              {
                "clue": "er-import",
                "label": "民國 40 年代「進口替代」",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "er-ntd",
              "title": "左側貨幣改革｜民國 38 年（1949）發行「新臺幣」，以舊臺幣四萬元兌換新臺幣一元穩住金融",
              "excerpt": [
                "zh-Hant",
                "二戰末期臺灣遭美軍轟炸工廠受損、戰後物資匱乏引發惡性物價飛漲。為挽救瀕臨崩潰的金融秩序，政府於民國 38 年（1949）由臺灣銀行發行「新臺幣」取代舊臺幣，明定「舊臺幣四萬元兌換新臺幣一元」，成功壓抑通膨並重建貨幣信用！",
                "貨幣改革 · 依課本第 134 頁整理"
              ],
              "note": "點選下方 1949 年歷史收據文獻放大檢視：這場「四萬換一元」的幣制改革，正是今天我們手裡「新臺幣」的誕生起點！",
              "image": {
                "media": "g7dl6Ntd",
                "alt": "民國 38 年（1949）臺灣地方歷史收據文獻，見證戰後金融變革年代。",
                "caption": "1949 年臺灣地方歷史文獻（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "g7d1949Receipt"
              ]
            },
            {
              "id": "er-land",
              "title": "中央土地改革三部曲｜1949 三七五減租 → 1951 公地放領 → 1953 耕者有其田，農工雙贏！",
              "excerpt": [
                "zh-Hant",
                "民國 38 年起政府循序推動三階段土地改革：\n① 民國 38 年（1949）「三七五減租」：規定地租不得超過主要作物年收穫量的千分之 375；\n② 民國 40 年（1951）「公地放領」：讓無地佃農優先承購政府公有耕地；\n③ 民國 42 年（1953）「耕者有其田」：徵收地主超出標準的土地轉由實際耕作者認購！\n結果佃農變身「自耕農」大幅提高生產意願，而土地被徵收的地主則在政府引導下把資金轉向工商業投資，一舉替工業化累積了民間資本！",
                "土地改革 · 依課本第 134 頁整理"
              ],
              "note": "必考三部曲順序口訣：38 年減租（三七五）→ 40 年放公地（公地放領）→ 42 年徵地主（耕者有其田）！",
              "sources": [
                "g7d1949Receipt"
              ]
            },
            {
              "id": "er-import",
              "title": "右側第一階段｜民國 40 年代「進口替代」：以農業培養工業，賣農產賺外匯買設備發展輕工業",
              "excerpt": [
                "zh-Hant",
                "土地改革讓農產大增後，民國 40 年代（1950s）政府主打「以農業培養工業」的「進口替代」策略：積極外銷稻米、糖、香蕉等農產品賺取外匯，再拿外匯進口工業原料與機器設備，在島內自行生產民生輕工業品以減少對外進口依賴！",
                "進口替代 · 依課本第 135 頁整理"
              ],
              "note": "看懂「進口替代」字面意思：用「本土自製輕工業品」去「替代原本要進口的民生商品」！",
              "sources": [
                "g7d1949Receipt"
              ]
            }
          ],
          "task": {
            "kind": "order",
            "prompt": "依時間先後順序排列戰後初期臺灣穩定金融、推動土地改革三部曲與邁入工業化的四個步驟",
            "options": [
              [
                "l_53",
                "民國 42 年（1953）｜實施「耕者有其田」，徵收地主土地由耕作者承領、地主轉向工商業"
              ],
              [
                "l_51",
                "民國 40 年（1951）｜實施「公地放領」，由佃農優先承購政府公有耕地"
              ],
              [
                "l_49",
                "民國 38 年（1949）｜發行「新臺幣」（四萬換一元）並實施「三七五減租」限制地租上限"
              ],
              [
                "l_60",
                "民國 50 年代（1960s）｜由進口替代轉向「出口導向」，設立加工出口區吸引外資設廠"
              ]
            ],
            "answer": [
              "l_49",
              "l_51",
              "l_53",
              "l_60"
            ],
            "hint": "順序：1949 新臺幣與三七五減租 → 1951 公地放領 → 1953 耕者有其田 → 1960s 出口導向加工出口區！"
          },
          "seal": "第一枚時光碎片「幣改耕田」入手！下一站走進 1966 高雄加工出口區、聆聽《孤女的願望》，再迎戰 1970 年代石油危機與「十大建設」！",
          "nextLabel": "前往加工出口區與十大建設見證四小龍"
        },
        {
          "id": "ez-boom",
          "label": "追查加工出口區女工與 1970s 十大建設",
          "fragment": "十大四龍",
          "year": "西元 1960–1979 年",
          "place": "高雄加工出口區・中山高與臺中港",
          "title": "1960 年代女工如何用青春撐起加工出口奇蹟？1970 年代遭遇「石油危機」政府又為何豪氣推動十大建設？",
          "lead": "車水馬龍的中山高速公路（國道一號）貫穿臺灣南北，正是 1970 年代十大建設最具代表性的動脈！依序點選左側的加工出口區與《孤女的願望》、中央的十大建設與臺中港實景，以及右側的「亞洲四小龍」起飛。",
          "investigation": {
            "media": "expzoneBoom",
            "alt": "臺灣南北交通大動脈「中山高速公路（國道一號）」實景照片，為民國 60 年代十大建設最具代表性的基礎建設之一。",
            "caption": "中山高速公路（十大建設代表工程）實景（Wikimedia Commons）",
            "points": [
              {
                "clue": "eb-girl",
                "label": "加工出口區與《孤女的願望》",
                "x": 20,
                "y": 54
              },
              {
                "clue": "eb-ten",
                "label": "能源危機與「十大建設」",
                "x": 52,
                "y": 46
              },
              {
                "clue": "eb-dragon",
                "label": "重化工業與「亞洲四小龍」",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "eb-girl",
              "title": "左側《孤女的願望》｜民國 50 年代「出口導向」設加工出口區，大批離鄉女工撐起紡織家電奇蹟！",
              "excerpt": [
                "zh-Hant",
                "民國 50 年代（1960s）政府轉向「出口導向」，鼓勵紡織、家電等外銷輕工業，並於 1966 年創設高雄加工出口區（後設楠梓、臺中）透過退稅與設施吸引外資設廠！學習活動《孤女的願望》唱出無數國小、國中剛畢業的農村女孩離鄉背井進工廠或做家庭代工——低薪勤奮、沒有加班費卻用青春改善家計，正是臺灣經濟奇蹟最不能被遺忘的無名英雄！",
                "出口導向與學習活動 · 依課本第 135、140 頁整理"
              ],
              "note": "會考超愛考 1960 年代特徵：「出口導向」＋「加工出口區吸引外資」＋「低薪勤奮女工投入紡織與家電工廠」！",
              "sources": [
                "g7dTaichungPort"
              ]
            },
            {
              "id": "eb-ten",
              "title": "中央臺中港實景｜民國 60 年代中東戰爭爆發石油「能源危機」，政府力推「十大建設」逆勢升級！",
              "excerpt": [
                "zh-Hant",
                "民國 60 年代（1970s），中東戰爭導致國際油價飆漲引發兩次「能源危機」，重創出口導向的臺灣！為突破交通瓶頸與經濟低迷，政府自 1973 年加速推動「十大建設」：\n• 六項交通：中山高速公路、中正國際機場（今桃園機場）、鐵路電氣化、北迴鐵路、臺中港、蘇澳港；\n• 三項重化工業：大煉鋼廠（中鋼）、中國造船廠（今臺船）、石油化學工業；\n• 一項能源：核能發電廠（核一廠）！",
                "十大建設 · 依課本第 133、135 頁整理"
              ],
              "note": "點選下方十大建設之一「臺中港」鐵道站區實景放大檢視：十項巨型工程不只拉動內需，更幫臺灣奠定重化工業基礎！",
              "image": {
                "media": "g7dl6Ten",
                "alt": "臺中港車站與現代化鐵道貨運設施實景照片，臺中港為民國 60 年代十大建設六大交通工程之一。",
                "caption": "十大建設臺中港鐵道站區實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "g7dTaichungPort"
              ]
            },
            {
              "id": "eb-dragon",
              "title": "右側亞洲四小龍｜十大建設助臺灣轉型新興工業國家，與南韓、香港、新加坡並稱「亞洲四小龍」",
              "excerpt": [
                "zh-Hant",
                "憑藉土地改革、出口導向加工區與十大建設累積的能量，臺灣自民國 60 年代起經濟高速成長，從農業窮島華麗轉身為新興工業經濟體，與南韓、香港、新加坡並列譽為「亞洲四小龍」！",
                "亞洲四小龍 · 依課本第 135 頁整理"
              ],
              "note": "背熟「亞洲四小龍」四成員：臺灣、南韓、香港、新加坡！",
              "sources": [
                "g7dTaichungPort"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "對照 1960 年代（民國 50 年代）與 1970 年代（民國 60 年代）臺灣經濟的兩大轉折，下列哪一項敘述完全正確？",
            "options": [
              [
                "boom_ok",
                "1960 年代採「出口導向」設加工出口區吸外資、紡織家電女工大增；1970 年代因應石油「能源危機」推動「十大建設」發展重化工業，躍升亞洲四小龍"
              ],
              [
                "boom_swap",
                "1960 年代推動十大建設與新竹科學園區；1970 年代才實施三七五減租與舊臺幣四萬換一元"
              ],
              [
                "boom_no",
                "十大建設全數為農業灌溉水圳，並未涵蓋高速公路、鋼鐵廠、機場或核電廠"
              ]
            ],
            "answer": [
              "boom_ok"
            ],
            "hint": "50 年代（1960s）＝出口導向加工出口區＋女工；60 年代（1970s）＝能源危機＋十大建設＋亞洲四小龍！"
          },
          "seal": "第二枚時光碎片「十大四龍」入手！最後一站直奔 1980 年創立的新竹科學園區與國際經貿舞台，解鎖高科技產業升級與 APEC、WTO！",
          "nextLabel": "前往竹科解密高科技升級與 WTO"
        },
        {
          "id": "ez-tech",
          "label": "追查 1980 新竹科學園區與加入 APEC、WTO",
          "fragment": "竹科世貿",
          "year": "西元 1980–2002 年",
          "place": "新竹科學園區與全球市場",
          "title": "面臨工資上漲與國際競爭，1980 年代臺灣如何轉向高科技產業升級？加入 APEC 與 WTO 又帶來什麼改變？",
          "lead": "新竹科學園區地標映照著臺灣高科技產業的崛起。依序點選左側的 1980 新竹科學園區產業升級、中央的竹科大門實景與 1991 APEC／2002 WTO，以及右側的戰後經濟五階段總配對。",
          "investigation": {
            "media": "expzoneTech",
            "alt": "新竹科學園區創立三十週年園區景觀實景照片，見證 1980 年以來臺灣邁向半導體與高科技產業升級。",
            "caption": "新竹科學園區景觀實景（Wikimedia Commons，CC BY-SA 3.0）",
            "points": [
              {
                "clue": "et-hsp",
                "label": "1980 設立新竹科學工業園區",
                "x": 20,
                "y": 54
              },
              {
                "clue": "et-wto",
                "label": "1991 加入 APEC・2002 加入 WTO",
                "x": 52,
                "y": 46
              },
              {
                "clue": "et-five",
                "label": "戰後經濟五階段完整圖譜",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "et-hsp",
              "title": "左側第四階段｜民國 70 年代起「產業升級」：1980 設新竹科學工業園區進軍高科技！",
              "excerpt": [
                "zh-Hant",
                "民國 60 年代末，隨著臺灣工資上漲與開發中國家低價競爭，勞力密集代工面臨瓶頸。政府高瞻遠矚於西元 1980 年設立「新竹科學工業園區」（2018 更名新竹科學園區），引進半導體、資訊電子等高附加價值產業，成功開啟「產業升級」新紀元，奠定今日臺灣「矽盾」科技實力！",
                "產業升級 · 依課本第 133、135 頁整理"
              ],
              "note": "看見轉型動因：不是突然想蓋竹科，而是「工資上漲＋國際競爭」逼迫勞力密集產業升級為資本與技術密集的高科技！",
              "sources": [
                "g7dHsinchuSciPark"
              ]
            },
            {
              "id": "et-wto",
              "title": "中央竹科大門實景｜民國 80 年代後「自由化與國際化」：1991 加入 APEC、2002 加入 WTO！",
              "excerpt": [
                "zh-Hant",
                "民國 80 年代（1990s）以後，臺灣逐步降低關稅與貿易限制，走向「自由化與國際化」，更積極參與重要國際經貿組織：西元 1991 年加入「亞太經濟合作會議（APEC）」，西元 2002 年正式加入「世界貿易組織（WTO）」，全面融入全球自由貿易體系（同時也促使本土農漁業加速轉型因應進口競爭）！",
                "自由化與國際化 · 依課本第 133、135 頁整理"
              ],
              "note": "點選下方新竹科學園區大門地標實景放大觀察：從 1949 農村減租到 1980 竹科、2002 WTO，臺灣只花半世紀就完成驚人的經濟躍升！",
              "image": {
                "media": "g7dl6Hsp",
                "alt": "新竹市「新竹科學園區」介壽路標誌性現代白色大門地標實景照片。",
                "caption": "新竹科學園區大門地標實景（Wikimedia Commons，CC BY-SA 4.0）"
              },
              "sources": [
                "g7dHsinchuSciPark"
              ]
            },
            {
              "id": "et-five",
              "title": "右側五階段總口訣｜40 進口替代 → 50 出口導向 → 60 十大建設 → 70 竹科升級 → 80+ 自由化 APEC/WTO！",
              "excerpt": [
                "zh-Hant",
                "超好背的民國年代五階段經濟口訣：\n• 民國 40 年代：進口替代（以農業培養工業）；\n• 民國 50 年代：出口導向（加工出口區、紡織家電女工）；\n• 民國 60 年代：十大建設（抗能源危機、重化工業、亞洲四小龍）；\n• 民國 70 年代起：產業升級（1980 新竹科學園區、高科技）；\n• 民國 80 年代起：自由化與國際化（1991 APEC、2002 WTO）！",
                "五階段總結 · 依課本第 135 頁整理"
              ],
              "note": "把這四個核心經濟階段一次配對成功，收下本關最後一枚時光碎片！",
              "sources": [
                "g7d1949Receipt",
                "g7dTaichungPort",
                "g7dHsinchuSciPark"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將戰後臺灣經濟發展的四個關鍵時代階段，與其核心政策或代表里程碑精準配對",
            "rows": [
              [
                "e_40",
                "民國 40 年代（1950s）・進口替代"
              ],
              [
                "e_50",
                "民國 50 年代（1960s）・出口導向"
              ],
              [
                "e_60",
                "民國 60 年代（1970s）・十大建設"
              ],
              [
                "e_7080",
                "民國 70–90 年代（1980s–2002）・產業升級與國際化"
              ]
            ],
            "options": [
              [
                "o_7080",
                "設新竹科學園區進軍高科技，並降低貿易限制陸續加入 APEC（1991）與 WTO（2002）。"
              ],
              [
                "o_40",
                "配合土地改革採「以農業培養工業」，外銷農產賺外匯買設備發展輕工業減少進口。"
              ],
              [
                "o_60",
                "因應中東石油能源危機興建中山高、中鋼、機場與核一廠發展重化工業，躍升亞洲四小龍。"
              ],
              [
                "o_50",
                "設立高雄等加工出口區吸引外資，發展紡織家電外銷輕工業並創造大量女工就業。"
              ]
            ],
            "answer": [
              "o_40",
              "o_50",
              "o_60",
              "o_7080"
            ],
            "hint": "40 進口替代（農養工）→ 50 出口導向（加工區女工）→ 60 十大建設（能源危機四小龍）→ 70–90 竹科＋APEC/WTO！"
          },
          "seal": "恭喜集齊〈土地改革、加工出口區到竹科 WTO〉三枚時光碎片！整理證據寫下你的結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：戰後臺灣如何從 1949 年的金融與土地改革起步，一步步跨越加工出口區、能源危機十大建設，走向新竹科學園區與 WTO 的全球舞台？基層農工在其中付出了哪些貢獻？",
        "example": "戰後臺灣面對美軍轟炸後的殘破與通膨，政府於 1949 年發行「新臺幣」（舊臺幣四萬元換一元）穩住金融，並循序實施三階段土地改革（1949 三七五減租 → 1951 公地放領 → 1953 耕者有其田），讓佃農變自耕農增產、地主轉向工商業投資。隨後臺灣經濟走過五大階段：民國 40 年代「進口替代」以農業培養工業；民國 50 年代「出口導向」設立高雄等加工出口區吸引外資發展紡織家電，大批離鄉女工（如《孤女的願望》所唱）以低薪勤奮奉獻撐起外銷奇蹟；民國 60 年代因應石油能源危機推動「十大建設」（中山高、桃園機場、臺中港、中鋼、中船、石化、核一廠等）發展重化工業，躍升「亞洲四小龍」；民國 70 年代起面臨工資上漲，於 1980 年設新竹科學園區推動高科技「產業升級」；民國 80 年代以後更走向「自由化與國際化」，先後於 1991 加入 APEC、2002 加入 WTO，完成由農村小島邁向全球科技重鎮的歷史轉型。",
        "sources": [
          "g7d1949Receipt",
          "g7dTaichungPort",
          "g7dHsinchuSciPark"
        ]
      }
    },
    {
      "event": "taiwan-multiculture",
      "kicker": "七年級下學期・第 6 課｜6-2 社會的變遷・6-3 文化的演變・課後閱讀〈楊青矗〉",
      "sourceIntro": "七年級臺灣史（七下第 6 課 6-2、6-3 與課後閱讀）｜戰後社會運動、原住民正名、文化演變與多元臺灣：經濟轉型使農漁業比重下降、勞力外移人口老化，近年結合觀光與專業回鄉力推產業轉型。民國 70 年代（1987）解嚴後社運蓬勃發展：女權團體爭取兩性平權與擴大參政（如小民參政歐巴桑聯盟）、環保人士反核與 2021 臺灣首個生態公投「珍愛藻礁公投」、客家社群 1987 創辦《客家風雲》提倡母語促成 2001（民國 90 年）成立「客家委員會」。原住民族戰後初被要求說國語、改漢姓破壞固有命名與母語，保留地亦遭公私開發衝擊；民國 70 年代起發起「正名運動」（1994/8/1 修憲將「山地同胞」正名為「原住民」，2005 訂 8 月 1 日為「原住民族日」，1996 設行政院原住民族委員會）與「還我土地」運動（如 2017 太魯閣族），平埔族群亦爭取恢復原住民族身分。文化演變四階段：①強化中華文化（國語運動禁公開說方言、民國 40–50 年代反共文學電影標語）；②美國文化盛行（韓戰後美式音樂貓王搖滾、好萊塢風行）；③關注鄉土文化（民國 60 年代內政外交挑戰下，黃春明《兒子的大玩偶》、黃俊雄布袋戲與課後閱讀「工廠小說家」楊青矗《工廠人》《工廠女兒圈》寫實關懷農工與女工小人物）；④當代多元文化（全球化下的韓流、日本動漫電玩，加上東南亞新住民與移工帶來的新北緬泰「潑水節」、臺北穆斯林「開齋節」與雲門舞集《關於島嶼》）。",
      "title": "社運正名、鄉土文學與多元文化",
      "checked": "2026-12-27",
      "film": [
        "multicultVideo",
        "multicultPoster",
        "multicultTranscript"
      ],
      "filmCaption": "〈社運正名、鄉土文學與多元文化〉35mm 真人實拍歷史開場影片（960×540・約 39.5 秒｜解嚴社運、原民正名、國語反共與美式流行、布袋戲與楊青矗到多元節慶，附年代資訊卡與同詞繁中字幕）。",
      "subtitle": "解嚴後社運與原住民族正名如何爭回尊嚴？臺灣文化又如何從「國語反共」、美式流行、鄉土文學走向今日多元共生？",
      "era": "西元 1950–現代",
      "scene": "西元 1950–現代｜臺灣客家文化館・雲林虎尾・高雄與臺北車站",
      "opening": "如果把戰後七十多年的臺灣拍成一部文化紀錄片，畫面將劇烈切換：1950 年代教室裡高掛「請說國語」、街頭貼滿反共標語，轉角卻傳來美國「貓王」的搖滾樂；1970 年代外交受挫下，黃春明、楊青矗的鄉土小說與黃俊雄布袋戲喚醒了對農工小人物的深情凝望；1987 年解嚴後，女權、環保、客家母語與原住民「正名」「還我土地」運動百花齊放；來到今日，臺北車站的開齋節、新北的緬泰潑水節與日韓流行文化都在這座島嶼上自然共存！啟動三個座標，見證臺灣成為多元共融家園的歷程！",
      "bridge": "緊扣七下第 6 課 6-2〈社會的變遷〉、6-3〈文化的演變〉、原民正名與課後閱讀〈工廠小說家——楊青矗〉！",
      "method": "串聯社會運動、文化思潮與當代節慶實景，理解政治解嚴、外交處境與全球化如何共同塑造今日多元臺灣",
      "insight": "戰後臺灣的社會與文化展現由威權單一向民主多元演進的鮮明軌跡：在社會變遷方面，工業化導致農漁村勞力外移與人口老化，近年結合地方特色觀光與人才回鄉尋求永續轉型；民國 76 年（1987）解嚴後社運蓬勃，包含女權修法爭平權、環保反核與民國 110 年首件生態公投「珍愛藻礁公投」、客家社群 1987 創《客家風雲》推母語促成 2001 設「客委會」。原住民族戰後初期因國語政策與改漢姓致母語命名受創，保留地亦遭開發衝擊，民國 70 年代起發起「正名運動」與「還我土地」運動，終在民國 83 年（1994）8 月 1 日修憲將「山地同胞」正名為「原住民」（8 月 1 日訂為原住民族日）、1996 設「原民會」，平埔族群亦持續爭取復名。在文化演變方面依序經歷四階段：①強化中華文化（推行國語運動限制方言，民國 40–50 年代盛行反共文學電影）；②美國文化盛行（韓戰後美式搖滾貓王、好萊塢文化傳入）；③關注鄉土文化（民國 60 年代外交受挫與工業化貧富差距下，黃春明《兒子的大玩偶》、黃俊雄布袋戲及高雄煉油廠出身的「工廠小說家」楊青矗《工廠人》《工廠女兒圈》為男女勞工與小人物發聲）；④當代多元文化（網路全球化下韓流、日本動漫電玩風行，東南亞新住民與移工帶來的緬泰「潑水節」與穆斯林「開齋節」亦融入臺灣日常）。",
      "cue": "第一站先走進臺灣客家文化館與原住民族豐年祭現場，追查解嚴後的四大社會運動與 1994 原住民族正名里程碑！",
      "steps": [
        {
          "id": "mc-social",
          "label": "追查解嚴社運、客委會與原住民族正名",
          "fragment": "多元平權",
          "year": "西元 1987–2021 年",
          "place": "臺灣客家文化館與原住民族部落",
          "title": "1987 年解嚴後女權、環保、客家與原住民族如何爭取自身權益？「原住民族日」為什麼訂在 8 月 1 日？",
          "lead": "臺灣客家文化館展廳映照著客家族群推廣母語與文化保存的豐碩成果。依序點選左側的鄉村轉型與女權環保客家社運、中央的原住民族豐年祭實景與 1994 正名運動，以及右側的還我土地與平埔復名訴求。",
          "investigation": {
            "media": "multicultSocial",
            "alt": "苗栗銅鑼「臺灣客家文化館」現代建築展廳內部實景照片，象徵解嚴後客家母語文化保存與 2001 客委會成立。",
            "caption": "臺灣客家文化館展廳實景（Wikimedia Commons，CC BY 4.0）",
            "points": [
              {
                "clue": "ms-civic",
                "label": "女權、環保藻礁與客委會",
                "x": 20,
                "y": 54
              },
              {
                "clue": "ms-name",
                "label": "1994/8/1 原住民正名與原民會",
                "x": 52,
                "y": 46
              },
              {
                "clue": "ms-land",
                "label": "還我土地與平埔復名運動",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "ms-civic",
              "title": "左側公民覺醒｜解嚴後女權修法、環保「珍愛藻礁公投」、1987《客家風雲》促成 2001 客委會成立！",
              "excerpt": [
                "zh-Hant",
                "隨經濟轉型農漁村面臨人口外移老化（近年藉觀光整合與青年回鄉力求永續轉型），而教育普及與民國 76 年（1987）解嚴則引爆公民社會運動浪潮：①女權團體推動修法爭兩性平權與女性參政；②環保人士反核護生態，民國 110 年（2021）發起臺灣公投史上首件生態保育公投「珍愛藻礁公投」；③客家族群於民國 76 年創辦《客家風雲》提倡母語，促成民國 90 年（2001）政府成立「客家委員會」！",
                "社會運動 · 依課本第 136 頁整理"
              ],
              "note": "記清楚兩個族群專責部會的成立年份：1996 原民會（行政院原住民族委員會）→ 2001 客委會（客家委員會）！",
              "sources": [
                "g7dIndigFestival"
              ]
            },
            {
              "id": "ms-name",
              "title": "中央原民慶典實景｜打破改漢姓與「山地同胞」稱呼，1994/8/1 修憲正名「原住民」並設原民會！",
              "excerpt": [
                "zh-Hant",
                "戰後初期政府將原住民納入漢人系統，要求說國語、改漢姓，破壞原有母語與傳統命名方式，並沿稱「山地同胞／高山族」。民國 70 年代起原住民族發起「正名運動」，要求廢除山地同胞稱呼並恢復傳統命名！終在民國 83 年（1994）8 月 1 日修憲正式正名為「原住民」（政府於民國 94 年將 8 月 1 日訂為「原住民族日」），並於民國 85 年（1996）成立「行政院原住民族委員會」保障族群權益！",
                "正名運動 · 依課本第 137 頁整理"
              ],
              "note": "點選下方臺灣原住民族豐年祭傳統盛裝實景放大檢視：8 月 1 日「原住民族日」紀念的正是 1994 年 8 月 1 日憲法正名成功的歷史時刻！",
              "image": {
                "media": "g7dl6Indig",
                "alt": "臺灣原住民族青年身著傳統頭飾與服裝參與豐年祭文化慶典之實景照片。",
                "caption": "臺灣原住民族豐年祭慶典實景（Wikimedia Commons，CC BY 2.0）"
              },
              "sources": [
                "g7dIndigFestival"
              ]
            },
            {
              "id": "ms-land",
              "title": "右側土地與身分｜抗議保留地遭公私開發發起「還我土地」，平埔族群亦爭取恢復原住民族身分",
              "excerpt": [
                "zh-Hant",
                "政府雖設「原住民保留地」保障生存領域，但部分地方政府或私人企業長期在保留地開發衝擊權益，引發族人多次發起「還我土地」運動（如民國 106 年太魯閣族行動）；此外，戰後因漢化較深未被列為原住民族的「平埔族群」，近年也持續向政府要求恢復原住民族法定身分，體現族群正義的持續深化！",
                "土地與復名 · 依課本第 137 頁整理"
              ],
              "note": "前後冊大串聯！從七上第 1 課學到的「生熟番→高砂族→山地同胞→原住民」，到七下第 6 課完整看到背後的「正名運動」奮鬥史！",
              "sources": [
                "g7dIndigFestival"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "中華民國政府將每年的 8 月 1 日訂定為「原住民族日」，是為了紀念民國 83 年（1994）8 月 1 日哪一項深具族群尊嚴意義的歷史里程碑？",
            "options": [
              [
                "rename_ok",
                "回應原住民族「正名運動」訴求，於修憲時正式將過去的「山地同胞」稱呼正名為「原住民」（後並於 1996 成立原民會）"
              ],
              [
                "rename_no",
                "政府於當日首次頒布國語運動，規定所有原住民全面改用漢人姓氏"
              ],
              [
                "rename_jp",
                "日本總督府於當日宣布廢除蕃童教育所並成立高砂義勇隊"
              ]
            ],
            "answer": [
              "rename_ok"
            ],
            "hint": "1994 年 8 月 1 日修憲「山地同胞 → 原住民」＝每年 8 月 1 日「原住民族日」的由來！"
          },
          "seal": "第一枚時光碎片「多元平權」入手！下一站走進雲林虎尾布袋戲舞臺與高雄工廠文學世界，解讀戰後臺灣文化從反共、美式流行到鄉土覺醒的三階段變奏！",
          "nextLabel": "追查反共、美式流行與楊青矗鄉土文學"
        },
        {
          "id": "mc-culture",
          "label": "追查反共文化、美國風潮與楊青矗鄉土文學",
          "fragment": "鄉土之聲",
          "year": "民國 40–60 年代（1950s–1970s）",
          "place": "臺北・雲林虎尾與高雄後勁",
          "title": "臺灣文化為何先後出現「國語反共」「美國搖滾」與「鄉土文學」三股潮流？工廠小說家楊青矗又寫下了誰的心聲？",
          "lead": "雲林虎尾布袋戲偶生動翻飛，民國 60 年代黃俊雄布袋戲曾讓全臺萬人空巷！依序點選左側的國語運動與反共文化、中央的美國流行文化與布袋戲鄉土潮，以及右側的課後閱讀「工廠小說家」楊青矗。",
          "investigation": {
            "media": "multicultCulture",
            "alt": "雲林虎尾傳統布袋戲偶與彩繪戲臺演藝實景照片，見證民國 60 年代布袋戲與鄉土文化在臺灣的風行。",
            "caption": "雲林虎尾布袋戲文化展演實景（Wikimedia Commons，CC BY-SA 4.0）",
            "points": [
              {
                "clue": "mc-anti",
                "label": "國語運動與反共文學標語",
                "x": 20,
                "y": 54
              },
              {
                "clue": "mc-usa",
                "label": "韓戰後美國文化與鄉土布袋戲",
                "x": 52,
                "y": 46
              },
              {
                "clue": "mc-yang",
                "label": "工廠小說家楊青矗《工廠人》",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "mc-anti",
              "title": "左側第一階段｜戰後初期「強化中華文化」：推行「國語運動」禁公開方言，40–50 年代盛行反共文學電影",
              "excerpt": [
                "zh-Hant",
                "戰後初期政府為清除日本殖民影響，大力提倡中華文化並推行「國語運動」，禁止在學校與公開場合使用閩南語、客語、原民語等方言，限制了鄉土語言文化發展空間；民國 40、50 年代在「反共復國」基本國策下，更產生大量反共文學、反共電影與街頭反共抗俄標語！",
                "強化中華文化 · 依課本第 138 頁整理"
              ],
              "note": "看見政治與文化的緊密連結：1950s 兩岸武力對峙＋反共國策 → 催生「反共文學」與「國語運動」！",
              "sources": [
                "g7dPuppetry"
              ]
            },
            {
              "id": "mc-usa",
              "title": "中央布袋戲展演｜韓戰後「美國文化盛行」（貓王搖滾、好萊塢）；民國 60 年代外交衝擊點燃「鄉土文化」",
              "excerpt": [
                "zh-Hant",
                "① 1950 韓戰後臺美關係密切，美國流行文化大量湧入，從搖滾天王「貓王」音樂、好萊塢電影到美式文學深受年輕世代追捧；\n② 到了民國 60 年代（1970s），臺灣接連遭遇退出聯合國等內政外交挑戰，促使知識分子回頭凝視自身腳下的土地——黃春明寫實描繪底層小人物的《兒子的大玩偶》掀起「鄉土文學」風潮，布袋戲大師黃俊雄的電視布袋戲更風靡全臺！",
                "美式與鄉土文化 · 依課本第 138 頁整理"
              ],
              "note": "點選下方臺灣布袋戲展演文化實景放大檢視：從電視史艷文到跨界國際動漫，臺灣鄉土藝陣始終充滿驚人創造力！",
              "image": {
                "media": "g7dl6Puppet",
                "alt": "臺灣現代霹靂布袋戲跨界展演攤位與精緻戲偶實景照片。",
                "caption": "臺灣布袋戲文化與當代展演實景（Wikimedia Commons，CC0）"
              },
              "sources": [
                "g7dPuppetry"
              ]
            },
            {
              "id": "mc-yang",
              "title": "右側〈工廠小說家楊青矗〉｜高雄煉油廠工人作家寫《工廠人》《工廠女兒圈》，為工業化下男女勞工發聲！",
              "excerpt": [
                "zh-Hant",
                "課後閱讀聚焦鄉土文學健將楊青矗（1940–）：在高雄後勁煉油廠工作的他，親眼目睹 1960–1970 年代經濟起飛背後勞工福利不足、雇主欺壓與貧富差距問題，陸續寫出《工廠人》與聚焦紡織女工職場不平等的《工廠女兒圈》，以「直直挖」筆鋒挖掘社會陰暗面為基層發聲，贏得「工廠小說家」美譽！",
                "課後閱讀 · 依課本第 141 頁整理"
              ],
              "note": "發現課內神串聯了嗎？6-1 學習活動唱著女工《孤女的願望》，6-3 課後閱讀楊青矗用《工廠女兒圈》替女工發聲——文學永遠與社會經濟脈動相連！",
              "sources": [
                "g7dPuppetry"
              ]
            }
          ],
          "task": {
            "kind": "choice",
            "pick": 1,
            "prompt": "民國 60 年代（1970 年代）臺灣興起以黃春明《兒子的大玩偶》、楊青矗《工廠人》《工廠女兒圈》為代表的「鄉土文學」風潮，其最主要的時代背景為何？",
            "options": [
              [
                "nativist",
                "當時臺灣遭遇一連串外交挫折，且經濟快速工業化衍生城鄉移徙、貧富差距與勞工保障不足等問題，促使作家以寫實手法關懷本土農工小人物"
              ],
              [
                "anti_com",
                "政府下令禁止描寫農民與工廠工人，要求作家只能創作讚揚好萊塢明星的反共作品"
              ],
              [
                "jp_era",
                "這是日治時期臺灣總督府配合皇民化運動在 1937 年推動的日語文學獎項"
              ]
            ],
            "answer": [
              "nativist"
            ],
            "hint": "1970 年代雙重背景：外交受挫（自我身分省思）＋經濟工業化（農村離鄉與勞工處境）→ 催生寫實關懷小人物的鄉土文學！"
          },
          "seal": "第二枚時光碎片「鄉土之聲」入手！最後一站走進當代臺北車站與多元節慶現場，感受韓流、日漫、潑水節與開齋節共榮的 21 世紀多元臺灣！",
          "nextLabel": "前往臺北車站感受全球化與多元文化"
        },
        {
          "id": "mc-global",
          "label": "體驗全球化流行與新住民多元節慶文化",
          "fragment": "多元共榮",
          "year": "西元 1990 年代–現今",
          "place": "臺北車站・臺北清真寺與新北中和",
          "title": "網路全球化加上新住民與國際移工來到臺灣後，我們的節日與日常文化呈現出怎樣的多元共榮風貌？",
          "lead": "假日的臺北車站黑白棋盤大廳人潮歡聚，展現這座島嶼兼容並蓄的城市溫度。依序點選左側的日韓流行文化全球化、中央的臺北清真寺與開齋節／潑水節，以及右側的戰後文化四階段總整理。",
          "investigation": {
            "media": "multicultGlobal",
            "alt": "假日眾多市民、新住民與東南亞移工歡聚交流的臺北車站大廳實景照片。",
            "caption": "臺北車站大廳多元族群交流實景（Wikimedia Commons，CC BY-SA 2.0）",
            "points": [
              {
                "clue": "mg-pop",
                "label": "全球化：韓流與日本動漫電玩",
                "x": 20,
                "y": 54
              },
              {
                "clue": "mg-sea",
                "label": "新住民移工：潑水節與開齋節",
                "x": 52,
                "y": 46
              },
              {
                "clue": "mg-sum",
                "label": "戰後臺灣文化四階段總回顧",
                "x": 82,
                "y": 58
              }
            ]
          },
          "clues": [
            {
              "id": "mg-pop",
              "title": "左側全球流行｜網路科技串聯世界：南韓「韓流」影劇音樂飲食與日本動漫電玩深植臺灣日常",
              "excerpt": [
                "zh-Hant",
                "隨著網際網路與數位媒體高度發達，文化跨越國界快速傳播形成全球化現象：近年南韓偶像音樂、戲劇、服飾與美食在臺掀起「韓流」風潮，而日本動畫、漫畫與遊戲機也持續創新，成為臺灣民眾日常休閒文化不可或缺的一部分！",
                "全球化文化 · 依課本第 139 頁整理"
              ],
              "note": "當代文化早已不是單向輸出，臺灣同樣以雲門舞集《關於島嶼》、珍奶美食與影視創意走向世界舞台！",
              "sources": [
                "g7dTaipeiMosque"
              ]
            },
            {
              "id": "mg-sea",
              "title": "中央清真寺實景｜東南亞新住民與移工豐富臺灣：新北 4 月緬泰「潑水節」、臺北穆斯林「開齋節」！",
              "excerpt": [
                "zh-Hant",
                "隨著來自東南亞等地的「新住民」與「國際移工」人數持續成長，多元異國風情也融入臺灣生活！例如新北市政府每年 4 月舉辦緬泰新年祈福傳統「潑水節」，臺北市政府也在齋月結束舉辦穆斯林「開齋節」慶祝活動（課本第 139 頁想一想）：這正反映「外來文化逐漸融入臺灣社會」，值得我們以尊重與欣賞的胸懷共慶！",
                "新住民與節慶 · 依課本第 139 頁整理"
              ],
              "note": "點選下方臺北清真寺建築實景放大觀察：尊重差異、欣賞不同族群的信仰與文化，正是七年級臺灣史全兩冊最美的終章！",
              "image": {
                "media": "g7dl6Eid",
                "alt": "臺北市「臺北清真寺」綠色圓頂與拱門建築實景照片，見證臺灣穆斯林社群與多元信仰共容。",
                "caption": "臺北清真寺與多元信仰場域實景（Wikimedia Commons）"
              },
              "sources": [
                "g7dTaipeiMosque"
              ]
            },
            {
              "id": "mg-sum",
              "title": "右側終章總結｜中華反共 → 美國流行 → 鄉土關懷 → 多元文化，臺灣史四階段文化脈絡一次收齊！",
              "excerpt": [
                "zh-Hant",
                "從戰後初期國語反共文學，到韓戰後美國搖滾好萊塢，再到 1970 年代黃春明、楊青矗與布袋戲的鄉土覺醒，一路走向 21 世紀結合原住民、客家、閩南、外省與新住民及全球日韓文化的「多元臺灣」——每一階段文化演變，都是政治、外交與社會變遷最真實的鏡子！",
                "全課總結 · 依課本第 138–139 頁整理"
              ],
              "note": "完成最後一組文化四階段配對，你就正式征服七年級上、下兩學期全套 25 座臺灣史完整密室啦！",
              "sources": [
                "g7dIndigFestival",
                "g7dPuppetry",
                "g7dTaipeiMosque"
              ]
            }
          ],
          "task": {
            "kind": "pair",
            "prompt": "將戰後臺灣文化演變的四個歷史階段，與其代表作品、節慶或時代背景精準配對",
            "rows": [
              [
                "c_1",
                "戰後初期・強化中華文化（民國 40–50 年代）"
              ],
              [
                "c_2",
                "美援冷戰・美國文化盛行（1950 韓戰後）"
              ],
              [
                "c_3",
                "內外挑戰・關注鄉土文化（民國 60 年代）"
              ],
              [
                "c_4",
                "全球化與新住民・當代多元文化（民國 80 年代至今）"
              ]
            ],
            "options": [
              [
                "o_c4",
                "日漫電玩、韓流流行，加上東南亞新住民與移工帶來的緬泰「潑水節」與穆斯林「開齋節」。"
              ],
              [
                "o_c1",
                "推行「國語運動」限制公開說方言，在反共復國國策下出現大量反共文學、電影與標語。"
              ],
              [
                "o_c3",
                "外交受挫與工業化衝擊下，黃春明《兒子的大玩偶》、黃俊雄布袋戲與楊青矗《工廠人》崛起。"
              ],
              [
                "o_c2",
                "臺美關係密切，美國搖滾歌手「貓王」音樂、好萊塢電影與美式文學成為年輕人偶像。"
              ]
            ],
            "answer": [
              "o_c1",
              "o_c2",
              "o_c3",
              "o_c4"
            ],
            "hint": "中華反共＝國語運動反共文學；美國＝韓戰後貓王好萊塢；鄉土＝60 年代黃春明布袋戲楊青矗；多元＝日韓流＋潑水節開齋節！"
          },
          "seal": "恭喜集齊〈社運正名、鄉土文學與多元文化〉三枚時光碎片，也圓滿征服七年級下學期第 1–6 課全冊 13 座完整密室！寫下你的終極結案報告吧！",
          "nextLabel": "整理證據，提交調查結論"
        }
      ],
      "report": {
        "reviewClues": true,
        "prompt": "請結合至少兩站史料寫下結案結論：1987 年解嚴後女權、環保、客家與原住民族如何透過社會運動爭取權益？戰後臺灣文化又如何隨外交與社會變遷，從反共走向鄉土與今日的多元包容？",
        "example": "民國 76 年（1987）解嚴後，教育普及與言論集會解放讓臺灣社會運動百花齊放：女權團體推動兩性平權修法、環保團體反核並發起民國 110 年首件生態公投「珍愛藻礁公投」、客家社群辦《客家風雲》推母語促成 2001 客委會成立；原住民族為反轉戰後國語改漢姓與保留地開發衝擊，發起「正名運動」與「還我土地」，終在 1994 年 8 月 1 日修憲由「山地同胞」正名為「原住民」（8 月 1 日訂為原住民族日）並於 1996 設原民會，平埔族群亦持續爭取復名。文化演變亦緊扣時代脈動：戰後初期推行國語運動並盛行反共文學；1950 韓戰後美國貓王搖滾與好萊塢風靡一時；民國 60 年代在外交挫折與工業化貧富差距衝擊下，黃春明《兒子的大玩偶》、黃俊雄布袋戲與「工廠小說家」楊青矗《工廠人》《工廠女兒圈》掀起關懷小人物的鄉土浪潮；當代更在全球化與新住民、移工加入下，融合日韓流行文化與緬泰潑水節、穆斯林開齋節，形塑出尊重差異、多元共榮的現代臺灣。",
        "sources": [
          "g7dIndigFestival",
          "g7dPuppetry",
          "g7dTaipeiMosque"
        ]
      }
    }
  ];

  for (const journey of course.journeys) {
    journey.entry = journey.event + "-briefing";
    journey.debrief = journey.event + "-debrief";
    journey.route = [{id: journey.entry, label: "任務簡報", coordinate: journey.scene},
      ...journey.steps, {id: journey.debrief, label: "提交調查結論", coordinate: "返航前｜整理史料"}];
    const last = journey.steps.at(-1);
    course.escapeRooms[journey.event] = {
      route: journey.route.map(step => step.id),
      fragments: journey.fragments ?? journey.steps.map(step =>
        [step.fragment, step === last ? [step.id, journey.debrief] : [step.id]])
    };
    course.stations.push(...journey.steps.map(step => ({...step, unit: journey.title})));
  }
})();
