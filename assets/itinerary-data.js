// 福岡・九州 七日旅帖 (2026.11.29 – 12.05)
// 公開版行程資料：已排除訂位代號、驗證碼、旅客姓名、私人憑證連結與記帳金額

window.TRIP_DATA = {
  meta: {
    title: "福岡・九州",
    subtitle: "初冬七日旅帖",
    jpKicker: "FUKUOKA & KYUSHU WINTER JOURNAL",
    verticalTag: "二〇二六年・初冬旅帖",
    dateRange: "2026.11.29 SUN — 12.05 SAT",
    tripStartIso: "2026-11-29",
    tripEndIso: "2026-12-05",
    duration: "7 DAYS 6 NIGHTS",
    seasonNote: "紅葉狩り・聖誕光之街・屋台與職人料理",
    pdfPath: "./fukuoka-kyushu-7days-mobile.pdf"
  },

  flights: [
    {
      direction: "OUTBOUND｜去程",
      date: "11.29 (日)",
      airline: "長榮航空 EVA Air",
      code: "BR106",
      depTime: "08:00",
      depPort: "TPE 桃園 T2",
      arrTime: "11:15",
      arrPort: "FUK 福岡",
      note: "05:20 專車機場接送出發"
    },
    {
      direction: "INBOUND｜回程",
      date: "12.05 (六)",
      airline: "長榮航空 EVA Air",
      code: "BR105",
      depTime: "12:15",
      depPort: "FUK 福岡",
      arrTime: "13:50",
      arrPort: "TPE 桃園 T2",
      note: "抵達後專車機場接送返家"
    }
  ],

  hotel: {
    name: "The OneFive Villa Fukuoka",
    jpName: "ザ・ワンファイブヴィラ福岡",
    nights: "11.29 (日) – 12.05 (六)｜六晚連泊",
    address: "〒810-0003 福岡県福岡市中央区春吉 3-4-6",
    checkIn: "15:00",
    checkOut: "11:00",
    coords: [33.5906, 130.4063],
    access: [
      "地鐵機場線「中洲川端站」1 號出口步行約 7 分鐘",
      "地鐵七隈線「天神南站」步行約 8 分鐘",
      "地鐵七隈線「櫛田神社前站」步行約 10 分鐘"
    ],
    mapQuery: "The OneFive Villa Fukuoka 福岡県福岡市中央区春吉3-4-6"
  },

  weatherGuide: {
    updatedNote: "預報基準：2026/11/27 氣象資料（開啟時自動同步最新預報）",
    sunsetNote: "初冬九州日落約 17:10，16:30 後氣溫快速下滑，傍晚外出請備妥防風外層。",
    layers: [
      {
        tag: "BASE｜內層",
        title: "吸濕發熱・進室內不悶汗",
        desc: "薄款發熱衣（如一般型 HEATTECH）或親膚純棉長袖。日本電車、百貨地下街與餐廳暖氣常達 22–24°C，內層避免穿高領厚毛衣以免室內悶熱。"
      },
      {
        tag: "MID｜中層",
        title: "美麗諾針織・靈活調節溫差",
        desc: "薄羊毛針織衫、開襟衫（Cardigan）或刷毛衛衣。福岡市區晴朗午後可達 18–20°C，單穿「內層＋中層」散步最為自在。"
      },
      {
        tag: "OUTER｜外層",
        title: "防風大衣／高山保暖羽絨",
        desc: "市區逛街日（D1/D3/D5/D6）適合防風長大衣或風衣；前往阿蘇草千里（D2）與皿倉山夜景（D4）務必換穿防風羽絨外套或內加輕羽絨背心。"
      }
    ],
    scenarios: [
      {
        badge: "D2 高千穗＆阿蘇・D4 皿倉山夜景",
        tone: "maple",
        title: "高山高原與山頂強風對策（體感 -6°C ～ 6°C）",
        desc: "阿蘇草千里海拔逾 1,100 公尺且毫無遮蔽，皿倉山入夜海風強勁。這兩天請務必攜帶「圍巾、遮耳毛帽、防風手套與貼式暖暖包」。"
      },
      {
        badge: "D1・D5・D7 局部微雨對策",
        tone: "indigo",
        title: "海風微雨與室內連通道運用",
        desc: "D1 抵日、D5 博多與 D7 賦歸有短暫小雨機率，隨身包請放一把輕量摺疊傘。天神地下街、川端通拱廊與運河城皆有遮蔽，雨天亦好逛。"
      },
      {
        badge: "每日萬步・鞋襪與乾燥保養",
        tone: "olive",
        title: "防滑好走鞋履 ＆ 隨身保濕",
        desc: "秋月城跡石階、高千穗峽步道與草千里泥草地建議穿著防滑運動／休閒鞋配中厚長襪；乾冷空氣加上強暖氣，建議隨身備護唇膏與護手霜。"
      }
    ]
  },

  // 旅の御朱印・風景印（十景集章冊）
  stamps: [
    { id: "stamp-kego", day: 1, title: "警固神社", sub: "天神鎮守", sealText: "警固", dateLabel: "11.29" },
    { id: "stamp-takachiho", day: 2, title: "高千穗峽", sub: "真名井瀧", sealText: "高千穂", dateLabel: "11.30" },
    { id: "stamp-kusasenri", day: 2, title: "草千里濱", sub: "阿蘇外輪", sealText: "阿蘇", dateLabel: "11.30" },
    { id: "stamp-akizuki", day: 3, title: "秋月城跡", sub: "筑前黑門", sealText: "秋月", dateLabel: "12.01" },
    { id: "stamp-dazaifu", day: 3, title: "太宰府宮", sub: "森之仮殿", sealText: "太宰府", dateLabel: "12.01" },
    { id: "stamp-kokura", day: 4, title: "小倉名城", sub: "勝山紅葉", sealText: "小倉城", dateLabel: "12.02" },
    { id: "stamp-mojiko", day: 4, title: "門司港駅", sub: "海峽懷舊", sealText: "門司港", dateLabel: "12.02" },
    { id: "stamp-sarakura", day: 4, title: "皿倉山頂", sub: "百億夜景", sealText: "皿倉山", dateLabel: "12.02" },
    { id: "stamp-kushida", day: 5, title: "櫛田神社", sub: "博多總鎮", sealText: "櫛田", dateLabel: "12.03" },
    { id: "stamp-ohori", day: 6, title: "大濠浮見", sub: "湖心夕照", sealText: "大濠", dateLabel: "12.04" }
  ],

  // 計程車多目的地指差し清單（Taxi Point-and-Speak Destinations）
  taxiDestinations: [
    {
      id: "taxi-hotel",
      shortLabel: "春吉連泊飯店",
      jpDest: "ザ・ワンファイブヴィラ福岡",
      jpLandmark: "春吉（はるよし）・那珂川沿い（春吉橋近く）",
      jpAddress: "〒810-0003 福岡市中央区春吉 3-4-6",
      zhHint: "返回春吉連泊飯店時出示"
    },
    {
      id: "taxi-lawson",
      shortLabel: "LAWSON 博多筑紫口",
      jpDest: "JR博多駅「筑紫口」側\nオリエンタルホテル福岡 1F ローソン前",
      jpLandmark: "※ 博多口ではなく「筑紫口（ちくしぐち）」へお願いします",
      jpAddress: "〒812-0012 福岡市博多区博多駅中央街 4-23",
      zhHint: "D2 07:45 高千穗一日遊集合點（務必停在筑紫口側）"
    },
    {
      id: "taxi-kamado",
      shortLabel: "寶滿宮竈門神社",
      jpDest: "宝満宮 竈門神社（かまどじんじゃ）",
      jpLandmark: "太宰府・内山（うちやま）竈門神社までお願いします",
      jpAddress: "〒818-0115 福岡県太宰府市内山 883",
      zhHint: "D3 前往竈門神社賞楓（從太宰府站車程約 8–10 分鐘）"
    },
    {
      id: "taxi-dazaifu-sta",
      shortLabel: "西鐵太宰府站",
      jpDest: "西鉄 太宰府駅（だざいふえき）",
      jpLandmark: "西鉄太宰府駅の駅前までお願いします",
      jpAddress: "〒818-0117 福岡県太宰府市宰府 2-5-1",
      zhHint: "D3 從竈門神社下山返回太宰府車站搭電車"
    },
    {
      id: "taxi-akizuki",
      shortLabel: "秋月城跡",
      jpDest: "秋月城跡・秋月博物館前",
      jpLandmark: "黒門（くろもん）入口近くまでお願いします",
      jpAddress: "〒838-0011 福岡県朝倉市秋月野鳥 532",
      zhHint: "D3 從甘木站前往秋月城跡（若不搭公車，計程車約 15 分鐘）"
    },
    {
      id: "taxi-sarakura",
      shortLabel: "皿倉山纜車山麓駅",
      jpDest: "皿倉山ケーブルカー 山麓駅",
      jpLandmark: "帆柱公園・ケーブルカー乗り場までお願いします",
      jpAddress: "〒805-0057 北九州市八幡東区大字尾倉 1481-1",
      zhHint: "D4 前往皿倉山纜車站看夜景（從 JR 八幡站車程約 5 分鐘）"
    },
    {
      id: "taxi-yahata-sta",
      shortLabel: "JR 八幡站",
      jpDest: "JR 八幡駅（やはたえき）",
      jpLandmark: "JR鹿児島本線 八幡駅の駅前までお願いします",
      jpAddress: "〒805-0061 北九州市八幡東区西本町 3-6",
      zhHint: "D4 皿倉山夜景下山後返回 JR 八幡站搭車回博多"
    },
    {
      id: "taxi-fuk-intl",
      shortLabel: "福岡機場（國際線）",
      jpDest: "福岡空港「国際線」ターミナル（3F 出発）",
      jpLandmark: "※ 国内線ではなく「国際線（こくさいせん）」へお願いします",
      jpAddress: "〒812-0851 福岡市博多区大字青木 739",
      zhHint: "D7 退房前往機場（特別標明「國際線」，避免誤開至國內線航廈）"
    }
  ],

  // 全螢幕日文指差し溝通卡（Point & Speak Cards）
  phraseCards: [
    {
      id: "phr-taxi",
      isTaxiDeck: true,
      category: "計程車目的地",
      title: "請載我們到指定地點",
      jpMain: "ここへお願いします。"
    },
    {
      id: "phr-reserve",
      category: "餐廳預約報到",
      title: "我有事先預約",
      jpMain: "予約（よやく）しています。",
      jpLarge: "予約した時間と名前を確認お願いします。",
      romaji: "Yoyaku shite imasu.",
      zhHint: "適用於 とり田、焼肉すどう 春吉、THE FULL FULL 取麵包時出示"
    },
    {
      id: "phr-ramen",
      category: "福岡拉麵點餐・加麵",
      title: "麵條硬度與加麵（替玉）",
      jpMain: "替玉（かえだま）を一つお願いします。",
      jpLarge: "麺の硬さ：カタ（稍硬）／ 普通（適中）",
      romaji: "Kaedama o hitotsu onegaishimasu.",
      zhHint: "福岡豚骨拉麵加麵需保留約 1/3 湯底再喊替玉（多為現金支付）"
    },
    {
      id: "phr-taxfree",
      category: "百貨與藥妝結帳",
      title: "請問可以辦理免稅嗎？",
      jpMain: "免税（めんぜい）できますか？",
      jpLarge: "パスポートを持っています。Tax-Free お願いします。",
      romaji: "Menzei dekimasu ka?",
      zhHint: "未稅滿 ¥5,000（含稅 ¥5,500）結帳前主動出示實體護照"
    },
    {
      id: "phr-dining",
      category: "用餐與結帳通用",
      title: "內用／外帶／買單結帳",
      jpMain: "お会計（かいけい）をお願いします。",
      jpLarge: "店内で食べます（內用）\n持ち帰りでお願いします（外帶）",
      romaji: "O-kaikei o onegaishimasu.",
      zhHint: "用餐完畢請結帳，或麵包／咖啡點餐時指選內用或外帶"
    },
    {
      id: "phr-transit",
      category: "鐵道與巴士確認",
      title: "請問這班車有到目的地嗎？",
      jpMain: "すみません、このバス（電車）はここへ行きますか？",
      jpLarge: "秋月（博物館前）／ 太宰府 ／ 皿倉山ケーブル",
      romaji: "Sumimasen, kono basu (densha) wa koko e ikimasu ka?",
      zhHint: "搭乘甘木觀光巴士、まほろば号或皿倉山接駁車上車前可指選確認"
    }
  ],

  // 行前 48 小時必帶檢查表
  packingChecklist: [
    { id: "pk-passport", name: "護照正本（確認效期逾六個月）", note: "免稅購物亦須隨身攜帶護照正本" },
    { id: "pk-vjw", name: "Visit Japan Web 入境＆海關 QR 截圖", note: "建議離線截圖保存於手機相簿" },
    { id: "pk-esim", name: "日本上網 eSIM ／ 原號漫遊設定", note: "出發前確認開通流程" },
    { id: "pk-cash", name: "日幣現金（多備千圓鈔與百圓硬幣）", note: "甘木鐵道、屋台小金ちゃん、獨立拉麵店與神社必備" },
    { id: "pk-card", name: "本人實體信用卡（含感應支付功能）", note: "百貨退稅須核對本人姓名；福岡地鐵可直接刷卡進站" },
    { id: "pk-power", name: "行動電源＆充電線（務必隨身登機）", note: "嚴禁放入託運行李；高山低溫手機耗電較快" },
    { id: "pk-winter", name: "高山夜景防寒四寶：圍巾、毛帽、手套、暖暖包", note: "D2 阿蘇草千里（-2°C）與 D4 皿倉山夜景必備" },
    { id: "pk-umbrella", name: "輕量晴雨摺疊傘", note: "應付 D1、D5、D7 局部短暫微雨" },
    { id: "pk-shoes", name: "好走防滑休閒鞋＋中厚保暖長襪", note: "應付秋月石階、高千穗峽步道與每日萬步逛街" },
    { id: "pk-care", name: "隨身護唇膏、護手霜與個人常備藥", note: "日本初冬乾冷且室內暖氣強勁" }
  ],

  // 交通支付與退稅速查
  paymentAndTaxGuide: {
    paymentRules: [
      {
        title: "福岡市地鐵「信用卡感應封頂優惠」",
        desc: "福岡市地鐵全線支援 Visa / Mastercard / JCB 等感應刷卡進站，同一張卡單日車資累計最高僅收 ¥640（幾乎等同買一日券，免排隊購票）。"
      },
      {
        title: "IC 交通卡（Suica / PASMO / ICOCA）",
        desc: "適用於 JR 鹿兒島本線、西鐵電車、福岡地鐵、西鐵巴士、太宰府まほろば号與超商超市付款。"
      },
      {
        title: "現金必備站點（不收 IC 卡或信用卡）",
        desc: "D3「甘木鐵道」上車抽整理券、下車僅收現金；D4「屋台 小金ちゃん」、D5「博多元気いっぱい!!」、D6「麺道 はなもこし」及各神社御守皆請備妥千圓鈔與零錢。"
      }
    ],
    taxFreeRules: [
      "同日同店未稅滿 ¥5,000（含稅 ¥5,500）即可憑「本人實體護照」辦理免稅（10%）。",
      "獨立專門店（UNIQLO、GU、LOFT、松本清、BicCamera、Alpen）多於結帳櫃檯直接免稅；百貨公司（岩田屋、PARCO）需至退稅櫃檯辦理，通常酌收約 1.55% 手續費。",
      "藥妝、食品等「消耗品」裝入專用透明防拆袋後，離開日本前請勿拆封；液體與乳霜超過 100ml 請放入託運行李。"
    ]
  },

  // 緊急聯絡與公用支援資訊
  emergencyContacts: [
    {
      org: "台北駐福岡經濟文化辦事處",
      detail: "福岡市中央區櫻坂 3-12-42（地鐵七隈線櫻坂站步行 2 分鐘）",
      phones: [
        { label: "館務電話", tel: "+81-92-734-2810", display: "092-734-2810" },
        { label: "急難救助專線", tel: "+81-90-1922-9740", display: "090-1922-9740（僅供緊急求助）" }
      ]
    },
    {
      org: "日本緊急報案與救護",
      detail: "市話、公用電話或手機皆可直接撥打",
      phones: [
        { label: "警察局報案", tel: "110", display: "110" },
        { label: "救護車／火警", tel: "119", display: "119" }
      ]
    },
    {
      org: "JNTO 日本政府觀光局 24 小時旅遊熱線",
      detail: "全年無休提供中文、英文緊急醫療院所指引與口譯支援",
      phones: [
        { label: "24H 中文專線", tel: "+81-50-3816-2787", display: "050-3816-2787" }
      ]
    }
  ],

  days: [
    {
      day: 1,
      code: "DAY 01",
      date: "11/29",
      isoDate: "2026-11-29",
      weekday: "日",
      weekdayEn: "SUN",
      area: "天神",
      weather: {
        lat: 33.5902,
        lon: 130.4017,
        locationLabel: "福岡・天神",
        icon: "rain",
        condition: "陰偶有微雨・風強",
        tempMin: 8,
        tempMax: 11,
        feelsNote: "海風強・體感約 3–7°C",
        rainProb: 80,
        outfit: "防風防潑水外套＋保暖針織衫＋摺疊傘（善用天神地下街避風，室內暖氣強宜洋蔥式穿脫）"
      },
      theme: "初抵福岡・天神散策與炭火串燒",
      summary: "桃園早班機飛抵福岡，入住春吉河畔飯店後展開天神商圈巡禮，夜晚品嚐人氣備長炭串燒。",
      highlights: ["天神商圈", "濃厚沾麵", "炭火串燒"],
      railScene: {
        type: "commuter",
        color: "#394F66",
        lineName: "福岡市地下鉄 空港線",
        from: "福岡空港",
        to: "中洲川端・天神",
        speedSec: 16
      },
      items: [
        {
          time: "05:20",
          hourRange: [5, 7],
          period: "朝",
          category: "transit",
          title: "專車機場接送出發",
          subtitle: "前往桃園國際機場第二航廈",
          description: "預留充裕報到與通關時間，行動電源請務必隨身攜帶勿託運。"
        },
        {
          time: "08:00",
          hourRange: [8, 11],
          period: "朝",
          category: "flight",
          title: "長榮航空 BR106｜桃園 TPE → 福岡 FUK",
          subtitle: "桃園國際機場第二航廈出發・11:15 抵達福岡機場",
          description: "飛行時間約 2 小時 15 分（日本時間 +1 小時）。抵達福岡機場後轉乘地鐵或計程車前往市區。",
          coords: [33.5859, 130.4442],
          mapQuery: "福岡空港 国際線ターミナル"
        },
        {
          time: "12:15",
          hourRange: [12, 13],
          period: "昼",
          category: "hotel",
          title: "The OneFive Villa Fukuoka",
          subtitle: "寄放行李（15:00 起可辦理入住）・全程六晚連泊",
          description: "位於春吉那珂川畔的靜謐質感旅宿，步行即可串聯天神、中洲與博多運河城。",
          taxiLinks: [{ id: "taxi-hotel", label: "計程車卡：回春吉飯店" }],
          coords: [33.5906, 130.4063],
          mapQuery: "The OneFive Villa Fukuoka 福岡県福岡市中央区春吉3-4-6"
        },
        {
          time: "午餐",
          hourRange: [13, 14],
          period: "昼",
          category: "food",
          title: "麺や 兼虎 天神本店",
          subtitle: "濃厚魚介豚骨沾麵",
          tabelog: { score: "3.49", url: "https://tabelog.com/tw/fukuoka/A4001/A400103/40035453/" },
          links: [{ label: "食記介紹", url: "https://gogojp.tw/kanetora-tenji/" }],
          description: "福岡超人氣沾麵名店，極粗彈牙麵條吸附濃厚魚介豚骨沾醬。",
          etiquetteTip: "店內採食券機點餐（先買券再排隊）；麵條吃完後可加桌上或向店員索取熱高湯（スープ割り）稀釋沾醬飲用。",
          coords: [33.5882, 130.3995],
          mapQuery: "麺や 兼虎 天神本店"
        },
        {
          time: "午後",
          hourRange: [14, 15],
          period: "午後",
          category: "sight",
          title: "警固神社",
          subtitle: "天神都會綠洲・足湯與參拜",
          stampId: "stamp-kego",
          illustration: {
            src: "./assets/spots/kego.jpg",
            caption: "警固神社｜隱於天神繁華街區中的靜謐木造社殿與秋色"
          },
          links: [{ label: "景點介紹", url: "https://minako.tw/kego-shrine/" }],
          description: "座落於天神核心地帶的四百年古社，境內靜謐清幽，旁邊即是福岡天神藍瓶咖啡。",
          coords: [33.5883, 130.3982],
          mapQuery: "警固神社 福岡"
        },
        {
          time: "午後",
          hourRange: [15, 19],
          period: "午後",
          category: "shop",
          title: "天神商圈買物巡禮",
          subtitle: "百貨專櫃・戶外機能・日系生活雜貨",
          links: [{ label: "逛街攻略", url: "https://gogojp.tw/tenjin-shopping/" }],
          description: "依商場動線集中逛街，點擊下方店家可直接標記已完成採買（與買物清單同步）。",
          etiquetteTip: "免稅提醒：mina 天神各店與 BicCamera 結帳直接退稅；岩田屋與 PARCO 需至百貨退稅櫃檯辦理（酌收約 1.55% 手續費），請隨身攜帶護照正本。",
          phraseId: "phr-taxfree",
          coords: [33.5913, 130.3989],
          mapQuery: "天神地下街 福岡",
          shopGroups: [
            {
              building: "街邊＆獨立專門店",
              shops: [
                { id: "d1-bluebottle", name: "藍瓶咖啡", note: "福岡天神カフェ（警固神社旁）", mapQuery: "Blue Bottle Coffee Fukuoka Tenjin Cafe" },
                { id: "d1-montbell", name: "mont-bell", note: "福岡天神店・戶外機能服飾", mapQuery: "モンベル 福岡天神店" },
                { id: "d1-marimekko", name: "Marimekko", note: "福岡店・北歐印花設計", mapQuery: "マリメッコ 福岡" },
                { id: "d1-hoka", name: "HOKA", note: "跑鞋專門店", mapQuery: "HOKA 天神 福岡" },
                { id: "d1-biccamera", name: "BicCamera 天神2號館", note: "家電與藥妝退稅", mapQuery: "ビックカメラ 天神2号館" }
              ]
            },
            {
              building: "岩田屋本店",
              shops: [
                { id: "d1-dior", name: "Dior", note: "岩田屋本店專櫃", mapQuery: "岩田屋本店 福岡" },
                { id: "d1-kayanoya", name: "茅乃舍", note: "岩田屋本店・高湯包名店", mapQuery: "茅乃舎 岩田屋本店" }
              ]
            },
            {
              building: "ONE FUKUOKA BLDG.",
              shops: [
                { id: "d1-nike", name: "Nike", note: "ONE FUKUOKA BLDG.", mapQuery: "ONE FUKUOKA BLDG." },
                { id: "d1-snowpeak", name: "Snow Peak", note: "ONE FUKUOKA BLDG.・露營選品", mapQuery: "ONE FUKUOKA BLDG. Snow Peak" }
              ]
            },
            {
              building: "天神 PARCO ＆ 天神地下街",
              shops: [
                { id: "d1-urbanresearch", name: "URBAN RESEARCH", note: "福岡 PARCO 店", mapQuery: "URBAN RESEARCH 福岡パルコ店" },
                { id: "d1-salut", name: "salut!", note: "天神地下街・日系木質生活雜貨", mapQuery: "salut! 天神地下街店" }
              ]
            },
            {
              building: "mina 天神（ミーナ天神）",
              shops: [
                { id: "d1-uniqlo", name: "UNIQLO", note: "mina 天神九州最大級旗艦", mapQuery: "ミーナ天神 UNIQLO" },
                { id: "d1-gu", name: "GU", note: "mina 天神", mapQuery: "ミーナ天神 GU" },
                { id: "d1-loft", name: "LOFT", note: "mina 天神・文具雜貨美妝", mapQuery: "天神ロフト ミーナ天神" },
                { id: "d1-3coins", name: "3COINS+plus", note: "mina 天神・質感百元雜貨", mapQuery: "3COINS+plus ミーナ天神店" },
                { id: "d1-matsukiyo", name: "松本清", note: "mina 天神・藥妝採買", mapQuery: "マツモトキヨシ ミーナ天神" }
              ]
            }
          ]
        },
        {
          time: "晚餐",
          hourRange: [19, 21],
          period: "夜",
          category: "food",
          title: "やきとり 六三四（むさし）",
          subtitle: "裏天神・備長炭直火串燒",
          tabelog: { score: "3.50", url: "https://tabelog.com/tw/fukuoka/A4001/A400103/40032880/" },
          description: "承襲名店手藝的人氣炭火串燒居酒屋，必點國產豬五花、雞肉丸與博多名物胡麻紅甘。",
          phraseId: "phr-dining",
          coords: [33.5880, 130.4027],
          mapQuery: "やきとり 六三四 福岡市中央区渡辺通"
        },
        {
          time: "夜間",
          hourRange: [21, 23],
          period: "夜",
          category: "shop",
          title: "超市補給｜採買隔日早、午餐",
          subtitle: "為隔天 07:45 出發的高千穗一日遊備妥餐點飲水",
          description: "可依回程順路擇一前往：",
          coords: [33.5936, 130.4055],
          mapQuery: "フードウェイ 中洲食小町店",
          shopGroups: [
            {
              building: "夜間超市擇一採買",
              shops: [
                { id: "d1-foodway", name: "Foodway 中洲食小町店", note: "買隔天早餐、午餐（近中洲／春吉）", mapQuery: "フードウェイ 中洲食小町店" },
                { id: "d1-maxvalu", name: "MaxValu 博多祇園店", note: "24 小時營業大型超市備案", mapQuery: "マックスバリュエクスプレス博多祇園店" }
              ]
            }
          ]
        }
      ]
    },

    {
      day: 2,
      code: "DAY 02",
      date: "11/30",
      isoDate: "2026-11-30",
      weekday: "一",
      weekdayEn: "MON",
      area: "高千穗・阿蘇",
      weather: {
        lat: 32.7061,
        lon: 131.3075,
        altLat: 32.8842,
        altLon: 131.0519,
        locationLabel: "高千穗峽・阿蘇高原",
        icon: "sun",
        condition: "晴朗乾爽・高山嚴寒",
        tempMin: 2,
        tempMax: 16,
        subTempNote: "阿蘇草千里 -2°C ～ 9°C（體感 -6°C）",
        rainProb: 5,
        outfit: "全行程最冷日！發熱衣＋厚毛衣／抓絨＋防風羽絨外套，必備圍巾、毛帽、手套與暖暖包"
      },
      theme: "神話峽谷紅葉划船・阿蘇草原與光之街",
      summary: "搭乘專車深入宮崎高千穗峽體驗峽谷划船賞楓，午後遠眺阿蘇草千里，夜晚漫步博多站前璀璨聖誕市集。",
      highlights: ["紅葉名所", "高千穗峽划船", "草千里", "聖誕市集"],
      railScene: {
        type: "express",
        color: "#A64638",
        lineName: "九州横断・神話山間ルート",
        from: "博多駅筑紫口",
        to: "高千穂峡・阿蘇草千里",
        speedSec: 17
      },
      items: [
        {
          time: "07:45",
          hourRange: [7, 10],
          period: "朝",
          category: "transit",
          title: "一日遊集合｜LAWSON 福岡東方飯店",
          subtitle: "JR 博多站筑紫口前集合出發",
          badges: [{ text: "一日遊已預訂", tone: "olive" }],
          links: [{ label: "KKday 行程頁", url: "https://www.kkday.com/zh-tw/product/287625" }],
          description: "建議提前 10–15 分鐘抵達集合點，攜帶前一晚於超市準備的早餐與輕食。",
          taxiLinks: [{ id: "taxi-lawson", label: "計程車卡：博多站筑紫口" }],
          coords: [33.5906, 130.4223],
          mapQuery: "ローソン オリエンタルホテル福岡店"
        },
        {
          time: "11:00",
          hourRange: [11, 14],
          period: "昼",
          category: "sight",
          title: "高千穗峽（含划船體驗）",
          subtitle: "宮崎神話秘境・柱狀節理斷崖與真名井瀑布紅葉",
          stampId: "stamp-takachiho",
          badges: [
            { text: "紅葉名所", tone: "maple" },
            { text: "含划船體驗", tone: "olive" }
          ],
          illustration: {
            src: "./assets/spots/takachiho.jpg",
            caption: "高千穗峽｜真名井瀑布飛瀉而下，乘小舟仰望柱狀節理與峽谷楓紅"
          },
          description: "阿蘇火山熔岩侵蝕而成的 V 字形峽谷，乘小舟仰望 17 公尺高的真名井瀑布與初冬楓紅交織景致。",
          etiquetteTip: "划船須全程穿戴救生衣，靠近瀑布下方偶有水霧飄落，請勿站立換位並留意相機手機防潑水。",
          coords: [32.7016, 131.3005],
          mapQuery: "高千穂峡 宮崎"
        },
        {
          time: "14:30",
          hourRange: [14, 17],
          period: "午後",
          category: "sight",
          title: "阿蘇・草千里之濱",
          subtitle: "壯闊火山口草原與池塘倒影",
          stampId: "stamp-kusasenri",
          illustration: {
            src: "./assets/spots/kusasenri.jpg",
            caption: "草千里之濱｜初冬金黃火山草原與遠方中岳裊裊白煙"
          },
          description: "直徑約 1 公里的火山口遺跡大草原，遠眺中岳火山白煙裊裊，感受九州中部的遼闊地景。",
          etiquetteTip: "高原完全無遮蔽物、風寒效應極強，下車前請先戴好毛帽、圍巾與手套。",
          coords: [32.8842, 131.0519],
          mapQuery: "草千里ヶ浜 阿蘇"
        },
        {
          time: "18:30",
          hourRange: [18, 19],
          period: "夕",
          category: "transit",
          title: "返回 JR 博多車站",
          subtitle: "一日遊專車解散",
          coords: [33.5902, 130.4207],
          mapQuery: "JR博多駅"
        },
        {
          time: "晚餐",
          hourRange: [19, 20],
          period: "夜",
          category: "food",
          title: "黒毛和牛 博多牛まぶし 武蔵",
          subtitle: "黑毛和牛蓋飯三吃",
          tabelog: { score: "3.39", url: "https://tabelog.com/tw/fukuoka/A4001/A400101/40066543/" },
          links: [{ label: "食記介紹", url: "https://mamahuhu.blog/overseas/hakata-gyumabushi-musashi/" }],
          description: "嚴選九州黑毛和牛炙燒鋪滿釜飯，可依原味、佐藥味辛香料、淋高湯茶泡飯三種吃法層層品嚐。",
          coords: [33.5892, 130.4242],
          mapQuery: "黒毛和牛 博多牛まぶし 武蔵"
        },
        {
          time: "夜間",
          hourRange: [20, 23],
          period: "夜",
          category: "sight",
          title: "CHRISTMAS MARKET in 光の街・博多",
          subtitle: "JR 博多站前廣場聖誕市集",
          badges: [{ text: "聖誕市集", tone: "gold" }],
          links: [{ label: "市集資訊", url: "https://gogojp.tw/hakata-xmas-2026/" }],
          description: "數十萬顆藍白燈海點亮博多站前廣場，伴隨熱紅酒、歐風木屋與現場音樂演出。",
          coords: [33.5900, 130.4193],
          mapQuery: "JR博多駅前広場"
        }
      ]
    },

    {
      day: 3,
      code: "DAY 03",
      date: "12/01",
      isoDate: "2026-12-01",
      weekday: "二",
      weekdayEn: "TUE",
      area: "秋月・太宰府",
      weather: {
        lat: 33.5215,
        lon: 130.5348,
        locationLabel: "朝倉秋月・太宰府",
        icon: "partly",
        condition: "晨霧轉晴・日夜溫差大",
        tempMin: 9,
        tempMax: 20,
        feelsNote: "清晨 9°C 微涼・正午陽光溫暖",
        rainProb: 10,
        outfit: "薄長袖＋開襟針織衫＋好穿脫風衣／大衣＋薄圍巾，穿好走防滑鞋應付秋月石階與參道"
      },
      theme: "筑前小京都紅葉・太宰府參道與竈門神社",
      summary: "清晨造訪賞楓秘境秋月城跡黑門，午間轉往太宰府逛 BEAMS JAPAN、品嚐梅枝餅與草莓大福，傍晚登竈門神社賞楓。",
      highlights: ["紅葉名所", "秋月城跡", "太宰府天滿宮", "竈門神社"],
      railScene: {
        type: "local",
        color: "#536449",
        lineName: "西鉄電車・甘木鉄道ローカル線",
        from: "西鉄福岡(天神)",
        to: "甘木・太宰府",
        speedSec: 17
      },
      items: [
        {
          time: "07:07",
          hourRange: [7, 11],
          period: "朝",
          category: "sight",
          title: "秋月城跡",
          subtitle: "筑前小京都・黑門楓紅隧道",
          stampId: "stamp-akizuki",
          badges: [
            { text: "紅葉名所", tone: "maple" },
            { text: "甘鐵僅收現金", tone: "gold" }
          ],
          illustration: {
            src: "./assets/spots/akizuki.jpg",
            caption: "秋月城跡・黑門｜石階落葉與古木黑門交織的深秋楓紅隧道"
          },
          links: [
            { label: "紅葉遊記", url: "https://joghostchen.pixnet.net/blog/posts/9464007011" },
            { label: "甘木鐵道時刻", url: "https://www.amatetsu.jp/time/ogori/index.html" }
          ],
          description: "靜謐城下町古道與垂裕神社黑門周邊楓紅層疊，晨間光線柔和、遊客最少。",
          etiquetteTip: "現金提醒：「甘木鐵道」與「甘木觀光巴士」不支援 Suica/ICOCA 交通卡，後門上車抽整理券、前門下車投現（車上有千圓兌幣機，請備妥千圓鈔與百圓零錢）。",
          taxiLinks: [{ id: "taxi-akizuki", label: "計程車卡：秋月城跡" }],
          phraseId: "phr-transit",
          coords: [33.4658, 130.6928],
          mapQuery: "秋月城跡 朝倉市",
          transit: {
            label: "去程轉乘指引（天神 → 秋月）",
            steps: [
              "07:07 / 07:38｜西鐵天神大牟田線：西鐵福岡（天神）→ 西鐵小郡",
              "07:46 / 08:04 / 08:23｜甘木鐵道（現金整理券）：小郡 → 甘木",
              "08:14 / 09:06｜甘木觀光巴士秋月線：甘鐵甘木站 → 博物館前"
            ]
          }
        },
        {
          time: "11:04",
          hourRange: [11, 12],
          period: "昼",
          category: "shop",
          title: "BEAMS JAPAN 太宰府",
          subtitle: "太宰府限定梅花與鷽鳥主題選品",
          links: [{ label: "店鋪介紹", url: "https://fukuokainsider.com/blog/fukuoka_beamsjapan/" }],
          description: "融合傳統工藝與現代設計的限定概念店，收藏太宰府限定御守袋與九州別注小物。",
          coords: [33.5204, 130.5332],
          mapQuery: "ビームス ジャパン 太宰府",
          transit: {
            label: "跨區轉乘指引（秋月 → 太宰府）",
            steps: [
              "甘木觀光巴士秋月線：博物館前 → 甘鐵甘木站",
              "11:04｜西鐵甘木線（往花畑，可刷 IC 卡）：甘木 → 宮之陣",
              "西鐵天神大牟田線（往西鐵福岡）：宮之陣 → 西鐵二日市車站",
              "西鐵太宰府線（往太宰府）：西鐵二日市車站 → 太宰府"
            ]
          },
          shopGroups: [
            {
              building: "太宰府表參道",
              shops: [
                { id: "d3-beams", name: "BEAMS JAPAN 太宰府", note: "太宰府限定選品・紀念小物", mapQuery: "ビームス ジャパン 太宰府" }
              ]
            }
          ]
        },
        {
          time: "午餐",
          hourRange: [12, 14],
          period: "昼",
          category: "food",
          title: "太宰府表參道・午餐與散步甜味",
          subtitle: "明太子茶泡飯・現烤梅枝餅・草莓最中大福",
          description: "沿太宰府表參道品嚐三間代表性名店（邊走邊吃禮儀：請在店旁定點享用完畢再繼續步行逛店）：",
          coords: [33.5208, 130.5338],
          mapQuery: "太宰府天満宮 表参道",
          subSpots: [
            {
              name: "天山本店",
              note: "あまおう草莓最中・大福",
              tabelog: { score: "3.57", url: "https://tabelog.com/tw/fukuoka/A4003/A400301/40007056/" },
              link: { label: "食記", url: "https://janetchen0707.com/dazaifu-tenzan-amaou-strawberry-daifuku-monaka/" },
              mapQuery: "天山 本店 太宰府"
            },
            {
              name: "味の明太子ふくや 太宰府店",
              note: "明太子茶泡飯定食",
              tabelog: { score: "3.22", url: "https://tabelog.com/tw/fukuoka/A4003/A400301/40006647/" },
              link: { label: "食記", url: "https://vocus.cc/article/680746ebfd897800013cbfc3" },
              mapQuery: "味の明太子ふくや 太宰府店"
            },
            {
              name: "かさの家（傘之家）",
              note: "太宰府名物・現烤梅枝餅",
              tabelog: { score: "3.66", url: "https://tabelog.com/fukuoka/A4003/A400301/40006129/" },
              link: { label: "食記", url: "https://misako.tw/fukuokatravel-09/" },
              mapQuery: "かさの家 太宰府"
            }
          ]
        },
        {
          time: "午後",
          hourRange: [14, 16],
          period: "午後",
          category: "sight",
          title: "太宰府天滿宮",
          subtitle: "學問之神總本宮・藤本壯介設計「仮殿」",
          stampId: "stamp-dazaifu",
          illustration: {
            src: "./assets/spots/dazaifu.jpg",
            caption: "太宰府天滿宮｜跨越心字池的朱紅太鼓橋與漂浮森林般的「仮殿」"
          },
          links: [{ label: "景點介紹", url: "https://bobbytravel.tw/dazaifu-tenmangu/" }],
          description: "參拜日本全國天滿宮總本宮，欣賞漂浮森林般的期間限定「仮殿」建築與心字池太鼓橋。",
          coords: [33.5215, 130.5349],
          mapQuery: "太宰府天満宮"
        },
        {
          time: "午後",
          hourRange: [16, 18],
          period: "午後",
          category: "sight",
          title: "寶滿宮竈門神社",
          subtitle: "寶滿山麓紅葉名所・片山正通設計展望舞台與授與所",
          badges: [{ text: "紅葉名所", tone: "maple" }],
          links: [
            { label: "景點介紹", url: "https://minako.tw/kamadojinjya/" },
            { label: "まほろば号時刻", url: "https://www.city.dazaifu.lg.jp/site/communitybus/46670.html" }
          ],
          description: "以結良緣與絕美紅葉聞名的千年古社，現代極簡大理石與玻璃授與所極具設計美感。",
          etiquetteTip: "社區巴士「まほろば号」單程均一價 ¥100（可刷 Suica/ICOCA 或投百圓硬幣），回程請留意末班下山時刻；若班次不便亦可直接搭計程車往返太宰府站。",
          taxiLinks: [
            { id: "taxi-kamado", label: "計程車卡：去竈門神社" },
            { id: "taxi-dazaifu-sta", label: "計程車卡：回太宰府站" }
          ],
          coords: [33.5333, 130.5517],
          mapQuery: "宝満宮 竈門神社",
          transit: {
            label: "接駁公車指引",
            steps: ["太宰府社區巴士「まほろば号」：宮前（太宰府站前）→ 內山（終點站）"]
          }
        },
        {
          time: "晚餐",
          hourRange: [18, 22],
          period: "夜",
          category: "food",
          title: "八ちゃんラーメン 薬院本店",
          subtitle: "福岡深夜傳奇濃厚豚骨拉麵",
          badges: [{ text: "現金準備", tone: "gold" }],
          tabelog: { score: "3.72", url: "https://tabelog.com/tw/fukuoka/A4001/A400104/40000195/" },
          links: [{ label: "食記介紹", url: "https://eat.hangover.work/tw/fukuoka-hacchan-ramen-late-night-tonkotsu-tw/" }],
          description: "高火力熬煮出脂香醇厚豚骨湯頭，搭配極細麵與酥脆煎餃，是在地老饕推崇的實力派名店。",
          phraseId: "phr-ramen",
          coords: [33.5818, 130.4026],
          mapQuery: "八ちゃんラーメン 薬院本店",
          transit: {
            label: "返程轉乘指引（太宰府 → 藥院）",
            steps: [
              "西鐵太宰府線（往西鐵二日市）：太宰府 → 西鐵二日市車站",
              "西鐵天神大牟田線（往西鐵福岡）：西鐵二日市車站 → 藥院"
            ]
          }
        }
      ]
    },

    {
      day: 4,
      code: "DAY 04",
      date: "12/02",
      isoDate: "2026-12-02",
      weekday: "三",
      weekdayEn: "WED",
      area: "北九州",
      weather: {
        lat: 33.9450,
        lon: 130.9630,
        altLat: 33.8469,
        altLon: 130.7966,
        locationLabel: "門司港・皿倉山",
        icon: "partly",
        condition: "多雲時晴・山頂風涼",
        tempMin: 11,
        tempMax: 16,
        subTempNote: "皿倉山夜景 6°C ～ 9°C（體感約 5°C）",
        rainProb: 10,
        outfit: "發熱衣＋針織衫＋防風大衣／羽絨外套，傍晚登皿倉山看夜景與深夜坐屋台請帶圍巾與手套"
      },
      theme: "小倉名城紅葉・門司港懷舊海峽與皿倉山夜景",
      summary: "搭新幹線快意北上小倉賞楓，午後漫步門司港大正浪漫洋樓群吃燒咖哩，傍晚登皿倉山飽覽百億日圓海峽夜景，深夜回天神吃屋台炒拉麵。",
      highlights: ["紅葉名所", "門司港懷舊", "皿倉山夜景", "天神屋台"],
      railScene: {
        type: "shinkansen",
        color: "#394F66",
        lineName: "山陽新幹線・鹿児島本線",
        from: "博多 08:36",
        to: "小倉・門司港・八幡",
        speedSec: 12
      },
      items: [
        {
          time: "08:36",
          hourRange: [8, 12],
          period: "朝",
          category: "sight",
          title: "勝山公園 ＆ 小倉城",
          subtitle: "北九州代表名城・護城河畔紅葉倒影",
          stampId: "stamp-kokura",
          badges: [{ text: "紅葉名所", tone: "maple" }],
          illustration: {
            src: "./assets/spots/kokura.jpg",
            caption: "小倉城・勝山公園｜唐造白壁天守閣與護城河畔的楓紅銀杏倒影"
          },
          links: [{ label: "景點遊記", url: "https://rita03151111.pixnet.net/blog/posts/13358275968" }],
          description: "新幹線 15 分鐘直抵小倉，漫步勝山公園欣賞唐造天守閣與初冬楓紅、銀杏相映成趣。",
          etiquetteTip: "山陽新幹線「博多 → 小倉」屬 JR 西日本管轄，請購買新幹線自由席乘車券＋特急券進站（不可直接刷日本全國 IC 卡過新幹線閘門）。",
          coords: [33.8845, 130.8742],
          mapQuery: "小倉城 勝山公園",
          transit: {
            label: "去程＆跨站指引（春吉 → 小倉 → 門司港）",
            steps: [
              "地鐵七隈線（往博多）：櫛田神社前 → 博多",
              "08:36｜山陽新幹線（往東京方向）：博多 → 小倉",
              "西鐵公車 27 號前往勝山公園・小倉城",
              "參觀後搭乘 JR 鹿兒島本線（往門司港）：西小倉 → 門司港"
            ]
          }
        },
        {
          time: "午餐",
          hourRange: [12, 13],
          period: "昼",
          category: "food",
          title: "プリンセスピピ門司港",
          subtitle: "Princess Phi Phi・門司港名物焗烤燒咖哩",
          tabelog: { score: "3.43", url: "https://tabelog.com/tw/fukuoka/A4004/A400501/40003136/" },
          links: [{ label: "食記介紹", url: "https://bobbytravel.tw/princess-phi-phi/" }],
          description: "面海懷舊洋樓餐廳，香濃咖哩鋪上起司與半熟蛋窯烤至金黃焦香。",
          coords: [33.9462, 130.9622],
          mapQuery: "プリンセスピピ門司港"
        },
        {
          time: "午後",
          hourRange: [13, 16],
          period: "午後",
          category: "sight",
          title: "門司港懷舊區海峽散策",
          subtitle: "藍翼橋・歷史洋樓群・門司港展望台・榮町銀天街",
          stampId: "stamp-mojiko",
          illustration: {
            src: "./assets/spots/mojiko.jpg",
            caption: "門司港懷舊區｜大正浪漫紅磚洋樓群與關門海峽藍翼橋"
          },
          links: [{ label: "門司港攻略", url: "https://bobbytravel.tw/mojiko/" }],
          description: "依序漫遊開合式行人專用橋「藍翼橋」（每日 10:00–16:00 整點開合）、門司港懷舊洋樓群，登上 31 樓「門司港懷舊展望室」俯瞰關門海峽，再順遊昭和風情「榮町銀天街」。",
          coords: [33.9455, 130.9631],
          mapQuery: "門司港レトロ",
          subSpots: [
            { name: "藍翼橋（ブルーウィングもじ）", note: "整點開合的海峽行人吊橋", mapQuery: "ブルーウィングもじ" },
            { name: "門司港懷舊洋樓群", note: "舊門司三井俱樂部・舊大阪商船", mapQuery: "門司港レトロ" },
            { name: "門司港懷舊展望室", note: "103 公尺高空俯瞰關門大橋與下關", mapQuery: "門司港レトロ展望室" },
            { name: "榮町銀天街", note: "充滿昭和懷舊氛圍的拱廊老街", mapQuery: "栄町銀天街 門司港" }
          ]
        },
        {
          time: "16:45",
          hourRange: [16, 19],
          period: "夕",
          category: "sight",
          title: "皿倉山展望台 ＆ 帆柱自然公園",
          subtitle: "紅葉山林纜車・新日本三大夜景",
          stampId: "stamp-sarakura",
          badges: [{ text: "紅葉名所", tone: "maple" }],
          illustration: {
            src: "./assets/spots/sarakura.jpg",
            caption: "皿倉山纜車與展望台｜乘山林纜車緩緩登頂，俯瞰北九州港灣暮色燈火"
          },
          links: [
            { label: "皿倉山攻略", url: "https://tiyama.net/sarakurayama-cablecar/" },
            { label: "免費接駁巴士", url: "https://www.sarakurayama-cablecar.co.jp/shuttlebus/" },
            { label: "纜車時刻表", url: "https://www.sarakurayama-cablecar.co.jp/timetable/" }
          ],
          description: "趁日落前上山先賞帆柱自然公園楓紅與黃昏海灣，入夜後飽覽被譽為「百億日圓夜景」的北九州港灣燈火。",
          taxiLinks: [
            { id: "taxi-sarakura", label: "計程車卡：去纜車山麓駅" },
            { id: "taxi-yahata-sta", label: "計程車卡：回JR八幡站" }
          ],
          coords: [33.8469, 130.7966],
          mapQuery: "皿倉山展望台",
          transit: {
            label: "上山交通指引（門司港 → 皿倉山）",
            steps: [
              "JR 鹿兒島本線：門司港 → 八幡",
              "16:45｜免費接駁巴士：JR 八幡站 → 皿倉山纜車山麓駅",
              "轉乘皿倉山纜車＋斜行車直達山頂展望台"
            ]
          }
        },
        {
          time: "晚餐",
          hourRange: [20, 23],
          period: "夜",
          category: "food",
          title: "屋台 小金ちゃん",
          subtitle: "天神代表性超人氣屋台・元祖炒拉麵（焼きラーメン）",
          badges: [{ text: "現金必備", tone: "gold" }],
          tabelog: { score: "3.52", url: "https://tabelog.com/tw/fukuoka/A4001/A400103/40000201/" },
          links: [{ label: "食記介紹", url: "https://niigata.tw/kokinchan/" }],
          description: "創立於 1968 年的元祖炒拉麵屋台，鐵板收乾豚骨高湯與秘製多蜜醬汁香氣撲鼻，感受最道地的福岡夜生活。",
          etiquetteTip: "屋台禮儀：先在攤外依序排隊等候招呼入座；建議每人至少點一份餐點或飲品、準備千圓鈔現金結帳，屋台未設洗手間可先於天神站使用。",
          phraseId: "phr-dining",
          coords: [33.5919, 130.3965],
          mapQuery: "小金ちゃん 屋台 天神",
          transit: {
            label: "返程交通指引（皿倉山 → 天神）",
            steps: [
              "免費接駁巴士：山麓駅 → JR 八幡站",
              "JR 鹿兒島本線（往博多）：八幡 → 博多",
              "地鐵機場線（往唐津方向）：博多 → 天神"
            ]
          }
        }
      ]
    },

    {
      day: 5,
      code: "DAY 05",
      date: "12/03",
      isoDate: "2026-12-03",
      weekday: "四",
      weekdayEn: "THU",
      area: "博多",
      weather: {
        lat: 33.5902,
        lon: 130.4017,
        locationLabel: "福岡・博多",
        icon: "cloud",
        condition: "多雲偶有短暫微雨",
        tempMin: 12,
        tempMax: 19,
        feelsNote: "氣溫柔和・運河城與商店街有遮蔽",
        rainProb: 55,
        outfit: "薄長袖＋輕毛衣／大衣＋隨身晴雨摺疊傘（溫度舒適不厚重，方便室內逛街試穿）"
      },
      theme: "下町古社巡禮・明太子法國麵包與水炊鍋饗宴",
      summary: "悠閒走訪博多總鎮守櫛田神社與住吉神社，嚐遍泡沫豚骨拉麵與現烤明太子法國麵包，逛博多運河城後以經典水炊鍋收尾。",
      highlights: ["櫛田神社", "明太子麵包", "博多運河城", "水炊鍋"],
      railScene: {
        type: "commuter",
        color: "#536449",
        lineName: "福岡市地下鉄 七隈線・下町散策",
        from: "春吉・櫛田神社前",
        to: "川端・住吉・キャナルシティ",
        speedSec: 17
      },
      items: [
        {
          time: "上午",
          hourRange: [9, 10],
          period: "朝",
          category: "sight",
          title: "櫛田神社",
          subtitle: "博多總鎮守・巨型裝飾山笠與千年銀杏",
          stampId: "stamp-kushida",
          illustration: {
            src: "./assets/spots/kushida.jpg",
            caption: "櫛田神社｜博多總鎮守朱紅樓門、大提燈與千年金黃銀杏"
          },
          links: [{ label: "景點介紹", url: "https://whokatrina.com/kushida-shrine/" }],
          description: "博多信仰中心，境內全年展示氣勢磅礴的祇園山笠花車，初冬時節夫婦惠比須旁大銀杏金黃耀眼。",
          coords: [33.5930, 130.4106],
          mapQuery: "櫛田神社 博多"
        },
        {
          time: "上午",
          hourRange: [10, 11],
          period: "朝",
          category: "sight",
          title: "川端通商店街",
          subtitle: "緊鄰神社的博多百年下町拱廊街",
          links: [{ label: "商店街介紹", url: "https://minako.tw/kawabata-shopping-arcade/" }],
          description: "全長約 400 公尺的傳統商店街，匯集老字號佛具和菓子鋪與庶民日常風景。",
          coords: [33.5942, 130.4092],
          mapQuery: "上川端商店街"
        },
        {
          time: "午餐",
          hourRange: [11, 13],
          period: "昼",
          category: "food",
          title: "博多元気いっぱい!!",
          subtitle: "泡沫系濃郁純豚骨拉麵｜營業 11:00–20:00",
          badges: [{ text: "現金結帳", tone: "gold" }],
          tabelog: { score: "3.74", url: "https://tabelog.com/tw/fukuoka/A4001/A400106/40000488/" },
          links: [{ label: "食記介紹", url: "https://tenjo.tw/hakatagenkiippai/" }],
          description: "無招牌、門口掛上藍色水桶即代表營業中的傳奇拉麵店，乳白綿密如卡布奇諾的純豚骨湯頭醇厚不膩。",
          etiquetteTip: "進店小抄：店外完全沒有招牌，看到門口掛著「藍色小水桶」就是營業中！上桌建議先喝一口原味濃湯再吃麵，可拍食物照但請勿拍到店員與其他客人。",
          phraseId: "phr-ramen",
          coords: [33.5998, 130.4097],
          mapQuery: "博多元気いっぱい!!"
        },
        {
          time: "午後",
          hourRange: [13, 14],
          period: "午後",
          category: "sight",
          title: "住吉神社",
          subtitle: "日本三大住吉之一・國寶本殿建築「住吉造」",
          links: [{ label: "景點介紹", url: "https://2p4c.tw/world/sumiyoshi-jinja/" }],
          description: "全日本兩千多座住吉神社的起源古社，朱紅本殿與參道古木散發莊嚴沉靜氣息。",
          coords: [33.5858, 130.4139],
          mapQuery: "筑前國一之宮 住吉神社"
        },
        {
          time: "午後",
          hourRange: [14, 15],
          period: "午後",
          category: "shop",
          title: "GLOBAL WORK キャナルシティ博多店",
          subtitle: "日本國內最大級旗艦店（運河城 East Bldg.）",
          description: "寬敞洗練的兩層樓大型概念店，順路前往對街領取預約出爐的明太子麵包。",
          coords: [33.5906, 130.4122],
          mapQuery: "GLOBAL WORK キャナルシティ博多",
          shopGroups: [
            {
              building: "運河城周邊旗艦店",
              shops: [
                { id: "d5-globalwork", name: "GLOBAL WORK", note: "キャナルシティ博多旗艦店", mapQuery: "GLOBAL WORK キャナルシティ博多" }
              ]
            }
          ]
        },
        {
          time: "15:30",
          hourRange: [15, 16],
          period: "午後",
          category: "food",
          title: "THE FULL FULL HAKATA",
          subtitle: "現烤明太子法國麵包專門店",
          badges: [{ text: "LINE 已預約", tone: "olive" }],
          tabelog: { score: "3.59", url: "https://tabelog.com/tw/fukuoka/A4001/A400101/40059101/" },
          links: [{ label: "食記介紹", url: "https://bobbytravel.tw/the-full-full-hakata/" }],
          description: "外酥內軟國產小麥法國麵包夾入滿滿福太郎明太子奶油，出爐熱騰騰香氣迷人。",
          phraseId: "phr-reserve",
          coords: [33.5912, 130.4126],
          mapQuery: "THE FULL FULL HAKATA"
        },
        {
          time: "午後",
          hourRange: [16, 20],
          period: "夕",
          category: "shop",
          title: "博多運河城（Canal City Hakata）",
          subtitle: "Alpen FUKUOKA 運動旗艦 ＆ 無印良品大型店",
          links: [{ label: "商場攻略", url: "https://bobbytravel.tw/canal-city-hakata/" }],
          description: "西日本最大運動用品旗艦店 Alpen FUKUOKA（鎖定 On 跑鞋款式）與劇場型書香無印良品。",
          phraseId: "phr-taxfree",
          coords: [33.5898, 130.4108],
          mapQuery: "キャナルシティ博多",
          shopGroups: [
            {
              building: "博多運河城",
              shops: [
                { id: "d5-alpen", name: "Alpen FUKUOKA", note: "博多運河城・鎖定 On 跑鞋", mapQuery: "Alpen FUKUOKA キャナルシティ博多" },
                { id: "d5-muji", name: "無印良品", note: "博多運河城店", mapQuery: "無印良品 キャナルシティ博多" }
              ]
            }
          ]
        },
        {
          time: "20:15",
          hourRange: [20, 22],
          period: "夜",
          category: "food",
          title: "博多水たき とり田 博多本店",
          subtitle: "九州傳統水炊雞肉鍋名店",
          badges: [{ text: "TableCheck 已預約", tone: "olive" }],
          tabelog: { score: "3.67", url: "https://tabelog.com/tw/fukuoka/A4001/A400102/40037654/" },
          links: [{ label: "食記介紹", url: "https://ffuyue.pixnet.net/blog/posts/14223149103" }],
          description: "全雞與水慢熬出富含膠質的黃金雞白湯，佐特製橙醋與柚子胡椒，最後以濃厚雞湯雜炊完美收尾。",
          phraseId: "phr-reserve",
          coords: [33.5964, 130.4079],
          mapQuery: "博多水たき とり田 博多本店"
        }
      ]
    },

    {
      day: 6,
      code: "DAY 06",
      date: "12/04",
      isoDate: "2026-12-04",
      weekday: "五",
      weekdayEn: "FRI",
      area: "藥院・大濠・春吉",
      weather: {
        lat: 33.5820,
        lon: 130.3950,
        locationLabel: "藥院・大濠公園",
        icon: "partly",
        condition: "多雲時晴・舒適微涼",
        tempMin: 11,
        tempMax: 20,
        feelsNote: "午後散步溫暖・夜間聖誕市集約 12°C",
        rainProb: 30,
        outfit: "質感長版大衣／風衣＋薄針織層次穿搭，晚間逛天神雙聖誕市集可搭配輕圍巾"
      },
      theme: "藥院器皿選物・湖畔公園城跡與頂級燒肉之夜",
      summary: "午間品嚐每日限量職人拉麵，穿梭藥院巷弄拜訪三間生活道具名店，黃昏散步大濠公園與福岡城跡，最終夜享用春吉預約制燒肉。",
      highlights: ["藥院生活雜貨", "大濠公園", "聖誕市集", "春吉燒肉"],
      railScene: {
        type: "commuter",
        color: "#9A7030",
        lineName: "福岡市地下鉄 空港線・イルミネーション",
        from: "薬院・大濠公園",
        to: "天神・春吉",
        speedSec: 16
      },
      items: [
        {
          time: "11:00",
          hourRange: [11, 13],
          period: "昼",
          category: "food",
          title: "麺道 はなもこし",
          subtitle: "藥院排隊職人醬油／雞清湯拉麵｜營業 11:45–13:30",
          badges: [{ text: "現金必備", tone: "gold" }],
          tabelog: { score: "3.68", url: "https://tabelog.com/tw/fukuoka/A4001/A400104/40028964/" },
          links: [{ label: "食記介紹", url: "https://tenjo.tw/mendouhanamokoshi/" }],
          description: "每日僅午間營業且售完即止的獨立拉麵小店，11:00 提前抵達候位，品嚐自家製麵與澄澈層次湯頭。",
          etiquetteTip: "排隊禮儀：店內僅約吧台少數座位，請務必「同行者全員到齊」後再排隊（禁止解壓縮代表排隊），並備妥千圓鈔購買食券。",
          coords: [33.5815, 130.3951],
          mapQuery: "麺道 はなもこし"
        },
        {
          time: "午後",
          hourRange: [13, 15],
          period: "午後",
          category: "shop",
          title: "藥院質感生活雜貨散策",
          subtitle: "器皿道具・設計文具・居家選物",
          description: "福岡最具生活美學氣息的藥院街區，一次造訪三間代表性選物店：",
          coords: [33.5802, 130.3962],
          mapQuery: "B・B・B POTTERS 薬院",
          shopGroups: [
            {
              building: "藥院街區生活雜貨",
              shops: [
                { id: "d6-nonetoosoon", name: "NONE TOO SOON LIFE & OBJECT", note: "藥院・生活雜貨與香氛選品", mapQuery: "NONE TOO SOON LIFE & OBJECT 福岡" },
                { id: "d6-bbbpotters", name: "B・B・B POTTERS", note: "藥院・九州經典日常器皿與廚房道具", mapQuery: "B・B・B POTTERS 福岡" },
                { id: "d6-hightide", name: "Hightide Store Fukuoka", note: "白金／藥院・福岡設計文具品牌直營店", mapQuery: "HIGHTIDE STORE FUKUOKA" }
              ]
            }
          ]
        },
        {
          time: "午後",
          hourRange: [15, 17],
          period: "夕",
          category: "sight",
          title: "大濠公園・舞鶴公園・福岡城跡",
          subtitle: "湖畔浮見堂散步與天守台夕照",
          stampId: "stamp-ohori",
          illustration: {
            src: "./assets/spots/ohori.jpg",
            caption: "大濠公園・浮見堂｜湖心朱紅六角亭與水岸垂柳夕照"
          },
          links: [
            { label: "大濠公園介紹", url: "https://kyushu.letsgojp.com/archives/24084/" },
            { label: "福岡城跡介紹", url: "https://kyushu.letsgojp.com/archives/9885/" }
          ],
          description: "沿大濠公園水岸散步至相連的舞鶴公園與福岡城跡，登上天守台眺望福岡市景與暮色。",
          coords: [33.5861, 130.3764],
          mapQuery: "大濠公園 福岡",
          subSpots: [
            { name: "大濠公園", note: "水岸柳樹步道與浮見堂", mapQuery: "大濠公園" },
            { name: "舞鶴公園", note: "城郭綠地與初冬秋色", mapQuery: "舞鶴公園 福岡" },
            { name: "福岡城跡", note: "石垣遺構與天守台全景展望", mapQuery: "福岡城跡 天守台" }
          ]
        },
        {
          time: "傍晚",
          hourRange: [17, 19],
          period: "夜",
          category: "sight",
          title: "天神雙聖誕市集巡禮",
          subtitle: "TENJIN CHRISTMAS ADVENT ＆ 天神中央公園「光之森林」",
          badges: [{ text: "聖誕市集", tone: "gold" }],
          description: "從大濠公園搭乘地鐵返回天神，串遊市役所廣場「TENJIN CHRISTMAS ADVENT」與天神中央公園「光之森林」燈飾。",
          coords: [33.5903, 130.4017],
          mapQuery: "福岡市役所西側ふれあい広場",
          transit: {
            label: "移動指引（大濠公園 → 天神）",
            steps: ["地鐵機場線（往貝塚方向）：大濠公園 → 天神"]
          },
          subSpots: [
            { name: "TENJIN CHRISTMAS ADVENT", note: "福岡市役所西側廣場聖誕市集", mapQuery: "福岡市役所西側ふれあい広場" },
            { name: "天神中央公園「光之森林」", note: "公園樹海燈飾與聖誕裝置", mapQuery: "天神中央公園 福岡" }
          ]
        },
        {
          time: "20:00",
          hourRange: [20, 22],
          period: "夜",
          category: "food",
          title: "焼肉すどう 春吉",
          subtitle: "九州頂級黑毛和牛・專人桌邊代烤",
          badges: [{ text: "Tabelog 已預約", tone: "maple" }],
          tabelog: { score: "3.93", url: "https://tabelog.com/tw/fukuoka/A4001/A400103/40043061/" },
          links: [{ label: "食記介紹", url: "https://choosychou.com/yakiniku-sudo-haruyoshi-fukuoka-review/" }],
          description: "入選 Tabelog 百名店的福岡頂級燒肉代表，由職人精準掌控每一部位火候，為旅程最後一晚獻上極致饗宴（餐後步行數分鐘即返抵飯店）。",
          etiquetteTip: "預約制餐廳請準時於 20:00 前抵達，避免噴灑濃烈香水以品嚐和牛原香。",
          phraseId: "phr-reserve",
          coords: [33.5894, 130.4052],
          mapQuery: "焼肉すどう 春吉"
        }
      ]
    },

    {
      day: 7,
      code: "DAY 07",
      date: "12/05",
      isoDate: "2026-12-05",
      weekday: "六",
      weekdayEn: "SAT",
      area: "賦歸",
      weather: {
        lat: 33.5859,
        lon: 130.4507,
        locationLabel: "福岡機場",
        icon: "rain",
        condition: "陰偶有短暫雨",
        tempMin: 11,
        tempMax: 18,
        feelsNote: "厚羽絨可裝箱託運・輕裝登機",
        rainProb: 60,
        outfit: "寬鬆舒適長袖＋輕便防風外套＋隨身摺疊傘，厚重冬衣與圍巾可先收進行李箱託運"
      },
      theme: "晨間整裝・滿載回憶返抵台灣",
      summary: "悠閒整理六晚戰利品並辦理退房，前往離市區僅 15 分鐘車程的福岡機場，搭乘午間班機平安返家。",
      highlights: ["福岡機場", "午班機賦歸"],
      railScene: {
        type: "commuter",
        color: "#394F66",
        lineName: "福岡空港連絡線",
        from: "春吉・博多",
        to: "福岡空港 ✈ TPE",
        speedSec: 16
      },
      items: [
        {
          time: "09:30",
          hourRange: [9, 11],
          period: "朝",
          category: "hotel",
          title: "辦理退房・前往福岡國際機場",
          subtitle: "The OneFive Villa Fukuoka（11:00 前退房）",
          description: "確認護照、免稅密封袋（液體須託運）與行動電源（須手提上機），搭乘計程車或地鐵前往福岡機場國際線航廈。",
          taxiLinks: [{ id: "taxi-fuk-intl", label: "計程車卡：福岡機場國際線" }],
          coords: [33.5906, 130.4063],
          mapQuery: "The OneFive Villa Fukuoka"
        },
        {
          time: "12:15",
          hourRange: [12, 13],
          period: "昼",
          category: "flight",
          title: "長榮航空 BR105｜福岡 FUK → 桃園 TPE",
          subtitle: "福岡國際機場出發・13:50 抵達桃園機場第二航廈",
          description: "候機室可做最後伴手禮補貨，帶著滿滿初冬楓紅與美食記憶平安返台。",
          taxiLinks: [{ id: "taxi-fuk-intl", label: "計程車卡：福岡機場國際線" }],
          coords: [33.5859, 130.4442],
          mapQuery: "福岡空港 国際線ターミナル"
        },
        {
          time: "13:50",
          hourRange: [13, 16],
          period: "午後",
          category: "transit",
          title: "抵達桃園國際機場第二航廈",
          subtitle: "專車機場接送返家",
          description: "領取託運行李出關後，搭乘預約接送專車舒適返家。"
        }
      ]
    }
  ]
};
