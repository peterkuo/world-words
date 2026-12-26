# 專案交接（world-words）

## 目標與使用情境
- **產品定位**：【主題式一鍵短句母版 1 號旗艦】「世界微光詞」（World Words），純靜態單頁極簡紙卡 App，收錄 **1,159 則**真實可考的世界語言好詞、季節語、氣象、建築工藝與生活美學詞彙。
- **裝置優先順序**：一般全裝置工具（手機單手拇指優先，兼顧平板、手機橫向與桌機鍵盤滑鼠）。
- **核心操作**：頂部 4 位數等寬編號（`0001 / 1159`）＋語系標籤＋極簡書籤按鈕；底部單手三鍵：「抽下一句」（整副洗牌不重複＋可開關翻紙音效）、「Google 深挖 ↗」（每則獨立精準搜尋關鍵字開新分頁）、「分享這一句」（URL hash `#id` 鎖定該卡）；本機書籤與偏好收進「？」。

## 使用者已確認的偏好、專案例外及原因
- 首版由總控全權授權直接開工、驗收、發布與收尾；`v002 · Beta` 由使用者明確授權擴充至至少 1,000 則語料並直接完成驗收、提交、推送與收尾。
- 標記為 `v003 · Beta`（`version.js` 保持標準格式 `const RELEASE = 'v003';`，頁首與版本區視覺呈現 `v003 · Beta`；`sw.js` 與 `versions.js` 均動態讀取 `version.js` 的 `RELEASE`）。
- 釋義專案例外：1,159 則詞條意境與考據以 `zh-TW` 與 `en` 精雕撰寫，其餘 16 語系完整翻譯操作按鈕、書籤管理、偏好設定、使用說明、分享／安裝與意見箱外殼（含 18 語系 `guideShuffle` 數量同步更新，俄文 `1 159 слов`、孟加拉文 `১,১৫৯`），釋義區優雅回退英文（已在 `？` 內誠實標註）。
- 分享按鈕歸類（R053）：屬於「帶 `#id` 參數內容卡／互動分享型」，因此將「分享這一句」置於主頁底部拇指區。

## 檔案分工、資料保存、版本與快取機制
- `index.html` / `style.css` / `app.js`：紙卡主畫面、無印棉紙質感 CSS Design Tokens、4 位數等寬編號（`pad4`，`flex-shrink: 0`＋`tabular-nums` 零抖動）、洗牌與書籤互動邏輯、快捷鍵與錯誤逃生條。
- `words.js`：**1,159 則**真實可考詞彙資料（`v001` 原有 163 則原序原 ID 完整保留，往後追加 996 則：涵蓋日本二十四節氣與七十二候、雨雪風光與建築茶工藝、華語／台語／粵語／客語美學、韓文／越文／泰文／馬來印尼／他加祿／夏威夷／毛利、北歐／凱爾特／斯拉夫／波羅的海／匈牙利、德／奧／荷／法、西／加泰隆／加利西亞／巴斯克／葡／義、希臘／土耳其／阿拉伯／波斯／希伯來／亞美尼亞／喬治亞／梵印烏孟坦、英文罕見自然建築書誌色名，以及非洲／美洲原住民／拉丁／藏蒙中亞文化詞，橫跨 157 種語系／子傳統標籤；每則必備獨特 kebab-case `id`、原詞、原書寫系統、讀音、語系、意境標籤、中英意境、考據註記與精準 Google 查詢詞）。
- `locales.js`：18 語系完整介面字典與 `matchLanguage` / `detectLanguage`。
- `site.js` / `sw.js` / `download.js` / `versions.js` / `version.js`：沿用 `webapp-kit` 標準手動／瀏覽器雙快取隔離、GoatCounter（`/world-words/`）與歷史版本按需載入架構（`sw.js` 與 `versions.js` 動態讀取 `version.js`）。
- `localStorage`：單一鍵 `world-words:state:v1`（`schemaVersion: 1`），儲存 `{ lang, sound, bilingual, deck, cursor, bookmarks }`，全包 `try/catch`；舊版 163 張 `deck` 升級 `v002` 時會自動重洗 1,159 張新牌庫並完整保留既有的 `bookmarks`、語言與偏好。

## 單檔離線版產生與驗收、授權和素材來源
- `offline.html` 由 `node tools/offline.mjs` 產生，內嵌 CSS、JS、`words.js` 與 MIT `LICENSE`，保留 `#feedback` 與 `#otherApps` 兩個官方連結，零外部執行期 CDN。
- `tools/history.mjs` 嚴格限制 `localStorage.(getItem|setItem|removeItem)(` 直接呼叫並加入 CSP 沙盒。
- 授權與權利細節見 `docs/RIGHTS.md`。

## 本次更新的通用偏好與範本同步狀態
- 開工查核（2026-12-25）：已讀 `C:\projects\webApp\AGENTS.md`、`webapp-kit\AGENTS.md`、`webapp-kit\START.md`、`webapp-kit\docs\TASTE.md`、`design.md`、`languages.md`、`legal.md`、`publishing.md`。
- 適用項目已全數於首版一次納入（R034、R042 純文字 `by TaiOne` + 其他應用程式連結、統一意見許願箱連結、18 語系、`viewport-fit=cover` + `--top-gap`、零外部 CDN、穩定性底線）。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- Local 清單（`catalog.local`）：已登記 `world-words`（世界微光詞）；`catalog.mjs --refresh` 於本機網路環境連向 `github.io` 時曾逾時（本機連 `*.github.io:443` 連線逾時），待網路可達或 `webApps` 視窗刷新時再核對。
- GitHub 公開目錄投遞箱：已透過 `node ../webapp-kit/tools/publish-app.mjs world-words --sync --queue` 排入投遞佇列（`directory_queue` `id: 33`，`status: pending`，`v001`），待 `webApps` 專屬視窗執行 `flush` 合併公告。

