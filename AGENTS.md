# `world-words` 專案規範

- 顯示名稱：繁體中文「世界微光詞」、英文「World Words」。
- 定位：【主題式一鍵短句母版 1 號旗艦】極簡紙卡母版介面，80% 留白素紙卡，收錄 1,159 則真實可考的世界微光詞彙（`zh-TW` / `en` 雙語釋義，外殼與說明支援 18 語系）。
- 現行狀態：`v002 · Beta`（`version.js` 保持標準格式 `const RELEASE = 'v002';`，畫面版號旁低調顯示 `· Beta`）。
- 嚴守 `../webapp-kit/docs/TASTE.md`：極簡手作棉紙質感、零廉價雞湯與說教、零滿屏 emoji、零外部執行期 CDN、零上傳隱私、主按鈕 ≥ 44×44px、桌機與手機直橫向零水平溢位。
- 資料保存：所有狀態（洗牌順序、書籤、語言、音效、雙語顯示偏好）僅存本機 `localStorage`（鍵名 `world-words:state:v1`，帶 `schemaVersion: 1`，全部讀寫包 `try/catch`）。
- 單檔離線版：`offline.html` 由 `node tools/offline.mjs` 產生，保留 `feedback` 與 `otherApps` 官方連結白名單，Google 搜尋連結由 `app.js` 動態透過 `setAttribute('href', ...)` 設定，離線靜態頁零外部資源請求。
- 發布流程：透過 `../webapp-kit/tools/publish-app.mjs world-words --publish --auto-queue` 發布並投遞公開目錄佇列；建倉前須先通過 `../webapp-kit/tools/gh-throttle.mjs`。
- 詳見 `docs/HANDOFF.md`、`docs/KNOWLEDGE.md` 與 `docs/RIGHTS.md`。
