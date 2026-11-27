(function () {
  "use strict";

  const DATA = window.TRIP_DATA;
  const STORAGE_KEY_CHECKS = "fukuoka2026_shop_checks_v1";
  const STORAGE_KEY_CUSTOM = "fukuoka2026_shop_custom_v1";
  const STORAGE_KEY_PACKING = "fukuoka2026_packing_v1";
  const STORAGE_KEY_STAMPS = "fukuoka2026_stamps_v1";
  const STORAGE_KEY_MOTION = "fukuoka2026_motion_v1";
  const STORAGE_KEY_THEME = "fukuoka2026_theme_v1";
  const STORAGE_KEY_RATE = "fukuoka2026_jpy_rate_v1";

  const CATEGORY_LABELS = {
    sight: { text: "景點", cls: "cat-sight" },
    food: { text: "食事", cls: "cat-food" },
    shop: { text: "買物", cls: "cat-shop" },
    transit: { text: "交通", cls: "cat-transit" },
    flight: { text: "航班", cls: "cat-flight" },
    hotel: { text: "宿泊", cls: "cat-hotel" }
  };

  let state = {
    activeView: "itinerary",
    activeDay: 1,
    selectedMapPinIdx: 0,
    shopFilter: "all",
    activePhraseId: "phr-taxi",
    activeTaxiDestId: "taxi-hotel",
    jpyAmount: 10000,
    jpyRate: loadJSON(STORAGE_KEY_RATE, 0.215),
    rateNote: "預設匯率（連線更新中...）",
    motionEnabled: loadJSON(STORAGE_KEY_MOTION, true),
    nightMode: loadJSON(STORAGE_KEY_THEME, false),
    liveWeatherStatus: "預報基準：2026/11/27 氣象資料（連線更新中...）",
    checkedMap: loadJSON(STORAGE_KEY_CHECKS, {}),
    customShops: loadJSON(STORAGE_KEY_CUSTOM, []),
    packingMap: loadJSON(STORAGE_KEY_PACKING, {}),
    stampMap: loadJSON(STORAGE_KEY_STAMPS, {})
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildMapsUrl(query) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
  }

  /* ========================================================================
     Time-Aware Trip Companion (Countdown / Auto-Today / Current Slot)
     ======================================================================== */
  function getJapanNowParts() {
    try {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Tokyo",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        hour12: false
      });
      const parts = {};
      fmt.formatToParts(now).forEach((p) => {
        parts[p.type] = p.value;
      });
      return {
        isoDate: `${parts.year}-${parts.month}-${parts.day}`,
        hour: Number(parts.hour)
      };
    } catch (_) {
      const d = new Date();
      return {
        isoDate: d.toISOString().slice(0, 10),
        hour: d.getHours()
      };
    }
  }

  const JP_NOW = getJapanNowParts();

  function renderTripStatusBanner() {
    const el = document.getElementById("tripStatusBanner");
    if (!el) return;

    const todayMatch = DATA.days.find((d) => d.isoDate === JP_NOW.isoDate);
    if (todayMatch) {
      el.innerHTML = `
        <span class="status-pulse-dot"></span>
        <span>旅途進行中｜日本時間今日為 <strong>${escapeHtml(todayMatch.code)}・${escapeHtml(todayMatch.area)}</strong></span>
        <button class="banner-link-btn" data-day="${todayMatch.day}" type="button">跳至今日 →</button>
      `;
      return;
    }

    const startMs = Date.parse(DATA.meta.tripStartIso + "T00:00:00+09:00");
    const nowMs = Date.parse(JP_NOW.isoDate + "T00:00:00+09:00");
    if (nowMs < startMs) {
      const diffDays = Math.max(1, Math.round((startMs - nowMs) / 86400000));
      el.innerHTML = `
        <span class="status-pulse-dot"></span>
        <span>旅立ちまであと <strong>${diffDays}</strong> 日｜距離出發還有 ${diffDays} 天</span>
        <button class="banner-link-btn" data-goto-packing="1" type="button">行前必帶檢查表 →</button>
      `;
    } else {
      el.innerHTML = `<span>― 二〇二六年初冬・九州七日旅の記憶 ―</span>`;
    }
  }

  /* ========================================================================
     Theme (Day Washi / Night Yoi-Sumi)
     ======================================================================== */
  function syncThemeUI() {
    document.body.classList.toggle("theme-night", !!state.nightMode);
    const btn = document.getElementById("themeToggleBtn");
    const icon = document.getElementById("themeToggleIcon");
    const label = document.getElementById("themeToggleLabel");
    const metaTheme = document.getElementById("metaThemeColor");

    if (btn) btn.setAttribute("aria-pressed", String(!!state.nightMode));
    if (icon) icon.textContent = state.nightMode ? "☀" : "☾";
    if (label) label.textContent = state.nightMode ? "和紙" : "宵墨";
    if (metaTheme) metaTheme.setAttribute("content", state.nightMode ? "#171816" : "#FAF7F0");
  }

  /* ========================================================================
     Minimalist Weather Icons & Live Open-Meteo Sync
     ======================================================================== */
  function getWeatherSvg(iconType, size = 16) {
    if (iconType === "sun") {
      return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"></circle><line x1="12" y1="2" x2="12" y2="4.5"></line><line x1="12" y1="19.5" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="6.7" y2="6.7"></line><line x1="17.3" y1="17.3" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="4.5" y2="12"></line><line x1="19.5" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="6.7" y2="17.3"></line><line x1="17.3" y1="6.7" x2="19.07" y2="4.93"></line></svg>`;
    }
    if (iconType === "rain") {
      return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 17H8a5 5 0 1 1 .9-9.9A6 6 0 0 1 20 11a4 4 0 0 1-2.5 6Z"></path><line x1="9" y1="19.5" x2="8" y2="22"></line><line x1="13" y1="19.5" x2="12" y2="22"></line><line x1="17" y1="19.5" x2="16" y2="22"></line></svg>`;
    }
    if (iconType === "cloud") {
      return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg>`;
    }
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v2"></path><path d="m5.6 5.6 1.4 1.4"></path><path d="M3 12h2"></path><path d="M8 14a4 4 0 1 1 5.7-5"></path><path d="M17.5 19H9a5 5 0 1 1 1.8-9.6A5.5 5.5 0 0 1 20 14a4 4 0 0 1-2.5 5Z"></path></svg>`;
  }

  function mapWmoToWeather(code) {
    if (code === 0 || code === 1) return { icon: "sun", label: "晴朗乾爽" };
    if (code === 2) return { icon: "partly", label: "晴時多雲" };
    if (code === 3) return { icon: "cloud", label: "多雲陰天" };
    if (code === 45 || code === 48) return { icon: "partly", label: "晨霧轉多雲" };
    if (code >= 51 && code <= 57) return { icon: "rain", label: "局部微雨" };
    if (code >= 61 && code <= 67) return { icon: "rain", label: "短暫降雨" };
    if (code >= 71 && code <= 77) return { icon: "rain", label: "山區雨夾雪" };
    if (code >= 80) return { icon: "rain", label: "局部陣雨" };
    return { icon: "partly", label: "多雲時晴" };
  }

  async function fetchLiveWeatherForecast(manualTrigger) {
    try {
      const lats = DATA.days.map((d) => d.weather.lat).join(",");
      const lons = DATA.days.map((d) => d.weather.lon).join(",");
      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
        `&timezone=Asia%2FTokyo&start_date=2026-11-29&end_date=2026-12-05`;

      const res = await fetch(url);
      if (!res.ok) throw new Error("Weather HTTP " + res.status);
      const json = await res.json();
      const arr = Array.isArray(json) ? json : [json];

      arr.forEach((locData, idx) => {
        const dayObj = DATA.days[idx];
        if (!dayObj || !locData || !locData.daily || !locData.daily.time) return;
        const dIdx = locData.daily.time.indexOf(dayObj.isoDate);
        if (dIdx === -1) return;

        const tMin = Math.round(locData.daily.temperature_2m_min[dIdx]);
        const tMax = Math.round(locData.daily.temperature_2m_max[dIdx]);
        const rProb = locData.daily.precipitation_probability_max[dIdx];
        const wCode = locData.daily.weather_code[dIdx];

        if (Number.isFinite(tMin)) dayObj.weather.tempMin = tMin;
        if (Number.isFinite(tMax)) dayObj.weather.tempMax = tMax;
        if (Number.isFinite(rProb)) dayObj.weather.rainProb = Math.round(rProb);
        if (Number.isFinite(wCode)) {
          const mapped = mapWmoToWeather(wCode);
          dayObj.weather.icon = mapped.icon;
          if (dayObj.day === 2) dayObj.weather.condition = mapped.label + "・高山嚴寒";
          else if (dayObj.day === 4) dayObj.weather.condition = mapped.label + "・山頂風涼";
          else dayObj.weather.condition = mapped.label;
        }
      });

      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      state.liveWeatherStatus = `已連線更新日本氣象預報（今日 ${hh}:${mm} 同步）`;

      if (state.activeView === "itinerary") renderItineraryView();
      if (state.activeView === "weather") renderWeatherView();
      if (manualTrigger) showToast("已同步最新七日天氣預報");
    } catch (_) {
      state.liveWeatherStatus = DATA.weatherGuide.updatedNote;
      if (state.activeView === "weather") renderWeatherView();
      if (manualTrigger) showToast("目前離線，顯示內建預報資料");
    }
  }

  /* ========================================================================
     Live JPY → TWD Exchange Rate Fetch
     ======================================================================== */
  async function fetchLiveJpyRate() {
    try {
      const res = await fetch("https://open.er-api.com/v6/latest/JPY");
      if (!res.ok) return;
      const json = await res.json();
      if (json && json.rates && Number.isFinite(json.rates.TWD)) {
        const liveRate = Number(json.rates.TWD.toFixed(4));
        if (!localStorage.getItem(STORAGE_KEY_RATE)) {
          state.jpyRate = liveRate;
        }
        state.rateNote = `即時參考匯率 1 JPY ≈ ${liveRate} TWD（可手動修改）`;
        if (state.activeView === "shopping") renderShoppingView();
      }
    } catch (_) {
      state.rateNote = "可依換匯成本自由修改匯率（自動記憶於本機）";
    }
  }

  /* ========================================================================
     Custom Japanese Train SVG Builder
     ======================================================================== */
  function buildTrainSvg(rail) {
    const color = (rail && rail.color) || "#394F66";
    const type = (rail && rail.type) || "commuter";

    if (type === "shinkansen") {
      return `
        <svg class="rail-train-svg" viewBox="0 0 132 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="4" y="5" width="54" height="12" rx="2" fill="#FFFFFF" stroke="${color}" stroke-width="1.2"/>
          <line x1="4" y1="12.5" x2="58" y2="12.5" stroke="${color}" stroke-width="1.5"/>
          <rect x="10" y="7.5" width="6" height="3" rx="0.8" fill="#F8E5B8" stroke="${color}" stroke-width="0.7"/>
          <rect x="20" y="7.5" width="6" height="3" rx="0.8" fill="#F8E5B8" stroke="${color}" stroke-width="0.7"/>
          <rect x="30" y="7.5" width="6" height="3" rx="0.8" fill="#F8E5B8" stroke="${color}" stroke-width="0.7"/>
          <rect x="40" y="7.5" width="6" height="3" rx="0.8" fill="#F8E5B8" stroke="${color}" stroke-width="0.7"/>
          <path d="M24 5 L28 2 L32 5" stroke="${color}" stroke-width="0.9" fill="none"/>
          <line x1="58" y1="11" x2="62" y2="11" stroke="${color}" stroke-width="1.2"/>
          <path d="M62 5 H106 C116 5 125 9.5 129 14.5 C129.6 15.3 129 17 127.5 17 H62 V5 Z" fill="#FFFFFF" stroke="${color}" stroke-width="1.2"/>
          <path d="M62 12.5 H122" stroke="${color}" stroke-width="1.5"/>
          <rect x="68" y="7.5" width="6" height="3" rx="0.8" fill="#F8E5B8" stroke="${color}" stroke-width="0.7"/>
          <rect x="78" y="7.5" width="6" height="3" rx="0.8" fill="#F8E5B8" stroke="${color}" stroke-width="0.7"/>
          <rect x="88" y="7.5" width="6" height="3" rx="0.8" fill="#F8E5B8" stroke="${color}" stroke-width="0.7"/>
          <path d="M104 7.2 L113 9.5 L104 10.2 Z" fill="${color}" opacity="0.8"/>
          <circle cx="14" cy="18.5" r="1.7" fill="${color}"/>
          <circle cx="48" cy="18.5" r="1.7" fill="${color}"/>
          <circle cx="72" cy="18.5" r="1.7" fill="${color}"/>
          <circle cx="108" cy="18.5" r="1.7" fill="${color}"/>
        </svg>
      `;
    }

    if (type === "local") {
      return `
        <svg class="rail-train-svg" viewBox="0 0 124 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="26" y="4.5" width="76" height="13" rx="3" fill="#FAF7F0" stroke="${color}" stroke-width="1.25"/>
          <rect x="26.5" y="12.2" width="75" height="2.4" fill="#A64638" opacity="0.82"/>
          <path d="M58 4.5 L62 1.5 L66 4.5" stroke="${color}" stroke-width="0.95"/>
          <rect x="33" y="6.8" width="8" height="4.2" rx="0.8" fill="#F7E4B4" stroke="${color}" stroke-width="0.75"/>
          <rect x="45" y="6.8" width="8" height="4.2" rx="0.8" fill="#F7E4B4" stroke="${color}" stroke-width="0.75"/>
          <rect x="57" y="6.8" width="8" height="4.2" rx="0.8" fill="#F7E4B4" stroke="${color}" stroke-width="0.75"/>
          <rect x="69" y="6.8" width="8" height="4.2" rx="0.8" fill="#F7E4B4" stroke="${color}" stroke-width="0.75"/>
          <rect x="81" y="6.8" width="8" height="4.2" rx="0.8" fill="#F7E4B4" stroke="${color}" stroke-width="0.75"/>
          <circle cx="101" cy="9.5" r="1.3" fill="#E6A940"/>
          <circle cx="38" cy="19" r="1.8" fill="${color}"/>
          <circle cx="50" cy="19" r="1.8" fill="${color}"/>
          <circle cx="78" cy="19" r="1.8" fill="${color}"/>
          <circle cx="90" cy="19" r="1.8" fill="${color}"/>
        </svg>
      `;
    }

    const bodyFill = type === "express" ? "#A64638" : "#FAF7F0";
    const strokeCol = type === "express" ? "#7D2F24" : color;
    const stripeCol = type === "express" ? "#D9B066" : color;
    const winFill = "#F8E5B8";

    return `
      <svg class="rail-train-svg" viewBox="0 0 128 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="4.5" width="54" height="13" rx="2.5" fill="${bodyFill}" stroke="${strokeCol}" stroke-width="1.2"/>
        <line x1="6.5" y1="13" x2="59.5" y2="13" stroke="${stripeCol}" stroke-width="1.5"/>
        <rect x="12" y="7" width="7" height="4" rx="0.8" fill="${winFill}" stroke="${strokeCol}" stroke-width="0.7"/>
        <rect x="22" y="7" width="7" height="4" rx="0.8" fill="${winFill}" stroke="${strokeCol}" stroke-width="0.7"/>
        <rect x="32" y="7" width="7" height="4" rx="0.8" fill="${winFill}" stroke="${strokeCol}" stroke-width="0.7"/>
        <rect x="42" y="7" width="7" height="4" rx="0.8" fill="${winFill}" stroke="${strokeCol}" stroke-width="0.7"/>
        <path d="M27 4.5 L31 1.6 L35 4.5" stroke="${strokeCol}" stroke-width="0.9"/>
        <line x1="60" y1="11.5" x2="64" y2="11.5" stroke="${strokeCol}" stroke-width="1.2"/>
        <path d="M64 4.5 H114 C118 4.5 120.5 7 121.5 11.5 L122 15 C122 16.4 121 17.5 119.5 17.5 H64 V4.5 Z" fill="${bodyFill}" stroke="${strokeCol}" stroke-width="1.2"/>
        <line x1="64.5" y1="13" x2="121" y2="13" stroke="${stripeCol}" stroke-width="1.5"/>
        <rect x="70" y="7" width="7" height="4" rx="0.8" fill="${winFill}" stroke="${strokeCol}" stroke-width="0.7"/>
        <rect x="80" y="7" width="7" height="4" rx="0.8" fill="${winFill}" stroke="${strokeCol}" stroke-width="0.7"/>
        <rect x="90" y="7" width="7" height="4" rx="0.8" fill="${winFill}" stroke="${strokeCol}" stroke-width="0.7"/>
        <rect x="100" y="7" width="7" height="4" rx="0.8" fill="${winFill}" stroke="${strokeCol}" stroke-width="0.7"/>
        <rect x="111" y="7" width="6" height="4" rx="0.8" fill="${winFill}" stroke="${strokeCol}" stroke-width="0.7"/>
        <circle cx="16" cy="19" r="1.7" fill="${strokeCol}"/>
        <circle cx="48" cy="19" r="1.7" fill="${strokeCol}"/>
        <circle cx="74" cy="19" r="1.7" fill="${strokeCol}"/>
        <circle cx="108" cy="19" r="1.7" fill="${strokeCol}"/>
      </svg>
    `;
  }

  function renderRailSceneHtml(dayObj) {
    const rail = dayObj.railScene || {
      type: "commuter",
      color: "#394F66",
      lineName: "九州旅路",
      from: "福岡",
      to: dayObj.area,
      speedSec: 16
    };

    return `
      <div class="rail-scene" style="--rail-color:${escapeHtml(rail.color)};--train-speed:${Number(rail.speedSec) || 16}s" aria-hidden="true">
        <div class="rail-meta-row">
          <span class="rail-line-badge">${escapeHtml(rail.lineName)}</span>
          <span class="rail-endpoints">${escapeHtml(rail.from)} ─── ${escapeHtml(rail.to)}</span>
        </div>
        <div class="rail-stage">
          <svg class="rail-scenery-svg" viewBox="0 0 600 26" preserveAspectRatio="none">
            <path d="M0 23 Q90 8 180 23 T360 21 T540 23 L600 23" fill="none" stroke="#B9B1A0" stroke-width="0.8"/>
            <g stroke="#A64638" stroke-width="1" opacity="0.65">
              <line x1="468" y1="10" x2="482" y2="10"/>
              <line x1="470" y1="12.5" x2="480" y2="12.5"/>
              <line x1="472" y1="10" x2="472" y2="22"/>
              <line x1="478" y1="10" x2="478" y2="22"/>
            </g>
          </svg>
          <div class="rail-track-bed"></div>
          <div class="rail-train-runner">
            ${buildTrainSvg(rail)}
          </div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     Shops & Counters
     ======================================================================== */
  function collectScheduledShops() {
    const sections = [];
    DATA.days.forEach((d) => {
      const groups = [];
      d.items.forEach((item) => {
        if (item.shopGroups) {
          item.shopGroups.forEach((g) => {
            groups.push({ building: g.building, shops: g.shops });
          });
        }
      });
      if (groups.length > 0) {
        sections.push({
          day: d.day,
          code: d.code,
          date: d.date + " (" + d.weekday + ")",
          area: d.area,
          groups
        });
      }
    });
    return sections;
  }

  const SCHEDULED_SECTIONS = collectScheduledShops();

  function getShopStats() {
    let total = 0;
    let done = 0;
    SCHEDULED_SECTIONS.forEach((sec) => {
      sec.groups.forEach((g) => {
        g.shops.forEach((s) => {
          total += 1;
          if (state.checkedMap[s.id]) done += 1;
        });
      });
    });
    state.customShops.forEach((cs) => {
      total += 1;
      if (state.checkedMap[cs.id]) done += 1;
    });
    return { total, done };
  }

  function updateCounters() {
    const { total, done } = getShopStats();
    const navCounter = document.getElementById("navShopCounter");
    const bottomCounter = document.getElementById("bottomShopCounter");
    if (navCounter) navCounter.textContent = `${done}/${total}`;
    if (bottomCounter) bottomCounter.textContent = `${total - done}`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      el.classList.remove("is-visible");
    }, 2100);
  }

  /* ========================================================================
     Point-and-Speak Modal Rendering (with Multi-Destination Taxi Deck)
     ======================================================================== */
  function openPhraseModal(phraseId, taxiDestId) {
    if (phraseId) state.activePhraseId = phraseId;
    if (taxiDestId) {
      state.activePhraseId = "phr-taxi";
      state.activeTaxiDestId = taxiDestId;
    }
    const modal = document.getElementById("phraseModal");
    if (!modal) return;
    renderPhraseModalContent();
    modal.hidden = false;
  }

  function closePhraseModal() {
    const modal = document.getElementById("phraseModal");
    if (modal) modal.hidden = true;
  }

  function renderPhraseModalContent() {
    const tabsEl = document.getElementById("phraseTabs");
    const cardEl = document.getElementById("phraseDisplayCard");
    if (!tabsEl || !cardEl) return;

    const current =
      DATA.phraseCards.find((p) => p.id === state.activePhraseId) || DATA.phraseCards[0];

    tabsEl.innerHTML = DATA.phraseCards
      .map(
        (p) => `
        <button class="phrase-tab-pill ${p.id === current.id ? "is-active" : ""}" data-select-phrase="${escapeHtml(p.id)}" type="button">
          ${escapeHtml(p.category)}
        </button>
      `
      )
      .join("");

    if (current.isTaxiDeck && Array.isArray(DATA.taxiDestinations)) {
      const dest =
        DATA.taxiDestinations.find((t) => t.id === state.activeTaxiDestId) ||
        DATA.taxiDestinations[0];

      const destChipsHtml = DATA.taxiDestinations
        .map(
          (t) => `
          <button class="taxi-dest-chip ${t.id === dest.id ? "is-active" : ""}" data-select-taxi="${escapeHtml(t.id)}" type="button">
            ${escapeHtml(t.shortLabel)}
          </button>
        `
        )
        .join("");

      cardEl.innerHTML = `
        <div class="taxi-dest-picker" role="tablist" aria-label="選擇計程車目的地">
          ${destChipsHtml}
        </div>
        <div class="phr-cat">タクシー行先｜請載我們到這裡</div>
        <div class="phr-jp-main">ここへお願いします。</div>
        <div class="phr-jp-box">${escapeHtml(dest.jpDest)}</div>
        <div class="taxi-landmark-alert">${escapeHtml(dest.jpLandmark)}</div>
        <div class="taxi-addr-line">${escapeHtml(dest.jpAddress)}</div>
        <p class="phr-zh-hint">${escapeHtml(dest.zhHint)}</p>
        <div class="taxi-sub-phrases">
          トランクを開けていただけますか？（請幫我開後車廂）<br/>
          領収書をお願いします。（請給我收據）
        </div>
      `;
      return;
    }

    cardEl.innerHTML = `
      <div class="phr-cat">${escapeHtml(current.category)}｜${escapeHtml(current.title)}</div>
      <div class="phr-jp-main">${escapeHtml(current.jpMain)}</div>
      <div class="phr-jp-box">${escapeHtml(current.jpLarge)}</div>
      <div class="phr-romaji">${escapeHtml(current.romaji)}</div>
      <p class="phr-zh-hint">${escapeHtml(current.zhHint)}</p>
    `;
  }

  /* ========================================================================
     Render Views
     ======================================================================== */
  function renderDayStrip() {
    const strip = document.getElementById("dayStrip");
    strip.innerHTML = DATA.days
      .map((d) => {
        const active = d.day === state.activeDay ? "is-active" : "";
        return `
          <button class="day-pill ${active}" data-day="${d.day}" role="tab" aria-selected="${d.day === state.activeDay}">
            <span class="day-pill-top">
              <span>D${d.day}</span>
              <span>${escapeHtml(d.date)}(${escapeHtml(d.weekday)})</span>
            </span>
            <span class="day-pill-area">${escapeHtml(d.area)}</span>
          </button>
        `;
      })
      .join("");

    const activeBtn = strip.querySelector(".day-pill.is-active");
    if (activeBtn && activeBtn.scrollIntoView) {
      activeBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }

  function renderItineraryView() {
    const dayObj = DATA.days.find((d) => d.day === state.activeDay) || DATA.days[0];
    const container = document.getElementById("view-itinerary");
    const isToday = dayObj.isoDate === JP_NOW.isoDate;

    const highlightsHtml = (dayObj.highlights || [])
      .map((h) => `<span class="highlight-chip">${escapeHtml(h)}</span>`)
      .join("");

    const itemsHtml = dayObj.items
      .map((item, itemIndex) => {
        const cat = CATEGORY_LABELS[item.category] || CATEGORY_LABELS.sight;
        const isNowSlot =
          isToday &&
          Array.isArray(item.hourRange) &&
          JP_NOW.hour >= item.hourRange[0] &&
          JP_NOW.hour <= item.hourRange[1];

        const stampInfo = item.stampId
          ? DATA.stamps.find((s) => s.id === item.stampId)
          : null;
        const isStamped = stampInfo && !!state.stampMap[stampInfo.id];

        const hankoOverlayHtml = isStamped
          ? `
            <div class="card-hanko-mark" aria-label="已蓋御朱印">
              <span class="hanko-sub">${escapeHtml(stampInfo.dateLabel)}</span>
              <span class="hanko-main">${escapeHtml(stampInfo.sealText)}</span>
            </div>
          `
          : "";

        const nowBadgeHtml = isNowSlot
          ? `<span class="status-badge badge-now">● 現在時段</span>`
          : "";

        const badgesHtml = (item.badges || [])
          .map((b) => `<span class="status-badge badge-${escapeHtml(b.tone || "olive")}">${escapeHtml(b.text)}</span>`)
          .join("");

        const illustrationHtml = item.illustration
          ? `
            <figure class="spot-art-figure" data-lightbox-src="${escapeHtml(item.illustration.src)}" data-lightbox-caption="${escapeHtml(item.illustration.caption)}">
              <img class="spot-art-img" src="${escapeHtml(item.illustration.src)}" alt="${escapeHtml(item.title)} 插畫" loading="lazy" />
              <figcaption class="spot-art-caption">
                <span>${escapeHtml(item.illustration.caption)}</span>
                <span class="spot-zoom-hint">點擊放大</span>
              </figcaption>
            </figure>
          `
          : "";

        const etiquetteHtml = item.etiquetteTip
          ? `<div class="etiquette-tip-box"><strong>旅のメモ｜</strong>${escapeHtml(item.etiquetteTip)}</div>`
          : "";

        const transitHtml = item.transit
          ? `
            <div class="transit-box">
              <div class="transit-box-title">
                <span>乗換案内｜${escapeHtml(item.transit.label)}</span>
                <span class="mini-transit-track" aria-hidden="true">
                  <svg class="mini-transit-train" viewBox="0 0 20 10" fill="none">
                    <rect x="1" y="1" width="16" height="6.5" rx="1.5" fill="#FAF7F0" stroke="currentColor" stroke-width="1.2"/>
                    <rect x="3.5" y="2.5" width="3" height="2" fill="currentColor" opacity="0.6"/>
                    <rect x="8.5" y="2.5" width="3" height="2" fill="currentColor" opacity="0.6"/>
                    <circle cx="4.5" cy="8.5" r="1.1" fill="currentColor"/>
                    <circle cx="13.5" cy="8.5" r="1.1" fill="currentColor"/>
                  </svg>
                </span>
              </div>
              <ol class="transit-steps">
                ${item.transit.steps.map((st) => `<li>${escapeHtml(st)}</li>`).join("")}
              </ol>
            </div>
          `
          : "";

        const subSpotsHtml = item.subSpots
          ? `
            <div class="subspots-list">
              ${item.subSpots
                .map((sp) => {
                  const spActions = [];
                  if (sp.mapQuery) {
                    spActions.push(`<a class="action-btn btn-map" href="${buildMapsUrl(sp.mapQuery)}" target="_blank" rel="noopener">地圖</a>`);
                  }
                  if (sp.tabelog) {
                    spActions.push(`<a class="action-btn btn-tabelog" href="${escapeHtml(sp.tabelog.url)}" target="_blank" rel="noopener">★ ${escapeHtml(sp.tabelog.score)}</a>`);
                  }
                  if (sp.link) {
                    spActions.push(`<a class="action-btn" href="${escapeHtml(sp.link.url)}" target="_blank" rel="noopener">${escapeHtml(sp.link.label)}</a>`);
                  }
                  return `
                    <div class="subspot-row">
                      <div class="subspot-info">
                        <span class="subspot-name">${escapeHtml(sp.name)}</span>
                        <span class="subspot-note">${escapeHtml(sp.note || "")}</span>
                      </div>
                      <div class="subspot-actions">${spActions.join("")}</div>
                    </div>
                  `;
                })
                .join("")}
            </div>
          `
          : "";

        const shopGroupsHtml = item.shopGroups
          ? `
            <div class="inline-shop-groups">
              ${item.shopGroups
                .map(
                  (grp) => `
                  <div class="shop-building-block">
                    <div class="shop-building-title">${escapeHtml(grp.building)}</div>
                    <div class="inline-shop-grid">
                      ${grp.shops
                        .map((sh) => {
                          const checked = !!state.checkedMap[sh.id];
                          return `
                            <label class="shop-check-item ${checked ? "is-checked" : ""}">
                              <input type="checkbox" data-shop-id="${escapeHtml(sh.id)}" ${checked ? "checked" : ""} />
                              <span class="shop-check-text">
                                <span class="shop-check-name">${escapeHtml(sh.name)}</span>
                                <span class="shop-check-note">${escapeHtml(sh.note || "")}</span>
                              </span>
                            </label>
                          `;
                        })
                        .join("")}
                    </div>
                  </div>
                `
                )
                .join("")}
            </div>
          `
          : "";

        const actions = [];
        if (item.mapQuery) {
          actions.push(
            `<a class="action-btn btn-map" href="${buildMapsUrl(item.mapQuery)}" target="_blank" rel="noopener">Google Maps 導航</a>`
          );
        }
        if (item.tabelog) {
          actions.push(
            `<a class="action-btn btn-tabelog" href="${escapeHtml(item.tabelog.url)}" target="_blank" rel="noopener">Tabelog ★ ${escapeHtml(item.tabelog.score)}</a>`
          );
        }
        if (stampInfo) {
          actions.push(
            `<button class="action-btn btn-stamp ${isStamped ? "is-stamped" : ""}" data-toggle-stamp="${escapeHtml(stampInfo.id)}" type="button">${isStamped ? "✓ 已蓋御朱印" : "蓋上紀念朱印"}</button>`
          );
        }
        (item.taxiLinks || []).forEach((tl) => {
          actions.push(
            `<button class="action-btn btn-phrase" data-open-taxi="${escapeHtml(tl.id)}" type="button">🚕 ${escapeHtml(tl.label)}</button>`
          );
        });
        if (item.phraseId) {
          actions.push(
            `<button class="action-btn btn-phrase" data-open-phrase="${escapeHtml(item.phraseId)}" type="button">指差し日文卡</button>`
          );
        }
        (item.links || []).forEach((lk) => {
          actions.push(
            `<a class="action-btn" href="${escapeHtml(lk.url)}" target="_blank" rel="noopener">${escapeHtml(lk.label)} ↗</a>`
          );
        });

        const actionsFooter = actions.length
          ? `<div class="item-actions">${actions.join("")}</div>`
          : "";

        return `
          <article class="timeline-item ${isNowSlot ? "is-now" : ""}" id="day-item-${itemIndex}" data-cat="${escapeHtml(item.category)}">
            <div class="time-col">
              <span class="time-main">${escapeHtml(item.time)}</span>
              <span class="time-period">${escapeHtml(item.period || "")}</span>
            </div>
            <div class="node-col"><span class="node-dot"></span></div>
            <div class="item-card ${isStamped ? "has-stamp" : ""}">
              ${hankoOverlayHtml}
              <div class="item-header">
                <span class="mobile-time-chip">
                  <span class="mobile-node-dot" aria-hidden="true"></span>
                  <span class="mobile-time-main">${escapeHtml(item.time)}</span>
                  ${item.period ? `<span class="mobile-time-period">${escapeHtml(item.period)}</span>` : ""}
                </span>
                <span class="cat-label ${cat.cls}">${cat.text}</span>
                ${nowBadgeHtml}
                ${badgesHtml}
              </div>
              <h3 class="item-title">${escapeHtml(item.title)}</h3>
              ${item.subtitle ? `<p class="item-subtitle">${escapeHtml(item.subtitle)}</p>` : ""}
              ${illustrationHtml}
              ${item.description ? `<p class="item-desc">${escapeHtml(item.description)}</p>` : ""}
              ${etiquetteHtml}
              ${transitHtml}
              ${subSpotsHtml}
              ${shopGroupsHtml}
              ${actionsFooter}
            </div>
          </article>
        `;
      })
      .join("");

    const prevDay = DATA.days.find((d) => d.day === dayObj.day - 1);
    const nextDay = DATA.days.find((d) => d.day === dayObj.day + 1);
    const w = dayObj.weather;

    const weatherStripHtml = w
      ? `
        <div class="day-weather-strip">
          <div class="dws-top">
            <span class="dws-main">
              <span class="dws-icon ${w.icon === "rain" ? "is-rain" : ""}">${getWeatherSvg(w.icon, 16)}</span>
              <span>${escapeHtml(w.locationLabel)}｜${escapeHtml(w.condition)}</span>
            </span>
            <span>
              <span class="dws-temp">${w.tempMin}°–${w.tempMax}°C</span>
              <span class="dws-rain">降雨 ${w.rainProb}%</span>
            </span>
          </div>
          ${
            w.subTempNote
              ? `<div class="dws-subnote">▲ 微氣候提醒：${escapeHtml(w.subTempNote)}</div>`
              : w.feelsNote
              ? `<div class="dws-subnote" style="color:var(--ink-muted)">${escapeHtml(w.feelsNote)}</div>`
              : ""
          }
          <div class="dws-outfit"><strong>穿衣建議：</strong>${escapeHtml(w.outfit)}</div>
        </div>
      `
      : "";

    const ezuMapHtml =
      window.ILLUSTRATED_MAPS && window.ILLUSTRATED_MAPS.renderDayIllustratedMap
        ? `<div id="dayEzuContainer">${window.ILLUSTRATED_MAPS.renderDayIllustratedMap(dayObj, state.selectedMapPinIdx)}</div>`
        : "";

    container.innerHTML = `
      <div class="day-hero-card">
        <div class="day-hero-meta">
          <div class="day-index-wrap">
            <span class="day-numeral">0${dayObj.day}</span>
            <span class="day-date-text">${escapeHtml(dayObj.date)} (${escapeHtml(dayObj.weekday)}) · ${escapeHtml(dayObj.weekdayEn)}</span>
          </div>
          <span class="day-area-tag">${escapeHtml(dayObj.area)}</span>
        </div>
        <h2 class="day-theme-title">${escapeHtml(dayObj.theme)}</h2>
        <p class="day-summary-text">${escapeHtml(dayObj.summary)}</p>
        <div class="day-highlights">${highlightsHtml}</div>
        ${weatherStripHtml}
        ${renderRailSceneHtml(dayObj)}
      </div>

      ${ezuMapHtml}

      <div class="timeline">
        ${itemsHtml}
      </div>

      <div class="day-pager">
        <button class="pager-btn prev" data-goto-day="${prevDay ? prevDay.day : ""}" ${!prevDay ? "disabled" : ""}>
          <span class="pager-hint">← PREV DAY</span>
          <span class="pager-label">${prevDay ? `D${prevDay.day}｜${escapeHtml(prevDay.area)}` : "旅程起點"}</span>
        </button>
        <button class="pager-btn next" data-goto-day="${nextDay ? nextDay.day : ""}" ${!nextDay ? "disabled" : ""}>
          <span class="pager-hint">NEXT DAY →</span>
          <span class="pager-label">${nextDay ? `D${nextDay.day}｜${escapeHtml(nextDay.area)}` : "旅程圓滿賦歸"}</span>
        </button>
      </div>
    `;
  }

  // Render Overview + Goshuin Stamp Rally Book
  function renderOverviewView() {
    const container = document.getElementById("view-overview");
    const cards = DATA.days
      .map(
        (d) => `
        <div class="overview-day-card" data-jump-day="${d.day}" role="button" tabindex="0">
          <div class="ov-left">
            <span class="ov-day">${escapeHtml(d.code)}</span>
            <span class="ov-date">${escapeHtml(d.date)} (${escapeHtml(d.weekday)})</span>
          </div>
          <div>
            <div class="ov-area">${escapeHtml(d.area)}</div>
            <span class="ov-theme">${escapeHtml(d.theme)}</span>
          </div>
          <span class="ov-arrow" aria-hidden="true">→</span>
        </div>
      `
      )
      .join("");

    const collectedCount = DATA.stamps.filter((s) => !!state.stampMap[s.id]).length;
    const stampsGridHtml = DATA.stamps
      .map((st) => {
        const collected = !!state.stampMap[st.id];
        return `
          <div class="goshuin-slot ${collected ? "is-collected" : ""}" data-toggle-stamp="${escapeHtml(st.id)}" role="button" tabindex="0" title="點擊蓋章或取消紀念章">
            <div class="goshuin-seal-circle">
              <span class="seal-date">${escapeHtml(st.dateLabel)}</span>
              <span class="seal-kanji">${escapeHtml(st.sealText)}</span>
            </div>
            <span class="goshuin-spot-name">${escapeHtml(st.title)}</span>
            <span class="goshuin-spot-sub">D${st.day} · ${escapeHtml(st.sub)}</span>
          </div>
        `;
      })
      .join("");

    const kyushuMapHtml =
      window.ILLUSTRATED_MAPS && window.ILLUSTRATED_MAPS.renderKyushuOverviewMap
        ? window.ILLUSTRATED_MAPS.renderKyushuOverviewMap()
        : "";

    container.innerHTML = `
      <div class="section-heading-block">
        <span class="section-kicker">SEVEN DAYS OVERVIEW</span>
        <h2 class="section-title">九州初冬七日總覽</h2>
        <p class="section-sub">點選任一區域地標或日程卡，即可切換至該日詳細手繪地圖與時間軸。</p>
      </div>
      ${kyushuMapHtml}
      <div class="overview-grid">
        ${cards}
      </div>

      <div class="section-heading-block">
        <span class="section-kicker">STAMP RALLY｜旅の御朱印帳</span>
        <h2 class="section-title">九州十景・初冬紀念集章冊</h2>
        <p class="section-sub">每走訪一處代表風景即可點擊蓋下朱印紀念（自動保存在手機瀏覽器）。</p>
      </div>
      <div class="goshuin-book-card">
        <div class="goshuin-top">
          <span>已收集朱印</span>
          <span class="goshuin-count">${collectedCount} / ${DATA.stamps.length} 枚</span>
        </div>
        <div class="goshuin-grid">
          ${stampsGridHtml}
        </div>
      </div>
    `;
  }

  // Render Weather View
  function renderWeatherView() {
    const container = document.getElementById("view-weather");
    const wg = DATA.weatherGuide;

    const forecastCardsHtml = DATA.days
      .map((d) => {
        const w = d.weather;
        return `
          <div class="wf-day-card" data-jump-day="${d.day}" role="button" tabindex="0">
            <div class="wf-top-row">
              <div class="wf-day-left">
                <span class="wf-code">${escapeHtml(d.code)}</span>
                <span class="wf-date">${escapeHtml(d.date)}(${escapeHtml(d.weekday)})</span>
                <span class="wf-loc">${escapeHtml(w.locationLabel)}</span>
              </div>
              <div class="wf-metrics">
                <span class="wf-cond">
                  <span class="dws-icon ${w.icon === "rain" ? "is-rain" : ""}">${getWeatherSvg(w.icon, 16)}</span>
                  <span>${escapeHtml(w.condition)}</span>
                </span>
                <span class="wf-temp-pill">${w.tempMin}°–${w.tempMax}°C</span>
                <span class="wf-rain-pill">雨 ${w.rainProb}%</span>
              </div>
            </div>
            ${
              w.subTempNote
                ? `<div class="wf-alert-line">▲ 山區／山頂微氣候：${escapeHtml(w.subTempNote)}</div>`
                : w.feelsNote
                ? `<div class="wf-feels-line">${escapeHtml(w.feelsNote)}</div>`
                : ""
            }
            <div class="wf-outfit-line"><strong>今日穿搭：</strong>${escapeHtml(w.outfit)}</div>
          </div>
        `;
      })
      .join("");

    const layersHtml = wg.layers
      .map(
        (ly) => `
        <div class="layer-card">
          <span class="layer-tag">${escapeHtml(ly.tag)}</span>
          <h3 class="layer-title">${escapeHtml(ly.title)}</h3>
          <p class="layer-desc">${escapeHtml(ly.desc)}</p>
        </div>
      `
      )
      .join("");

    const scenariosHtml = wg.scenarios
      .map(
        (sc) => `
        <div class="scenario-card">
          <span class="status-badge badge-${escapeHtml(sc.tone === "indigo" ? "olive" : sc.tone)}">${escapeHtml(sc.badge)}</span>
          <h3 class="scenario-title">${escapeHtml(sc.title)}</h3>
          <p class="scenario-desc">${escapeHtml(sc.desc)}</p>
        </div>
      `
      )
      .join("");

    container.innerHTML = `
      <div class="section-heading-block">
        <span class="section-kicker">WEATHER &amp; OUTFIT GUIDE</span>
        <h2 class="section-title">九州初冬七日天氣預報・穿衣指南</h2>
        <p class="section-sub">${escapeHtml(wg.sunsetNote)}</p>
      </div>

      <div class="weather-live-bar">
        <span><span class="live-dot"></span>${escapeHtml(state.liveWeatherStatus)}</span>
        <button class="text-link-btn" id="refreshWeatherBtn" type="button">重新同步預報</button>
      </div>

      <div class="weather-forecast-list">${forecastCardsHtml}</div>

      <div class="section-heading-block" style="margin-top:8px">
        <span class="section-kicker">THREE-LAYER SYSTEM</span>
        <h2 class="section-title">初冬「三層洋蔥式」穿衣法則</h2>
        <p class="section-sub">兼顧九州山區寒風與日本室內外高達 15°C 以上的暖氣溫差。</p>
      </div>
      <div class="outfit-layers-grid">${layersHtml}</div>

      <div class="section-heading-block">
        <span class="section-kicker">SCENARIO ESSENTIALS</span>
        <h2 class="section-title">重點行程情境＆配件檢查</h2>
      </div>
      <div class="scenario-stack">${scenariosHtml}</div>
    `;
  }

  // Render JPY Calculator + Tax-Free Guide + Shopping Checklist
  function updateCalcNumbersOnly() {
    const jpy = Math.max(0, Number(state.jpyAmount) || 0);
    const rate = Math.max(0.01, Number(state.jpyRate) || 0.215);

    const twdFull = Math.round(jpy * rate);
    const jpyDirectTaxFree = Math.round(jpy / 1.1);
    const twdDirectTaxFree = Math.round(jpyDirectTaxFree * rate);
    const jpyDeptTaxFree = Math.round(jpy - (jpy - jpyDirectTaxFree) * 0.845);
    const twdDeptTaxFree = Math.round(jpyDeptTaxFree * rate);

    const elFullTwd = document.getElementById("calcFullTwd");
    const elFullJpy = document.getElementById("calcFullJpy");
    const elDirectTwd = document.getElementById("calcDirectTwd");
    const elDirectJpy = document.getElementById("calcDirectJpy");
    const elDeptTwd = document.getElementById("calcDeptTwd");
    const elDeptJpy = document.getElementById("calcDeptJpy");
    const elThresh = document.getElementById("calcThresholdBar");

    if (elFullTwd) elFullTwd.textContent = `NT$ ${twdFull.toLocaleString()}`;
    if (elFullJpy) elFullJpy.textContent = `含稅 ¥${jpy.toLocaleString()}`;
    if (elDirectTwd) elDirectTwd.textContent = `NT$ ${twdDirectTaxFree.toLocaleString()}`;
    if (elDirectJpy) elDirectJpy.textContent = `免稅 ¥${jpyDirectTaxFree.toLocaleString()}（省 NT$${(twdFull - twdDirectTaxFree).toLocaleString()}）`;
    if (elDeptTwd) elDeptTwd.textContent = `NT$ ${twdDeptTaxFree.toLocaleString()}`;
    if (elDeptJpy) elDeptJpy.textContent = `扣手續費約 ¥${jpyDeptTaxFree.toLocaleString()}`;

    if (elThresh) {
      const qualifies = jpy >= 5500;
      elThresh.className = "calc-threshold-bar " + (qualifies ? "is-ok" : "");
      elThresh.innerHTML = qualifies
        ? `<span>✓ 已達含稅 ¥5,500 免稅門檻（結帳請出示護照）</span><button class="banner-link-btn" data-open-phrase="phr-taxfree" type="button">免稅日文卡 →</button>`
        : `<span>距離含稅 ¥5,500 免稅門檻還差 <strong>¥${(5500 - jpy).toLocaleString()}</strong></span><span>${escapeHtml(state.rateNote)}</span>`;
    }
  }

  function renderShoppingView() {
    const container = document.getElementById("view-shopping");
    const { total, done } = getShopStats();
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    const filterFn = (checked) => {
      if (state.shopFilter === "todo") return !checked;
      if (state.shopFilter === "done") return checked;
      return true;
    };

    const areaSectionsHtml = SCHEDULED_SECTIONS.map((sec) => {
      const rows = [];
      sec.groups.forEach((g) => {
        g.shops.forEach((sh) => {
          const checked = !!state.checkedMap[sh.id];
          if (!filterFn(checked)) return;
          rows.push(`
            <div class="shop-full-row ${checked ? "is-checked" : ""}">
              <label class="shop-row-left">
                <input type="checkbox" data-shop-id="${escapeHtml(sh.id)}" ${checked ? "checked" : ""} />
                <span class="shop-check-text">
                  <span class="shop-check-name">${escapeHtml(sh.name)}</span>
                  <span class="shop-check-note">${escapeHtml(g.building)} · ${escapeHtml(sh.note || "")}</span>
                </span>
              </label>
              ${
                sh.mapQuery
                  ? `<a class="action-btn btn-map" href="${buildMapsUrl(sh.mapQuery)}" target="_blank" rel="noopener">地圖</a>`
                  : ""
              }
            </div>
          `);
        });
      });

      if (rows.length === 0) return "";
      return `
        <div class="shop-area-section">
          <div class="shop-area-header">
            <h3 class="shop-area-title">${escapeHtml(sec.area)}買物點</h3>
            <span class="shop-area-day">${escapeHtml(sec.code)} · ${escapeHtml(sec.date)}</span>
          </div>
          <div class="shop-list-rows">${rows.join("")}</div>
        </div>
      `;
    }).join("");

    const customFiltered = state.customShops.filter((cs) => filterFn(!!state.checkedMap[cs.id]));
    const customHtml = customFiltered.length
      ? `
        <div class="shop-area-section">
          <div class="shop-area-header">
            <h3 class="shop-area-title">個人買物備忘</h3>
            <span class="shop-area-day">PERSONAL MEMO</span>
          </div>
          <div class="shop-list-rows">
            ${customFiltered
              .map((cs) => {
                const checked = !!state.checkedMap[cs.id];
                return `
                  <div class="shop-full-row ${checked ? "is-checked" : ""}">
                    <label class="shop-row-left">
                      <input type="checkbox" data-shop-id="${escapeHtml(cs.id)}" ${checked ? "checked" : ""} />
                      <span class="shop-check-text">
                        <span class="shop-check-name">${escapeHtml(cs.name)}</span>
                      </span>
                    </label>
                    <button class="text-link-btn" data-remove-custom="${escapeHtml(cs.id)}">刪除</button>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `
      : "";

    container.innerHTML = `
      <div class="section-heading-block">
        <span class="section-kicker">CURRENCY &amp; TAX-FREE CALCULATOR</span>
        <h2 class="section-title">日圓匯率 ＆ 免稅試算・買物清單</h2>
        <p class="section-sub">逛街看標價即時換算台幣與免稅金額，下方勾選進度與每日行程同步。</p>
      </div>

      <div class="calc-card">
        <div class="calc-top-row">
          <div>
            <label class="calc-field-label" for="calcJpyInput">日圓含稅標價 (JPY ¥)</label>
            <input type="number" inputmode="numeric" class="calc-input" id="calcJpyInput" value="${state.jpyAmount}" min="0" step="100" />
          </div>
          <div>
            <label class="calc-field-label" for="calcRateInput">匯率 (JPY→TWD)</label>
            <input type="number" inputmode="decimal" class="calc-input" id="calcRateInput" value="${state.jpyRate}" min="0.05" max="1" step="0.001" />
          </div>
        </div>
        <div class="calc-quick-Row">
          <button class="calc-chip" data-jpy-add="1000" type="button">+¥1,000</button>
          <button class="calc-chip" data-jpy-add="3000" type="button">+¥3,000</button>
          <button class="calc-chip" data-jpy-add="5500" type="button">¥5,500 免稅線</button>
          <button class="calc-chip" data-jpy-add="10000" type="button">+¥10,000</button>
          <button class="calc-chip" data-jpy-clear="1" type="button">歸零</button>
        </div>
        <div class="calc-results-grid">
          <div class="calc-res-box">
            <span class="calc-res-label">含稅原價折合</span>
            <span class="calc-res-twd" id="calcFullTwd"></span>
            <span class="calc-res-jpy" id="calcFullJpy"></span>
          </div>
          <div class="calc-res-box is-highlight">
            <span class="calc-res-label">專門店直退 10%</span>
            <span class="calc-res-twd" id="calcDirectTwd"></span>
            <span class="calc-res-jpy" id="calcDirectJpy"></span>
          </div>
          <div class="calc-res-box">
            <span class="calc-res-label">百貨退稅 (-1.55%費)</span>
            <span class="calc-res-twd" id="calcDeptTwd"></span>
            <span class="calc-res-jpy" id="calcDeptJpy"></span>
          </div>
        </div>
        <div class="calc-threshold-bar" id="calcThresholdBar"></div>
      </div>

      <div class="info-card" style="padding:14px 16px">
        <span class="info-card-label" style="margin-bottom:6px">TAX-FREE QUICK GUIDE｜日本免稅退稅速查</span>
        <ul class="hotel-access-list" style="margin-top:4px">
          ${DATA.paymentAndTaxGuide.taxFreeRules.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
        </ul>
      </div>

      <div class="shop-progress-card">
        <div class="shop-progress-top">
          <span>行程買物完成進度</span>
          <span class="shop-progress-count">${done} / ${total} (${pct}%)</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${pct}%"></div>
        </div>
        <div class="shop-toolbar">
          <div class="filter-pills">
            <button class="filter-pill ${state.shopFilter === "all" ? "is-active" : ""}" data-shop-filter="all">全部</button>
            <button class="filter-pill ${state.shopFilter === "todo" ? "is-active" : ""}" data-shop-filter="todo">待逛</button>
            <button class="filter-pill ${state.shopFilter === "done" ? "is-active" : ""}" data-shop-filter="done">已完成</button>
          </div>
          <button class="text-link-btn" id="resetShopsBtn">重置勾選</button>
        </div>
      </div>

      <form class="custom-shop-form" id="customShopForm">
        <input
          type="text"
          class="custom-shop-input"
          id="customShopInput"
          placeholder="新增個人待買品項或伴手禮備忘..."
          maxlength="60"
        />
        <button type="submit" class="custom-shop-add">新增</button>
      </form>

      ${customHtml}
      ${areaSectionsHtml || `<p class="section-sub" style="text-align:center;padding:24px 0;">目前篩選條件下沒有項目。</p>`}
    `;

    updateCalcNumbersOnly();
  }

  // Render Info View: Packing Checklist + Flights + Hotel + Payment + Emergency
  function renderInfoView() {
    const container = document.getElementById("view-info");
    const h = DATA.hotel;

    const pkTotal = DATA.packingChecklist.length;
    const pkDone = DATA.packingChecklist.filter((p) => !!state.packingMap[p.id]).length;
    const pkPct = Math.round((pkDone / pkTotal) * 100);

    const packingRowsHtml = DATA.packingChecklist
      .map((pk) => {
        const checked = !!state.packingMap[pk.id];
        return `
          <div class="shop-full-row ${checked ? "is-checked" : ""}">
            <label class="shop-row-left">
              <input type="checkbox" data-pack-id="${escapeHtml(pk.id)}" ${checked ? "checked" : ""} />
              <span class="shop-check-text">
                <span class="shop-check-name">${escapeHtml(pk.name)}</span>
                <span class="shop-check-note">${escapeHtml(pk.note)}</span>
              </span>
            </label>
          </div>
        `;
      })
      .join("");

    const flightsHtml = DATA.flights
      .map(
        (f) => `
        <div class="flight-ticket">
          <div class="flight-top">
            <span>${escapeHtml(f.direction)} · ${escapeHtml(f.date)}</span>
            <span class="flight-code">${escapeHtml(f.airline)} ${escapeHtml(f.code)}</span>
          </div>
          <div class="flight-route">
            <div>
              <span class="flight-port-time">${escapeHtml(f.depTime)}</span>
              <span class="flight-port-name">${escapeHtml(f.depPort)}</span>
            </div>
            <div class="flight-arrow">─── ✈ ───</div>
            <div style="text-align:right">
              <span class="flight-port-time">${escapeHtml(f.arrTime)}</span>
              <span class="flight-port-name">${escapeHtml(f.arrPort)}</span>
            </div>
          </div>
          <div class="flight-note">${escapeHtml(f.note)}</div>
        </div>
      `
      )
      .join("");

    const paymentRulesHtml = DATA.paymentAndTaxGuide.paymentRules
      .map(
        (r) => `
        <div class="rule-item">
          <h4 class="rule-title">${escapeHtml(r.title)}</h4>
          <p class="rule-desc">${escapeHtml(r.desc)}</p>
        </div>
      `
      )
      .join("");

    const emergencyHtml = DATA.emergencyContacts
      .map(
        (em) => `
        <div class="emergency-block">
          <h4 class="em-org">${escapeHtml(em.org)}</h4>
          <p class="em-detail">${escapeHtml(em.detail)}</p>
          <div class="em-phones">
            ${em.phones
              .map(
                (ph) =>
                  `<a class="action-btn btn-map" href="tel:${escapeHtml(ph.tel)}">☎ ${escapeHtml(ph.label)}：${escapeHtml(ph.display)}</a>`
              )
              .join("")}
          </div>
        </div>
      `
      )
      .join("");

    container.innerHTML = `
      <div class="section-heading-block">
        <span class="section-kicker">PRE-TRIP &amp; TRAVEL ESSENTIALS</span>
        <h2 class="section-title">行前檢查・航班住宿・支付與緊急聯絡</h2>
        <p class="section-sub">整合出發前必帶清單、往返航班、連泊旅宿與九州當地支援資訊。</p>
      </div>

      <div class="info-card" id="packingCard">
        <div class="shop-progress-top">
          <span class="info-card-label" style="margin:0">PRE-TRIP CHECKLIST｜出發前必帶檢查表</span>
          <span class="shop-progress-count">${pkDone}/${pkTotal} (${pkPct}%)</span>
        </div>
        <div class="progress-track" style="margin:8px 0 12px">
          <div class="progress-fill" style="width:${pkPct}%"></div>
        </div>
        <div class="shop-list-rows">${packingRowsHtml}</div>
      </div>

      <div class="info-card">
        <span class="info-card-label">FLIGHTS｜往返航班</span>
        ${flightsHtml}
      </div>

      <div class="info-card">
        <span class="info-card-label">ACCOMMODATION｜六晚連泊旅宿</span>
        <h3 class="hotel-name">${escapeHtml(h.name)}</h3>
        <p class="hotel-jp">${escapeHtml(h.jpName)}</p>
        <div class="hotel-kv">
          <span class="hotel-k">入住期間</span>
          <span class="hotel-v">${escapeHtml(h.nights)}</span>
          <span class="hotel-k">入住 / 退房</span>
          <span class="hotel-v">Check-in ${escapeHtml(h.checkIn)} ／ Check-out ${escapeHtml(h.checkOut)}</span>
          <span class="hotel-k">日文地址</span>
          <span class="hotel-v">${escapeHtml(h.address)}</span>
        </div>
        <ul class="hotel-access-list">
          ${h.access.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
        </ul>
        <div class="item-actions">
          <a class="action-btn btn-map" href="${buildMapsUrl(h.mapQuery)}" target="_blank" rel="noopener">Google Maps 導航</a>
          <button class="action-btn btn-phrase" data-open-taxi="taxi-hotel" type="button">計程車大字指差し卡</button>
          <button class="action-btn" data-copy="${escapeHtml(h.address)}" type="button">複製日文地址</button>
        </div>
      </div>

      <div class="info-card">
        <span class="info-card-label">TRANSIT &amp; CASH GUIDE｜交通感應支付與現金必備提醒</span>
        ${paymentRulesHtml}
      </div>

      <div class="info-card">
        <span class="info-card-label">EMERGENCY &amp; SUPPORT｜駐福岡辦事處與緊急求助</span>
        ${emergencyHtml}
      </div>

      <div class="info-card">
        <span class="info-card-label">TIMETABLES &amp; PDF｜時刻表與離線手冊</span>
        <div class="item-actions" style="border-top:none;padding-top:2px;margin-top:4px">
          <a class="action-btn" href="https://www.amatetsu.jp/time/ogori/index.html" target="_blank" rel="noopener">D3 甘木鐵道時刻表 ↗</a>
          <a class="action-btn" href="https://www.city.dazaifu.lg.jp/site/communitybus/46670.html" target="_blank" rel="noopener">D3 太宰府まほろば号 ↗</a>
          <a class="action-btn" href="https://www.sarakurayama-cablecar.co.jp/shuttlebus/" target="_blank" rel="noopener">D4 皿倉山免費接駁巴士 ↗</a>
          <a class="action-btn" href="https://www.sarakurayama-cablecar.co.jp/timetable/" target="_blank" rel="noopener">D4 皿倉山纜車時刻表 ↗</a>
          <a class="action-btn btn-map" href="./fukuoka-kyushu-7days-mobile.pdf" target="_blank" rel="noopener">開啟手機版 PDF 手冊</a>
        </div>
      </div>
    `;
  }

  function syncActiveViewUI() {
    document.querySelectorAll(".primary-tab").forEach((btn) => {
      const active = btn.dataset.view === state.activeView;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    document.querySelectorAll(".bottom-nav-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.view === state.activeView);
    });

    const dayStripContainer = document.getElementById("dayStripContainer");
    if (dayStripContainer) {
      dayStripContainer.style.display = state.activeView === "itinerary" ? "block" : "none";
    }

    ["itinerary", "overview", "weather", "shopping", "info"].forEach((v) => {
      const panel = document.getElementById("view-" + v);
      if (panel) panel.hidden = v !== state.activeView;
    });
  }

  function setView(viewName, scrollTop) {
    state.activeView = viewName;
    syncActiveViewUI();
    if (viewName === "itinerary") {
      renderDayStrip();
      renderItineraryView();
    } else if (viewName === "overview") {
      renderOverviewView();
    } else if (viewName === "weather") {
      renderWeatherView();
    } else if (viewName === "shopping") {
      renderShoppingView();
    } else if (viewName === "info") {
      renderInfoView();
    }
    if (scrollTop) {
      const nav = document.getElementById("stickyNav");
      if (nav) {
        const y = nav.getBoundingClientRect().top + window.scrollY - 2;
        if (window.scrollY > y) window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  }

  function setDay(dayNum, scrollToNav) {
    state.activeDay = Number(dayNum);
    state.selectedMapPinIdx = 0;
    state.activeView = "itinerary";
    syncActiveViewUI();
    renderDayStrip();
    renderItineraryView();
    triggerMomijiBreeze();
    if (scrollToNav) {
      const nav = document.getElementById("stickyNav");
      if (nav) {
        const y = nav.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: Math.max(0, y - 4), behavior: "smooth" });
      }
    }
  }

  /* ========================================================================
     Ambient Falling Japanese Momiji (Maple Leaf) Canvas Engine
     ======================================================================== */
  let breezeBoost = 0;
  function triggerMomijiBreeze() {
    breezeBoost = 1.15;
  }

  function initMomijiAnimation() {
    const canvas = document.getElementById("momijiCanvas");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const COLORS = ["#A64638", "#B85B45", "#963E32", "#C1843E", "#8D4B3E"];
    let width = 0;
    let height = 0;
    let leaves = [];
    let rafId = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createLeaf(randomY) {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -24 - Math.random() * 60,
        size: 7.5 + Math.random() * 6.5,
        vy: 0.36 + Math.random() * 0.48,
        vxBase: 0.18 + Math.random() * 0.32,
        swayAmp: 0.45 + Math.random() * 0.75,
        swayFreq: 0.008 + Math.random() * 0.012,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.018,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: 0.014 + Math.random() * 0.018,
        alpha: 0.22 + Math.random() * 0.24,
        color: COLORS[Math.floor(Math.random() * COLORS.length)]
      };
    }

    function drawMomijiShape(ctx, r) {
      ctx.beginPath();
      ctx.moveTo(0, r * 0.28);
      ctx.quadraticCurveTo(r * 0.24, r * 0.36, r * 0.52, r * 0.54);
      ctx.quadraticCurveTo(r * 0.34, r * 0.26, r * 0.22, r * 0.14);
      ctx.quadraticCurveTo(r * 0.58, r * 0.16, r * 0.94, r * 0.12);
      ctx.quadraticCurveTo(r * 0.54, -r * 0.04, r * 0.28, -r * 0.06);
      ctx.quadraticCurveTo(r * 0.56, -r * 0.38, r * 0.74, -r * 0.76);
      ctx.quadraticCurveTo(r * 0.34, -r * 0.46, r * 0.15, -r * 0.26);
      ctx.quadraticCurveTo(r * 0.12, -r * 0.68, 0, -r * 1.08);
      ctx.quadraticCurveTo(-r * 0.12, -r * 0.68, -r * 0.15, -r * 0.26);
      ctx.quadraticCurveTo(-r * 0.34, -r * 0.46, -r * 0.74, -r * 0.76);
      ctx.quadraticCurveTo(-r * 0.56, -r * 0.38, -r * 0.28, -r * 0.06);
      ctx.quadraticCurveTo(-r * 0.54, -r * 0.04, -r * 0.94, r * 0.12);
      ctx.quadraticCurveTo(-r * 0.58, r * 0.16, -r * 0.22, r * 0.14);
      ctx.quadraticCurveTo(-r * 0.34, r * 0.26, -r * 0.52, r * 0.54);
      ctx.quadraticCurveTo(-r * 0.24, r * 0.36, 0, r * 0.28);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(0, r * 0.26);
      ctx.quadraticCurveTo(r * 0.08, r * 0.68, r * 0.18, r * 0.96);
      ctx.lineWidth = 0.75;
      ctx.stroke();
    }

    function populate() {
      const targetCount = width < 600 ? 10 : 14;
      leaves = [];
      for (let i = 0; i < targetCount; i++) leaves.push(createLeaf(true));
    }

    function tick() {
      if (!state.motionEnabled || document.hidden) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      breezeBoost *= 0.96;

      for (let i = 0; i < leaves.length; i++) {
        const lf = leaves[i];
        lf.phase += lf.swayFreq;
        lf.flipPhase += lf.flipSpeed;
        lf.rot += lf.rotSpeed + breezeBoost * 0.012;
        lf.y += lf.vy + breezeBoost * 0.35;
        lf.x += Math.sin(lf.phase) * lf.swayAmp + lf.vxBase * 0.4 + breezeBoost * 1.1;

        if (lf.y > height + 28 || lf.x > width + 36 || lf.x < -36) {
          leaves[i] = createLeaf(false);
          continue;
        }

        const tiltScaleY = 0.42 + 0.58 * Math.abs(Math.cos(lf.flipPhase));
        ctx.save();
        ctx.translate(lf.x, lf.y);
        ctx.rotate(lf.rot);
        ctx.scale(1, tiltScaleY);
        ctx.globalAlpha = lf.alpha;
        ctx.fillStyle = lf.color;
        ctx.strokeStyle = lf.color;
        drawMomijiShape(ctx, lf.size);
        ctx.restore();
      }
      rafId = requestAnimationFrame(tick);
    }

    function syncLoop() {
      document.body.classList.toggle("motion-paused", !state.motionEnabled);
      const toggleBtn = document.getElementById("motionToggleBtn");
      const toggleLabel = document.getElementById("motionToggleLabel");
      if (toggleBtn) toggleBtn.setAttribute("aria-pressed", String(state.motionEnabled));
      if (toggleLabel) toggleLabel.textContent = state.motionEnabled ? "動態 ON" : "動態 OFF";

      if (state.motionEnabled && !document.hidden && !rafId) {
        rafId = requestAnimationFrame(tick);
      } else if (!state.motionEnabled && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
        ctx.clearRect(0, 0, width, height);
      }
    }

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", syncLoop);
    resize();
    populate();
    syncLoop();
    return { syncLoop };
  }

  const momijiCtrl = initMomijiAnimation();

  /* ========================================================================
     Lightbox Handling
     ======================================================================== */
  function openLightbox(src, caption) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightboxImg");
    const cap = document.getElementById("lightboxCaption");
    if (!lb || !img) return;
    img.src = src;
    img.alt = caption || "";
    if (cap) cap.textContent = caption || "";
    lb.hidden = false;
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (lb) lb.hidden = true;
  }

  /* ========================================================================
     Event Delegation
     ======================================================================== */
  document.addEventListener("click", (e) => {
    if (e.target.closest("#themeToggleBtn")) {
      state.nightMode = !state.nightMode;
      saveJSON(STORAGE_KEY_THEME, state.nightMode);
      syncThemeUI();
      showToast(state.nightMode ? "已切換至「宵墨・提燈」夜間模式" : "已切換至「生成色・和紙」日間模式");
      return;
    }

    if (e.target.closest("#motionToggleBtn")) {
      state.motionEnabled = !state.motionEnabled;
      saveJSON(STORAGE_KEY_MOTION, state.motionEnabled);
      if (momijiCtrl) momijiCtrl.syncLoop();
      showToast(state.motionEnabled ? "已開啟飄落紅葉與列車動態" : "已暫停背景動態效果");
      return;
    }

    if (e.target.closest("#quickPhraseBtn")) {
      openPhraseModal();
      return;
    }

    const openTaxiBtn = e.target.closest("[data-open-taxi]");
    if (openTaxiBtn) {
      openPhraseModal("phr-taxi", openTaxiBtn.dataset.openTaxi);
      return;
    }

    const selectTaxiBtn = e.target.closest("[data-select-taxi]");
    if (selectTaxiBtn) {
      state.activeTaxiDestId = selectTaxiBtn.dataset.selectTaxi;
      renderPhraseModalContent();
      return;
    }

    const openPhraseBtn = e.target.closest("[data-open-phrase]");
    if (openPhraseBtn) {
      openPhraseModal(openPhraseBtn.dataset.openPhrase);
      return;
    }

    const selectPhraseBtn = e.target.closest("[data-select-phrase]");
    if (selectPhraseBtn) {
      state.activePhraseId = selectPhraseBtn.dataset.selectPhrase;
      renderPhraseModalContent();
      return;
    }

    if (e.target.id === "phraseModal" || e.target.closest("#phraseCloseBtn")) {
      closePhraseModal();
      return;
    }

    if (e.target.closest("[data-goto-packing]")) {
      setView("info", true);
      setTimeout(() => {
        const card = document.getElementById("packingCard");
        if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
      return;
    }

    const ezuPin = e.target.closest("[data-ezu-pin]");
    if (ezuPin) {
      state.selectedMapPinIdx = Number(ezuPin.dataset.ezuPin) || 0;
      const dayObj = DATA.days.find((d) => d.day === state.activeDay) || DATA.days[0];
      const wrap = document.getElementById("dayEzuContainer");
      if (wrap && window.ILLUSTRATED_MAPS) {
        wrap.innerHTML = window.ILLUSTRATED_MAPS.renderDayIllustratedMap(dayObj, state.selectedMapPinIdx);
      }
      return;
    }

    const scrollItemBtn = e.target.closest("[data-scroll-item]");
    if (scrollItemBtn) {
      const idx = scrollItemBtn.dataset.scrollItem;
      const targetEl = document.getElementById("day-item-" + idx);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    const stampBtn = e.target.closest("[data-toggle-stamp]");
    if (stampBtn) {
      const sid = stampBtn.dataset.toggleStamp;
      const stObj = DATA.stamps.find((s) => s.id === sid);
      if (state.stampMap[sid]) {
        delete state.stampMap[sid];
        showToast(`已移除「${stObj ? stObj.title : ""}」朱印`);
      } else {
        state.stampMap[sid] = true;
        showToast(`已蓋上「${stObj ? stObj.title : ""}」紀念御朱印！`);
      }
      saveJSON(STORAGE_KEY_STAMPS, state.stampMap);
      if (state.activeView === "itinerary") renderItineraryView();
      if (state.activeView === "overview") renderOverviewView();
      return;
    }

    const jpyAddBtn = e.target.closest("[data-jpy-add]");
    if (jpyAddBtn) {
      const addVal = Number(jpyAddBtn.dataset.jpyAdd) || 0;
      if (addVal === 5500) state.jpyAmount = 5500;
      else state.jpyAmount = (Number(state.jpyAmount) || 0) + addVal;
      const inp = document.getElementById("calcJpyInput");
      if (inp) inp.value = state.jpyAmount;
      updateCalcNumbersOnly();
      return;
    }

    if (e.target.closest("[data-jpy-clear]")) {
      state.jpyAmount = 0;
      const inp = document.getElementById("calcJpyInput");
      if (inp) inp.value = 0;
      updateCalcNumbersOnly();
      return;
    }

    const artFig = e.target.closest("[data-lightbox-src]");
    if (artFig) {
      openLightbox(artFig.dataset.lightboxSrc, artFig.dataset.lightboxCaption);
      return;
    }

    if (e.target.id === "lightbox" || e.target.closest("#lightboxClose")) {
      closeLightbox();
      return;
    }

    const viewBtn = e.target.closest("[data-view]");
    if (viewBtn) {
      setView(viewBtn.dataset.view, true);
      return;
    }

    const dayBtn = e.target.closest("[data-day]");
    if (dayBtn) {
      setDay(dayBtn.dataset.day, true);
      return;
    }

    const gotoBtn = e.target.closest("[data-goto-day]");
    if (gotoBtn && gotoBtn.dataset.gotoDay) {
      setDay(gotoBtn.dataset.gotoDay, true);
      return;
    }

    const jumpCard = e.target.closest("[data-jump-day]");
    if (jumpCard) {
      setDay(jumpCard.dataset.jumpDay, true);
      return;
    }

    const filterBtn = e.target.closest("[data-shop-filter]");
    if (filterBtn) {
      state.shopFilter = filterBtn.dataset.shopFilter;
      renderShoppingView();
      return;
    }

    if (e.target.id === "refreshWeatherBtn") {
      fetchLiveWeatherForecast(true);
      return;
    }

    if (e.target.id === "resetShopsBtn") {
      state.checkedMap = {};
      saveJSON(STORAGE_KEY_CHECKS, state.checkedMap);
      updateCounters();
      renderShoppingView();
      showToast("已重置買物勾選狀態");
      return;
    }

    const removeBtn = e.target.closest("[data-remove-custom]");
    if (removeBtn) {
      const id = removeBtn.dataset.removeCustom;
      state.customShops = state.customShops.filter((c) => c.id !== id);
      delete state.checkedMap[id];
      saveJSON(STORAGE_KEY_CUSTOM, state.customShops);
      saveJSON(STORAGE_KEY_CHECKS, state.checkedMap);
      updateCounters();
      renderShoppingView();
      return;
    }

    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      const text = copyBtn.dataset.copy;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast("已複製飯店日文地址"));
      } else {
        showToast(text);
      }
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target.id === "calcJpyInput") {
      state.jpyAmount = Math.max(0, Number(e.target.value) || 0);
      updateCalcNumbersOnly();
    } else if (e.target.id === "calcRateInput") {
      const r = Number(e.target.value);
      if (r > 0) {
        state.jpyRate = r;
        saveJSON(STORAGE_KEY_RATE, r);
        updateCalcNumbersOnly();
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closePhraseModal();
    }
  });

  document.addEventListener("change", (e) => {
    const cb = e.target.closest("input[data-shop-id]");
    if (cb) {
      const id = cb.dataset.shopId;
      if (cb.checked) state.checkedMap[id] = true;
      else delete state.checkedMap[id];
      saveJSON(STORAGE_KEY_CHECKS, state.checkedMap);
      updateCounters();

      if (state.activeView === "shopping") {
        renderShoppingView();
      } else {
        const label = cb.closest(".shop-check-item");
        if (label) label.classList.toggle("is-checked", cb.checked);
      }
      return;
    }

    const pkCb = e.target.closest("input[data-pack-id]");
    if (pkCb) {
      const pid = pkCb.dataset.packId;
      if (pkCb.checked) state.packingMap[pid] = true;
      else delete state.packingMap[pid];
      saveJSON(STORAGE_KEY_PACKING, state.packingMap);
      renderInfoView();
    }
  });

  document.addEventListener("submit", (e) => {
    if (e.target.id !== "customShopForm") return;
    e.preventDefault();
    const input = document.getElementById("customShopInput");
    const val = (input.value || "").trim();
    if (!val) return;
    state.customShops.unshift({ id: "custom-" + Date.now(), name: val });
    saveJSON(STORAGE_KEY_CUSTOM, state.customShops);
    input.value = "";
    updateCounters();
    renderShoppingView();
    showToast("已加入個人買物備忘");
  });

  /* ========================================================================
     Initialization (Auto-select today during trip + URL hash support)
     ======================================================================== */
  const todayDuringTrip = DATA.days.find((d) => d.isoDate === JP_NOW.isoDate);
  if (todayDuringTrip) {
    state.activeDay = todayDuringTrip.day;
  }

  const initHash = (window.location.hash || "").replace("#", "").toLowerCase();
  if (["itinerary", "overview", "weather", "shopping", "info"].includes(initHash)) {
    state.activeView = initHash;
  } else if (/^d[1-7]$/.test(initHash)) {
    state.activeDay = Number(initHash.slice(1));
  } else if (initHash === "night") {
    state.nightMode = true;
  }

  syncThemeUI();
  renderTripStatusBanner();
  updateCounters();
  setView(state.activeView, false);
  if (initHash.startsWith("taxi-")) {
    openPhraseModal("phr-taxi", initHash);
  }
  fetchLiveWeatherForecast(false);
  fetchLiveJpyRate();
})();
