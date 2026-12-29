/* Warm-up.  A GPU builds its drawing programs the first time each effect appears and holds every frame while it does
   (measured on a clean browser: about 0.6 s when the first film card arrives, 0.4 s at the very first scroll, and nothing
   at all on a second visit).  So after load, and only while nobody is scrolling, each card still ahead is drawn once,
   invisibly, one at a time: the cost is paid in the pauses instead of in the middle of a scroll.
   The copies keep their ancestors' classes (as box-less wrappers), so the same rules reach them as reach the originals. */
(function () {
  'use strict';
  var D = document, ed = D.getElementById('ly'); if (!ed || /[?&]nowarm/.test(location.search)) return;
  var SEL = '.cd,.adst,.mx,.snr,.works,.fin', last = 0, n = 0, t0, log = '';
  addEventListener('scroll', function () { last = performance.now(); }, { passive: true });
  function copy(el) {
    var r = el.getBoundingClientRect(), k = el.cloneNode(true), chain = k, p = el.parentNode;
    k.classList.add('in'); k.style.cssText += ';position:absolute;left:0;top:0;margin:0;translate:none;scale:none;opacity:1;width:' + r.width.toFixed(1) + 'px;height:' + Math.min(r.height, innerHeight * 1.2).toFixed(1) + 'px';
    while (p && p !== ed) { var w = p.cloneNode(false); w.style.cssText = 'display:contents'; w.appendChild(chain); chain = w; p = p.parentNode; }
    return [chain, k];
  }
  function run() {
    var all = [].slice.call(ed.querySelectorAll(SEL)).filter(function (el) { return !el.parentNode.closest(SEL); }), box = D.createElement('div');
    box.className = 'wm'; box.setAttribute('aria-hidden', 'true'); box.inert = true; ed.appendChild(box); t0 = performance.now();
    setTimeout(step, 240);
    function step() {
      if (!all.length) { box.remove(); ed.dataset.warm = n + ' in ' + Math.round(performance.now() - t0) + ' | ' + log; return; }
      if (performance.now() - last < 260) return void setTimeout(step, 200);
      var el = all.shift(); if (el.getBoundingClientRect().top < innerHeight) return void step();        /* already seen: its programs exist */
      /* a card is shown a few elements at a time, so no single frame has to build everything it needs */
      var c = copy(el), parts = [].slice.call(c[1].querySelectorAll('*')), per = Math.max(8, Math.ceil(parts.length / 7));
      parts.forEach(function (e) { e.style.visibility = 'hidden'; }); box.appendChild(c[0]); n++; log += (el.id || el.className.split(' ')[0]) + '@' + Math.round(performance.now()) + ' ';
      (function show() {
        if (!parts.length) return void raf2(function () { setTimeout(function () { c[0].remove(); if (n === 1 && scrollY === 0) { scrollTo(0, 2); raf2(function () { if (scrollY <= 2) scrollTo(0, 0); setTimeout(step, 200); }); } else setTimeout(step, 70); }, 50); });      /* after the first card: the hero's first scrolled state, which costs as much as a card */
        parts.splice(0, per).forEach(function (e) { e.style.visibility = ''; }); requestAnimationFrame(function () { setTimeout(show, 30); });
      })();
    }
  }
  function raf2(f) { requestAnimationFrame(function () { requestAnimationFrame(f); }); }
  function go() { setTimeout(run, 60); }      /* straight after load, so these pauses join the page's own start-up instead of following it */
  if (D.readyState === 'complete') go(); else addEventListener('load', go);
})();
