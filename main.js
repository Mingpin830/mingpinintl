

/* ---------- 報價表單發送到官網郵箱 ---------- */
function sendQuote(e){
  e.preventDefault();
  const em=document.getElementById('qfEmail');
  if(!em||!em.value.trim()){alert(T('qfFromHint'));if(em)em.focus();return false}
  const subj=document.getElementById('qfSubject').value.trim()||'Can you provide me a quote';
  let msg=document.getElementById('qfMessage').value.trim();
  const hint=T('qfMsgPh');
  if(msg===hint||msg==='')msg='';
  msg+='\n\n---\nFrom: '+em.value.trim();
  if(document.getElementById('qfReply')&&document.getElementById('qfReply').checked)msg+='\nPlease reply within 24 hours.';
  if(document.getElementById('qfWeekly')&&document.getElementById('qfWeekly').checked)msg+='\nPlease send product updates twice a week.';
  window.location.href='mailto:chenleiming830@gmail.com?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(msg);
  alert(T('qfDone'));
  return false;
}


/* ---------- 聯絡頁留言：發送到官網郵箱 + 字數計數 ---------- */
function sendContact(e){
  e.preventDefault();
  const t=document.getElementById('ctText');
  const msg=t?t.value.trim():'';
  if(!msg){alert(T('ctMsgPh'));if(t)t.focus();return false}
  const si=document.getElementById('ctSubject');
  const subj=(si&&si.value.trim())?si.value.trim():T('ctMailSubject');
  const body=msg+'\n\n---\nMr. Ray · Sales Manager\nWhatsApp: +86 133 1642 1111';
  window.location.href='mailto:chenleiming830@gmail.com?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);
  return false;
}
(function(){
  const t=document.getElementById('ctText'),c=document.getElementById('ctCount');
  if(t&&c)t.addEventListener('input',()=>{c.textContent=t.value.length});
})();

