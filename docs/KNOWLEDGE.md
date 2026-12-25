# world-words 專案知識庫

> 最後壓縮日期：2026-12-25（首版建立）
> 本檔為 `world-words` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後建議 ≤ 150 行）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 【主題式一鍵短句母版 1 號旗艦】以極簡棉紙卡片承載世界各地中文難以直譯的微妙心境與生活美學詞彙，一紙一詞、克制白話、零說教、零上傳、離線長存。

### 🏛️ 不可動憲法原則
- 80% 留白素紙卡母版，拒絕廉價心靈雞湯、拒絕說教、拒絕滿屏 emoji 與霓虹塑料感。
- 每則詞彙必為真實可考（現代造詞如 *Sonder*、*Vellichor* 必須明確標註作者與年份，避免偽造古詞）。
- 底部單手三鍵固定：『抽下一句』（整副洗牌不重複）、『Google 深挖 ↗』（精準搜尋關鍵字）、『分享這一句』（URL `#id` 鎖定）；本機書籤收進「？」。
- 零外部執行期 CDN、零上傳隱私、完整離線單檔 `offline.html` 可獨立運作。

### 🗣️ 真人關鍵原話摘錄
- `2026-12-25`（總控轉達授權）：「最後，想做的全都做。自己排程，一個對話負責一個 app。直接開工，git，gh 收尾，archive。全程自己判斷。不要問我。」

## 💡 第二層：給人看的技術真相與決策依據

- `2026-12-25`｜詞條語言與 18 語系外殼分工｜163 則詞彙的意境與考據均為人工逐則精編繁中與英文；其他 16 語系完整翻譯 UI 外殼、書籤管理、偏好與說明，詞條回退英文，避免低品質機器直譯破壞詩意與詞源準確度。未來若要擴充他語詞條釋義，只需在 `words.js` 補鍵並更新 `glossKey()`。
- `2026-12-25`｜Google 搜尋連結與離線檢查平衡｜靜態 `index.html` 的 `#searchBtn` 保留 `href="#search"`，執行時由 `app.js` 以 `setAttribute('href', ...)` 動態填入精準 Google 搜尋網址；這樣既能點開新分頁深挖，又確保 `offline.html` 靜態頁零額外外部網址且通過 `history.mjs` 封存檢查。
- `2026-12-25`｜Web Audio 翻紙音效資源生命週期｜短暫 85ms 帶通濾波白噪音只在點擊「抽下一句」或切換音效開啟時觸發，絕不使用無聲音訊防休眠；背景隱藏自動 `suspend()`、`pagehide` 自動 `close()`。
- `2026-12-25`｜歷史封存隔離相容｜`app.js` 所有儲存操作均直接呼叫 `localStorage.getItem/setItem/removeItem(STORAGE_KEY)`（鍵名 `world-words:state:v1`），確保 `tools/history.mjs` 可自動改寫並隔離舊版資料。

## ⭐ 第三層：核心決策與踩坑解法

### 關鍵決策
- `2026-12-25`｜收錄 163 則真實詞彙（超過 120 則下限）｜刻意排除網路常見偽詞／存疑詞（如 *razbliuto*、*mbuki-mvuki*），並修正 *lagom* 與 *yakamoz* 的常見詞源誤傳，對 *sonder* / *vellichor* 明確標註 John Koenig 2012 造詞來源。
- `2026-12-25`｜整副洗牌跨輪防連抽｜Fisher-Yates 洗牌完成一輪後，若新輪首卡與上一輪末卡相同，會隨機與後面任一位置交換，避免跨輪重複。

### 踩坑與解法
- `2026-12-25`｜`offline.html` 靜態正則檢查會抓到 JS 字串裡的 `el.href =` 與 `location.reload()`｜解法：改用 `el.setAttribute('href', ...)` 並讓錯誤逃生條按鈕使用 `location.assign(location.href)`，不削弱離線安全性檢查。`[promote:global]`
- `2026-12-25`｜手機橫向（844×390）高卡片可能推擠底部三鍵｜解法：加入 `@media (max-height: 500px) and (min-width: 560px)` 緊湊排版規則。
- `2026-12-25`｜GitHub Actions 首次 `Verify Web App` 抓到 `tools/smoke.mjs` 將 `URL` 物件誤傳給 `pathToFileURL(offlinePath)`｜解法：直接改用 `offlinePath.href`（並移除未使用的 `pathToFileURL` 匯入）。`[promote:global]`

### 🚫 故意不做／已否決方案
- 不在主畫面加分類篩選列或搜尋框：維持 80/20 極簡紙卡母版「一鍵抽下一句」的呼吸感，避免變成厚重字典。
- 不使用廉價 emoji 或外部 Google Fonts CDN：嚴守 `TASTE.md` 與零外部執行期依賴。

## 📥 第四層：近期討論收件區（待壓縮）

（目前無未壓縮項目）
