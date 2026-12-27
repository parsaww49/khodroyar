(function () {
  var ST = (function () { try { return JSON.parse(localStorage.getItem('kha_set')) || {}; } catch (e) { return {}; } })();
  window.ST = ST;
  var P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    arrow: '<path d="M19 12H5m6-6-6 6 6 6"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.2"/>',
    calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
    wrench: '<path d="M14 6a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 0-2-2z"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    swap: '<path d="M4 8h15l-4-4M20 16H5l4 4"/>',
    card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 11h18M7 15h3"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    alert: '<path d="M12 4 2.5 20h19z"/><path d="M12 10v4M12 17.2v.1"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
    dash: '<rect x="3" y="3" width="8" height="10" rx="1.5"/><rect x="13" y="3" width="8" height="6" rx="1.5"/><rect x="13" y="11" width="8" height="10" rx="1.5"/><rect x="3" y="15" width="8" height="6" rx="1.5"/>',
    inbox: '<path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1 3h6l1-3h5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.3-5 6.5-5s5.7 1.5 6.5 5"/><path d="M16 5a3.5 3.5 0 0 1 0 6.5M18 15c2 .6 3 2.2 3.5 5"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.7"/><path d="m4 18 5-5 4 4 3-3 4 4"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
    bell: '<path d="M6 17v-6a6 6 0 0 1 12 0v6l2 2H4z"/><path d="M10 21h4"/>',
    logout: '<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    download: '<path d="M12 4v12m-5-5 5 5 5-5M5 20h14"/>',
    sedan: '<path d="M3 16v-3l2-4h9l4 4h3v3"/><circle cx="7.5" cy="16.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/>',
    suv: '<path d="M3 16v-5l2-4h11l3 4h2v5"/><path d="M5 11h14"/><circle cx="7.5" cy="16.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/>',
    luxury: '<path d="M12 3l2.5 5 5.5.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.5-.8z"/>',
    eco: '<path d="M5 19c0-8 5-13 15-14 0 10-5 15-13 15"/><path d="M5 19c3-5 6-7 10-9"/>',
    new: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>'
  };
  window.ic = function (n, cls) {
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + P[n] + '</svg>';
  };

  var fa = function (n) { return Number(n).toLocaleString('fa-IR'); };
  window.CARS = [
    { id: 1, color: 'قرمز', engine: '۱٫۶ لیتر', brand: 'ایران‌خودرو', origin: 'ایرانی', fuel: 'بنزین', cat: 'هاچ‌بک', name: 'پژو ۲۰۷ پانوراما', year: 1402, km: 28000, gear: 'اتوماتیک', price: 890e6, c: '#c52832', tag: 'پیشنهاد ویژه' },
    { id: 2, color: 'آبی', engine: '۱٫۵ لیتر توربو', brand: 'ایران‌خودرو', origin: 'ایرانی', fuel: 'بنزین', cat: 'سدان', name: 'دنا پلاس توربو', year: 1403, km: 12000, gear: 'اتوماتیک', price: 1050e6, c: '#1d6fd1', tag: 'تازه‌وارد' },
    { id: 3, color: 'خاکستری', engine: '۲٫۰ لیتر', brand: 'کیا', origin: 'کره‌ای', fuel: 'بنزین', cat: 'سدان', name: 'کیا سراتو', year: 1401, km: 45000, gear: 'اتوماتیک', price: 2450e6, c: '#5f6d7a', tag: 'کارشناسی‌شده' },
    { id: 4, color: 'سبز', engine: '۲٫۰ لیتر', brand: 'هیوندای', origin: 'کره‌ای', fuel: 'بنزین', cat: 'سدان', name: 'هیوندای النترا', year: 1402, km: 31000, gear: 'اتوماتیک', price: 2180e6, c: '#18865b', tag: 'قیمت مناسب' },
    { id: 5, color: 'مشکی', engine: '۱٫۵ لیتر توربو', brand: 'هایما', origin: 'چینی', fuel: 'بنزین', cat: 'شاسی‌بلند', name: 'هایما S7', year: 1403, km: 6000, gear: 'اتوماتیک', price: 2890e6, c: '#14212b', tag: 'تازه‌وارد' },
    { id: 6, color: 'قهوه‌ای', engine: '۱٫۵ لیتر', brand: 'ام‌وی‌ام', origin: 'چینی', fuel: 'بنزین', cat: 'شاسی‌بلند', name: 'ام‌وی‌ام X55 پرو', year: 1402, km: 22000, gear: 'اتوماتیک', price: 1320e6, c: '#b9770e', tag: 'کارشناسی‌شده' },
    { id: 7, color: 'سایر', engine: '۱٫۵ لیتر', brand: 'سایپا', origin: 'ایرانی', fuel: 'دوگانه‌سوز', cat: 'هاچ‌بک', name: 'تیبا ۲', year: 1401, km: 52000, gear: 'دنده‌ای', price: 380e6, c: '#8a2be2', tag: 'اقتصادی' },
    { id: 8, color: 'قرمز', engine: '۱٫۵ لیتر', brand: 'سایپا', origin: 'ایرانی', fuel: 'بنزین', cat: 'سدان', name: 'سایپا شاهین', year: 1403, km: 0, gear: 'اتوماتیک', price: 960e6, c: '#c52832', tag: 'صفر کیلومتر' },
    { id: 9, color: 'آبی', engine: 'موتور برقی', brand: 'بی‌وای‌دی', origin: 'چینی', fuel: 'برقی', cat: 'سدان', name: 'بی‌وای‌دی سیل برقی', year: 1403, km: 8000, gear: 'اتوماتیک', price: 4200e6, c: '#1d6fd1', tag: 'برقی' },
    { id: 10, color: 'مشکی', engine: '۱٫۵ لیتر توربو', brand: 'چری', origin: 'چینی', fuel: 'بنزین', cat: 'شاسی‌بلند', name: 'چری تیگو ۷ پرو', year: 1403, km: 0, gear: 'اتوماتیک', price: 2650e6, c: '#14212b', tag: 'صفر کیلومتر' }
  ];
  window.ALL_CARS = window.CARS.slice();
  (function () {
    var rd = function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
    var ov = rd('kha_lst', {});
    window.CARS = window.CARS.concat(rd('kha_custom', [])).map(function (c) { return Object.assign({ st: 'pub' }, c, ov[c.id] || {}); }).filter(function (c) { return c.st === 'pub' && !c.del; });
  })();
  /** نویسه‌های < > " را در همه‌ی رشته‌های داده‌ی ذخیره‌شده خنثی می‌کند (دفاع در برابر XSS ذخیره‌شده). */
  var clean = function f(o) {
    if (typeof o === 'string') return o.replace(/</g, '＜').replace(/>/g, '＞').replace(/"/g, '”');
    if (Array.isArray(o)) return o.map(f);
    if (o && typeof o === 'object') { var r = {}; Object.keys(o).forEach(function (k) { r[k] = f(o[k]); }); return r; }
    return o;
  };
  window.clean = clean;
  window.U = {
    get: function (n) { try { return clean(JSON.parse(localStorage.getItem('kha_u_' + n)) || []); } catch (e) { return []; } },
    add: function (n, o) { var a = U.get(n); o.id = 1000 + a.length + 1; o.ts = Date.now(); a.push(clean(o)); try { localStorage.setItem('kha_u_' + n, JSON.stringify(a)); } catch (e) {} return o.id; },
    save: function (n, a) { try { localStorage.setItem('kha_u_' + n, JSON.stringify(clean(a))); } catch (e) {} },
    val: function (ns, r) { var o = {}; try { o = JSON.parse(localStorage.getItem('kha_' + ns)) || {}; } catch (e) {} return clean(Object.assign({}, r, o[r.id] || {})); },
    patch: function (ns, id, p) { var o = {}; try { o = JSON.parse(localStorage.getItem('kha_' + ns)) || {}; } catch (e) {} o[id] = Object.assign(o[id] || {}, p); try { localStorage.setItem('kha_' + ns, JSON.stringify(o)); } catch (e) {} }
  };

  /** منوی تاریخ: n روز کاری آینده (جمعه‌ها حذف) با برچسب شمسی؛ مقدار هر گزینه تاریخ ISO است. */
  window.dateOptions = function (n) {
    var out = [], d = new Date(), p = function (v) { return ('0' + v).slice(-2); };
    d.setHours(12, 0, 0, 0);
    for (var i = 1; out.length < n; i++) {
      var x = new Date(d.getTime() + i * 864e5);
      if (x.getDay() === 5) continue;
      out.push([x.getFullYear() + '-' + p(x.getMonth() + 1) + '-' + p(x.getDate()), x.toLocaleDateString('fa-IR', { weekday: 'long', day: 'numeric', month: 'long' })]);
    }
    return out;
  };
  window.fa = fa; window.fd = function (n) { return String(n).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; }); };
  document.addEventListener('invalid', function (e) { e.target.setCustomValidity('این فیلد را درست پر کن.'); }, true);
  document.addEventListener('input', function (e) { if (e.target.setCustomValidity) e.target.setCustomValidity(''); });
  var FKEY = 'khodroyar_favs';
  function getFavs() { try { return JSON.parse(localStorage.getItem(FKEY)) || []; } catch (e) { return []; } }
  function setFavs(a) { try { localStorage.setItem(FKEY, JSON.stringify(a)); } catch (e) {} }
  function paintBadge() {
    var b = document.getElementById('favBadge'), n = getFavs().length;
    if (!b) return;
    b.hidden = !n; b.textContent = fa(n);
  }

  var CAR_SVG = '<svg viewBox="0 0 200 80" aria-hidden="true"><path d="M12 56c0-8 3-12 10-14l22-6c8-8 18-14 32-14h30c14 0 24 8 32 18l30 6c8 2 10 6 10 14v6H12z" fill="var(--c)"/><path d="M62 24h26v16H50zM96 24h24c6 3 12 9 16 16H96z" fill="#fff" opacity=".85"/><circle cx="54" cy="62" r="12" fill="#14212b"/><circle cx="54" cy="62" r="5" fill="#cfd8df"/><circle cx="150" cy="62" r="12" fill="#14212b"/><circle cx="150" cy="62" r="5" fill="#cfd8df"/></svg>';

  window.CAR_SVG = CAR_SVG;
  function ctags(c) {
    var x = [c.km ? 'کارکرده' : 'صفر کیلومتر', c.fuel && c.fuel !== 'بنزین' ? c.fuel : 'بنزینی'];
    if (c.origin) x.push(c.origin);
    return '<div class="ctags">' + x.map(function (v) { return '<span>' + clean(v) + '</span>'; }).join('') + '</div>';
  }
  window.carCard = function (c) {
    var on = getFavs().indexOf(c.id) > -1;
    return '<article class="car" style="--c:' + c.c + '"><div class="car-img">' + CAR_SVG +
      '<span class="tag">' + clean(c.tag) + '</span>' +
      '<button class="heart" data-fav="' + c.id + '" aria-pressed="' + on + '" aria-label="افزودن ' + c.name + ' به علاقه‌مندی‌ها">' + ic('heart') + '</button></div>' +
      '<div class="car-body"><h3>' + clean(c.name) + '</h3>' + ctags(c) + '<ul class="specs"><li>' + String(c.year).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; }) +
      '</li><li>' + (c.km ? fa(c.km) + ' کیلومتر' : 'صفر کیلومتر') + '</li><li>' + c.gear + '</li></ul>' +
      '<div class="price-row"><span class="price">' + fa(c.price) + ' <small>تومان</small></span>' +
      '<a class="btn secondary sm" href="car-details.html?id=' + c.id + '">جزئیات</a></div></div></article>';
  };

  var NAV = [['index.html', 'خانه', 'home'], ['car-listing.html', 'خودروها', 'cars'], ['sell-car.html', 'ثبت خودرو', 'sell'], ['services.html', 'خدمات', 'services'], ['blog.html', 'مقاله‌ها', 'blog'], ['about.html', 'درباره ما', 'about'], ['contact.html', 'تماس با ما', 'contact']];
  function bnav(p) {
    var L = [['index.html', 'خانه', 'home', 'home'], ['car-listing.html', 'خودروها', 'sedan', 'cars'], ['sell-car.html', 'ثبت خودرو', 'tag', 'sell'], ['favorites.html', 'علاقه‌مندی', 'heart', 'fav'], ['login.html', 'حساب من', 'user', 'account']];
    return '<nav class="bnav" aria-label="ناوبری موبایل">' + L.map(function (x) { return '<a href="' + x[0] + '"' + (x[3] === p ? ' aria-current="page"' : '') + '><span class="pill">' + ic(x[2]) + '</span>' + x[1] + '</a>'; }).join('') + '</nav>';
  }
  function header(page) {
    return '<div class="topbar"><div class="container"><span>پاسخ‌گویی ' + (ST.hours || 'همه‌روزه ۹ تا ۲۰') + '</span><span>' + (ST.phone || '۰۲۱-۱۲۳۴۵۶۷۸') + ' | ' + (ST.addr || 'تهران، خیابان آزادی') + '</span></div></div>' +
      '<header class="header"><div class="container nav"><a class="logo" href="index.html"><span class="logo-mark">خ</span><span>خودرو<em>یار</em></span></a>' +
      '<nav class="navlinks" id="navlinks" aria-label="منوی اصلی">' + NAV.map(function (n) {
        return '<a href="' + n[0] + '"' + (n[2] === page ? ' aria-current="page"' : '') + '>' + n[1] + '</a>';
      }).join('') + '</nav><div class="nav-actions">' +
      '<a class="icon-btn" href="favorites.html" aria-label="علاقه‌مندی‌ها">' + ic('heart') + '<span class="badge" id="favBadge" hidden></span></a>' +
      '<a class="btn secondary sm" href="login.html">' + ic('user') + 'ورود / ثبت‌نام</a>' +
      '<button class="icon-btn menu-btn" id="menuBtn" aria-label="باز کردن منو" aria-expanded="false" aria-controls="navlinks">' + ic('menu') + '</button></div></div></header>' + bnav(page);
  }
  function footer() {
    return '<footer class="footer"><div class="container"><div class="footer-grid"><div><a class="logo" href="index.html" style="color:#fff"><span class="logo-mark">خ</span><span>خودرو<em>یار</em></span></a>' +
      '<p>نمایشگاه خودروی خودرویار؛ خرید و فروش خودروی کارشناسی‌شده با قیمت شفاف و مشاوره‌ی رایگان.</p></div>' +
      '<div><h4>دسترسی سریع</h4><ul><li><a href="car-listing.html">خودروها</a></li><li><a href="compare.html">مقایسه خودروها</a></li><li><a href="favorites.html">علاقه‌مندی‌ها</a></li><li><a href="sell-car.html">ثبت خودرو</a></li><li><a href="services.html">خدمات</a></li><li><a href="blog.html">مقاله‌ها</a></li></ul></div>' +
      '<div><h4>پشتیبانی</h4><ul><li><a href="consultation.html">درخواست مشاوره</a></li><li><a href="appointment.html">رزرو نوبت بازدید</a></li><li><a href="contact.html">تماس با ما</a></li><li><a href="about.html">درباره ما</a></li></ul></div>' +
      '<div><h4>ارتباط با ما</h4><ul><li>' + ic('pin') + ' ' + (ST.addr || 'تهران، خیابان آزادی') + '</li><li>' + ic('phone') + ' ' + (ST.phone || '۰۲۱-۱۲۳۴۵۶۷۸') + '</li><li>' + (ST.hours || 'همه‌روزه ۹ تا ۲۰') + '</li></ul></div></div>' +
      '<div class="copyright">© ۱۴۰۵ خودرویار. همه‌ی حقوق محفوظ است.</div></div></footer>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var page = document.body.dataset.page;
    var h = document.getElementById('app-header'), f = document.getElementById('app-footer');
    if (h) h.innerHTML = header(page);
    if (f) f.innerHTML = footer();
    paintBadge();
    document.querySelectorAll('[data-icon]').forEach(function (el) { el.insertAdjacentHTML('afterbegin', ic(el.dataset.icon)); });
    document.querySelectorAll('[data-cars]').forEach(function (el) {
      var ids = el.dataset.cars.split(',').map(Number);
      el.innerHTML = CARS.filter(function (c) { return ids.indexOf(c.id) > -1; }).map(carCard).join('');
    });
  });

  document.addEventListener('click', function (e) {
    var m = e.target.closest('#menuBtn');
    if (m) {
      var open = document.getElementById('navlinks').classList.toggle('open');
      m.setAttribute('aria-expanded', open);
    }
    var b = e.target.closest('[data-fav]');
    if (b) {
      var id = Number(b.dataset.fav), a = getFavs(), i = a.indexOf(id);
      if (i > -1) a.splice(i, 1); else a.push(id);
      setFavs(a);
      b.setAttribute('aria-pressed', i === -1);
      paintBadge();
    }
  });
})();


