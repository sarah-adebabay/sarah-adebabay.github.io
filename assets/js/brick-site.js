// Home page interactions: the brick stack in the hero and the rotating greeting.
(function () {
  // ----- Brick stack -----
  var bricks = Array.prototype.slice.call(document.querySelectorAll('.stack .brick'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.brick-panel'));

  function show(i) {
    bricks.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.i === String(i))); });
    panels.forEach(function (p) {
      var on = p.dataset.panel === String(i);
      p.hidden = !on;
      if (on) { p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop'); }
    });
  }

  bricks.forEach(function (b) {
    b.addEventListener('click', function () {
      var already = b.getAttribute('aria-pressed') === 'true';
      show(already ? 'intro' : b.dataset.i);
    });
  });

  // ----- Intro paragraph lines up with the name -----
  // The paragraph under the photo and name ends where "Adebabay" ends, so the block reads as one squared-off
  // column. The name's width depends on the font and screen size, so it's measured rather than guessed.
  // Without JavaScript the paragraph keeps its CSS width.
  (function () {
    var name = document.querySelector('.name-row h1 span:last-child');
    var thesis = document.querySelector('.hero .thesis');
    if (!name || !thesis) return;
    function fit() {
      thesis.style.maxWidth = '';
      var w = name.getBoundingClientRect().right - thesis.getBoundingClientRect().left;
      if (w > 200) { thesis.style.maxWidth = Math.ceil(w) + 'px'; thesis.classList.add('to-name'); }
    }
    fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    if (window.ResizeObserver) new ResizeObserver(fit).observe(document.querySelector('.name-row'));
    else window.addEventListener('resize', fit);
  })();

  // ----- Start the build only when someone can see it -----
  // The stack waits (paused by .hold-build in brick.css) until the tab is visible and the stack is on
  // screen. On desktop it then waits a moment longer, so it doesn't play while the visitor is still
  // up in the browser's address bar; moving the mouse over the page, scrolling, or a key press ends the
  // wait early. It always fails open: it never needs focus, so it plays in previews and iframes too.
  (function () {
    var root = document.documentElement;
    var stack = document.querySelector('.stack');
    if (!root.classList.contains('hold-build')) return;
    if (!stack || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { root.classList.remove('hold-build'); return; }
    var DESKTOP_WAIT_MS = 1500;
    var desktop = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches;
    var onScreen = false, ready = false, done = false, timer = null;
    var cues = ['pointermove', 'pointerdown', 'wheel', 'keydown', 'touchstart'];
    function release() {
      if (done) return;
      done = true; clearTimeout(timer);
      root.classList.remove('hold-build');
      if (io) io.disconnect();
      cues.forEach(function (ev) { window.removeEventListener(ev, cue, true); });
      invite();
    }
    // Once built, the top brick pops off its studs and snaps back, three times, to show the bricks can be
    // pressed. Pressing any brick ends it for the rest of the visit to the page.
    var POPS_MS = [2000, 7000, 12000];
    function invite() {
      var timers = POPS_MS.map(function (ms) { return setTimeout(function () { stack.classList.add('invite'); }, ms); });
      function rest() { stack.classList.remove('invite'); }
      stack.addEventListener('animationend', function (e) { if (e.animationName === 'pop-brick') rest(); });
      bricks.forEach(function (b) { b.addEventListener('click', function () { timers.forEach(clearTimeout); rest(); }); });
    }
    function check() {
      if (ready || !onScreen || document.visibilityState === 'hidden') return;
      ready = true;
      if (desktop) timer = setTimeout(release, DESKTOP_WAIT_MS); else release();
    }
    // A sign the visitor is on the page: start now (once the stack is visible).
    function cue() { if (ready) release(); }
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
      onScreen = entries.some(function (e) { return e.isIntersecting; });
      check();
    }, { threshold: 0.3 }) : null;
    if (io) io.observe(stack); else onScreen = true;
    document.addEventListener('visibilitychange', check);
    cues.forEach(function (ev) { window.addEventListener(ev, cue, { capture: true, passive: true }); });
    stack.addEventListener('click', release, true);
    check();
  })();

  // ----- Tappable hero greeting -----
  var sticker = document.querySelector('button.hello');
  if (sticker) {
    var variants = Array.prototype.slice.call(sticker.querySelectorAll('.variant'));
    var cur = 0;
    sticker.addEventListener('click', function () {
      variants[cur].hidden = true;
      cur = (cur + 1) % variants.length;
      var v = variants[cur];
      v.hidden = false;
      v.classList.remove('in'); void v.offsetWidth; v.classList.add('in');
      sticker.setAttribute('aria-label', v.dataset.label + '. Tap to change language');
    });
  }

  // ----- Rotating greeting -----
  var greet = document.querySelector('.contact .greet');
  var note = document.querySelector('.greet-note');
  var data = document.getElementById('greetings');
  if (!greet || !data) return;
  var list = [];
  try { list = JSON.parse(data.textContent) || []; } catch (e) { list = []; }
  if (list.length < 2) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var i = 0, paused = false;
  var box = greet.closest('.contact');
  var spell = document.querySelector('.contact .spell');
  var gbox = document.querySelector('.contact .greet-box');
  var hands = spell ? Array.prototype.slice.call(spell.querySelectorAll('img')) : [];
  box.addEventListener('mouseenter', function () { paused = true; });
  box.addEventListener('mouseleave', function () { paused = false; });
  box.addEventListener('focusin', function () { paused = true; });
  box.addEventListener('focusout', function () { paused = false; });

  var LETTER_MS = 650, HOLD_MS = 2600, SIGN_HOLD_MS = 1600;

  // Sign the word one handshape at a time in a single spot, like real fingerspelling.
  // A repeated letter (the second L) gets a small slide, the ASL convention for double letters.
  function sign(letters, done) {
    var caption = letters.map(function (c, k) { return '<span data-k="' + k + '">' + c.toUpperCase() + '</span>'; }).join('-');
    note.innerHTML = caption + ', fingerspelled in ASL';
    var marks = note.querySelectorAll('span[data-k]');
    var k = 0;
    (function step() {
      hands.forEach(function (h, j) { h.classList.toggle('on', j === k); h.classList.remove('double'); });
      for (var m = 0; m < marks.length; m++) marks[m].classList.toggle('now', m === k);
      if (k > 0 && letters[k] === letters[k - 1]) { void hands[k].offsetWidth; hands[k].classList.add('double'); }
      k++;
      if (k < letters.length) setTimeout(step, LETTER_MS);
      else setTimeout(function () {
        for (var m = 0; m < marks.length; m++) marks[m].classList.remove('now');
        done();
      }, SIGN_HOLD_MS);
    })();
  }

  function next() {
    if (paused || document.hidden) { setTimeout(next, 500); return; }
    i = (i + 1) % list.length;
    var item = list[i];
    var signed = !!(item.fingerspell && spell);
    greet.textContent = item.text;
    // A greeting with no subtext grows to fill both rows, so the frame doesn't look bare.
    if (gbox) gbox.classList.toggle('solo', !signed && !item.note);
    greet.hidden = signed;
    if (spell) spell.hidden = !signed;
    var shown = signed ? spell : greet;
    shown.classList.remove('swap'); void shown.offsetWidth; shown.classList.add('swap');
    if (signed) {
      sign(item.fingerspell, function () { setTimeout(next, 400); });
    } else {
      note.textContent = item.note || '\u00a0';
      setTimeout(next, HOLD_MS);
    }
  }
  setTimeout(next, HOLD_MS);
})();