/* ================= 雙語字典 ================= */
const I18N={
 zh:{
  navHome:'首頁',navAbout:'關於我們',navProducts:'產品',navContact:'聯絡我們',navQuote:'索取報價',
  salesSupport:'銷售與支援：',searchPh:'搜索產品...',brandZh:'鳴品國際',allProducts:'所有產品',
  totalPrefix:'共',totalSuffix:'個產品 · 依品牌分類瀏覽',gridView:'格線',listView:'清單',
  heroH1a:'電信與 IT 設備，',heroH1b:'讓您安心採購。',heroBrowse:'瀏覽產品',
  heroLead:'我們為全球營運商、系統整合商及經銷商供應全新、翻新及開箱網路設備、伺服器、儲存裝置、交換器及記憶體模組。',
  heroTag1:'獨立設備供應商 · 香港',heroTag2:'獨立設備供應商 · 香港',heroTag3:'獨立設備供應商 · 香港',heroTag4:'獨立設備供應商 · 香港',
  trusted:'值得信賴',oneWindow:'知名品牌，單一窗口',brandListText:'ZTE · Huawei · Ericsson · Nokia\nCisco · Dell · H3C · Lenovo\nSK hynix · Samsung · Micron',featured:'精選',viewMoreLink:'查看更多>>',
  viewMore:'查看更多',flowTip:'產品自動流動，滑鼠移入暫停；點箭頭可手動瀏覽，點擊卡片查看詳情',
  whyUsTitle:'為什麼選擇我們',whyUs1:'全新、原厂與翻新設備並供，依預算與交期靈活搭配。',whyUs2:'香港與中國大陸設有倉庫，庫存就近調度、交期更穩定。',whyUs3:'依型號、料號與機況精準匹配，降低停機與相容風險。',whyUs4:'知名品牌單一窗口採購，簡化詢價、對帳與售後流程。',whyUs5:'24 小時內回覆庫存與報價，並提供持續技術支援。',
  aboutTitle:'關於我們',aboutP1:'鳴品國際貿易有限公司為香港註冊的電信設備供應商，深耕傳統及現役網路設備的供應與持續支援，於中國大陸及香港設有倉庫。我們為營運商、系統整合商及經銷商提供全新與翻新電信及 IT 硬體，並協助採購客戶精準匹配指定型號、機況與交期。',
  aboutP2:'我們與營運商及終端用戶緊密合作，透過收購、重新部署、轉售與回收電信資產，延長既有網路的使用週期。此一循環模式不僅為客戶創造最大收益、降低營運成本，更協助機構實踐環境永續承諾。',
  aboutP3:'客戶網絡遍布全球，涵蓋大型跨國企業、固定與行動營運商、領先設備製造商，以及各地渠道合作夥伴。本網站所列品牌及商標均屬其各自權利人所有，僅用於識別及描述本公司供應的產品；本公司為獨立供應商，與相關權利人並無授權、贊助、認可或隸屬關係。',
  regInfo:'公司詳情',companyName:'公司名稱',companyVal:'鳴品國際貿易有限公司',mainBiz:'主要業務',mainBizVal:'電信與 IT 設備買賣',region:'所在地區',regionVal:'香港 / 中國大陸',condition:'狀態',conditionVal:'全新 / 翻新 / 原厂',
  contactTitle:'聯絡我們',contactCompany:'鳴品國際貿易有限公司',contactAddr:'香港新界葵涌葵昌路26-38號豪華工業大廈23樓A座06室',contactEmailLabel:'查詢郵件',contactQuoteLabel:'索取報價',contactQuoteVal:'提供型號、料號與數量，我們將盡快回覆報價與庫存。',
  detailDesc:'詳細描述',relatedTable:'相關產品',relatedFlow:'相關產品',
  colName:'產品名稱',colModel:'型號',colPn:'料號',partNoPrefix:'料號',
  spec_productName:'產品名稱',spec_partNo:'零件號',spec_frequency:'頻率',spec_model:'機型',spec_weight:'重量',spec_condition:'狀態',
  cpPersonHead:'Contact Person · 聯絡人',
  cpIconsTxt:'郵箱 / 微信 / WhatsApp',
  sideProductsTitle:'產品分類',
  sideAll:'所有產品',
  sideHW:'華為',
  sideNokia:'諾基亞 Nokia',
  sideZTE:'中興 ZTE',
  sideALU:'阿爾卡特朗訊',
  sideMarconi:'馬可尼 Marconi',
  qfFrom:'來自：',
  qfFromPh:'請輸入您的電子郵ID',
  qfFromHint:'請輸入您的電子郵ID。',
  qfRequired:'必填',
  qfTo:'收件人：',
  qfMr:'先生',
  qfSubjectLabel:'主題：',
  qfMsgLabel:'信息：',
  qfMsgPh:'為了獲得最佳效果，我們建議包含以下細節：\n-自我介紹\n-所需規格\n-諮詢價格/最小訂購量',
  qfMsgLimit:'您的消息必須在20-3000字符之間！',
  qfContactOpt:'聯繫方式及可選詳情',
  qfFileLimit:'每個文件大小最多為10M。',
  qfReply24:'請在24小時內回覆我。',
  qfWeekly:'請每週給我兩次發送最新產品和供應商信息的郵件。',
  qfSend:'發送',
  qfDone:'郵件客戶端已開啟，請檢查寄件內容後發送。',
  ctAddrL:'地址：',
  ctWorkL:'工作時間：',
  ctTelL:'商務電話：',
  ctFaxL:'傳真：',
  ctPersonL:'聯絡人：',
  ctPersonTitle:'聯絡人 · Mr. Ray',
  ctJobL:'職位：',
  ctJobV:'銷售經理',
  ctWebsiteL:'公司網址：',
  ctContentL:'咨询内容：',
  ctAddrTitle:'· 公司地址',
  ctSubjectL:'主题：',
  ctSubjectPh:'請輸入主題...',
  aboutGlobalCap:'全球供貨網絡 · Global Supply Network',
  ctMsgTitle:'聯絡我們：請直接向我們發送您的咨詢',
  ctMsgPh:'請輸入您的咨詢內容...',
  ctSend:'立即聯繫',
  ctContactWay:'聯絡方式',ctWorkL:'工作時間：',ctWorkV:'早上 9:00-19:00（北京時間）',
  ctReplyL:'回覆：',ctReplyV:'我們會在24小時內回覆。',ctExtra1:'我們為香港註冊的獨立設備供應商，專注電信與 IT 設備供應。',ctExtra2:'庫存遍佈香港及中國大陸，可提供快速交付與技術支援。',
  founded:'成立年份',foundedVal:'2023年',equipTitle:'產品網頁標籤',
  dBrand:'品牌：',dName:'產品名稱：',dPN:'PN：',dFreq:'頻率：',dType:'類型：',dWeight:'重量：',dCond:'狀況：',
  specModel:'型號：',specQty:'數量：',specQtyVal:'1 台',specPack:'包裝：',specPackVal:'標準包裝',specPrice:'價格：',specPriceVal:'索取報價',qtyMinus:'減少',qtyPlus:'增加',
  ctMailSubject:'聯絡我們 · 網站留言',
  sideEric:'愛立信 ERICSSON',
  sideSiem:'西門子 SIEMENS',
  specHead:'產品規格',descTpl:(b,n,pn,f,t,w,c)=>`<div class="desc-2col"><div class="dcol"><div class="dr"><b>${T('dBrand')}</b><span>${b}</span></div><div class="dr"><b>${T('dName')}</b><span>${n}</span></div><div class="dr"><b>${T('dPN')}</b><span>${pn}</span></div><div class="dr"><b>${T('dFreq')}</b><span>${f}</span></div></div><div class="dcol"><div class="dr"><b>${T('dType')}</b><span>${t}</span></div><div class="dr"><b>${T('dWeight')}</b><span>${w}</span></div><div class="dr"><b>${T('dCond')}</b><span>${c}</span></div></div></div>`
 },
 en:{
  navHome:'Home',navAbout:'About Us',navProducts:'Products',navContact:'Contact Us',navQuote:'Request a Quote',
  salesSupport:'Sales & Support:',searchPh:'Search products...',brandZh:'Mingpin Intl',allProducts:'All Products',
  totalPrefix:'',totalSuffix:'products · browse by brand',gridView:'Grid',listView:'List',
  heroH1a:'Telecom & IT equipment,',heroH1b:'sourced with confidence.',heroBrowse:'Browse Products',
  heroLead:'We supply new, refurbished and original network equipment, servers, storage, switches and memory modules for operators, integrators and resellers worldwide.',
  heroTag1:'Independent equipment supplier · Hong Kong',heroTag2:'Independent equipment supplier · Hong Kong',heroTag3:'Independent equipment supplier · Hong Kong',heroTag4:'Independent equipment supplier · Hong Kong',
  trusted:'Brands we supply',oneWindow:'Trusted names, one source',brandListText:'ZTE · Huawei · Ericsson · Nokia\nCisco · Dell · H3C · Lenovo\nSK hynix · Samsung · Micron',featured:'Featured',viewMoreLink:'View more>>',
  viewMore:'View more',flowTip:'Products scroll automatically; hover to pause. Use arrows to browse, click a card for details.',
  whyUsTitle:'Why Choose Us',whyUs1:'New, original and refurbished equipment to fit your budget and lead time.',whyUs2:'Warehouses in Hong Kong and mainland China for local stock and stable delivery.',whyUs3:'Exact model, part number and condition matching to reduce downtime and compatibility risk.',whyUs4:'One sourcing window for trusted brands, simplifying enquiry, invoicing and after-sales.',whyUs5:'Quotes, stock and pricing replied to within 24 hours, with ongoing technical support.',
  aboutTitle:'About Us',aboutP1:'Mingpin International Trade Co., Limited is a Hong Kong-registered telecom equipment supplier with deep expertise in sourcing and supporting legacy and installed-base hardware. With warehouses in mainland China and Hong Kong, we supply new and refurbished telecom and IT equipment to carriers, system integrators and resellers — matching buyers to the exact models, conditions and lead times they need.',
  aboutP2:'Working hand in hand with operators and end users, we acquire, redeploy, resell and recycle telecom assets to extend the life of existing networks. This circular approach maximises returns, lowers operating costs and helps organisations honour their environmental commitments.',
  aboutP3:'Our customers span the globe — from multinational enterprises and fixed and mobile operators to leading equipment manufacturers and channel partners worldwide. All brand names and trademarks shown on this site remain the property of their respective owners and are used only to identify and describe the products we supply. We are an independent supplier and are not affiliated with, endorsed or sponsored by, or authorised by those owners.',
  regInfo:'Company Details',companyName:'Legal entity',companyVal:'Mingpin International Trade Co., Limited',mainBiz:'Business',mainBizVal:'Telecom & IT equipment trading',region:'Locations',regionVal:'Hong Kong / Mainland China',condition:'Condition',conditionVal:'New / refurbished / original',
  contactTitle:'Contact Us',contactCompany:'Mingpin International Trade Co., Limited',contactAddr:'Room 06, Block A, 23/F, Hoover Ind. Bldg, 26-38 Kwai Cheong Rd, Kwai Chung, NT, Hong Kong',contactEmailLabel:'Enquiries',contactQuoteLabel:'Request a Quote',contactQuoteVal:'Send us the model, part number and quantity; we will reply with pricing and stock shortly.',
  detailDesc:'Detailed Description',relatedTable:'Related Products',relatedFlow:'Related Products',
  colName:'Product',colModel:'Model',colPn:'Part No.',partNoPrefix:'P/N',
  spec_productName:'Product Name',spec_partNo:'Part No.',spec_frequency:'Frequency',spec_model:'Type',spec_weight:'Weight',spec_condition:'Condition',
  cpPersonHead:'Contact Person',
  cpIconsTxt:'Email / WeChat / WhatsApp',
  sideProductsTitle:'Product Categories',
  sideAll:'All Products',
  sideHW:'Huawei',
  sideNokia:'Nokia',
  sideZTE:'ZTE',
  sideALU:'Alcatel-Lucent',
  sideMarconi:'Marconi',
  qfFrom:'From:',
  qfFromPh:'Please enter your email ID',
  qfFromHint:'Please enter your email ID.',
  qfRequired:'Required',
  qfTo:'To:',
  qfMr:'Mr.',
  qfSubjectLabel:'Subject:',
  qfMsgLabel:'Message:',
  qfMsgPh:'For best results, please include:\n- Self introduction\n- Required specifications\n- Target price / minimum order quantity',
  qfMsgLimit:'Your message must be between 20 and 3000 characters.',
  qfContactOpt:'Contact & optional details',
  qfFileLimit:'Maximum 10MB per file.',
  qfReply24:'Please reply to me within 24 hours.',
  qfWeekly:'Please email me latest products and supplier information twice a week.',
  qfSend:'Send',
  qfDone:'Your mail client has opened. Please review and send the message.',
  ctAddrL:'Address:',
  ctWorkL:'Working hours:',
  ctTelL:'Business phone:',
  ctFaxL:'Fax:',
  ctPersonL:'Contact person:',
  ctPersonTitle:'Contact Person · Mr. Ray',
  ctJobL:'Job title:',
  ctJobV:'Sales Manager',
  ctWebsiteL:'Website:',
  ctContentL:'Inquiry content:',
  ctAddrTitle:'· Company Address',
  ctSubjectL:'Subject:',
  ctSubjectPh:'Please enter the subject...',
  aboutGlobalCap:'Global Supply Network',
  ctMsgTitle:'Contact us: send us your enquiry directly',
  ctMsgPh:'Please enter your enquiry...',
  ctSend:'Send now',
  ctContactWay:'Contact Details',ctWorkL:'Working hours:',ctWorkV:'9:00-19:00 daily (Beijing time)',
  ctReplyL:'Reply:',ctReplyV:'We will reply within 24 hours.',ctExtra1:'We are a Hong Kong-registered independent supplier focused on telecom and IT equipment.',ctExtra2:'Stock is held in Hong Kong and mainland China for fast delivery and technical support.',
  founded:'Founded',foundedVal:'2023',equipTitle:'Product Web Label',
  dBrand:'Brand:',dName:'Product:',dPN:'PN:',dFreq:'Frequency:',dType:'Type:',dWeight:'Weight:',dCond:'Condition:',
  specModel:'Model:',specQty:'Quantity:',specQtyVal:'1 unit',specPack:'Package:',specPackVal:'Standard packaging',specPrice:'Price:',specPriceVal:'Request a quote',qtyMinus:'Decrease',qtyPlus:'Increase',
  ctMailSubject:'Contact Us · Website enquiry',
  sideEric:'Ericsson',
  sideSiem:'Siemens',
  specHead:'產品規格',descTpl:(b,n,pn,f,t,w,c)=>`<div class="desc-2col"><div class="dcol"><div class="dr"><b>${T('dBrand')}</b><span>${b}</span></div><div class="dr"><b>${T('dName')}</b><span>${n}</span></div><div class="dr"><b>${T('dPN')}</b><span>${pn}</span></div><div class="dr"><b>${T('dFreq')}</b><span>${f}</span></div></div><div class="dcol"><div class="dr"><b>${T('dType')}</b><span>${t}</span></div><div class="dr"><b>${T('dWeight')}</b><span>${w}</span></div><div class="dr"><b>${T('dCond')}</b><span>${c}</span></div></div></div>`
 }
};
let lang='zh', curView='home', activeBrand='所有產品', activeIdx=0;
const T=k=>I18N[lang][k]!==undefined?I18N[lang][k]:I18N.zh[k];

