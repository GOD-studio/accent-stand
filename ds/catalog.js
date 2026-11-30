/* Витрина ACCENT DS: оболочка и страницы основы. Страница только показывает сверстанное:
   стили компонентов — ds/src/<id>.css, страницы — ds/pages/<id>.js (склеивает tools/build.py),
   токены — tokens.css и tokens-data.js (собирает tools/build_tokens.py). */
(function () {
  'use strict';
  var S = window.STAND, T = window.ACCENT_TOKENS, I = S.icon;
  var FIGMA = (S.CONFIG && S.CONFIG.figma) || '';

  /* ---------- Навигация ---------- */
  var FOUNDATIONS = [['colors', 'Цвета', 'palette'], ['typography', 'Типографика', 'typography'], ['grid', 'Сетка и радиусы', 'layout-grid'], ['icons', 'Иконки', 'icons'], ['illustrations', 'Иллюстрации', 'photo'], ['tokens', 'Токены в коде', 'code']];
  var COMPONENTS = ['Accordion', 'Avatar', 'Badges', 'Buttons', 'Calendar', 'Card', 'Checkbox', 'Chips', 'Counter', 'Dropdown', 'ListData', 'Modal', 'MultipleSelect', 'NavArrow', 'Notification', 'Pagination', 'Parameter', 'Preloader', 'Radiobutton', 'Row', 'ScrollBar', 'Search', 'SectionAccordion', 'Select', 'Selector', 'Sliders', 'Snackbar', 'Stack', 'Stepper', 'Switcher', 'Tabs', 'Textfield', 'Tooltip', 'UploadForm', 'ValueField'];
  var CONSTRUCTOR = ['Container', 'Banner', 'Carousel', 'ContentView', 'ErrorLoad'];
  /* Вкладка «ЛК»: то, что есть только в личном кабинете. Базовая — общее для всех продуктов */
  var LK = ['Header', 'Sidebar'];

  var PAGES = S.PAGES, READY = Object.keys(PAGES);

  /* ---------- Помощники ---------- */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function slug(s) { return s.toLowerCase(); }
  function themeMode() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'Dark' : 'Light'; }
  function valueOf(v, mode) { v = (v && typeof v === 'object') ? v[mode] : v; return String(v).replace(/^(#[0-9A-F]{6})\/(0\.\d+)$/i, function (m, h, a) { return h + ' · ' + Math.round(a * 100) + ' %'; }); }

  /* ---------- Сайдбар и шапка ---------- */
  var state = { scope: 'base', last: 'buttons', lastLk: 'header', cur: 'buttons', view: {} };
  function figmaButton() { return (FIGMA ? '<a class="btn" data-type="outline" data-size="medium" href="' + FIGMA + '" target="_blank" rel="noopener">Открыть в Figma</a>' : '<button class="btn" type="button" data-type="outline" data-size="medium" disabled title="Ссылка на файл появится позже">Открыть в Figma</button>'); }
  function side(cur) {
    var h = '<a class="ds-side__logo" href="../index.html" aria-label="Стенд ACCENT">' + S.LOGO + '</a><hr class="divider"><nav class="ds-side__group" aria-label="Основа">';
    FOUNDATIONS.forEach(function (f) { h += '<a class="item" href="#' + f[0] + '"' + (cur === f[0] ? ' aria-current="page"' : '') + '>' + I(f[2]) + '<span>' + f[1] + '</span></a>'; });
    if (state.scope === 'lk') {
      h += '</nav><hr class="divider"><nav class="ds-side__group" aria-label="Конструктор личного кабинета"><span class="ds-side__label t-caption-medium-wide">Конструктор ЛК</span>';
      LK.forEach(function (c) { var id = slug(c), ok = READY.indexOf(id) > -1; h += '<a class="item"' + (ok ? ' href="#' + id + '"' : ' aria-disabled="true" title="Ещё не сверстан"') + (cur === id ? ' aria-current="page"' : '') + '><span>' + c + '</span></a>'; });
      return h + '</nav><hr class="divider">' + figmaButton();
    }
    h += '</nav><hr class="divider"><nav class="ds-side__group" aria-label="Компоненты"><span class="ds-side__label t-caption-medium-wide">Компоненты</span>';
    COMPONENTS.forEach(function (c) { var id = slug(c), ok = READY.indexOf(id) > -1; h += '<a class="item"' + (ok ? ' href="#' + id + '"' : ' aria-disabled="true" title="Ещё не сверстан"') + (cur === id ? ' aria-current="page"' : '') + '><span>' + c + '</span></a>'; });
    h += '</nav><hr class="divider"><nav class="ds-side__group" aria-label="Конструктор"><span class="ds-side__label t-caption-medium-wide">Конструктор</span>';
    CONSTRUCTOR.forEach(function (c) { var id = slug(c), ok = READY.indexOf(id) > -1; h += '<a class="item"' + (ok ? ' href="#' + id + '"' : ' aria-disabled="true" title="Ещё не сверстан"') + (cur === id ? ' aria-current="page"' : '') + '><span>' + c + '</span></a>'; });
    return h + '</nav><hr class="divider">' + figmaButton();
  }
  function head() {
    return '<nav class="breadcrumbs" aria-label="Путь"><a href="../index.html" aria-label="Главная стенда">' + I('home') + '</a><span class="breadcrumbs__sep"></span><a href="../index.html">Стенд</a><span class="breadcrumbs__sep"></span><span>ACCENT DS</span></nav>' +
      '<div class="ds-head__title"><h1 class="t-h2">Design system</h1><p class="t-paragraph-wide">Что в Figma, то и в коде. Одна дизайн-система для продуктов ACCENT.</p></div>' +
      '<div class="tabs" data-color-theme="gray" role="tablist" data-scope><button class="tabs__tab" role="tab" data-scope-tab="base" aria-selected="' + (state.scope === 'base') + '">Базовая</button><button class="tabs__tab" role="tab" data-scope-tab="lk" aria-selected="' + (state.scope === 'lk') + '">ЛК</button></div>';
  }

  /* ---------- Страница компонента ---------- */
  function group(g, n) {
    var id = 'code-' + n;
    return '<div class="ds-group"><span class="ds-group__label t-paragraph-wide">' + g.label + '</span>' + (g.note ? '<p class="ds-note t-caption-wide">' + g.note + '</p>' : '') +
      '<div class="ds-example ds"' + (g.surface ? ' data-surface="' + g.surface + '"' : '') + (g.layout ? ' data-layout="' + g.layout + '"' : '') + '>' + g.html + '</div>' +
      '<button class="btn" type="button" data-type="ghost" data-size="xsmall" data-code="' + id + '" aria-expanded="false">Показать код</button>' +
      '<div class="ds-code" id="' + id + '" hidden><pre>' + esc((g.code || g.html).replace(/<span class="icon"[^>]*>.*?<\/span>/g, '<span class="icon"><!-- глиф из набора Icon --></span>')) + '</pre><button class="ds-copy" type="button" data-copy="#' + id + ' pre" aria-label="Скопировать код">' + I('copy') + '</button></div></div>';
  }
  function componentPage(id) {
    var p = PAGES[id], view = state.view[id] || 'examples', n = 0;
    var h = '<div class="ds-page"><h2 class="t-h2">' + p.title + '</h2><p class="ds-lead t-paragraph-wide">' + p.lead + '</p>' +
      '<div class="ds-link"><code id="link-line">&lt;link rel="stylesheet" href="ds/tokens.css"&gt; &lt;link rel="stylesheet" href="ds/components.css"&gt;</code><button class="ds-copy" type="button" data-copy="#link-line" aria-label="Скопировать подключение">' + I('copy') + '</button></div>' +
      '<div class="tabs" data-color-theme="gray" role="tablist"><button class="tabs__tab" role="tab" data-view="examples" aria-selected="' + (view === 'examples') + '">Примеры и код</button><button class="tabs__tab" role="tab" data-view="props" aria-selected="' + (view === 'props') + '">Свойства и методы</button></div></div>';
    if (view === 'props') {
      h += '<section class="ds-section"><h3 class="t-h3">Свойства</h3><table class="ds-table t-paragraph-tight"><thead><tr><th>Атрибут</th><th>Значения</th><th>По умолчанию</th><th>Что делает</th></tr></thead><tbody>' +
        p.props.map(function (r) { return '<tr><td><code>' + r[0] + '</code></td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>'; }).join('') + '</tbody></table></section>';
    } else {
      p.sections.forEach(function (s) { h += '<section class="ds-section"><h3 class="t-h3">' + s.title + '</h3>' + (s.note ? '<p class="ds-note t-paragraph-wide">' + s.note + '</p>' : '') + '<div class="ds-groups">' + s.groups.map(function (g) { return group(g, n++); }).join('') + '</div></section>'; });
    }
    return h;
  }

  /* ---------- Страницы основы: строятся из токенов ---------- */
  function intro(title, lead) { return '<div class="ds-page"><h2 class="t-h2">' + title + '</h2><p class="ds-lead t-paragraph-wide">' + lead + '</p></div>'; }
  var FOUND = {
    colors: function () {
      var mode = themeMode(), vars = T.Theme.variables, cs = T.Theme.codeSyntax, groups = {}, order = [];
      Object.keys(vars).forEach(function (n) { var g = n.split('/')[0]; if (!groups[g]) { groups[g] = []; order.push(g); } groups[g].push(n); });
      var h = intro('Цвета', 'Палитра ACCENT: красный и чёрный бренда, нейтральная шкала, статусы и мягкие ступени. В макете и в коде цвет берётся переменной, тема меняется режимом — переключатель «Тёмная тема» вверху.');
      order.forEach(function (g) {
        h += '<section class="ds-section"><h3 class="t-h3">' + g + '</h3><div class="ds-swatches">' + groups[g].map(function (n) {
          return '<div class="ds-swatch"><span class="ds-swatch__chip"><i style="background:var(' + cs[n].WEB + ')"></i></span><b class="t-paragraph-tight">' + n.split('/').slice(1).join(' / ') + '</b><code class="t-caption-tight">' + cs[n].WEB + '</code><small class="t-caption-tight">' + valueOf(vars[n], mode) + '</small></div>';
        }).join('') + '</div></section>';
      });
      return h;
    },
    typography: function () {
      var W = { 'Bold': 700, 'Semi Bold': 600, 'Medium': 500, 'Regular': 400 };
      var rows = (T.textStyles || []).filter(function (s) { return !/^❖|^\[static/.test(s.name); });
      return intro('Типографика', 'Шрифт Inter (временная замена фирменному Suisse Int\'l). Размеры заголовков H1–H3 зависят от платформы и приходят переменными, остальные роли — локальными стилями.') +
        '<section class="ds-section"><h3 class="t-h3">Стили</h3><div class="ds-type">' + rows.map(function (s) {
          var w = W[s.font.replace(/^Inter\s*/, '')] || 400;
          return '<div class="ds-type__row"><div><b class="t-paragraph-tight">' + s.name + '</b><br><small class="t-caption-wide">' + s.size + ' / ' + parseFloat(s.lineHeight) + ' · ' + s.font.replace(/^Inter\s*/, '') + '</small></div><div style="font-size:' + s.size + 'px;line-height:' + s.lineHeight + ';font-weight:' + w + '">Управление активами и фонды недвижимости</div></div>';
        }).join('') + '</div></section>';
    },
    grid: function () {
      var P = T.Platform, keys = ['Grid/Columns', 'Grid/Margin', 'Grid/Gutter', 'Grid/Width'], R = T.Style;
      var h = intro('Сетка и радиусы', 'Четыре ширины экрана и одна шкала радиусов. Каждое число в макете — переменная коллекции Platform или Style.');
      h += '<section class="ds-section"><h3 class="t-h3">Сетка по платформам</h3><table class="ds-table t-paragraph-tight"><thead><tr><th>Параметр</th>' + P.modes.map(function (m) { return '<th>' + m + '</th>'; }).join('') + '<th>В коде</th></tr></thead><tbody>' +
        keys.map(function (k) { return '<tr><td>' + k + '</td>' + P.modes.map(function (m) { return '<td>' + P.variables[k][m] + '</td>'; }).join('') + '<td><code>' + P.codeSyntax[k].WEB + '</code></td></tr>'; }).join('') + '</tbody></table></section>';
      h += '<section class="ds-section"><h3 class="t-h3">Радиусы</h3><div class="ds-radii">' + Object.keys(R.variables).map(function (n) {
        return '<div class="ds-radius"><i style="border-radius:var(' + R.codeSyntax[n].WEB + ')"></i><b class="t-paragraph-tight">' + n.split('/')[1] + ' · ' + R.variables[n] + '</b><code class="t-caption-tight">' + R.codeSyntax[n].WEB + '</code></div>';
      }).join('') + '</div></section>';
      return h;
    },
    icons: function () {
      return intro('Иконки', 'Все иконки системы — страница Icon в Figma. Размер и толщина линии задаются осью Size Icon. Ищите по названию, по-русски или по-английски; нажатие на иконку копирует её SVG.') +
        '<section class="ds-section"><div class="ds-icons-bar">' +
        '<div class="search" data-type="compact"><label class="search__input"><span class="search__icon">' + I('search') + '</span><input class="search__control" type="search" id="icons-q" aria-label="Поиск иконки" placeholder="Поиск: стрелка, календарь, chevron…" autocomplete="off"><button class="search__clear" type="button" id="icons-clear" aria-label="Очистить">' + I('x') + '</button></label></div>' +
        '<div class="tabs" data-color-theme="gray" role="tablist" aria-label="Размер иконки" id="icons-size">' + ['16', '20', '24', '32'].map(function (s) { return '<button class="tabs__tab" role="tab" data-icon-size="' + s + '" aria-selected="' + (s === iconsState.size) + '">' + s + '</button>'; }).join('') + '</div></div>' +
        '<div class="chips" id="icons-cats" aria-label="Категории"></div>' +
        '<p class="ds-note t-paragraph-wide" id="icons-count" aria-live="polite">Загружаю иконки…</p>' +
        '<div class="ds-icons" id="icons-grid" data-size-icon="' + iconsState.size + '"></div><div id="icons-more" aria-hidden="true"></div></section>';
    },
    illustrations: function () {
      return intro('Иллюстрации', 'Собственных иллюстраций в системе пока нет: в компонентах и макетах на их месте стоит заглушка _Placeholder Image. Когда появятся — будут лежать здесь наборами по темам.') +
        '<section class="ds-section"><h3 class="t-h3">Заглушка</h3><div class="ds-example ds"><img src="../assets/placeholder.png?v=2" width="144" height="144" style="object-fit: cover" alt="Заглушка картинки"></div></section>';
    },
    tokens: function () {
      var h = intro('Токены в коде', 'У каждой переменной Figma заполнено поле Code Syntax на трёх платформах — эти же имена стоят в tokens.css. Снимок от ' + T.exported + '.');
      ['Theme', 'Platform', 'Style', 'Components', 'Size Icon'].forEach(function (c) {
        var col = T[c];
        h += '<section class="ds-section"><h3 class="t-h3">' + c + ' · ' + Object.keys(col.variables).length + '</h3><table class="ds-table t-paragraph-tight"><thead><tr><th>Переменная</th><th>WEB</th><th>ANDROID</th><th>iOS</th></tr></thead><tbody>' +
          Object.keys(col.variables).map(function (n) { var s = col.codeSyntax[n]; return '<tr><td>' + n + '</td><td><code>' + s.WEB + '</code></td><td><code>' + s.ANDROID + '</code></td><td><code>' + s.iOS + '</code></td></tr>'; }).join('') + '</tbody></table></section>';
      });
      return h;
    }
  };

  /* ---------- Иконки: данные подгружаются при открытии страницы, сетка дорисовывается при прокрутке ---------- */
  var iconsState = { q: '', cat: -1, size: '24', list: [], shown: 0, observer: null }, ICONS_STEP = 240;
  function norm(t) { return String(t).toLowerCase().replace(/ё/g, 'е'); }
  function iconSvg(it) {
    return '<svg viewBox="0 0 24 24">' + (it[4] ? '<path d="' + it[4] + '"/>' : '') + (it[5] ? '<path d="' + it[5] + '" fill="currentColor" stroke="none"/>' : '') + (it[6] ? '<path d="' + it[6] + '" fill="currentColor"/>' : '') + '</svg>';
  }
  function iconCode(it) {
    var w = { '16': '1.2', '20': '1.5', '24': '1.8', '32': '2.4' }[iconsState.size], k = 24 / iconsState.size;
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + iconsState.size + '" height="' + iconsState.size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (Math.round(w * k * 100) / 100) + '" stroke-linecap="round" stroke-linejoin="round">' +
      (it[4] ? '<path d="' + it[4] + '"/>' : '') + (it[5] ? '<path d="' + it[5] + '" fill="currentColor" stroke="none"/>' : '') + (it[6] ? '<path d="' + it[6] + '" fill="currentColor"/>' : '') + '</svg>';
  }
  function iconsMore() {
    var D = window.ACCENT_ICONS, grid = document.getElementById('icons-grid'); if (!grid) return;
    var part = iconsState.list.slice(iconsState.shown, iconsState.shown + ICONS_STEP), h = '';
    part.forEach(function (i) { var it = D.items[i]; h += '<button class="ds-icon" type="button" data-icon="' + i + '" title="' + esc(D.cats[it[0]][0] + ' / ' + it[1] + ' — ' + it[2]) + '"><span class="icon">' + iconSvg(it) + '</span><span class="ds-icon__name t-caption-tight">' + esc(it[1]) + '</span><span class="ds-icon__ru t-caption-tight">' + esc(it[2].split(',')[0]) + '</span></button>'; });
    grid.insertAdjacentHTML('beforeend', h); iconsState.shown += part.length;
  }
  function iconsFilter() {
    var D = window.ACCENT_ICONS, words = norm(iconsState.q).split(/\s+/).filter(Boolean), list = [];
    D.items.forEach(function (it, i) {
      if (iconsState.cat > -1 && it[0] !== iconsState.cat) return;
      if (words.length) { var hay = it.hay || (it.hay = norm(it[1] + ' ' + it[2] + ' ' + it[3] + ' ' + D.cats[it[0]][0] + ' ' + D.cats[it[0]][1])); for (var w = 0; w < words.length; w++) if (hay.indexOf(words[w]) < 0) return; }
      list.push(i);
    });
    iconsState.list = list; iconsState.shown = 0;
    document.getElementById('icons-grid').innerHTML = '';
    document.getElementById('icons-count').textContent = list.length ? 'Найдено: ' + list.length + ' из ' + D.items.length : 'Ничего не найдено. Попробуйте другое слово или сбросьте категорию.';
    iconsMore();
  }
  function iconsCats() {
    var D = window.ACCENT_ICONS, h = '<button class="chip" type="button" data-cat="-1" aria-pressed="' + (iconsState.cat === -1) + '"><span class="chip__title">Все</span></button>';
    D.cats.forEach(function (c, i) { h += '<button class="chip" type="button" data-cat="' + i + '" aria-pressed="' + (iconsState.cat === i) + '" title="' + esc(c[1]) + '"><span class="chip__title">' + esc(c[0]) + '</span></button>'; });
    document.getElementById('icons-cats').innerHTML = h;
  }
  function initIcons(root) {
    function start() {
      if (!document.getElementById('icons-grid')) return;
      var q = document.getElementById('icons-q'); q.value = iconsState.q;
      iconsCats(); iconsFilter();
      q.addEventListener('input', function () { iconsState.q = q.value; iconsFilter(); });
      document.getElementById('icons-clear').addEventListener('click', function () { q.value = ''; iconsState.q = ''; iconsFilter(); q.focus(); });
      document.getElementById('icons-cats').addEventListener('click', function (e) { var c = e.target.closest('[data-cat]'); if (!c) return; iconsState.cat = +c.getAttribute('data-cat'); iconsCats(); iconsFilter(); });
      document.getElementById('icons-size').addEventListener('click', function (e) { var t = e.target.closest('[data-icon-size]'); if (!t) return; iconsState.size = t.getAttribute('data-icon-size'); document.getElementById('icons-grid').setAttribute('data-size-icon', iconsState.size); this.querySelectorAll('.tabs__tab').forEach(function (b) { b.setAttribute('aria-selected', String(b === t)); }); });
      document.getElementById('icons-grid').addEventListener('click', function (e) {
        var b = e.target.closest('[data-icon]'); if (!b) return;
        if (navigator.clipboard) navigator.clipboard.writeText(iconCode(window.ACCENT_ICONS.items[+b.getAttribute('data-icon')]));
        b.setAttribute('data-copied', ''); setTimeout(function () { b.removeAttribute('data-copied'); }, 1400);
      });
      if (iconsState.observer) iconsState.observer.disconnect();
      if (window.IntersectionObserver) { iconsState.observer = new IntersectionObserver(function (en) { if (en[0].isIntersecting && iconsState.shown < iconsState.list.length) iconsMore(); }, { rootMargin: '600px' }); iconsState.observer.observe(document.getElementById('icons-more')); }
      else while (iconsState.shown < iconsState.list.length) iconsMore();
    }
    if (window.ACCENT_ICONS) return start();
    var sc = document.createElement('script'); sc.src = 'icons-data.js?v=' + ICONS_VERSION; sc.onload = start;
    sc.onerror = function () { var c = document.getElementById('icons-count'); if (c) c.textContent = 'Не удалось загрузить иконки. Обновите страницу.'; };
    document.head.appendChild(sc);
  }
  var ICONS_VERSION = '20261130b';

  /* ---------- Сборка страницы ---------- */
  function render() {
    var id = location.hash.replace('#', '') || 'buttons';
    if (id === 'lk') id = state.lastLk;
    if (!PAGES[id] && !FOUND[id]) id = 'buttons';
    /* страница компонента задаёт вкладку; страницы основы общие и вкладку не меняют */
    if (PAGES[id]) { if (LK.map(slug).indexOf(id) > -1) { state.scope = 'lk'; state.lastLk = id; } else { state.scope = 'base'; state.last = id; } }
    state.cur = id;
    document.getElementById('side').innerHTML = side(id);
    document.getElementById('head').innerHTML = head();
    var body;
    body = FOUND[id] ? FOUND[id]() : componentPage(id);
    var root = document.getElementById('content'); root.innerHTML = body;
    if (id === 'icons') initIcons(root);
    if (PAGES[id] && PAGES[id].init && (state.view[id] || 'examples') === 'examples') PAGES[id].init(root);
    document.title = 'ACCENT DS · ' + (PAGES[id] ? PAGES[id].title : (FOUNDATIONS.filter(function (f) { return f[0] === id; })[0] || [0, 'Стенд'])[1]);
  }
  document.getElementById('bar').innerHTML = S.topbar('../');
  window.addEventListener('hashchange', function () { render(); window.scrollTo(0, 0); });
  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'stand-theme') render(); });
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-scope-tab]'); if (t) { location.hash = t.getAttribute('data-scope-tab') === 'lk' ? state.lastLk : state.last; return; }
    var v = e.target.closest('[data-view]'); if (v) { state.view[state.cur] = v.getAttribute('data-view'); return render(); }
    var c = e.target.closest('[data-code]'); if (c) { var box = document.getElementById(c.getAttribute('data-code')); box.hidden = !box.hidden; c.setAttribute('aria-expanded', String(!box.hidden)); c.textContent = box.hidden ? 'Показать код' : 'Скрыть код'; return; }
    var cp = e.target.closest('[data-copy]'); if (cp) { var src = document.querySelector(cp.getAttribute('data-copy')); if (src && navigator.clipboard) navigator.clipboard.writeText(src.textContent); cp.innerHTML = I('check'); setTimeout(function () { cp.innerHTML = I('copy'); }, 1400); return; }
    var tab = e.target.closest('.ds-example .tabs__tab'); if (tab) tab.parentNode.querySelectorAll('.tabs__tab').forEach(function (b) { b.setAttribute('aria-selected', String(b === tab)); });
  });
  render();
})();
