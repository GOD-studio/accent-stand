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
  var CONSTRUCTOR = ['Header', 'Sidebar', 'Container', 'Banner', 'Carousel', 'ContentView', 'ErrorLoad'];
  /* Блоки, которые есть только в личном кабинете. Пока собраны в экранах и прототипе, в компоненты не вынесены */
  var LK = ['Показатель портфеля', 'График динамики', 'Панель месяца', 'Структура портфеля', 'Карточка фонда', 'Мои паи', 'Ближайшая выплата', 'Календарь инвестора', 'Таблица операций'];

  var PAGES = S.PAGES, READY = Object.keys(PAGES);

  /* ---------- Помощники ---------- */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function slug(s) { return s.toLowerCase(); }
  function themeMode() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'Dark' : 'Light'; }
  function valueOf(v, mode) { v = (v && typeof v === 'object') ? v[mode] : v; return String(v).replace(/^(#[0-9A-F]{6})\/(0\.\d+)$/i, function (m, h, a) { return h + ' · ' + Math.round(a * 100) + ' %'; }); }

  /* ---------- Сайдбар и шапка ---------- */
  var state = { scope: 'base', last: 'buttons', view: {} };
  function figmaButton() { return (FIGMA ? '<a class="btn" data-type="outline" data-size="medium" href="' + FIGMA + '" target="_blank" rel="noopener">Открыть в Figma</a>' : '<button class="btn" type="button" data-type="outline" data-size="medium" disabled title="Ссылка на файл появится позже">Открыть в Figma</button>'); }
  function side(cur) {
    var h = '<a class="ds-side__logo" href="../index.html" aria-label="Стенд ACCENT">' + S.LOGO + '</a><hr class="divider"><nav class="ds-side__group" aria-label="Основа">';
    FOUNDATIONS.forEach(function (f) { h += '<a class="item" href="#' + f[0] + '"' + (cur === f[0] ? ' aria-current="page"' : '') + '>' + I(f[2]) + '<span>' + f[1] + '</span></a>'; });
    if (state.scope === 'lk') {
      h += '</nav><hr class="divider"><nav class="ds-side__group" aria-label="Блоки личного кабинета"><span class="ds-side__label t-caption-medium-wide">Блоки ЛК</span>';
      LK.forEach(function (c) { h += '<a class="item" aria-disabled="true" title="Ещё не вынесен в компонент"><span>' + c + '</span></a>'; });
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
      return intro('Иконки', 'В Figma на странице Icon — 4 077 иконок с русскими названиями, размер и толщина линии задаются осью Size Icon (16 · 20 · 24 · 32). В стенд попадают только те, что уже используются в коде.') +
        '<section class="ds-section"><h3 class="t-h3">В коде сейчас</h3><div class="ds-icons">' + Object.keys(S.ICONS).map(function (k) { return '<figure>' + I(k) + '<figcaption class="t-caption-tight">' + k + '</figcaption></figure>'; }).join('') + '</div></section>' +
        '<section class="ds-section"><h3 class="t-h3">Размеры</h3><div class="ds-example ds">' + ['16', '20', '24', '32'].map(function (s) { return I('components', s); }).join('') + '</div></section>';
    },
    illustrations: function () {
      return intro('Иллюстрации', 'Собственных иллюстраций в системе пока нет: в компонентах и макетах на их месте стоит заглушка _Placeholder Image. Когда появятся — будут лежать здесь наборами по темам.') +
        '<section class="ds-section"><h3 class="t-h3">Заглушка</h3><div class="ds-example ds"><img src="../assets/placeholder.png" width="144" height="144" alt="Заглушка картинки"></div></section>';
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

  /* ---------- Сборка страницы ---------- */
  function render() {
    var id = location.hash.replace('#', '') || 'buttons';
    state.scope = id === 'lk' ? 'lk' : 'base';
    if (state.scope === 'base') { if (!PAGES[id] && !FOUND[id]) id = 'buttons'; state.last = id; }
    document.getElementById('side').innerHTML = side(id);
    document.getElementById('head').innerHTML = head();
    var body;
    if (state.scope === 'lk') body = intro('Личный кабинет', 'Блоки, которые есть только в кабинете инвестора, — список слева. Сейчас они собраны в экранах и прототипе и ещё не вынесены в компоненты: пункты станут доступными по мере вёрстки. Основа — цвета, типографика, сетка — у кабинета та же, что у базовой системы; каркас страницы (Header, Sidebar, Container) лежит в «Конструкторе» базовой.');
    else body = FOUND[id] ? FOUND[id]() : componentPage(id);
    var root = document.getElementById('content'); root.innerHTML = body;
    if (state.scope !== 'lk' && PAGES[id] && PAGES[id].init && (state.view[id] || 'examples') === 'examples') PAGES[id].init(root);
    document.title = 'ACCENT DS · ' + (state.scope === 'lk' ? 'Личный кабинет' : PAGES[id] ? PAGES[id].title : (FOUNDATIONS.filter(function (f) { return f[0] === id; })[0] || [0, 'Стенд'])[1]);
  }
  document.getElementById('bar').innerHTML = S.topbar('../');
  window.addEventListener('hashchange', function () { render(); window.scrollTo(0, 0); });
  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'stand-theme') render(); });
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-scope-tab]'); if (t) { location.hash = t.getAttribute('data-scope-tab') === 'lk' ? 'lk' : state.last; return; }
    var v = e.target.closest('[data-view]'); if (v) { state.view[state.last] = v.getAttribute('data-view'); return render(); }
    var c = e.target.closest('[data-code]'); if (c) { var box = document.getElementById(c.getAttribute('data-code')); box.hidden = !box.hidden; c.setAttribute('aria-expanded', String(!box.hidden)); c.textContent = box.hidden ? 'Показать код' : 'Скрыть код'; return; }
    var cp = e.target.closest('[data-copy]'); if (cp) { var src = document.querySelector(cp.getAttribute('data-copy')); if (src && navigator.clipboard) navigator.clipboard.writeText(src.textContent); cp.innerHTML = I('check'); setTimeout(function () { cp.innerHTML = I('copy'); }, 1400); return; }
    var tab = e.target.closest('.ds-example .tabs__tab'); if (tab) tab.parentNode.querySelectorAll('.tabs__tab').forEach(function (b) { b.setAttribute('aria-selected', String(b === tab)); });
  });
  render();
})();
