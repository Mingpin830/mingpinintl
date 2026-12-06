# 鳴品國際貿易有限公司 · 靜態官網（2026-12-06 更新版）

純靜態官網源文件，部署在 Cloudflare Pages（`mingpinintl.com`），連接 GitHub 倉庫 `Mingpin830/mingpinintl`。無需服務器、無需香港 IP、無需備案；提交到 `main` 分支後自動發布。

本文件夾 `12.666` 是**可直接上傳的完整替換包**——把裡面全部內容覆蓋到倉庫根目錄即可。

---

## 一、本次更新了什麼（相比上一版）

| 模組 | 更新內容 |
|---|---|
| **聯絡我們** | 按 Seeker 816 模式重做：頂部握手橫幅正常顯示；左側「所有產品」分類欄；右側兩欄——左邊公司資料卡（地址／工作時間／商務電話／傳真／聯絡人 Mr. Ray）+ 小的郵箱、微信、WhatsApp 圖標；右邊留言表單（文字框 + 0/3000 字數 + 橙色「立即聯繫」按鈕）。 |
| **索取報價** | 獨立頁面，Seeker 816 表單樣式；主題默認值改為 `Can you provide me a quote`；收件人 `chenleiming830@gmail.com`；點產品卡「索取報價」會自動帶入型號。 |
| **首頁** | 頂部漸變深藍 + 地球儀圖片（`images/globe.png`）圓形展示；精選產品淡藍面板自動流動 + 左右箭頭。 |
| **全站** | 狀態統一為「全新／翻新／原厂」；首頁移除「供應品牌」區塊；官網郵箱統一 `chenleiming830@gmail.com`。 |

---

## 二、文件結構（與倉庫一一對應）

```
Mingpin830/mingpinintl/
├── index.html         英文首頁
├── about.html         英文關於我們
├── products.html      英文產品列表
├── product.html       英文產品詳情
├── contact.html       英文聯絡我們（Seeker 816 模式）
├── quote.html         英文索取報價（獨立表單頁）
├── privacy.html       英文私隱政策
├── trademark.html     英文商標聲明
├── style.css          全站樣式（含 Seeker 816 表單/聯絡頁樣式）
├── main.js            交互腳本（篩選、輪播、雙語、留言/報價發郵件）
├── _redirects         Cloudflare 跳轉規則
├── .pages.yml         Pages 配置
├── mingpin_logo_en.png / mingpin_logo_zh.png   圓形 Logo（必須在根目錄）
├── images/            圖片目錄（6 張）
│   ├── globe.png      首頁地球儀
│   ├── handshake.png  聯絡頁握手橫幅
│   └── *-clean.png    產品圖
├── data/products.json 產品數據
└── tc/                繁體中文版（8 個 HTML，與根目錄同名對應）
    └── index/about/products/product/contact/quote/privacy/trademark.html
```

> 注意：Logo 在**根目錄**，引用路徑 `/mingpin_logo_*.png`；移動到 `images/` 會破圖。
> 頁面裡所有圖片用**絕對路徑** `/images/xxx.png`，所以 `images/` 必須在根目錄。

---

## 三、雙語說明

- 英文：`https://mingpinintl.com/`　繁中：`https://mingpinintl.com/tc/`
- 每種語言是**獨立的 HTML 文件**；右上角按鈕切換，並有 hreflang 標註。
- 修改文字要**同時改兩處**：根目錄文件（英文）與 `tc/` 同名文件（繁中）。
- 字典在 `main.js` 的 `I18N` 物件（`zh` / `en` 兩段），帶 `data-i` 的元素由它統一翻譯。

---

## 四、如何上傳更新（GitHub 網頁）

1. 打開 `https://github.com/Mingpin830/mingpinintl/upload/main`（**末尾必須帶 `/main`**，否則 HTTP 400）。
   或從倉庫主頁點 **Add file → Upload files**。
2. 打開本文件夾 `12.666`，`Ctrl+A` 全選**裡面的內容**（外層文件夾不要選）。
3. 拖進上傳框，確認列表顯示 `images/globe.png`、`tc/contact.html` 等**帶目錄的路徑**；同名文件會提示覆蓋，確認即可。
4. 提交信息填：`更新聯絡頁 Seeker 816 模式與報價頁`，保持「Commit directly to the main branch」，點 **Commit changes**。
5. Cloudflare → Workers & Pages → `mingpinintl` → Deployments，等最新一條為 **Success**（約 1–2 分鐘）。
6. 打開 `https://mingpinintl.com/tc/contact.html`，按 `Ctrl+F5` 強制刷新確認。

---

## 五、常見問題

- **頁面變純文字／黑三角**：新版 `style.css` 或 `images/` 沒上傳成功。重新上傳 `style.css` 與整個 `images/` 文件夾。
- **圖片顯示「合作愉快」佔位文字**：`images/handshake.png` 路徑不對或沒上傳。直接訪問 `https://mingpinintl.com/images/handshake.png` 應顯示圖片。
- **HTTP ERROR 400**：上傳網址少了 `/main`，或瀏覽器快取問題。用 Add file → Upload files 進入，或換無痕窗口。
- **線上出錯想還原**：Cloudflare Deployments 找到舊的成功部署點 **Rollback**；本地備份在桌面 `12.5/` 文件夾。

---

## 六、關鍵資訊

- 收件郵箱：`chenleiming830@gmail.com`
- WhatsApp／電話：`+86 133 1642 1111`
- WeChat：`lm0755cim`
- 聯絡人：Mr. Ray（Sales Manager）
- 回复時間：24 小時內
