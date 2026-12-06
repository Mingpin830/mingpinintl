# 鳴品國際貿易有限公司官網 · 更新包（12.9 · 最終版）

本資料夾為依據 2026-12-06 三輪截圖標註重新調整後的完整官網檔案，含英文版與繁體中文版，可直接上傳至 GitHub 倉庫 `Mingpin830/mingpinintl`（Cloudflare Pages 自動部署）。

---

## 零之前、最終版更新（12.9 · 2026-12-06 第三輪）

依最新截圖標註再做以下微調：

1. **關於我們頁**：第三段右下方全球供貨圖**放大至約三分之二寬度**（原本 320px 偏小），第三段文字在左側佔其餘空間；圖片清晰、非破圖。
2. **左側欄位右移**：產品列表頁、產品詳情頁、聯絡頁左側欄（產品分類 / 聯絡人卡片）**向右微移約 10px**，不再貼齊最左邊緣。
3. **清除各模組多餘空白**：註冊資訊卡不再縱向拉伸；詳情大圖高度、精選與相關產品區塊上下留白、頁面上下的區段間距與頁腳高度一併收緊，畫面更緊湊。
4. **產品詳情頁**：詳細描述只含「產品名稱、料號、適用於、頻率範圍」四項（已確認）；規格表上方藍色標題欄「產品規格 · 華為 HW」已移除；相關產品表格藍色表頭列已移除。

---

## 零、第二版更新（2026-12-06 追加）

依新一輪截圖標註再做以下調整：

1. **清除左右空白**：產品列表頁、產品詳情頁、聯絡頁原本內容只有 1000px 寬、兩側留白，已改為全站最大寬度 1680px 並鋪滿視窗，左右不再有大片空白。
2. **產品詳情頁詳細描述精簡**：只保留「產品名稱、料號、適用於、頻率範圍」四項，移除「庫存每日變動…所有產品均有翻新質保」等附加說明；規格表內容完整保留。
3. **關於我們頁重排**：第三段文字在左、全球供貨圖在右並排呈現（圖為真實圖片，不再是破圖）。
4. **聯絡我們頁重排**：
   - 左側：產品品類欄；其**下方**為聯絡人卡片（聯絡人 Mr. Ray、職位「銷售經理」、WhatsApp、WeChat、Email + 郵件/微信/WhatsApp 三個小圖示）。
   - 右側：公司名稱、地址、公司網址依次逐行排列；下方為「咨詢主題」輸入框 + 「咨詢內容」文本框 + 立即聯繫按鈕。

---

## 一、第一版更新內容（依截圖標註）

### 1. 首頁（index.html / tc/index.html）
- 右側紅框區域：**放置地球儀圖片**（`images/globe.png`，科技感發光地球，緩慢旋轉）。
- 背景維持漸層深藍至亮藍，保留虛線節點裝飾，不放置產品環繞。

### 2. 關於我們（about.html / tc/about.html）
- 「全球供貨圖」（`images/global-supply.png`，藍色地球網絡圖）**放在第三段右下方**，以小卡片形式呈現，**不再使用橫幅**。
- 其餘段落文字、註冊資訊（含狀態「全新 / 翻新 / 原厂」）維持原樣。

### 3. 產品詳情頁（product.html / tc/product.html）
- **移除**規格表上方的藍色標題欄「產品規格 · 華為 HW」。
- **移除**相關產品表格的藍色表頭行「產品名稱 / 型號 / 料號」。
- 保留規格表內容、詳細描述、相關產品流動瀏覽（Carousel）。

### 4. 聯絡我們（contact.html / tc/contact.html）
- 頁面上方：**放置雙方握手圖片**（`images/handshake.png`，完整顯示不裁切）。
- 左側：**產品品類欄**（所有產品 / 愛立信 / 諾基亞 / 華為 / 中興 / 西門子 / 阿爾卡特 / 馬可尼）。
- 中間：**改為聯絡人卡片**（Mr. Ray · Sales Manager，WhatsApp / WeChat / Email）。
- 右側：**改為公司地址欄**，下方**新增主題欄**（Subject 輸入框），下方**保留咨詢框**（textarea + 字數 0/3000 + 橙色「立即聯繫」按鈕）。
- 底部三個圖示：**改為對應的小圖示**（信封 / 微信 / WhatsApp 的 SVG 圖示）。
- 點擊「立即聯繫」會開啟郵件軟體，Subject 欄內容會帶入郵件主題，寄至 `chenleiming830@gmail.com`。

