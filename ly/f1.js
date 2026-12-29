/* Stores: six small films. Each one proves a claim with the demo shop هيل. */
(function () {
  'use strict';
  var D = document, ED = window.ED, fx = ED.fx, Film = ED.Film, cl = ED.cl, lerp = ED.lerp, $ = fx.$, $$ = fx.$$, box = fx.box, U = fx.U, N = fx.N, mq = fx.mq, RM = fx.RM, SP = fx.SP;

  /* 1 — describe it, watch it being built */
  (function () {
    var c = $('#f-build'); if (!c) return;
    var p = $('.bp--h', c), ask = $('.ask', c), ap = $('p', ask), pub = $('.pub', c), bl = $('.bl', c), clr = $$('.clr button', c), tiles = $$('.hs__g div', c), lv = $('.bl__lv', c), vn = $('.bl__lv b', c), mk = D.createElement('i'), vt = 0;
    mk.className = 'mk'; bl.appendChild(mk);
    ap.innerHTML = ap.textContent.trim().split(/\s+/).map(function (w) { return '<span>' + w + '</span>'; }).join(' '); var words = $$('span', ap);
    function mark(n) { if (!n) { mk.classList.remove('on'); return; } var a = box(bl), b = box(n), x0 = Math.max(a.left + 6, b.left), y0 = Math.max(a.top + 6, b.top), x1 = Math.min(a.right - 6, b.right), y1 = Math.min(a.bottom - 6, b.bottom); mk.style.left = (x0 - a.left) + 'px'; mk.style.top = (y0 - a.top) + 'px'; mk.style.width = (x1 - x0) + 'px'; mk.style.height = (y1 - y0) + 'px'; mk.classList.add('on'); }
    function tone(k) { p.dataset.pal = k; clr.forEach(function (b) { b.classList.toggle('is', b.dataset.p === String(k)); }); }
    /* published: light passes over the page, visitors arrive, then the first order */
    function live(on) { clearTimeout(vt); pub.classList.toggle('ok', on); lv.classList.toggle('on', on); vn.textContent = on && RM ? '3' : '1'; if (on && !RM) { fx.sheen(p); vt = setTimeout(function () { vn.textContent = '2'; fx.pop(vn, 1.5); vt = setTimeout(function () { vn.textContent = '3'; fx.pop(vn, 1.5); }, 650); }, 650); } }
    var F = Film(c, async function (f) {
      f.say('يقرأ الطلب'); for (var i = 0; i < words.length; i++) { words[i].classList.add('rd'); await f.w(50); } await f.w(380);
      ask.classList.add('go'); await f.w(360); c.classList.add('zoom'); await f.w(1350);
      f.say('يختار الصورة'); mark($('.hs__h', c)); await f.cur($('.hs__h', c), 'Lyder', -.22, .12); p.classList.add('b1'); await f.w(1500);
      f.say('يكتب الاسم'); mark($('.hs__w', c)); await f.cur($('.hs__w', c), 'Lyder', .2, -.12); p.classList.add('b2'); await f.w(1150);
      mark($('.hs__c', c)); await f.cur($('.hs__c', c), 'Lyder', -.1, .2); p.classList.add('b3'); await f.w(1100); mark(null);
      f.say('يضيف المنتجات'); c.classList.add('scr'); await f.w(1300); for (i = 0; i < 4; i++) { f.cur(tiles[i], 'Lyder', 0, -.1); await f.w(320); tiles[i].classList.add('in'); } await f.w(1000);
      c.classList.remove('scr'); f.say('يجرّب الألوان'); await f.w(1200); for (var k of [2, 3, 1]) { await f.cur(clr[k - 1], 'Lyder'); await f.hit(clr[k - 1]); tone(k); await f.w(950); }
      f.say('جاهز للنشر'); f.name('أنت'); await f.cur(pub); await f.hit(pub); f.say('المتجر يعمل', false); live(true); await f.w(3600);
    }, function () { c.classList.remove('zoom', 'scr'); ask.classList.remove('go'); p.classList.remove('b1', 'b2', 'b3'); tiles.forEach(function (t) { t.classList.remove('in'); }); words.forEach(function (w) { w.classList.remove('rd'); }); mark(null); tone(1); live(false); var s = $('.say', c); s.textContent = 'مسودة'; s.classList.remove('go'); }, { hold: 3800, th: .5 });
    clr.forEach(function (b) { b.addEventListener('click', function () { tone(b.dataset.p); F.keep(); }); }); pub.addEventListener('click', function () { if (!c.classList.contains('zoom')) return; live(!pub.classList.contains('ok')); F.keep(); });
    if (RM) { c.classList.add('zoom'); ask.classList.add('go'); p.classList.add('b1', 'b2', 'b3'); tiles.forEach(function (t) { t.classList.add('in'); }); live(true); }
  })();

  /* 2 — five switches complete a real checkout, then the first order comes in */
  (function () {
    var c = $('#f-open'); if (!c) return;
    var li = $$('.sws li', c), R = {}, tot = $('.co__t b', c), vat = $('.vat', c), ins = $('.ins', c), pay = $('.co__b', c), ok = $('.co__ok', c), dom = $('.co__u', c), badge = $('.co__s', c), em = $('.pw em', c), bt = $('.pw b', c), on = [0, 0, 0, 0, 0], T = 349, tk = 0;
    $$('.co__r', c).forEach(function (r) { R[r.dataset.k] = r; });
    function draw() { var t = 349 + (on[2] ? 25 : 0), n = on[0] + on[1] + on[2] + on[3] + on[4], all = n === 5; if (t !== T) { fx.count(tot, T, t, 520); fx.pop(tot, 1.14); T = t; } else { tot._c = (tot._c || 0) + 1; tot.textContent = N(t); }
      vat.textContent = (t * 15 / 115).toFixed(2); ins.textContent = (t / 4).toFixed(2); [0, 1, 2, 3].forEach(function (k) { R[k].classList.toggle('on', !!on[k]); }); dom.classList.toggle('on', !!on[4]);
      pay.classList.toggle('on', !!on[0]); pay.classList.toggle('go', all); pay.firstChild.textContent = on[0] ? 'ادفع ' + N(t) + ' ريال' : 'الدفع غير مفعّل'; badge.textContent = all ? 'يستقبل الطلبات' : 'تجريبي'; badge.classList.toggle('on', all); em.textContent = n + ' من 5'; bt.textContent = all ? 'جاهز للبيع' : 'شغّل الكل'; }
    function set(i, v) { on[i] = v ? 1 : 0; li[i].classList.toggle('on', !!v); $('button', li[i]).setAttribute('aria-checked', !!v); draw(); if (v) fx.sheen(i === 4 ? dom : i === 0 ? pay : $('div', R[i])); }
    function order() { if (!pay.classList.contains('go') || ok.classList.contains('on')) return; $('span', ok).textContent = 'أول طلب لمتجرك · ' + N(T) + ' ريال'; ok.classList.add('on'); setTimeout(function () { if (ok.classList.contains('on')) fx.glint($('svg', ok), { c: '#7CF0B0', r: 4.5 }); }, 560); clearTimeout(tk); tk = setTimeout(function () { ok.classList.remove('on'); }, 3800); }
    var F = Film(c, async function (f, auto) {
      for (var i = 0; i < 5; i++) { if (on[i]) continue; if (auto) { await f.cur($('button', li[i])); await f.hit(); } else await f.w(i ? 240 : 40); set(i, 1); await f.w(auto ? 460 : 200); }
      await f.w(520); if (auto) { f.name('عميلك'); await f.cur(pay); await f.hit(pay); } order(); await f.w(3200);
    }, function () { clearTimeout(tk); ok.classList.remove('on'); on = RM ? [1, 1, 1, 1, 1] : [0, 0, 0, 0, 0]; li.forEach(function (l, i) { l.classList.toggle('on', !!on[i]); $('button', l).setAttribute('aria-checked', !!on[i]); }); T = 349 + (on[2] ? 25 : 0); draw(); }, { hold: 1200 });
    li.forEach(function (l, i) { $('button', l).addEventListener('click', function () { if (F.busy()) return; F.keep(); set(i, !on[i]); }); }); pay.addEventListener('click', function () { if (!F.busy()) { F.keep(); order(); } });
  })();

  /* 3 — a product page: the colour changes the whole room, the pot flies into the bag */
  (function () {
    var c = $('#f-pdp'); if (!c) return;
    var bg = $$('.pd__bg', c), im = $$('.pd__st img', c), sw = $$('.pd__w button', c), nm = $('.pd__n', c), st = $('.pd__k', c), add = $('.pd__a', c), bag = $('.pd__bag', c), bn = $('b', bag), fr = $('.pd__f', c), ft = $('span', fr), tl = $('.cd__t', c), V = [['بنّي محروق', 'متوفر 12'], ['زعفراني', 'آخر 3 حبات'], ['أخضر سدر', 'متوفر 8']], v = -1, n = 0, tk = 0;
    function pick(k, from) { if (k === v) return; var b = bg[k], r = box(c), o = from && !RM ? fx.ctr(from) : null, at = o ? (o.x - r.left).toFixed(0) + 'px ' + (o.y - r.top).toFixed(0) + 'px' : '70% 80%'; c.insertBefore(b, tl);
      if (o) { b.style.transition = 'none'; b.style.clipPath = 'circle(0 at ' + at + ')'; void b.offsetWidth; b.style.transition = 'clip-path .85s cubic-bezier(.6,0,.2,1)'; } b.style.clipPath = 'circle(150% at ' + at + ')';
      v = k; c.dataset.v = k + 1; im.forEach(function (x, i) { x.classList.toggle('is', i === k); }); sw.forEach(function (x, i) { x.classList.toggle('is', i === k); x.setAttribute('aria-checked', i === k); }); nm.textContent = V[k][0]; st.textContent = V[k][1]; }
    function addIt() { if (add.classList.contains('ok')) return; var cur = im[v], g = fx.pic(cur.src, '0'); g.style.boxShadow = 'none'; g.style.objectFit = 'contain'; add.classList.add('ok');
      fx.fly(g, cur, bag, { lift: 5, rot: -26, ms: 840, fade: 1 }).then(function () { n = Math.min(9, n + 1); bn.textContent = n; bag.classList.add('has'); fx.pop(bag, 1.28); fr.classList.add('on'); ft.textContent = 'في سلتك ' + N(349 * n) + ' ريال · توصيلك مجاني'; });
      clearTimeout(tk); tk = setTimeout(function () { add.classList.remove('ok'); }, 2400); }
    var F = Film(c, async function (f, auto) { if (auto) { for (var k of [1, 2]) { await f.cur(sw[k]); await f.hit(sw[k]); pick(k, sw[k]); await f.w(1600); } f.name('عميلك'); await f.cur(add); await f.hit(add); } addIt(); await f.w(2800); },
      function () { clearTimeout(tk); n = 0; bn.textContent = '0'; bag.classList.remove('has'); fr.classList.remove('on'); ft.textContent = 'التوصيل مجاني فوق 299 ريال'; add.classList.remove('ok'); pick(0); }, { own: 1, hold: 2000 });
    sw.forEach(function (x, i) { x.addEventListener('click', function () { if (F.busy()) return; F.keep(); pick(i, x); }); }); add.addEventListener('click', function () { if (F.busy()) return; F.keep(); addIt(); });
  })();

  /* 4 — the chosen message leaves the list and lands on a live screen on the glass phone */
  (function () {
    var c = $('#f-push'); if (!c) return;
    var gp = $('.gp', c), s = $('.gp__s', c), ap = $('.ap', c), no = $('.ap__n', c), ms = $$('.msg button', c), em = $('.pw em', c), k = 0, Q = [[534, 296], [971, 294], [1436, 1608], [950, 1692]];
    function fit() { var r = gp.offsetWidth / 2848; s.style.transform = fx.homog(430, 960, Q.map(function (p) { return [p[0] * r, p[1] * r]; })); } fit(); new ResizeObserver(fit).observe(gp);
    function quad(u, v) { var r = gp.offsetWidth / 2848, g = box(gp), a = (1 - u) * (1 - v), b = u * (1 - v), d = u * v, e = (1 - u) * v; return { x: g.left + (a * Q[0][0] + b * Q[1][0] + d * Q[2][0] + e * Q[3][0]) * r, y: g.top + (a * Q[0][1] + b * Q[1][1] + d * Q[2][1] + e * Q[3][1]) * r }; }
    function pick(i) { k = i; ms.forEach(function (m, n) { m.classList.toggle('is', n === i); m.setAttribute('aria-checked', n === i); m.classList.remove('sent', 'done'); }); }
    var F = Film(c, async function (f, auto) {
      if (auto && c._n) pick((k + 1) % 3); c._n = 1; var m = ms[k], t = $('b', m).textContent, d = $('span', m).textContent, card = D.createElement('div'), A = quad(.05, .055), B = quad(.95, .055);
      card.className = 'nfy'; card.innerHTML = '<i>هيل</i><div><b></b><span></span></div>'; $('b', card).textContent = t; $('span', card).textContent = d; $('b', no).textContent = t; $('span', no).textContent = d; m.classList.add('sent');
      await fx.fly(card, m, { left: A.x, top: A.y, width: B.x - A.x, height: 10 }, { lift: 4, rot: 8, ms: 700, fade: 1 });
      ap.classList.add('ring'); gp.classList.add('nd'); setTimeout(function () { gp.classList.remove('nd'); }, 100); f.count(em, 0, 2650, 1300, function (n) { return 'وصل إلى ' + N(n); }); await f.w(1500); m.classList.remove('sent'); m.classList.add('done');
      if (k === 0) { await f.w(300); ap.classList.add('open'); await f.w(2200); } else await f.w(1200);
    }, function () { ap.classList.remove('ring', 'open'); gp.classList.remove('nd'); em.textContent = '2,650 جوالاً'; ms.forEach(function (m) { m.classList.remove('sent', 'done'); }); });
    ms.forEach(function (m, i) { m.addEventListener('click', function () { if (F.busy()) return; F.stop(); pick(i); F.arm(6000); }); }); if (RM) ap.classList.add('open');
  })();

  /* 5 — one page on every screen: drag the edge, the layout rearranges itself */
  (function () {
    var c = $('#f-size'); if (!c) return;
    var rz = $('.rz', c), hd = $('.rz__d', c), lb = $('.rz__lb b', c), ln = $('.rz__lb span', c), fl = $$('[data-f]', c), w = 43, b = 'd', MIN = 14.6, MAX = 43, s = null, moved = false;
    function lim() { MAX = mq.matches ? 20.6 : 43; MIN = mq.matches ? 9.6 : 14.6; }
    function set(v, quiet) { w = cl(v, MIN, MAX); rz.style.setProperty('--w', w.toFixed(2)); var q = (w - MIN) / (MAX - MIN), nb = q > .6 ? 'd' : q > .24 ? 't' : 'm', px = Math.round(390 + q * 890); lb.textContent = px; hd.setAttribute('aria-valuenow', px);
      if (nb !== b) { var play = quiet || RM ? null : fx.flip(fl); b = nb; rz.dataset.b = b; ln.textContent = { d: 'كمبيوتر', t: 'تابلت', m: 'جوال' }[b]; if (play) play(); } }
    var F = Film(c, async function (f) {
      var y = function () { var h = box(hd), a = box(c); return h.top + h.height / 2 - a.top; }, X = function (v) { return box(rz).right - box(c).left - (v + 1) * U(); }, mid = lerp(MIN, MAX, .44);
      f.name('اسحب'); await f.to(X(w), y()); f.grab(true); hd.classList.add('dr'); await f.w(220);
      await f.to(X(MIN), y(), 2200, function (e) { set(lerp(MAX, MIN, e)); }, true); await f.w(1300);
      await f.to(X(mid), y(), 1000, function (e) { set(lerp(MIN, mid, e)); }, true); await f.w(1000);
      await f.to(X(MAX), y(), 1150, function (e) { set(lerp(mid, MAX, e)); }, true); f.grab(false); hd.classList.remove('dr'); await f.w(500);
    }, function () { lim(); hd.classList.remove('dr'); set(RM ? MIN : MAX, 1); }, { own: 1, hold: 1400, again: 4600 });
    hd.addEventListener('pointerdown', function (e) { s = { x: e.clientX, w: w }; moved = false; hd.setPointerCapture(e.pointerId); });
    hd.addEventListener('pointermove', function (e) { if (!s) return; if (!moved) { if (Math.abs(e.clientX - s.x) < 4) return; moved = true; var w0 = w; F.stop(); F.keep(); set(w0, 1); s.w = w0; hd.classList.add('dr'); } set(s.w - (e.clientX - s.x) / U()); });
    ['pointerup', 'pointercancel'].forEach(function (n) { hd.addEventListener(n, function () { s = null; hd.classList.remove('dr'); }); });
    hd.addEventListener('click', function () { if (moved || F.busy() || RM) return; F.stop(); F.start(); });
    hd.addEventListener('keydown', function (e) { var d = { ArrowLeft: 1.6, ArrowRight: -1.6 }[e.key]; if (!d) return; e.preventDefault(); if (F.busy()) return; var w0 = w; F.stop(); F.keep(); set(w0, 1); set(w0 + d); });
    mq.addEventListener('change', function () { lim(); set(MAX, 1); });
  })();

  /* 6 — the desk: drag an order to its stage, or let the team run the day */
  (function () {
    var c = $('#f-desk'); if (!c) return;
    var col = $$('.kb section', c), tst = $('.tst', c), kp = $('.kpi b', c), em = $('.pw em', c), el = [], tt = 0, paid = 408,
      O = [[2, 'فناجين رمل', 'نورة · الرياض', 0, 129], [1, 'دلة نجد', 'خالد · جدة', 0, 349], [4, 'قهوة الصباح × 2', 'ريم · الدمام', 0, 116], [8, 'شمعة عود', 'سارة · الرياض', 1, 89], [6, 'صينية الضيافة', 'عبدالعزيز · أبها', 1, 159], [5, 'تمر سكري', 'هند · بريدة', 2, 95], [7, 'ترمس المجلس', 'فيصل · المدينة', 3, 219], [3, 'مبخرة سِدر', 'منى · الخبر', 3, 189]],
      T = ['رجع الطلب إلى الجديد', 'بدأ الفريق بالتجهيز', 'وصلت العميل رسالة: طلبك خرج', 'وصلت العميل رسالة: وصل طلبك'];
    O.forEach(function (o) { var e = D.createElement('div'); e.className = 'kbo'; e.innerHTML = '<img src="ly/h' + o[0] + '.webp" alt=""><b>' + o[1] + '</b><span>' + o[2] + '</span><em>' + o[4] + '</em><u>' + fx.SVG('ok') + '</u>'; e._c = e._0 = o[3]; e._p = o[4]; $('div', col[o[3]]).appendChild(e); el.push(e); });
    function tidy(quiet) { var sum = 0; col.forEach(function (s, i) { var k = $$('.kbo', s), h = $('h5 b', s); if (h.textContent !== String(k.length)) { h.textContent = k.length; if (!quiet) fx.pop(h, 1.35); } k.forEach(function (x, n) { x.style.display = n > (mq.matches ? 3 : 4) ? 'none' : ''; if (i === 3) sum += x._p; }); }); if (sum !== paid) { if (quiet) { kp._c = (kp._c || 0) + 1; kp.textContent = N(sum); } else fx.count(kp, paid, sum, 600); paid = sum; } }
    function move(list) { var play = fx.flip(el); list.forEach(function (m) { var e = m[0]; e.style.transform = ''; e.classList.remove('dr'); e._c = m[1]; $('div', col[m[1]]).prepend(e); e.style.zIndex = 5; setTimeout(function () { e.style.zIndex = ''; }, 800); }); tidy(); play(); }
    function toast(t) { tst.textContent = t; tst.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { tst.classList.remove('on'); }, 2200); }
    var F = Film(c, async function (f) {
      for (var w = 0; w < 3; w++) { var L = el.filter(function (e) { return e._c < 3; }).sort(function (a, b) { return b._c - a._c; }); if (!L.length) break; for (var i = 0; i < L.length; i++) { move([[L[i], L[i]._c + 1]]); await f.w(150); } await f.w(560); toast(['كل الجديد صار يُجهّز', 'خرجت الشحنات مع المندوب', 'وصلت كل الطلبات، وكل عميل عنده رسالة'][w]); await f.w(1000); }
      em.textContent = 'كلها وصلت'; fx.sheen(col[3], 1); await f.w(900);
    }, function () { em.textContent = '6 طلبات'; tst.classList.remove('on'); col.forEach(function (s) { s.classList.remove('ov'); }); el.slice().reverse().forEach(function (e) { e.style.transform = ''; e.classList.remove('dr'); e._c = e._0; $('div', col[e._0]).prepend(e); }); tidy(1); },
    { hold: 3600, th: .35, /* before pressing: show that a card can be dragged */ pre: async function (f) { var e = el.filter(function (x) { return x._c === 0; })[0]; if (!e) return; f.name('اسحب'); await f.cur(e); f.grab(true); e.classList.add('dr'); await f.w(180); var a = box(e), b = box(col[1]), cb = box(c), dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = 2.4 * U(), x0 = a.left + a.width / 2 - cb.left, y0 = a.top + a.height / 2 - cb.top;
        await f.to(x0 + dx, y0 + dy, 950, function (t) { e.style.transform = 'translate(' + (dx * t).toFixed(1) + 'px,' + (dy * t).toFixed(1) + 'px)'; col[1].classList.toggle('ov', t > .55); }, true); f.grab(false); col[1].classList.remove('ov'); move([[e, 1]]); toast(T[1]); await f.w(1300); f.name('Lyder'); } });
    el.forEach(function (e) { var s = null; function at(v) { var r = -1; col.forEach(function (k, i) { var b = box(k); if (v.clientX > b.left && v.clientX < b.right && v.clientY > b.top && v.clientY < b.bottom) r = i; }); return r; }
      e.addEventListener('pointerdown', function (v) { if (v.button || F.busy()) return; F.keep(); s = { x: v.clientX, y: v.clientY, to: -1 }; e.setPointerCapture(v.pointerId); });
      e.addEventListener('pointermove', function (v) { if (!s) return; e.classList.add('dr'); e.style.transform = 'translate(' + (v.clientX - s.x) + 'px,' + (v.clientY - s.y) + 'px)'; s.to = at(v); col.forEach(function (k, i) { k.classList.toggle('ov', i === s.to); }); });
      function end() { if (!s) return; var t = s.to; s = null; col.forEach(function (k) { k.classList.remove('ov'); }); var ch = t >= 0 && t !== e._c; move([[e, ch ? t : e._c]]); if (ch) toast(T[t]); } e.addEventListener('pointerup', end); e.addEventListener('pointercancel', end); });
  })();
})();