const BRAND_EN={'所有產品':'All Products','華為':'Huawei','愛立信':'Ericsson','諾基亞':'Nokia','中興':'ZTE','西門子':'Siemens','阿爾卡特':'Alcatel-Lucent','阿爾卡特朗訊':'Alcatel-Lucent','馬可尼':'Marconi','摩托羅拉':'Motorola','三星':'Samsung','思科':'Cisco'};
const trBrand=b=>lang==='en'?(BRAND_EN[b]||b):b;
const VAL_EN={
 '不適用':'N/A','不適用（電源監控模組）':'N/A (power monitoring module)','不適用（濾波器監控模組）':'N/A (filter monitoring module)','不適用（機櫃監控模組）':'N/A (cabinet monitoring module)',
 '中頻通過板（RTN 950 系統）':'IF pass-through board (RTN 950 system)','中頻處理板（RTN 950 系統）':'IF processing board (RTN 950 system)','IDU 萬能雙中頻板':'IDU universal dual IF board',
 '電源系統監控模組（PMU）':'Power monitoring module (PMU)','濾波器監控單元（AFMU）':'Filter monitoring unit (AFMU)',
 '1800MHz（多模 GSM / LTE FDD）':'1800MHz (multi-mode GSM / LTE FDD)','2600MHz（4X40W）':'2600MHz (4x40W)',
 '遠端射頻單元':'Remote Radio Unit','射頻拉遠單元':'Remote Radio Unit','4T4R（4x6W）':'4T4R (4x6W)','4T4R（4×60W）':'4T4R (4x60W)','監控模組':'Monitoring module',
 'SDH 板卡':'SDH board','風扇模組':'Fan module','翻新':'Refurbished',
 '約18kg':'Approx. 18kg','約16kg':'Approx. 16kg','約14kg':'Approx. 14kg','約0.3kg':'Approx. 0.3kg',
 '約0.6kg':'Approx. 0.6kg','約1.2kg':'Approx. 1.2kg','約0.5kg（暫估，出貨前核實）':'Approx. 0.5kg (estimated, verified before shipping)','約0.5kg（暫估，出貨前實測）':'Approx. 0.5kg (estimated, measured before shipping)'
};
const trVal=v=>(v===undefined||v===null||v==='')?'':(lang==='en'?(VAL_EN[v]||v):v);

/* ================= 產品資料 ================= */
const deviceSvg=h=>`<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="g${h}" x1="0" x2="1"><stop offset="0" stop-color="#f2f4f7"/><stop offset=".5" stop-color="#d9dee5"/><stop offset="1" stop-color="#eef1f5"/></linearGradient></defs>
<rect x="18" y="14" width="84" height="62" rx="2" fill="url(#g${h})" stroke="#9aa4b2"/>
<rect x="24" y="20" width="72" height="50" fill="#e4e8ee" stroke="#b6bec9"/>
${Array.from({length:11},(_,i)=>`<line x1="${28+i*6.2}" y1="22" x2="${28+i*6.2}" y2="68" stroke="#c3cad4" stroke-width="2"/>`).join('')}
<rect x="26" y="72" width="26" height="4" fill="#7d8794"/><rect x="58" y="72" width="20" height="4" fill="#7d8794"/>
<rect x="82" y="26" width="10" height="6" fill="#8fc46a"/><rect x="82" y="36" width="10" height="4" fill="#e2b661"/>
<text x="34" y="45" font-size="7" fill="#6d7683" font-family="Arial">HUAWEI</text></svg>`;

