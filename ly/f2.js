/* Marketing: the voice, one photo in three sizes, found first, the funnel. */
(function () {
  'use strict';
  var D = document, ED = window.ED, fx = ED.fx, Film = ED.Film, cl = ED.cl, lerp = ED.lerp, $ = fx.$, $$ = fx.$$, box = fx.box, U = fx.U, N = fx.N, mq = fx.mq, RM = fx.RM, SP = fx.SP;

  /* the megaphone: every shout is a wave; words, numbers and reactions answer when it reaches them */
  (function () {
    var c = $('#f-mega'); if (!c) return;
    var em = $('.pw em', c), fl = $('.fx', c), mg = $('.mg', c), wv = $('.wv', c), wd = $$('.wd', c), nb = $$('.nums b'), IC = ['heart', 'eye', 'bag', 'user', 'share', 'star'], n = 0;
    function shout() {
      var u = U(), M = mq.matches, o = fx.ctr(wv), i;
      mg.animate([{ transform: 'rotate(-3deg) translateX(-.8%) scale(1.016)' }, { transform: 'none' }], { duration: SP.pop.ms, easing: SP.pop.e });
      for (i = 0; i < 3; i++) (function (i) { var r = D.createElement('i'); r.className = 'rn'; wv.appendChild(r); r.animate([{ opacity: 0, transform: 'rotate(-3deg) scale(.7)' }, { opacity: 1, offset: .1 }, { opacity: 0, transform: 'translate(' + (M ? 13 : 62) * u + 'px,' + (M ? -1 : -4) * u + 'px) rotate(-3deg) scale(' + (M ? 1.7 : 1.9) + ')' }], { duration: M ? 1100 : 1250, delay: i * 120, easing: 'cubic-bezier(.2,.5,.6,1)', fill: 'both' }).finished.then(function () { r.remove(); }, function () { r.remove(); }); })(i);
      wd.forEach(function (w) { var p = fx.ctr(w), d = M ? 240 + Math.random() * 140 : Math.max(0, (p.x - o.x) / u / 62 * 900); w.animate([{ transform: 'translate(' + .9 * u + 'px,' + -.5 * u + 'px) skewX(-7deg) scale(1.07)' }, { transform: 'none' }], { duration: SP.pop.ms, easing: SP.pop.e, delay: d }); });
      nb.forEach(function (w, k) { w.animate([{ transform: 'translateY(' + -1.2 * u + 'px) scale(1.06)' }, { transform: 'none' }], { duration: SP.pop.ms, easing: SP.pop.e, delay: 460 + (2 - k) * 110 }); });
      for (i = 0; i < (M ? 2 : 4); i++) (function (i) { var up = (n + i) % 2 === 0, order = !M && i === 3 - n % 2, s = D.createElement(order ? 'div' : 'b'), dx = (M ? 3 + Math.random() * 7 : 9 + (i * 15 + n * 7) % 46) * u, dy = (M ? (up ? -7 : 9.5) : (up ? -15 - Math.random() * 2.5 : 23 + Math.random() * 5)) * u;
        if (order) { s.className = 'or'; s.innerHTML = '<img src="ly/h' + (1 + (n * 3) % 8) + '.webp" alt="">طلب جديد'; } else { s.className = 'rb' + ((n + i) % 3 ? '' : ' c'); s.innerHTML = fx.SVG(IC[(n * 4 + i) % IC.length]); }
        fl.appendChild(s); s.animate([{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 0 }, { transform: 'translate(-50%,-50%) translate(' + dx * .12 + 'px,' + dy * .78 + 'px) scale(1)', opacity: 1, offset: .24 }, { opacity: 1, offset: .74 }, { transform: 'translate(-50%,-50%) translate(' + dx + 'px,' + dy + 'px) rotate(' + (Math.random() * 14 - 7) + 'deg) scale(1)', opacity: 0 }], { duration: 2300, delay: i * 120, easing: 'cubic-bezier(.12,.75,.35,1)', fill: 'both' }).finished.then(function () { s.remove(); }, function () { s.remove(); }); })(i);
      n++;
    }
    Film(c, async function (f) { c.classList.add('loud'); f.count(em, 0, 48200, 3300, function (v) { return 'وصل إلى ' + N(v); }); for (var i = 0; i < 4; i++) { shout(); await f.w(840); } await f.w(700); c.classList.remove('loud'); await f.w(300); }, function () { c.classList.remove('loud'); em.textContent = 'إعلان دلة نجد'; }, { hold: 3000, again: 7000 });
  })();

  /* one photograph: three crops are marked on it, lift off, and each gets the words of its platform */
  (function () {
    var c = $('#f-tri'); if (!c) return;
    var t = $('.tr', c), m = $('.tr__m', c), E = $$('.tr__f', c), P = $$('.tr__f p', c), L = ['قهوتك الليلة؟ توصلك قبل العشاء.', 'أول صبّة، وتعرف الفرق.', 'الضيافة تبدأ من الفنجان.'];
    function at(e) { var cs = getComputedStyle(e), cx = +cs.getPropertyValue('--cx'), cy = +cs.getPropertyValue('--cy'), cw = +cs.getPropertyValue('--cw'); return 'translate(' + (m.offsetLeft + cx * m.offsetWidth - e.offsetLeft).toFixed(1) + 'px,' + (m.offsetTop + cy * m.offsetHeight - e.offsetTop).toFixed(1) + 'px) scale(' + (cw * m.offsetWidth / e.offsetWidth).toFixed(4) + ')'; }
    function home() { E.forEach(function (e) { e.getAnimations().forEach(function (a) { a.cancel(); }); e.classList.remove('on', 'out'); e.style.transform = at(e); }); }
    var F = Film(c, async function (f) {
      home(); f.say('يحدّد مقاس كل منصّة'); for (var i of [2, 0, 1]) { E[i].classList.add('on'); await f.w(460); } await f.w(500);
      f.say('يقصّ الصورة'); t.classList.add('cut'); await f.w(520);
      E.forEach(function (e, k) { var from = e.style.transform; e.style.transform = 'none'; e.classList.add('out'); e.animate([{ transform: from }, { transform: 'none' }], { duration: SP.soft.ms, easing: SP.soft.e, delay: k * 110, fill: 'backwards' }); });
      await f.w(520); t.classList.add('did'); await f.w(650); f.say('يكتب بكلام كل منصّة'); await Promise.all(P.map(function (x, k) { return f.w(k * 240).then(function () { return f.type(x, L[k], 40); }); }));
      f.say('3 نسخ جاهزة', false); E.forEach(function (e, k) { setTimeout(function () { fx.sheen(e); }, k * 130); }); await f.w(1400);
    }, function () { t.classList.remove('cut', 'did'); P.forEach(function (x) { x.textContent = ''; }); if (RM) { t.classList.add('cut', 'did'); E.forEach(function (e, k) { e.classList.add('on', 'out'); e.style.transform = 'none'; P[k].textContent = L[k]; }); } else home(); var s = $('.say', c); s.textContent = 'صورة واحدة'; s.classList.remove('go'); }, { hold: 3600 });
    new ResizeObserver(function () { if (!F.busy() && !RM) home(); }).observe(t);
  })();

  /* a misspelled search still finds the shop; three good reasons lift it to the top */
  (function () {
    var c = $('#f-rank'); if (!c) return;
    var q = $('.sr__q span', c), d = $('.sr__d', c), li = $$('.sr__r li', c), me = li[3], lv = $$('.lv button', c), rk = $('.rk', c), dg = $('.rk__n i', c), up = $('.rk em', c), T = 'دله قهوه سعوديه', last = 3;
    function rank(quiet) { var k = 3 - lv.filter(function (b) { return b.classList.contains('on'); }).length, i = 0; for (var n = 0; n < 4; n++) { if (n === k) me.style.setProperty('--n', n); else { li[i].style.setProperty('--n', n); li[i].classList.toggle('dn', n > k); i++; } }
      dg.style.setProperty('--i', 3 - k); rk.classList.toggle('top', k === 0); me.classList.toggle('top', k === 0); up.classList.toggle('on', k < 3); if (k < 3) up.lastChild.textContent = 'صعد ' + ['3 مراتب', 'مرتبتين', 'مرتبة'][k];
      if (!quiet && k < last) { fx.sheen(me, k !== 0); if (k === 0) fx.glint(dg.parentNode, { c: '#0164F8', r: 5 }); } last = k; }
    var F = Film(c, async function (f, auto) { q.textContent = ''; q.className = ''; d.classList.remove('on'); await f.type(q, T, 62); q.className = 'bad'; await f.w(420); d.classList.add('on'); await f.w(560);
      for (var i = 0; i < 3; i++) { if (lv[i].classList.contains('on')) continue; if (auto) { await f.cur(lv[i]); await f.hit(lv[i]); } lv[i].classList.add('on'); rank(); await f.w(1000); } await f.w(600);
    }, function () { q.textContent = T; q.className = 'bad'; d.classList.add('on'); lv.forEach(function (b) { b.classList.toggle('on', RM); }); last = 3; rank(1); }, { own: 1, hold: 3800 });
    lv.forEach(function (b) { b.addEventListener('click', function () { if (F.busy()) return; F.keep(); b.classList.toggle('on'); rank(); }); });
  })();

  /* 7 — the funnel is really poured; the ones who left can be called back */
  (function () {
    var c = $('#f-fun'); if (!c) return; var cv = $('canvas', c), x = cv.getContext('2d'), P = [], W = 0, Hh = 0, R = 1, on = false, raf = 0, T = 0, sold = $('.fu__n', c), call = false, lf = $$('.fl b', c), Y = [.338, .51, .682, .854], WD = [.3, .17, .085, .036];
    function size() { var b = box(c); R = Math.min(2, devicePixelRatio || 1); W = b.width; Hh = b.height; cv.width = W * R; cv.height = Hh * R; } size(); new ResizeObserver(size).observe(c);
    var cx = function () { return W * (mq.matches ? .66 : .56); }, hw = function (y) { var M = mq.matches ? 1.02 : 1, i = 0; while (i < 2 && y > Y[i + 1]) i++; var t = cl((y - Y[i]) / (Y[i + 1] - Y[i]), -1, 1.4), s = t * t * (3 - 2 * t); if (t < 0) s = t; return Math.max(.02, lerp(WD[i], WD[i + 1], s)) * W * M; };
    function add() { var r = Math.random(), f = r < .5 ? 1 : r < .76 ? 2 : r < .91 ? 3 : 4; P.push({ l: Math.random() * 1.8 - .9, y: .2 + Math.random() * .03, v: .075 + Math.random() * .05, f: f, s: Math.random() < .5 ? -1 : 1, st: 0, t: 0, r: 2.2 + Math.random() * 1.8 }); }
    function frame(now) { raf = 0; if (!on) return; var dt = Math.min(.05, (now - T) / 1000 || 0); T = now; if (P.length < (mq.matches ? 150 : 260) && Math.random() < dt * 26) add(); x.setTransform(R, 0, 0, R, 0, 0); x.clearRect(0, 0, W, Hh); var k = cx(), g = x.createLinearGradient(0, Hh * .2, 0, Hh * .9); g.addColorStop(0, 'rgba(1,100,248,.05)'); g.addColorStop(1, 'rgba(8,221,251,.34)'); x.beginPath(); for (var y = 0; y <= 34; y++) x.lineTo(k - hw(.22 + y * .02), (.22 + y * .02) * Hh); for (y = 34; y >= 0; y--) x.lineTo(k + hw(.22 + y * .02), (.22 + y * .02) * Hh); x.closePath(); x.fillStyle = g; x.fill(); x.strokeStyle = 'rgba(255,255,255,.16)'; x.lineWidth = 1; Y.forEach(function (q) { x.beginPath(); x.ellipse(k, q * Hh, hw(q), hw(q) * .12 + 2, 0, 0, 6.3); x.stroke(); });
      P = P.filter(function (p) { if (p.st === 0) { p.y += p.v * dt * (1 + p.y); if (p.f < 4 && p.y > lerp(Y[p.f - 1], Y[p.f], .72)) { p.st = 1; p.t = 0; p.x0 = k + p.l * hw(p.y); p.y0 = p.y * Hh; p.x1 = k + p.s * (hw(Y[p.f - 1]) + W * (mq.matches ? .02 + Math.random() * .05 : .025 + Math.random() * .06)); if (mq.matches && p.s < 0) { p.s = 1; p.x1 = k + hw(Y[p.f - 1]) + W * Math.random() * .06; } p.y1 = p.y0 + Hh * (.02 + Math.random() * .07); } if (p.y > .93) { if (p.b) p.hit && p.hit(); return false; } var X = k + p.l * hw(p.y) * .92; x.globalAlpha = 1; x.fillStyle = p.b ? '#F4A51C' : p.y > Y[2] ? '#08DDFB' : p.y > Y[1] ? '#5aa9ff' : '#3f6fe0'; x.beginPath(); x.arc(X, p.y * Hh, p.r * (p.b ? 1.5 : 1), 0, 6.3); x.fill(); return true; }
        if (p.st === 1) { p.t += dt * 1.1; var e = cl(p.t), q = 1 - (1 - e) * (1 - e); x.globalAlpha = Math.max(0, p.t < 5 ? .55 : .55 - (p.t - 5) * .3); x.fillStyle = '#6f7fa8'; p.X = lerp(p.x0, p.x1, q) + Math.sin(now / 900 + p.l * 9) * 2; p.Yy = lerp(p.y0, p.y1, q * q); x.beginPath(); x.arc(p.X, p.Yy, p.r, 0, 6.3); x.fill(); return p.t < 6.8; }
        p.t += dt * .95; var z = cl(p.t), w = 1 - z, tx = k + p.l * hw(Y[1]) * .8, ty = Y[1] * Hh, mx = k + p.s * W * .33, my = Hh * .12; x.globalAlpha = 1; x.fillStyle = '#F4A51C'; x.beginPath(); x.arc(w * w * p.X + 2 * w * z * mx + z * z * tx, w * w * p.Yy + 2 * w * z * my + z * z * ty, p.r * 1.6, 0, 6.3); x.fill(); if (z >= 1) { p.st = 0; p.y = Y[1]; p.f = 4; p.v = .13; p.b = 1; } return true; }); x.globalAlpha = 1; raf = requestAnimationFrame(frame); }
    new IntersectionObserver(function (es) { on = es[es.length - 1].isIntersecting && !RM; if (on && !raf) { T = performance.now(); raf = requestAnimationFrame(frame); } }, { threshold: .05 }).observe(c); for (var i = 0; i < 70; i++) { add(); P[P.length - 1].y = .2 + Math.random() * .5; P[P.length - 1].f = Math.max(P[P.length - 1].f, 3); }
    Film(c, async function (f) { var L = P.filter(function (p) { return p.st === 1; }).sort(function (a, b) { return b.f - a.f; }).slice(0, 34), n = 163; L.forEach(function (p, i) { setTimeout(function () { p.st = 2; p.t = 0; p.hit = function () { n = Math.min(241, n + 78 / L.length); sold.textContent = N(n); }; }, i * 45); }); $('.pw em', c).textContent = 'رسالة وخصم بسيط'; lf[2].textContent = '171'; await f.w(4300); n = 241; sold.textContent = '241'; $('.pw em', c).textContent = '78 طلباً إضافياً'; fx.pop(sold, 1.25); fx.glint(sold, { c: '#08DDFB', r: 5 }); await f.w(1000); }, function () { sold.textContent = RM ? '241' : '163'; lf[2].textContent = RM ? '171' : '249'; $('.pw em', c).textContent = '249 سلة متروكة'; }, { d: 3600, hold: 4200 });
  })();
})();
