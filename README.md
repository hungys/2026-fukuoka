# 福岡・九州 初冬七日旅帖 (2026.11.29 – 12.05)

日系簡約風格的 **福岡・九州七日遊行程手冊**，提供「手機友善互動式網頁」與「9:16 手機直式滿版 PDF」雙版本，可直接部署至 GitHub Pages。

## 專案結構

- `index.html` — 互動式行程手冊首頁（純靜態 HTML，免建置）
- `assets/styles.css` — 日系和紙日間／「宵墨・提燈」夜間雙主題設計系統與列車軌道動畫
- `assets/itinerary-data.js` — 七日行程、座標、天氣穿搭、名店禮儀與現金提醒、指差し日文卡、行前檢查表與緊急聯絡資料
- `assets/illustrated-maps.js` — 免金鑰手繪風互動散策繪地圖引擎（`D1`–`D7` 向量繪地圖 ＋ 九州全覽水墨地圖，支援離線與夜間模式）
- `assets/app.js` — 自動定位今日與倒數、手繪地圖互動預覽、旅の御朱印集章冊、日圓免稅試算器、指差し全螢幕溝通卡、飄落紅葉與列車動畫
- `assets/cover-illustration.jpg` — 初冬鳥居・楓紅・高千穗峽水墨淡彩封面插畫
- `assets/og-image.jpg` — 1200×630 Open Graph 社群分享預覽圖（支援 LINE、iMessage、Facebook、X）
- `assets/favicon.svg` / `apple-touch-icon.png` / `site.webmanifest` — 日系圓相鳥居紅葉 App 圖示與 PWA 主畫面設定
- `assets/kyushu-overview-map.jpg` — 九州初冬手繪風全覽水墨地圖
- `assets/spots/` — 十處重要景點專屬日系水墨淡彩插畫
- `fukuoka-kyushu-7days-mobile.pdf` — 手機螢幕直式滿版離線行程手冊 PDF（共 24 頁，含九州全覽繪圖、天氣穿搭、支付退稅、計程車與指差し日文、行前檢查與緊急聯絡）
- `.nojekyll` — GitHub Pages 靜態資源直出設定

## 部署至 GitHub Pages

1. 在 GitHub 建立新的 Repository（例如 `fukuoka-trip`），並將本資料夾推送上去：
   ```bash
   git init
   git add .
   git commit -m "Add Fukuoka & Kyushu 7-day travel handbook"
   git branch -M main
   git remote add origin https://github.com/<你的帳號>/<你的Repo名稱>.git
   git push -u origin main
   ```
2. 前往 GitHub Repository 的 **Settings → Pages**。
3. 在 **Build and deployment → Source** 選擇 **Deploy from a branch**，Branch 選擇 `main` / `/ (root)` 後點擊 **Save**。
4. 等待約 1 分鐘即可透過 `https://<你的帳號>.github.io/<你的Repo名稱>/` 在手機上開啟使用（亦可加入 iPhone / Android 主畫面當作隨身旅遊 App）。