/* ---- articles, ads, mini markup (shared by the public site and the admin panel) ---- */
(function () {
  var rd = function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  var wr = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var e = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  window.slugify = function (s) { return String(s).trim().toLowerCase().replace(/[\s_]+/g, '-').replace(/[^\p{L}\p{N}-]/gu, '').replace(/-+/g, '-').replace(/^-|-$/g, ''); };

  /** متن ساده → HTML: ## و ### زیرعنوان، «- » لیست، **متن** پررنگ، [متن](آدرس) لینک. */
  window.mdRender = function (t) {
    var inl = function (s) {
      return s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, a, u) {
        if (!/^(https?:\/\/|[\w\u0600-\u06FF.\-\/?=&%#;]+$)/.test(u)) return a;
        var ext = /^https?:/.test(u);
        return '<a href="' + u + '"' + (ext ? ' rel="noopener" target="_blank"' : '') + '>' + a + '</a>';
      });
    };
    var out = [], para = [], list = false;
    var flush = function () { if (para.length) { out.push('<p>' + inl(para.join(' ')) + '</p>'); para = []; } };
    var close = function () { if (list) { out.push('</ul>'); list = false; } };
    e(t || '').split('\n').forEach(function (l) {
      l = l.trim();
      if (!l) { flush(); close(); }
      else if (/^### /.test(l)) { flush(); close(); out.push('<h3>' + inl(l.slice(4)) + '</h3>'); }
      else if (/^## /.test(l)) { flush(); close(); out.push('<h2>' + inl(l.slice(3)) + '</h2>'); }
      else if (/^- /.test(l)) { flush(); if (!list) { out.push('<ul>'); list = true; } out.push('<li>' + inl(l.slice(2)) + '</li>'); }
      else { close(); para.push(l); }
    });
    flush(); close();
    return out.join('');
  };

  var SEED = [
    { id: 1, status: 'pub', title: 'راهنمای خرید خودروی کارکرده: از کجا شروع کنیم؟', slug: 'راهنمای-خرید-خودروی-کارکرده', category: 'راهنمای خرید', tags: 'خرید، خودروی کارکرده', author: 'تیم خودرویار', date: '2026-11-20', tone: 'primary', heroAlt: 'خودروی قرمز در سالن نمایش', focus: 'خرید خودروی کارکرده',
      metaTitle: 'راهنمای خرید خودروی کارکرده؛ قدم‌به‌قدم تا انتخاب درست', metaDesc: 'خرید خودروی کارکرده را با بودجه‌ی مشخص، بررسی مدارک، تست رانندگی و کارشناسی فنی شروع کن؛ راهنمای ساده‌ی انتخاب درست.', canonical: '', ogImage: '',
      excerpt: 'پیش از دیدن اولین آگهی، چند تصمیم ساده می‌تواند از اشتباه‌های گران جلوگیری کند.',
      body: 'خرید خودروی کارکرده وقتی ساده‌تر می‌شود که بدانی دقیقاً دنبال چه چیزی هستی. در این راهنما مراحل اصلی را مرور می‌کنیم تا با اطمینان بیشتری تصمیم بگیری.\n\n## بودجه‌ات را مشخص کن\nقبل از جست‌وجو، سقف بودجه را بنویس و علاوه بر قیمت خودرو، هزینه‌ی بیمه، انتقال سند و سرویس اولیه را هم در نظر بگیر. داشتن یک بازه‌ی روشن مانع از وسوسه‌های لحظه‌ای می‌شود.\n\n## مدارک و سوابق را بررسی کن\nکارت خودرو، سند مالکیت و مدارک مالک باید با هم مطابقت داشته باشند. اگر درباره‌ی بخشی از مدارک مطمئن نیستی، قبل از هر پرداختی از مشاور کمک بگیر.\n\n## بازدید و تست رانندگی\nخودرو را در روز و ساعت مناسب ببین، بدنه و داخل کابین را با دقت بررسی کن و حتماً تست رانندگی انجام بده. به صدای موتور، تعویض دنده و رفتار فرمان توجه کن.\n\n## کارشناسی فنی را فراموش نکن\nچشم غیرمسلح همه‌چیز را نمی‌بیند. [کارشناسی فنی خودرو](inspection.html) بدنه، موتور، گیربکس و مدارک را بخش‌به‌بخش بررسی می‌کند و گزارش مکتوب می‌دهد.\n\n## قدم بعدی\nاگر آماده‌ای، [خودروهای موجود](car-listing.html) را با فیلتر بودجه، سوخت و سال ببین یا از [مشاوره‌ی رایگان](consultation.html) کمک بگیر.' },
    { id: 2, status: 'pub', title: 'کارشناسی فنی خودرو چیست و چه چیزهایی بررسی می‌شود؟', slug: 'کارشناسی-فنی-خودرو-چیست', category: 'کارشناسی', tags: 'کارشناسی، بررسی فنی', author: 'تیم خودرویار', date: '2026-11-24', tone: 'secondary', heroAlt: 'خودروی آبی در مرکز کارشناسی فنی', focus: 'کارشناسی فنی خودرو',
      metaTitle: 'کارشناسی فنی خودرو چیست؟ بخش‌هایی که بررسی می‌شود', metaDesc: 'کارشناسی فنی خودرو یعنی بررسی بدنه، موتور، گیربکس، تعلیق، برق و مدارک پیش از خرید یا فروش؛ ببین چه چیزهایی چک می‌شود.', canonical: '', ogImage: '',
      excerpt: 'گزارش کارشناسی کمک می‌کند پیش از خرید یا فروش، وضعیت واقعی خودرو را بدانی.',
      body: 'کارشناسی فنی خودرو بررسی منظم اجزای یک خودرو توسط کارشناس است تا پیش از خرید یا فروش، وضعیت واقعی آن مشخص شود. نتیجه معمولاً به‌صورت گزارش مکتوب ارائه می‌شود.\n\n## چه بخش‌هایی بررسی می‌شود؟\n- بدنه و رنگ: نشانه‌های رنگ‌شدگی و تصادف\n- موتور: کارکرد، صدا و نشتی\n- گیربکس و انتقال قدرت\n- تعلیق، فرمان و ترمز\n- برق و الکترونیک\n- داخل کابین و مدارک\n\n## چرا مهم است؟\nبعضی ایرادها در نگاه اول دیده نمی‌شوند، اما بعداً هزینه‌ی زیادی می‌سازند. گزارش کارشناسی به تو کمک می‌کند با اطلاعات کامل‌تر قیمت را ارزیابی کنی و در صورت نیاز مذاکره کنی.\n\n## چطور وقت بگیرم؟\nروز، ساعت و محل کارشناسی (در نمایشگاه یا در محل شما) را از صفحه‌ی [کارشناسی فنی](inspection.html) انتخاب کن. اگر پیش از آن می‌خواهی خودرو را ببینی، از صفحه‌ی [رزرو نوبت بازدید](appointment.html) استفاده کن.\n\nبرای مقایسه‌ی گزینه‌های مختلف هم می‌توانی [فهرست خودروها](car-listing.html) را مرور کنی.' },
    { id: 3, status: 'pub', title: 'پیش از معاوضه‌ی خودرو چه نکاتی را بررسی کنیم؟', slug: 'نکات-معاوضه-خودرو', category: 'معاوضه', tags: 'معاوضه، قیمت‌گذاری', author: 'تیم خودرویار', date: '2026-11-28', tone: 'tertiary', heroAlt: 'دو خودرو در محوطه‌ی نمایشگاه', focus: 'معاوضه خودرو',
      metaTitle: 'نکات مهم قبل از معاوضه خودرو؛ چه چیزهایی را بسنجیم؟', metaDesc: 'پیش از معاوضه خودرو، قیمت واقعی خودروی خودت، وضعیت فنی دو خودرو و مابه‌التفاوت پرداخت را بسنج؛ نکات ساده برای تصمیم بهتر.', canonical: '', ogImage: '',
      excerpt: 'معاوضه وقتی منصفانه است که هر دو خودرو درست ارزیابی شده باشند.',
      body: 'معاوضه خودرو راهی است برای تغییر خودرو بدون فروش جداگانه‌ی خودروی قبلی. این روش وقتی خوب جواب می‌دهد که هر دو طرف اطلاعات درستی داشته باشند.\n\n## قیمت واقعی خودروی خودت را بدان\nمشخصات دقیق، کارکرد، وضعیت بدنه و سرویس‌های انجام‌شده روی قیمت اثر می‌گذارد. اگر مطمئن نیستی، ارزیابی کارشناس کمک‌کننده است.\n\n## خودروی مقصد را هم بررسی کن\nقیمت خودروی مقابل را با خودروهای مشابه مقایسه کن و وضعیت فنی آن را ببین. [کارشناسی فنی](inspection.html) قبل از توافق نهایی از غافلگیری جلوگیری می‌کند.\n\n## مابه‌التفاوت را روشن کن\nمبلغ پرداخت نقدی یا اقساطی، زمان پرداخت و مسئولیت هزینه‌های انتقال باید از ابتدا مشخص باشد.\n\n## چطور شروع کنم؟\nمشخصات خودروی خودت و خودروی موردنظر را در صفحه‌ی [معاوضه خودرو](swap-car.html) بنویس تا مشاور ما بررسی کند. اگر سؤالی داری، [درخواست مشاوره](consultation.html) بده.' }
  ];
  window.ARTS = { get: function () { return rd('kha_art', SEED); }, set: function (a) { wr('kha_art', a); } };

  var ADSEED = [
    { id: 1, title: 'مشاوره‌ی رایگان خرید خودرو', text: 'بودجه و نیازت را بنویس؛ مشاور ما راهنمایی‌ات می‌کند.', cta: 'درخواست مشاوره', url: 'consultation.html', placement: 'home', tone: 'primary', start: '', end: '', on: true, imgUrl: '', alt: '' },
    { id: 2, title: 'پیش از خرید، کارشناسی فنی', text: 'روز و ساعت را انتخاب کن؛ گزارش مکتوب تحویل بگیر.', cta: 'ثبت وقت کارشناسی', url: 'inspection.html', placement: 'listing', tone: 'secondary', start: '', end: '', on: true, imgUrl: '', alt: '' },
    { id: 3, title: 'می‌خواهی خودروت را بفروشی؟', text: 'مشخصات را بفرست تا کارشناس ما بررسی کند.', cta: 'ثبت درخواست فروش', url: 'sell-car.html', placement: 'blog', tone: 'tertiary', start: '', end: '', on: true, imgUrl: '', alt: '' }
  ];
  window.ADS = {
    get: function () { return rd('kha_ads', ADSEED); },
    set: function (a) { wr('kha_ads', a); },
    stat: function () { return rd('kha_adstat', {}); },
    hit: function (id, k) { var s = rd('kha_adstat', {}); s[id] = s[id] || { imp: 0, clk: 0 }; s[id][k]++; wr('kha_adstat', s); },
    /** live | sched | ended | off */
    status: function (a) {
      var d = new Date().toISOString().slice(0, 10);
      if (!a.on) return 'off';
      if (a.end && d > a.end) return 'ended';
      if (a.start && d < a.start) return 'sched';
      return 'live';
    }
  };
  window.renderAds = function () {
    document.querySelectorAll('[data-ad]').forEach(function (el) {
      var list = ADS.get().filter(function (a) { return a.placement === el.dataset.ad && ADS.status(a) === 'live'; });
      if (!list.length) { el.hidden = true; return; }
      var a = list[0], ext = /^https?:/.test(a.url);
      el.hidden = false;
      el.innerHTML = '<a class="adbanner tone-' + a.tone + '" href="' + e(a.url) + '"' + (ext ? ' target="_blank" rel="sponsored nofollow noopener"' : '') + ' data-adid="' + a.id + '">' +
        (a.imgUrl ? '<img src="' + e(a.imgUrl) + '" alt="' + e(a.alt) + '">' : '') + '<span class="adtag">تبلیغ</span><span class="adtext"><b>' + e(a.title) + '</b><span>' + e(a.text) + '</span></span><span class="btn sm">' + e(a.cta) + '</span></a>';
      ADS.hit(a.id, 'imp');
      el.querySelector('a').addEventListener('click', function () { ADS.hit(a.id, 'clk'); });
    });
  };
  document.addEventListener('DOMContentLoaded', window.renderAds);
})();

/* تبدیل ارقام فارسی و عربی به لاتین در فیلدهای موبایل و عددی */
document.addEventListener('input', function (e) {
  var t = e.target;
  if (!t || t.tagName !== 'INPUT' || !(t.type === 'tel' || t.getAttribute('inputmode') === 'numeric')) return;
  var v = t.value, n = v.replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); }).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
  if (n !== v) t.value = n;
}, true);
