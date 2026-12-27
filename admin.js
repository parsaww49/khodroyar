(function () {
  // محافظ نمایشی: بدون ورود از صفحه‌ی ورود، صفحه‌های پنل باز نمی‌شوند (امنیت واقعی به بک‌اند نیاز دارد)
  try { if (!sessionStorage.getItem('kha_admin')) { location.replace('admin-login.html'); return; } } catch (e) {}
  var A = window.A = {}, $ = function (s, r) { return (r || document).querySelector(s); };

  A.S = [['admin-dashboard.html', 'داشبورد', 'dash'], ['admin-sell-requests.html', 'درخواست‌های فروش', 'inbox'], ['admin-listings.html', 'آگهی‌ها و خودروها', 'sedan'], ['admin-appointments.html', 'نوبت‌های بازدید', 'calendar'], ['admin-customers.html', 'مشتریان', 'users'], ['admin-consultations.html', 'مشاوره و خدمات', 'headset'], ['admin-content.html', 'مدیریت محتوا', 'image'], ['admin-articles.html', 'مقاله‌ها', 'doc'], ['admin-ads.html', 'تبلیغات سایت', 'tag'], ['admin-reports.html', 'گزارش‌ها و آمار', 'chart'], ['admin-users.html', 'کاربران و دسترسی', 'shield'], ['admin-settings.html', 'تنظیمات', 'settings']];

  /* storage helpers (per-browser demo persistence) */
  A.get = function (k, d) { try { var v = JSON.parse(localStorage.getItem('kha_' + k)); return v == null ? d : clean(v); } catch (e) { return d; } };
  A.set = function (k, v) { try { localStorage.setItem('kha_' + k, JSON.stringify(v)); } catch (e) {} };
  A.q = function (k) { return new URLSearchParams(location.search).get(k); };
  A.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  A.val = function (ns, r) { return Object.assign({}, r, A.get(ns, {})[r.id] || {}); };
  A.rows = function (ns, a) { return a.map(function (r) { return A.val(ns, r); }); };
  A.patch = function (ns, id, p) { var o = A.get(ns, {}); o[id] = Object.assign(o[id] || {}, p); A.set(ns, o); };
  A.sb = function (m, k) { return '<span class="status ' + m[k][1] + '">' + m[k][0] + '</span>'; };

  /* sample data, merged with saved changes */
  A.RS = { new: ['جدید', 'info'], fix: ['نیازمند اصلاح', ''], ok: ['تأییدشده', 'ok'], rej: ['ردشده', 'bad'] };
  A.reqs = function () {
    return A.rows('rq', [
      { id: 101, owner: 'محمد کریمی', phone: '09121112233', car: 'پژو ۲۰۶ تیپ ۵', year: 1399, km: 68000, ask: 420e6, date: '۴ آذر', st: 'new' },
      { id: 102, owner: 'سارا احمدی', phone: '09351234567', car: 'کیا اسپورتیج', year: 1400, km: 52000, ask: 2100e6, date: '۴ آذر', st: 'new' },
      { id: 103, owner: 'رضا نوری', phone: '09127778899', car: 'سمند LX', year: 1398, km: 91000, ask: 310e6, date: '۳ آذر', st: 'fix' },
      { id: 104, owner: 'نگین فرهادی', phone: '09391234000', car: 'هیوندای i20', year: 1401, km: 34000, ask: 1250e6, date: '۲ آذر', st: 'ok' },
      { id: 105, owner: 'حسین طاهری', phone: '09101010101', car: 'رانا پلاس', year: 1397, km: 140000, ask: 290e6, date: '۱ آذر', st: 'rej' }].concat(U.get('req')));
  };
  A.AS = { pend: ['در انتظار', ''], ok: ['تأییدشده', 'ok'], re: ['زمان جدید پیشنهاد شد', 'info'], no: ['لغو شده', 'bad'], done: ['انجام‌شده', 'no'] };
  A.apts = function () {
    return A.rows('ap', [
      { id: 201, cust: 'علی رضایی', phone: '09123456789', car: 'پژو ۲۰۷ پانوراما', day: A.DAYS[0], time: '۱۱:۳۰', st: 'pend', kind: 'visit' },
      { id: 202, cust: 'مریم صالحی', phone: '09128887766', car: 'کیا سراتو', day: A.DAYS[0], time: '۱۴:۰۰', st: 'ok', kind: 'visit' },
      { id: 203, cust: 'امیر حسینی', phone: '09352223344', car: 'هایما S7', day: A.DAYS[1], time: '۱۰:۰۰', st: 'pend', kind: 'visit' },
      { id: 204, cust: 'نیلوفر کاظمی', phone: '09196665544', car: 'دنا پلاس توربو', day: new Date(Date.now() - 6 * 864e5).toLocaleDateString('fa-IR', { weekday: 'long', day: 'numeric', month: 'long' }), time: '۱۶:۰۰', st: 'done', kind: 'visit' }].concat(U.get('apt')));
  };
  A.CS = { new: ['جدید', 'info'], ref: ['ارجاع‌شده', ''], proc: ['در حال بررسی', ''], done: ['تکمیل‌شده', 'ok'] };
  A.cons = function () {
    return A.rows('cn', [
      { id: 301, cust: 'مریم صالحی', type: 'تسهیلات خرید', date: '۴ آذر', st: 'new', who: '—' },
      { id: 302, cust: 'پویا عباسی', type: 'مشاوره خرید', date: '۴ آذر', st: 'new', who: '—' },
      { id: 303, cust: 'الهام جعفری', type: 'معاوضه خودرو', date: '۳ آذر', st: 'ref', who: 'کارشناس فروش' },
      { id: 304, cust: 'کیوان رحیمی', type: 'کارشناسی فنی', date: '۲ آذر', st: 'done', who: 'کارشناس فنی' }].concat(U.get('con')));
  };
  A.LS = { pub: ['منتشرشده', 'ok'], draft: ['پیش‌نویس', 'info'], sold: ['فروخته‌شده', 'no'], off: ['غیرفعال', 'bad'] };
  A.listings = function () {
    var o = A.get('lst', {}), base = ALL_CARS.map(function (c) { return Object.assign({ cat: 'سدان', cst: 'موجود', desc: '', st: 'pub' }, c); });
    return base.concat(A.get('custom', [])).map(function (c) { return Object.assign({}, c, o[c.id] || {}); }).filter(function (c) { return !c.del; });
  };
  A.DAYS = dateOptions(14).map(function (o) { return o[1]; });
  A.TIMES = ['۱۰:۰۰', '۱۱:۳۰', '۱۴:۰۰', '۱۶:۰۰', '۱۸:۰۰'];

  /* form helpers */
  A.f = function (l, id, c) { return '<div class="field"><label for="' + id + '">' + l + '</label>' + c + '</div>'; };
  A.sel = function (id, l, o, v) {
    return A.f(l, id, '<select class="control" id="' + id + '" name="' + id + '">' + o.map(function (x) { var a = Array.isArray(x) ? x : [x, x]; return '<option value="' + a[0] + '"' + (a[0] == v ? ' selected' : '') + '>' + a[1] + '</option>'; }).join('') + '</select>');
  };
  A.inp = function (id, l, v, t, ph) { return A.f(l, id, '<input class="control" id="' + id + '" name="' + id + '" type="' + (t || 'text') + '" value="' + A.esc(v == null ? '' : v) + '" placeholder="' + (ph || '') + '" required>'); };
  A.ta = function (id, l, v, ph) { return A.f(l, id, '<textarea class="control" id="' + id + '" name="' + id + '" placeholder="' + (ph || '') + '" required>' + A.esc(v || '') + '</textarea>'); };
  A.g = function (d, id) { return d.querySelector('#' + id).value; };
  A.sw = function (id, l, d, on) { return '<label class="swrow"><span><b>' + l + '</b><br><small class="mt">' + d + '</small></span><span class="sw"><input type="checkbox" role="switch" id="' + id + '"' + (on ? ' checked' : '') + '><span></span></span></label>'; };

  /* feedback */
  A.toast = function (m) {
    var t = document.createElement('div'); t.className = 'snack'; t.setAttribute('role', 'status'); t.textContent = m; document.body.appendChild(t);
    setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 300); }, 2600);
  };
  A.dlg = function (title, body, ok, fn) {
    var d = document.createElement('dialog'); d.className = 'm3dlg';
    d.innerHTML = '<form method="dialog"><h2>' + title + '</h2><div class="dbody">' + body + '</div><div class="dact"><button class="btn text" value="x" formnovalidate>' + (ok ? 'انصراف' : 'بستن') + '</button>' + (ok ? '<button class="btn" value="ok">' + ok + '</button>' : '') + '</div></form>';
    document.body.appendChild(d);
    d.addEventListener('close', function () { if (d.returnValue === 'ok' && fn) fn(d); d.remove(); });
    d.showModal(); return d;
  };
  A.showDetails = function (r) {
    A.dlg('جزئیات درخواست', '<dl class="kv" style="grid-template-columns:1fr">' + r.details.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + A.esc(x[1]) + '</dd></div>'; }).join('') + '</dl>', null);
  };
  /** تحلیل سئوی مقاله: فهرست بررسی‌ها و امتیاز ۰ تا ۱۰۰ */
  A.seo = function (a) {
    var kw = (a.focus || '').trim(), t = a.metaTitle || a.title || '', d = a.metaDesc || '', body = a.body || '';
    var first = (body.split(/\n\s*\n/)[0] || ''), words = body.trim() ? body.trim().split(/\s+/).length : 0;
    var heads = (body.match(/^#{2,3}\s+.+$/gm) || []).join(' '), has = function (s) { return !!kw && s.indexOf(kw) > -1; };
    var items = [
      [t.length >= 30 && t.length <= 70, 'طول عنوان متا بین ۳۰ تا ۷۰ نویسه (' + fa(t.length) + ')'],
      [d.length >= 80 && d.length <= 160, 'طول توضیح متا بین ۸۰ تا ۱۶۰ نویسه (' + fa(d.length) + ')'],
      [!!kw, 'کلمه‌ی کلیدی اصلی تعیین شده است'],
      [has(t), 'کلمه‌ی کلیدی در عنوان'],
      [has(d), 'کلمه‌ی کلیدی در توضیح متا'],
      [has(first), 'کلمه‌ی کلیدی در پاراگراف اول'],
      [has(heads), 'کلمه‌ی کلیدی در یکی از زیرعنوان‌ها'],
      [words >= 200, 'حداقل ۲۰۰ کلمه (' + fa(words) + ')'],
      [/^##\s+/m.test(body), 'حداقل یک زیرعنوان'],
      [/\]\((?!https?:)[^)]+\)/.test(body), 'حداقل یک لینک داخلی'],
      [!!(a.heroAlt || '').trim(), 'متن جایگزین (alt) برای تصویر شاخص']
    ];
    var ok = items.filter(function (x) { return x[0]; }).length;
    return { items: items, score: Math.round(ok / items.length * 100), words: words };
  };
  A.bars = function (labels, vals) {
    var mx = Math.max.apply(null, vals) || 1;
    return '<div class="bars" role="img" aria-label="نمودار ستونی">' + vals.map(function (v, i) { return '<div class="bar"><b>' + fa(v) + '</b><i style="height:' + Math.round(v / mx * 100) + '%"></i><span>' + labels[i] + '</span></div>'; }).join('') + '</div>';
  };

  /* generic searchable, filterable list with row actions */
  A.list = function (c) {
    var st = { f: '', f2: '', q: '' }, el = c.el;
    el.innerHTML = '<div class="a-tool"><div class="a-find">' + ic('search') + '<input type="search" placeholder="جست‌وجو" aria-label="جست‌وجو"></div><div class="chips" role="group" aria-label="فیلتر وضعیت">' +
      (c.chips || []).map(function (x, i) { return '<input type="radio" name="fc" id="fc' + i + '" value="' + x[0] + '"' + (i ? '' : ' checked') + '><label for="fc' + i + '">' + x[1] + '</label>'; }).join('') + '</div>' + (c.chips2 ? '<div class="chips" role="group" aria-label="فیلتر نوع">' + c.chips2.map(function (x, i) { return '<input type="radio" name="fc2" id="fd' + i + '" value="' + x[0] + '"' + (i ? '' : ' checked') + '><label for="fd' + i + '">' + x[1] + '</label>'; }).join('') + '</div>' : '') + (c.add || '') + '</div><div class="a-card wrap-x" style="margin-top:16px;padding:8px"><table class="tbl a-tbl"></table></div>';
    function draw() {
      var rows = c.rows().filter(function (r) { return (!st.f || c.key(r) === st.f) && (!st.f2 || c.key2(r) === st.f2) && (!st.q || c.search(r).indexOf(st.q) > -1); });
      $('table', el).innerHTML = '<tr>' + c.cols.map(function (x) { return '<th>' + x[0] + '</th>'; }).join('') + '<th></th></tr>' +
        (rows.length ? rows.map(function (r, i) {
          return '<tr>' + c.cols.map(function (x) { return '<td>' + x[1](r) + '</td>'; }).join('') + '<td class="acts">' + c.acts(r).map(function (a, j) {
            return a[2] ? '<a class="btn text sm" href="' + a[1] + '">' + a[0] + '</a>' : '<button class="btn text sm" data-r="' + i + '" data-a="' + j + '">' + a[0] + '</button>';
          }).join('') + '</td></tr>';
        }).join('') : '<tr><td colspan="9" class="mt">موردی پیدا نشد.</td></tr>');
      el._rows = rows;
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (!b) return; var r = el._rows[b.dataset.r]; c.acts(r)[b.dataset.a][1](r, draw); });
    el.addEventListener('change', function (e) { if (e.target.name === 'fc') { st.f = e.target.value; draw(); } if (e.target.name === 'fc2') { st.f2 = e.target.value; draw(); } });
    $('input[type=search]', el).addEventListener('input', function (e) { st.q = e.target.value.trim(); draw(); });
    draw(); return draw;
  };

  /* shell: navigation drawer + top app bar around #main */
  document.addEventListener('DOMContentLoaded', function () {
    var m = $('#main'), key = location.pathname.split('/').pop();
    if (!m) return;
    var nav = '<aside class="a-nav" id="anav" aria-label="منوی مدیریت"><a class="logo" href="admin-dashboard.html"><span class="logo-mark">خ</span><span>پنل <em>مدیریت</em></span></a>' +
      A.S.map(function (s) { return '<a href="' + s[0] + '"' + (s[0] === key || (key === 'admin-sell-request.html' && s[0] === 'admin-sell-requests.html') || (key === 'admin-listing-edit.html' && s[0] === 'admin-listings.html') || (key === 'admin-article-edit.html' && s[0] === 'admin-articles.html') ? ' aria-current="page"' : '') + '>' + ic(s[2]) + s[1] + '</a>'; }).join('') +
      '<div class="sp"></div><a href="index.html">' + ic('arrow') + 'مشاهده‌ی سایت</a><a href="admin-login.html" onclick="try{sessionStorage.removeItem(\'kha_admin\')}catch(e){}">' + ic('logout') + 'خروج</a></aside>';
    var top = '<header class="a-top"><button class="icon-btn a-menu" id="amenu" aria-label="باز کردن منو">' + ic('menu') + '</button><h1>' + document.body.dataset.title + '</h1><button class="icon-btn" aria-label="اعلان‌ها">' + ic('bell') + '<span class="badge">۳</span></button><span class="avatar" title="مدیر سیستم">م</span></header>';
    var sh = document.createElement('div'); sh.className = 'a-shell';
    sh.innerHTML = nav + '<div class="a-col">' + top + '</div><div class="scrim" id="ascrim"></div>';
    m.parentNode.insertBefore(sh, m); $('.a-col', sh).appendChild(m);
    $('#amenu', sh).addEventListener('click', function () { sh.classList.add('open'); });
    $('#ascrim', sh).addEventListener('click', function () { sh.classList.remove('open'); });
  });
})();
