// 福岡・九州 初冬七日旅帖 — 手繪風散策絵地図引擎 (Zero API Key / 100% Vector & Offline Ready)
(function () {
  "use strict";

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Reusable mini architectural & botanical motifs for Ezu maps
  const MOTIFS = {
    torii: (x, y, s = 1) => `
      <g transform="translate(${x},${y}) scale(${s})" stroke="#A64638" stroke-width="1.5" fill="none" stroke-linecap="round">
        <path d="M-9 -7 Q0 -9.5 9 -7" stroke-width="2"/>
        <line x1="-7" y1="-3.5" x2="7" y2="-3.5"/>
        <line x1="-5" y1="-7" x2="-5" y2="5"/>
        <line x1="5" y1="-7" x2="5" y2="5"/>
      </g>`,
    mapleTree: (x, y, s = 1) => `
      <g transform="translate(${x},${y}) scale(${s})">
        <circle cx="-4" cy="-3" r="5.5" fill="#C96453" opacity="0.55"/>
        <circle cx="4" cy="-2" r="5" fill="#D4884A" opacity="0.52"/>
        <circle cx="0" cy="-6" r="5.5" fill="#A64638" opacity="0.58"/>
        <line x1="0" y1="-2" x2="0" y2="6" stroke="#6E5849" stroke-width="1.2"/>
      </g>`,
    ginkgoTree: (x, y, s = 1) => `
      <g transform="translate(${x},${y}) scale(${s})">
        <ellipse cx="0" cy="-5" rx="6" ry="7.5" fill="#D9A84E" opacity="0.65"/>
        <circle cx="-4" cy="-2" r="4" fill="#C9963B" opacity="0.55"/>
        <line x1="0" y1="0" x2="0" y2="7" stroke="#6E5849" stroke-width="1.2"/>
      </g>`,
    xmasTree: (x, y, s = 1) => `
      <g transform="translate(${x},${y}) scale(${s})">
        <polygon points="0,-11 -6,-2 6,-2" fill="#536449" opacity="0.72"/>
        <polygon points="0,-6 -8,4 8,4" fill="#536449" opacity="0.82"/>
        <circle cx="0" cy="-12" r="2" fill="#E3AD46"/>
        <circle cx="-2.5" cy="-1" r="1.1" fill="#F6D889"/>
        <circle cx="3" cy="1.5" r="1.1" fill="#F6D889"/>
      </g>`,
    castle: (x, y, s = 1) => `
      <g transform="translate(${x},${y}) scale(${s})" stroke="#3E3C38" stroke-width="1.1" fill="#FAF7F0">
        <polygon points="-9,6 -6,-1 6,-1 9,6" fill="#D8D1C3"/>
        <rect x="-6" y="-6" width="12" height="5"/>
        <path d="M-8 -6 L0 -10 L8 -6 Z" fill="#52565B"/>
        <rect x="-4" y="-11" width="8" height="4"/>
        <path d="M-6 -11 L0 -15 L6 -11 Z" fill="#52565B"/>
      </g>`,
    compass: (x, y) => `
      <g transform="translate(${x},${y})" opacity="0.62">
        <circle cx="0" cy="0" r="14" fill="none" stroke="#9A9386" stroke-width="0.8" stroke-dasharray="2,2"/>
        <polygon points="0,-12 -3,0 0,-2 3,0" fill="#A64638"/>
        <polygon points="0,12 -2.5,0 0,2 2.5,0" fill="#9A9386"/>
        <text x="0" y="-15" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#7D776C">N</text>
      </g>`
  };

  // Geographic illustrated scenes for Day 1 – Day 7 (600 x 350 artboard)
  const DAY_SCENES = {
    1: {
      subtitle: "天神・春吉・中洲 河畔散策繪圖",
      bgSvg: `
        <!-- Hakata Bay top wash -->
        <path d="M0 0 H600 V32 Q450 44 320 28 T0 36 Z" class="ezu-water" filter="url(#ezuSketch)"/>
        <text x="68" y="20" class="ezu-geo-label">博多湾</text>
        <!-- Nakagawa & Hakata River (Nakasu Island) -->
        <path d="M382 28 Q392 120 385 215 Q380 290 368 350 L398 350 Q408 280 412 210 Q428 135 415 28 Z" class="ezu-water" filter="url(#ezuSketch)"/>
        <path d="M412 60 Q442 115 432 185 L410 185" fill="none" stroke="#B6C9D8" stroke-width="8" opacity="0.65"/>
        <!-- Yakuin Shinkawa -->
        <path d="M240 350 Q285 305 382 272" fill="none" stroke="#C3D4E0" stroke-width="6" opacity="0.6"/>
        <!-- Haruyoshi Bridge -->
        <line x1="366" y1="208" x2="418" y2="208" stroke="#B89B72" stroke-width="4" stroke-linecap="round"/>
        <!-- Kego Park green wash -->
        <ellipse cx="192" cy="186" rx="44" ry="32" class="ezu-park" filter="url(#ezuSketch)"/>
        <!-- Tenjin Underground Arcade dashed spine -->
        <rect x="216" y="84" width="14" height="122" rx="6" fill="#E8E1D3" stroke="#ABA292" stroke-width="1" stroke-dasharray="3,3"/>
        <text x="208" y="148" text-anchor="end" class="ezu-geo-label">天神地下街</text>
        <text x="401" y="254" class="ezu-geo-label" transform="rotate(86 401 254)">那珂川</text>
        <!-- Airport corner vignette -->
        <path d="M475 275 Q520 265 585 280 L585 338 L475 338 Z" class="ezu-park" opacity="0.45"/>
        <line x1="495" y1="322" x2="572" y2="294" stroke="#ABA292" stroke-width="3" stroke-dasharray="6,4"/>
        ${MOTIFS.torii(170, 174, 0.9)}
        ${MOTIFS.mapleTree(162, 196, 0.85)}
        ${MOTIFS.mapleTree(212, 198, 0.75)}
        ${MOTIFS.compass(558, 62)}
      `,
      routePath: "M 532 304 Q 465 268 366 222 L 252 228 L 190 182 L 224 112 Q 268 185 298 268 Q 365 215 424 134",
      pins: [
        { itemIdx: 1, num: 1, x: 532, y: 304, label: "福岡空港", lx: -10, ly: -14, anchor: "end" },
        { itemIdx: 2, num: 2, x: 366, y: 222, label: "The OneFive Villa", lx: 13, ly: 4, anchor: "start" },
        { itemIdx: 3, num: 3, x: 252, y: 228, label: "麺や 兼虎", lx: -12, ly: 14, anchor: "end" },
        { itemIdx: 4, num: 4, x: 190, y: 182, label: "警固神社", lx: -13, ly: 4, anchor: "end" },
        { itemIdx: 5, num: 5, x: 224, y: 112, label: "天神商圈", lx: 13, ly: 4, anchor: "start" },
        { itemIdx: 6, num: 6, x: 298, y: 268, label: "やきとり 六三四", lx: 0, ly: 20, anchor: "middle" },
        { itemIdx: 7, num: 7, x: 424, y: 134, label: "中洲超市補給", lx: 13, ly: 4, anchor: "start" }
      ]
    },

    2: {
      subtitle: "博多 ⇄ 高千穗峽・阿蘇草千里 山間繪圖",
      bgSvg: `
        <!-- Hakata Bay corner -->
        <path d="M0 0 H210 Q180 42 110 48 T0 64 Z" class="ezu-water" filter="url(#ezuSketch)"/>
        <!-- Central Kyushu Mountain Ridges -->
        <path d="M210 155 Q265 98 320 155 T430 148" fill="none" stroke="#C5BDAE" stroke-width="1.5"/>
        <path d="M255 188 Q315 118 368 188" class="ezu-park" filter="url(#ezuSketch)"/>
        <!-- Mt. Aso Volcanic Smoke -->
        <path d="M322 132 Q332 106 348 96 Q362 88 358 74" fill="none" stroke="#B8B2A6" stroke-width="4" stroke-linecap="round" opacity="0.45"/>
        <ellipse cx="292" cy="204" rx="28" ry="11" class="ezu-water"/>
        <text x="336" y="150" class="ezu-geo-label">阿蘇中岳</text>
        <!-- Takachiho Gorge Canyon & Waterfall -->
        <path d="M418 238 L442 315 L468 315 L492 238" fill="none" stroke="#8C8375" stroke-width="2"/>
        <path d="M442 246 Q455 282 452 318" fill="none" stroke="#8FB0C4" stroke-width="7" stroke-linecap="round"/>
        <line x1="462" y1="252" x2="457" y2="282" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
        ${MOTIFS.mapleTree(426, 256, 0.9)}
        ${MOTIFS.mapleTree(486, 262, 0.85)}
        ${MOTIFS.xmasTree(74, 84, 0.9)}
        ${MOTIFS.compass(552, 58)}
      `,
      routePath: "M 146 86 Q 290 250 455 282 Q 385 245 292 202 Q 210 165 132 132 L 204 122 L 96 76",
      pins: [
        { itemIdx: 0, num: 1, x: 146, y: 86, label: "07:45 博多筑紫口集合", lx: 13, ly: -4, anchor: "start" },
        { itemIdx: 1, num: 2, x: 455, y: 282, label: "11:00 高千穗峽・划船", lx: 0, ly: 22, anchor: "middle" },
        { itemIdx: 2, num: 3, x: 292, y: 202, label: "14:30 阿蘇・草千里", lx: -13, ly: 5, anchor: "end" },
        { itemIdx: 3, num: 4, x: 132, y: 132, label: "18:30 返回博多駅", lx: -12, ly: 14, anchor: "end" },
        { itemIdx: 4, num: 5, x: 204, y: 122, label: "和牛蓋飯 武蔵", lx: 13, ly: 5, anchor: "start" },
        { itemIdx: 5, num: 6, x: 96, y: 76, label: "光の街・博多市集", lx: 0, ly: -15, anchor: "middle" }
      ]
    },

    3: {
      subtitle: "天神 → 秋月城跡 → 太宰府・竈門神社 鐵道繪圖",
      bgSvg: `
        <!-- Homanzan & Koshozan Mountains -->
        <path d="M415 98 Q475 34 535 98 Z" class="ezu-park" filter="url(#ezuSketch)"/>
        <text x="475" y="54" text-anchor="middle" class="ezu-geo-label">宝満山</text>
        <path d="M435 288 Q505 215 572 288 Z" class="ezu-park" filter="url(#ezuSketch)"/>
        <text x="536" y="246" text-anchor="middle" class="ezu-geo-label">古処山・秋月</text>
        <!-- Nishitetsu Railway Spine -->
        <path d="M84 72 L122 118 L238 192 L268 258" fill="none" stroke="#ABA292" stroke-width="2.2" stroke-dasharray="4,3"/>
        <text x="78" y="62" class="ezu-geo-label">西鉄福岡(天神)</text>
        <text x="224" y="198" text-anchor="end" class="ezu-geo-label">二日市</text>
        <text x="256" y="268" text-anchor="end" class="ezu-geo-label">小郡</text>
        <!-- Amagi Railway Branch -->
        <path d="M268 258 Q355 272 415 274" fill="none" stroke="#9A7030" stroke-width="2" stroke-dasharray="3,3"/>
        <text x="352" y="286" text-anchor="middle" class="ezu-geo-label">甘木鉄道</text>
        <!-- Shinji Pond at Dazaifu -->
        <ellipse cx="385" cy="142" rx="22" ry="10" class="ezu-water"/>
        ${MOTIFS.torii(396, 120, 0.85)}
        ${MOTIFS.torii(478, 72, 0.8)}
        ${MOTIFS.mapleTree(518, 272, 0.95)}
        ${MOTIFS.mapleTree(466, 282, 0.85)}
        ${MOTIFS.mapleTree(498, 86, 0.8)}
        ${MOTIFS.compass(86, 288)}
      `,
      routePath: "M 88 74 Q 245 255 488 276 Q 375 245 308 178 L 350 154 L 392 128 L 472 86 Q 290 145 122 118",
      pins: [
        { itemIdx: 0, num: 1, x: 488, y: 276, label: "07:07 秋月城跡・黑門", lx: 0, ly: 21, anchor: "middle" },
        { itemIdx: 1, num: 2, x: 308, y: 178, label: "BEAMS JAPAN 太宰府", lx: -12, ly: 4, anchor: "end" },
        { itemIdx: 2, num: 3, x: 350, y: 154, label: "表參道午餐・梅枝餅", lx: -12, ly: -6, anchor: "end" },
        { itemIdx: 3, num: 4, x: 392, y: 128, label: "太宰府天滿宮", lx: 13, ly: 5, anchor: "start" },
        { itemIdx: 4, num: 5, x: 472, y: 86, label: "寶滿宮竈門神社", lx: 12, ly: 4, anchor: "start" },
        { itemIdx: 5, num: 6, x: 122, y: 118, label: "藥院 八ちゃんラーメン", lx: 13, ly: 4, anchor: "start" }
      ]
    },

    4: {
      subtitle: "博多 → 小倉・門司港關門海峽・皿倉山夜景 繪圖",
      bgSvg: `
        <!-- Kanmon Strait & Sea Wash -->
        <path d="M0 0 H600 V155 Q530 132 495 92 Q455 128 365 135 Q245 142 150 198 Q75 235 0 245 Z" class="ezu-water" filter="url(#ezuSketch)"/>
        <!-- Honshu Shimonoseki across the strait -->
        <path d="M425 0 H600 V64 Q515 72 465 48 T425 0 Z" fill="#EAE4D7" stroke="#C5BDAE" stroke-width="1"/>
        <text x="528" y="34" text-anchor="middle" class="ezu-geo-label">本州・下関</text>
        <text x="415" y="92" text-anchor="end" class="ezu-geo-label">関門海峡</text>
        <!-- Kanmon Bridge -->
        <path d="M476 54 L492 84" stroke="#7D8B99" stroke-width="2.5"/>
        <!-- Sanyo Shinkansen Track -->
        <path d="M98 286 Q215 245 368 178" fill="none" stroke="#394F66" stroke-width="2" stroke-dasharray="6,4" opacity="0.55"/>
        <text x="192" y="264" class="ezu-geo-label" transform="rotate(-21 192 264)">山陽新幹線 15分</text>
        <!-- Mt. Sarakura Peak & Cable Car -->
        <path d="M198 242 Q258 158 318 242 Z" class="ezu-park" filter="url(#ezuSketch)"/>
        <line x1="236" y1="234" x2="258" y2="204" stroke="#9A7030" stroke-width="1.6" stroke-dasharray="2,2"/>
        <circle cx="248" cy="176" r="1.6" fill="#E3AD46"/>
        <circle cx="268" cy="172" r="1.4" fill="#E3AD46"/>
        ${MOTIFS.castle(354, 168, 0.85)}
        ${MOTIFS.mapleTree(394, 184, 0.8)}
        ${MOTIFS.mapleTree(282, 224, 0.8)}
        ${MOTIFS.compass(546, 294)}
      `,
      routePath: "M 98 286 Q 235 220 372 178 L 452 122 L 490 92 Q 375 155 258 208 Q 180 255 104 288",
      pins: [
        { itemIdx: 0, num: 1, x: 372, y: 178, label: "08:36 勝山公園・小倉城", lx: 13, ly: 8, anchor: "start" },
        { itemIdx: 1, num: 2, x: 452, y: 122, label: "燒咖哩 プリンセスピピ", lx: 13, ly: 6, anchor: "start" },
        { itemIdx: 2, num: 3, x: 490, y: 92, label: "門司港懷舊・藍翼橋", lx: 12, ly: -6, anchor: "start" },
        { itemIdx: 3, num: 4, x: 258, y: 208, label: "16:45 皿倉山夜景", lx: 0, ly: 22, anchor: "middle" },
        { itemIdx: 4, num: 5, x: 104, y: 288, label: "天神 屋台 小金ちゃん", lx: 13, ly: 6, anchor: "start" }
      ]
    },

    5: {
      subtitle: "博多總鎮守・川端下町・博多運河城 散策繪圖",
      bgSvg: `
        <!-- Nakagawa & Hakata River -->
        <path d="M138 0 Q154 140 146 350 L176 350 Q186 150 172 0 Z" class="ezu-water" filter="url(#ezuSketch)"/>
        <path d="M172 35 Q204 115 192 215 L174 215" fill="none" stroke="#C1D3E0" stroke-width="9" opacity="0.65"/>
        <text x="158" y="278" class="ezu-geo-label" transform="rotate(88 158 278)">那珂川</text>
        <!-- Kawabata Shopping Arcade -->
        <rect x="234" y="108" width="16" height="78" rx="5" fill="#E8E1D3" stroke="#ABA292" stroke-width="1"/>
        <!-- Canal City Curved Architecture -->
        <path d="M248 212 Q268 242 252 272 L286 272 Q302 242 282 212 Z" fill="#EFE4DC" stroke="#C9968B" stroke-width="1.2"/>
        <!-- Sumiyoshi Sacred Grove -->
        <ellipse cx="348" cy="306" rx="42" ry="24" class="ezu-park" filter="url(#ezuSketch)"/>
        ${MOTIFS.torii(312, 162, 0.88)}
        ${MOTIFS.ginkgoTree(328, 164, 0.9)}
        ${MOTIFS.torii(324, 304, 0.85)}
        ${MOTIFS.compass(548, 62)}
      `,
      routePath: "M 296 168 L 244 134 L 346 66 L 348 306 L 332 234 L 382 204 L 274 236 L 210 92",
      pins: [
        { itemIdx: 0, num: 1, x: 296, y: 168, label: "櫛田神社", lx: 13, ly: 4, anchor: "start" },
        { itemIdx: 1, num: 2, x: 244, y: 134, label: "川端通商店街", lx: -13, ly: 4, anchor: "end" },
        { itemIdx: 2, num: 3, x: 346, y: 66, label: "博多元気いっぱい!!", lx: 13, ly: 4, anchor: "start" },
        { itemIdx: 3, num: 4, x: 348, y: 306, label: "住吉神社", lx: 13, ly: 4, anchor: "start" },
        { itemIdx: 4, num: 5, x: 332, y: 234, label: "GLOBAL WORK", lx: 13, ly: 6, anchor: "start" },
        { itemIdx: 5, num: 6, x: 382, y: 204, label: "15:30 THE FULL FULL", lx: 13, ly: 4, anchor: "start" },
        { itemIdx: 6, num: 7, x: 274, y: 236, label: "博多運河城", lx: -13, ly: 4, anchor: "end" },
        { itemIdx: 7, num: 8, x: 210, y: 92, label: "20:15 とり田 本店", lx: -12, ly: -6, anchor: "end" }
      ]
    },

    6: {
      subtitle: "藥院器皿選物・大濠公園湖畔・天神光之森林・春吉 繪圖",
      bgSvg: `
        <!-- Ohori Park Lake & Ukimido Island -->
        <ellipse cx="128" cy="148" rx="52" ry="74" class="ezu-water" filter="url(#ezuSketch)"/>
        <ellipse cx="128" cy="148" rx="9" ry="26" class="ezu-park"/>
        <line x1="94" y1="148" x2="162" y2="148" stroke="#B89B72" stroke-width="2.2"/>
        <!-- Maizuru Park & Fukuoka Castle Ruins -->
        <ellipse cx="198" cy="108" rx="38" ry="28" class="ezu-park" filter="url(#ezuSketch)"/>
        ${MOTIFS.castle(198, 104, 0.78)}
        <!-- Nakagawa River on East -->
        <path d="M472 0 Q482 165 468 350 L494 350 Q506 165 496 0 Z" class="ezu-water" filter="url(#ezuSketch)"/>
        <text x="485" y="280" class="ezu-geo-label" transform="rotate(88 485 280)">那珂川・春吉</text>
        <!-- Subway Airport Line -->
        <path d="M128 82 H390" fill="none" stroke="#394F66" stroke-width="1.6" stroke-dasharray="4,4" opacity="0.45"/>
        <text x="265" y="74" text-anchor="middle" class="ezu-geo-label">地下鉄空港線</text>
        ${MOTIFS.xmasTree(362, 132, 0.85)}
        ${MOTIFS.xmasTree(402, 138, 0.78)}
        ${MOTIFS.mapleTree(166, 178, 0.8)}
        ${MOTIFS.compass(548, 62)}
      `,
      routePath: "M 258 292 L 326 266 Q 215 235 128 148 Q 255 115 380 146 L 444 216",
      pins: [
        { itemIdx: 0, num: 1, x: 258, y: 292, label: "11:00 麺道 はなもこし", lx: -12, ly: 6, anchor: "end" },
        { itemIdx: 1, num: 2, x: 326, y: 266, label: "藥院質感生活雜貨三店", lx: 13, ly: 5, anchor: "start" },
        { itemIdx: 2, num: 3, x: 128, y: 148, label: "大濠公園・福岡城跡", lx: 0, ly: 22, anchor: "middle" },
        { itemIdx: 3, num: 4, x: 380, y: 146, label: "天神雙聖誕市集", lx: 0, ly: -15, anchor: "middle" },
        { itemIdx: 4, num: 5, x: 444, y: 216, label: "20:00 焼肉すどう 春吉", lx: -12, ly: 5, anchor: "end" }
      ]
    },

    7: {
      subtitle: "春吉河畔 → 福岡國際機場 ✈ 平安賦歸繪圖",
      bgSvg: `
        <!-- Sea & Sky Flight Horizon -->
        <path d="M0 225 Q180 205 340 248 T600 265 V350 H0 Z" class="ezu-water" filter="url(#ezuSketch)"/>
        <!-- Nakagawa River -->
        <path d="M188 40 Q196 135 186 222" fill="none" stroke="#C1D3E0" stroke-width="10" opacity="0.65"/>
        <!-- Fukuoka Airport Runway -->
        <rect x="415" y="138" width="96" height="44" rx="8" class="ezu-park" opacity="0.6"/>
        <line x1="428" y1="170" x2="498" y2="148" stroke="#ABA292" stroke-width="3" stroke-dasharray="6,4"/>
        <!-- Airplane silhouette along return arc -->
        <g transform="translate(285, 236) rotate(158)" fill="#394F66" opacity="0.8">
          <path d="M-8,0 L8,0 M2,-7 L-2,0 L2,7 M-6,-3 L-8,0 L-6,3" stroke="#394F66" stroke-width="2" stroke-linecap="round"/>
        </g>
        <text x="295" y="266" text-anchor="middle" class="ezu-geo-label">EVA Air BR105</text>
        ${MOTIFS.mapleTree(145, 134, 0.85)}
        ${MOTIFS.compass(546, 62)}
      `,
      routePath: "M 168 146 Q 310 125 452 158 Q 315 268 132 296",
      pins: [
        { itemIdx: 0, num: 1, x: 168, y: 146, label: "09:30 春吉退房出發", lx: 0, ly: -15, anchor: "middle" },
        { itemIdx: 1, num: 2, x: 452, y: 158, label: "12:15 福岡機場 BR105", lx: 0, ly: -15, anchor: "middle" },
        { itemIdx: 2, num: 3, x: 132, y: 296, label: "13:50 抵達桃園 T2 返家", lx: 14, ly: 5, anchor: "start" }
      ]
    }
  };

  function renderDayIllustratedMap(dayObj, selectedPinIdx) {
    const scene = DAY_SCENES[dayObj.day] || DAY_SCENES[1];
    const activePin =
      scene.pins[selectedPinIdx] !== undefined ? scene.pins[selectedPinIdx] : scene.pins[0];
    const matchedItem = dayObj.items[activePin.itemIdx] || dayObj.items[0];

    const pinsSvg = scene.pins
      .map((p, idx) => {
        const isSel = idx === selectedPinIdx;
        const item = dayObj.items[p.itemIdx] || {};
        const catCol =
          item.category === "food"
            ? "#9A7030"
            : item.category === "shop"
            ? "#536449"
            : item.category === "transit" || item.category === "flight"
            ? "#394F66"
            : "#A64638";

        return `
          <g class="ezu-pin-group ${isSel ? "is-selected" : ""}" data-ezu-pin="${idx}" role="button" tabindex="0" aria-label="站點 ${p.num}：${esc(p.label)}">
            ${
              isSel
                ? `<circle class="ezu-pin-pulse" cx="${p.x}" cy="${p.y}" r="18" fill="none" stroke="${catCol}" stroke-width="1.5"/>`
                : ""
            }
            <circle cx="${p.x}" cy="${p.y}" r="${isSel ? 12.5 : 10.5}" fill="${isSel ? catCol : "#FAF7F0"}" stroke="${catCol}" stroke-width="2"/>
            <text x="${p.x}" y="${p.y + 3.8}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="${isSel ? "#FFFFFF" : catCol}">${p.num}</text>
            <g transform="translate(${p.x + p.lx}, ${p.y + p.ly})">
              <text text-anchor="${p.anchor}" class="ezu-pin-label ${isSel ? "is-selected" : ""}">${esc(p.label)}</text>
            </g>
          </g>
        `;
      })
      .join("");

    const mapQueryUrl = matchedItem && matchedItem.mapQuery
      ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(matchedItem.mapQuery)
      : "";

    return `
      <div class="ezu-card">
        <div class="ezu-card-hd">
          <div>
            <span class="ezu-kicker">ILLUSTRATED ROUTE MAP｜旅の絵地図</span>
            <h3 class="ezu-title">${esc(scene.subtitle)}</h3>
          </div>
          <span class="ezu-hint">點擊編號預覽站點</span>
        </div>

        <div class="ezu-svg-wrap">
          <svg class="ezu-svg" viewBox="0 0 600 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(scene.subtitle)}">
            <defs>
              <filter id="ezuSketch" x="-5%" y="-5%" width="110%" height="110%">
                <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" result="noise"/>
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G"/>
              </filter>
            </defs>

            <!-- Washi Canvas Base -->
            <rect x="0" y="0" width="600" height="350" class="ezu-bg"/>
            <!-- Subtle Editorial Inner Hairline Border -->
            <rect x="8" y="8" width="584" height="334" rx="8" fill="none" class="ezu-frame-line" stroke-width="0.9"/>

            <!-- Regional Hand-Crafted Backdrop -->
            ${scene.bgSvg}

            <!-- Animated Route Path -->
            <path d="${scene.routePath}" class="ezu-route-shadow" fill="none"/>
            <path d="${scene.routePath}" class="ezu-route-line" fill="none"/>

            <!-- Clickable Numbered Pins -->
            ${pinsSvg}
          </svg>
        </div>

        <!-- Interactive Selected Stop Inspector Bar -->
        <div class="ezu-inspector">
          <div class="ezu-insp-info">
            <span class="ezu-insp-badge">站點 ${activePin.num} · ${esc(matchedItem.time || "")}</span>
            <strong class="ezu-insp-title">${esc(matchedItem.title || activePin.label)}</strong>
            ${matchedItem.subtitle ? `<span class="ezu-insp-sub">${esc(matchedItem.subtitle)}</span>` : ""}
          </div>
          <div class="ezu-insp-actions">
            <button class="action-btn" data-scroll-item="${activePin.itemIdx}" type="button">看介紹 ↓</button>
            ${
              mapQueryUrl
                ? `<a class="action-btn btn-map" href="${mapQueryUrl}" target="_blank" rel="noopener">Google Maps ↗</a>`
                : ""
            }
          </div>
        </div>
      </div>
    `;
  }

  // Kyushu 7-Day Regional Watercolor Map Overlay (aligned to kyushu-overview-map.jpg landmarks)
  const KYUSHU_REGION_PINS = [
    { day: 1, xPct: 23, yPct: 53, code: "D1·D5·D6", name: "福岡市區" },
    { day: 3, xPct: 56, yPct: 39, code: "D3", name: "太宰府・秋月" },
    { day: 4, xPct: 75, yPct: 26, code: "D4", name: "北九州・門司港" },
    { day: 2, xPct: 50, yPct: 76, code: "D2 午後", name: "阿蘇・草千里" },
    { day: 2, xPct: 82, yPct: 76, code: "D2 昼", name: "高千穗峽" }
  ];

  function renderKyushuOverviewMap() {
    const pinsHtml = KYUSHU_REGION_PINS.map(
      (rp) => `
        <button class="kyushu-map-pin" style="left:${rp.xPct}%;top:${rp.yPct}%" data-jump-day="${rp.day}" type="button">
          <span class="kmp-dot"></span>
          <span class="kmp-card">
            <span class="kmp-code">${esc(rp.code)}</span>
            <span class="kmp-name">${esc(rp.name)}</span>
          </span>
        </button>
      `
    ).join("");

    return `
      <div class="kyushu-overview-map-card">
        <div class="ezu-card-hd">
          <div>
            <span class="ezu-kicker">KYUSHU PICTORIAL MAP｜九州旅路全圖</span>
            <h3 class="ezu-title">福岡・北九州・太宰府・阿蘇・高千穗 位置總覽</h3>
          </div>
          <span class="ezu-hint">點擊區域跳至該日行程</span>
        </div>
        <div class="kyushu-map-stage">
          <img src="./assets/kyushu-overview-map.jpg" alt="九州初冬水墨淡彩手繪全覽地圖" class="kyushu-map-img" />
          ${pinsHtml}
        </div>
      </div>
    `;
  }

  window.ILLUSTRATED_MAPS = {
    renderDayIllustratedMap,
    renderKyushuOverviewMap
  };
})();