const brands=[['所有產品',0],['愛立信',0],['華為',0]];
const products=[
 {name:'RRU5904 Remote Radio Unit',nameEn:'RRU5904 Remote Radio Unit',pn:'02311UWH',brand:'華為',fields:{'產品名稱':'華為 RRU5904 射頻拉遠單元','零件號':'02311UWH','頻率':'1800MHz（多模 GSM / LTE FDD）','機型':'4T4R（4×60W）','重量':'約18kg','狀態':'翻新'}},
 {name:'華為 SL91ISM6 萬能雙中頻板',nameEn:'Huawei SL91ISM6 Universal Dual IF Board',pn:'03022VHK',brand:'華為',fields:{'產品名稱':'華為 SL91ISM6 萬能雙中頻板（RTN 950 IDU 板卡）','零件號':'03022VHK','頻率':'中頻處理板（RTN 950 系統）','機型':'IDU 萬能雙中頻板','重量':'約0.5kg（暫估，出貨前實測）','狀態':'翻新'}},
 {name:'華為 WD2M1EPM 電源系統監控模組',nameEn:'Huawei WD2M1EPM Power Monitoring Module',pn:'02317275',brand:'華為',fields:{'產品名稱':'華為 WD2M1EPM 電源系統監控模組（PMU）','零件號':'02317275','頻率':'不適用（電源監控模組）','機型':'電源系統監控模組（PMU）','重量':'約0.5kg（暫估，出貨前實測）','狀態':'翻新'}},
 {name:'華為 WD41AFMU 濾波器監控單元',nameEn:'Huawei WD41AFMU Filter Monitoring Unit',pn:'03020HRY',brand:'華為',fields:{'產品名稱':'華為 WD41AFMU 濾波器監控單元（AFMU）','零件號':'03020HRY','頻率':'不適用（機櫃監控模組）','機型':'濾波器監控單元（AFMU）','重量':'約0.5kg（暫估，出貨前實測）','狀態':'翻新'}},
 {name:'HW RRU5513 02312XPF 多模 B1B3',nameEn:'HW RRU5513 02312XPF Multi-mode B1B3',pn:'02312XPF',brand:'華為',fields:{'產品名稱':'HW RRU5513 多模 B1B3','零件號':'02312XPF','頻率':'4T4R','機型':'遠端射頻單元','重量':'約18kg','狀態':'翻新'}},
 {name:'HW RRU5308 適用於 LTE 800MHz',nameEn:'HW RRU5308 for LTE 800MHz',pn:'02313LNA',brand:'華為',fields:{'產品名稱':'HW RRU5308 適用於 LTE 800MHz','零件號':'02313LNA','頻率':'800MHz','機型':'遠端射頻單元','重量':'約16kg','狀態':'翻新'}},
 {name:'RRU3258 02312QFS LTE TDD',nameEn:'RRU3258 02312QFS LTE TDD',pn:'02312QFS',brand:'華為',fields:{'產品名稱':'RRU3258 02312QFS（88, 2T2R）','零件號':'02312QFS','頻率':'2600MHz','機型':'LTE TDD','重量':'約14kg','狀態':'翻新'}},
 {name:'HW SMLU11C 02312LSH 光模組',nameEn:'HW SMLU11C 02312LSH Optical Module',pn:'02312LSH',brand:'華為',fields:{'產品名稱':'HW SMLU11C 射頻電纜監控模組','零件號':'02312LSH','頻率':'不適用','機型':'監控模組','重量':'約0.3kg','狀態':'翻新'}},
 {name:'LTE 2600MHz（4X40W）RRU5531',nameEn:'LTE 2600MHz (4x40W) RRU5531',pn:'02312LR',brand:'華為',fields:{'產品名稱':'硬件 RRU5531','零件號':'02312LR','頻率':'2600MHz（4X40W）','機型':'遠端射頻單元','重量':'約18kg','狀態':'翻新'}},
 {name:'HW RRU5507 WD2MZAANHBD',nameEn:'HW RRU5507 WD2MZAANHBD',pn:'02311SNY',brand:'華為',fields:{'產品名稱':'HW RRU5507, WD2MZAANHBD, 02311SNY, TX1805-1880MHz-fx','零件號':'02311SNY','頻率':'1805-1880MHz / 1710-1785MHz','機型':'4T4R 40W','重量':'約18kg','狀態':'翻新'}},
 {name:'HW OptiX OSN 1500 板卡',nameEn:'HW OptiX OSN 1500 Board',pn:'03030NAB',brand:'華為',fields:{'產品名稱':'HW OptiX OSN 1500 光傳輸板卡','零件號':'03030NAB','頻率':'不適用','機型':'SDH 板卡','重量':'約0.6kg','狀態':'翻新'}},
 {name:'HW OptiX OSN 3500 風扇',nameEn:'HW OptiX OSN 3500 Fan Module',pn:'03030KGH',brand:'華為',fields:{'產品名稱':'HW OptiX OSN 3500 風扇模組','零件號':'03030KGH','頻率':'不適用','機型':'風扇模組','重量':'約1.2kg','狀態':'翻新'}}
];
const pName=p=>lang==='en'?p.nameEn:p.name;
const shortModel=p=>{const m=(p.name||'').match(/[A-Za-z0-9]+/g);return m?m[0]:p.pn;};

const realImgs=[
 '/images/rru5904-02311uwh-side-refurbished-clean.png',
 '/images/ismb-rtn950-03022vhk-front_clean.png',
 '/images/pmu-wd2m1epm-2317275-front_clean.png',
 '/images/afmu-wd41afmu-03020hry-front_clean.png'
];
const productImg=i=>{var im=(products[i]&&products[i].images)||[];var src=im.length?im[0]:realImgs[i%realImgs.length];return `<img class="zoomable" onclick="zoomImg(this)" src="${src}" alt="" loading="lazy" onerror="this.replaceWith(document.createRange().createContextualFragment(deviceSvg(${i}%5)))">`};


