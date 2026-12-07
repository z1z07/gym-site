(function () {
  var nav = document.getElementById('nav');
  document.getElementById('menuBtn').addEventListener('click', function () {
    nav.classList.toggle('open');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') nav.classList.remove('open');
  });

  var root = document.documentElement;
  var themeBtn = document.getElementById('themeBtn');
  function isDark() {
    var t = root.getAttribute('data-theme');
    if (t) return t === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function label() { themeBtn.textContent = isDark() ? 'الوضع الفاتح' : 'الوضع الداكن'; }
  label();
  themeBtn.addEventListener('click', function () {
    root.setAttribute('data-theme', isDark() ? 'light' : 'dark');
    label();
  });

  var buttons = document.querySelectorAll('#planToggle button');
  var amts = document.querySelectorAll('.amt');
  var pers = document.querySelectorAll('.per');
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var year = b.getAttribute('data-mode') === 'year';
      buttons.forEach(function (x) { x.classList.toggle('on', x === b); });
      amts.forEach(function (a) {
        var m = Number(a.getAttribute('data-m'));
        a.textContent = year ? Math.round(m * 12 * 0.8) : m;
      });
      pers.forEach(function (p) { p.textContent = year ? 'سنة' : 'شهر'; });
    });
  });

  document.getElementById('bmiBtn').addEventListener('click', function () {
    var w = parseFloat(document.getElementById('w').value);
    var h = parseFloat(document.getElementById('h').value) / 100;
    var out = document.getElementById('bmiOut');
    if (!(w > 0) || !(h > 0)) { out.textContent = 'من فضلك أدخل الوزن والطول بشكل صحيح.'; return; }
    var bmi = w / (h * h);
    var cat = bmi < 18.5 ? 'نحافة' : bmi < 25 ? 'وزن طبيعي' : bmi < 30 ? 'وزن زائد' : 'سمنة';
    out.textContent = 'المؤشر: ' + bmi.toFixed(1) + ' - ' + cat;
  });

  document.getElementById('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('n').value.trim();
    var phone = document.getElementById('p').value.trim();
    var out = document.getElementById('formOut');
    if (name.length < 2) { out.textContent = 'من فضلك اكتب اسمك.'; return; }
    if (!/^[0-9+\s-]{8,15}$/.test(phone)) { out.textContent = 'رقم الهاتف غير صحيح.'; return; }
    out.textContent = 'شكرا ' + name + '، سنتواصل معك قريبا.';
    e.target.reset();
  });
})();