// Highlight the section tab for whatever is on screen, show how far through it you are,
// and keep the active tab visible in the phone top bar.
(function () {
  var bar = document.querySelector('.bar-top, .bar-bottom, .jumpbar, nav.side');
  var links = Array.prototype.slice.call(document.querySelectorAll('.sectionnav .tabs a[data-tab]'));
  if (!bar || !links.length) return;
  var sections = links.map(function (a) { return document.getElementById(a.dataset.tab); });
  if (sections.some(function (s) { return !s; })) return;
  var row = bar.querySelector('.tabs');
  var toggle = bar.querySelector('.cur-toggle');
  var label = toggle && toggle.querySelector('.cur-label');
  var num = toggle && toggle.querySelector('.cur-n');
  var current = null, ticking = false;

  function update() {
    ticking = false;
    var line = window.innerHeight * 0.35, idx = 0;
    sections.forEach(function (s, i) { if (s.getBoundingClientRect().top <= line) idx = i; });
    var r = sections[idx].getBoundingClientRect();
    var p = Math.min(1, Math.max(0, (line - r.top) / Math.max(1, r.height)));
    var doc = document.documentElement;
    var start = sections[0].getBoundingClientRect().top + window.scrollY - line;
    var page = Math.min(1, Math.max(0, (window.scrollY - start) / Math.max(1, doc.scrollHeight - window.innerHeight - start)));
    if (sections[0].getBoundingClientRect().top > line) { idx = -1; p = 0; }
    bar.style.setProperty('--page-p', page.toFixed(3));
    var id = idx < 0 ? null : sections[idx].id;
    links.forEach(function (a) {
      if (a.dataset.tab === id) { a.setAttribute('aria-current', 'true'); a.style.setProperty('--sec-p', p.toFixed(3)); }
      else { a.removeAttribute('aria-current'); a.style.removeProperty('--sec-p'); }
    });
    if (toggle) {
      toggle.style.setProperty('--sec-p', p.toFixed(3));
      var a = links[Math.max(0, idx)];
      label.textContent = a.textContent; num.textContent = Math.max(0, idx) + 1;
    }
    if (id !== current) {
      current = id;
      // Slide the tab row so the active tab sits in the middle (only matters when the row overflows).
      if (id && row && row.scrollWidth > row.clientWidth + 2) {
        var link = links[idx];
        row.scrollTo({ left: link.offsetLeft - row.offsetLeft - (row.clientWidth - link.offsetWidth) / 2, behavior: 'smooth' });
      }
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();

  if (toggle) {
    function setOpen(open) { bar.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); }
    toggle.addEventListener('click', function () { setOpen(!bar.classList.contains('open')); });
    links.forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    document.addEventListener('click', function (e) { if (!bar.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }
})();

// Inner pages on phones and tablets: the Menu button opens and closes the site links.
(function () {
  var bar = document.querySelector('.site-bar');
  var btn = bar && bar.querySelector('.menu-btn');
  if (!btn) return;
  function setOpen(open) { bar.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); }
  btn.addEventListener('click', function () { setOpen(!bar.classList.contains('open')); });
  document.addEventListener('click', function (e) { if (!bar.contains(e.target)) setOpen(false); });
  bar.addEventListener('focusout', function (e) { if (e.relatedTarget && !bar.contains(e.relatedTarget)) setOpen(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && bar.classList.contains('open')) { setOpen(false); btn.focus(); }
  });
  // Coming back with the browser's Back button shouldn't show the menu still open.
  window.addEventListener('pagehide', function () { setOpen(false); });
})();

// ----- Project carousels -----
// The track scrolls natively (swipe, trackpad, keyboard). This adds prev/next buttons that move one view at a time,
// arrow keys on the focused track, and dots that show which cards are in view.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  Array.prototype.forEach.call(document.querySelectorAll('.carousel'), function (car) {
    var track = car.querySelector('.car-track');
    var slides = Array.prototype.slice.call(track.children);
    var controls = car.querySelector('.car-controls');
    var prev = car.querySelector('.car-prev');
    var next = car.querySelector('.car-next');
    var dots = Array.prototype.slice.call(car.querySelectorAll('.car-dots i'));
    if (!slides.length || !controls) return;
    controls.hidden = false;

    function step() { return slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth; }
    function perView() { return Math.max(1, Math.round((track.clientWidth + 1) / step())); }
    function go(dir) {
      var by = step() * (perView() > 1 ? perView() : 1);
      track.scrollBy({ left: dir * by, behavior: reduce ? 'auto' : 'smooth' });
    }
    function update() {
      var first = Math.round(track.scrollLeft / step());
      var max = track.scrollWidth - track.clientWidth - 2;
      var atEnd = track.scrollLeft >= max;
      var n = perView();
      if (atEnd) first = Math.max(0, slides.length - n);
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = atEnd;
      dots.forEach(function (d, i) { d.classList.toggle('on', i >= first && i < first + n); });
      // Cards out of view stay reachable by Tab (focusing one scrolls it in), so nothing is hidden from screen readers.
    }
    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    track.addEventListener('keydown', function (e) {
      if (e.target !== track) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
      else if (e.key === 'Home') { e.preventDefault(); track.scrollTo({ left: 0 }); }
      else if (e.key === 'End') { e.preventDefault(); track.scrollTo({ left: track.scrollWidth }); }
    });
    var raf = 0;
    track.addEventListener('scroll', function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
    window.addEventListener('resize', update);
    update();
  });
})();