### 5. 索取報價（quote.html / tc/quote.html）
- 維持 Seeker 816 表單樣式獨立頁面：From / To / Subject（預設 `Can you provide me a quote`）/ 信息框 / 勾選項 / 橙色 Send 按鈕。

### 6. 圖片修復
- 修復 `images/` 中三張原本損壞（實為 HTML 錯誤頁）的產品圖：`afmu-...png`、`ismb-...png`、`pmu-...png`，已替換為真實產品圖片。

---

## 二、檔案結構

```
12.8/
├── index.html          # 英文首頁
├── about.html          # 英文關於我們
├── products.html       # 英文產品列表
├── product.html        # 英文產品詳情
├── contact.html        # 英文聯絡我們
├── quote.html          # 英文索取報價
├── privacy.html        # 英文隱私權政策
├── trademark.html      # 英文商標聲明
├── tc/                 # 繁體中文版（同上 8 個頁面）
├── images/             # 所有圖片（globe / handshake / global-supply / 產品圖）
├── main.js             # 全站邏輯與雙語字典
├── style.css           # 全站樣式
├── mingpin_logo_*.png  # 網站 Logo
├── _redirects          # Cloudflare Pages 重定向規則
├── .pages.yml          # Pages 設定（可選上傳）
├── data/products.json  # 產品資料（可選上傳）
├── previews/           # 10 張頁面預覽截圖（不需上傳）
└── mingpinintl-update.zip  # 完整上傳包（解壓後全選拖入 GitHub）
```

---

## 三、雙語說明

- 每個頁面右上角可切換 `English / 繁體中文`。
- 所有翻譯集中在 `main.js` 的 `I18N` 字典（`zh` / `en` 兩段）。
- 產品型號與料號保持原文不翻譯。
- 官網統一郵箱：`chenleiming830@gmail.com`。

---

## 四、上傳步驟（GitHub → Cloudflare Pages）

1. 解壓 `mingpinintl-update.zip`，得到資料夾內容。
2. 開啟 https://github.com/Mingpin830/mingpinintl/upload/main （**網址末尾必須帶 `/main`**，否則會出現 HTTP ERROR 400），或從倉庫首頁點 **Add file → Upload files** 進入。
3. 全選解壓後資料夾內的**所有內容**（外層資料夾本身不要選），整體拖入上傳框。
4. 確認檔案列表中包含：
   - 根目錄 `style.css`、`main.js`、`index.html`、`about.html`、`products.html`、`product.html`、`contact.html`、`quote.html`
   - `images/globe.png`、`images/handshake.png`、`images/global-supply.png` 及產品圖
   - `tc/` 下有 8 個繁中頁面
5. 提交資訊填：`依截圖標註更新官網：首頁地球儀、關於頁供貨圖、詳情頁去藍條、聯絡頁重構`
6. 保持「直接提交到 main 分支」，點綠色 **Commit changes**。
7. 等 Cloudflare Pages 自動部署完成（1–3 分鐘），開啟 https://www.mingpinintl.com 並按 `Ctrl+F5` 強制刷新。

---

## 五、常見問題

**Q：上傳後網站還是舊樣子？**
A：確認 Cloudflare → Workers & Pages → mingpinintl → Deployments 最新一條是否 Success；瀏覽器按 `Ctrl+F5` 清快取。

**Q：出現 HTTP ERROR 400？**
A：上傳網址末尾要加 `/main`，或改用倉庫首頁 Add file → Upload files 進入；仍失敗則換無痕窗口。

**Q：圖片沒顯示？**
A：確認 `images/` 資料夾是**整個資料夾**拖入（檔案列表顯示 `images/globe.png` 這類帶路徑的名稱），不是只拖單張圖片到根目錄。

**Q：线上出问题要回滚？**
A：Cloudflare → Deployments → 找上一次成功的部署 → 點 **Rollback** 即可恢復。

---

## 六、關鍵資訊

- 域名：`mingpinintl.com`（Dynadot 註冊商，Nameserver 指向 Cloudflare）
- 託管：Cloudflare Pages + GitHub 倉庫 `Mingpin830/mingpinintl`
- 郵箱：`chenleiming830@gmail.com`
- WhatsApp：`+86 133 1642 1111`
- WeChat：`lm0755cim`
- 聯絡人：Mr. Ray · Sales Manager
