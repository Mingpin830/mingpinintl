/* Mingpin website - shared script (works on all pages) */
(function () {
  'use strict';

  /* current year */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* product filters */
  var filterButtons = document.querySelectorAll('.filter-btn');
  var productCards = document.querySelectorAll('.product-card[data-brand]');
  var emptyTip = document.querySelector('.product-empty');

  function applyFilter(value) {
    var shown = 0;
    productCards.forEach(function (card) {
      var hit = value === 'all' || card.getAttribute('data-brand') === value;
      card.style.display = hit ? '' : 'none';
      if (hit) shown++;
    });
    if (emptyTip) emptyTip.style.display = shown ? 'none' : '';
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      applyFilter(btn.getAttribute('data-filter'));
    });
  });

  /* quote button on product card -> jump to quote form and prefill model */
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

  /* mailto form: no server needed, opens visitor's email client */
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
