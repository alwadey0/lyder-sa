/* The public page: the works deck and its viewer, the project brief, and the small label that follows the pointer.
   Three moves taken from Shopify Editions: cards in depth where the one you reach is sharp (Winter '26), tags that grow and push
   their neighbours aside on a spring (Winter '26, same curve), and a pill that follows the pointer over what you can act on (Fall '26). */
(function () {
  'use strict';
  var D = document, H = D.documentElement, $ = function (s, r) { return (r || D).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || D).querySelectorAll(s)); };
  var RM = H.classList.contains('rm'), fine = matchMedia('(hover:hover) and (pointer:fine)').matches, SPRING = 'cubic-bezier(.34,1.56,.64,1)';
  function U() { return parseFloat(getComputedStyle(H).getPropertyValue('--u')) || innerWidth / 120; }
  function el(t, c, h) { var e = D.createElement(t); if (c) e.className = c; if (h) e.innerHTML = h; return e; }

  /* ---- works deck ---- */
  var dk = $('#dk'); if (dk) (function () {
    var tr = $('.dk__t', dk), cards = $$('.wc', dk), kk = $('#dkk'), tabs = $$('.wt button'), n = cards.length, cur = -1, raf = 0, seen = false, panT = 0, moved = false;
    function mid(e) { return tr.getBoundingClientRect().left + e.offsetLeft + e.offsetWidth / 2; }                 // layout position: a card's own tilt never feeds back
    function pan(e, on) {
      $$('.wc__v', e).forEach(function (v) {
        var im = v.firstElementChild; if (!im || v.parentNode.classList.contains('wc__p--a')) return; var max = im.offsetHeight - v.clientHeight;
        if (!on || max < 8 || RM) { im.style.transition = ''; im.style.transform = ''; return; }
        im.style.transition = 'transform ' + Math.max(7, Math.min(30, max / (U() * 9))).toFixed(1) + 's cubic-bezier(.4,0,.6,1)'; im.style.transform = 'translate3d(0,' + -max + 'px,0)';
      });
    }
    function upd() {
      raf = 0; var r = dk.getBoundingClientRect(), c = r.left + r.width / 2, best = 0, bd = 1e9;
      cards.forEach(function (e, i) { var d = (mid(e) - c) / e.offsetWidth, a = Math.min(Math.abs(d), 2.4); e.style.setProperty('--a', a.toFixed(3)); e.style.setProperty('--s', Math.max(-2.4, Math.min(2.4, d)).toFixed(3)); var far = a > .5; if (e._far !== far) { e._far = far; e.classList.toggle('far', far); } if (a < bd) { bd = a; best = i; } });
      if (best === cur) return; if (cur >= 0) { pan(cards[cur], false); cards[cur].classList.remove('cur'); cards[cur].dataset.tip = 'قرّبه'; }
      cur = best; var e = cards[cur]; e.classList.add('cur'); e.dataset.tip = 'افتح العمل'; kk.textContent = (cur + 1) + ' / ' + n; tabs.forEach(function (t) { t.setAttribute('aria-selected', t.dataset.b === e.dataset.b ? 'true' : 'false'); });
      clearTimeout(panT); if (seen) panT = setTimeout(function () { pan(e, true); }, 700);
    }
    function tick() { if (!raf) raf = requestAnimationFrame(upd); }
    function go(i, now) { i = Math.max(0, Math.min(n - 1, i)); var r = dk.getBoundingClientRect(); dk.scrollBy({ left: mid(cards[i]) - (r.left + r.width / 2), behavior: now || RM ? 'auto' : 'smooth' }); }
    cards.forEach(function (e) { e.dataset.tip = 'قرّبه'; });
    dk.addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); upd();
    new IntersectionObserver(function (es) { seen = es[0].isIntersecting; clearTimeout(panT); if (cur < 0) return; if (seen) panT = setTimeout(function () { pan(cards[cur], true); }, 600); else pan(cards[cur], false); }, { threshold: .35 }).observe(dk);
    /* drag with the mouse: the deck follows the hand, then settles on the card the throw would reach */
    var down = null;
    dk.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button) return; down = { x: e.clientX, l: dk.scrollLeft, m: 0, t: performance.now(), v: 0, lx: e.clientX }; moved = false; });
    addEventListener('pointermove', function (e) { if (!down) return; var dx = e.clientX - down.x; if (!down.m && Math.abs(dx) < 6) return; if (!down.m) { down.m = 1; moved = true; dk.classList.add('drag'); } dk.scrollLeft = down.l - dx; var t = performance.now(); if (t - down.t > 8) { down.v = (e.clientX - down.lx) / (t - down.t); down.lx = e.clientX; down.t = t; } });
    function up() { if (!down) return; var d = down; down = null; if (!d.m) return; var r = dk.getBoundingClientRect(), c = r.left + r.width / 2 - Math.max(-1.6, Math.min(1.6, d.v)) * 320, best = 0, bd = 1e9; cards.forEach(function (e, i) { var q = Math.abs(mid(e) - c); if (q < bd) { bd = q; best = i; } }); go(best); setTimeout(function () { dk.classList.remove('drag'); }, 520); }
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
    dk.addEventListener('click', function (e) { if (moved) { moved = false; e.preventDefault(); e.stopPropagation(); return; } var c = e.target.closest('.wc'); if (!c) return; var i = cards.indexOf(c); if (i !== cur) go(i); else open(i); }, true);
    dk.addEventListener('keydown', function (e) { var c = e.target.closest('.wc'); if (!c) return; var i = cards.indexOf(c); if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); var j = Math.max(0, Math.min(n - 1, i + (e.key === 'ArrowLeft' ? 1 : -1))); go(j); cards[j].focus({ preventScroll: true }); } });
    dk.addEventListener('focusin', function (e) { var c = e.target.closest('.wc'); if (c && c.matches(':focus-visible')) go(cards.indexOf(c)); });
    $$('.dk__a').forEach(function (b) { b.addEventListener('click', function () { go(cur + +b.dataset.d); }); });
    tabs.forEach(function (t) { t.addEventListener('click', function () { var i = cards.map(function (c) { return c.dataset.b; }).indexOf(t.dataset.b); if (i >= 0) go(i); }); });

    /* viewer */
    var vw = null, fr, im, vi = 0, dev = 'd', back = null;
    function make() {
      vw = el('div', 'vw', '<div class="vw__h"><div class="vw__t"><b></b><span></span></div><div class="vw__d" role="group" aria-label="المقاس"><button type="button" data-v="d" aria-pressed="true">كمبيوتر</button><button type="button" data-v="m" aria-pressed="false">جوال</button></div>'
        + '<a class="vw__go" target="_blank" rel="noopener"></a><button type="button" class="vw__a" data-d="-1" aria-label="العمل السابق"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button><button type="button" class="vw__a" data-d="1" aria-label="العمل التالي"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>'
        + '<button type="button" class="vw__x" aria-label="إغلاق">✕</button></div><div class="vw__b"><div class="vw__fr" tabindex="0"><img alt=""></div></div>');
      vw.setAttribute('role', 'dialog'); vw.setAttribute('aria-modal', 'true'); vw.setAttribute('aria-label', 'عارض العمل'); D.body.appendChild(vw); fr = $('.vw__fr', vw); im = $('img', fr);
      $('.vw__x', vw).addEventListener('click', shut); $('.vw__b', vw).addEventListener('click', function (e) { if (e.target === e.currentTarget) shut(); });
      $$('.vw__a', vw).forEach(function (b) { b.addEventListener('click', function () { show((vi + +b.dataset.d + n) % n); }); });
      $$('.vw__d button', vw).forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.v); }); });
      D.addEventListener('keydown', function (e) { if (!vw.classList.contains('on')) return; if (e.key === 'Escape') shut(); else if (e.key === 'ArrowLeft') show((vi + 1) % n); else if (e.key === 'ArrowRight') show((vi - 1 + n) % n); });
    }
    function set(v) { var c = cards[vi], src = c.dataset[v] || c.dataset.d || c.dataset.m; dev = c.dataset[v] ? v : (c.dataset.d ? 'd' : 'm'); vw.classList.toggle('vw--m', dev === 'm'); $$('.vw__d button', vw).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === dev ? 'true' : 'false'); }); if (im.getAttribute('src') !== src) { im.style.opacity = 0; im.onload = function () { im.style.opacity = 1; }; im.src = src; } fr.scrollTop = 0; }
    function show(i) { vi = i; var c = cards[i], t = $('.wc__c', c); $('.vw__t b', vw).textContent = $('b', t).textContent; $('.vw__t span', vw).textContent = $('em', t).textContent + ' · ' + $('span', t).textContent; var g = $('.vw__go', vw); g.href = c.dataset.url; g.textContent = 'افتحه حيّاً ↗'; $('.vw__d', vw).hidden = !(c.dataset.d && c.dataset.m); im.alt = $('b', t).textContent; set(c.dataset.m && (innerWidth < 800 || !c.dataset.d) ? 'm' : 'd'); }
    function open(i) { if (!vw) make(); back = D.activeElement; show(i); vw.offsetWidth; vw.classList.add('on'); H.classList.add('vwo'); fr.focus({ preventScroll: true }); }
    function shut() { vw.classList.remove('on'); H.classList.remove('vwo'); go(vi, true); if (back && back.focus) back.focus({ preventScroll: true }); }
  })();

  /* ---- the store that comes apart in layers ---- */
  var xp = $('#xp'); if (xp) (function () {
    var st = $('.xp__s', xp), layers = $$('.xl', xp), labels = $$('.xp__n li', xp), t = 0, seen = false;
    function hi(k) { if (k) xp.dataset.h = k; else delete xp.dataset.h; layers.forEach(function (l) { l.classList.toggle('up', +l.dataset.k === k); }); labels.forEach(function (l) { l.classList.toggle('on', +l.dataset.k === k); }); }
    function open(v) { xp.classList.toggle('open', v); clearTimeout(t); xp.classList.remove('live'); if (v) t = setTimeout(function () { xp.classList.add('live'); }, 1400); else hi(0); st.dataset.tip = v ? 'حرّكه، واضغط لتركيبه' : 'اضغط لتفكيكه'; }
    new IntersectionObserver(function (es) { if (es[0].isIntersecting && !seen) { seen = true; setTimeout(function () { open(true); }, RM ? 0 : 450); } }, { threshold: .5 }).observe(st);
    st.addEventListener('click', function () { open(!xp.classList.contains('open')); }); st.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(!xp.classList.contains('open')); } });
    st.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse' || !xp.classList.contains('open')) return; var r = st.getBoundingClientRect(); xp.style.setProperty('--px', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3)); xp.style.setProperty('--py', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3)); var l = e.target.closest('.xl'); hi(l ? +l.dataset.k : 0); });
    st.addEventListener('pointerleave', function () { xp.style.setProperty('--px', 0); xp.style.setProperty('--py', 0); hi(0); });
    labels.forEach(function (l) { var k = +l.dataset.k; l.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && xp.classList.contains('open')) hi(k); }); l.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') hi(0); }); l.addEventListener('click', function () { if (!xp.classList.contains('open')) open(true); hi(xp.dataset.h == k ? 0 : k); }); });
  })();

  /* ---- start a project ---- */
  var bf = $('#bf'); if (bf) (function () {
    var groups = $$('.bf__c', bf), need = $$('button', groups[0]), st = $$('button', groups[1]), msg = $('#bfm'), go = $('#bfgo'), C = window.LY_C || {}, hot = null, last = '';
    function text() { var a = need.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return b.dataset.n; }), s = st.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })[0]; if (!a.length && !s) return ''; return 'السلام عليكم Lyder،' + (a.length ? '\nأحتاج: ' + a.join('، ') + '.' : '') + (s ? '\nوضعي الآن: ' + s.dataset.s + '.' : ''); }
    function render() {
      var t = text(); if (t === last) return; last = t;
      if (!t) msg.innerHTML = '<p class="bf__e">اختر من اليمين، وتظهر رسالتك هنا.</p>'; else { var p = $('.bf__bub', msg); if (!p) { msg.innerHTML = ''; p = el('p', 'bf__bub'); msg.appendChild(p); } p.textContent = t; if (!RM && p.animate) p.animate([{ transform: 'scale(.955)' }, { transform: 'none' }], { duration: 420, easing: SPRING }); }
      var fallback = 'السلام عليكم Lyder، أحتاج مساعدتكم في متجري.';
      if (C.wa) { go.href = 'https://wa.me/' + C.wa + '?text=' + encodeURIComponent(t || fallback); go.target = '_blank'; go.rel = 'noopener'; go.removeAttribute('aria-disabled'); }
      else if (C.mail) { go.href = 'mailto:' + C.mail + '?subject=' + encodeURIComponent('مشروع جديد') + '&body=' + encodeURIComponent(t || fallback); go.firstElementChild.textContent = 'أرسلها بالإيميل'; go.removeAttribute('aria-disabled'); }
    }
    need.forEach(function (b) { b.dataset.n = b.textContent.trim(); });
    function calm(g) { $$('button', g).forEach(function (o) { o.style.transform = ''; o.classList.remove('hv'); }); hot = null; }
    function reach(b) {                                                 // the tag you reach grows; the others step aside, nearest first
      if (hot === b) return; var g = b.parentNode; calm(g); hot = b; b.classList.add('hv'); if (RM) return; var u = U(), cx = b.offsetLeft + b.offsetWidth / 2, cy = b.offsetTop + b.offsetHeight / 2;
      $$('button', g).forEach(function (o) { if (o === b) { o.style.transform = 'scale(1.07)'; return; } var dx = o.offsetLeft + o.offsetWidth / 2 - cx, dy = o.offsetTop + o.offsetHeight / 2 - cy, d = Math.hypot(dx, dy) || 1, f = Math.max(0, 1 - d / (u * 26)) * u * 1.5; o.style.transform = 'translate(' + (dx / d * f).toFixed(1) + 'px,' + (dy / d * f * .7).toFixed(1) + 'px)'; });
    }
    function pick(b, single) {
      var on = b.getAttribute('aria-pressed') !== 'true'; if (single) st.forEach(function (o) { o.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on && !RM && b.animate) { var i = el('i', 'bf__up'); i.textContent = '✓'; b.appendChild(i); i.animate([{ transform: 'translateY(0) scale(.6)', opacity: 0 }, { transform: 'translateY(-1.2em) scale(1.15)', opacity: 1, offset: .35 }, { transform: 'translateY(-2.6em) scale(1)', opacity: 0 }], { duration: 760, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = function () { i.remove(); }; }
      render();
    }
    groups.forEach(function (g, k) {
      g.addEventListener('pointerover', function (e) { var b = e.target.closest('button'); if (b && e.pointerType === 'mouse') reach(b); });
      g.addEventListener('pointerleave', function () { calm(g); }); g.addEventListener('focusin', function (e) { var b = e.target.closest('button'); if (b && b.matches(':focus-visible')) reach(b); }); g.addEventListener('focusout', function () { calm(g); });
      g.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; pick(b, k === 1); if (!fine) { reach(b); clearTimeout(g._t); g._t = setTimeout(function () { calm(g); }, 1900); } });
    });
    go.addEventListener('click', function (e) { if (go.getAttribute('aria-disabled') === 'true') e.preventDefault(); }); render();
  })();

  /* ---- the label that follows the pointer ---- */
  $$('.ed [data-go]').forEach(function (b) { if (!b.dataset.tip) b.dataset.tip = 'شغّله بنفسك'; }); $$('.bf__c button').forEach(function (b) { b.dataset.tip = 'أضِفه لرسالتك'; }); $$('.hall .tile--cell').forEach(function (b) { b.dataset.tip = 'شوف الخدمة'; });
  if (fine && !RM) (function () {
    var tp = el('div', 'tp'), x = 0, y = 0, tx = 0, ty = 0, on = false, raf = 0, cur = null; tp.setAttribute('aria-hidden', 'true'); D.body.appendChild(tp);
    function loop() { x += (tx - x) * .24; y += (ty - y) * .24; tp.style.transform = 'translate3d(' + (x + 16).toFixed(1) + 'px,' + (y + 20).toFixed(1) + 'px,0)'; raf = on || Math.abs(tx - x) + Math.abs(ty - y) > .6 ? requestAnimationFrame(loop) : 0; }
    function at(t) { t = t && t.closest ? t.closest('[data-tip]') : null; if (t === cur) return; cur = t; if (t) { tp.textContent = t.dataset.tip; if (!on) { x = tx; y = ty; } on = true; tp.classList.add('on'); } else { on = false; tp.classList.remove('on'); } }
    addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; tx = e.clientX; ty = e.clientY; at(e.target); if (!raf) raf = requestAnimationFrame(loop); }, { passive: true });
    addEventListener('pointerdown', function () { tp.classList.add('tp--d'); }, true); addEventListener('pointerup', function () { tp.classList.remove('tp--d'); if (cur) { tp.textContent = cur.dataset.tip; } }, true);
    addEventListener('scroll', function () { if (on) { on = false; cur = null; tp.classList.remove('on'); } }, { passive: true }); D.addEventListener('pointerleave', function () { at(null); });
  })();
})();