## 本機預覽、測試、建置及發布指令
```powershell
node tools/icons.mjs
node tools/offline.mjs
node --test tools/verify.mjs
node tools/preview.mjs
node ../webapp-kit/tools/stability-lint.mjs world-words
node ../webapp-kit/tools/stability-smoke.mjs world-words
```

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 儲存庫：`https://github.com/peterkuo/world-words`（公開，分支 `main`）
- Pages 來源：`main` 分支根目錄 `/`，`https_enforced: true`
- 正式網址：`https://peterkuo.github.io/world-words/`
- 首次發布提交：`0c3e11043a323f9d3a4ea6c6776ec87dfa7c8fc7`（`pages-build-deployment`：`51767409187` 成功）
- CI 修復提交：`09657095a7e5a8bd070055046ca71c4fabb60f64`（修正 `tools/smoke.mjs` 誤傳 `URL` 給 `pathToFileURL`；不改變交付內容，維持 `v001 · Beta`）
- GitHub Actions 驗證：`Verify Web App`（`51768099402`）全綠通過（含靜態離線驗證、Playwright 桌機＋手機煙霧測試、以及雲端 `Post-deploy Pages smoke check`）；`pages-build-deployment`（`51768097999`）成功。

## 已測項目與結果、實機待測項目
- 自動化測試（2026-12-26，`v003 · Beta` — 依 `docs/REVIEW.md` 完成 Top 3 與關鍵 Bug 修繕）：
  - **修繕項目**：
    1. 新增記憶體層級 `historyStack`（上限 200 筆）、紙卡左上低調「上一張（`#prevBtn`）」按鈕與 `←`（`ArrowLeft`）快捷鍵；從書籤或 `#id` 連結開啟改為「插播檢視」而不覆蓋 `state.cursor`，確保洗牌進度不跳號。
    2. 修正鍵盤監聽：`ArrowRight`／`ArrowLeft` 不再因按鈕取得焦點而失效（僅 `Space` 避開按鈕／連結）。
    3. 修復書籤刪除 Toast Undo 被 `<dialog id="helpDialog">` Top Layer 遮罩吃掉問題：`#toast` 升級為 `popover="manual"`（R098）搭配 `showPopover()`／`hidePopover()`（並保留舊瀏覽器 fallback）。
    4. 升級桌機剪貼簿分享（`shareCurrentCard()`）：改複製「詞彙（原字）— 意境釋義＋換行＋專屬 `#id` 網址」，同步更新 18 語系 `copied`、`prevCard`、`glossFallbackHint` 與 `guideShortcuts`。
    5. 版面與細節打磨：補上 `.word-pron:empty { display: none; }`、手機版保留精簡 `.card-tag` 意境標籤、換卡淡出時序對齊 `180ms`、非 `zh-TW`/`en` 介面於紙卡底加極淡英文釋義提示、精簡 `?` 內說明段落，並將 `manifest.webmanifest` 色碼對齊 `#f5f1e8`。
  - **測試結果**：
    - `node tools/offline.mjs`：重建離線單檔通過。
    - `node --test tools/verify.mjs`：**15/15 PASS**。
    - `node ../webapp-kit/tools/stability-lint.mjs world-words --strict`：**PASS（0 error, 0 warn）**。
    - `node ../webapp-kit/tools/stability-smoke.mjs world-words`：**PASS（5/5 gates）**。
- 自動化測試（2026-12-25，`v002 · Beta`）：
  - 語料程式嚴格稽核：**1,159 則**（原 163 則原序原 ID 完整保留＋新增 996 則）、**0 重複 ID**、**0 重複主詞**、**0 重複中英釋義**、**0 缺欄**、**0 簡體字滲漏**，橫跨 157 種語系／子傳統標籤；8 大標籤分布：`light 212 / warmth 177 / nature 155 / gathering 149 / craft 143 / solitude 138 / memory 115 / wander 70`。
  - `node --test tools/verify.mjs`：**15/15 PASS**（門檻升級至 `>= 1000`，新增重複中英釋義與新詞抽查、18 語系完整度、離線單檔一致性、SW 預快取、`preview.mjs` 放行清單、GoatCounter 隱私隔離、歷史封存拒絕連網／未授權檔、無孤兒互動控件）。
  - `node ../webapp-kit/tools/stability-lint.mjs world-words --strict`：**PASS（0 error, 0 warn）**。
  - `node ../webapp-kit/tools/stability-smoke.mjs world-words`：**PASS（5/5 gates）**。
  - 無頭 Edge CDP 深度功能與版面驗收：舊版 `v001`（163 張）`localStorage` 升級自動重建 1,159 張牌庫且完整保留書籤；4 位數等寬編號 `0001 / 1159` 至 `1159 / 1159` 單行高度 `20.8px`、寬度 `88.7px`、`jitterPx: 0`；桌機（`1280×800`）、手機（`390×844`）與橫向（`844×390`）搭配 `zh-TW`/`en`/`de`/`ar`（RTL）及最長語系標籤零溢位、書籤鍵 ≥ 44×44px 且全程可見；`file://offline.html#sila` 零錯誤。
- 實機待測：iPhone / iPad Safari 與 Android Chrome 加入主畫面預填名稱、實體翻紙音效體感、單手長時間拇指舒適度。

## 已知限制與下一步
- 詞條釋義目前提供 `zh-TW` 與 `en`（其他 16 語系外殼完整，詞條回退英文）。
- 轉正式版（移除 `Beta` 標記）前，依規範須先執行 5 角色黑盒假人驗貨（Persona QA）。
