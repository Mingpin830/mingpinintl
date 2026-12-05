# 鳴品國際貿易有限公司 · 静态官网

纯静态官网源文件，已部署到 Cloudflare Pages（`mingpinintl.com`），连接 GitHub 仓库 `Mingpin830/mingpinintl`。无需服务器、无需香港 IP、无需备案；提交到 `main` 分支后会自动重新发布。

## 当前文件结构

```
Mingpin830/mingpinintl/
├── index.html            英文首页（/ 和 /en/ 都指向此文件）
├── style.css             全站样式
├── main.js               交互脚本（产品筛选、型号带入报价、邮件提交、年份）
├── privacy.html          英文私隐政策
├── trademark.html        英文商标声明
├── mingpin_logo_en.png   英文版圆形 Logo
├── mingpin_logo_zh.png   繁中版圆形 Logo
├── images/               地球仪图、握手图、5 张产品图
├── tc/                   繁体中文版
│   ├── index.html
│   ├── privacy.html
│   └── trademark.html
└── README.md             本说明
```

> 注意：两个 Logo 在仓库**根目录**，页面引用路径是 `/mingpin_logo_en.png` 和 `/mingpin_logo_zh.png`。不要移到 `images/` 子目录，否则会破图。

## 网站现状

- **五大版块**：首页 / 关于我们 / 产品 / 联系我们 / 索取报价，每个版块可独立浏览。
- **索取报价**： 表单（From / To / Subject / Message、格式工具栏、附件、24 小时回复与订阅勾选）。点击产品卡的「索取報價」会自动把型号带入主题。提交后会打开邮件软件。
- **收件邮箱**：`chenleiming830@gmail.com`
- **电话 / WhatsApp / 微信**：`+86 133 1642 1111`
- **回复时间**：24 小时内回复
- **注册地址**：新界葵青葵昌道26至38號 華美工業大廈A座23樓06室 / `ROOM 06 BLK A 23/F, HOOVER IND BLDG, 26-38 KWAI CHEONG RD KWAI CHUNG, NT`
- **联络我们页**![Uploading handshake.png…]()握手图横幅正常展示（顶部完整显示），联系人卡片（Mr. Ray / Sales Manager / WhatsApp / WeChat / Email）左移到左间，下方放WhatsApp/ WeChat/Email的小小图标；右侧空出的区域放咨询表单：公司名、地址、查询邮件、WhatsApp、微信、咨询说明 + textarea + 字数统计（0/3000）+ 橙色「立即聯繫」按钮，

## 两种语言

- 英文：`https://mingpinintl.com/` 或 `https://mingpinintl.com/en/`
- 繁中：`https://mingpinintl.com/tc/`
- 两个语言是**独立的 HTML 文件**，页面右上角可互相切换，并用 hreflang 标注，Google 会识别为同一网站的两个语言版本。
- 如果打开英文站却看到简体中文，那是**浏览器自动翻译**造成的，不是网站问题。关闭浏览器翻译，或用无痕窗口打开 `https://mingpinintl.com/en/` 确认。

## 部署与发布

- Cloudflare → Workers 和 Pages → 项目 `mingpinintl`，已连接 GitHub 仓库 `Mingpin830/mingpinintl`。
- 生产分支：`main`。GitHub 一提交就自动部署，约 1–2 分钟生效。
- 自定义域：`mingpinintl.com`、`www.mingpinintl.com`，SSL 均已启用。
- 发布后在 Cloudflare 项目的 Deployments 看最新一条是否为「成功」。

## 后续怎么改内容

1. 在仓库里点文件名 → 右上角铅笔图标 ✏️ → 修改 → `Commit changes`；
   或点 `Add file → Upload files`，上传**同名文件**覆盖。
2. 等 Cloudflare 部署成功后，用 `Ctrl+F5` 强制刷新浏览器确认。
3. 改文字要**同时改两个语言**：根目录文件（英文）和 `tc/` 里的对应文件（繁中）。
4. 加产品：在对应语言的 `index.html` 产品区复制一张产品卡，改图片、型号和料号即可。
