/* Mingpin website - shared script (works on all pages) */
(function () {
  'use strict';

  /* current year */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- product cards from data/products.json ---------- */
  var grid = document.getElementById('productGrid');
  var emptyTip = document.querySelector('.product-empty');
  var filterBar = document.querySelector('.filter-bar');
  var lang = document.documentElement.lang.indexOf('zh') === 0 ? 'zh' : 'en';

  var LABELS = {
    en: { partNo: 'Part no.', quote: 'Get a quote', refurb: 'Refurbished', used: 'Good used', fresh: 'New', empty: 'No matching products. Send us your part number and we will source it for you.' },
    zh: { partNo: '料號', quote: '索取報價', refurb: '翻新', used: '良品二手', fresh: '全新', empty: '沒有符合的產品。請提供料號，我們為您尋源。' }
  };

  function pick(obj, key) {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    return obj[key] || obj.zh || obj.en || '';
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function condText(condition) {
    var t = LABELS[lang];
    if (condition === '全新' || condition === 'New') return t.fresh;
    if (condition === '良品二手' || condition === 'Good used') return t.used;
    if (condition === '翻新' || condition === 'Refurbished') return t.refurb;
    return condition || '';
  }
  function condClass(condition) {
    if (condition === '全新' || condition === 'New') return 'badge new';
    if (condition === '翻新' || condition === 'Refurbished') return 'badge refurb';
    return 'badge';
  }

  function specValue(product, wantedEn, wantedZh) {
    var specs = product.specs || [];
    for (var i = 0; i < specs.length; i++) {
      var labelEn = String(pick(specs[i].label, 'en')).toLowerCase();
      var labelZh = String(pick(specs[i].label, 'zh'));
      if (labelEn.indexOf(wantedEn.toLowerCase()) >= 0 || labelZh.indexOf(wantedZh) >= 0) {
        return pick(specs[i].value, lang);
      }
    }
    return '';
  }

  function brandText(p) {
    return lang === 'zh' ? (p.brand || p.brandEn || '') : (p.brandEn || p.brand || '');
  }

  function specsHTML(p) {
    var specs = p.specs || [];
    if (!specs.length) return '';
    return '<ul class="product-specs">' + specs.map(function (s) {
      return '<li><span>' + esc(pick(s.label, lang)) + '</span><b>' + esc(pick(s.value, lang)) + '</b></li>';
    }).join('') + '</ul>';
  }

  function cardHTML(p) {
    var name = pick(p.name, lang) || p.model || '';
    var partNo = specValue(p, 'Part Number', '零件號') || p.id || '';
    var images = p.images || [];
    var thumb = images.length
      ? '<div class="product-thumb"><img src="' + esc(images[0]) + '" alt="' + esc(name) + '"></div>'
      : '<div class="product-thumb"><span>' + esc(brandText(p).toUpperCase()) + '</span></div>';
    var priceText = p.price && p.price !== '可面議' && p.price !== 'Negotiable'
      ? '<p class="product-price">' + esc(p.price) + '</p>' : '';
    return '<article class="product-card" data-brand="' + esc(p.brandEn || p.filterKey || '') + '">' +
      thumb +
      '<div class="product-body">' +
        '<h3>' + esc(name) + '</h3>' +
        '<p class="product-meta">' + esc(LABELS[lang].partNo) + ' ' + esc(partNo) + '</p>' +
        priceText +
        specsHTML(p) +
        '<span class="' + condClass(p.condition) + '">' + esc(condText(p.condition)) + '</span>' +
      '</div>' +
      '<a class="btn btn-primary" href="#quote" data-model="' + esc(name + ' (' + partNo + ')') + '">' + esc(LABELS[lang].quote) + '</a>' +
    '</article>';
  }

  function buildFilterBar(products) {
    if (!filterBar) return;
    var brands = [];
    products.forEach(function (p) {
      var b = p.brandEn || p.filterKey || '';
      if (b && brands.indexOf(b) < 0) brands.push(b);
    });
    var allText = lang === 'zh' ? '全部品牌' : 'All brands';
    var html = '<button class="filter-btn active" data-filter="all">' + allText + '</button>';
    brands.forEach(function (b) {
      var label = b;
      if (lang === 'zh' && b === 'Huawei') label = '華為';
      if (lang === 'zh' && b === 'ZTE') label = '中興 ZTE';
      if (lang === 'zh' && b === 'Ericsson') label = '愛立信';
      if (lang === 'zh' && b === 'Nokia') label = '諾基亞';
      if (lang === 'zh' && b === 'Memory') label = '記憶體';
      html += '<button class="filter-btn" data-filter="' + esc(b) + '">' + esc(label) + '</button>';
    });
    filterBar.innerHTML = html;
  }

  function bindFilters() {
    var buttons = document.querySelectorAll('.filter-btn');
    var cards = document.querySelectorAll('.product-card[data-brand]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var value = btn.getAttribute('data-filter');
        var shown = 0;
        cards.forEach(function (card) {
          var hit = value === 'all' || card.getAttribute('data-brand') === value;
          card.style.display = hit ? '' : 'none';
          if (hit) shown++;
        });
        if (emptyTip) emptyTip.style.display = shown ? 'none' : '';
      });
    });
  }

  function bindQuoteButtons() {
    document.querySelectorAll('[data-model]').forEach(function (btn) {
      btn.addEventListener('click', function (event) {
        event.preventDefault();
        var model = btn.getAttribute('data-model') || '';
        var field = document.getElementById('quoteModel');
        if (field) field.value = model;
        var subject = document.getElementById('qSubject');
        if (subject) subject.value = 'Quote request: ' + model;
        var quote = document.getElementById('quote');
        if (quote) quote.scrollIntoView({ behavior: 'smooth', block: 'start' });
        var message = document.getElementById('quoteMessage');
        if (message) setTimeout(function () { message.focus(); }, 600);
      });
    });
  }

  if (grid) {
    var dataPath = (location.pathname.indexOf('/tc/') === 0 ? '../data/products.json' : 'data/products.json');
    fetch(dataPath)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (products) {
        products.sort(function (a, b) { return (a.sortOrder || 99) - (b.sortOrder || 99); });
        grid.innerHTML = products.map(cardHTML).join('');
        buildFilterBar(products);
        bindFilters();
        bindQuoteButtons();
        if (emptyTip) emptyTip.textContent = LABELS[lang].empty;
      })
      .catch(function () {
        grid.innerHTML = '<p class="product-empty">' + esc(LABELS[lang].empty) + '</p>';
      });
  }

  /* ---------- mailto form: no server needed, opens visitor's email client ---------- */
  document.querySelectorAll('form[data-form]').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var data = new FormData(form);
      var subject = (data.get('subject') || 'Website enquiry').toString().trim();
      var lines = [];
      data.forEach(function (value, key) {
        if (key === 'subject') return;
        if (value instanceof File) {
          if (value.name) lines.push(key + ': ' + value.name + ' (please attach this file in your email)');
          return;
        }
        if (value) lines.push(key + ': ' + value);
      });
      var body = lines.join('\n') + '\n\nSent from ' + window.location.href;
      var mailto = 'mailto:chenleiming830@gmail.com?subject=' + encodeURIComponent(subject) +
                   '&body=' + encodeURIComponent(body);
      var status = form.querySelector('.form-status');
      if (status) {
        status.textContent = form.getAttribute('data-sent-text') || 'Your email client will open now. Please press send.';
      }
      window.location.href = mailto;
    });
  });
})();

/* copy WeChat ID on icon click */
document.querySelectorAll('.copy-wechat').forEach(function (b) {
  b.addEventListener('click', function () {
    var text = b.getAttribute('data-wechat') || '';
    var done = function () {
      var tip = b.parentNode.querySelector('.wechat-tip');
      if (tip) { tip.textContent = b.getAttribute('data-copied') || 'Copied!'; setTimeout(function () { tip.textContent = ''; }, 2000); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done);
    else done();
  });
});
