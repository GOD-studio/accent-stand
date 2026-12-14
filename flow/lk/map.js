/* Flow · личный кабинет: карта экранов и окно экрана — по образцу UI-стенда Boostra.
   Карта: разделы в пунктирной рамке, экраны — карточки со схемой страницы. Колесо двигает карту, ⌘/Ctrl + колесо — масштаб,
   инструменты слева (выбор, рука, масштаб), справа внизу — миникарта и меню масштаба.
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

  /* ---------- Карта: разделы в пунктирной рамке, экраны — карточки со схемой страницы ---------- */
  var screens = {}, cards = {}, ready = 0, PAD = 80;
  var wire = function (kind) {
    /* схема страницы из примитивов на токенах: меню, заголовок с кнопкой, строки списка со статусами */
    var rows = ['success', 'attention', 'blue', 'error'].map(function (c) { return '<span class="flow-wire__row"><i></i><b data-tone="' + c + '"></b></span>'; }).join('');
    return '<span class="flow-wire" data-kind="' + kind + '" aria-hidden="true"><span class="flow-wire__side"></span><span class="flow-wire__main"><span class="flow-wire__head"><i></i><b></b></span>' + rows + '</span></span>';
  };
  var maxX = 0, maxY = 0;
  var html = MAP.zones.map(function (z) {
    maxX = Math.max(maxX, z.x + z.w); maxY = Math.max(maxY, z.y + z.h);
    return '<section class="flow-zone" style="left:' + (z.x + PAD) + 'px;top:' + (z.y + PAD) + 'px;width:' + z.w + 'px;height:' + z.h + 'px" aria-label="Раздел «' + esc(z.t) + '»"><span class="flow-zone__title t-caption-medium-wide">' + esc(z.t) + '</span></section>';
  }).join('') + MAP.screens.map(function (s) {
    screens[s.id] = s; if (s.ready) ready++;
    var tags = (s.tags || []).map(function (t) { return '<span class="promo-badge" data-size="small" data-color="red-20">' + esc(t) + '</span>'; }).join('');
    var attrs = s.ready ? ' data-ready role="button" tabindex="0" aria-label="Открыть экран «' + esc(s.t) + '»"' : ' aria-label="«' + esc(s.t) + '» — ещё не собран"';
    return '<div class="flow-screen" data-screen="' + s.id + '"' + attrs + ' style="left:' + (s.x + PAD) + 'px;top:' + (s.y + PAD) + 'px">' +
      (tags ? '<span class="flow-screen__tags">' + tags + '</span>' : '') +
      '<span class="flow-screen__title t-h5-tight">' + esc(s.t) + '</span>' + wire(s.wire || 'list') + '</div>';
  }).join('');
  var world = $('world');
  world.innerHTML = html;
  world.style.width = (maxX + PAD * 2) + 'px'; world.style.height = (maxY + PAD * 2) + 'px';
  Array.prototype.forEach.call(document.querySelectorAll('.flow-screen'), function (c) { cards[c.dataset.screen] = c; });
  $('mapCount').innerHTML = I('layout-dashboard') + '<span class="status-badge__caption">Собрано ' + ready + ' из ' + (MAP.total || MAP.screens.length) + '</span>';

  /* ---------- Движение и масштаб ---------- */
  var canvas = $('canvas'), view = { x: 0, y: 0, z: 1 }, tool = 'select', spaceHand = false;
  function apply() {
    world.style.transform = 'translate(' + Math.round(view.x) + 'px,' + Math.round(view.y) + 'px) scale(' + view.z + ')';
    $('zVal').textContent = Math.round(view.z * 100) + ' %';
    drawMini();
  }
  function clampZ(z) { return Math.min(2, Math.max(0.25, z)); }
  function zoomAt(nz, cx, cy) {
    nz = clampZ(nz); var r = canvas.getBoundingClientRect();
    if (cx == null) { cx = r.width / 2; cy = r.height / 2; }
    view.x = cx - (cx - view.x) * nz / view.z; view.y = cy - (cy - view.y) * nz / view.z; view.z = nz; apply();
  }
  /* вся карта в поле, не крупнее 100 % */
  function fit() {
    var r = canvas.getBoundingClientRect(), w = world.offsetWidth, h = world.offsetHeight;
    view.z = clampZ(Math.min(r.width / w, r.height / h, 1)); view.x = (r.width - w * view.z) / 2; view.y = (r.height - h * view.z) / 2; apply();
  }
  function centerOn(el) {
    var r = canvas.getBoundingClientRect(), b = el.getBoundingClientRect();
    view.x += r.left + r.width / 2 - (b.left + b.width / 2); view.y += r.top + r.height / 2 - (b.top + b.height / 2); apply();
  }
  canvas.addEventListener('wheel', function (e) {
    if (e.target.closest('.flow-zoom__menu')) return;
    e.preventDefault();
    var r = canvas.getBoundingClientRect();
    if (e.ctrlKey || e.metaKey) zoomAt(view.z * Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * 0.0045), e.clientX - r.left, e.clientY - r.top);
    else { view.x -= e.deltaX; view.y -= e.deltaY; apply(); }
  }, { passive: false });

  /* инструменты: выбор и рука; пробел держит руку */
  function isHand() { return tool === 'hand' || spaceHand; }
  function syncTool() {
    canvas.classList.toggle('is-hand', isHand());
    Array.prototype.forEach.call(document.querySelectorAll('[data-tool]'), function (b) {
      var on = b.dataset.tool === (isHand() ? 'hand' : 'select');
      b.setAttribute('aria-pressed', String(on)); if (on) b.setAttribute('data-state', 'active'); else b.removeAttribute('data-state');
    });
  }
  document.querySelector('[data-tool="select"]').innerHTML = I('pointer');
  document.querySelector('[data-tool="hand"]').innerHTML = I('hand-stop');
  $('zIn').innerHTML = I('plus'); $('zOut').innerHTML = I('minus'); $('zFit').innerHTML = I('maximize');
  $('miniToggle').innerHTML = I('map'); $('zChevron').innerHTML = '<svg viewBox="0 0 24 24"><path d="' + S.ICONS['chevron-down'] + '"/></svg>';
  document.querySelector('.flow-rail').addEventListener('click', function (e) {
    var b = e.target.closest('[data-tool]'); if (b) { tool = b.dataset.tool; syncTool(); }
  });
  $('zIn').addEventListener('click', function () { zoomAt(view.z * 1.25); });
  $('zOut').addEventListener('click', function () { zoomAt(view.z / 1.25); });
  $('zFit').addEventListener('click', fit);

  /* перетаскивание: рукой — всегда, выбором — за пустое место карты */
  var drag = null;
  canvas.addEventListener('pointerdown', function (e) {
    if (e.button !== 0 || e.target.closest('.flow-rail, .flow-mini, .flow-zoom, .flow-hint')) return;
    if (!isHand() && e.target.closest('.flow-screen[data-ready]')) return;
    drag = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, moved: false, el: e.target }; canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) > 3) { drag.moved = true; canvas.classList.add('is-panning'); }
    if (drag.moved) { view.x = drag.vx + dx; view.y = drag.vy + dy; apply(); }
  });
  function endDrag() { drag = null; canvas.classList.remove('is-panning'); }
  canvas.addEventListener('pointerup', function () {
    var wasMoved = drag && drag.moved, from = drag && drag.el; endDrag();
    if (wasMoved || isHand() || !from || !from.closest) return;
    var card = from.closest('.flow-screen');
    if (card && !card.hasAttribute('data-ready')) toast('«' + screens[card.dataset.screen].t + '» — экран ещё не собран');
  });
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('click', function (e) { if (isHand()) return; var c = e.target.closest('.flow-screen[data-ready]'); if (c) open(c.dataset.screen, c); });
  canvas.addEventListener('keydown', function (e) { var c = e.target.closest('.flow-screen[data-ready]'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(c.dataset.screen, c); } });

  /* миникарта: разделы и экраны в уменьшенном виде, рамка — видимая часть; клик переносит туда */
  var mini = $('mini'), miniMap = $('miniMap'), miniView = $('miniView'), MINI_W = 216;
  (function buildMini() {
    var k = MINI_W / world.offsetWidth;
    miniMap.style.height = Math.round(world.offsetHeight * k) + 'px';
    var parts = MAP.zones.map(function (z) { return '<i class="flow-mini__zone" style="left:' + (z.x + PAD) * k + 'px;top:' + (z.y + PAD) * k + 'px;width:' + z.w * k + 'px;height:' + z.h * k + 'px"></i>'; })
      .concat(MAP.screens.map(function (s) { var c = cards[s.id]; return '<i class="flow-mini__screen"' + (s.ready ? ' data-ready' : '') + ' style="left:' + (s.x + PAD) * k + 'px;top:' + (s.y + PAD) * k + 'px;width:' + c.offsetWidth * k + 'px;height:' + c.offsetHeight * k + 'px"></i>'; }));
    miniMap.insertAdjacentHTML('afterbegin', parts.join(''));
  })();
  function drawMini() {
    if (mini.hidden) return;
    var k = MINI_W / world.offsetWidth, r = canvas.getBoundingClientRect();
    var x = -view.x / view.z * k, y = -view.y / view.z * k, w = r.width / view.z * k, h = r.height / view.z * k;
    var mw = MINI_W, mh = miniMap.offsetHeight;
    var x0 = Math.max(0, x), y0 = Math.max(0, y), x1 = Math.min(mw, x + w), y1 = Math.min(mh, y + h);
    miniView.style.left = x0 + 'px'; miniView.style.top = y0 + 'px';
    miniView.style.width = Math.max(0, x1 - x0) + 'px'; miniView.style.height = Math.max(0, y1 - y0) + 'px';
  }
  mini.addEventListener('click', function (e) {
    var b = miniMap.getBoundingClientRect(), k = MINI_W / world.offsetWidth, r = canvas.getBoundingClientRect();
    var wx = (e.clientX - b.left) / k, wy = (e.clientY - b.top) / k;
    view.x = r.width / 2 - wx * view.z; view.y = r.height / 2 - wy * view.z; apply();
  });
  $('miniToggle').addEventListener('click', function () {
    mini.hidden = !mini.hidden; this.setAttribute('aria-pressed', String(!mini.hidden));
    if (mini.hidden) this.removeAttribute('data-state'); else { this.setAttribute('data-state', 'active'); drawMini(); }
  });
  /* меню масштаба — Dropdown */
  var zMenu = $('zMenu');
  function menu(open) { zMenu.hidden = !open; $('zBtn').setAttribute('aria-expanded', String(open)); }
  $('zBtn').addEventListener('click', function (e) { e.stopPropagation(); menu(zMenu.hidden); });
  zMenu.addEventListener('click', function (e) {
    var b = e.target.closest('[data-z]'); if (!b) return;
    if (b.dataset.z === 'fit') fit(); else zoomAt(+b.dataset.z);
    menu(false);
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.flow-zoom')) menu(false); });

  /* ---------- Подсказка: Snackbar ---------- */
  var tTimer;
  function toast(text) { $('toastText').textContent = text; $('toast').classList.add('is-on'); clearTimeout(tTimer); tTimer = setTimeout(function () { $('toast').classList.remove('is-on'); }, 2400); }

  /* ---------- Окно экрана ---------- */
  var player = $('player'), state = { id: null, w: '1280', v: null, tab: 'states' };
  function open(id) { location.hash = '#/' + id + '/' + state.w + '/' + ((screens[id].states || [])[0] || { v: '' }).v; }
  function close() { location.hash = '#/'; }
  $('pClose').querySelector('.icon').innerHTML = '<svg viewBox="0 0 24 24"><path d="' + S.ICONS['chevron-left'] + '"/></svg>';
  $('pClose').addEventListener('click', close);
  $('pFull').querySelector('.icon').innerHTML = '<svg viewBox="0 0 24 24"><path d="' + S.ICONS['external-link'] + '"/></svg>';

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
    var ic = function (n) { return '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="' + S.ICONS[n] + '"/></svg></span>'; };
    var dev = s.download ? '<div class="flow-dev"><span class="t-h5-tight">Для разработки</span>' +
      '<span class="flow-dev__note t-caption-wide">Вёрстка страницы, инструкция и копия стилей ACCENT DS · версия от ' + esc(s.download.date) + ' · ' + esc(s.download.size) + '</span>' +
      '<span class="flow-dev__row"><a class="btn" data-type="primary" data-size="small" href="' + esc(s.download.href) + '" download>' + ic('download') + '<span>Скачать</span></a>' +
      (s.spec ? '<a class="btn" data-type="outline" data-size="small" href="' + esc(s.spec) + '" target="_blank" rel="noopener">' + ic('file-text') + '<span>Инструкция</span></a>' : '') + '</span></div>' : '';
    var actions = '<div class="flow-side__actions"><button class="btn" type="button" data-type="secondary" data-size="small" data-act="map"><span>Показать на карте</span></button></div>';
    var parts = head.split('<div class="tabs"');
    $('side').innerHTML = parts[0] + dev + '<div class="tabs"' + parts[1] + body + actions;
  }
  function render() {
    var s = screens[state.id];
    $('pCrumbs').innerHTML = HOME + '<a href="#/">Личный кабинет</a><span class="breadcrumbs__sep"></span><span>' + esc(s.t) + '</span>';
    $('pWidth').innerHTML = WIDTHS.map(function (x) { return '<button class="tabs__tab" role="tab" type="button" data-w="' + x[0] + '" aria-selected="' + (x[0] === state.w) + '">' + x[1] + '</button>'; }).join('');
    renderSide();
    var src = frameSrc(); if ($('frame').getAttribute('src') !== src) $('frame').setAttribute('src', src);
    /* полная версия: та же страница и состояние на всю вкладку, со служебной панелью состояний */
    $('pFull').setAttribute('href', src.replace('&demo=off', ''));
    layout();
  }
  $('pWidth').addEventListener('click', function (e) { var b = e.target.closest('[data-w]'); if (b) location.replace('#/' + state.id + '/' + b.dataset.w + '/' + state.v); });
  $('side').addEventListener('change', function (e) { if (e.target.name === 'flow-state') location.replace('#/' + state.id + '/' + state.w + '/' + e.target.value); });
  $('side').addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab]'); if (t) { state.tab = t.dataset.tab; renderSide(); return; }
    if (e.target.closest('[data-act="map"]')) close();
  });
  document.addEventListener('change', function (e) { if (e.target.id === 'stand-theme' && !player.hidden) render(); });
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
    if (e.key === 'Escape' && !zMenu.hidden) { menu(false); return; }
    if (!player.hidden || (e.target.closest && e.target.closest('input, textarea'))) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === ' ' && !spaceHand) { e.preventDefault(); spaceHand = true; syncTool(); return; }
    if (e.key === '+' || e.key === '=') zoomAt(view.z * 1.25);
    else if (e.key === '-') zoomAt(view.z / 1.25);
    else if (e.key === '0') fit();
    else if (/^[vVмМ]$/.test(e.key)) { tool = 'select'; syncTool(); }
    else if (/^[hHрР]$/.test(e.key)) { tool = 'hand'; syncTool(); }
  });
  document.addEventListener('keyup', function (e) { if (e.key === ' ' && spaceHand) { spaceHand = false; syncTool(); } });
  window.addEventListener('resize', function () { if (player.hidden) drawMini(); });
  window.addEventListener('hashchange', route);
  fit(); route();
})();
