# 鳴品國際貿易有限公司官網 · 更新包（13.8 · 最新版）

依 2026-12-10 截圖標註修正，適用 GitHub 倉庫 `Mingpin830/mingpinintl` + Cloudflare Pages 自動部署。本版以 13.7 為基礎，**修正三處實際缺陷**，其餘截圖要求已於 13.7 完成並保留。

---

## 一、本輪修正（13.8）

1. **後端 Configuration 失效問題（關鍵修復）**
   - `.pages.yml` 的 `specs` 欄位原本同時寫了 `list: true` 與 `list:`（重複鍵），Pages CMS 判定「無效」、保存按鈕灰色。
   - 已改為只保留 `list: { collapsible: true }`，並通過 YAML 語法與重複鍵校驗。
   - `.pages.yml` 與 `configuration-方案二-可直接粘贴.yml` 現在內容完全一致。

2. **產品詳情標題去掉料號**
   - 截圖紅線標註的尾端料號（如 `· 02311UWH`）已移除；繁中／英文標題均只顯示產品網頁標籤。
   - 詳細描述中的「產品名稱」欄同步去除尾端料號。

3. **聯絡頁握手圖上下不留空白**
   - 移除 13.5 遺留的 `margin-top: 8cm`，圖片緊貼頁頭。
   - 圖片向下拉伸（高度 450px），圖片上下方與「聯絡我們」標題之間不留空白，聯絡方式卡維持天藍底。

---

## 二、延續自 13.7 的截圖要求（已全部完成）

1. **首頁**：右上角可旋轉地球儀（`images/globe.png`）；精選產品卡字體正常大小。
2. **關於我們**：第三段右下方全球供貨圖（`images/global-supply.png`）。
3. **產品列表**：兩側各留白約 100px（內容向中間收攏）；品牌欄增加諾基亞、中興、西門子、阿爾卡特、馬可尼、摩托羅拉、三星、思科；卡片只顯示產品名稱（去料號）；「查看更多」改淺藍填充膠囊。
4. **產品詳情**：「設備詳情」调整为引用Pages CMS编辑产品列表“「產品網頁標籤」”；詳細描述依後端規格選項逐項填寫（按Pages CMS编辑产品规则`）；詳細描述標題欄天藍填充底色；索取報價橙色底；數量可自行加減（−／數字／＋）；標題去料號、無下劃線。
5. **聯絡我們**：聯絡方式卡天藍底；握手圖置頂無空白。

---

## 三、後端一致性（方案二：單套配置 + 統一下拉選項）

- 10 個標準規格鍵：`productName` / `pn` / `frequency` / `band` / `type` / `channel` / `power` / `voltage` / `weight` / `condition`
- 前端 `main.js` 的 `SPEC_LABEL` 對照層與後端下拉鍵完全一致；任何品牌新增產品都只在同一組標準裡選，**不必再碰程式碼**。
- 若 Configuration 顯示「無效」或保存按鈕灰色，檢查 `specs` 欄位的 `list` 是否重複（只能寫一次 `list: { collapsible: true }`）。

---

## 四、檔案結構

```
13.8/
├── index.html / about.html / products.html / product.html / contact.html / quote.html
├── privacy.html / trademark.html        # 英文頁（SPA 外殼，JS 依 URL 路由）
├── tc/                                  # 繁體中文頁（同名 8 個檔案）
├── main.js                              # 全站邏輯、雙語字典、CMS 資料對照層
├── style.css                            # 全站樣式（含 13.8 覆蓋層）
├── data/products.json                   # 產品資料（Pages CMS 編輯）
├── images/                              # globe/global-supply/handshake 三張圖在根目錄 + 產品圖
├── .pages.yml                           # Pages CMS 設定（已修正重複鍵）
├── configuration-方案二-可直接粘贴.yml  # 後台 Configuration 參考（與 .pages.yml 一致，不需上傳）
├── previews/index.html                  # 雙語預覽頁（不需上傳）
└── mingpinintl-update.zip               # 完整上傳包
```

---

## 五、上傳步驟

1. 解壓 `mingpinintl-update.zip`。
2. 開啟 https://github.com/Mingpin830/mingpinintl/upload/main （網址末尾必須帶 `/main`）。
3. 全選解壓後資料夾內**所有內容**（外層資料夾本身不要選），整體拖入上傳框。
4. 確認檔案列表包含 `images/globe.png`、`images/global-supply.png`、`images/handshake.png`（帶路徑，不是單張堆在根目錄）、`data/products.json`、`.pages.yml`、`tc/` 下 8 個頁面。
5. Commit changes → Cloudflare Pages 自動部署（1–3 分鐘）→ 開啟 https://www.mingpinintl.com 按 `Ctrl+F5` 強制刷新。
6. 後台 Configuration 若尚未更新：貼入 `configuration-方案二-可直接粘贴.yml` 內容 → 保存（按鈕應為可點擊狀態）。

---

## 六、關鍵資訊

- 域名：`mingpinintl.com`（Dynadot 註冊，Nameserver 指向 Cloudflare）
- 託管：Cloudflare Pages + GitHub 倉庫 `Mingpin830/mingpinintl`
- 統一郵箱：`info@mingpinintl.com`
- WhatsApp：`+86 133 1642 1111` · WeChat：`lm0755cim` · 聯絡人：Mr. Ray .`Email:chenleiming830@gmail.com`
- 回滾：Cloudflare → Deployments → 選上次成功版本 → Rollback
