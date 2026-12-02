# 鳴品國際貿易有限公司 · 静态官网

纯静态官网源文件，可直接部署到 Cloudflare Pages。无需服务器、无需香港 IP、无需备案。

## 文件结构

```
mingpin-website/
├── index.html          英文首页（默认主站）
├── privacy.html        英文隐私政策
├── trademark.html      英文商标声明
├── css/style.css       全站样式
├── js/main.js          小段脚本（自动更新年份）
├── images/             图片素材（暂空，见该目录 README）
├── tc/                 繁体中文版
│   ├── index.html
│   ├── privacy.html
│   └── trademark.html
└── README.md           本说明
```

## 上线前必须填的占位符

把下面这些 `[待填寫]` / `to be filled` 换成真实信息：

1. CR No.、BR No.——公司注册证书编号、商业登记证编号
2. 注册地址——按商业登记证 BR 上的地址逐字填写
3. 隐私政策的更新日期
4. 隐私政策第 7 节 cookies / Google Analytics——确认实际用了哪些工具
5. 付款方式目前写的是 "to be confirmed"，确定后更新

联系方式已按现状填好：info@mingpinintl.com、+86 133 1642 1111（香港号码待补）。

## 上传到仓库（三种方式，任选其一）

### 方式 A：网页直接上传（最简单，推荐新手）
1. 打开你在 GitHub / GitLab 新建的那个空仓库
2. 点 "Add file" → "Upload files"
3. 把 `mingpin-website` 文件夹里的**所有文件和文件夹**（index.html、tc、css、js、images、README.md）拖进去
4. 点 "Commit changes"

### 方式 B：用 Git 命令上传
```bash
cd mingpin-website
git init
git add .
git commit -m "Initial website files"
git remote add origin 你的仓库地址.git
git branch -M main
git push -u origin main
```

### 方式 C：不建仓库，直接传压缩包
Cloudflare Pages 支持直接上传文件夹（Create 项目时选 "Direct Upload"），跳过 Git。

## 在 Cloudflare Pages 部署

1. 登录 Cloudflare → 左侧 Workers & Pages → Create → Pages
2. 连接 Git 仓库（选 GitHub/GitLab 并授权，选中刚才那个仓库），或直接 Direct Upload 上传文件夹
3. 构建设置：
   - Framework preset: None
   - Build command: 留空
   - Build output directory: `/`（如果文件在子文件夹，就填那个文件夹名）
4. 点 Save and Deploy，等 1–2 分钟
5. 部署成功后会得到一个 `xxx.pages.dev` 的临时网址，先打开检查

## 绑定 mingpinintl.com

因为域名的 Nameserver 已经指向 Cloudflare，这里最简单：

1. 在刚建好的 Pages 项目里 → Custom domains → Add custom domain
2. 输入 `mingpinintl.com`，按提示添加——Cloudflare 会自动创建 DNS 记录
3. 再加一条 `www.mingpinintl.com`（会自动做跳转）
4. 等 DNS 生效后，用 https://mingpinintl.com 打开确认

## 两种语言怎么工作

- 英文站：`https://mingpinintl.com/`
- 繁中站：`https://mingpinintl.com/tc/`
- 两个页面互相用 hreflang 标注，Google 会正确识别为同一网站的两个语言版本
- **不要**用一键翻译插件在同一个网址切换语言，那样两种语言都难被索引

## 后续怎么改内容

- 改文字：用记事本打开对应的 .html 文件，改完保存，重新上传（或用 git commit + push），Cloudflare 会自动重新发布
- 加产品页：复制 index.html 改成产品页，放在合适目录，然后告诉我，我帮你加导航和结构化数据
- 加图片：放进 images 文件夹，告诉我文件名，我帮你写进页面