/* ===== CMS sync: load data/products.json edited by Pages CMS ===== */
/* 13.6 规格标签：新下拉键 + 旧自由文本双向兼容 */
var SPEC_LABEL={
  productName:{zh:'產品名稱',en:'Product Name'},
  pn:{zh:'零件號',en:'Part Number'},
  frequency:{zh:'頻率',en:'Frequency'},
  band:{zh:'頻段',en:'Band'},
  type:{zh:'類型',en:'Type'},
  channel:{zh:'通道',en:'Configuration'},
  power:{zh:'功率',en:'Output Power'},
  voltage:{zh:'電壓',en:'Voltage'},
  weight:{zh:'重量',en:'Weight'},
  condition:{zh:'狀態',en:'Condition'}
};
function specLabelZh(l){
  var m=SPEC_LABEL[l]; if(m)return m.zh;
  if(l&&typeof l==='object')return String(l.zh||l.en||'');
  return String(l||'');
}
function specLabelEn(l){
  var m=SPEC_LABEL[l]; if(m)return m.en;
  if(l&&typeof l==='object')return String(l.en||l.zh||'');
  return String(l||'');
}
function normLabel(x){return String(x||'').replace(/[\s：:]/g,'').toLowerCase();}
function cmsSpecValue(specs,zhLabel,enLabel,lang){
  if(!Array.isArray(specs))return '';
  var want=[normLabel(zhLabel),normLabel(enLabel)];
  for(var i=0;i<specs.length;i++){
    var sp=specs[i]||{},l=sp.label,v=sp.value||{};
    var got=[normLabel(specLabelZh(l)),normLabel(specLabelEn(l))];
    if(got[0]&&want.indexOf(got[0])>=0||got[1]&&want.indexOf(got[1])>=0)
      return v[lang]||v.zh||v.en||'';
  }
  return '';
}
function cmsBrand(raw){
  var b=String(raw.brand||raw.brandEn||'');
  var map={'華為':'華為','華為 HW':'華為','Huawei':'華為','中興':'中興','ZTE':'中興',
    '愛立信':'愛立信','Ericsson':'愛立信','諾基亞':'諾基亞','Nokia':'諾基亞',
    'Cisco':'Cisco','Dell':'Dell','H3C':'H3C','Lenovo':'Lenovo','Samsung':'Samsung',
    'Micron':'Micron','SK hynix':'SK hynix'};
  return map[b]||b;
}
/* 13.8：產品網頁標籤去掉尾端料號（截圖紅線部分），只保留產品名稱本身 */
function stripTailPn(name,pn){
  var s=String(name||'').trim();
  if(!pn)return s;
  var p=String(pn).trim();
  if(!p)return s;
  /* 去掉結尾的「空白/連接號 + 料號」 */
  var re=new RegExp('[\\s\\-·,，、]*'+p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*$');
  return s.replace(re,'').trim();
}
function mapCmsProduct(raw){
  var specs=raw.specs||[];
  var pn=cmsSpecValue(specs,'零件號','Part Number','zh')||raw.model||raw.id||'';
  var nameZh=stripTailPn((raw.name&&raw.name.zh)||raw.model||raw.id||'',pn);
  var nameEn=stripTailPn((raw.name&&raw.name.en)||raw.model||nameZh,pn);
  var fields={};
  [['產品名稱','Product Name'],['零件號','Part Number'],['頻率','Frequency'],
   ['機型','Model'],['重量','Weight'],['狀態','Condition']].forEach(function(pair){
    var zh=cmsSpecValue(specs,pair[0],pair[1],'zh');
    var en=cmsSpecValue(specs,pair[0],pair[1],'en');
    if(pair[0]==='機型'){
      zh=zh||cmsSpecValue(specs,'類型','Type','zh');en=en||cmsSpecValue(specs,'類型','Type','en');
      var ch=cmsSpecValue(specs,'通道','Configuration','zh'),pw=cmsSpecValue(specs,'功率','Output Power','zh');
      if(!zh&&ch){zh=ch+(pw?'（'+pw+'）':'');en=(cmsSpecValue(specs,'通道','Configuration','en')||ch)+(pw?' ('+cmsSpecValue(specs,'功率','Output Power','en')+')':'')}
    }
    if(pair[0]==='頻率'){zh=zh||cmsSpecValue(specs,'頻段','Band','zh');en=en||cmsSpecValue(specs,'頻段','Band','en')}
    if(pair[0]==='產品名稱'){zh=stripTailPn(zh||nameZh,pn);en=stripTailPn(en||nameEn,pn)}
    if(pair[0]==='零件號'){zh=zh||pn;en=en||pn}
    if(pair[0]==='狀態'){zh=raw.condition||'翻新';en=raw.condition||'翻新'}
    if(zh){fields[pair[0]]=zh;if(en&&en!==zh)VAL_EN[zh]=en}
  });
  var imgs=(raw.images||[]).filter(Boolean).map(function(u){return String(u).indexOf('/')===0?String(u):'/'+String(u)});
  var brand=cmsBrand(raw);
  if(!BRAND_EN[brand])BRAND_EN[brand]=raw.brandEn||brand;
  return {name:nameZh,nameEn:nameEn,pn:pn,brand:brand,fields:fields,images:imgs,
    id:raw.id,category:raw.category,model:raw.model,condition:raw.condition,stock:raw.stock,
    priceOption:raw.priceOption,price:raw.price,sortOrder:raw.sortOrder||0,featured:!!raw.featured,
    filterKey:raw.filterKey};
}
const STANDARD_BRANDS=['華為','愛立信','諾基亞','中興','西門子','阿爾卡特','馬可尼','摩托羅拉','三星','思科'];
function rebuildCmsBrands(){
  var counts={};
  products.forEach(function(p){counts[p.brand]=(counts[p.brand]||0)+1});
  brands.length=0;
  brands.push(['所有產品',products.length]);
  /* 先列出通訊品牌標準清單，再補上資料中其他品牌 */
  STANDARD_BRANDS.forEach(function(b){brands.push([b,counts[b]||0])});
  Object.keys(counts).forEach(function(b){if(!STANDARD_BRANDS.includes(b))brands.push([b,counts[b]])});
}
async function loadCmsProducts(){
  try{
    var res=await fetch('/data/products.json',{cache:'no-cache'});
    if(!res.ok)return false;
    var raw=await res.json();
    if(!Array.isArray(raw)||!raw.length)return false;
    raw.sort(function(a,b){return (Number(a.sortOrder)||0)-(Number(b.sortOrder)||0)});
    var mapped=raw.map(mapCmsProduct);
    products.length=0;
    mapped.forEach(function(p){products.push(p)});
    rebuildCmsBrands();
    activeBrand='所有產品';
    activeIdx=Math.max(0,Math.min(activeIdx,products.length-1));
    return true;
  }catch(e){console.warn('CMS products load failed, using built-in data',e);return false}
}

/* ================= 視圖與語言 ================= */
function viewPath(v,l){
  const map={home:'',about:'about/',list:'products/',contact:'contact/',quote:'quote/',detail:'product/'};
  const base=l==='zh'?'/tc/':'/';
  let p=base+(map[v]||'');
  if(v==='detail'&&typeof activeIdx==='number')p+='?p='+activeIdx;
  return p;
}
function show(v,push){
  curView=v;
  ['home','about','contact','quote','list','detail','guide'].forEach(x=>{const el=document.getElementById('v-'+x);if(el)el.classList.toggle('hide',x!==v)});
  document.querySelectorAll('.demo-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));
  if(push!==false&&window.history&&location.pathname+location.search!==viewPath(v,lang))history.pushState({},'',viewPath(v,lang));
  window.scrollTo(0,0);
}
document.querySelectorAll('.demo-tabs button').forEach(b=>b.onclick=()=>show(b.dataset.v));
document.querySelectorAll('[data-go]').forEach(a=>a.onclick=e=>{e.preventDefault();show(a.dataset.go)});

function toggleLang(){
  const target=lang==='zh'?'en':'zh';
  history.pushState({},'',viewPath(curView,target));
  lang=target;applyLang();
}
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=toggleLang);

function applyLang(){
  stopFlows();
  document.documentElement.lang=lang==='zh'?'zh-Hant':'en';
  document.querySelectorAll('[data-i]').forEach(el=>el.textContent=T(el.dataset.i));
  document.querySelectorAll('[data-ip]').forEach(el=>el.placeholder=T(el.dataset.ip));
  document.querySelectorAll('[data-lang]').forEach(b=>b.textContent=lang==='zh'?'English':'繁體中文');
  document.querySelectorAll('[data-logo]').forEach(el=>el.src=lang==='zh'?'/mingpin_logo_zh.png':'/mingpin_logo_en.png');
  drawBrands();drawGrid();initFeature();initRel();renderGuide();
  if(curView==='detail')openDetail(activeIdx,true);
}

/* ================= 產品列表 ================= */
function drawBrands(){
  const html=brands.map(([b,n])=>{
    const key=b===activeBrand?' class="on"':'';
    return `<li><a href="#" data-b="${b}"${key}>${trBrand(b)}</a></li>`;
  }).join('');
  ['brandList','brandList2'].forEach(id=>{
    const el=document.getElementById(id);if(!el)return;el.innerHTML=html;
    el.querySelectorAll('a').forEach(a=>a.onclick=e=>{e.preventDefault();activeBrand=a.dataset.b;applyLang()});
  });
  document.getElementById('listTitle').textContent=trBrand(activeBrand);
  document.getElementById('listCrumb').textContent=trBrand(activeBrand);
}
function drawGrid(){
  const list=products.filter(p=>activeBrand==='所有產品'||p.brand===activeBrand);
  document.getElementById('cnt').textContent=list.length;
  document.getElementById('grid').innerHTML=list.map((p,i)=>`<div class="card" data-i="${products.indexOf(p)}"><div class="pic">${productImg(i)}</div><div class="info"><div class="name">${pName(p)}</div></div><div class="act">${T('viewMore')} ›</div></div>`).join('');
  document.querySelectorAll('#grid .card').forEach(c=>c.onclick=e=>{
    if(e.target.closest('.q-price')){e.preventDefault();show('quote');return}
    openDetail(+c.dataset.i)
  });
}


/* ---------- 图片点击放大查看 ---------- */
function zoomImg(el){
  var ov=document.getElementById('imgZoom');
  if(!ov){ov=document.createElement('div');ov.id='imgZoom';ov.className='img-zoom';ov.onclick=function(){this.classList.remove('on')};document.body.appendChild(ov)}
  ov.innerHTML='<span class="iz-close">&times;</span><img src="'+el.src+'" alt="">';
  ov.classList.add('on');
}

/* ================= 詳情頁 ================= */
function qtyStep(d){
  var el=document.getElementById('qtyNum');if(!el)return;
  var n=parseInt(el.value,10);if(isNaN(n)||n<1)n=1;
  n=Math.max(1,n+d);el.value=n;
}
function openDetail(i,keepView){
  activeIdx=i;const p=products[i];
  document.getElementById('dcrumb').textContent=pName(p);
  document.getElementById('dcrumbBrand').textContent=trBrand(p.brand);
  /* 13.8：產品網頁標籤只顯示產品名稱，去掉後面的料號（截圖紅線部分） */
  document.getElementById('dtitle').textContent=pName(p);
  document.getElementById('bigpic').innerHTML=productImg(i);
  var imgs=(p.images&&p.images.length)?p.images:[realImgs[i%realImgs.length]];
  document.getElementById('thumbs').innerHTML=imgs.map((u,k)=>`<div class="${k===0?'on':''}" data-k="${k}"><img src="${u}" alt="" loading="lazy"></div>`).join('');
  document.querySelectorAll('#thumbs div').forEach(d=>d.onclick=()=>{
    document.querySelectorAll('#thumbs div').forEach(x=>x.classList.remove('on'));d.classList.add('on');
    document.getElementById('bigpic').innerHTML=`<img class="zoomable" onclick="zoomImg(this)" src="${imgs[+d.dataset.k]}" alt="">`;
  });
  /* 13.9①：規格區大標題显示完整产品名称（网页标签），不再用 specs 里的簡稱 */
  const specName=(lang==='en')?p.nameEn:p.name;
  /* 13.9②：型號优先用後台填寫的「型號」欄位（p.model），为空才回退自动截取 */
  const modelVal=(p.model&&String(p.model).trim())?String(p.model).trim():shortModel(p);
  document.getElementById('dspec').innerHTML=
    '<div class="spec-line big">'+specName+'</div>'+
    '<div class="spec-line"><b>'+T('specModel')+'</b>'+modelVal+'</div>'+
    '<div class="spec-line"><b>'+T('specQty')+'</b><span class="qty-ctl"><button type="button" class="qty-btn" aria-label="'+T('qtyMinus')+'" onclick="qtyStep(-1)">−</button><input class="qty-num" id="qtyNum" type="number" min="1" value="1"><button type="button" class="qty-btn" aria-label="'+T('qtyPlus')+'" onclick="qtyStep(1)">＋</button></span></div>'+
    '<div class="spec-line"><b>'+T('specPrice')+'</b><a href="#" class="spec-quote" onclick="event.preventDefault();show(\'quote\')">'+T('specPriceVal')+'</a></div>'+
    '<div class="spec-line"><b>'+T('specPack')+'</b>'+T('specPackVal')+'</div>';
  /* 詳細描述：依後端產品規格選項逐項填寫（有值才顯示） */
  var ddescRows=[];
  function addRow(label,val){if(val)ddescRows.push('<div class="dr"><b>'+label+'</b><span>'+val+'</span></div>')}
  addRow(T('dBrand'),trBrand(p.brand));
  var _pf=p.fields||{};
  addRow(T('dName'),trVal(_pf['產品名稱']||specName));
  addRow(T('dPN'),trVal(_pf['零件號']||p.pn));
  addRow(T('dFreq'),trVal(_pf['頻率']));
  addRow(T('dType'),trVal(_pf['機型']));
  addRow(T('dWeight'),trVal(_pf['重量']));
  addRow(T('dCond'),trVal(_pf['狀態']));
  document.getElementById('ddesc').innerHTML='<div class="desc-2col"><div class="dcol">'+ddescRows.slice(0,4).join('')+'</div><div class="dcol">'+ddescRows.slice(4).join('')+'</div></div>';
  document.getElementById('dequip').innerHTML=imgs.map(u=>`<img class="zoomable" onclick="zoomImg(this)" src="${u}" alt="" loading="lazy">`).join('');
  if(!keepView)show('detail');
}

/* ================= Hero：僅地球儀自轉（CSS 動畫），無產品輪播 ================= */

/* ================= 通用流動軌道 ================= */
let flowHandles=[];
function makeFlow(trackId,prevId,nextId,step,millis){
  const track=document.getElementById(trackId);if(!track)return;
  const total=track.children.length/2;let idx=0,timer=null;
  const move=()=>track.style.transform=`translateX(-${idx*step}px)`;
  /* 卡片複製一份：走到第 total 格時回到 0，畫面位置相同，不會跳動 */
  const go=d=>{idx+=d;if(idx>total)idx=0;if(idx<0)idx=total;move()};
  const prev=document.getElementById(prevId),next=document.getElementById(nextId),body=track.parentElement;
  prev.onclick=()=>go(-1);next.onclick=()=>go(1);
  const start=()=>{clearInterval(timer);timer=setInterval(()=>go(1),millis)};
  body.onmouseenter=()=>clearInterval(timer);
  body.onmouseleave=start;
  start();
  flowHandles.push(()=>{clearInterval(timer);prev.onclick=null;next.onclick=null;body.onmouseenter=null;body.onmouseleave=null});
}
function stopFlows(){flowHandles.forEach(f=>f());flowHandles=[]}

function initFeature(){
  const cards=products.map((p,i)=>`<div class="fc-card" data-i="${i}"><div class="img">${productImg(i)}</div><div class="nm">${pName(p)}</div><span class="more">${T('viewMore')}</span></div>`).join('');
  const track=document.getElementById('featTrack');track.innerHTML=cards+cards;
  track.querySelectorAll('.fc-card').forEach(c=>c.onclick=()=>openDetail(+c.dataset.i));
  makeFlow('featTrack','featPrev','featNext',182,3000);
}
function initRel(){
  const track=document.getElementById('relTrack');if(!track)return;
  const cards=products.map((p,i)=>`<div class="rf-card" data-i="${i}"><div class="img">${productImg(i)}</div><div class="nm">${pName(p)}</div><span class="more">${T('viewMore')} ›</span></div>`).join('');
  track.innerHTML=cards+cards;
  track.querySelectorAll('.rf-card').forEach(c=>c.onclick=()=>openDetail(+c.dataset.i));
  makeFlow('relTrack','relPrev','relNext',148,3200);
}

/* ================= 操作步驟說明 ================= */
const GUIDE={
 zh:{
  cmpHead:['模組','鳴品現狀','改造目標'],
  cmp:[['導覽列','深藏青底、白色文字、右側 English 框','首頁／關於我們／產品／聯絡我們／索取報價五頁頂部橫向排列、各自獨立頁面；藍色漸層僅用於產品頁'],
       ['產品篩選','頁面上方膠囊按鈕「全部品牌／華為」','左側 210px 品牌分類欄，品牌名 + 數量'],
       ['產品卡片','大卡片：圖片 + 多項規格 + 翻新標籤 + 橙色 CTA','緊湊目錄卡片：圖片 + 型號 + 料號，一屏 12+ 產品'],
       ['詳情頁','無統一參數模板','主圖 + 縮圖 + 參數表 + 描述 + 相關產品流動'],
       ['首頁精選／Hero','靜態區塊','精選產品流動 + 漸變藍地球儀自轉（僅地球儀轉動，不帶產品旋轉）'],
       ['聯絡我們頁','無主視覺','頁面上方加入握手橫幅圖，原有聯絡文字與區塊不變'],
       ['狀態用語','全新 / 翻新 / 原厂','全新 / 翻新 / 原厂（「關於我們」註冊資訊）']],
  h2:'七個核心改動',mods:[
    ['① 品牌分類側欄','左欄 210px、深藍標題「所有產品」、虛線分隔、品牌數量；點擊即過濾。'],
    ['② 緊湊產品卡片','四欄網格，卡片只留圖片、兩行型號與料號；規格移到詳情頁。'],
    ['③ 詳情頁相關產品流動','描述下方加一列可流動卡片：圖片、產品名、藍色「查看更多」，兩側箭頭可翻頁。'],
    ['④ 首頁動態區','Hero 改為漸變藍主調（深藍→亮藍）：地球儀持續自轉（點陣大陸 + 發光節點 + 網路連線），不带產品轉動；「精選」淡藍面板內產品卡自動流動。'],
    ['⑤ 移除首頁供應品牌','刪除 Hero 右側「供應品牌／知名品牌，單一窗口」卡片；其餘文案、描述、頁尾與商標聲明維持原樣。'],
    ['⑥ 聯絡頁握手橫幅','把最後一張握手圖片放在「聯絡我們」頁面上方，作為滿寬橫幅；原有公司地址、郵件、報價說明完全不變。'],
    ['⑦ 狀態用語更新','「關於我們」註冊資訊的狀態由「全新 / 翻新 / 原厂」改為「全新 / 翻新 / 原厂」；英文為 New / refurbished / original。其餘文案、描述、頁尾與商標聲明一律不變。']],
  h3:'實際操作步驟（在現有建站平台）',steps:[
    '先備份：導出產品頁、詳情頁與首頁模板。',
    '導覽列：建立首頁／關於我們／產品／聯絡我們／索取報價五個獨立頁面，頂部橫向排列；除產品頁與詳情頁外，其餘頁面沿用原樣式與原文案。',
    '首頁移除「供應品牌」：刪除 Hero 右側整塊 hero-card／品牌卡（含「知名品牌，單一窗口」與品牌列表）；保證 Hero 文案、「關於我們」段落、商標聲明、聯絡與頁尾文字完全不變（唯一例外：狀態欄改為「全新 / 翻新 / 原厂」）。',
    '只改產品頁模組：主體改為「左 210px 品牌欄 + 右產品網格」；後台按品牌聚合輸出「品牌名 (數量)」。',
    '精簡卡片：移除卡內規格，僅保留圖片、型號（兩行截斷）與料號。',
    '詳情頁：建立「欄位名 → 值」參數表模板；在描述下方插入相關產品 Carousel，設定自動播放 + 循環 + hover 暫停。',
    '首頁：在 Hero 與關於我們之間插入「精選」Carousel；Hero 改用深藍到亮藍的漸層，加入 CSS/SVG 地球儀（點陣大陸 + 經緯線 + 發光節點橫向捲動）持續自轉，不放置任何環繞產品圖，文字與按鈕維持原樣。',
    '雙語：在導覽列放語系切換（繁中／English），所有標題按字典切换；產品型號與料號保持原文。',
    '聯絡我們頁：在標題上方插入握手橫幅圖（原圖不裁剪文字，滿寬自適應）；聯絡方式與文字保持原樣。',
    '手機適配：左欄改下拉、網格改兩欄，確認滑動與連結。',
    '替換線上站（自有主機／cPanel，域名與香港主機分離）：① 先備份 public_html 與資料庫；② 依上面模組改好五個獨立頁面並上傳（或上傳本演示拆分出的 HTML/CSS/JS）；③ 確認 index.html 為首頁、其餘頁命名 about/products/contact/quote；④ 檢查域名 A 記錄指向香港主機、SSL 憑證有效、必要的 301 跳轉；⑤ 清快取後用桌面與手機實測五頁、雙語與所有 Carousel。',
    '替換線上站（WordPress／Wix／Shoplazza 等建站平台）：① 先在後台建立首頁／關於我們／產品／聯絡我們／索取報價五頁並設好頂部導覽；② 把本頁「關鍵 CSS」貼入自訂 HTML/CSS 區塊，或直接用內建 Carousel／跑馬燈元件（開自動播放＋循環＋滑過暫停）；③ 產品頁套兩欄模板、詳情頁在描述下方加相關產品 Carousel；④ 聯絡頁上傳握手圖、狀態欄改為「全新 / 翻新 / 原厂」；⑤ 用語系外掛對應繁中／英文後再 published。'],
  h4:'關鍵 CSS（可直接貼用）',
  code:`.sk-main{display:grid;grid-template-columns:210px 1fr;gap:12px}
.brand-list li{border-bottom:1px dashed #d9e0ea}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.fc-track,.rf-track{display:flex;gap:12px;transition:transform .5s ease}
.fc-card{width:170px;flex:none;text-align:center}
.mp-hero{background:linear-gradient(118deg,#071e4d,#0b3f86 38%,#1269be 68%,#073c7e)}
.globe .map-strip{animation:globeSpin 20s linear infinite}
@keyframes globeSpin{from{transform:translateX(0)}to{transform:translateX(-400px)}}
.globe-node{fill:#b6f6ff;animation:nodePulse 4s ease-in-out infinite}
@keyframes nodePulse{0%,100%{opacity:.45;r:3}50%{opacity:1;r:5}}
/* 不加入任何產品 orbit 卡片：Hero 只有地球儀轉動 */`,
  note:'本演示頁可直接點上方標籤切換「首頁／關於我們／產品列表／聯絡我們／索取報價／產品詳情／操作步驟」，並用右上角語系切換查看雙語效果。若建站平台不支援自訂 CSS，請改用內建 Carousel／跑馬燈元件，開啟自動播放、循環、滑過暫停即可。線上 mingpinintl.com 尚未被改動；若要我直接替換，請告知目前用的建站平台或提供主機／後台存取方式。'
 },
 en:{
  cmpHead:['Module','Current Mingpin site','Target'],
  cmp:[['Navigation','Dark navy bar, English button','Home / About Us / Products / Contact Us / Request a Quote as five separate pages in a horizontal top bar; blue gradient only on product pages'],
       ['Product filter','Pill buttons at top','210px brand sidebar with name + count'],
       ['Product cards','Large cards with full specs','Compact catalogue cards: image + model + part number, 12+ per screen'],
       ['Detail page','No unified spec template','Main image + thumbnails + spec table + description + related carousel'],
       ['Home featured / Hero','Static blocks','Scrolling featured products + gradient-blue rotating globe only (no product images orbiting)'],
       ['Hero brand card','“Brands we supply / Trusted names, one source” card','Removed; all other copy and descriptions unchanged'],
       ['Contact page','No hero visual','Full-width handshake banner above the title; all contact copy unchanged'],
       ['Condition wording','New / refurbished / original','New / refurbished / original (About Us registration info)']],
  h2:'Seven core changes',mods:[
    ['1. Brand sidebar','210px left column, blue “All Products” header, dashed separators, brand counts; click to filter.'],
    ['2. Compact cards','Four-column grid with image, two-line model name and part number only; specs move to detail.'],
    ['3. Related carousel','Below the description: sliding cards with image, name and blue “View more”; arrows for manual browsing.'],
    ['4. Dynamic homepage','Gradient-blue Hero (deep navy to bright blue): a CSS/SVG globe rotates continuously with dot-matrix continents, glowing nodes and network lines — no product images orbit around it. The featured panel scrolls product cards automatically.'],
    ['5. Remove hero brand card','Delete the “Brands we supply / Trusted names, one source” card on the right of the Hero. All other copy, descriptions, footer and trademark notice stay exactly as they are.'],
    ['6. Handshake banner','Place the supplied handshake image as a full-width banner at the top of the Contact Us page; keep the address, email and quote text exactly as they are.'],
    ['7. Condition wording','On the About Us registration card, change Condition from “New / refurbished / original” to “New / refurbished / original”. All other copy, descriptions, footer and trademark notice stay exactly as they are.']],
  h3:'Implementation steps (on your current builder)',steps:[
    'Back up the product, detail and homepage templates first.',
    'Navigation: create five separate pages — Home / About Us / Products / Contact Us / Request a Quote — in a horizontal top bar. All pages except Products and product detail keep the original style and copy.',
    'Homepage: delete the entire hero-card / brand card on the right of the Hero (including “Brands we supply”, “Trusted names, one source” and the brand list). Keep the Hero copy, About paragraphs, trademark notice, contact block and footer text untouched — the only exception is the Condition field, which changes to “New / refurbished / original”.',
    'Change only the product page: two-column layout with a 210px brand sidebar; aggregate counts in the backend.',
    'Simplify cards: keep image, two-line model and part number; move specs to the detail page.',
    'Detail page: build a key-value spec table, then add a related-products carousel after the description (autoplay + loop + hover pause).',
    'Homepage: insert a featured carousel between Hero and About; rebuild the Hero with a deep-to-bright blue gradient and a CSS/SVG globe (dot-matrix continents + meridians + glowing nodes scrolling horizontally) that rotates continuously — do not add any orbiting product images; keep text/buttons unchanged.',
    'Bilingual: add a language switch (繁中／English); translate labels via a dictionary, leave model and part numbers as-is.',
    'Contact page: insert the handshake image as a full-width banner above the heading; keep all contact details unchanged.',
    'Mobile: collapse the sidebar into a dropdown and use two grid columns; test sliding and links.',
    'Going live (own hosting / cPanel; domain and Hong Kong hosting kept separate): 1) back up public_html and the database; 2) modify or upload the five separate pages as described above; 3) set index.html as the homepage and name the others about / products / contact / quote; 4) confirm the domain A record points to the Hong Kong host, SSL is valid, and 301s are correct; 5) clear cache and test all five pages, both languages and every carousel on desktop and mobile.',
    'Going live (WordPress / Wix / Shoplazza-style builders): 1) create the five separate pages and arrange the top navigation; 2) paste the key CSS below into custom HTML/CSS blocks, or use the built-in Carousel / Marquee widget with autoplay, loop and pause-on-hover; 3) apply the two-column product template and add the related-products carousel below the description; 4) upload the handshake image on Contact and update the Condition wording; 5) map the 繁中／English switch in your translation plugin, then publish.'],
  h4:'Key CSS (copy-ready)',
  code:`.sk-main{display:grid;grid-template-columns:210px 1fr;gap:12px}
.brand-list li{border-bottom:1px dashed #d9e0ea}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.fc-track,.rf-track{display:flex;gap:12px;transition:transform .5s ease}
.fc-card{width:170px;flex:none;text-align:center}
.mp-hero{background:linear-gradient(118deg,#071e4d,#0b3f86 38%,#1269be 68%,#073c7e)}
.globe .map-strip{animation:globeSpin 20s linear infinite}
@keyframes globeSpin{from{transform:translateX(0)}to{transform:translateX(-400px)}}
.globe-node{fill:#b6f6ff;animation:nodePulse 4s ease-in-out infinite}
@keyframes nodePulse{0%,100%{opacity:.45;r:3}50%{opacity:1;r:5}}
/* 不加入任何產品 orbit 卡片：Hero 只有地球儀轉動 */`,
  note:'Use the tabs above to preview Home / About / Products / Contact / Quote / Product detail / Steps, and the language button to switch between Traditional Chinese and English. If your builder has no custom CSS, use its built-in Carousel / Marquee widget with autoplay, loop and pause-on-hover. The live mingpinintl.com has NOT been changed yet — tell me your builder or provide hosting/back-office access if you want me to apply it directly.'
 }
};
function renderGuide(){
  const g=GUIDE[lang];
  const gb=document.getElementById('guideBody');if(!gb)return;
  gb.innerHTML=
    `<h3>${lang==='zh'?'一、現狀與目標差異':'1. Current state vs target'}</h3>
     <table class="cmp"><thead><tr>${g.cmpHead.map(h=>`<th>${h}</th>`).join('')}</tr></thead>
     <tbody>${g.cmp.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>
     <h3>${g.h2}</h3><div class="mod">${g.mods.map(m=>`<div class="box"><b>${m[0]}</b><span>${m[1]}</span></div>`).join('')}</div>
     <h3>${g.h3}</h3><ol>${g.steps.map(s=>`<li>${s}</li>`).join('')}</ol>
     <h3>${g.h4}</h3><pre>${g.code}</pre>
     <div class="note">${g.note}</div>`;
}

/* ================= GitHub Pages / Cloudflare Pages router: path -> language / view ================= */
function viewPath(v,l){
  const map={home:'',about:'about.html',list:'products.html',contact:'contact.html',quote:'quote.html',detail:'product.html'};
  const base=l==='zh'?'/tc/':'/';
  let p=base+(map[v]||'');
  if(v==='detail'&&typeof activeIdx==='number')p+='?p='+activeIdx;
  return p;
}
function routeFromPath(){
  const raw=location.pathname.replace(/\/+$/,'')||'';
  lang=raw.startsWith('/tc')?'zh':'en';
  let rest=raw.replace(/^\/tc/,'')||'';
  rest=rest.replace(/\.html$/,'');
  let v='home';
  if(/^\/about$/.test(rest))v='about';
  else if(/^\/products$/.test(rest))v='list';
  else if(/^\/contact$/.test(rest))v='contact';
  else if(/^\/quote$/.test(rest))v='quote';
  else if(/^\/product$/.test(rest))v='detail';
  const q=new URLSearchParams(location.search).get('p');
  if(q!==null&&/^\d+$/.test(q))activeIdx=Math.max(0,Math.min(+q,products.length-1));
  return v;
}
window.addEventListener('popstate',()=>{curView=routeFromPath();applyLang();show(curView,false)});
loadCmsProducts().then(function(){
  stopFlows();
  curView=routeFromPath();
  applyLang();
  show(curView,false);
});
