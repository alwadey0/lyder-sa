/* Small films, the core. A card asks for one press; if nobody presses, a cursor called Lyder does it. Then: cause, way, result.
   Everything that moves is a spring or a real thing travelling; nothing is thrown as confetti. */
(function () {
  'use strict';
  var D = document, H = D.documentElement, ED = window.ED, cl = ED.cl, lerp = ED.lerp;
  var $ = function (s, r) { return (r || D).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || D).querySelectorAll(s)); };
  var RM = H.classList.contains('rm'), mq = matchMedia('(max-width:800px),(max-aspect-ratio:4/5)');
  var N = function (n) { return Math.round(n).toLocaleString('en-US'); }, box = function (n) { return n.getBoundingClientRect(); };
  var U = function () { return mq.matches ? innerWidth / (innerWidth > 800 ? 36 : 24.375) : Math.min(innerWidth / 120, innerHeight / 58); };
  var io = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  function ctr(n) { var b = n.getBoundingClientRect ? box(n) : n; return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; }

  /* ---- springs: a damped spring sampled into a CSS linear() curve, shared by CSS (--spop …) and by WAAPI ---- */
  function spring(z, w) { var dt = 1 / 240, x = 0, v = 0, t = 0, P = [0], still = 0; while (t < 2.4 && still < 40) { v += (w * w * (1 - x) - 2 * z * w * v) * dt; x += v * dt; t += dt; P.push(x); still = Math.abs(1 - x) < .002 && Math.abs(v) < .02 ? still + 1 : 0; } var n = 44, s = []; for (var i = 0; i <= n; i++) s.push(+P[Math.round(i / n * (P.length - 1))].toFixed(3)); s[n] = 1; return { e: 'linear(' + s.join(',') + ')', ms: Math.round(t * 1000) }; }
  var SP = window.CSS && CSS.supports && CSS.supports('transition-timing-function', 'linear(0,1)') ? { pop: spring(.36, 15), soft: spring(.6, 12), snap: spring(.8, 22) } : { pop: { e: 'cubic-bezier(.2,1.5,.4,1)', ms: 640 }, soft: { e: 'cubic-bezier(.2,1.15,.3,1)', ms: 660 }, snap: { e: 'cubic-bezier(.2,.9,.2,1)', ms: 380 } };
  ['pop', 'soft', 'snap'].forEach(function (k) { H.style.setProperty('--s' + k, SP[k].e); H.style.setProperty('--t' + k, SP[k].ms + 'ms'); });

  /* ---- one fixed layer for things in flight ---- */
  var LY = null; function layer() { if (!LY) { LY = D.createElement('div'); LY.className = 'fxl'; LY.setAttribute('aria-hidden', 'true'); ($('#ly') || D.body).appendChild(LY); } return LY; }
  /* a real thing travels: node starts on rect a and lands on rect b, on an arc */
  function fly(node, a, b, o) { o = o || {}; a = a.getBoundingClientRect ? box(a) : a; b = b.getBoundingClientRect ? box(b) : b; var u = U(), K = [], n = 24, lift = (o.lift === undefined ? 7 : o.lift) * u, sx = b.width / a.width, sy = o.free ? b.height / a.height : sx;
    node.style.cssText += ';position:absolute;left:' + a.left + 'px;top:' + a.top + 'px;width:' + a.width + 'px;height:' + a.height + 'px;margin:0;transform-origin:0 0'; layer().appendChild(node);
    for (var i = 0; i <= n; i++) { var t = i / n, e = io(t), w = Math.sin(Math.PI * e), k = { transform: 'translate(' + ((b.left - a.left) * e).toFixed(1) + 'px,' + ((b.top - a.top) * e - w * lift).toFixed(1) + 'px) rotate(' + ((o.rot || 0) * w).toFixed(2) + 'deg) scale(' + (1 + (sx - 1) * e).toFixed(4) + ',' + (1 + (sy - 1) * e).toFixed(4) + ')' }; if (o.fade) k.opacity = 1 - Math.max(0, (t - .82) / .18) * o.fade; K.push(k); }
    return node.animate(K, { duration: o.ms || 760, easing: 'linear', fill: 'forwards' }).finished.then(function () { if (!o.keep) node.remove(); return node; }, function () { node.remove(); }); }
  function pic(src, r) { var i = new Image(); i.src = src; i.alt = ''; i.className = 'fx-p'; if (r !== undefined) i.style.borderRadius = r; return i; }
  /* a signal runs along a wire we do not draw: bright head, tapering tail */
  function comet(a, b, o) { o = o || {}; var A = a.x === undefined ? ctr(a) : a, B = b.x === undefined ? ctr(b) : b, u = U(), ms = o.ms || 700, cx = (A.x + B.x) / 2 + (o.bend || 0) * u, cy = Math.min(A.y, B.y) - (o.lift === undefined ? 8 : o.lift) * u, K = [], last = null;
    for (var i = 0; i <= 22; i++) { var t = io(i / 22), q = 1 - t; K.push({ transform: 'translate(' + (q * q * A.x + 2 * q * t * cx + t * t * B.x).toFixed(1) + 'px,' + (q * q * A.y + 2 * q * t * cy + t * t * B.y).toFixed(1) + 'px)' }); }
    for (var k = 0; k < 9; k++) (function (k) { var d = D.createElement('i'); d.className = 'fx-c'; d.style.setProperty('--k', k); if (o.c) d.style.setProperty('--c', o.c); layer().appendChild(d); var p = d.animate(K, { duration: ms, delay: k * 15, easing: 'linear', fill: 'both' }).finished.then(function () { d.remove(); }, function () { d.remove(); }); if (!k) last = p; })(k);
    return last; }
  /* the quiet way to say "done": a soft bloom and a few four-point glints */
  function glint(el, o) { if (RM) return; o = o || {}; var c = el.x === undefined ? ctr(el) : el, L = layer(), u = U(), r = (o.r || 5) * u, n = o.n || 6, b = D.createElement('i'); b.className = 'fx-b'; b.style.cssText = 'left:' + c.x + 'px;top:' + c.y + 'px;--c:' + (o.c || '#08DDFB') + ';width:' + r * 2.6 + 'px;height:' + r * 2.6 + 'px'; L.appendChild(b);
    b.animate([{ transform: 'translate(-50%,-50%) scale(.2)', opacity: .9 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 0 }], { duration: 860, easing: 'cubic-bezier(.1,.7,.3,1)' }).finished.then(function () { b.remove(); });
    for (var i = 0; i < n; i++) (function (i) { var s = D.createElement('i'), a = i / n * 6.283 + .6, d = r * (.5 + (i * 37 % 10) / 10 * .7), z = (.8 + (i * 53 % 10) / 10 * 1.2) * u; s.className = 'fx-s'; s.style.cssText = 'left:' + (c.x + Math.cos(a) * d) + 'px;top:' + (c.y + Math.sin(a) * d * .8) + 'px;width:' + z + 'px;height:' + z + 'px;--c:' + (i % 2 ? (o.c || '#08DDFB') : '#fff'); L.appendChild(s);
      s.animate([{ transform: 'translate(-50%,-50%) scale(0) rotate(0deg)' }, { transform: 'translate(-50%,-50%) scale(1) rotate(40deg)', offset: .4 }, { transform: 'translate(-50%,-50%) scale(0) rotate(90deg)' }], { duration: 640, delay: 70 + i * 60, easing: 'ease-out', fill: 'both' }).finished.then(function () { s.remove(); }); })(i); }
  /* light passes over a surface that has just changed */
  function sheen(el, dark) { if (RM || !el) return; var s = D.createElement('i'); s.className = 'fx-sh' + (dark ? ' d' : ''); el.appendChild(s); setTimeout(function () { s.remove(); }, 1050); }
  function pop(n, s) { if (!RM && n) n.animate([{ transform: 'scale(' + (s || 1.16) + ')' }, { transform: 'none' }], { duration: SP.pop.ms, easing: SP.pop.e }); }
  function count(n, a, b, ms, fmt) { var t0 = performance.now(), id = n._c = (n._c || 0) + 1; (function g(t) { if (n._c !== id) return; var p = cl((t - t0) / ms); p = 1 - Math.pow(1 - p, 3); n.textContent = (fmt || N)(lerp(a, b, p)); if (p < 1) requestAnimationFrame(g); })(t0); }
  /* first-last-invert-play with a spring: call before the layout changes, then call what it returns */
  function flip(list, o) { o = o || {}; var r = list.map(box); return function () { list.forEach(function (x, i) { var n = box(x); if (!n.width || !r[i].width) return; var dx = r[i].left - n.left, dy = r[i].top - n.top, sx = r[i].width / n.width, sy = r[i].height / n.height; if (Math.abs(dx) + Math.abs(dy) < 1 && Math.abs(sx - 1) < .01) return; x.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')', transformOrigin: '0 0' }, { transform: 'none', transformOrigin: '0 0' }], { duration: (o.sp || SP.soft).ms, easing: (o.sp || SP.soft).e, delay: (o.stagger || 0) * i }); }); }; }
  /* matrix3d that lays a w x h sheet on four corners */
  function homog(w, h, q) { var x0 = q[0][0], y0 = q[0][1], x1 = q[1][0], y1 = q[1][1], x2 = q[2][0], y2 = q[2][1], x3 = q[3][0], y3 = q[3][1], dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3, d = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / d, k = (dx1 * dy3 - dx3 * dy1) / d; return 'matrix3d(' + [(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + k * x3) / h, (y3 - y0 + k * y3) / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1].join(',') + ')'; }

  function Film(sel, run, reset, o) {
    o = o || {}; var c = typeof sel === 'string' ? $(sel) : sel; if (!c) return null; var go = $('[data-go]', c), tok = 0, vis = false, busy = false, kept = false, tm = 0, P = null, mv = 0, cu = D.createElement('i');
    cu.className = 'cu'; cu.setAttribute('aria-hidden', 'true'); cu.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 2.800v17.400l4.700-4.300 3 6.800 2.900-1.300-3-6.700 6.400-.3z"/></svg><b>Lyder</b>'; c.appendChild(cu);
    function put(x, y) { P = { x: x, y: y }; cu.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)'; }
    var f = { c: c, go: go,
      w: function (ms) { var t = tok; return new Promise(function (ok) { setTimeout(function () { if (t === tok) ok(); }, ms); }); },
      /* the cursor walks on a soft arc; fn(e) is called on the way when something is being dragged along */
      to: function (x, y, ms, fn, straight) { mv++; var t = tok, a = P || { x: x - 9 * U(), y: y + 7 * U() }, d = Math.hypot(x - a.x, y - a.y), T = ms || cl(240 + d * 1.15, 360, 980), nx = -(y - a.y) / (d || 1), ny = (x - a.x) / (d || 1), k = straight ? 0 : Math.min(d * .16, 4 * U()), t0 = performance.now(); if (!P) put(a.x, a.y); cu.classList.add('on');
        return new Promise(function (ok) { (function g(n) { if (t !== tok) return; var p = cl((n - t0) / T), e = io(p), s = Math.sin(Math.PI * e) * k; put(lerp(a.x, x, e) + nx * s, lerp(a.y, y, e) + ny * s); if (fn) fn(e); if (p < 1) requestAnimationFrame(g); else ok(); })(t0); }); },
      cur: function (n, l, dx, dy) { var a = box(c), b = box(n); if (l) cu.lastChild.textContent = l; return f.to(b.left - a.left + b.width * (.5 + (dx || 0)), b.top - a.top + b.height * (.5 + (dy || 0))); },
      hit: function (n) { cu.classList.remove('hit'); void cu.offsetWidth; cu.classList.add('hit'); if (n) { n.classList.add('tap'); setTimeout(function () { n.classList.remove('tap'); }, 200); } return f.w(270); },
      grab: function (v) { cu.classList.toggle('grab', v); }, name: function (l) { cu.lastChild.textContent = l; },
      off: function () { cu.classList.remove('on', 'grab'); P = null; },
      say: function (t, live) { var s = $('.say', c); if (s) { s.textContent = t; s.classList.toggle('go', live !== false); } },
      type: function (n, t, ms) { return new Promise(function (ok) { var i = 0; (function g() { n.textContent = t.slice(0, i); if (i++ >= t.length) return ok(); f.w(ms || 46).then(g); })(); }); },
      count: function (n, a, b, ms, fmt) { count(n, a, b, ms, fmt); return f.w(ms); },
      keep: function () { if (!busy) tok++; kept = true; clearTimeout(tm); c.classList.remove('wait'); f.off(); }, busy: function () { return busy; }, vis: function () { return vis; }, start: start, stop: stop, arm: arm };
    function stop() { tok++; clearTimeout(tm); busy = kept = false; c.classList.remove('run', 'wait'); f.off(); if (reset) reset(f); }
    function arm(d) { if (!vis || RM) return; c.classList.add('wait'); clearTimeout(tm); tm = setTimeout(ghost, d || o.d || 2600); }
    function ghost() { if (!vis || busy || D.hidden) { if (vis && !busy) arm(3000); return; } tok++; f.name('Lyder'); Promise.resolve(o.pre ? o.pre(f) : 0).then(function () { return f.cur(go); }).then(function () { return f.hit(go); }).then(function () { start(true); }); }
    function start(auto) { clearTimeout(tm); tok++; busy = true; kept = false; c.classList.remove('wait'); c.classList.add('run'); if (auto !== true) f.off(); else { var m0 = mv, t0 = tok; setTimeout(function () { if (m0 === mv && t0 === tok) f.off(); }, 620); } Promise.resolve(run(f, auto === true)).then(function () { f.off(); c.classList.remove('run'); busy = false; return f.w(o.hold || 3400); }).then(function () { if (kept) return; stop(); arm(o.again || 5600); }); }
    if (!o.own && go) go.addEventListener('click', function () { if (busy || RM) return; stop(); start(); });
    new IntersectionObserver(function (es) { var v = es[es.length - 1].isIntersecting; if (v === vis) return; vis = v; if (v) arm(); else stop(); }, { threshold: o.th || .42 }).observe(c); if (reset) reset(f); return f;
  }
  ED.Film = Film;
  ED.fx = { $: $, $$: $$, box: box, U: U, ctr: ctr, N: N, mq: mq, RM: RM, io: io, SP: SP, fly: fly, pic: pic, comet: comet, glint: glint, sheen: sheen, pop: pop, count: count, flip: flip, homog: homog, layer: layer,
    carry: function (a, b, ms, lift) { return comet(a, b, { ms: ms, lift: lift }); }, burst: function (n, cols) { glint(n, { c: cols && cols[0] }); }, SVG: function (i) { return '<svg class="i"><use href="#e-' + i + '"/></svg>'; } };

  /* layers lean toward the pointer, and a soft light follows it */
  if (!RM && matchMedia('(hover:hover)').matches) $$('.cd,.adst').forEach(function (c) { var tx = 0, ty = 0, x = 0, y = 0, raf = 0; function g() { x += (tx - x) * .09; y += (ty - y) * .09; c.style.setProperty('--px', x.toFixed(3)); c.style.setProperty('--py', y.toFixed(3)); raf = Math.abs(tx - x) + Math.abs(ty - y) > .003 ? requestAnimationFrame(g) : 0; }
    c.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; var b = box(c); tx = (e.clientX - b.left) / b.width * 2 - 1; ty = (e.clientY - b.top) / b.height * 2 - 1; c.style.setProperty('--mx', (e.clientX - b.left).toFixed(0) + 'px'); c.style.setProperty('--my', (e.clientY - b.top).toFixed(0) + 'px'); if (!raf) raf = requestAnimationFrame(g); }); c.addEventListener('pointerleave', function () { tx = ty = 0; if (!raf) raf = requestAnimationFrame(g); }); });
})();
