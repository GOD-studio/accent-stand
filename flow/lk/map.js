/* Flow · личный кабинет: карта экранов и окно экрана.
   Карта: зоны-разделы с карточками экранов, поле двигается мышью и колесом, масштаб — ⌘/Ctrl + колесо и кнопки.
   Окно: открывается по клику на собранный экран и раскрывается из карточки; адрес — #/<экран>/<ширина>/<состояние>,
   Esc или «К карте» сворачивает окно обратно в карточку. */
(function () {
  'use strict';
  var S = window.STAND, I = S.icon, MAP = window.LK_MAP;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ширины для просмотра — только Desktop и Mobile (Стас, 14.12) */
  var WIDTHS = [['1280', 'Desktop 1280'], ['360', 'Mobile 360']];

  $('bar').innerHTML = S.topbar('../../');
  var HOME = '<a href="../../index.html" aria-label="Главная стенда">' + I('home') + '</a><span class="breadcrumbs__sep"></span><a href="../index.html">Flow</a><span class="breadcrumbs__sep"></span>';
  $('mapCrumbs').innerHTML = HOME + '<span>Личный кабинет</span>';

  /* ---------- Карта ---------- */
  var screens = {}, cards = {}, total = 0, ready = 0;
  $('world').innerHTML = MAP.zones.map(function (z) {
    var zr = z.screens.filter(function (s) { return s.ready; }).length;
    return '<section class="flow-zone" aria-label="' + esc(z.t) + '"><div class="flow-zone__head"><h2 class="flow-zone__title t-h5-tight">' + esc(z.t) + '</h2>' +
      '<span class="promo-badge" data-size="small"' + (zr ? ' data-color="red-20"' : '') + '>' + zr + ' из ' + z.screens.length + '</span></div>' +
      '<div class="flow-zone__grid" style="--cols:' + (z.cols || 3) + '">' + z.screens.map(function (s) {
        total++; if (s.ready) ready++; screens[s.id] = s;
        var shot = s.shot ? '<img src="' + esc(s.shot) + '" alt="" loading="lazy" draggable="false">' : '';
        var attrs = s.ready ? ' data-ready role="button" tabindex="0" aria-label="Открыть экран «' + esc(s.t) + '»"' : ' aria-label="«' + esc(s.t) + '» — ещё не собран"';
        return '<div class="flow-card" data-screen="' + s.id + '"' + attrs + '><span class="flow-card__shot">' + shot + '</span>' +
          '<span class="flow-card__text"><span class="flow-card__title">' + esc(s.t) + '</span><span class="flow-card__sub">' + esc(s.s) + ' · волна ' + s.wave + '</span></span></div>';
      }).join('') + '</div></section>';
  }).join('');
  Array.prototype.forEach.call(document.querySelectorAll('.flow-card'), function (c) { cards[c.dataset.screen] = c; });
  $('mapCount').innerHTML = I('layout-dashboard') + '<span class="status-badge__caption">Собрано ' + ready + ' из ' + total + '</span>';

  /* ---------- Движение и масштаб ---------- */
  var canvas = $('canvas'), world = $('world'), view = { x: 0, y: 0, z: 1 };
  function apply() { world.style.transform = 'translate(' + Math.round(view.x) + 'px,' + Math.round(view.y) + 'px) scale(' + view.z + ')'; $('zVal').textContent = Math.round(view.z * 100) + ' %'; }
  function clampZ(z) { return Math.min(2, Math.max(0.25, z)); }
  function zoomAt(nz, cx, cy) {
    nz = clampZ(nz); var r = canvas.getBoundingClientRect();
    if (cx == null) { cx = r.width / 2; cy = r.height / 2; }
    view.x = cx - (cx - view.x) * nz / view.z; view.y = cy - (cy - view.y) * nz / view.z; view.z = nz; apply();
  }
  /* вся карта по ширине поля, сверху; ниже по полю — двигать */
  function fit() {
    var r = canvas.getBoundingClientRect(), w = world.offsetWidth, h = world.offsetHeight;
    view.z = clampZ(Math.min(r.width / w, 1)); view.x = (r.width - w * view.z) / 2; view.y = h * view.z < r.height ? (r.height - h * view.z) / 2 : 0; apply();
  }
  function centerOn(el) {
    var r = canvas.getBoundingClientRect(), b = el.getBoundingClientRect();
    view.x += r.left + r.width / 2 - (b.left + b.width / 2); view.y += r.top + r.height / 2 - (b.top + b.height / 2); apply();
  }
  canvas.addEventListener('wheel', function (e) {
    e.preventDefault();
    var r = canvas.getBoundingClientRect();
    if (e.ctrlKey || e.metaKey) zoomAt(view.z * Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * 0.0045), e.clientX - r.left, e.clientY - r.top);
    else { view.x -= e.deltaX; view.y -= e.deltaY; apply(); }
  }, { passive: false });
  var drag = null;
  canvas.addEventListener('pointerdown', function (e) {
    if (e.button !== 0 || e.target.closest('.flow-tools, .flow-card[data-ready]')) return;
    drag = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, moved: false, el: e.target }; canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) > 3) { drag.moved = true; canvas.classList.add('is-panning'); }
    if (drag.moved) { view.x = drag.vx + dx; view.y = drag.vy + dy; apply(); }
  });
  function endDrag() { drag = null; canvas.classList.remove('is-panning'); }
  canvas.addEventListener('pointerup', function (e) {
    var wasMoved = drag && drag.moved, from = drag && drag.el; endDrag();
    if (wasMoved || !from || !from.closest) return;
    var card = from.closest('.flow-card');
    if (card && !card.hasAttribute('data-ready')) toast('«' + screens[card.dataset.screen].t + '» — экран ещё не собран, волна ' + screens[card.dataset.screen].wave);
  });
  canvas.addEventListener('pointercancel', endDrag);
  $('zIn').innerHTML = I('plus'); $('zOut').innerHTML = I('minus'); $('zFit').innerHTML = I('maximize');
  $('zIn').addEventListener('click', function () { zoomAt(view.z * 1.25); });
  $('zOut').addEventListener('click', function () { zoomAt(view.z / 1.25); });
  $('zFit').addEventListener('click', fit);
  canvas.addEventListener('click', function (e) { var c = e.target.closest('.flow-card[data-ready]'); if (c) open(c.dataset.screen); });
  canvas.addEventListener('keydown', function (e) { var c = e.target.closest('.flow-card[data-ready]'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(c.dataset.screen); } });

  /* ---------- Подсказка: Snackbar ---------- */
  var tTimer;
  function toast(text) { $('toastText').textContent = text; $('toast').classList.add('is-on'); clearTimeout(tTimer); tTimer = setTimeout(function () { $('toast').classList.remove('is-on'); }, 2400); }

  /* ---------- Окно экрана ---------- */
  var player = $('player'), state = { id: null, w: '1280', v: null, tab: 'states' };
  function open(id) { location.hash = '#/' + id + '/' + state.w + '/' + ((screens[id].states || [])[0] || { v: '' }).v; }
  function close() { location.hash = '#/'; }
  $('pClose').querySelector('.icon').innerHTML = '<svg viewBox="0 0 24 24"><path d="' + S.ICONS['chevron-left'] + '"/></svg>';
  $('pClose').addEventListener('click', close);

  function frameSrc() {
    var s = screens[state.id], dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return s.ready + '?view=' + encodeURIComponent(state.v) + '&demo=off' + (dark ? '&theme=dark' : '');
  }
  function layout() {
    if (player.hidden) return;
    /* рамка устройства — 8 с каждой стороны, внутри неё страница во фрейме */
    var stage = $('stage'), dev = $('device'), frame = $('frame'), w = +state.w, B = 16;
    var sw = stage.clientWidth - B, sh = stage.clientHeight - B;
    var k = Math.min(1, sw / w);
    var vh = Math.max(560, Math.round(sh / k));
    if (w === 360) { vh = Math.min(vh, 780); k = Math.min(1, sw / w, sh / vh); }
    frame.style.width = w + 'px'; frame.style.height = vh + 'px'; frame.style.transform = 'scale(' + k + ')';
    dev.style.width = Math.round(w * k) + B + 'px'; dev.style.height = Math.round(vh * k) + B + 'px';
    dev.setAttribute('data-width', state.w);
  }
  function renderSide() {
    var s = screens[state.id];
    var head = '<div class="flow-side__tags"><span class="promo-badge" data-color="red-20">Волна ' + s.wave + '</span><span class="promo-badge">Личный кабинет</span></div>' +
      '<div class="flow-side__title"><h2 class="t-h3">' + esc(s.t) + '</h2><p class="t-paragraph-wide">' + esc(s.d || s.s) + '</p></div>' +
      '<div class="tabs" role="tablist" data-auto-width="no"><button class="tabs__tab" role="tab" type="button" data-tab="states" aria-selected="' + (state.tab === 'states') + '">Состояния</button><button class="tabs__tab" role="tab" type="button" data-tab="parts" aria-selected="' + (state.tab === 'parts') + '">Состав</button></div>';
    var body;
    if (state.tab === 'states') {
      body = '<fieldset class="flow-states" role="radiogroup" aria-label="Состояние экрана">' + s.states.map(function (x) {
        return '<label class="flow-state"><span class="radiobutton"><input type="radio" name="flow-state" value="' + x.v + '"' + (x.v === state.v ? ' checked' : '') + '><span class="radiobutton__box"></span></span>' +
          '<span class="flow-state__text"><span class="t-h5-tight">' + esc(x.t) + '</span><span class="flow-state__sub t-caption-wide">' + esc(x.s) + '</span></span></label>';
      }).join('') + '</fieldset>';
    } else {
      body = '<span class="flow-side__label t-caption-wide">Блок страницы → компонент ACCENT DS</span><div class="flow-parts">' + s.parts.map(function (p) {
        return '<div class="flow-parts__row"><b class="t-h5-tight">' + esc(p[0]) + '</b><span class="t-caption-wide">' + esc(p[1]) + '</span><code>' + esc(p[2]) + '</code></div>';
      }).join('') + '</div>';
    }
    var actions = '<div class="flow-side__actions"><a class="btn" data-type="secondary" data-size="small" href="' + esc(frameSrc().replace('&demo=off', '')) + '" target="_blank" rel="noopener"><span>Открыть страницу</span></a>' +
      '<button class="btn" type="button" data-type="secondary" data-size="small" data-act="map"><span>Показать на карте</span></button></div>';
    $('side').innerHTML = head + body + actions;
  }
  function render() {
    var s = screens[state.id];
    $('pCrumbs').innerHTML = HOME + '<a href="#/">Личный кабинет</a><span class="breadcrumbs__sep"></span><span>' + esc(s.t) + '</span>';
    $('pWidth').innerHTML = WIDTHS.map(function (x) { return '<button class="tabs__tab" role="tab" type="button" data-w="' + x[0] + '" aria-selected="' + (x[0] === state.w) + '">' + x[1] + '</button>'; }).join('');
    renderSide();
    var src = frameSrc(); if ($('frame').getAttribute('src') !== src) $('frame').setAttribute('src', src);
    layout();
  }
  $('pWidth').addEventListener('click', function (e) { var b = e.target.closest('[data-w]'); if (b) location.replace('#/' + state.id + '/' + b.dataset.w + '/' + state.v); });
  $('side').addEventListener('change', function (e) { if (e.target.name === 'flow-state') location.replace('#/' + state.id + '/' + state.w + '/' + e.target.value); });
  $('side').addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab]'); if (t) { state.tab = t.dataset.tab; renderSide(); return; }
    if (e.target.closest('[data-act="map"]')) close();
  });
  document.addEventListener('change', function (e) { if (e.target.id === 'stand-theme' && !player.hidden) { $('frame').setAttribute('src', frameSrc()); renderSide(); } });
  window.addEventListener('resize', layout);

  /* раскрытие окна из карточки и сворачивание в неё */
  function flip(fromEl, reverse, done) {
    if (reduce || !fromEl || !player.animate) { if (done) done(); return; }
    var r = fromEl.getBoundingClientRect(), to = player.getBoundingClientRect();
    var a = { transformOrigin: '0 0', transform: 'translate(' + (r.left - to.left) + 'px,' + (r.top - to.top) + 'px) scale(' + (r.width / to.width) + ',' + (r.height / to.height) + ')', opacity: 0 };
    var b = { transformOrigin: '0 0', transform: 'none', opacity: 1 };
    var dur = reverse ? 260 : 380, fired = false;
    var anim = player.animate(reverse ? [b, a] : [a, b], { duration: dur, easing: 'cubic-bezier(.2,.8,.2,1)' });
    function fin() { if (fired) return; fired = true; anim.cancel(); if (done) done(); }
    anim.onfinish = fin; setTimeout(fin, dur + 150);
  }
  var first = true;
  function route() {
    var m = location.hash.match(/^#\/([\w-]+)\/(1280|768|360)\/(\w*)$/);
    if (m && screens[m[1]] && screens[m[1]].ready) {
      var wasOpen = !player.hidden, s = screens[m[1]];
      if (m[1] !== state.id) state.tab = 'states';
      state.id = m[1]; state.w = m[2] === '768' ? '1280' : m[2];
      state.v = s.states.some(function (x) { return x.v === m[3]; }) ? m[3] : s.states[0].v;
      player.hidden = false; render();
      if (!wasOpen && !first) flip(cards[state.id], false);
    } else if (!player.hidden) {
      var card = cards[state.id];
      if (card) centerOn(card);
      flip(card, true, function () {
        player.hidden = true;
        if (card) { card.classList.add('was-here'); setTimeout(function () { card.classList.remove('was-here'); }, 1600); }
      });
    }
    first = false;
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !player.hidden) { close(); return; }
    if (!player.hidden || (e.target.closest && e.target.closest('input, textarea'))) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === '+' || e.key === '=') zoomAt(view.z * 1.25);
    else if (e.key === '-') zoomAt(view.z / 1.25);
    else if (e.key === '0') fit();
  });
  window.addEventListener('hashchange', route);
  fit(); route();
})();