// Section and page titles: when a title wraps, its box is wider than its longest line. --stud-trim is that difference,
// so the row of studs under the title ends where the text does. Without this script the row just runs to the box edge.
(function () {
  var titles = Array.prototype.slice.call(document.querySelectorAll('h2, .alt-bg-head, .page-title'));
  function trim() {
    var gaps = titles.map(function (t) {
      var range = document.createRange(); range.selectNodeContents(t);
      var ends = Array.prototype.map.call(range.getClientRects(), function (r) { return r.right; });
      return ends.length ? Math.max(0, t.getBoundingClientRect().right - Math.max.apply(null, ends)) : 0;
    });
    titles.forEach(function (t, i) { t.style.setProperty('--stud-trim', gaps[i] + 'px'); });
  }
  trim();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(trim);
  window.addEventListener('resize', trim);
})();

// ----- Images ready before you reach them -----
// Images below the first screen are loading="lazy" in the HTML, so they never compete with the hero. Once the page has
// loaded, this fetches them in page order, two at a time, instead of waiting for each one to come near the screen.
// Project photo carousels can hold several large recordings, so those stay two slides ahead rather than loading them all.
// Skipped when the visitor asked to save data or is on a very slow connection: images then load as they scroll.
(function () {
  var AT_ONCE = 2, AHEAD = 2;
  var net = navigator.connection;
  if (net && (net.saveData || /2g/.test(net.effectiveType || ''))) return;

  var queue = [], active = 0;
  function pump() {
    while (active < AT_ONCE && queue.length) {
      var img = queue.shift();
      if (img.complete && img.naturalWidth) continue; // already here
      active++;
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
      img.loading = 'eager';
    }
  }
  function done() { active--; pump(); }
  function add(imgs) { queue = queue.concat(imgs); pump(); }
  function lazy(root) { return Array.prototype.slice.call(root.querySelectorAll('img[loading="lazy"]')); }

  function start() {
    add(lazy(document).filter(function (img) { return !img.closest('.photo-car'); }));
    Array.prototype.forEach.call(document.querySelectorAll('.photo-car .car-track'), function (track) {
      var slides = Array.prototype.slice.call(track.children), reached = 0;
      function ahead() {
        var now = Math.round(track.scrollLeft / Math.max(1, track.clientWidth)) + AHEAD;
        for (; reached < slides.length && reached <= now; reached++) add(lazy(slides[reached]));
      }
      track.addEventListener('scroll', ahead, { passive: true });
      ahead();
    });
  }
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();
