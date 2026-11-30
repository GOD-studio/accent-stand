/* Страницы витрины. Файл собран из ds/pages/*.js скриптом tools/build.py — руками не править. */

/* Общее для страниц витрины: регистрация страниц, иконки, разметка базовых компонентов.
   Страница: STAND.page(id, { title, lead, sections: [{ title, note, groups: [{ label, html, code, surface, layout, note }] }], props: [[атрибут, значения, по умолчанию, что делает]], init(root) })
   id — имя пункта сайдбара в нижнем регистре: accordion, multipleselect, navarrow, header… */
(function (S) {
  'use strict';
  var I = S.icon;
  S.PAGES = {};
  S.page = function (id, def) { S.PAGES[id] = def; };
  S.addIcons = function (map) { Object.keys(map).forEach(function (k) { if (!S.ICONS[k]) S.ICONS[k] = map[k]; }); };
  S.h = {};
  S.h.btn = function (type, label, o) {
    o = o || {};
    var a = ' data-type="' + type + '" data-size="' + (o.size || 'medium') + '"' + (o.state ? ' data-state="' + o.state + '"' : '') + (o.loading ? ' data-loading' : '') + (o.shimmer ? ' data-shimmer aria-hidden="true"' : '') + (o.iconOnly ? ' data-icon-only aria-label="' + (o.aria || 'Действие') + '"' : '') + (o.disabled ? ' disabled' : '');
    return '<button class="btn" type="button"' + a + '>' + (o.icon || o.iconOnly ? I('components') : '') + (o.iconOnly ? '' : '<span>' + label + '</span>') + '</button>';
  };
  S.h.typeGroup = function (type) {
    return { label: type.charAt(0).toUpperCase() + type.slice(1), html: [S.h.btn(type, 'Обычная'), S.h.btn(type, 'Недоступна', { disabled: true }), S.h.btn(type, 'Загрузка', { loading: true }), S.h.btn(type, 'С иконкой', { icon: true }), S.h.btn(type, '', { iconOnly: true })].join('\n') };
  };
  /* tabs(theme, labels, opts): opts.size 'large' · autoWidth false · platform 'mobile' · icon — иконка в каждой вкладке · counter, bubble — у первой неактивной · attrs — строка атрибутов */
  S.h.tabs = function (theme, labels, o) {
    o = o || {};
    var a = (theme ? ' data-color-theme="' + theme + '"' : '') + (o.size ? ' data-size="' + o.size + '"' : '') + (o.autoWidth === false ? ' data-auto-width="no"' : '') + (o.platform ? ' data-platform="' + o.platform + '"' : '') + (o.attrs || '');
    return '<div class="tabs" role="tablist"' + a + '>' + labels.map(function (l, i) {
      return '\n  <button class="tabs__tab" role="tab" aria-selected="' + (i === 0) + '">' + (o.icon ? I(o.icon) : '') + l + (o.counter && i === 1 ? '<span class="tabs__counter">' + o.counter + '</span>' : '') + (o.bubble && i === 1 ? '<span class="notification-badge" role="status" aria-label="Есть новое"></span>' : '') + '</button>';
    }).join('') + (o.after || '') + '\n</div>';
  };
  /* listData(o): bg 'gray' | 'white' · icon — имя иконки · iconType 'colored-icon' · before — готовая разметка слева (аватар) · title, sub · value — строка или разметка, valueSub — подпись значения, valueType · disabled, link, shimmer */
  S.h.listData = function (o) {
    var value = o.value ? (o.valueSub ? '<span>' + o.value + '</span><span class="list-data__value-subtitle">' + o.valueSub + '</span>' : o.value) : '';
    return '<div class="list-data"' + (o.bg ? ' data-background="' + o.bg + '"' : '') + (o.iconType ? ' data-icon-type="' + o.iconType + '"' : '') + (o.disabled ? ' data-state="disabled"' : '') + (o.link ? ' data-link' : '') + (o.shimmer ? ' data-shimmer aria-hidden="true"' : '') + '>' +
      (o.before ? '\n  ' + o.before : '') + (o.icon ? '\n  <span class="list-data__icon">' + I(o.icon) + '</span>' : '') +
      '\n  <span class="list-data__text"><span class="list-data__title">' + o.title + '</span>' + (o.sub ? '<span class="list-data__subtitle">' + o.sub + '</span>' : '') + '</span>' +
      (value ? '\n  <span class="list-data__value"' + (o.valueType ? ' data-value-type="' + o.valueType + '"' : '') + '>' + value + '</span>' : '') + '\n</div>';
  };
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  var TEXT = 'Тут должно быть описание того, что ты хочешь рассказать пользователю. Если текста больше одной строки — аккордеон растянется по содержимому.';
  /* o: open · state hover · shimmer */
  function accordion(o) {
    o = o || {};
    if (o.shimmer) return '<div class="accordion" data-shimmer aria-busy="true"></div>';
    return '<details class="accordion"' + (o.open ? ' open' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + '>\n  <summary class="accordion__title"><span>Заголовок аккордеона</span><span class="accordion__button">' + I('chevron-down') + '</span></summary>\n  <div class="accordion__content"><p>' + TEXT + '</p></div>\n</details>';
  }
  /* ширина примера — как у варианта в Figma: токен --accordion-width (740 и 288) */
  function box(html, mobile) { return '<div style="width:var(--accordion-width);max-width:100%"' + (mobile ? ' data-platform="mobile"' : '') + '>\n' + html + '\n</div>'; }
  function group(n, mobile) { var a = []; while (n--) a.push(accordion()); return box('<div class="accordion-group">\n' + a.join('\n') + '\n</div>', mobile); }
  S.page('accordion', {
    title: 'Accordion', lead: 'Сворачивает дополнительную информацию под заголовок — например, ответы на частые вопросы. Внутри — конечный текст, таблица параметров или простые ссылки, без сложной навигации. Кладётся на белый фон.',
    sections: [
      { title: 'Состояния · 768+', note: 'Раскрытие живое: это нативный details. Стрелка разворачивается, фон заголовка темнеет при наведении.', groups: [
        { label: 'Закрыт', layout: 'start', html: box(accordion()), code: accordion() },
        { label: 'Открыт', layout: 'start', html: box(accordion({ open: true })), code: accordion({ open: true }) },
        { label: 'Hover · закрыт', layout: 'start', html: box(accordion({ state: 'hover' })), code: accordion({ state: 'hover' }) },
        { label: 'Hover · открыт', layout: 'start', html: box(accordion({ open: true, state: 'hover' })), code: accordion({ open: true, state: 'hover' }) },
        { label: 'Shimmer', layout: 'start', html: box(accordion({ shimmer: true })), code: accordion({ shimmer: true }) }
      ] },
      { title: 'Mobile', note: 'На экранах уже 768 поля, кнопка и стиль заголовка уменьшаются сами; data-platform="mobile" включает мобильный вид явно.', groups: [
        { label: 'Закрыт · открыт · Shimmer', layout: 'top', html: [box(accordion(), true), box(accordion({ open: true }), true), box(accordion({ shimmer: true }), true)].join('\n'), code: '<div data-platform="mobile">\n' + accordion() + '\n</div>' }
      ] },
      { title: 'Accordion Group', note: 'Группа держит фиксированный зазор между аккордеонами: 12 на 768+ и 8 на Mobile.', groups: [
        { label: '768+', layout: 'start', html: group(4), code: '<div class="accordion-group">\n' + accordion() + '\n' + accordion() + '\n</div>' },
        { label: 'Mobile', layout: 'start', html: group(4, true), code: '<div class="accordion-group" data-platform="mobile">\n' + accordion() + '\n' + accordion() + '\n</div>' }
      ] }
    ],
    props: [
      ['open', 'атрибут details', '—', 'Открытое состояние (isOpened); переключается кликом и с клавиатуры'],
      ['data-platform', 'mobile', 'по ширине экрана', 'Мобильный вид явно; без атрибута включается на экранах уже 768'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон загрузки высотой закрытого аккордеона, без содержимого'],
      ['data-state', 'hover', '—', 'Только для витрины: показать наведение без курсора'],
      ['.accordion__content', 'слот', '—', 'Содержимое: текст, параметры, ссылки; зазор между блоками 16'],
      ['.accordion-group', 'обёртка', '—', 'Колонка аккордеонов с зазором 12 · 8']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'user': 'M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2M8 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0' });
  var PIC = '<span class="avatar" data-type="pic"><img src="../assets/placeholder.png?v=2" alt=""></span>';
  function letters(c) { return '<span class="avatar" data-type="letters" data-color="' + c + '">СГ</span>'; }
  function placeholder(c) { return '<span class="avatar" data-type="placeholder" data-color="' + c + '" role="img" aria-label="Нет фото">' + I('user') + '</span>'; }
  S.page('avatar', {
    title: 'Avatar', lead: 'Плитка 40 × 40 с фото, инициалами или иконкой человека. Показывает, чей это профиль, счёт или сообщение.',
    sections: [
      { title: 'Типы', groups: [
        { label: 'Pic — фото', note: 'Картинка заполняет плитку и обрезается по скруглению. Под ней серый фон — на случай прозрачного файла.', html: PIC },
        { label: 'Letters — инициалы · Red · Gray', html: [letters('red'), letters('gray')].join('\n') },
        { label: 'Placeholder — нет фото · Red · Gray', html: [placeholder('red'), placeholder('gray')].join('\n') }
      ] },
      { title: 'Цвет White', note: 'Белая плитка — для серого фона.', groups: [
        { label: 'Letters · Placeholder', surface: 'gray', html: [letters('white'), placeholder('white')].join('\n') }
      ] },
      { title: 'Загрузка', groups: [
        { label: 'Shimmer', note: 'Скелетон на время загрузки: содержимое скрыто, размер плитки сохраняется.', html: '<span class="avatar" data-shimmer aria-busy="true"></span>' }
      ] }
    ],
    props: [
      ['data-type', 'pic · letters · placeholder', 'letters', 'Что внутри: картинка <code>img</code>, две буквы или иконка человека'],
      ['data-color', 'gray · white · red', 'gray', 'Цвет плитки и содержимого. White — для серого фона, Red — акцент'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон загрузки, содержимое скрыто']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.addIcons({
    'clock': 'M12 7v5l3 3M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0',
    'bolt': 'M13 3v7h6l-8 11v-7h-6l8 -11z',
    'sparkles': 'M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zM16 6a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zM9 18a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6z',
    'currency-rubel': 'M8 19v-14h6a3 3 0 0 1 0 6h-8M14 15h-8'
  });
  function attrs(o) { return Object.keys(o).map(function (k) { return o[k] === true ? ' ' + k : (o[k] ? ' ' + k + '="' + o[k] + '"' : ''); }).join(''); }
  function each(list, base, fn) { return list.map(function (t) { var p = { theme: t }; Object.keys(base).forEach(function (k) { p[k] = base[k]; }); return fn(p); }).join('\n'); }
  var THEMES = ['green', 'blue', 'gray', 'orange', 'red'], COUNTER = ['red', 'light-blue', 'white'];

  /* StatusBadge */
  function status(o) {
    var dot = o.view === 'dot';
    var a = attrs({ 'data-view': dot ? 'dot' : 'icon', 'data-theme': o.theme || 'green', 'data-background': dot ? '' : (o.bg || 'stroke'), 'data-is-adaptive': !!o.adaptive, 'data-underline': dot && o.underline !== false, 'data-state': o.state, 'data-shimmer': !!o.shimmer });
    if (o.shimmer) return '<span class="status-badge"' + a + ' aria-hidden="true"></span>';
    return '<span class="status-badge"' + a + '>' + (dot ? '' : I('clock')) + '<span class="status-badge__caption">Статус</span>' + (!dot && o.arrow !== false ? I('chevron-down') : '') + '</span>';
  }

  /* CounterBadge */
  function counter(o) {
    var a = attrs({ 'data-type': o.total ? 'totalcount' : 'limitedcount', 'data-theme': o.theme || 'red', 'data-is-adaptive': !!o.adaptive, 'data-shimmer': !!o.shimmer });
    if (o.shimmer) return '<span class="counter-badge"' + a + ' aria-hidden="true"></span>';
    return '<span class="counter-badge"' + a + '><span>' + (o.total ? '0' : '0/0') + '</span>' + (o.icon ? I('bolt') : '') + '</span>';
  }

  /* NotificationBadge */
  function dot(size, theme) { return '<span class="notification-badge"' + attrs({ 'data-size': size, 'data-theme': theme }) + (size === 'small' ? ' role="status" aria-label="Есть новое"></span>' : '>0</span>'); }

  /* InfoBadge */
  var INFO = ['grey', 'brand', 'orange', 'red', 'black'], INFO_W = ['white-gray', 'white-brand', 'white-orange', 'white-red'];
  function info(o) {
    var a = attrs({ 'data-theme': o.theme, 'data-size': o.big ? 'big' : 'small', 'data-is-adaptive': !!o.adaptive, 'data-shimmer': !!o.shimmer });
    if (o.shimmer) return '<span class="info-badge"' + a + ' aria-hidden="true"></span>';
    if (o.big) return '<div class="info-badge"' + a + '>' + I('currency-rubel') + '<span class="info-badge__text"><span class="info-badge__title"><span class="info-badge__value">0</span><span>Статус</span></span>' + (o.subtitle === false ? '' : '<span class="info-badge__subtitle">Подпись</span>') + '</span></div>';
    return '<span class="info-badge"' + a + '>' + I('clock') + '<span>Статус</span></span>';
  }
  function w343(html) { return '<div style="width:343px">' + html + '</div>'; }

  /* TimerBadge */
  function timer(o) {
    var a = attrs({ 'data-state': o.state || 'normal', 'data-glow': !!o.glow, 'data-shimmer': !!o.shimmer });
    if (o.shimmer) return '<span class="timer-badge"' + a + ' aria-hidden="true"></span>';
    return '<span class="timer-badge"' + a + ' role="timer">' + I('clock') + '<span>00:00</span></span>';
  }

  /* PromoBadge */
  var PROMO = ['red', 'red-20', 'black', 'blue', 'gray', 'white'];
  function promo(c, size, icon) { return '<span class="promo-badge" data-color="' + c + '"' + (size ? ' data-size="' + size + '"' : '') + '>' + (icon ? I('sparkles') : '') + 'Промо</span>'; }

  S.page('badges', {
    title: 'Badges',
    lead: 'Короткие метки рядом с заголовком, строкой списка или значением: статус сущности, счётчик, точка-уведомление, сообщение об услуге, обратный отсчёт и категория промо-предложения.',
    sections: [
      { title: 'StatusBadge', note: 'Статус сущности в списке. Цвет по смыслу: green — выполнено, blue — предстоит, gray — неактивно, orange — предупреждение, red — ошибка. Когда бейджей на экране много (больше десяти), берут вид с точкой.',
        groups: [
          { label: 'View icon · background stroke', html: each(THEMES, {}, status) },
          { label: 'View icon · background white', surface: 'gray', html: each(THEMES, { bg: 'white' }, status) },
          { label: 'View icon · background soft', html: each(THEMES, { bg: 'soft' }, status) },
          { label: 'View icon · без стрелки', note: 'Стрелка стоит, когда по клику открывается подсказка с подробностями. Нет подробностей — нет стрелки.', html: each(THEMES, { arrow: false }, status) },
          { label: 'View icon · isAdaptive', note: 'Крупный вид для широких экранов.', html: each(THEMES, { adaptive: true }, status) + '\n' + status({ adaptive: true, bg: 'soft', theme: 'orange' }) },
          { label: 'View dot', html: each(THEMES, { view: 'dot' }, status) },
          { label: 'View dot · без подчёркивания · наведение', note: 'Подчёркивание — признак того, что по клику откроются подробности. При наведении точка увеличивается, линия темнеет.', html: status({ view: 'dot', theme: 'red', underline: false }) + '\n' + status({ view: 'dot', theme: 'red', state: 'hover' }) },
          { label: 'View dot · isAdaptive', html: each(THEMES, { view: 'dot', adaptive: true }, status) },
          { label: 'Shimmer', html: [status({ shimmer: true }), status({ shimmer: true, adaptive: true }), status({ shimmer: true, view: 'dot' }), status({ shimmer: true, view: 'dot', adaptive: true })].join('\n') }
        ] },
      { title: 'CounterBadge', note: 'Счётчик элементов внутри блока или раздела: «занято / всего» или просто количество.',
        groups: [
          { label: 'Type limitedCount · с иконкой · red · light-blue · white', surface: 'gray', html: each(COUNTER, { icon: true }, counter) },
          { label: 'Type limitedCount · без иконки', surface: 'gray', html: each(COUNTER, {}, counter) },
          { label: 'Type totalCount', surface: 'gray', html: each(COUNTER, { total: true }, counter) },
          { label: 'isAdaptive', surface: 'gray', html: [each(COUNTER, { icon: true, adaptive: true }, counter), each(COUNTER, { adaptive: true }, counter), each(COUNTER, { total: true, adaptive: true }, counter)].join('\n') },
          { label: 'Shimmer', html: counter({ shimmer: true }) + '\n' + counter({ shimmer: true, adaptive: true }) }
        ] },
      { title: 'NotificationBadge', note: 'Точка-уведомление: есть новое. Small — без числа, Medium и Big — с числом.',
        groups: [
          { label: 'Theme red · small · medium · big', html: [dot('small', 'red'), dot('medium', 'red'), dot('big', 'red')].join('\n') },
          { label: 'Theme black · small · medium · big', html: [dot('small', 'black'), dot('medium', 'black'), dot('big', 'black')].join('\n') }
        ] },
      { title: 'InfoBadge', note: 'Сообщает о статусе услуги или опции. Белые темы — для серого и цветного фона.',
        groups: [
          { label: 'Size small · grey · brand · orange · red · black', html: INFO.map(function (t) { return info({ theme: t }); }).join('\n') },
          { label: 'Size small · белые темы', surface: 'gray', html: INFO_W.map(function (t) { return info({ theme: t }); }).join('\n') },
          { label: 'Size small · isAdaptive', html: INFO.map(function (t) { return info({ theme: t, adaptive: true }); }).join('\n') },
          { label: 'Size big', layout: 'top', html: INFO.map(function (t) { return w343(info({ theme: t, big: true })); }).join('\n') },
          { label: 'Size big · белые темы · без подписи', surface: 'gray', layout: 'top', html: INFO_W.map(function (t) { return w343(info({ theme: t, big: true })); }).join('\n') + '\n' + w343(info({ theme: 'white-brand', big: true, subtitle: false })) },
          { label: 'Shimmer', layout: 'top', html: info({ theme: 'grey', shimmer: true }) + '\n' + info({ theme: 'grey', shimmer: true, adaptive: true }) + '\n' + w343(info({ theme: 'grey', shimmer: true, big: true })) }
        ] },
      { title: 'TimerBadge', note: 'Обратный отсчёт. Alarm — время на исходе, Glow добавляет свечение под иконкой.',
        groups: [
          { label: 'Normal · Alarm · Alarm + Glow · Shimmer', html: [timer({}), timer({ state: 'alarm' }), timer({ state: 'alarm', glow: true }), timer({ shimmer: true })].join('\n') }
        ] },
      { title: 'PromoBadge', note: 'Категория промо-предложения. Цвет закрепляется за категорией.',
        groups: [
          { label: 'Size medium · red · red-20 · black · blue · gray · white', surface: 'gray', html: PROMO.map(function (c) { return promo(c); }).join('\n') },
          { label: 'Size small', surface: 'gray', html: PROMO.map(function (c) { return promo(c, 'small'); }).join('\n') },
          { label: 'С иконкой (icon personal) · gray и white', surface: 'gray', html: [promo('gray', '', true), promo('white', '', true), promo('gray', 'small', true), promo('white', 'small', true)].join('\n') }
        ] }
    ],
    props: [
      ['.status-badge · data-view', 'icon · dot', 'icon', 'Бейдж с иконкой в рамке или точка с подписью'],
      ['.status-badge · data-theme', 'green · blue · gray · orange · red', 'green', 'Смысл статуса; красит иконку, точку и мягкий фон'],
      ['.status-badge · data-background', 'stroke · white · soft', 'stroke', 'Только для view icon: обводка, белая или мягкая плашка'],
      ['.status-badge · data-is-adaptive', 'атрибут', '—', 'Крупный вид: высота 32 (dot — 24), текст 15 / 24'],
      ['.status-badge · data-underline', 'атрибут', '—', 'Для view dot: подчёркивание, по клику есть подробности'],
      ['.status-badge · .icon после подписи', 'иконка chevron-down', '—', 'Для view icon: стрелка, по клику есть подробности'],
      ['.counter-badge · data-type', 'limitedcount · totalcount', 'limitedcount', '«0/0» или одно число'],
      ['.counter-badge · data-theme', 'red · light-blue · white', 'red', 'Цвет плашки'],
      ['.counter-badge · .icon', 'иконка справа', '—', 'Show Icon: поле справа сжимается до 4'],
      ['.counter-badge · data-is-adaptive', 'атрибут', '—', 'Высота 28, текст 15 / 18'],
      ['.notification-badge · data-size', 'small · medium · big', 'small', '8 без числа · 16 · 24'],
      ['.notification-badge · data-theme', 'red · black', 'red', 'Цвет точки'],
      ['.info-badge · data-theme', 'grey · brand · orange · red · black · white-gray · white-brand · white-orange · white-red', 'grey', 'Цвет плашки и текста'],
      ['.info-badge · data-size', 'small · big', 'small', 'Big — иконка 24, заголовок с числом и подпись, тянется на ширину'],
      ['.info-badge · data-is-adaptive', 'атрибут', '—', 'Для small: высота 32, текст 15 / 24'],
      ['.timer-badge · data-state', 'normal · alarm', 'normal', 'Цвет иконки и времени'],
      ['.timer-badge · data-glow', 'атрибут', '—', 'Свечение под иконкой'],
      ['.promo-badge · data-color', 'gray · white · red · red-20 · black · blue', 'gray', 'Цвет метки'],
      ['.promo-badge · data-size', 'medium · small', 'medium', 'Высота 24 или 20'],
      ['.promo-badge · .icon', 'иконка слева', '—', 'Вид icon personal: иконка 16 цвета Brand Red'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон загрузки у StatusBadge, CounterBadge, InfoBadge, TimerBadge'],
      ['data-state', 'hover', '—', 'Только для витрины: наведение у StatusBadge dot']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.addIcons({ 'chevron-left': 'M15 6L9 12L15 18', 'clock': 'M12 7V12L15 15M3 12C3 13.182 3.233 14.352 3.685 15.444C4.137 16.536 4.8 17.528 5.636 18.364C6.472 19.2 7.464 19.863 8.556 20.315C9.648 20.767 10.818 21 12 21C13.182 21 14.352 20.767 15.444 20.315C16.536 19.863 17.528 19.2 18.364 18.364C19.2 17.528 19.863 16.536 20.315 15.444C20.767 14.352 21 13.182 21 12C21 9.613 20.052 7.324 18.364 5.636C16.676 3.948 14.387 3 12 3C9.613 3 7.324 3.948 5.636 5.636C3.948 7.324 3 9.613 3 12Z' });
  var ACTION = 'Название действия';
  /* .Elements/BannerButtons: на красном и чёрном — Secondary и Ghost, на светлых — Primary и Outline */
  function buttons(bg) {
    var L = { size: 'large' };
    if (bg === 'gray' || bg === 'red-light') return h.btn('primary', ACTION, L) + h.btn('outline', ACTION, L);
    return h.btn('secondary', ACTION, L) + (bg === 'black' ? '' : h.btn('ghost', ACTION, L));
  }
  /* один слайд; own — фон задан на самом слайде (в карусели у слайдов он разный) */
  function slide(bg, own) {
    return '      <article class="banner__slide"' + (own ? ' data-background="' + bg + '"' : '') + '>\n        <div class="banner__content">\n          <div class="banner__info">\n            <div class="banner__text-badge">\n' +
      '              <div class="banner__top"><span class="info-badge" data-theme="white-gray">' + I('clock') + '<span>Статус</span></span><span class="banner__advertising">#реклама</span></div>\n' +
      '              <div class="banner__text">\n                <h2 class="banner__title">Заголовок баннера</h2>\n                <p class="banner__subtitle">Подзаголовок баннера</p>\n                <p class="banner__coast"><span>от</span><span class="banner__price">0 000 ₽</span></p>\n              </div>\n            </div>\n' +
      '            <div class="banner__buttons">' + buttons(bg) + '</div>\n          </div>\n' +
      '          <div class="banner__image"><img src="../assets/placeholder-plate.png?v=2" alt=""></div>\n        </div>\n      </article>';
  }
  function dots(n, type, colors) {
    var d = ''; for (var i = 0; i < n; i++) d += '<span class="banner__dot"' + (i === 0 ? ' aria-current="true"' : '') + '></span>';
    return '<div class="banner__pagination"' + (type === 'flat' ? ' data-type="flat"' : '') + (colors ? ' data-static-colors="' + colors + '"' : '') + ' aria-hidden="true">' + d + '</div>';
  }
  function arrow(dir) { return '<button class="nav-arrow banner__arrow" type="button" data-theme="white" data-size="large" data-direction="' + dir + '" aria-label="' + (dir === 'left' ? 'Предыдущий баннер' : 'Следующий баннер') + '">' + I('chevron-' + dir) + '</button>'; }
  /* o: bg — фон блока или slides — фоны слайдов карусели · platform · full · top · next */
  function banner(o) {
    var carousel = !!o.slides, list = o.slides || [o.bg];
    var a = ' data-platform="' + (o.platform || 'desktop') + '"' + (carousel ? ' data-carousel' : ' data-background="' + o.bg + '"') + (o.top ? ' data-pagination-top-in' : '') + (o.next ? ' data-show-next-slide' : '') + (o.full ? ' data-is-image-full-width' : '');
    return '<section class="banner"' + a + (carousel ? ' aria-roledescription="carousel"' : '') + ' aria-label="Промо">\n  <div class="banner__body">\n    <div class="banner__track">\n' +
      list.map(function (bg) { return slide(bg, carousel); }).join('\n') + '\n    </div>' +
      (carousel ? '\n    ' + dots(list.length, o.top ? 'flat' : 'dot', o.top ? 'light' : '') + '\n    ' + arrow('left') + '\n    ' + arrow('right') : '') + '\n  </div>\n</section>';
  }
  function w(px, html) { return '<div style="width:' + px + 'px">\n' + html + '\n</div>'; }
  function plate(bg, html) { return '<div style="display:flex;flex-direction:column;gap:24px;width:376px;padding:24px;border-radius:var(--corner-radius-l);background:var(' + bg + ')">\n' + html + '\n</div>'; }
  S.page('banner', {
    title: 'Banner',
    lead: 'Промо-баннер: метка, заголовок, подзаголовок, цена, кнопки и картинка. Один или несколько слайдов в карусели. Картинка — PNG на прозрачном фоне, на Desktop занимает правую половину.',
    sections: [
      { title: 'background', note: 'red · red-light · black · gray. На красном и чёрном кнопки Secondary и Ghost, на светлых — Primary и Outline.',
        groups: [
          { label: 'red', layout: 'column', html: banner({ bg: 'red' }) },
          { label: 'red-light', layout: 'column', html: banner({ bg: 'red-light' }) },
          { label: 'black', layout: 'column', html: banner({ bg: 'black' }) },
          { label: 'gray', layout: 'column', html: banner({ bg: 'gray' }) }
        ] },
      { title: 'isImageFullWidth', note: 'Только Desktop: картинка на всю высоту баннера. Выключают, когда композиция картинки расположена посередине.',
        groups: [
          { label: 'Картинка на всю высоту', layout: 'column', html: banner({ bg: 'red', full: true }) }
        ] },
      { title: 'Carousel', note: 'Слайды листаются прокруткой и стрелками, точки показывают текущий. Стрелки стоят в полях блока с вылетом за край слайда; на 768 и 360 их нет.',
        groups: [
          { label: 'Точки под баннером', layout: 'column', html: banner({ slides: ['red', 'gray', 'black'] }) },
          { label: 'paginationTop-in — полоски внутри баннера', layout: 'column', html: banner({ slides: ['red', 'black', 'red'], top: true }) }
        ] },
      { title: 'Platform 768 · 360', note: 'Столбик: текст, под ним картинка. На 768 текст и кнопки по центру, на 360 — слева, заголовок H2, кнопки в столбик.',
        groups: [
          { label: '768', html: w(672, banner({ bg: 'red', platform: 'tablet-768' })), code: banner({ bg: 'red', platform: 'tablet-768' }) },
          { label: '360 · статичный · карусель с краем следующего слайда · полоски внутри', layout: 'top', html: w(328, banner({ bg: 'red', platform: 'mobile' })) + '\n' + w(328, banner({ slides: ['red', 'black', 'gray'], platform: 'mobile', next: true })) + '\n' + w(328, banner({ slides: ['red', 'black', 'red'], platform: 'mobile', top: true })), code: banner({ slides: ['red', 'black'], platform: 'mobile', next: true }) }
        ] },
      { title: 'Пагинация', note: 'Type dot — точки, flat — полоски на ширину. Цвета по теме или статичные: light — для цветного и тёмного фона, dark — для светлой картинки.',
        groups: [
          { label: 'По теме · static light · static dark', layout: 'top', html: plate('--basic-base', dots(5, 'dot') + '\n' + dots(5, 'flat')) + '\n' + plate('--basic-brand-red', dots(5, 'dot', 'light') + '\n' + dots(5, 'flat', 'light')) + '\n' + plate('--static-stc-white', dots(5, 'flat', 'dark')), code: dots(5, 'dot') + '\n' + dots(5, 'flat', 'light') }
        ] }
    ],
    props: [
      ['data-background', 'red · red-light · black · gray', 'red', 'Фон и цвет текста; ставится на блок или на отдельный <code>.banner__slide</code>'],
      ['data-platform', 'desktop · tablet-1024 · tablet-768 · mobile', 'по ширине экрана', 'Platform 1280 · 1024 · 768 · 360 (1600 — по ширине экрана): колонка текста 480 · 368, ниже — столбик'],
      ['data-is-image-full-width', 'атрибут', '—', 'Desktop: картинка 448 на всю высоту вместо 16 : 10 по центру'],
      ['data-carousel', 'атрибут', '—', 'Несколько слайдов: поля под стрелки, точки под баннером'],
      ['data-pagination-top-in', 'атрибут', '—', 'Пагинация полосками внутри слайда, сверху'],
      ['data-show-next-slide', 'атрибут', '—', '360: слайд уже блока, виден край следующего'],
      ['.banner__pagination · data-type', 'flat', 'dot', 'Точки или полоски; текущий слайд — <code>aria-current="true"</code> у <code>.banner__dot</code>'],
      ['.banner__pagination · data-static-colors', 'light · dark', '—', 'Статичные цвета вместо Brand Red и Grey 2'],
      ['.banner__arrow', 'часть', '—', 'Стрелки карусели: <code>.nav-arrow</code> white large']
    ],
    init: function (root) {
      root.querySelectorAll('.banner[data-carousel]').forEach(function (b) {
        var track = b.querySelector('.banner__track'), slides = track.children, marks = b.querySelectorAll('.banner__dot');
        function current() { var best = 0, min = Infinity; for (var i = 0; i < slides.length; i++) { var d = Math.abs(slides[i].offsetLeft - track.offsetLeft - track.scrollLeft); if (d < min) { min = d; best = i; } } return best; }
        function sync() { var c = current(); marks.forEach(function (m, i) { if (i === c) m.setAttribute('aria-current', 'true'); else m.removeAttribute('aria-current'); }); }
        b.addEventListener('click', function (e) {
          var a = e.target.closest('.banner__arrow'); if (!a) return;
          var next = (current() + (a.getAttribute('data-direction') === 'left' ? -1 : 1) + slides.length) % slides.length;
          track.scrollTo({ left: slides[next].offsetLeft - track.offsetLeft, behavior: 'smooth' });
        });
        track.addEventListener('scroll', sync, { passive: true });
      });
    }
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  var TYPES = ['primary', 'secondary', 'outline', 'ghost', 'neutral'], SIZES = [['large', 'Large'], ['medium', 'Medium'], ['small', 'Small'], ['xsmall', 'ExtraSmall']];
  function sizes(type, o) { return SIZES.map(function (s) { var p = { size: s[0] }; Object.keys(o || {}).forEach(function (k) { p[k] = o[k]; }); return h.btn(type, s[1], p); }).join('\n'); }
  function states(type) { return [h.btn(type, 'Passive'), h.btn(type, 'Hover', { state: 'hover' }), h.btn(type, 'Down', { state: 'down' }), h.btn(type, 'Disabled', { disabled: true })].join('\n'); }
  S.page('buttons', {
    title: 'Button', lead: 'Кнопка запускает действие. Пять типов по важности, четыре размера, состояние загрузки не меняет ширину.',
    sections: [
      { title: 'Типы', note: 'Primary — главное действие, Secondary — второстепенное, Outline — контур, Ghost — текст без фона и полей, Neutral — чёрная, для цветных и фото-фонов.', groups: TYPES.map(h.typeGroup) },
      { title: 'Размеры', note: 'Высота 60 · 52 · 40 · 24. Иконка 24 у Large и Medium, 16 у Small и ExtraSmall.', groups: [
        { label: 'Large · Medium · Small · ExtraSmall', html: sizes('primary') },
        { label: 'С иконкой', html: sizes('primary', { icon: true }) },
        { label: 'Только иконка', html: sizes('secondary', { iconOnly: true }) },
        { label: 'Загрузка — кольцо 24 и 16', html: sizes('primary', { loading: true }) + '\n' + sizes('outline', { loading: true }) },
        { label: 'Outline · Ghost', html: sizes('outline') + '\n' + sizes('ghost') }
      ] },
      { title: 'Состояния', note: 'Passive · Hover · Down · Disabled. В витрине Hover и Down показаны принудительно.', groups: TYPES.map(function (t) { return { label: t.charAt(0).toUpperCase() + t.slice(1), html: states(t) }; }) },
      { title: 'Shimmer', groups: [{ label: 'Large · Medium · Small · ExtraSmall', html: sizes('primary', { shimmer: true }) }] }
    ],
    props: [['data-type', 'primary · secondary · outline · ghost · neutral', '—', 'Тип кнопки по важности действия'], ['data-size', 'large · medium · small · xsmall', 'medium', 'Высота 60 · 52 · 40 · 24'], ['disabled', 'атрибут', '—', 'Недоступное состояние'], ['data-loading', 'атрибут', '—', 'Preloader по центру, ширина кнопки сохраняется'], ['.icon', 'иконка перед текстом', '—', '24 в ячейке 32 у Large и Medium, 16 в ячейке 20 у Small и ExtraSmall'], ['data-icon-only', 'атрибут', '—', 'Квадратная кнопка с одной иконкой, нужен aria-label'], ['data-shimmer', 'атрибут', '—', 'Скелетон загрузки: серая плашка 155 · 139 · 105'], ['data-state', 'hover · down', '—', 'Только для витрины: показать состояние без наведения']]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'chevron-left': 'M15 6l-6 6l6 6' });
  var MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  var DOW = '<div class="calendar__days-of-week" aria-hidden="true"><span>Пн</span><span>Вт</span><span>Ср</span><span>Чт</span><span>Пт</span><span>Сб</span><span>Вс</span></div>';
  function day(n, state) {
    var a = state === 'disabled' ? ' disabled' : state === 'active' ? ' aria-pressed="true"' : state ? ' data-state="' + state + '"' : '';
    return '<button class="calendar__day" type="button"' + a + '>' + n + '</button>';
  }
  function week(cells, small) { return '<div class="calendar__week"' + (small ? ' data-size="small"' : '') + '>' + cells.join('') + '</div>'; }
  /* недели месяца с понедельника; marks — состояния по числам: { 9: 'start', 10: 'between' } */
  function weeks(y, m, small, marks) {
    marks = marks || {};
    var shift = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate(), prev = new Date(y, m, 0).getDate(), cells = [], i, k = 1, rows = [];
    for (i = 0; i < shift; i++) cells.push(day(prev - shift + 1 + i, 'disabled'));
    for (i = 1; i <= days; i++) cells.push(day(i, marks[i]));
    while (cells.length % 7) cells.push(day(k++, 'disabled'));
    for (i = 0; i < cells.length; i += 7) rows.push('\n      ' + week(cells.slice(i, i + 7), small));
    return '<div class="calendar__weeks">' + rows.join('') + '\n    </div>';
  }
  function title(y, m) { return MONTHS[m] + ' ' + y; }
  function classicPane(y, m, marks) {
    return '<div class="calendar__pane">\n    <div class="calendar__header"><button class="calendar__nav" type="button" data-calendar-nav="-1" aria-label="Предыдущий месяц">' + I('chevron-left') + '</button><p class="calendar__month" aria-live="polite">' + title(y, m) + '</p><button class="calendar__nav" type="button" data-calendar-nav="1" aria-label="Следующий месяц">' + I('chevron-right') + '</button></div>\n    ' + DOW + '\n    <hr class="divider">\n    ' + weeks(y, m, true, marks) + '\n  </div>';
  }
  function modernPane(y, m, marks) { return '<div class="calendar__pane">\n    <p class="calendar__month">' + title(y, m) + '</p>\n    ' + DOW + '\n    ' + weeks(y, m, false, marks) + '\n  </div>'; }
  var RANGE = { 9: 'start', 10: 'between', 11: 'between', 12: 'between', 13: 'between', 14: 'between', 15: 'between', 16: 'between', 17: 'between', 18: 'end' }, WITH_HOVER = { 24: 'hover' };
  Object.keys(RANGE).forEach(function (k) { WITH_HOVER[k] = RANGE[k]; });
  function classic(marks, attrs) { return '<div class="calendar"' + (attrs || '') + '>\n  ' + classicPane(2026, 11, marks) + '\n</div>'; }
  function modern(marks) { return '<div class="calendar" data-type="modern">\n  ' + modernPane(2026, 11, marks) + '\n</div>'; }
  var STATES = ['', 'hover', 'active', 'start', 'between', 'end', 'disabled'];
  function stateWeek(small) { return '<div style="width:280px">\n  ' + week(STATES.map(function (s, i) { return day(i + 1, s); }), small) + '\n</div>'; }
  S.page('calendar', {
    title: 'Calendar',
    lead: 'Календарь для выбора даты или периода. Classic листается стрелками, Modern — прокруткой месяцев. Дни вне доступного диапазона недоступны.',
    sections: [
      { title: 'Типы', note: 'Classic — компактный, дни 32 по высоте. Modern — крупные дни 38, месяцы идут друг под другом.',
        groups: [
          { label: 'Classic · Modern — выбран период', surface: 'gray', layout: 'top', html: classic(WITH_HOVER) + '\n' + modern(RANGE) },
          { label: 'Classic · Modern — выбрана одна дата', surface: 'gray', layout: 'top', html: classic({ 9: 'active' }) + '\n' + modern({ 9: 'active' }) },
          { label: 'Classic · Modern — даты не выбраны', surface: 'gray', layout: 'top', html: classic() + '\n' + modern() }
        ] },
      { title: 'Modern с прокруткой', note: 'Show Scroll: высота окна — один месяц, остальные месяцы прокручиваются. Полоса прокрутки — компонент ScrollBar.',
        groups: [
          { label: 'Show Scroll = Yes', surface: 'gray', layout: 'start', html: '<div class="calendar scroll-bar" data-type="modern" data-show-scroll tabindex="0" role="group" aria-label="Календарь">\n  ' + modernPane(2026, 11) + '\n  ' + modernPane(2027, 0) + '\n  ' + modernPane(2027, 1) + '\n</div>' }
        ] },
      { title: 'Элементы', note: 'Неделя — семь дней в ряд. Состояния дня: regular · hover · active · start · between · end · disabled.',
        groups: [
          { label: 'Week · Size regular (Day)', layout: 'start', html: stateWeek(false) },
          { label: 'Week · Size small (Day Small)', layout: 'start', html: stateWeek(true) },
          { label: 'Month · DaysOfWeek', layout: 'start', html: '<div style="width:280px">\n  <p class="calendar__month">Декабрь 2026</p>\n</div>\n<div style="width:280px">\n  ' + DOW + '\n</div>' }
        ] },
      { title: 'В работе', note: 'Живой пример: первый щелчок выбирает дату, второй — конец периода, третий начинает выбор заново. Стрелки листают месяцы.',
        groups: [{ label: 'Classic — выбор даты и периода', surface: 'gray', layout: 'start', html: classic({ 9: 'active' }, ' data-calendar-live') }] }
    ],
    props: [
      ['data-type', 'modern', 'classic', 'Classic — со стрелками и разделителем, ширина 280; Modern — без стрелок, ширина 336'],
      ['data-show-scroll', 'атрибут', '—', 'Modern: окно высотой в один месяц с прокруткой; на тот же блок ставится класс .scroll-bar'],
      ['.calendar__pane', 'div', '—', 'Один месяц: заголовок, дни недели, недели'],
      ['.calendar__header · __nav · __month', 'div · button · p', '—', 'Заголовок месяца; в Classic — со стрелками «предыдущий / следующий месяц» (нужен aria-label)'],
      ['.calendar__days-of-week', 'div', '—', 'Ряд «Пн … Вс»'],
      ['.calendar__week', 'div', '—', 'Неделя; data-size="small" — дни Small (Classic)'],
      ['.calendar__day', 'button', '—', 'День: aria-pressed="true" — выбран; data-state="start | between | end" — период; disabled — недоступен'],
      ['data-state', 'hover · active', '—', 'Только для витрины: показать состояние дня без наведения и выбора']
    ],
    init: function (root) {
      var cal = root.querySelector('[data-calendar-live]'); if (!cal) return;
      var y = 2026, m = 11, a = null, b = null;
      function paint() {
        var days = [].slice.call(cal.querySelectorAll('.calendar__day:not(:disabled)')), s = b === null ? a : Math.min(a, b), e = b === null ? a : Math.max(a, b);
        days.forEach(function (d, i) {
          d.removeAttribute('data-state'); d.removeAttribute('aria-pressed');
          if (s === null) return;
          if (s === e) { if (i === s) d.setAttribute('aria-pressed', 'true'); }
          else if (i === s) d.setAttribute('data-state', 'start'); else if (i === e) d.setAttribute('data-state', 'end'); else if (i > s && i < e) d.setAttribute('data-state', 'between');
        });
      }
      cal.addEventListener('click', function (e) {
        var nav = e.target.closest('[data-calendar-nav]'), d = e.target.closest('.calendar__day');
        if (nav) { m += Number(nav.getAttribute('data-calendar-nav')); if (m < 0) { m = 11; y -= 1; } if (m > 11) { m = 0; y += 1; } a = b = null; cal.innerHTML = classicPane(y, m); return; }
        if (!d || d.disabled) return;
        var i = [].slice.call(cal.querySelectorAll('.calendar__day:not(:disabled)')).indexOf(d);
        if (a === null || b !== null) { a = i; b = null; } else b = i;
        paint();
      });
      a = 8; /* в разметке выбрано 9-е число */
    }
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'arrow-right': 'M5 12h14M13 6l6 6l-6 6', 'bolt': 'M13 3v7h6l-8 11v-7h-6l8 -11z', 'user': 'M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2M8 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0' });
  var STACK_THEME = { onwhite: 'ongray', color: 'oncolor' };   // фон карточки → тема стека
  var BADGE_THEME = { onwhite: 'white', color: 'white' };      // фон карточки → тема счётчика CounterBadge
  function content(o) {
    if (o.type === 'illustration') return '<img class="card__image" src="../assets/placeholder.png?v=2" alt="">';
    if (o.type === 'badge') return '<span class="counter-badge" data-type="limitedcount" data-theme="' + (BADGE_THEME[o.theme] || 'red') + '"><span>0/0</span>' + I('bolt') + '</span>';
    if (o.type === 'stack') {
      var it = '<span class="stack__item">' + I('user') + '</span>', t = STACK_THEME[o.theme];
      return '<span class="stack"' + (o.size === 'small' ? '' : ' data-size="medium"') + (t ? ' data-theme="' + t + '"' : '') + ' data-platform="mobile">' + it + it + '<span class="stack__item" data-type="morecount">+2</span></span>';
    }
    return '<span class="card__icon">' + I('components') + '</span>';
  }
  /* o: type icon | illustration | badge | stack · align up · size small · theme onwhite | color · title h3 | caption */
  function card(o) {
    o = o || {};
    var a = (o.align === 'up' ? ' data-text-aligment="up"' : '') + (o.size === 'small' ? ' data-size="small"' : '') + (o.theme ? ' data-theme="' + o.theme + '"' : '') + (o.title ? ' data-title="' + o.title + '"' : '');
    return '<a class="card" href="#card"' + a + '>\n  <span class="card__content">' + content(o) + '</span>\n  <span class="card__text">\n    <span class="card__titles"><span class="card__title">' + (o.title === 'h3' ? '0 000 ₽' : 'Заголовок карточки') + '</span><span class="card__subtitle">Описание карточки</span></span>\n    <span class="card__arrow">' + I('arrow-right') + '</span>\n  </span>\n</a>';
  }
  var TYPES = ['icon', 'illustration', 'badge', 'stack'];
  /* ряд карточек фиксированной ширины, как варианты в Figma: Desktop 176, Mobile 156 */
  function grid(cards, mobile) { return '<div style="display:grid;grid-template-columns:repeat(' + cards.length + ',' + (mobile ? 156 : 176) + 'px);gap:12px;align-items:start"' + (mobile ? ' data-platform="mobile"' : '') + '>\n' + cards.join('\n') + '\n</div>'; }
  function types(o, mobile, list) { return grid((list || TYPES).map(function (t) { return card({ type: t, align: o.align, theme: o.theme, size: o.size, title: o.title }); }), mobile); }
  function layout(type, mobile, dots) {
    var c = card({ align: 'up' });
    return '<div class="card-layout" data-type="' + type + '"' + (mobile ? ' data-platform="mobile"' : '') + ' style="width:' + (mobile ? 328 : 672) + 'px">\n<div class="card-layout__cards">\n' + (mobile ? [c, c] : [c, c, c]).join('\n') + '\n</div>' + (dots || '') + '\n</div>';
  }
  /* точки под слайдером — Pagination из Carousel */
  var DOTS = '\n<div class="carousel__pagination" aria-hidden="true"><span class="carousel__dot" aria-current="true"></span><span class="carousel__dot"></span><span class="carousel__dot"></span><span class="carousel__dot"></span><span class="carousel__dot"></span></div>';
  S.page('card', {
    title: 'Card', lead: 'Плитка-ссылка на раздел или действие: сверху или снизу — иконка, иллюстрация, метка или стек, рядом заголовок с описанием и стрелка. Тянется на ширину ячейки.',
    sections: [
      { title: 'Содержимое', note: 'ContentType: Icon · Illustration · Badge (счётчик CounterBadge) · Stack. Карточка темы onGray — белая, кладётся на серый фон.', groups: [
        { label: 'TextAligment Down — текст снизу', surface: 'gray', html: types({}), code: card({}) },
        { label: 'TextAligment Up — текст сверху', surface: 'gray', html: types({ align: 'up' }), code: card({ align: 'up' }) }
      ] },
      { title: 'Тема', note: 'Theme называет фон под карточкой: onGray — белая карточка на сером, onWhite — серая на белом, Color — тёмная.', groups: [
        { label: 'onWhite', html: types({ theme: 'onwhite' }), code: card({ theme: 'onwhite' }) },
        { label: 'Color', html: types({ theme: 'color' }), code: card({ theme: 'color' }) }
      ] },
      { title: 'Mobile', note: 'На экранах уже 768 карточка сжимается сама; data-platform="mobile" включает мобильный вид явно. Size small есть только здесь, в нём нет иллюстрации.', groups: [
        { label: 'Medium · Down', surface: 'gray', html: types({}, true), code: card({}) },
        { label: 'Medium · Up', surface: 'gray', html: types({ align: 'up' }, true), code: card({ align: 'up' }) },
        { label: 'Small · Down — заголовок Caption', surface: 'gray', html: types({ size: 'small', title: 'caption' }, true, ['icon', 'badge', 'stack']), code: card({ size: 'small', title: 'caption' }) },
        { label: 'Small · Up', surface: 'gray', html: types({ size: 'small', align: 'up' }, true, ['icon', 'badge', 'stack']), code: card({ size: 'small', align: 'up' }) },
        { label: 'Small · onWhite и Color', html: grid([card({ size: 'small', title: 'caption', theme: 'onwhite' }), card({ type: 'stack', size: 'small', title: 'caption', theme: 'onwhite' }), card({ size: 'small', title: 'caption', theme: 'color' }), card({ type: 'stack', size: 'small', title: 'caption', theme: 'color' })], true), code: card({ size: 'small', title: 'caption', theme: 'color' }) }
      ] },
      { title: 'Заголовок', note: 'Ось Title текста карточки: H5 — обычный, H3 — число или сумма, Caption — мелкий. На Desktop заголовок всегда H3.', groups: [
        { label: 'Mobile · H5 · H3 · Caption', surface: 'gray', html: grid([card({}), card({ title: 'h3' }), card({ title: 'caption' })], true), code: card({ title: 'h3' }) }
      ] },
      { title: 'CardLayout', note: 'Раскладка карточек в ряд. Fill — делят ширину поровну, autoWidth — фиксированная ширина, Slider — прокручиваемый ряд с точками.', groups: [
        { label: 'Fill · Desktop', surface: 'gray', layout: 'start', html: layout('fill') },
        { label: 'autoWidth · Desktop', surface: 'gray', layout: 'start', html: layout('autowidth') },
        { label: 'Slider · Desktop — с точками (Show Pagination)', surface: 'gray', layout: 'start', html: layout('slider', false, DOTS) },
        { label: 'Fill · Mobile', surface: 'gray', layout: 'start', html: layout('fill', true) }
      ] }
    ],
    props: [
      ['data-text-aligment', 'down · up', 'down', 'Где текст: снизу (содержимое сверху) или сверху'],
      ['data-theme', 'ongray · onwhite · color', 'ongray', 'Фон под карточкой: белая · серая · тёмная карточка'],
      ['data-size', 'medium · small', 'medium', 'Small — только Mobile: поля 8, минимальная высота 84'],
      ['data-title', 'h5 · h3 · caption', 'h5', 'Стиль заголовка на Mobile; на Desktop всегда H3'],
      ['data-platform', 'mobile', 'по ширине экрана', 'Мобильный вид явно; без атрибута включается на экранах уже 768'],
      ['.card__content', 'слот', '—', 'Иконка на плашке <code>.card__icon</code>, картинка <code>.card__image</code>, бейдж или стек'],
      ['.card-layout[data-type]', 'fill · autowidth · slider', 'fill', 'Раскладка ряда карточек']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'chevron-left': 'M15 6L9 12L15 18', 'arrow-right': 'M5 12H19M13 6L19 12L13 18' });
  /* карточка слота — компонент Card с иллюстрацией */
  var CARD = '<a class="card" href="#carousel">\n        <span class="card__content"><img class="card__image" src="../assets/placeholder.png?v=2" alt=""></span>\n        <span class="card__text"><span class="card__titles"><span class="card__title">Заголовок карточки</span><span class="card__subtitle">Описание карточки</span></span><span class="card__arrow">' + I('arrow-right') + '</span></span>\n      </a>';
  function dots(n) { var d = ''; for (var i = 0; i < n; i++) d += '<span class="carousel__dot"' + (i === 0 ? ' aria-current="true"' : '') + '></span>'; return d; }
  function arrow(theme, dir) { return '<button class="nav-arrow carousel__arrow" type="button" data-theme="' + theme + '" data-direction="' + dir + '" aria-label="' + (dir === 'left' ? 'Назад' : 'Вперёд') + '">' + I('chevron-' + dir) + '</button>'; }
  /* theme light | red · n — число карточек */
  function carousel(theme, n) {
    var cards = []; for (var i = 0; i < n; i++) cards.push('      ' + CARD);
    return '<div class="carousel"' + (theme === 'red' ? ' data-nav-theme="red"' : '') + ' role="group" aria-roledescription="carousel" aria-label="Карточки">\n  <div class="carousel__row">\n    <div class="carousel__content">\n' + cards.join('\n') + '\n    </div>\n    ' +
      arrow(theme === 'red' ? 'red' : 'white', 'left') + '\n    ' + arrow(theme === 'red' ? 'red' : 'white', 'right') + '\n  </div>\n  <div class="carousel__pagination" aria-hidden="true">' + dots(5) + '</div>\n</div>';
  }
  function code(theme) { return carousel(theme, 2).replace(/(      <a class="card"[\s\S]*?<\/a>\n)(      <a class="card"[\s\S]*?<\/a>)/, '$1      <!-- …ещё карточки… -->'); }
  S.page('carousel', {
    title: 'Carousel',
    lead: 'Карусель карточек: ряд листается прокруткой и стрелками, точки показывают текущий экран. В слот кладут свои карточки — они делят ширину ряда поровну.',
    sections: [
      { title: 'navTheme', note: 'light — белые стрелки с тенью и красная текущая точка. red — красные стрелки и белые точки: для тёмного и цветного фона. Стрелки стоят по центру краёв ряда и выступают в поля блока.',
        groups: [
          { label: 'light', layout: 'column', surface: 'gray', html: carousel('light', 8), code: code('light') },
          { label: 'red', layout: 'column', html: '<div style="padding:24px;border-radius:var(--corner-radius-xl);background:var(--static-stc-black)">\n' + carousel('red', 8) + '\n</div>', code: code('red') }
        ] },
      { title: 'Ширина', note: 'В ряду шириной от 1120 — четыре карточки; уже — три, две и одна: карточка не сжимается меньше 265.',
        groups: [
          { label: 'Ряд 550 — две карточки · ряд 288 — одна', layout: 'top', surface: 'gray', html: '<div style="width:590px">\n' + carousel('light', 6) + '\n</div>\n<div style="width:328px">\n' + carousel('light', 3) + '\n</div>', code: code('light') }
        ] }
    ],
    props: [
      ['data-nav-theme', 'red', 'light', 'Цвет точек; стрелкам в разметке ставится <code>data-theme</code> white или red'],
      ['.carousel__content', 'слот', '—', 'Карточки: любые блоки, ширину делят поровну'],
      ['.carousel__arrow', 'часть', '—', 'Стрелки: <code>.nav-arrow</code> middle с <code>data-direction</code> left и right'],
      ['.carousel__pagination', 'часть', '—', 'Точки <code>.carousel__dot</code> по числу экранов; текущая — <code>aria-current="true"</code>']
    ],
    init: function (root) {
      root.querySelectorAll('.carousel').forEach(function (c) {
        var track = c.querySelector('.carousel__content'), box = c.querySelector('.carousel__pagination');
        /* шаг — ширина видимого ряда вместе с зазором; экранов — сколько раз ряд укладывается в ленту */
        function step() { return track.clientWidth - 20; }
        function pages() { return Math.max(1, Math.ceil((track.scrollWidth - 20) / step() - 0.01)); }
        function current() { var max = track.scrollWidth - track.clientWidth; return max > 0 && track.scrollLeft >= max - 2 ? pages() - 1 : Math.round(track.scrollLeft / step()); }
        function sync() {
          var n = pages(), cur = current();
          if (box.children.length !== n) { var d = ''; for (var i = 0; i < n; i++) d += '<span class="carousel__dot"></span>'; box.innerHTML = d; }
          Array.prototype.forEach.call(box.children, function (m, i) { if (i === cur) m.setAttribute('aria-current', 'true'); else m.removeAttribute('aria-current'); });
        }
        /* лента зациклена: с последнего экрана стрелка «вперёд» возвращает к первому */
        c.addEventListener('click', function (e) {
          var a = e.target.closest('.carousel__arrow'); if (!a) return;
          var back = a.getAttribute('data-direction') === 'left', cur = current(), last = pages() - 1;
          if (back && cur === 0) track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
          else if (!back && cur === last) track.scrollTo({ left: 0, behavior: 'smooth' });
          else track.scrollBy({ left: (back ? -1 : 1) * step(), behavior: 'smooth' });
        });
        track.addEventListener('scroll', sync, { passive: true });
        sync();
      });
    }
  });
})(window.STAND);

(function (S) {
  'use strict';
  // o: checked, disabled, state (hover | down), size (small), color (light), error, shimmer, required, label (false — без подписи)
  function cb(text, o) {
    o = o || {};
    var a = (o.size ? ' data-font-size="' + o.size + '"' : '') + (o.color ? ' data-color="' + o.color + '"' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + (o.error ? ' data-error' : '') + (o.shimmer ? ' data-shimmer' : '');
    var i = '<input type="checkbox"' + (o.checked ? ' checked' : '') + (o.disabled ? ' disabled' : '') + (o.error ? ' aria-invalid="true"' : '') + (o.label === false ? ' aria-label="' + text + '"' : '') + '>';
    return '<label class="checkbox"' + a + '>' + i + '<span class="checkbox__box"></span>' + (o.label === false ? '' : '<span class="checkbox__label">' + text + (o.required ? '<span class="checkbox__required">*</span>' : '') + '</span>') + '</label>';
  }
  function row(list) { return list.map(function (x) { return cb(x[0], x[1]); }).join('\n'); }
  // Color light стоит на статичных цветах — подложка тоже статичная, чтобы пример читался в обеих темах
  function onDark(html) { return '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;flex:1;margin:-24px;padding:24px;border-radius:var(--corner-radius-l);background:var(--static-stc-black)">\n' + html + '\n</div>'; }
  var T = 'Подпись чекбокса';
  var off = [[T, {}], [T, { state: 'hover' }], [T, { state: 'down' }], [T, { disabled: true }], [T, { error: true }]];
  var on = [[T, { checked: true }], [T, { checked: true, state: 'hover' }], [T, { checked: true, state: 'down' }], [T, { checked: true, disabled: true }]];
  function withOpt(list, extra) { return list.map(function (x) { var o = {}, k; for (k in x[1]) o[k] = x[1][k]; for (k in extra) o[k] = extra[k]; return [x[0], o]; }); }
  var group = '<fieldset class="checkbox-group">\n  ' + [1, 2, 3, 4, 5].map(function (n) { return cb(T, { checked: n === 2 }); }).join('\n  ') + '\n</fieldset>';

  S.page('checkbox', {
    title: 'Checkbox',
    lead: 'Чекбокс — выбор одного или нескольких пунктов из списка. Нажимается и по плашке, и по подписи; внутри настоящий input, поэтому работает с клавиатуры и в формах.',
    sections: [
      { title: 'Состояния', note: 'Hover и Down показаны принудительно через data-state; в работе это :hover и :active.',
        groups: [
          { label: 'Не выбран: Passive · Hover · Down · Disabled · Error', html: row(off) },
          { label: 'Выбран: Passive · Hover · Down · Disabled', html: row(on) }
        ] },
      { title: 'Размер подписи', groups: [
          { label: 'fontSize: Regular', html: row([[T, {}], [T, { checked: true }]]) },
          { label: 'fontSize: Small', html: row(withOpt(off, { size: 'small' })) + '\n' + row(withOpt(on, { size: 'small' })) }
        ] },
      { title: 'Color: Light', note: 'Для тёмного фона: плашка белая, галочка чёрная. Цвета статичные и с темой не меняются.',
        groups: [
          { label: 'Не выбран: Passive · Hover · Down · Disabled · Error', html: onDark(row(withOpt(off, { color: 'light' }))), code: row(withOpt(off, { color: 'light' })) },
          { label: 'Выбран: Passive · Hover · Down · Disabled', html: onDark(row(withOpt(on, { color: 'light' }))), code: row(withOpt(on, { color: 'light' })) },
          { label: 'fontSize: Small', html: onDark(row(withOpt([off[0], on[0], off[3], on[3]], { color: 'light', size: 'small' }))), code: row(withOpt([off[0], on[0], off[3], on[3]], { color: 'light', size: 'small' })) }
        ] },
      { title: 'Подпись', groups: [
          { label: 'Required · без подписи (Show Label = false)', html: row([[T, { required: true }], [T, { label: false }], [T, { label: false, checked: true }]]), note: 'Без видимой подписи чекбоксу нужен aria-label.' },
          { label: 'Shimmer: Regular · Small', html: row([[T, { shimmer: true }], [T, { shimmer: true, size: 'small' }]]) }
        ] },
      { title: 'Checkbox Group', note: 'Вертикальный список, зазор 8. Пример живой.',
        groups: [{ label: 'Группа из пяти', layout: 'start', html: group }] }
    ],
    props: [
      ['input checked', 'атрибут', '—', 'Выбранное состояние (Checked = Yes)'],
      ['input disabled', 'атрибут', '—', 'Недоступное состояние'],
      ['data-font-size', 'regular · small', 'regular', 'Подпись 15 / 24 или 12 / 18'],
      ['data-color', 'dark · light', 'dark', 'Dark — для светлого фона, Light — для тёмного'],
      ['data-error', 'атрибут', '—', 'Рамка ошибки; полю добавить aria-invalid="true"'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон на время загрузки'],
      ['.checkbox__required', 'элемент', '—', 'Звёздочка обязательного поля после подписи'],
      ['data-state', 'hover · down', '—', 'Только для витрины: показать состояние без наведения']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'x': 'M18 6l-12 12M6 6l12 12' });
  // o: checked, disabled, state (hover | opened), theme (gray), color (black), type (filter), shimmer, icon / counter / arrow (false — убрать), badge, reset, text, mobile
  function chip(o) {
    o = o || {};
    var a = (o.type ? ' data-type="' + o.type + '"' : '') + (o.theme ? ' data-color-theme="' + o.theme + '"' : '') + (o.color ? ' data-color="' + o.color + '"' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + (o.mobile ? ' data-platform="mobile"' : '');
    if (o.shimmer) return '<span class="chip" data-shimmer aria-busy="true"' + a + '></span>';
    var filter = o.type === 'filter';
    var inner = (o.icon === false ? '' : I('components')) + (filter ? '' : '<span class="chip__caption">' + (o.text || 'Название чипса') + '</span>') +
      (o.counter === false || (filter && !o.checked) ? '' : '<span class="chip__counter">6</span>') + (filter || o.arrow === false ? '' : '<span class="chip__arrow">' + I('components') + '</span>');
    var badge = o.badge ? '<span class="promo-badge" data-color="red" data-size="small">Промо</span>' : '';
    if (o.reset) return '<span class="chip" data-checked' + a + '>' + badge + '<button class="chip__action" type="button" aria-pressed="true">' + inner + '</button><button class="chip__reset" type="button" aria-label="Сбросить">' + I('x') + '</button></span>';
    return '<button class="chip" type="button" aria-pressed="' + !!o.checked + '"' + a + (filter ? ' aria-label="Фильтры"' : '') + (o.state === 'opened' ? ' aria-expanded="true"' : '') + (o.disabled ? ' disabled' : '') + '>' + badge + inner + '</button>';
  }
  function row(list) { return list.map(chip).join('\n'); }
  function withOpt(list, extra) { return list.map(function (x) { var o = {}, k; for (k in x) o[k] = x[k]; for (k in extra) o[k] = extra[k]; return o; }); }
  var states = [{}, { checked: true }, { state: 'hover' }, { state: 'opened' }, { disabled: true }];
  var fstates = [{ type: 'filter' }, { type: 'filter', checked: true }, { type: 'filter', state: 'hover' }, { type: 'filter', state: 'opened' }, { type: 'filter', disabled: true }];
  function chips(o) {
    o = o || {};
    var names = ['Все', 'Название чипса', 'Название чипса', 'Название чипса', 'Название чипса', 'Название чипса', 'Ещё'];
    var a = (o.scroll ? ' data-scrollable' : '') + (o.theme ? ' data-color-theme="' + o.theme + '"' : '') + (o.color ? ' data-color="' + o.color + '"' : '') + (o.mobile ? ' data-platform="mobile"' : '');
    return '<div class="chips" role="group" aria-label="Фильтр"' + a + '>\n  ' + names.slice(0, o.n || 7).map(function (t, i) { return chip({ text: t, checked: i === 0, icon: false, counter: false, arrow: false }); }).join('\n  ') + '\n</div>';
  }
  // ChipsSuggest
  function sug(o) {
    o = o || {};
    var a = (o.size ? ' data-size="' + o.size + '"' : '') + (o.theme ? ' data-color-theme="' + o.theme + '"' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + (o.mobile ? ' data-platform="mobile"' : '');
    if (o.shimmer) return '<span class="chips-suggest__item" data-shimmer aria-busy="true"' + a + '></span>';
    return '<button class="chips-suggest__item" type="button"' + a + '>' + (o.icon === false ? '' : I('components')) + '<span>Быстрое действие</span></button>';
  }
  function srow(list) { return list.map(sug).join('\n'); }
  function suggest(o) {
    o = o || {};
    var a = (o.scroll ? ' data-scrollable' : '') + (o.size ? ' data-size="' + o.size + '"' : '') + (o.theme ? ' data-color-theme="' + o.theme + '"' : '') + (o.mobile ? ' data-platform="mobile"' : '');
    return '<div class="chips-suggest"' + a + '>\n  ' + [1, 2, 3, 4, 5].map(function () { return sug({ icon: o.icon }); }).join('\n  ') + '\n</div>';
  }
  function phone(html) { return '<div style="width:360px;max-width:100%">\n' + html + '\n</div>'; }
  var sstates = [{}, { state: 'hover' }, { state: 'down' }];

  S.page('chips', {
    title: 'Chips',
    lead: 'Чипсы — компактные переключатели в ряд. Chips фильтруют контент под собой: категории, периоды, значения фильтра. ChipsSuggest — группа кнопок быстрых действий.',
    sections: [
      { title: 'Chip', note: 'Чипс-фильтр. Выбранное состояние — aria-pressed="true". Hover и opened показаны принудительно через data-state.',
        groups: [
          { label: 'Default · Checked · Hover · Opened · Disabled', html: row(states) },
          { label: 'color: black', html: row(withOpt([{}, { checked: true }], { color: 'black' })) },
          { label: 'theme: gray — для серого фона', surface: 'gray', html: row(withOpt(states, { theme: 'gray' })) },
          { label: 'type: filter — Default · Checked · Hover · Opened · Disabled · Checked black', html: row(fstates) + '\n' + chip({ type: 'filter', checked: true, color: 'black' }), note: 'Кнопка открытия фильтров: только иконка, у выбранного — счётчик применённых фильтров.' },
          { label: 'Части: без иконки · без счётчика · без стрелки · только подпись', html: row([{ icon: false }, { counter: false }, { arrow: false }, { icon: false, counter: false, arrow: false }]) },
          { label: 'badge · ResetButton', html: '<div style="display:flex;gap:12px;padding-top:16px">\n' + chip({ badge: true }) + '\n' + chip({ reset: true }) + '\n</div>', note: 'Бейдж — PromoBadge Small над правым краем. Сброс — отдельная кнопка внутри выбранного чипса, поэтому корень здесь не button.' },
          { label: 'Shimmer', html: chip({ shimmer: true }) },
          { label: 'platform: 360', html: row(withOpt([{}, { checked: true }, { type: 'filter' }, { type: 'filter', checked: true }, { shimmer: true }], { mobile: true })), note: 'Высота 32. На экранах уже 768 включается сама, в витрине — через data-platform="mobile".' }
        ] },
      { title: 'Chips', note: 'Ряд чипсов со слотом Items. Пример живой: выбирается один чипс.',
        groups: [
          { label: 'isScrollable: false — перенос на новую строку', layout: 'column', html: chips() },
          { label: 'isScrollable: true — прокрутка по горизонтали', layout: 'column', html: '<div style="width:672px;max-width:100%">\n' + chips({ scroll: true }) + '\n</div>' },
          { label: 'color: black', layout: 'column', html: chips({ color: 'black', n: 4 }) },
          { label: 'theme: gray', layout: 'column', surface: 'gray', html: chips({ theme: 'gray', n: 4 }) },
          { label: 'platform: 360 · isScrollable', layout: 'start', html: phone(chips({ scroll: true, mobile: true })) }
        ] },
      { title: 'ChipsSuggest', note: 'Быстрые действия. Theme White стоит на сером фоне, Theme Gray — на белом.',
        groups: [
          { label: 'Theme: White — Default · Hover · Down', surface: 'gray', html: srow(sstates) },
          { label: 'Theme: Gray — Default · Hover · Down', html: srow(withOpt(sstates, { theme: 'gray' })) },
          { label: 'Size: medium · small · WithIcon: false · Shimmer', surface: 'gray', html: srow([{}, { size: 'small' }, { icon: false }, { size: 'small', icon: false }, { shimmer: true }, { shimmer: true, size: 'small' }]) },
          { label: 'Ряд · isScrollable: false', layout: 'column', surface: 'gray', html: suggest() },
          { label: 'Ряд · Theme: Gray · Size: small · isScrollable: true', layout: 'column', html: '<div style="width:672px;max-width:100%">\n' + suggest({ theme: 'gray', size: 'small', scroll: true }) + '\n</div>' },
          { label: 'Platform: 360 — Size medium · small, ряд с прокруткой', layout: 'start', surface: 'gray', html: phone('<div class="chips-suggest" data-platform="mobile">\n' + srow([{}, { size: 'small' }, { icon: false }, { shimmer: true }]) + '\n</div>') + '\n' + phone(suggest({ mobile: true, scroll: true })) }
        ] }
    ],
    props: [
      ['.chip aria-pressed', 'true · false', 'false', 'Выбранный чипс (checked)'],
      ['.chip data-type', 'default · filter', 'default', 'filter — кнопка открытия фильтров: иконка и счётчик'],
      ['.chip data-color', 'default · black', 'default', 'Цвет выбранного чипса: красный или чёрный'],
      ['data-color-theme', 'white · gray', 'white', 'Свойство theme: на каком фоне стоит чипс. Работает у .chip, .chips, .chips-suggest и его элемента'],
      ['.chip disabled', 'атрибут', '—', 'Недоступный чипс'],
      ['.chip aria-expanded', 'true', '—', 'Состояние opened: открыт список или окно фильтра'],
      ['.chip__caption · __counter · __arrow · __reset', 'элементы', '—', 'Подпись, счётчик, стрелка (show Arrow), кнопка сброса (ResetButton)'],
      ['.chips · .chips-suggest data-scrollable', 'атрибут', '—', 'Ряд в одну строку с прокруткой вместо переноса'],
      ['.chips-suggest__item data-size', 'medium · small', 'medium', 'Высота 40 или 32; на платформе 360 — 32 с текстом 15 или 12'],
      ['data-platform', 'mobile', '—', 'Вид платформы 360 на широком экране'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон на время загрузки'],
      ['data-state', 'hover · opened · down', '—', 'Только для витрины: показать состояние без наведения']
    ],
    init: function (root) {
      /* Ряд с прокруткой показывает только целые элементы: ширина подрезается до последнего чипса, который помещается */
      function fit() {
        Array.prototype.forEach.call(root.querySelectorAll('.chips[data-scrollable], .chips-suggest[data-scrollable]'), function (el) {
          el.style.width = '';
          var max = el.clientWidth, gap = parseFloat(getComputedStyle(el).columnGap) || 0, w = 0, n = 0;
          Array.prototype.some.call(el.children, function (c) { var cw = c.getBoundingClientRect().width, next = w + (n ? gap : 0) + cw; if (next > max + .5) return true; w = next; n += 1; });
          if (n && n < el.children.length) el.style.width = Math.ceil(w) + 'px';
        });
      }
      fit(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
      root.addEventListener('click', function (e) {
        var c = e.target.closest('.chips .chip');
        if (!c) return;
        c.parentNode.querySelectorAll('.chip').forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
      });
    }
  });
})(window.STAND);

(function (S) {
  'use strict';
  /* контейнер с подписью-заглушкой в слоте; высота задана только для примера — у самого блока её нет */
  function box(platform, content, text, h) {
    return '<div class="container" data-platform="' + platform + '"' + (content === 'narrow' ? ' data-content="narrow"' : '') + ' style="height:' + (h || 240) + 'px">\n  <div class="container__content" style="display:grid;place-items:center;padding:16px;text-align:center"><span class="t-paragraph-wide" style="color:var(--basic-grey-3)">' + text + '</span></div>\n</div>';
  }
  function code(platform, content) {
    return '<div class="container" data-platform="' + platform + '"' + (content === 'narrow' ? ' data-content="narrow"' : '') + '>\n  <div class="container__content">…секции страницы…</div>\n</div>';
  }
  var FULL = 'Контент на всю ширину — 12 колонок', NARROW = 'Контент — 8 колонок (Accordion/Width 740)';
  S.page('container', {
    title: 'Container',
    lead: 'Контейнер страницы по сетке ACCENT: держит ширину, боковые поля и зазор между секциями. Вертикальных полей нет — ритм по вертикали задают секции и компоненты.',
    sections: [
      { title: 'Content', note: 'full — контент на всю ширину сетки. narrow — колонка 740 для внутренних страниц без широкого контента. В витрине контейнер тянется на ширину карточки: поля те же, что у 1280.',
        groups: [
          { label: 'Platform 1280 · full — поля 80, зазор 20', layout: 'column', html: box('desktop', 'full', FULL), code: code('desktop', 'full') },
          { label: 'Platform 1280 · narrow', layout: 'column', html: box('desktop', 'narrow', NARROW), code: code('desktop', 'narrow') }
        ] },
      { title: 'Platform', note: 'Режим берётся по ширине экрана; data-platform задаёт его явно. Серым показаны поля, белым — область контента.',
        groups: [
          { label: 'Platform 1024 · full — поля 64, зазор 20', layout: 'column', html: box('tablet-1024', 'full', FULL), code: code('tablet-1024', 'full') },
          { label: 'Platform 1024 · narrow', layout: 'column', html: box('tablet-1024', 'narrow', NARROW), code: code('tablet-1024', 'narrow') },
          { label: 'Platform 768 · full — поля 48, зазор 20', layout: 'column', html: box('tablet-768', 'full', FULL), code: code('tablet-768', 'full') },
          { label: 'Platform 360 · full — поля 16, зазор 16', layout: 'column', html: box('mobile', 'full', 'Контент на всю ширину — 4 колонки'), code: code('mobile', 'full') }
        ] }
    ],
    props: [
      ['data-platform', 'desktop · tablet-1024 · tablet-768 · mobile', 'по ширине экрана', 'Platform 1280 · 1024 · 768 · 360: ширина 1280 · 1024 · 768 · 360, поля 80 · 64 · 48 · 16, зазор 20 · 20 · 20 · 16'],
      ['data-content', 'narrow', 'full', 'Колонка контента 740 вместо всей ширины; у 768 и 360 варианта narrow нет'],
      ['.container__content', 'слот', '—', 'Область контента: секции страницы']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var h = S.h;
  var TEXT = 'Тут должно быть описание того, что произошло и что делать дальше. Если текста больше одной строки — блок растянется по содержимому.';
  /* o: mobile · full (ButtonFullWidth) · link primary | text · fullscreen · noLink · noButtons */
  function view(o) {
    var a = (o.mobile ? ' data-platform="mobile"' : '') + (o.fullscreen ? ' data-is-fullscreen' : '') + (o.full ? ' data-button-full-width' : '') + (o.link === 'text' ? ' data-link-type="text"' : '');
    var buttons = o.noButtons ? '' : '\n  <div class="content-view__actions">\n    <div class="content-view__buttons">\n      ' + h.btn('primary', 'Обновить') + (o.noLink ? '' : '\n      ' + h.btn(o.link === 'text' ? 'ghost' : 'secondary', 'Перейти')) + '\n    </div>\n  </div>';
    return '<div class="content-view"' + a + '>\n  <div class="content-view__main">\n    <img class="content-view__illustration" src="../assets/placeholder.png?v=2" alt="">\n    <div class="content-view__text">\n      <h3 class="content-view__title">Заголовок состояния</h3>\n      <p class="content-view__description">' + TEXT + '</p>\n    </div>\n  </div>' + buttons + '\n</div>';
  }
  /* ширина варианта в Figma — 360; у полноэкранного ещё и высота 560 */
  function w(html, height) { return '<div style="width:360px' + (height ? ';height:' + height + 'px' : '') + '">\n' + html + '\n</div>'; }
  S.page('contentview', {
    title: 'ContentView',
    lead: 'Экран состояния: пусто, ошибка, успех или ожидание — иллюстрация, заголовок, текст и кнопки. Не кладите его на серый фон: иллюстрация и текст теряют контраст.',
    sections: [
      { title: 'Platform 768+', note: 'Кнопки стоят в ряд по содержимому. LinkType: primary — вторая кнопка Secondary, text — Ghost.',
        groups: [
          { label: 'LinkType primary · text', layout: 'top', html: w(view({ link: 'primary' })) + '\n' + w(view({ link: 'text' })), code: view({ link: 'primary' }) }
        ] },
      { title: 'Platform Mobile', note: 'Кнопки в столбик. ButtonFullWidth растягивает их на ширину блока.',
        groups: [
          { label: 'ButtonFullWidth · LinkType primary · text', layout: 'top', html: w(view({ mobile: true, full: true, link: 'primary' })) + '\n' + w(view({ mobile: true, full: true, link: 'text' })), code: view({ mobile: true, full: true, link: 'primary' }) },
          { label: 'Кнопки по содержимому · LinkType primary · text', layout: 'top', html: w(view({ mobile: true, link: 'primary' })) + '\n' + w(view({ mobile: true, link: 'text' })), code: view({ mobile: true, link: 'primary' }) }
        ] },
      { title: 'isFullscreen', note: 'Когда у экрана нет другого контента: блок занимает всю высоту, картинка с текстом по центру, кнопки прижаты к низу.',
        groups: [
          { label: 'Mobile · на всю высоту · ButtonFullWidth · по содержимому', layout: 'top', html: w(view({ mobile: true, fullscreen: true, full: true, link: 'primary' }), 560) + '\n' + w(view({ mobile: true, fullscreen: true, link: 'primary' }), 560), code: view({ mobile: true, fullscreen: true, full: true, link: 'primary' }) }
        ] },
      { title: 'Состав', note: 'Текст, вторая кнопка и кнопки целиком — необязательные: убираются из разметки.',
        groups: [
          { label: 'Без второй кнопки · без кнопок', layout: 'top', html: w(view({ noLink: true })) + '\n' + w(view({ noButtons: true })), code: view({ noButtons: true }) }
        ] }
    ],
    props: [
      ['data-platform', 'mobile', 'по ширине экрана', 'Platform Mobile: кнопки в столбик, заголовок H3 18 / 24; 768+ — в ряд, H3 20 / 28'],
      ['data-button-full-width', 'атрибут', '—', 'Mobile: кнопки на ширину блока; без атрибута — по содержимому'],
      ['data-link-type', 'text', 'primary', 'Вторая кнопка — Ghost (в разметке ставится <code>.btn</code> типа ghost)'],
      ['data-is-fullscreen', 'атрибут', '—', 'Блок на всю высоту родителя, кнопки прижаты к низу'],
      ['.content-view__illustration', 'img 144 × 144', '—', 'Иллюстрация состояния из набора Illustration'],
      ['.content-view__actions', 'часть', '—', 'Кнопки; необязательная часть, как и текст']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'minus': 'M5 12h14', 'plus': 'M12 5v14M5 12h14' });
  // o: size (medium | large), disabled, shimmer, value, min, max, minus / plus — состояние кнопки для витрины (hover | disabled)
  function btn(type, label, state, off) {
    return '<button class="counter__button" type="button" data-type="' + type + '"' + (state === 'hover' ? ' data-state="hover"' : '') + (off || state === 'disabled' ? ' disabled' : '') + ' aria-label="' + label + '">' + I(type) + '</button>';
  }
  function counter(o) {
    o = o || {};
    var a = (o.size ? ' data-size="' + o.size + '"' : '') + (o.disabled ? ' data-disabled' : '') + (o.shimmer ? ' data-shimmer aria-busy="true"' : '') + (o.min !== undefined ? ' data-min="' + o.min + '"' : '') + (o.max !== undefined ? ' data-max="' + o.max + '"' : '');
    return '<div class="counter" role="group" aria-label="Количество"' + a + '>\n  ' + btn('minus', 'Уменьшить', o.minus, o.disabled) + '\n  <output class="counter__body">' + (o.value === undefined ? 5 : o.value) + '</output>\n  ' + btn('plus', 'Увеличить', o.plus, o.disabled) + '\n</div>';
  }
  S.page('counter', {
    title: 'Counter',
    lead: 'Счётчик количества: кнопка «−», поле с числом, кнопка «+». Для небольших целых значений, которые удобнее менять шагом, чем вводить.',
    sections: [
      { title: 'Размеры', note: 'Примеры живые: значение меняется кнопками в пределах data-min и data-max, на границе кнопка выключается.',
        groups: [{ label: 'Small 32 · Medium 40 · Large 52', html: [counter({ min: 0, max: 10 }), counter({ size: 'medium', min: 0, max: 10 }), counter({ size: 'large', min: 0, max: 10 })].join('\n') }] },
      { title: 'Состояния', groups: [
          { label: 'Кнопка: Passive · Hover · Disabled', html: [counter(), counter({ plus: 'hover' }), counter({ value: 0, minus: 'disabled' })].join('\n'), note: 'Hover показан принудительно через data-state. Disabled у одной кнопки — значение на границе.' },
          { label: 'Disabled: Small · Medium · Large', html: [counter({ disabled: true }), counter({ size: 'medium', disabled: true }), counter({ size: 'large', disabled: true })].join('\n') },
          { label: 'Shimmer: Small · Medium · Large', html: [counter({ shimmer: true }), counter({ size: 'medium', shimmer: true }), counter({ size: 'large', shimmer: true })].join('\n') }
        ] }
    ],
    props: [
      ['data-size', 'small · medium · large', 'small', 'Высота 32 · 40 · 52'],
      ['data-disabled', 'атрибут', '—', 'Счётчик выключен целиком; обеим кнопкам добавить disabled'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон на время загрузки'],
      ['data-min · data-max', 'число', '—', 'Границы значения для поведения из витрины'],
      ['.counter__button data-type', 'minus · plus', '—', 'Сторона кнопки и её скругление'],
      ['.counter__button disabled', 'атрибут', '—', 'Кнопка недоступна: значение на границе'],
      ['data-state', 'hover', '—', 'Только для витрины: показать состояние без наведения']
    ],
    init: function (root) {
      function sync(c) {
        var v = Number(c.querySelector('.counter__body').textContent), min = c.getAttribute('data-min'), max = c.getAttribute('data-max');
        c.querySelector('[data-type="minus"]').disabled = min !== null && v <= Number(min);
        c.querySelector('[data-type="plus"]').disabled = max !== null && v >= Number(max);
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('.counter__button'), c = b && b.closest('.counter');
        if (!c || !c.hasAttribute('data-min') || c.hasAttribute('data-disabled')) return;
        var out = c.querySelector('.counter__body');
        out.textContent = Number(out.textContent) + (b.getAttribute('data-type') === 'plus' ? 1 : -1);
        sync(c);
      });
    }
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  /* Пункт Elements / Item: o.icon — With icon yes, o.only — With icon only, o.state — hover | active | disabled */
  function item(o) {
    o = o || {};
    var dis = o.state === 'disabled';
    var a = (o.only ? ' data-with-icon="only" aria-label="Пункт списка"' : '') + (o.state && !dis ? ' data-state="' + o.state + '"' : '') + (dis ? ' disabled' : '') + (o.state === 'active' ? ' aria-current="true"' : '');
    return '<button class="item" type="button" role="menuitem"' + a + '>' + (o.icon || o.only ? I('components') : '') + (o.only ? '' : '<span>' + (o.label || 'Пункт списка') + '</span>') + '</button>';
  }
  function list(n, o) {
    o = o || {};
    var rows = [];
    for (var i = 0; i < n; i++) rows.push('  ' + item({ icon: o.icon, state: o.active === i ? 'active' : '' }));
    return '<div class="dropdown" role="menu"' + (o.scroll ? ' data-scroll tabindex="0"' : '') + (o.attrs || '') + '>\n' + rows.join('\n') + '\n</div>';
  }
  var STATES = [['Passive', ''], ['Hover', 'hover'], ['Active', 'active'], ['Disabled', 'disabled']];
  function states(o) { return STATES.map(function (s) { var p = { state: s[1] }; Object.keys(o).forEach(function (k) { p[k] = o[k]; }); return item(p); }).join('\n'); }

  S.page('dropdown', {
    title: 'Dropdown',
    lead: 'Выпадающий список: белая панель с тенью и пунктами Elements / Item. Тот же пункт работает в навигации — из него собран сайдбар кабинета и сайдбар этого стенда.',
    sections: [
      { title: 'Drop down', note: 'Панель шириной 384 с полями 16. Пункты кладутся в неё как есть — без иконки или с иконкой.',
        groups: [
          { label: 'Scroll no · With icon no', surface: 'gray', layout: 'top', html: list(7) },
          { label: 'Scroll no · With icon yes', surface: 'gray', layout: 'top', html: list(7, { icon: true }) },
          { label: 'Scroll yes', note: 'Список выше 320 прокручивается, бегунок 4 × 48 стоит в правом поле.', surface: 'gray', layout: 'top', html: list(10, { scroll: true }) + '\n' + list(10, { scroll: true, icon: true }) },
          { label: 'Выбранный пункт', surface: 'gray', layout: 'top', html: list(4, { active: 1 }) + '\n' + list(4, { active: 1, icon: true }) },
          { label: 'Группы пунктов', note: 'Между группами ставится линия Elements / Divider.', surface: 'gray', layout: 'top', html: '<div class="dropdown" role="menu">\n  ' + item({ icon: true }) + '\n  ' + item({ icon: true }) + '\n  <hr class="divider">\n  ' + item({ icon: true }) + '\n</div>' }
        ] },
      { title: 'Elements / Item', note: 'Состояния пункта: Passive · Hover · Active · Disabled. Active — выбранный пункт списка или текущая страница в навигации.',
        groups: [
          { label: 'With icon no', layout: 'column', html: '<div style="width:384px">\n' + states({}) + '\n</div>' },
          { label: 'With icon yes', layout: 'column', html: '<div style="width:384px">\n' + states({ icon: true }) + '\n</div>' },
          { label: 'With icon only', note: 'Плитка 48 × 48 для свёрнутой навигации. Нужен aria-label.', html: states({ only: true }) },
          { label: 'Ссылка в навигации', note: 'Текущая страница отмечается aria-current="page", недоступный пункт — aria-disabled="true".', layout: 'column', html: '<nav style="width:260px" aria-label="Пример навигации">\n<a class="item" href="#dropdown" aria-current="page">' + I('components') + '<span>Текущий раздел</span></a>\n<a class="item" href="#dropdown">' + I('components') + '<span>Раздел</span></a>\n<a class="item" aria-disabled="true">' + I('components') + '<span>Скоро</span></a>\n</nav>' }
        ] },
      { title: 'Поведение', note: 'Панель открывается под кнопкой, закрывается выбором пункта, клавишей Esc и уходом фокуса.',
        groups: [
          { label: 'Открыть и выбрать', layout: 'start', html: '<div style="position:relative;height:300px" data-dd>\n' + h.btn('secondary', 'Выбрать пункт', { size: 'small' }).replace('<button', '<button data-dd-toggle aria-haspopup="menu" aria-expanded="false"') + '\n<div style="position:absolute;left:0;top:48px;z-index:2">' + list(4, { icon: true, attrs: ' hidden' }) + '</div>\n</div>' }
        ] }
    ],
    props: [
      ['.dropdown', 'панель', '—', 'Ширина 384, поля 16, радиус L, тень 0 8 28 / 10 %'],
      ['.dropdown · data-scroll', 'атрибут', '—', 'Высота не больше 320, вертикальная прокрутка, бегунок в правом поле'],
      ['.dropdown · hidden', 'атрибут', '—', 'Панель закрыта'],
      ['.item · .icon', 'иконка слева', '—', 'With icon yes: иконка 24 в ячейке 32, поля 8 / 16 / 8 / 12'],
      ['.item · data-with-icon', 'only', '—', 'Плитка 48 × 48 с одной иконкой'],
      ['.item · data-state', 'hover · active · disabled', 'passive', 'Состояние пункта; hover — только для витрины'],
      ['.item · aria-current', 'page · true', '—', 'Текущая страница или выбранный пункт — вид Active'],
      ['.item · disabled / aria-disabled', 'атрибут · true', '—', 'Недоступный пункт: кнопка — disabled, ссылка — aria-disabled'],
      ['.divider', 'hr', '—', 'Линия между группами пунктов']
    ],
    init: function (root) {
      var box = root.querySelector('[data-dd]'); if (!box) return;
      var btn = box.querySelector('[data-dd-toggle]'), menu = box.querySelector('.dropdown');
      function set(open) { menu.hidden = !open; btn.setAttribute('aria-expanded', String(open)); }
      btn.addEventListener('click', function () { set(menu.hidden); });
      menu.addEventListener('click', function (e) {
        var it = e.target.closest('.item'); if (!it) return;
        menu.querySelectorAll('.item').forEach(function (x) { x.removeAttribute('data-state'); x.removeAttribute('aria-current'); });
        it.setAttribute('data-state', 'active'); it.setAttribute('aria-current', 'true'); set(false); btn.focus();
      });
      box.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); btn.focus(); } });
      box.addEventListener('focusout', function (e) { if (e.relatedTarget && !box.contains(e.relatedTarget)) set(false); });
    }
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'rotate-clockwise': 'M4.05 11C4.303 9.071 5.25 7.3 6.715 6.019C8.179 4.737 10.06 4.034 12.006 4.04C13.952 4.046 15.829 4.76 17.286 6.05C18.742 7.34 19.679 9.117 19.92 11.048C20.162 12.978 19.691 14.931 18.597 16.54C17.502 18.148 15.859 19.303 13.975 19.788C12.09 20.272 10.094 20.053 8.359 19.172C6.624 18.291 5.27 16.808 4.55 15M4.05 20V15H9.05' });
  var TITLE = 'Не удалось загрузить данные', TEXT = 'Описание ошибки загрузки: что произошло и что делать дальше.';
  /* o: dir vertical | horisontal · big · caching · color (on color) · w — ширина примера, как у варианта в Figma */
  function el(o) {
    var size = o.caching ? 'xsmall' : (o.big && o.dir === 'vertical' ? 'medium' : 'small');
    var btn = '<button class="btn" type="button" data-type="' + (o.color ? 'secondary' : 'primary') + '" data-size="' + size + '" data-icon-only aria-label="Повторить загрузку">' + I('rotate-clockwise') + '</button>';
    var text = '<div class="error-load__text"><p class="error-load__title">' + TITLE + '</p>' + (o.big ? '<p class="error-load__description">' + TEXT + '</p>' : '') + '</div>';
    var a = ' data-cardinal-direction="' + o.dir + '"' + (o.big ? ' data-big' : '') + (o.caching ? ' data-caching' : '') + (o.color ? ' data-background="on-color"' : '');
    return '<div class="error-load"' + a + ' role="alert">\n  ' + (o.caching ? btn + '\n  ' + text : text + '\n  ' + btn) + '\n</div>';
  }
  function w(px, html) { return '<div style="width:' + px + 'px">\n' + html + '\n</div>'; }
  /* ряд вариантов: big · small · caching; m — Mobile (ширины вариантов Mobile) */
  function row(dir, color, m) {
    var big = { dir: dir, big: true, color: color }, small = { dir: dir, color: color };
    var list = dir === 'vertical'
      ? [w(m ? 240 : 272, el(big)), w(m ? 110 : 128, el(small))]
      : [w(color ? 327 : 338, el(big)), w(275, el(small)), w(m ? 208 : 174, el({ dir: dir, caching: true, color: color }))];
    return list.join('\n');
  }
  /* подложка для on color: в макете это цветной блок, на который кладут сообщение */
  function onColor(html, m) { return '<div' + (m ? ' data-platform="mobile"' : '') + ' style="display:flex;flex-wrap:wrap;align-items:center;gap:24px;align-self:stretch;padding:24px;border-radius:var(--corner-radius-l);background:var(--basic-brand-red)">\n' + html + '\n</div>'; }
  function onBase(html, m) { return m ? '<div data-platform="mobile" style="display:flex;flex-wrap:wrap;align-items:center;gap:24px">\n' + html + '\n</div>' : html; }
  S.page('errorload', {
    title: 'ErrorLoad',
    lead: 'Состояние, когда данные не загрузились: коротко сообщает о проблеме и даёт повторить загрузку. Встаёт на место блока, который не пришёл.',
    sections: [
      { title: 'On base', note: 'На базовом фоне: кнопка Primary. vertical — для блоков с крупными и мелкими заглушками, которые грузятся поэтапно; horisontal — для небольших блоков.',
        groups: [
          { label: 'vertical · big on · big off', html: row('vertical'), code: el({ dir: 'vertical', big: true }) },
          { label: 'horisontal · big on · big off · caching on', note: 'caching — рядом с сообщением остаются сохранённые данные: строка с маленькой кнопкой слева.', html: row('horisontal'), code: el({ dir: 'horisontal', big: true }) + '\n\n' + el({ dir: 'horisontal', caching: true }) }
        ] },
      { title: 'On color', note: 'На цветной подложке: текст белый, кнопка Secondary с тенью.',
        groups: [
          { label: 'vertical · big on · big off', layout: 'column', html: onColor(row('vertical', true)), code: el({ dir: 'vertical', big: true, color: true }) },
          { label: 'horisontal · big on · big off · caching on', layout: 'column', html: onColor(row('horisontal', true)), code: el({ dir: 'horisontal', big: true, color: true }) }
        ] },
      { title: 'Platform Mobile', note: 'На Mobile меняется только заголовок крупного варианта: H3 18 / 24 вместо 20 / 28.',
        groups: [
          { label: 'vertical · horisontal', html: onBase(row('vertical', false, true) + '\n' + row('horisontal', false, true), true), code: '<div data-platform="mobile">\n' + el({ dir: 'vertical', big: true }) + '\n</div>' }
        ] }
    ],
    props: [
      ['data-cardinal-direction', 'vertical · horisontal', 'vertical', 'Сообщение над кнопкой или в строку с ней'],
      ['data-big', 'атрибут', '—', 'Крупный вариант: поля 16, заголовок H3 и описание; в vertical кнопка Medium'],
      ['data-caching', 'атрибут', '—', 'Строка с кнопкой ExtraSmall слева — когда рядом показаны сохранённые данные (только horisontal, без big)'],
      ['data-background', 'on-color', 'on base', 'Для цветной подложки: белый текст; кнопку ставят Secondary'],
      ['.btn', 'primary · secondary', 'primary', 'Кнопка «повторить» — Button с одной иконкой, нужен aria-label'],
      ['data-platform', 'mobile', 'по ширине экрана', 'Размер заголовка big по токену Typography/H3']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.addIcons({
    'bell': 'M9 17V18C9 18.796 9.316 19.559 9.879 20.121C10.441 20.684 11.204 21 12 21C12.796 21 13.559 20.684 14.121 20.121C14.684 19.559 15 18.796 15 18V17M10 5C10 4.47 10.211 3.961 10.586 3.586C10.961 3.211 11.47 3 12 3C12.53 3 13.039 3.211 13.414 3.586C13.789 3.961 14 4.47 14 5C15.148 5.543 16.127 6.388 16.832 7.445C17.537 8.502 17.94 9.731 18 11V14C18.075 14.622 18.295 15.217 18.643 15.738C18.99 16.259 19.455 16.691 20 17H4C4.545 16.691 5.01 16.259 5.357 15.738C5.705 15.217 5.925 14.622 6 14V11C6.06 9.731 6.463 8.502 7.168 7.445C7.873 6.388 8.852 5.543 10 5Z',
    'arrow-left': 'M5 12H19M11 6L5 12L11 18',
    'dots-vertical': 'M11 12C11 12.265 11.105 12.52 11.293 12.707C11.48 12.895 11.735 13 12 13C12.265 13 12.52 12.895 12.707 12.707C12.895 12.52 13 12.265 13 12C13 11.735 12.895 11.48 12.707 11.293C12.52 11.105 12.265 11 12 11C11.735 11 11.48 11.105 11.293 11.293C11.105 11.48 11 11.735 11 12ZM11 19C11 19.265 11.105 19.52 11.293 19.707C11.48 19.895 11.735 20 12 20C12.265 20 12.52 19.895 12.707 19.707C12.895 19.52 13 19.265 13 19C13 18.735 12.895 18.48 12.707 18.293C12.52 18.105 12.265 18 12 18C11.735 18 11.48 18.105 11.293 18.293C11.105 18.48 11 18.735 11 19ZM11 5C11 5.265 11.105 5.52 11.293 5.707C11.48 5.895 11.735 6 12 6C12.265 6 12.52 5.895 12.707 5.707C12.895 5.52 13 5.265 13 5C13 4.735 12.895 4.48 12.707 4.293C12.52 4.105 12.265 4 12 4C11.735 4 11.48 4.105 11.293 4.293C11.105 4.48 11 4.735 11 5Z',
    'circle-check': 'M9 12L11 14L15 10M3 12C3 13.182 3.233 14.352 3.685 15.444C4.137 16.536 4.8 17.528 5.636 18.364C6.472 19.2 7.464 19.863 8.556 20.315C9.648 20.767 10.818 21 12 21C13.182 21 14.352 20.767 15.444 20.315C16.536 19.863 17.528 19.2 18.364 18.364C19.2 17.528 19.863 16.536 20.315 15.444C20.767 14.352 21 13.182 21 12C21 10.818 20.767 9.648 20.315 8.556C19.863 7.464 19.2 6.472 18.364 5.636C17.528 4.8 16.536 4.137 15.444 3.685C14.352 3.233 13.182 3 12 3C10.818 3 9.648 3.233 8.556 3.685C7.464 4.137 6.472 4.8 5.636 5.636C4.8 6.472 4.137 7.464 3.685 8.556C3.233 9.648 3 10.818 3 12Z'
  });
  function iconBtn(icon, label) { return '<button class="btn" type="button" data-type="secondary" data-size="small" data-icon-only aria-label="' + label + '">' + I(icon) + '</button>'; }
  var STATUS = '<span class="status-badge" data-view="icon" data-theme="green" data-background="soft">' + I('circle-check') + '<span class="status-badge__caption">Статус</span></span>';
  var PROMO = '<span class="promo-badge" data-color="red-20">Промо</span>';
  /* o: type page | card · section — раздел в крошках · badge — точка уведомлений */
  function header(o) {
    var card = o.type === 'card';
    var nav = '  <div class="header__nav">\n' +
      '    <nav class="breadcrumbs" aria-label="Путь"><a href="#header" aria-label="Главная">' + I('home') + '</a><span class="breadcrumbs__sep"></span>' + (o.section ? '<a href="#header">Раздел</a><span class="breadcrumbs__sep"></span>' : '') + '<span>Текущая страница</span></nav>\n' +
      '    <div class="header__right">\n' +
      '      <span class="header__notifications">' + iconBtn('bell', 'Уведомления') + (o.badge === false ? '' : '<span class="notification-badge" role="status" aria-label="Есть новое"></span>') + '</span>\n' +
      '      <div class="header__name-card"><span class="avatar" data-type="letters" data-color="red">СГ</span><span class="header__name-text"><span class="header__name">Имя Фамилия</span><span class="header__subtitle">Подпись</span></span></div>\n' +
      '    </div>\n  </div>\n';
    var main = '  <div class="header__main">\n    <div class="header__line">\n      <div class="header__title-group">\n' +
      (card ? '        ' + iconBtn('arrow-left', 'Назад') + '\n' : '') +
      '        <div class="header__title"><h1 class="header__heading">Заголовок страницы</h1><div class="header__badges">' + STATUS + (card ? PROMO : '') + '</div></div>\n      </div>\n' +
      '      <div class="header__actions">' + (card ? iconBtn('dots-vertical', 'Ещё действия') : '') + h.btn('secondary', 'Ещё', { size: 'small' }) + h.btn('primary', 'Основное действие', { size: 'small' }) + '</div>\n    </div>\n' +
      (card ? '    <p class="header__meta">Подпись · метаданные страницы</p>\n' : '') + '  </div>\n';
    var tabs = card ? '  <div class="header__tabs">\n' + h.tabs('', ['Название вкладки', 'Название вкладки']).replace(/^/gm, '    ') + '\n  </div>\n' : '';
    return '<header class="header" data-type="' + o.type + '">\n' + nav + main + tabs + '</header>';
  }
  S.page('header', {
    title: 'Header',
    lead: 'Шапка приложения: путь и пользователь в верхней полосе, под ней заголовок страницы с метками и действиями. Тянется на ширину области контента.',
    sections: [
      { title: 'Type', note: 'Page — шапка раздела: заголовок, метки и действия. Card — шапка карточки объекта: добавляются кнопка «назад», строка метаданных и вкладки.',
        groups: [
          { label: 'Page', layout: 'column', html: header({ type: 'page' }) },
          { label: 'Card', layout: 'column', html: header({ type: 'card', section: true }) }
        ] },
      { title: 'Состав', note: 'Точка у колокольчика, метки, действия, метаданные и вкладки — необязательные: видимость задаётся наличием содержимого.',
        groups: [
          { label: 'Page без уведомлений', layout: 'column', html: header({ type: 'page', badge: false }) }
        ] }
    ],
    props: [
      ['data-type', 'page · card', 'page', 'Card: кнопка «назад», отступ строки метаданных под заголовок, вкладки'],
      ['.header__nav', 'часть', '—', 'Верхняя полоса 56: <code>.breadcrumbs</code>, уведомления и карточка пользователя'],
      ['.header__notifications', 'часть', '—', 'Кнопка-колокольчик; точка <code>.notification-badge</code> ставится, когда есть новое'],
      ['.header__name-card', 'часть', '—', 'Карточка пользователя: <code>.avatar</code>, имя и подпись'],
      ['.header__badges', 'слот', '—', 'Метки рядом с заголовком: <code>.status-badge</code>, <code>.promo-badge</code>'],
      ['.header__actions', 'слот', '—', 'Действия страницы: кнопки Small'],
      ['.header__meta', 'слот', '—', 'Строка метаданных под заголовком'],
      ['.header__tabs', 'слот', '—', 'Вкладки <code>.tabs</code> (только Card)']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.addIcons({ 'x': 'M18 6l-12 12M6 6l12 12' });
  var AVATAR = '<span class="avatar" data-type="pic"><img src="../assets/placeholder.png?v=2" alt=""></span>';
  var SELECTOR = '<label class="selector"><input type="checkbox" aria-label="Выбрать пункт" checked><span class="selector__box"></span></label>';
  function row(o) { var p = { title: 'Заголовок пункта', sub: 'Подпись пункта', value: '0 000 ₽', valueSub: 'Подпись значения' }; Object.keys(o || {}).forEach(function (k) { p[k] = o[k]; }); return h.listData(p); }
  function box(html, w) { return '<div style="width:' + (w || 472) + 'px;max-width:100%">\n' + html + '\n</div>'; }
  function group(attrs, rows) { return '<div class="list-data-group"' + attrs + '>\n' + rows.join('\n') + '\n</div>'; }
  var HR = '<hr class="divider">';
  var VALUES = [
    ['text — значение и подпись', {}],
    ['button — кнопка Small (на мобильном ExtraSmall)', { value: h.btn('primary', 'Название действия', { size: 'small' }), valueSub: '', valueType: 'button' }],
    ['badge — PromoBadge', { value: '<span class="promo-badge" data-color="red">Промо</span>', valueSub: '', valueType: 'badge' }],
    ['selector — выбор пункта', { value: SELECTOR, valueSub: '', valueType: 'selector' }],
    ['control — кнопка-иконка', { value: '<button type="button" aria-label="Действие">' + I('components') + '</button>', valueSub: '', valueType: 'control' }],
    ['dragndrop — ручка перетаскивания', { value: I('components'), valueSub: '', valueType: 'dragndrop' }],
    ['delete — убрать пункт', { value: '<button type="button" aria-label="Удалить">' + I('x') + '</button>', valueSub: '', valueType: 'delete' }]
  ];

  S.page('listdata', {
    title: 'ListData',
    lead: 'Пункт списка данных: слева иконка или аватар, заголовок с подписью, справа значение или действие. Из таких пунктов собраны плитки главной стенда.',
    sections: [
      { title: 'Фон', note: 'backgroundView: default — без плашки и боковых полей, gray и white — плашка с полями.', groups: [
        { label: 'default', html: box(row()) },
        { label: 'gray', html: box(row({ bg: 'gray' })) },
        { label: 'white', surface: 'gray', html: box(row({ bg: 'white' })) }
      ] },
      { title: 'Иконка', note: 'Show Icon и Icon Type: простая иконка, иконка на цветной плашке или аватар. Плашка иконки 40 × 40.', groups: [
        { label: 'simple icon · default · gray · white', surface: 'gray', layout: 'start', html: [box(row({ icon: 'components' })), box(row({ icon: 'components', bg: 'gray' })), box(row({ icon: 'components', bg: 'white' }))].join('\n') },
        { label: 'colored icon', html: box(row({ icon: 'components', iconType: 'colored-icon' })) },
        { label: 'avatar', html: box(row({ before: AVATAR })) }
      ] },
      { title: 'Состав', groups: [
        { label: 'Без подписи и значения', html: box(h.listData({ title: 'Заголовок пункта' })) },
        { label: 'Link — заголовок-ссылка', html: box(row({ link: true })) + '\n' + box(row({ link: true, bg: 'gray', icon: 'components' })) },
        { label: 'State disabled', html: box(row({ disabled: true, icon: 'components' })) + '\n' + box(row({ disabled: true, bg: 'gray', icon: 'components' })) }
      ] },
      { title: 'Значение', note: 'ValueType — что стоит справа. В блок значения кладётся готовый компонент.', groups: VALUES.map(function (v) { return { label: v[0], html: box(row(v[1])) }; }) },
      { title: 'Мобильный', note: 'Platform 360: тот же пункт на ширине 328, кнопка в значении — ExtraSmall.', groups: [
        { label: 'default · gray', layout: 'start', html: box(row({ icon: 'components' }), 328) + '\n' + box(row({ bg: 'gray', value: h.btn('primary', 'Действие', { size: 'xsmall' }), valueSub: '', valueType: 'button' }), 328) }
      ] },
      { title: 'Shimmer', groups: [
        { label: 'default · gray · white', surface: 'gray', layout: 'start', html: [box(row({ shimmer: true })), box(row({ shimmer: true, bg: 'gray' })), box(row({ shimmer: true, bg: 'white', icon: 'components' }))].join('\n') }
      ] },
      { title: 'ListDataGroup', note: 'Группа пунктов. Без фона пункты идут вплотную, по желанию — с линией между ними; на плашках — с зазором 4.', groups: [
        { label: 'default', html: box(group('', [row(), row(), row()])) },
        { label: 'default · showDivider', html: box(group('', [row(), HR, row(), HR, row()])) },
        { label: 'gray', html: box(group(' data-background="gray"', [row({ bg: 'gray' }), row({ bg: 'gray' }), row({ bg: 'gray' })])) },
        { label: 'white', surface: 'gray', html: box(group(' data-background="white"', [row({ bg: 'white' }), row({ bg: 'white' }), row({ bg: 'white' })])) }
      ] }
    ],
    props: [
      ['.list-data · data-background', 'gray · white', 'default', 'Плашка с полями 12 / 16 / 12 / 12 и радиусом L; без неё — поля 8 / 0'],
      ['.list-data · data-state', 'disabled', 'default', 'Недоступный пункт: содержимое с прозрачностью 50 %'],
      ['.list-data · data-link', 'атрибут', '—', 'Заголовок подчёркнут — пункт ведёт на другую страницу'],
      ['.list-data · data-icon-type', 'colored-icon', 'simple icon', 'Плашка иконки цвета Soft / Brand Red 10'],
      ['.list-data · data-shimmer', 'атрибут', '—', 'Скелетон загрузки'],
      ['.list-data__icon', 'span с иконкой', '—', 'Show Icon: плашка 40 × 40, иконка 24'],
      ['.avatar', 'компонент Avatar', '—', 'Icon Type avatar — вместо плашки иконки'],
      ['.list-data__title · .list-data__subtitle', 'span', '—', 'Заголовок 15 / 18 Medium и подпись 12 / 18 в одну строку'],
      ['.list-data__value', 'span', '—', 'Значение справа: текст или готовый компонент'],
      ['.list-data__value-subtitle', 'span', '—', 'Подпись под значением'],
      ['.list-data__value · data-value-type', 'text · button · badge · selector · control · dragndrop · delete', 'text', 'Что лежит в значении; delete уменьшает иконку до 16'],
      ['.list-data-group', 'div', '—', 'Группа пунктов; между пунктами можно ставить hr.divider'],
      ['.list-data-group · data-background', 'gray · white', 'default', 'Зазор 4 между плашками']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.addIcons({ 'x': 'M18 6l-12 12M6 6l12 12', 'chevron-left': 'M15 6l-6 6l6 6' });
  var TEXT = '<p class="t-paragraph-wide">Тут содержимое окна: текст, поля, список. Высота окна растёт по содержимому.</p>';
  var ACTIONS = '<div class="modal__actions">' + h.btn('primary', 'Название действия') + h.btn('secondary', 'Отмена') + '</div>';
  function mbtn(view, o) {
    o = o || {};
    return '<button class="buttons-modal" type="button" data-view="' + view + '"' + (o.theme ? ' data-theme="' + o.theme + '"' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + (o.stat ? ' data-static' : '') + (o.attrs || '') + ' aria-label="' + (view === 'back' ? 'Назад' : 'Закрыть') + '">' + I(view === 'back' ? 'chevron-left' : 'x') + '</button>';
  }
  /* o: background, back, title, close, outside, image, width, padding, mobileView, card, actions, tag, attrs, closeAttrs */
  function modal(o) {
    o = o || {};
    var tag = o.tag || 'div', white = o.background === 'white' || o.outside || o.image;
    var a = (white ? ' data-background="white"' : '') + (o.width ? ' data-width="' + o.width + '"' : '') + (o.padding ? ' data-content-padding="' + o.padding + '"' : '') + (o.outside ? ' data-outside-header-buttons' : '') + (o.mobileView ? ' data-mobile-view' : '') + (o.attrs || '');
    var hd = '\n  <header class="modal-header"' + (o.image ? ' data-buttons-theme="white"' : '') + '>' + (o.back ? '\n    ' + mbtn('back') : '') +
      (o.title !== false && !o.outside && !o.image ? '\n    <h3 class="modal-header__title">Заголовок окна</h3>' : '') + (o.close !== false ? '\n    ' + mbtn('close', { attrs: o.closeAttrs }) : '') + '\n  </header>';
    var body = (o.outside ? '<p class="t-paragraph-wide">Тут содержимое окна.</p>' : TEXT) + (o.actions !== false ? '\n    ' + ACTIONS : '');
    var content = '\n  <div class="modal__content">\n    ' + (o.card ? '<div class="modal__card">' + body + '</div>' : body) + '\n  </div>';
    return '<' + tag + ' class="modal"' + (tag === 'div' ? ' role="dialog" aria-label="Заголовок окна"' : '') + a + '>' + hd + (o.image ? '\n  <img class="modal__image" src="../assets/placeholder.png?v=2" alt="">' : '') + content + '\n</' + tag + '>';
  }
  function screen(o) { return '<div class="modal-overlay" data-platform="mobile" style="width:360px;height:591px">\n' + modal(o) + '\n</div>'; }
  var STATES = ['', 'hover', 'down'];
  S.page('modal', {
    title: 'Modal',
    lead: 'Модальное окно показывает информацию или целый сценарий, не уводя со страницы. Шапка с заголовком и кнопками, содержимое — любое; кнопки действий стоят внизу окна.',
    sections: [
      { title: 'Фон', note: 'Gray — для блочной структуры: содержимое лежит карточками. White — для простого текста и форм.',
        groups: [
          { label: 'Gray · содержимое карточкой', surface: 'dark', layout: 'start', html: modal({ card: true }) },
          { label: 'White', surface: 'dark', layout: 'start', html: modal({ background: 'white' }) }
        ] },
      { title: 'Шапка', note: 'Кнопка «Назад» появляется на втором шаге сценария. Заголовок можно убрать — тогда остаются только кнопки поверх содержимого. С картинкой кнопки белые.',
        groups: [
          { label: 'С кнопкой «Назад»', surface: 'dark', layout: 'start', html: modal({ background: 'white', back: true }) },
          { label: 'Без заголовка: кнопки поверх содержимого', surface: 'dark', layout: 'start', html: modal({ outside: true }) },
          { label: 'Картинка в шапке', surface: 'dark', layout: 'start', html: modal({ image: true }) }
        ] },
      { title: 'Ширина и поля', note: 'Ширина окна: default 740 · medium 540 · small 400. Поля содержимого: large 32 · default 24 · small 16. Всё — переменные коллекции Components.',
        groups: [
          { label: 'Medium · поля large', surface: 'dark', layout: 'start', html: modal({ background: 'white', width: 'medium', padding: 'large' }) },
          { label: 'Small · поля small', surface: 'dark', layout: 'start', html: modal({ background: 'white', width: 'small', padding: 'small' }) }
        ] },
      { title: 'Кнопки шапки', note: 'Круглые кнопки «Закрыть» и «Назад»: Default · Hover · Down. Видимая кнопка 32 × 32, зона нажатия 44 × 44.',
        groups: [
          { label: 'on white', html: STATES.map(function (s) { return mbtn('close', { state: s, stat: true }); }).concat(STATES.map(function (s) { return mbtn('back', { state: s, stat: true }); })).join('\n') },
          { label: 'on color', surface: 'dark', html: STATES.map(function (s) { return mbtn('close', { state: s, stat: true, theme: 'on-color' }); }).concat(STATES.map(function (s) { return mbtn('back', { state: s, stat: true, theme: 'on-color' }); })).join('\n') }
        ] },
      { title: 'Mobile', note: 'На экранах уже 768 окно — лист от нижнего края с затемнением. По умолчанию во весь экран, mobileView — по высоте содержимого. В одном сценарии вид не меняется от шага к шагу.',
        groups: [
          { label: 'Во весь экран: Gray · White', layout: 'top', html: screen({ card: true }) + '\n' + screen({ background: 'white', back: true }) },
          { label: 'Кнопки поверх содержимого · картинка в шапке', layout: 'top', html: screen({ outside: true }) + '\n' + screen({ image: true }) },
          { label: 'По содержимому (mobileView): с заголовком · без заголовка', layout: 'top', html: screen({ background: 'white', mobileView: true }) + '\n' + screen({ outside: true, mobileView: true }) }
        ] },
      { title: 'В работе', note: 'Живой пример на элементе dialog: затемнение, закрытие по крестику, кнопке и клавише Esc.',
        groups: [
          { label: 'Открыть окно', layout: 'start',
            html: '<button class="btn" type="button" data-type="secondary" data-size="small" data-modal-open><span>Открыть окно</span></button>\n' + modal({ tag: 'dialog', background: 'white', width: 'medium', attrs: ' data-modal-live aria-label="Заголовок окна"' }) }
        ] }
    ],
    props: [
      ['data-background', 'white', 'gray', 'Фон окна: gray — под карточки, white — под текст и формы'],
      ['data-width', 'medium · small', 'default', 'Ширина на 768+: 740 · 540 · 400'],
      ['data-content-padding', 'large · small', 'default', 'Поля содержимого на 768+: 32 · 24 · 16'],
      ['data-outside-header-buttons', 'атрибут', '—', 'Шапка без подложки лежит поверх содержимого (окно без заголовка)'],
      ['data-mobile-view', 'атрибут', '—', 'На мобильном: высота по содержимому вместо полноэкранного листа'],
      ['data-platform', 'mobile', '768+', 'Мобильный вид без сужения экрана; ставится на .modal-overlay или .modal'],
      ['.modal-header', 'header', '—', 'Шапка: заголовок .modal-header__title и кнопки; data-buttons-theme="white" — белые кнопки поверх картинки'],
      ['.buttons-modal', 'button', '—', 'Кнопка шапки: data-view="close | back", data-theme="on-color"; нужен aria-label'],
      ['.modal__content', 'div', '—', 'Слот содержимого; .modal__card — карточка на сером фоне, .modal__actions — ряд кнопок (базовая .btn)'],
      ['.modal__image', 'img', '—', 'Картинка в шапке: 174 на 768+, 272 на мобильном. Под ней фон Soft/Brand Red 10 — виден у картинок с прозрачным фоном'],
      ['dialog.modal', 'элемент', '—', 'Окно поверх страницы: showModal() даёт затемнение и фокус внутри окна']
    ],
    init: function (root) {
      var dlg = root.querySelector('[data-modal-live]'), open = root.querySelector('[data-modal-open]'); if (!dlg || !open || !dlg.showModal) return;
      open.addEventListener('click', function () { dlg.showModal(); });
      dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('.buttons-modal, .modal__actions .btn')) dlg.close(); });
    }
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'x': 'M18 6L6 18M6 6L18 18' });
  var P = 'Подсказка в поле', T = 'Выбранный пункт';
  function tag(text, o) {
    o = o || {};
    return '<span class="multiple-select__tag"' + (o.state ? ' data-state="' + o.state + '"' : '') + '><span>' + text + '</span><button class="multiple-select__remove" type="button" aria-label="Убрать: ' + text + '"' + (o.disabled || o.state === 'disabled' ? ' disabled' : '') + '>' + I('x') + '</button></span>';
  }
  function list(o) {
    var h = '', i, n = o.items || 6;
    if (o.checkbox) {
      for (i = 0; i < n; i++) h += '\n      <label class="checkbox"><input type="checkbox"><span class="checkbox__box"></span><span class="checkbox__label">Пункт списка' + (o.named ? ' ' + (i + 1) : '') + '</span></label>';
      return '\n  <div class="dropdown multiple-select__list" role="group" aria-label="Пункты списка">\n    <div class="checkbox-group">' + h + '\n    </div>\n  </div>';
    }
    for (i = 0; i < n; i++) h += '\n    <button class="item" type="button" role="option" aria-selected="false"><span>Пункт списка' + (o.named ? ' ' + (i + 1) : '') + '</span></button>';
    return '\n  <div class="dropdown multiple-select__list"' + (n > 6 ? ' data-scroll' : '') + ' role="listbox" aria-multiselectable="true">' + h + '\n  </div>';
  }
  /* o: tags (число), open, disabled, shimmer, notice (по умолчанию да), items, named, checkbox */
  function ms(o) {
    o = o || {};
    var tags = '', i;
    for (i = 0; i < (o.tags || 0); i++) tags += '\n        ' + tag(T, { disabled: o.disabled });
    return '<div class="multiple-select">\n  <div class="textfield"' + (o.shimmer ? ' data-shimmer aria-busy="true"' : '') + '>\n    <div class="textfield__input">\n      <div class="multiple-select__content">' + tags +
      '\n        <input class="multiple-select__control" type="text" role="combobox" aria-haspopup="listbox" aria-expanded="' + !!o.open + '" aria-label="Название поля" placeholder="' + P + '"' + (o.disabled ? ' disabled' : '') + '>\n      </div>\n      <span class="textfield__icon">' + I('chevron-down') + '</span>\n    </div>' +
      (o.notice === false ? '' : '\n    <span class="textfield__notice">Подсказка под полем</span>') + '\n  </div>' + (o.open || o.items ? list(o) : '') + '\n</div>';
  }
  /* поля шириной 384, как варианты в Figma; h — высота варианта с раскрытым списком */
  function g(label, items, x) {
    x = x || {};
    return { label: label, layout: 'top', note: x.note,
      html: items.map(function (o) { return '<div style="width:384px' + (o.h ? ';height:' + o.h + 'px' : '') + '"' + (x.live ? ' data-live' : '') + '>' + ms(o) + '</div>'; }).join('\n'),
      code: items.map(ms).join('\n\n') };
  }
  S.page('multipleselect', {
    title: 'MultipleSelect',
    lead: 'Выбор нескольких значений из списка. Выбранные пункты встают в поле тегами, каждый снимается крестиком; поле растёт вместе с тегами.',
    sections: [
      { title: 'Состояния', groups: [
        g('state default · disabled · shimmer', [{}, { disabled: true }, { shimmer: true }]),
        g('state open · open и active', [{ open: true, notice: false, h: 380 }, { open: true, tags: 3, notice: false, h: 460 }]),
        g('state filled · filled и disabled', [{ tags: 3 }, { tags: 3, disabled: true }])
      ] },
      { title: 'Тег выбранного пункта', note: 'Элемент MultipleSelect_tag: по наведению темнеет крестик.', groups: [
        { label: 'state default · hover · disabled', html: [tag(T), tag(T, { state: 'hover' }), tag(T, { state: 'disabled' })].join('\n') }
      ] },
      { title: 'Слот content', note: 'В списке — пункты .item, как в макете. Слот принимает и другое содержимое, например группу Checkbox.', groups: [
        g('Пункты Checkbox в списке', [{ open: true, checkbox: true, notice: false, h: 324 }])
      ] },
      { title: 'Живой пример', note: 'Нажмите на поле и выбирайте пункты: они встают тегами, повторное нажатие или крестик снимают выбор. Текст в поле сужает список, Esc закрывает.', groups: [
        g('Пункты .item · пункты Checkbox', [{ items: 8, named: true }, { items: 6, named: true, checkbox: true }], { live: true })
      ] }
    ],
    props: [
      ['aria-expanded', 'true · false', 'false', 'На контроле: список раскрыт (state open)'],
      ['disabled', 'атрибут контрола и кнопок тегов', '—', 'Недоступное поле'],
      ['data-shimmer', 'атрибут', '—', 'На вложенном .textfield: загрузка'],
      ['.multiple-select__content', 'часть', '—', 'Ряд тегов и строка ввода; переносится по ширине поля'],
      ['.multiple-select__tag', 'часть', '—', 'Тег выбранного пункта (state filled, active). data-state="hover | disabled" — для витрины'],
      ['.multiple-select__remove', 'часть, button', '—', 'Крестик тега, нужен aria-label'],
      ['.textfield__notice', 'часть', '—', 'Подсказка под полем (noticetext)'],
      ['.multiple-select__list', 'часть', '—', 'Слот content: панель .dropdown с пунктами .item (aria-selected) или группой Checkbox; больше шести пунктов — data-scroll']
    ],
    init: function (root) {
      function parts(el) { var s = el && el.closest && el.closest('[data-live] .multiple-select'); return s && { s: s, c: s.querySelector('.multiple-select__control'), l: s.querySelector('.multiple-select__list'), box: s.querySelector('.multiple-select__content') }; }
      function options(p) { return Array.prototype.slice.call(p.l.querySelectorAll('.item, .checkbox')); }
      function isOn(o) { var i = o.querySelector('input'); return i ? i.checked : o.getAttribute('aria-selected') === 'true'; }
      function set(o, on) {
        var i = o.querySelector('input');
        if (i) i.checked = on;
        else { o.setAttribute('aria-selected', String(on)); if (on) o.setAttribute('data-state', 'active'); else o.removeAttribute('data-state'); }
      }
      function open(p, on) { p.c.setAttribute('aria-expanded', String(on)); }
      /* теги пересобираются из выбранных пунктов */
      function render(p) {
        p.box.querySelectorAll('.multiple-select__tag').forEach(function (t) { t.remove(); });
        options(p).forEach(function (o, n) {
          if (!isOn(o)) return;
          var t = document.createElement('span'); t.className = 'multiple-select__tag'; t.dataset.n = n;
          var name = o.textContent.trim();
          t.innerHTML = '<span></span><button class="multiple-select__remove" type="button">' + I('x') + '</button>';
          t.firstChild.textContent = name; t.lastChild.setAttribute('aria-label', 'Убрать: ' + name);
          p.box.insertBefore(t, p.c);
        });
      }
      root.addEventListener('mousedown', function (e) { if (e.target.closest('[data-live] .multiple-select__list .item, [data-live] .multiple-select__remove')) e.preventDefault(); });
      root.addEventListener('click', function (e) {
        var p = parts(e.target);
        root.querySelectorAll('[data-live] .multiple-select').forEach(function (s) { if (!p || s !== p.s) s.querySelector('.multiple-select__control').setAttribute('aria-expanded', 'false'); });
        if (!p || p.c.disabled) return;
        var rm = e.target.closest('.multiple-select__remove'), item = e.target.closest('.multiple-select__list .item');
        if (rm) { set(options(p)[rm.parentNode.dataset.n], false); render(p); p.c.focus(); }
        else if (item) { set(item, !isOn(item)); render(p); p.c.focus(); }
        else if (e.target.closest('.textfield__input')) { open(p, e.target === p.c ? true : p.c.getAttribute('aria-expanded') !== 'true'); p.c.focus(); }
      });
      root.addEventListener('change', function (e) { var p = parts(e.target); if (p && e.target.closest('.multiple-select__list')) render(p); });
      root.addEventListener('input', function (e) {
        var p = parts(e.target); if (!p || e.target !== p.c) return;
        var q = p.c.value.trim().toLowerCase();
        options(p).forEach(function (o) { o.hidden = !!q && o.textContent.toLowerCase().indexOf(q) < 0; });
        open(p, true);
      });
      root.addEventListener('keydown', function (e) {
        var p = parts(e.target); if (!p) return;
        if (e.key === 'Escape') { open(p, false); p.c.focus(); }
        else if (e.key === 'ArrowDown' && e.target === p.c) { e.preventDefault(); open(p, true); var f = p.l.querySelector('.item:not([hidden]), .checkbox:not([hidden]) input'); if (f) f.focus(); }
      });
    }
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'chevron-left': 'M15 6l-6 6l6 6' });
  /* одна стрелка: тема, направление, состояние, размер */
  function arrow(theme, dir, state, size) {
    var a = (theme !== 'dark' ? ' data-theme="' + theme + '"' : '') + ' data-direction="' + dir + '"' + (size && size !== 'middle' ? ' data-size="' + size + '"' : '') +
      (state === 'hover' || state === 'down' ? ' data-state="' + state + '"' : '') + (state === 'disabled' ? ' disabled' : '');
    return '<button class="nav-arrow" type="button"' + a + ' aria-label="' + (dir === 'left' ? 'Назад' : 'Вперёд') + '">' + I('chevron-' + dir) + '</button>';
  }
  function states(theme, size) {
    return ['left', 'right'].map(function (d) { return ['passive', 'hover', 'down', 'disabled'].map(function (s) { return arrow(theme, d, s, size); }).join('\n'); }).join('\n');
  }
  function sizes(theme, list) {
    return list.map(function (z) { return arrow(theme, 'left', 'passive', z) + '\n' + arrow(theme, 'right', 'passive', z); }).join('\n');
  }
  S.page('navarrow', {
    title: 'NavArrow',
    lead: 'Круглая кнопка-стрелка для каруселей и галерей. Четыре темы под разный фон, три размера, направление задаёт глиф.',
    sections: [
      { title: 'Темы и состояния', note: 'В каждом ряду: Passive · Hover · Down · Disabled — сначала влево, затем вправо.',
        groups: [
          { label: 'dark — поверх изображения', surface: 'gray', html: states('dark') },
          { label: 'white', surface: 'gray', html: states('white') },
          { label: 'red', html: states('red') },
          { label: 'gray — только small', html: states('gray', 'small') }
        ] },
      { title: 'Размеры', note: 'small 28 (шеврон 16) — только white и gray · middle 40 · large 64 (шеврон 24).',
        groups: [
          { label: 'dark · middle · large', surface: 'gray', html: sizes('dark', ['middle', 'large']) },
          { label: 'white · small · middle · large', surface: 'gray', html: sizes('white', ['small', 'middle', 'large']) },
          { label: 'red · middle · large', html: sizes('red', ['middle', 'large']) },
          { label: 'large · состояния', surface: 'gray', html: states('dark', 'large') + '\n' + states('white', 'large') }
        ] }
    ],
    props: [
      ['data-theme', 'white · red · gray', 'dark', 'Цветовая тема: dark — полупрозрачная чёрная поверх изображения, white и gray — с тенью, red — фирменный красный'],
      ['data-size', 'small · large', 'middle', 'Диаметр 28 · 40 · 64; small — только у white и gray, gray — только small'],
      ['data-direction', 'left · right', '—', 'Направление; сам глиф — chevron-left или chevron-right внутри кнопки'],
      ['disabled', 'атрибут', '—', 'Недоступное состояние: кнопка на 30 % непрозрачности'],
      ['aria-label', 'текст', '—', 'Обязательная подпись кнопки-иконки: «Назад», «Вперёд»'],
      ['data-state', 'hover · down', '—', 'Только для витрины: показать состояние без наведения']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({
    'x': 'M18 6l-12 12M6 6l12 12',
    'chevron-up': 'M6 15l6 -6l6 6',
    'alert-triangle': 'M12 9v4M12 17h.01M10.24 3.957L1.818 18.017c-.174.301-.265.642-.266.989c-.001.347.089.689.261.99c.172.302.42.553.719.73c.299.176.639.27.986.274h16.845c.347-.004.687-.098.986-.274c.3-.177.547-.428.719-.73c.172-.301.262-.643.261-.99c-.001-.347-.093-.688-.266-.989L13.64 3.957a1.99 1.99 0 0 0-.725-.7a1.99 1.99 0 0 0-1.95 0a1.99 1.99 0 0 0-.725.7z',
    'info-circle': 'M12 9h.01M11 12h1v4h1M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0',
    'circle-check': 'M9 12l2 2l4 -4M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0'
  });
  var ICON = { error: 'alert-triangle', warning: 'alert-triangle', info: 'info-circle', success: 'circle-check' };
  var TEXT = 'Тут должно быть описание того, что ты хочешь сообщить пользователю. Если текста больше одной строки — уведомление растянется по содержимому.';
  /* o: type, collapse (no | closed | opened), platform, title, text, button, link, close, long */
  function note(o) {
    o = o || {};
    var type = o.type || 'error', mobile = o.platform === 'mobile', size = mobile ? 'xsmall' : 'small', col = o.collapse && o.collapse !== 'no' ? o.collapse : '';
    var h = '<div class="notification" role="status"' + (type !== 'error' ? ' data-type="' + type + '"' : '') + (col ? ' data-collapse="' + col + '"' : '') + (mobile ? ' data-platform="mobile"' : '') + '>';
    h += '\n  <span class="notification__icon">' + I(ICON[type]) + '</span>\n  <div class="notification__body">';
    if (o.title !== false) h += '\n    <p class="notification__title">Заголовок уведомления</p>';
    if (o.text !== false) h += '\n    <p class="notification__text">' + TEXT + (o.long ? ' ' + TEXT : '') + '</p>';
    var acts = '';
    if (o.button !== false) acts += '\n      <button class="btn" type="button" data-type="primary" data-size="' + size + '"><span>Внести</span></button>';
    if (col) acts += '\n      <button class="btn" type="button" data-type="secondary" data-size="' + size + '" data-notification-toggle aria-expanded="' + (col === 'opened') + '">' + I(col === 'opened' ? 'chevron-up' : 'chevron-down') + '<span>' + (col === 'opened' ? 'Свернуть' : 'Подробнее') + '</span></button>';
    else if (o.link !== false) acts += '\n      <button class="btn" type="button" data-type="secondary" data-size="' + size + '"><span>Подробнее</span></button>';
    if (acts) h += '\n    <div class="notification__actions">' + acts + '\n    </div>';
    h += '\n  </div>';
    if (o.close !== false) h += '\n  <button class="notification__close" type="button" aria-label="Закрыть">' + I('x') + '</button>';
    return h + '\n</div>';
  }
  var TYPES = ['error', 'warning', 'info', 'success'];
  function wrap(w, html) { return '<div style="width:' + w + 'px;max-width:100%">\n' + html + '\n</div>'; }
  S.page('notification', {
    title: 'Notification',
    lead: 'Уведомление внутри страницы: сообщает о событии или состоянии и предлагает действие. Четыре типа по смыслу, длинный текст можно свернуть.',
    sections: [
      { title: 'Типы', note: 'Тип задаёт иконку и её цвет. Уведомление занимает всю ширину контейнера.',
        groups: TYPES.map(function (t) { return { label: t.charAt(0).toUpperCase() + t.slice(1), layout: 'column', surface: 'gray', html: note({ type: t }) }; }) },
      { title: 'Сворачивание', note: 'Collapse: Closed — текст свёрнут до двух строк и кнопка «Подробнее», Opened — весь текст и «Свернуть». Пример живой.',
        groups: [
          { label: 'Closed', layout: 'column', surface: 'gray', html: note({ type: 'info', collapse: 'closed', long: true }) },
          { label: 'Opened', layout: 'column', surface: 'gray', html: note({ type: 'warning', collapse: 'opened', long: true }) }
        ] },
      { title: 'Состав', note: 'Заголовок, текст, кнопка, ссылка «Подробнее» и крестик отключаются по отдельности.',
        groups: [
          { label: 'Без кнопок', layout: 'column', surface: 'gray', html: note({ type: 'success', button: false, link: false }) },
          { label: 'Только текст, без крестика', layout: 'column', surface: 'gray', html: note({ type: 'info', title: false, button: false, link: false, close: false }) },
          { label: 'Только заголовок и кнопка', layout: 'column', surface: 'gray', html: note({ text: false, link: false }) }
        ] },
      { title: 'Mobile', note: 'На экранах уже 768: меньше поля, мелкий текст, кнопки ExtraSmall (размер кнопок задаёт разметка).',
        groups: [
          { label: 'Error · Warning · Info · Success', layout: 'top', surface: 'gray', html: TYPES.map(function (t) { return wrap(320, note({ type: t, platform: 'mobile' })); }).join('\n') },
          { label: 'Closed · Opened', layout: 'top', surface: 'gray', html: wrap(320, note({ platform: 'mobile', collapse: 'closed' })) + '\n' + wrap(320, note({ type: 'success', platform: 'mobile', collapse: 'opened' })) }
        ] }
    ],
    props: [
      ['data-type', 'warning · info · success', 'error', 'Тип: иконка, её цвет и оттенок рамки'],
      ['data-collapse', 'closed · opened', 'no', 'Сворачиваемый текст: closed — две строки и «Подробнее», opened — весь текст и «Свернуть»'],
      ['data-platform', 'mobile', '768+', 'Мобильный вид без сужения экрана; на экранах уже 768 включается сам'],
      ['.notification__icon', 'span', '—', 'Иконка типа: alert-triangle, info-circle, circle-check'],
      ['.notification__title · __text', 'p', '—', 'Заголовок и текст; каждый можно убрать'],
      ['.notification__actions', 'div', '—', 'Кнопки — базовая .btn: primary и secondary, Small на 768+, ExtraSmall на мобильном'],
      ['.notification__close', 'button', '—', 'Крестик (hasCloseButton): зона нажатия 44 × 44, нужен aria-label'],
      ['aria-expanded', 'true · false', '—', 'На кнопке «Подробнее / Свернуть»: состояние раскрытия текста']
    ],
    init: function (root) {
      /* «Подробнее / Свернуть»: переключает data-collapse у своего уведомления */
      if (root.__notificationInit) return; root.__notificationInit = true;
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-notification-toggle]'); if (!b) return;
        var n = b.closest('.notification'), open = n.getAttribute('data-collapse') !== 'opened';
        n.setAttribute('data-collapse', open ? 'opened' : 'closed');
        b.setAttribute('aria-expanded', String(open));
        b.innerHTML = I(open ? 'chevron-up' : 'chevron-down') + '<span>' + (open ? 'Свернуть' : 'Подробнее') + '</span>';
      });
    }
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'chevron-left': 'M15 6l-6 6l6 6', 'dots': 'M4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0M18 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0' });
  function arrow(side, o) {
    o = o || {};
    return '<button class="pagination-arrow" type="button" data-side="' + side + '"' + (o.bg ? ' data-background="' + o.bg + '"' : '') + (o.state === 'hover' ? ' data-state="hover"' : '') + (o.disabled ? ' disabled' : '') + ' aria-label="' + (side === 'left' ? 'Предыдущая страница' : 'Следующая страница') + '">' + I('chevron-' + side) + '</button>';
  }
  function num(n, o) {
    o = o || {};
    return '<button class="pagination-number" type="button"' + (o.bg ? ' data-background="' + o.bg + '"' : '') + (o.state === 'hover' ? ' data-state="hover"' : '') + (o.selected ? ' aria-current="page"' : '') + '>' + n + '</button>';
  }
  function more(dir, o) {
    o = o || {};
    return '<button class="pagination-more" type="button" data-direction="' + dir + '"' + (o.bg ? ' data-background="' + o.bg + '"' : '') + (o.state ? ' data-state="hover-' + dir + '"' : '') + ' aria-label="' + (dir === 'next' ? 'Следующие страницы' : 'Предыдущие страницы') + '">' + I('dots') + I(dir === 'next' ? 'chevron-right' : 'chevron-left') + '</button>';
  }
  /* поле «На страницу» — компонент ValueField, фон у него тот же, что у пагинации */
  function select(bg) { return '\n  <div class="pagination__select-page">\n    <span>На страницу</span>\n    <label class="value-field"' + (bg ? ' data-background="' + bg + '"' : '') + ' style="width:90px"><input class="value-field__control" type="text" inputmode="numeric" aria-label="На страницу"></label>\n  </div>'; }
  /* items: числа — страницы, '<' и '>' — многоточия; o: current, bg, select, mobile, first, last, attrs */
  function pager(items, o) {
    o = o || {};
    var li = items.map(function (x) { return '\n    <li>' + (x === '>' ? more('next') : x === '<' ? more('previous') : num(x, { selected: x === o.current })) + '</li>'; }).join('');
    return '<nav class="pagination"' + (o.bg ? ' data-background="' + o.bg + '"' : '') + (o.mobile ? ' data-breakpoint="360"' : '') + (o.attrs || '') + ' aria-label="Страницы">\n  <ul class="pagination__pages">\n    <li>' + arrow('left', { disabled: o.first !== false }) + '</li>' + li + '\n    <li>' + arrow('right', { disabled: o.last }) + '</li>\n  </ul>' + (o.select ? select(o.bg) : '') + '\n</nav>';
  }
  var SIMPLE = [1, 2, 3, 4, 5, 6], FIRST = [1, 2, 3, 4, '>', 100], MIDDLE = [1, '<', 97, 98, 99, '>', 100], LAST = [1, '<', 97, 98, 99, 100];
  function onRed(html) { return '<div style="padding:16px;border-radius:var(--corner-radius-l);background:var(--basic-brand-red)">\n' + html + '\n</div>'; }
  function parts(bg) {
    return [num(1, { bg: bg }), num(1, { bg: bg, state: 'hover' }), num(1, { bg: bg, selected: true }), arrow('left', { bg: bg }), arrow('left', { bg: bg, state: 'hover' }), arrow('left', { bg: bg, disabled: true }), arrow('right', { bg: bg }), arrow('right', { bg: bg, state: 'hover' }), arrow('right', { bg: bg, disabled: true }), more('next', { bg: bg }).replace(' data-state="hover-next"', ''), more('next', { bg: bg, state: true }), more('previous', { bg: bg, state: true })].join('\n');
  }
  S.page('pagination', {
    title: 'Pagination',
    lead: 'Пагинация переключает страницы длинного списка. Когда страниц много, середина сворачивается в многоточие, а нужную страницу можно ввести числом.',
    sections: [
      { title: 'Виды', note: 'Мало страниц — все номера подряд. Много страниц — многоточие и поле «На страницу». Первый пример живой.',
        groups: [
          { label: 'Мало страниц', layout: 'start', html: pager(SIMPLE, { current: 1, attrs: ' data-pagination-live' }) },
          { label: 'Много страниц · default — первая страница', layout: 'start', html: pager(FIRST, { current: 1, select: true }) },
          { label: 'Много страниц · middle page', layout: 'start', html: pager(MIDDLE, { current: 97, select: true, first: false }) },
          { label: 'Много страниц · last page', layout: 'start', html: pager(LAST, { current: 100, select: true, first: false, last: true }) }
        ] },
      { title: 'Фон', note: 'background — на каком фоне стоит пагинация: от него зависят наведение, обводка выбранной страницы и цвет цифр.',
        groups: [
          { label: 'white', layout: 'start', html: pager(MIDDLE, { current: 97, first: false, select: true }) },
          { label: 'gray', surface: 'gray', layout: 'start', html: pager(MIDDLE, { current: 97, first: false, bg: 'gray', select: true }) },
          { label: 'red', layout: 'start', html: onRed(pager(MIDDLE, { current: 97, first: false, bg: 'red', select: true })) }
        ] },
      { title: 'Элементы', note: 'PaginationNumber: default · hover · selected. PaginationArrow: default · hover · disabled, влево и вправо. PaginationMore: default · hover next · hover previous — при наведении точки сменяются шевроном.',
        groups: [
          { label: 'background: default', html: parts('') },
          { label: 'background: gray', surface: 'gray', html: parts('gray') },
          { label: 'background: red', layout: 'start', html: onRed('<div style="display:flex;flex-wrap:wrap;gap:12px">\n' + parts('red') + '\n</div>') }
        ] },
      { title: 'Загрузка', groups: [{ label: 'shimmer', layout: 'start', html: '<div class="pagination" data-shimmer aria-busy="true" aria-label="Страницы загружаются">\n  <span></span><span></span><span></span>\n</div>' }] },
      { title: 'Breakpoint 360', note: 'На узком экране элементы стоят вплотную, номеров меньше, поле «На страницу» уходит на вторую строку.',
        groups: [
          { label: 'Мало страниц · много страниц: default · middle page · last page', layout: 'top', html: pager([1, 2, 3, 4, 5], { current: 1, mobile: true }) + '\n' + pager([1, 2, 3, '>', 100], { current: 1, mobile: true, select: true }) + '\n' + pager([1, '<', 97, 98, 99, '>', 100], { current: 97, mobile: true, select: true, first: false }) + '\n' + pager([1, '<', 98, 99, 100], { current: 100, mobile: true, select: true, first: false, last: true }) }
        ] }
    ],
    props: [
      ['data-background', 'gray · red', 'white', 'Фон, на котором стоит пагинация: меняет наведение, обводку выбранной страницы и цвет цифр; сам блок фон не красит'],
      ['data-breakpoint', '360', '768+', 'Узкий вид без сужения экрана; на экранах уже 768 включается сам'],
      ['data-shimmer', 'атрибут', '—', 'Заглушка на время загрузки: внутри три пустых span'],
      ['.pagination__pages', 'ul', '—', 'Ряд стрелок, номеров и многоточий'],
      ['.pagination__select-page', 'div', '—', 'Поле «На страницу» (SelectPage) — компонент ValueField шириной 90'],
      ['.pagination-number', 'button · a', '—', 'Номер страницы; aria-current="page" — выбранная'],
      ['.pagination-arrow', 'button', '—', 'Стрелка: data-side="left | right", disabled на первой и последней странице, нужен aria-label'],
      ['.pagination-more', 'button', '—', 'Многоточие: внутри точки и шеврон, data-direction="next | previous"; при наведении показывается шеврон'],
      ['data-state', 'hover · hover-next · hover-previous', '—', 'Только для витрины: показать наведение без мыши']
    ],
    init: function (root) {
      /* живой пример: выбор страницы номером и стрелками */
      var nav = root.querySelector('[data-pagination-live]'); if (!nav) return;
      nav.addEventListener('click', function (e) {
        var nums = [].slice.call(nav.querySelectorAll('.pagination-number')), cur = nums.indexOf(nav.querySelector('[aria-current="page"]'));
        var n = e.target.closest('.pagination-number'), a = e.target.closest('.pagination-arrow');
        var next = n ? nums.indexOf(n) : a ? cur + (a.getAttribute('data-side') === 'left' ? -1 : 1) : cur;
        if (next === cur || next < 0 || next >= nums.length) return;
        nums.forEach(function (b, i) { if (i === next) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
        nav.querySelector('[data-side="left"]').disabled = next === 0;
        nav.querySelector('[data-side="right"]').disabled = next === nums.length - 1;
      });
    }
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  /* заголовок: icon · tooltip · badge */
  function title(o) {
    return '<div class="parameter__title">' + (o.badge ? '<span class="promo-badge" data-color="red">Промо</span>' : '') +
      '<span class="parameter__title-content">' + (o.icon ? I('components') : '') + '<span>Заголовок параметра</span>' + (o.tooltip ? '<button class="parameter__tooltip" type="button" aria-label="Подсказка">' + I('components') + '</button>' : '') + '</span></div>';
  }
  /* значение: frame false — без плашки · valueIcon */
  function value(o) { return '<div class="parameter__value"' + (o.frame === false ? ' data-value-frame-color="false"' : '') + '><span>Значение</span>' + (o.valueIcon ? I('components') : '') + '</div>'; }
  var LINK = '<a class="parameter__link" href="#parameter">Описание параметра</a>';
  var NOTE = '<span class="parameter__note"><span>Описание параметра</span><small>Описание параметра</small></span>';
  /* подзаголовок: view subtitle | many | hidden | custom */
  function subtitle(view) {
    var inner = view === 'many' ? '<span>Подзаголовок</span>' + LINK : view === 'hidden' ? LINK : view === 'custom' ? '<span>Описание параметра</span>' + NOTE + NOTE : 'Подзаголовок';
    return '<div class="parameter__subtitle">' + inner + '</div>';
  }
  function attrs(o) { return (o.pad ? ' data-padding-size="' + o.pad + '"' : '') + (o.gray ? ' data-on-gray' : '') + (o.top ? ' data-border-top' : '') + (o.bottom ? ' data-border-bottom' : ''); }
  /* mergedValue: значение напротив заголовка, подзаголовок под ними. o.items — число блоков (item2), o.sub false — без подзаголовка, o.val false — без значения */
  function merged(o) {
    o = o || {};
    var item = '  <div class="parameter__item">\n    <div class="parameter__row">' + title(o) + (o.val === false ? '' : value(o)) + '</div>' + (o.sub === false ? '' : '\n    ' + subtitle(o.view)) + '\n  </div>';
    return '<div class="parameter" data-merged-value' + attrs(o) + '>\n' + (o.items === 2 ? item + '\n' + item : item) + '\n</div>';
  }
  /* без mergedValue: заголовок и строки «подзаголовок — значение» */
  function split(o) {
    o = o || {};
    var r = '  <div class="parameter__row">' + subtitle(o.view) + value(o) + '</div>';
    return '<div class="parameter"' + attrs(o) + '>\n  ' + title(o) + '\n' + r + (o.items === 1 ? '' : '\n' + r) + '\n</div>';
  }
  /* ширина примера — как у варианта в Figma: 740 и 328 */
  function box(html, mobile) { return '<div style="width:' + (mobile ? 328 : 740) + 'px;max-width:100%"' + (mobile ? ' data-platform="mobile"' : '') + '>\n' + html + '\n</div>'; }
  function ex(label, html, extra) { var g = { label: label, layout: 'start', html: box(html), code: html }; if (extra) Object.keys(extra).forEach(function (k) { g[k] = extra[k]; }); return g; }
  function withLines(o) { o.top = true; o.bottom = true; return o; }
  S.page('parameter', {
    title: 'Parameter', lead: 'Параметр «заголовок — значение»: условия продукта, реквизиты, итоги расчёта. Заголовок может нести иконку, подсказку и бейдж, значение — стоять на плашке.',
    sections: [
      { title: 'mergedValue', note: 'С mergedValue значение стоит напротив заголовка, подзаголовок — под ними. Без него заголовок сверху, а у каждого подзаголовка своё значение.', groups: [
        ex('mergedValue · true', merged(withLines({ pad: 'big' }))),
        ex('mergedValue · false', split(withLines({ pad: 'big' }))),
        ex('item2 — второй блок в одном параметре', merged(withLines({ pad: 'big', items: 2 })))
      ] },
      { title: 'Поля и линии', note: 'paddingSize: small 12 · medium 16 · big 24. В стопке верхний параметр — без верхней линии, нижний — без нижней; обе линии только у одиночного.', groups: [
        ex('paddingSize small · medium · big', [merged(withLines({ sub: false })), merged(withLines({ pad: 'medium', sub: false })), merged(withLines({ pad: 'big', sub: false }))].join('\n<div style="height:24px"></div>\n'), { code: merged(withLines({ pad: 'medium', sub: false })) }),
        ex('Только borderTop · только borderBottom · без линий', [merged({ pad: 'medium', sub: false, top: true }), merged({ pad: 'medium', sub: false, bottom: true }), merged({ pad: 'medium', sub: false })].join('\n<div style="height:24px"></div>\n'), { code: merged({ pad: 'medium', sub: false, top: true }) })
      ] },
      { title: 'Заголовок и значение', groups: [
        ex('Только заголовок (value выключен)', merged(withLines({ pad: 'medium', sub: false, val: false }))),
        ex('Иконка, подсказка и бейдж у заголовка', merged(withLines({ pad: 'medium', sub: false, icon: true, tooltip: true, badge: true }))),
        ex('valueIcon — иконка в значении', merged(withLines({ pad: 'medium', sub: false, valueIcon: true }))),
        ex('valueFrameColor · false — значение без плашки', merged(withLines({ pad: 'medium', sub: false, frame: false }))),
        ex('on gray — плашка значения белая', merged(withLines({ pad: 'medium', gray: true })), { surface: 'gray' })
      ] },
      { title: 'Подзаголовок', note: 'view: subtitle — текст · manySubtitles — текст и ссылка на скрытое описание · hiddenSubtitle — только ссылка · custom — свои блоки.', groups: [
        ex('subtitle', merged(withLines({ pad: 'medium' }))),
        ex('manySubtitles', merged(withLines({ pad: 'medium', view: 'many' }))),
        ex('hiddenSubtitle', merged(withLines({ pad: 'medium', view: 'hidden' }))),
        ex('custom', merged(withLines({ pad: 'medium', view: 'custom' })))
      ] },
      { title: 'Mobile', note: 'На узком экране меняется только ширина и размер значения (H3 по платформе).', groups: [
        { label: 'mergedValue true · false', layout: 'top', html: box(merged(withLines({ pad: 'big' })), true) + '\n' + box(split(withLines({ pad: 'big' })), true), code: merged(withLines({ pad: 'big' })) }
      ] },
      { title: 'Parameter Group', note: 'Параметры вплотную: группа сама ставит одну линию на стык и по краям.', groups: [
        { label: 'Группа', layout: 'start', html: box('<div class="parameter-group">\n' + [1, 2, 3, 4].map(function () { return merged({ sub: false }); }).join('\n') + '\n</div>'), code: '<div class="parameter-group">\n' + merged({ sub: false }) + '\n' + merged({ sub: false }) + '\n</div>' }
      ] }
    ],
    props: [
      ['data-padding-size', 'small · medium · big', 'small', 'Поля сверху и снизу: 12 · 16 · 24'],
      ['data-merged-value', 'атрибут', '—', 'Значение напротив заголовка, блоки <code>.parameter__item</code> с зазором 20'],
      ['data-border-top · data-border-bottom', 'атрибуты', '—', 'Линия сверху и снизу, высоту не меняет'],
      ['data-on-gray', 'атрибут', '—', 'Параметр на сером фоне: плашка значения белая'],
      ['.parameter__value[data-value-frame-color]', 'false', 'true', 'Значение без плашки'],
      ['.parameter__title', 'бейдж · иконка · текст · подсказка', '—', 'Заголовок H5; всё, кроме текста, необязательно'],
      ['.parameter__subtitle', 'текст · .parameter__link · .parameter__note', '—', 'Подзаголовок: текст, ссылка на скрытое описание, свои блоки'],
      ['.parameter-group', 'обёртка', '—', 'Стопка параметров с линиями на стыках']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  function pre(color, size) { return '<span class="preloader"' + (color ? ' data-color="' + color + '"' : '') + (size ? ' data-size="' + size + '"' : '') + ' role="status" aria-label="Загрузка"></span>'; }
  S.page('preloader', {
    title: 'Preloader', lead: 'Индикатор ожидания: кольцо-дуга 270° со скруглёнными концами, вращается по часовой стрелке. Тот же спиннер стоит в загрузке кнопки и в переключателе.',
    sections: [
      { title: 'Размер и цвет', note: 'Medium — 24 × 24, кольцо 18, линия 1.8. Small — 16 × 16, кольцо 12, линия 1.2.', groups: [
        { label: 'Default · medium и small', html: pre('', '') + '\n' + pre('', 'small') },
        { label: 'White — на цветном и тёмном фоне', surface: 'dark', html: pre('white', '') + '\n' + pre('white', 'small') },
        { label: 'Black — чёрный 50 %', html: pre('black', '') + '\n' + pre('black', 'small') }
      ] },
      { title: 'В компонентах', groups: [
        { label: 'Кнопка: medium — кольцо 24, small — 16', html: h.btn('primary', 'Загрузка', { loading: true }) + '\n' + h.btn('secondary', 'Загрузка', { loading: true }) + '\n' + h.btn('primary', 'Загрузка', { loading: true, size: 'small' }) + '\n' + h.btn('outline', 'Загрузка', { loading: true, size: 'small' }) }
      ] }
    ],
    props: [['data-size', 'medium · small', 'medium', '24 × 24 или 16 × 16'], ['data-color', 'default · white · black', 'default', 'Brand Red, статичный белый или статичный чёрный 50 %'], ['role="status" · aria-label', '—', '—', 'Озвучивание для скринридера']]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var N = 0;
  // o: checked, disabled, state (hover | down), size (small), color (light), shimmer, label (false — без подписи), name
  function rb(text, o) {
    o = o || {};
    var a = (o.size ? ' data-text-size="' + o.size + '"' : '') + (o.color ? ' data-color="' + o.color + '"' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + (o.shimmer ? ' data-shimmer' : '');
    var i = '<input type="radio" name="' + (o.name || 'radio-demo-' + (++N)) + '"' + (o.checked ? ' checked' : '') + (o.disabled ? ' disabled' : '') + (o.label === false ? ' aria-label="' + text + '"' : '') + '>';
    return '<label class="radiobutton"' + a + '>' + i + '<span class="radiobutton__box"></span>' + (o.label === false ? '' : '<span class="radiobutton__label">' + text + '</span>') + '</label>';
  }
  function row(list) { return list.map(function (x) { return rb(x[0], x[1]); }).join('\n'); }
  // Color light стоит на статичных цветах — подложка тоже статичная, чтобы пример читался в обеих темах
  function onDark(html) { return '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;flex:1;margin:-24px;padding:24px;border-radius:var(--corner-radius-l);background:var(--static-stc-black)">\n' + html + '\n</div>'; }
  function withOpt(list, extra) { return list.map(function (x) { var o = {}, k; for (k in x[1]) o[k] = x[1][k]; for (k in extra) o[k] = extra[k]; return [x[0], o]; }); }
  var T = 'Подпись радиокнопки';
  var off = [[T, {}], [T, { state: 'hover' }], [T, { state: 'down' }], [T, { disabled: true }]];
  var on = [[T, { checked: true }], [T, { checked: true, state: 'hover' }], [T, { checked: true, state: 'down' }], [T, { checked: true, disabled: true }]];
  var group = '<fieldset class="radiobutton-group" role="radiogroup" aria-label="Название группы">\n  ' + [1, 2, 3, 4, 5].map(function (n) { return rb(T, { checked: n === 1, name: 'radio-group' }); }).join('\n  ') + '\n</fieldset>';

  S.page('radiobutton', {
    title: 'Radiobutton',
    lead: 'Радиокнопка — выбор одного пункта из нескольких. Кнопки одной группы связаны общим name; внутри настоящий input, поэтому работает с клавиатуры и в формах.',
    sections: [
      { title: 'Состояния', note: 'Hover и Down показаны принудительно через data-state; в работе это :hover и :active.',
        groups: [
          { label: 'Не выбрана: Passive · Hover · Down · Disabled', html: row(off) },
          { label: 'Выбрана: Passive · Hover · Down · Disabled', html: row(on) }
        ] },
      { title: 'Размер подписи', groups: [
          { label: 'textSize: Medium', html: row([off[0], on[0]]) },
          { label: 'textSize: Small', html: row(withOpt(off, { size: 'small' })) + '\n' + row(withOpt(on, { size: 'small' })) }
        ] },
      { title: 'Color: Light', note: 'Для тёмного фона: круг белый, точка чёрная. Цвета статичные и с темой не меняются.',
        groups: [
          { label: 'Не выбрана: Passive · Hover · Down · Disabled', html: onDark(row(withOpt(off, { color: 'light' }))), code: row(withOpt(off, { color: 'light' })) },
          { label: 'Выбрана: Passive · Hover · Down · Disabled', html: onDark(row(withOpt(on, { color: 'light' }))), code: row(withOpt(on, { color: 'light' })) },
          { label: 'textSize: Small', html: onDark(row(withOpt([off[0], on[0], off[3], on[3]], { color: 'light', size: 'small' }))), code: row(withOpt([off[0], on[0], off[3], on[3]], { color: 'light', size: 'small' })) }
        ] },
      { title: 'Подпись', groups: [
          { label: 'Без подписи (Show Label = false)', html: row([[T, { label: false }], [T, { label: false, checked: true }]]), note: 'Без видимой подписи радиокнопке нужен aria-label.' },
          { label: 'Shimmer: Medium · Small', html: row([[T, { shimmer: true }], [T, { shimmer: true, size: 'small' }]]) }
        ] },
      { title: 'Radiobutton Group', note: 'Вертикальный список, зазор 12. Пример живой: общий name оставляет выбранным один пункт.',
        groups: [{ label: 'Группа из пяти', layout: 'start', html: group }] }
    ],
    props: [
      ['input checked', 'атрибут', '—', 'Выбранное состояние (isChecked = Yes)'],
      ['input name', 'строка', '—', 'Общее имя связывает кнопки в группу'],
      ['input disabled', 'атрибут', '—', 'Недоступное состояние'],
      ['data-text-size', 'medium · small', 'medium', 'Подпись 15 / 24 или 12 / 18'],
      ['data-color', 'dark · light', 'dark', 'Dark — для светлого фона, Light — для тёмного'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон на время загрузки'],
      ['data-state', 'hover · down', '—', 'Только для витрины: показать состояние без наведения']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.addIcons({ 'bolt': 'M13 3v7h6l-8 11v-7h-6l8 -11z' });
  var BADGE = {
    promo: '<span class="promo-badge" data-color="red">Промо</span>',
    counter: '<span class="counter-badge" data-type="limitedcount" data-theme="red" data-is-adaptive><span>0/0</span>' + I('bolt') + '</span>',
    notification: '<span class="notification-badge" data-size="big">0</span>'
  };
  var ARROW = '<span class="row__arrow">' + I('chevron-right') + '</span>';
  /* o: attr default | badge | value | switch | button · size big · icon simple | colored · bg stroke | gray | white
        subtitle, arrow (false — выключить) · valueSub · badge promo | counter | notification · shimmer */
  function row(o) {
    o = o || {};
    var a = (o.size ? ' data-size="' + o.size + '"' : '') + (o.icon ? ' data-with-icon="' + o.icon + '"' : '') + (o.bg ? ' data-background="' + o.bg + '"' : '');
    if (o.shimmer) return '<div class="row"' + a + ' data-shimmer aria-busy="true"></div>';
    var attr = o.attr || 'default', arrow = o.arrow === false ? '' : ARROW, right = '', tag = 'a', link = ' href="#row"';
    if (attr === 'default') right = arrow ? '\n  ' + arrow : '';
    if (attr === 'badge') right = '\n  <span class="row__right">' + BADGE[o.badge || 'promo'] + arrow + '</span>';
    if (attr === 'value') right = '\n  <span class="row__right"><span class="row__value">0 000 ₽' + (o.valueSub ? '<small>Подзаголовок строки</small>' : '') + '</span>' + arrow + '</span>';
    if (attr === 'switch') { tag = 'div'; link = ''; right = '\n  <label class="switcher" data-text-size="medium"><input type="checkbox" aria-label="Заголовок строки"><span class="switcher__body"></span></label>'; }
    if (attr === 'button') { tag = 'div'; link = ''; right = '\n  ' + h.btn('ghost', 'Изменить', { size: 'small' }); }
    return '<' + tag + ' class="row"' + link + a + '>' + (o.icon ? '\n  <span class="row__icon">' + I('components') + '</span>' : '') +
      '\n  <span class="row__text"><span class="row__title">Заголовок строки</span>' + (o.subtitle === false ? '' : '<span class="row__subtitle">Подзаголовок строки</span>') + '</span>' + right + '\n</' + tag + '>';
  }
  /* колонка примеров шириной варианта в Figma: 1280+ — 550, 768 — 326, 360 — 328 */
  var W = { 'tablet-768': 326, mobile: 328 };
  function col(rows, platform) { return '<div style="display:flex;flex-direction:column;gap:12px;width:' + (W[platform] || 550) + 'px;max-width:100%"' + (platform ? ' data-platform="' + platform + '"' : '') + '>\n' + rows.join('\n') + '\n</div>'; }
  function ex(label, list, extra) { var g = { label: label, layout: 'start', html: col(list.map(row)), code: row(list[0]) }; if (extra) Object.keys(extra).forEach(function (k) { g[k] = extra[k]; }); return g; }
  function group(size, bg, platform) {
    var r = row({ attr: 'value', icon: 'simple', bg: bg, size: size });
    return '<div class="row-group"' + (size ? ' data-size="' + size + '"' : '') + (platform ? ' data-platform="' + platform + '"' : '') + ' style="width:' + (W[platform] || 550) + 'px;max-width:100%">\n' + [r, r, r].join('\n') + '\n</div>';
  }
  S.page('row', {
    title: 'Row', lead: 'Строка для перехода между экранами и вызова функций: в теле экрана или в списке. Справа — стрелка, значение, бейдж, переключатель или кнопка. Между строками оставляют 12.',
    sections: [
      { title: 'Attribute', note: 'Что стоит справа: стрелка для перехода, бейдж, значение, переключатель настройки или кнопка действия.', groups: [
        ex('default — переход на другой экран', [{}]),
        ex('badge', [{ attr: 'badge' }]),
        ex('value', [{ attr: 'value' }]),
        ex('switch/selector', [{ attr: 'switch' }]),
        ex('button', [{ attr: 'button' }])
      ] },
      { title: 'Иконка', note: 'with icon: no · simple icon — серая плашка · colored icon — цветная.', groups: [
        ex('simple icon · colored icon', [{ icon: 'simple' }, { icon: 'colored' }, { icon: 'colored', attr: 'value' }])
      ] },
      { title: 'Подложка', note: 'backgroundView. Тень — на белом фоне, серая — чтобы снизить акцент, обводка — только на белом. Тень на сером не используют.', groups: [
        ex('shadow', [{ icon: 'simple' }]),
        ex('stroke', [{ icon: 'simple', bg: 'stroke' }]),
        ex('gray', [{ icon: 'simple', bg: 'gray' }]),
        ex('white — на сером фоне', [{ icon: 'simple', bg: 'white' }], { surface: 'gray' })
      ] },
      { title: 'Размер', note: 'Size big отличается полями, плашкой иконки и стилем заголовка и значения.', groups: [
        ex('small', [{}, { icon: 'simple', attr: 'value' }]),
        ex('big', [{ size: 'big' }, { size: 'big', icon: 'simple', attr: 'value' }, { size: 'big', attr: 'button' }])
      ] },
      { title: 'Состав', groups: [
        ex('Subtitle выключен', [{ subtitle: false }, { subtitle: false, icon: 'simple', attr: 'value' }]),
        ex('Arrow выключен', [{ arrow: false }, { arrow: false, attr: 'value' }]),
        ex('Value Subtitle — подпись под значением', [{ attr: 'value', valueSub: true }]),
        ex('Бейдж: PromoBadge · CounterBadge · NotificationBadge', [{ attr: 'badge' }, { attr: 'badge', badge: 'counter' }, { attr: 'badge', badge: 'notification' }])
      ] },
      { title: 'Загрузка', groups: [
        ex('Shimmer · small и big', [{ shimmer: true }, { shimmer: true, size: 'big' }])
      ] },
      { title: 'Платформа', note: 'Поля, плашка иконки, стрелка и подзаголовок меняются по ширине экрана: 1024 и шире, 768, 360. data-platform задаёт вид явно. Size big на 360 нет.', groups: [
        { label: '768 · small и big', layout: 'start', html: col([row({}), row({ icon: 'simple', attr: 'value' }), row({ size: 'big', icon: 'simple' }), row({ size: 'big', attr: 'button' })], 'tablet-768'), code: '<div data-platform="tablet-768">\n' + row({}) + '\n</div>' },
        { label: '360 · small', layout: 'start', html: col([row({}), row({ icon: 'simple' }), row({ icon: 'colored', attr: 'value' }), row({ attr: 'button' }), row({ shimmer: true })], 'mobile'), code: '<div data-platform="mobile">\n' + row({}) + '\n</div>' }
      ] },
      { title: 'Row Group', note: 'Группа держит зазор между строками: 12 у small и 16 у big.', groups: [
        { label: 'Small', layout: 'start', html: group('', 'gray'), code: '<div class="row-group">\n' + row({ attr: 'value', icon: 'simple', bg: 'gray' }) + '\n</div>' },
        { label: 'Big', layout: 'start', html: group('big', 'gray'), code: '<div class="row-group" data-size="big">\n' + row({ attr: 'value', icon: 'simple', bg: 'gray', size: 'big' }) + '\n</div>' },
        { label: '360 · Small', layout: 'start', html: group('', 'gray', 'mobile'), code: '<div class="row-group" data-platform="mobile">\n' + row({ attr: 'value', icon: 'simple', bg: 'gray' }) + '\n</div>' }
      ] }
    ],
    props: [
      ['data-size', 'small · big', 'small', 'Поля, плашка иконки, стиль заголовка и значения'],
      ['data-with-icon', 'simple · colored', 'нет иконки', 'Цвет плашки под иконкой <code>.row__icon</code>'],
      ['data-background', 'shadow · stroke · gray · white', 'shadow', 'Подложка строки (backgroundView)'],
      ['data-platform', 'tablet-768 · mobile', 'по ширине экрана', 'Вид для 768 и 360 явно'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон загрузки, содержимое скрыто'],
      ['.row__right', 'бейдж · значение + стрелка', '—', 'Атрибут справа: badge и value; переключатель и кнопка ставятся без обёртки и без стрелки'],
      ['.row__value small', 'текст', '—', 'Подпись под значением (Value Subtitle)'],
      ['.row__arrow', 'иконка', '—', 'Стрелка перехода (Arrow)'],
      ['.row-group', 'обёртка', '—', 'Колонка строк с зазором 12 · 16']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var LINES = ['Первый пункт списка', 'Второй пункт списка', 'Третий пункт списка', 'Четвёртый пункт списка', 'Пятый пункт списка', 'Шестой пункт списка', 'Седьмой пункт списка', 'Восьмой пункт списка', 'Девятый пункт списка', 'Десятый пункт списка'];
  var LIST = LINES.map(function (t) { return '\n  <p class="t-paragraph-wide" style="margin:0">' + t + '</p>'; }).join('');
  S.page('scrollbar', {
    title: 'ScrollBar',
    lead: 'Полоса прокрутки: тонкий ползунок без дорожки. Показывает, что содержимое длиннее области, и где сейчас находится пользователь.',
    sections: [
      { title: 'Ползунок', note: 'Ширина 4, высота зависит от доли видимого содержимого, но не меньше 48.',
        groups: [
          { label: 'ScrollBar_Thumb: 48 · 96 · 160', layout: 'top', html: '<span class="scroll-bar__thumb"></span>\n<span class="scroll-bar__thumb" style="height:96px"></span>\n<span class="scroll-bar__thumb" style="height:160px"></span>' },
          { label: 'На сером фоне', surface: 'gray', layout: 'top', html: '<span class="scroll-bar__thumb"></span>\n<span class="scroll-bar__thumb" style="height:96px"></span>' }
        ] },
      { title: 'Область с прокруткой', note: 'Класс .scroll-bar на прокручиваемом блоке оформляет его родную полосу как ползунок. Между содержимым и полосой — отступ 12. Пример живой.',
        groups: [
          { label: 'Вертикальная прокрутка', layout: 'start', html: '<div class="scroll-bar" tabindex="0" role="region" aria-label="Список с прокруткой" style="width:336px;height:160px;padding-right:12px">' + LIST + '\n</div>' },
          { label: 'Горизонтальная прокрутка', layout: 'start', html: '<div class="scroll-bar" data-orientation="horizontal" tabindex="0" role="region" aria-label="Ряд с прокруткой" style="width:336px;padding-bottom:12px">\n  <p class="t-paragraph-wide" style="margin:0;white-space:nowrap">' + LINES.join(' · ') + '</p>\n</div>' }
        ] }
    ],
    props: [
      ['.scroll-bar', 'класс на прокручиваемом блоке', '—', 'Родная полоса прокрутки в виде ползунка: ширина 4, без дорожки. Высоту блока и отступ до полосы (12) задаёт место применения'],
      ['data-orientation', 'horizontal', 'vertical', 'Горизонтальная прокрутка вместо вертикальной'],
      ['.scroll-bar__thumb', 'span', '—', 'Ползунок как отдельный элемент: 4 × 48, высота задаётся свойством height'],
      ['tabindex="0"', 'атрибут', '—', 'Чтобы область прокручивалась с клавиатуры; вместе с role="region" и aria-label']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({
    'x': 'M18 6L6 18M6 6L18 18',
    'search': 'M21 21L15 15M3 10C3 10.9193 3.18106 11.8295 3.53284 12.6788C3.88463 13.5281 4.40024 14.2997 5.05025 14.9497C5.70026 15.5998 6.47194 16.1154 7.32122 16.4672C8.1705 16.8189 9.08075 17 10 17C10.9193 17 11.8295 16.8189 12.6788 16.4672C13.5281 16.1154 14.2997 15.5998 14.9497 14.9497C15.5998 14.2997 16.1154 13.5281 16.4672 12.6788C16.8189 11.8295 17 10.9193 17 10C17 9.08075 16.8189 8.1705 16.4672 7.32122C16.1154 6.47194 15.5998 5.70026 14.9497 5.05025C14.2997 4.40024 13.5281 3.88463 12.6788 3.53284C11.8295 3.18106 10.9193 3 10 3C9.08075 3 8.1705 3.18106 7.32122 3.53284C6.47194 3.88463 5.70026 4.40024 5.05025 5.05025C4.40024 5.70026 3.88463 6.47194 3.53284 7.32122C3.18106 8.1705 3 9.08075 3 10Z'
  });
  var Q = 'Введённый запрос', MASK = '+7 (___) ___-__-__', LONG = 'Введённый запрос длиннее одной строки: поле растёт по тексту, пока не дойдёт до предела';
  function list(n) {
    if (!n) return '';
    var h = '\n  <div class="dropdown search__list"' + (n > 6 ? ' data-scroll' : '') + ' role="listbox">';
    for (var i = 0; i < n; i++) h += '\n    <button class="item" type="button" role="option"><span>Пункт списка</span></button>';
    return h + '\n  </div>';
  }
  /* o: type (compact), theme, value, placeholder, focused, verification, disabled, shimmer, area, open, loader, required, notice */
  function search(o) {
    o = o || {};
    var ctl = ' role="combobox" aria-autocomplete="list" aria-expanded="' + !!o.open + '"' + (o.verification === 'error' ? ' aria-invalid="true"' : '') + (o.disabled ? ' disabled' : '');
    var loader = '<span class="search__loader"><span class="preloader" data-size="small"></span></span>';
    if (o.type === 'compact') {
      return '<div class="search" data-type="compact"' + (o.theme ? ' data-theme="' + o.theme + '"' : '') + (o.focused ? ' data-focused' : '') + (o.verification ? ' data-verification="' + o.verification + '"' : '') + (o.loader ? ' data-show-loader' : '') + (o.shimmer ? ' data-shimmer aria-busy="true"' : '') + '>' +
        '\n  <label class="search__input">\n    <span class="search__icon">' + I('search') + '</span>\n    <input class="search__control" type="search" aria-label="Поиск" placeholder="Поиск"' + (o.value ? ' value="' + o.value + '"' : '') + ctl + '>\n    ' + loader +
        '\n    <button class="search__clear" type="button" aria-label="Очистить">' + I('x') + '</button>\n  </label>' +
        (o.notice === false ? '' : '\n  <span class="search__notice">Подсказка под полем</span>') + list(o.items || (o.open ? 6 : 0)) + '\n</div>';
    }
    var a = (o.focused ? ' data-focused' : '') + (o.verification ? ' data-verification="' + o.verification + '"' : '') + (o.shimmer ? ' data-shimmer aria-busy="true"' : '');
    var c = ' class="textfield__control" placeholder="' + (o.placeholder || ' ') + '"' + ctl;
    var control = o.area ? '<textarea' + c + ' rows="1">' + (o.value || '') + '</textarea>' : '<input type="text"' + c + (o.value ? ' value="' + o.value + '"' : '') + '>';
    return '<div class="search"' + (o.loader ? ' data-show-loader' : '') + '>\n  <label class="textfield"' + a + '>\n    <span class="textfield__input">\n      <span class="textfield__title">\n        <span class="textfield__label">Название поля' + (o.required === false ? '' : '<span class="textfield__required">*</span>') + '</span>\n        ' + control +
      '\n      </span>\n      <span class="textfield__icon">' + I('search') + '</span>\n      ' + loader + '\n    </span>' +
      (o.notice === false ? '' : '\n    <span class="textfield__notice">Подсказка под полем</span>') + '\n  </label>' + list(o.items || (o.open ? 6 : 0)) + '\n</div>';
  }
  /* поля шириной 343, как варианты в Figma; h — высота под раскрытый список */
  function g(label, items, x) {
    x = x || {};
    return { label: label, layout: 'top', surface: x.surface, note: x.note,
      html: items.map(function (o) { return '<div style="width:343px' + (o.open ? ';height:' + (o.type === 'compact' ? 382 : 402) + 'px' : '') + '"' + (x.live ? ' data-live' : '') + '>' + search(o) + '</div>'; }).join('\n'),
      code: items.map(search).join('\n\n') };
  }
  function both(list, extra) { return list.map(function (o) { var r = {}, k; for (k in o) r[k] = o[k]; for (k in extra) r[k] = extra[k]; return r; }); }
  var C = { type: 'compact' };
  var compact = [
    ['Label · Placeholder в фокусе · Mask в фокусе · Input text', [{}, { focused: true }, { focused: true, value: MASK }, { value: Q }]],
    ['Verification: error · valid', [{ verification: 'error' }, { value: Q, verification: 'error' }, { value: Q, verification: 'valid' }]],
    ['Disabled · Shimmer', [{ disabled: true }, { value: Q, disabled: true }, { shimmer: true }]]
  ];
  S.page('search', {
    title: 'Search',
    lead: 'Поиск в двух видах. Compact — поисковая строка: крестик очищает поле, поэтому выход из поиска делается отдельно. Textfield — поле формы с подсказками из справочника, например для адреса.',
    sections: [
      { title: 'Type compact', note: 'Поисковая строка высотой 40. В фокусе темнеет и показывает крестик.', groups: compact.map(function (r) { return g(r[0], both(r[1], C)); }).concat([
        g('В фокусе с результатами и загрузкой (Show Result, Show Loader)', [{ type: 'compact', value: Q, open: true, loader: true }])
      ]) },
      { title: 'Type compact · Theme white', note: 'Белая строка для серого фона.', groups: compact.map(function (r) { return g(r[0], both(r[1], { type: 'compact', theme: 'white' }), { surface: 'gray' }); }) },
      { title: 'Type textfield', note: 'Тот же TextField с иконкой поиска. В формах между полями — 12.', groups: [
        g('Label · Placeholder в фокусе · Mask в фокусе · Input text', [{}, { focused: true, placeholder: 'Поиск' }, { focused: true, value: MASK }, { value: Q }]),
        g('Verification: error · valid', [{ verification: 'error' }, { value: Q, verification: 'error' }, { value: Q, verification: 'valid' }]),
        g('Disabled · Shimmer', [{ disabled: true }, { value: Q, disabled: true }, { shimmer: true }]),
        g('В фокусе с результатами и загрузкой (Show Result, Show Loader)', [{ value: Q, open: true, loader: true }])
      ] },
      { title: 'SearchArea', note: 'Длинный запрос переносится на новую строку: поле растёт от 60 до 189, дальше текст прокручивается.', groups: [
        g('Label · Input text в одну строку · в несколько строк', [{ area: true }, { area: true, value: Q }, { area: true, value: LONG }])
      ] },
      { title: 'Живой пример', note: 'Начните печатать: появится загрузка, затем список. Пункт подставляется в поле, крестик или Esc закрывают список.', groups: [
        g('Compact · Textfield', [{ type: 'compact', items: 8 }, { placeholder: 'Поиск', items: 8 }], { live: true })
      ] }
    ],
    props: [
      ['data-type', 'compact', 'textfield', 'Вид: поисковая строка или поле формы'],
      ['data-theme', 'white', 'default', 'Только compact: белая строка для серого фона'],
      ['data-verification', 'error · valid', 'no', 'Результат проверки. У compact — на .search, у textfield — на вложенном .textfield'],
      ['disabled', 'атрибут контрола', '—', 'Недоступное поле'],
      ['data-shimmer', 'атрибут', '—', 'Загрузка поля. У compact — на .search, у textfield — на вложенном .textfield'],
      ['data-show-loader', 'атрибут', '—', 'Идёт поиск: спиннер (Show Loader)'],
      ['aria-expanded', 'true · false', 'false', 'На контроле: список результатов открыт (Show Result)'],
      ['textarea', 'контрол — textarea', 'input', 'Только textfield: SearchArea, поле растёт по тексту'],
      ['data-focused', 'атрибут', '—', 'Только для витрины: показать фокус без фокуса'],
      ['.search__list', 'часть', '—', 'Список результатов: панель .dropdown с пунктами .item; больше шести пунктов — data-scroll'],
      ['.search__clear', 'часть, button', '—', 'Только compact: очистка, видна в фокусе']
    ],
    init: function (root) {
      var timer = {};
      function parts(el) { var s = el.closest('[data-live] .search'); return s && { s: s, c: s.querySelector('.search__control, .textfield__control') }; }
      function close(p) { p.c.setAttribute('aria-expanded', 'false'); p.s.removeAttribute('data-show-loader'); }
      root.addEventListener('input', function (e) {
        var p = parts(e.target); if (!p || e.target !== p.c) return;
        var id = p.s.dataset.id || (p.s.dataset.id = String(Math.random()));
        clearTimeout(timer[id]);
        if (!p.c.value.trim()) return close(p);
        p.s.setAttribute('data-show-loader', '');
        timer[id] = setTimeout(function () { p.s.removeAttribute('data-show-loader'); if (p.c.value.trim()) p.c.setAttribute('aria-expanded', 'true'); }, 500);
      });
      root.addEventListener('mousedown', function (e) { if (e.target.closest('[data-live] .search__clear, [data-live] .search__list')) e.preventDefault(); });
      root.addEventListener('click', function (e) {
        var p = parts(e.target), item = e.target.closest('.search__list .item'), clear = e.target.closest('.search__clear');
        root.querySelectorAll('[data-live] .search').forEach(function (s) { if (!p || s !== p.s) close({ s: s, c: s.querySelector('.search__control, .textfield__control') }); });
        if (!p) return;
        if (item) { p.c.value = item.textContent.trim(); close(p); p.c.focus(); }
        if (clear) { p.c.value = ''; close(p); p.c.focus(); }
      });
      root.addEventListener('keydown', function (e) { var p = parts(e.target); if (p && e.key === 'Escape') close(p); });
      /* запас для браузеров без field-sizing: высота SearchArea по тексту */
      function fit(t) { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }
      if (!(window.CSS && CSS.supports && CSS.supports('field-sizing', 'content'))) {
        root.querySelectorAll('.search textarea.textfield__control').forEach(fit);
        root.addEventListener('input', function (e) { if (e.target.matches && e.target.matches('.search textarea.textfield__control')) fit(e.target); });
      }
    }
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  var ITEM = '<div class="list-data"><span class="list-data__text"><span class="list-data__title">Заголовок пункта</span></span></div>';
  var LIST = '<div class="list-data-group">\n      ' + [ITEM, ITEM, ITEM].join('\n      <hr class="divider">\n      ') + '\n    </div>';
  var STUB = h.listData({ bg: 'gray', title: 'Значение', sub: 'Название', value: h.btn('primary', 'Название', { size: 'small' }) });
  /* o: position · open · shimmer · icon (false — без иконки) · content */
  function section(o) {
    o = o || {};
    var a = (o.position ? ' data-position="' + o.position + '"' : '') + (o.open ? ' open' : '') + (o.shimmer ? ' data-shimmer aria-busy="true"' : '');
    return '<details class="section-accordion"' + a + '>\n  <summary class="section-accordion__title">' + (o.icon === false ? '' : I('components')) + '<span class="section-accordion__text">Заголовок секции</span><span class="section-accordion__button">' + I('chevron-down') + '</span></summary>\n  <div class="section-accordion__content">\n    ' + (o.content || LIST) + '\n  </div>\n</details>';
  }
  /* ширина примера — как у варианта в Figma: 740 и 336 */
  function box(html, mobile) { return '<div style="width:' + (mobile ? 336 : 740) + 'px;max-width:100%"' + (mobile ? ' data-platform="mobile"' : '') + '>\n' + html + '\n</div>'; }
  function group(n, o, mobile) { var a = []; while (n--) a.push(section(o)); return box('<div class="section-accordion-group">\n' + a.join('\n') + '\n</div>', mobile); }
  function ex(label, o, mobile, note) { return { label: label, note: note, surface: 'gray', layout: 'start', html: box(section(o), mobile), code: section(o) }; }
  S.page('sectionaccordion', {
    title: 'SectionAccordion', lead: 'Секция-аккордеон для содержимого сложнее, чем у обычного аккордеона: списки, параметры, вложенные вопросы. Лежит на сером фоне без подложек; секции стыкуются в группу.',
    sections: [
      { title: 'Position · 768+', note: 'Position задаёт скругления и поля для стыковки секций: у внешнего края — большое скругление и поле 4, у стыка — 8 и без поля.', groups: [
        ex('Single — одиночная', {}),
        ex('Top — первая в группе', { position: 'top' }),
        ex('Between — между секциями', { position: 'between' }),
        ex('Down — последняя в группе', { position: 'down' })
      ] },
      { title: 'Состояния', note: 'Раскрытие живое: это нативный details. В открытом виде секция скругляется целиком, шапка отделяется линией.', groups: [
        ex('Opened', { open: true }),
        ex('Show icon выключен', { icon: false }),
        ex('Shimmer · закрыта', { shimmer: true }),
        ex('Shimmer · открыта', { shimmer: true, open: true, content: STUB })
      ] },
      { title: 'Mobile', note: 'На экранах уже 768 шапка 56, заголовок H5, кнопка 24; data-platform="mobile" включает мобильный вид явно.', groups: [
        { label: 'Single · Top · Between · Down', surface: 'gray', layout: 'top', html: [box(section(), true), box(section({ position: 'top' }), true), box(section({ position: 'between' }), true), box(section({ position: 'down' }), true)].join('\n'), code: section({ position: 'top' }) },
        { label: 'Opened · Shimmer', surface: 'gray', layout: 'top', html: [box(section({ open: true }), true), box(section({ shimmer: true }), true), box(section({ shimmer: true, open: true, content: STUB }), true)].join('\n'), code: section({ open: true }) }
      ] },
      { title: 'SectionAccordionGroup', note: 'Группа стыкует секции с зазором 1 и сама расставляет Position. Открытая секция отделяется от соседей зазором и скругляется целиком.', groups: [
        { label: '768+ · With icon', surface: 'gray', layout: 'start', html: group(5, {}), code: '<div class="section-accordion-group">\n' + section() + '\n' + section() + '\n</div>' },
        { label: '768+ · без иконок', surface: 'gray', layout: 'start', html: group(4, { icon: false }), code: '<div class="section-accordion-group">\n' + section({ icon: false }) + '\n' + section({ icon: false }) + '\n</div>' },
        { label: 'Mobile', surface: 'gray', layout: 'start', html: group(5, {}, true), code: '<div class="section-accordion-group" data-platform="mobile">\n' + section() + '\n' + section() + '\n</div>' }
      ] }
    ],
    props: [
      ['open', 'атрибут details', '—', 'Открытое состояние (State Opened); переключается кликом и с клавиатуры'],
      ['data-position', 'single · top · between · down', 'single', 'Скругления и поля для стыковки; внутри <code>.section-accordion-group</code> выставляется само'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон: полоса вместо заголовка, шапка не нажимается'],
      ['data-platform', 'mobile', 'по ширине экрана', 'Мобильный вид явно; без атрибута включается на экранах уже 768'],
      ['.section-accordion__title', 'иконка · текст · бейдж · кнопка', '—', 'Шапка: иконка и бейдж необязательны'],
      ['.section-accordion__content', 'слот', '—', 'Содержимое секции, зазор между блоками 16'],
      ['.section-accordion-group', 'обёртка', '—', 'Колонка секций с зазором 1']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  var V = 'Выбранное значение', P = 'Подсказка в поле';
  function list(n, named) {
    var h = '\n  <div class="dropdown select__list"' + (n > 6 ? ' data-scroll' : '') + ' role="listbox">';
    for (var i = 0; i < n; i++) h += '\n    <button class="item" type="button" role="option"><span>Пункт списка' + (named ? ' ' + (i + 1) : '') + '</span></button>';
    return h + '\n  </div>';
  }
  /* o: type (combobox), value, placeholder, open, verification, disabled, shimmer, notice, required, items, named */
  function select(o) {
    o = o || {};
    var combo = o.type === 'combobox';
    var a = (o.verification ? ' data-verification="' + o.verification + '"' : '') + (o.shimmer ? ' data-shimmer aria-busy="true"' : '');
    var c = '<input class="textfield__control" type="text" role="combobox" aria-haspopup="listbox" aria-expanded="' + !!o.open + '"' + (combo ? ' aria-autocomplete="list"' : ' readonly') + ' placeholder="' + (o.placeholder || ' ') + '"' + (o.value ? ' value="' + o.value + '"' : '') + (o.verification === 'error' ? ' aria-invalid="true"' : '') + (o.disabled ? ' disabled' : '') + '>';
    return '<div class="select">\n  <label class="textfield"' + a + '>\n    <span class="textfield__input">\n      <span class="textfield__title">\n        <span class="textfield__label">Название поля' + (o.required ? '<span class="textfield__required">*</span>' : '') + '</span>\n        ' + c + '\n      </span>' +
      (combo ? '' : '\n      <span class="textfield__icon">' + I('chevron-down') + '</span>') + '\n    </span>' +
      (o.notice ? '\n    <span class="textfield__notice">Подсказка под полем</span>' : '') + '\n  </label>' +
      (o.open || o.items ? list(o.items || 6, o.named) : '') + '\n</div>';
  }
  /* поля шириной 384, как варианты в Figma; раскрытому нужна высота под список */
  function g(label, items, x) {
    x = x || {};
    return { label: label, layout: 'top', note: x.note,
      html: items.map(function (o) { return '<div style="width:384px' + (o.open ? ';height:380px' : '') + '"' + (x.live ? ' data-live' : '') + '>' + select(o) + '</div>'; }).join('\n'),
      code: items.map(select).join('\n\n') };
  }
  function type(t) {
    function w(list) { return list.map(function (o) { o.type = t; return o; }); }
    return [
      g('Label · Input text', w([{}, { value: V }])),
      g('Раскрыт (Focused): Placeholder · Input text', w([{ open: true, placeholder: P }, { open: true, value: V }])),
      g('Verification: error · valid', w([{ value: V, verification: 'error' }, { value: V, verification: 'valid' }])),
      g('Disabled', w([{ disabled: true }, { value: V, disabled: true }]))
    ];
  }
  S.page('select', {
    title: 'Select',
    lead: 'Выбор одного значения из списка. Classic — только выбор, Combobox — с вводом: текст сужает список. Собран на текстовом поле, список раскрывается под ним.',
    sections: [
      { title: 'Type classic', note: 'Поле с шевроном: нажатие раскрывает список, печатать нельзя.', groups: type('classic') },
      { title: 'Type combobox', note: 'Поле без шеврона: список раскрывается при вводе.', groups: type('combobox') },
      { title: 'Shimmer, Noticetext, Required', groups: [
        g('Shimmer · с подсказкой · ошибка с подсказкой · со звёздочкой', [{ shimmer: true }, { notice: true }, { value: V, verification: 'error', notice: true }, { required: true }])
      ] },
      { title: 'Живой пример', note: 'Classic открывается нажатием, Enter, пробелом или стрелкой вниз; Combobox — при вводе и сужает список. Стрелки ходят по пунктам, Esc закрывает.', groups: [
        g('Classic · Combobox', [{ items: 8, named: true }, { type: 'combobox', placeholder: P, items: 8, named: true }], { live: true })
      ] }
    ],
    props: [
      ['readonly', 'атрибут контрола', '—', 'Type classic: только выбор из списка, справа шеврон. Без атрибута — Type combobox'],
      ['aria-expanded', 'true · false', 'false', 'На контроле: список раскрыт (Focused)'],
      ['data-verification', 'error · valid', 'no', 'На вложенном .textfield: результат проверки. Для ошибки ещё aria-invalid="true" на контроле'],
      ['disabled', 'атрибут контрола', '—', 'Недоступное поле'],
      ['data-shimmer', 'атрибут', '—', 'На вложенном .textfield: загрузка'],
      ['.textfield__notice', 'часть', '—', 'Подсказка под полем (Noticetext)'],
      ['.select__list', 'часть', '—', 'Список: панель .dropdown с пунктами .item; больше шести пунктов — data-scroll. Выбранный пункт — aria-selected="true" и data-state="active"']
    ],
    init: function (root) {
      function parts(el) { var s = el && el.closest && el.closest('[data-live] .select'); return s && { s: s, c: s.querySelector('.textfield__control'), l: s.querySelector('.select__list') }; }
      function items(p) { return Array.prototype.filter.call(p.l.querySelectorAll('.item'), function (i) { return !i.hidden; }); }
      function open(p, on) { p.c.setAttribute('aria-expanded', String(on)); }
      function isOpen(p) { return p.c.getAttribute('aria-expanded') === 'true'; }
      function closeOthers(p) { root.querySelectorAll('[data-live] .select').forEach(function (s) { if (!p || s !== p.s) s.querySelector('.textfield__control').setAttribute('aria-expanded', 'false'); }); }
      function pick(p, item) {
        p.l.querySelectorAll('.item').forEach(function (i) { var on = i === item; i.setAttribute('aria-selected', String(on)); if (on) i.setAttribute('data-state', 'active'); else i.removeAttribute('data-state'); i.hidden = false; });
        p.c.value = item.textContent.trim(); open(p, false); p.c.focus();
      }
      /* нажатие на список не забирает фокус у поля, иначе список закроется раньше клика */
      root.addEventListener('mousedown', function (e) { if (e.target.closest('[data-live] .select__list')) e.preventDefault(); });
      root.addEventListener('click', function (e) {
        var p = parts(e.target), item = e.target.closest('.select__list .item');
        closeOthers(p);
        if (!p) return;
        if (item) return pick(p, item);
        /* клик по подписи и шеврону приходит ещё раз — уже на контрол: считаем только его */
        if (e.target === p.c && !p.c.disabled) open(p, p.c.readOnly ? !isOpen(p) : true);
      });
      root.addEventListener('input', function (e) {
        var p = parts(e.target); if (!p || e.target !== p.c) return;
        var q = p.c.value.trim().toLowerCase(), n = 0;
        p.l.querySelectorAll('.item').forEach(function (i) { i.hidden = q && i.textContent.toLowerCase().indexOf(q) < 0; if (!i.hidden) n++; });
        open(p, n > 0);
      });
      root.addEventListener('keydown', function (e) {
        var p = parts(e.target); if (!p) return;
        var list = items(p), at = list.indexOf(document.activeElement);
        if (e.key === 'Escape') { open(p, false); p.c.focus(); }
        else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (!isOpen(p)) open(p, true);
          var next = list[e.key === 'ArrowDown' ? Math.min(at + 1, list.length - 1) : at - 1];
          (next || p.c).focus();
        }
        else if ((e.key === 'Enter' || e.key === ' ') && e.target === p.c && p.c.readOnly) { e.preventDefault(); open(p, !isOpen(p)); }
      });
      root.addEventListener('focusout', function (e) { var p = parts(e.target); if (p && !p.s.contains(e.relatedTarget)) open(p, false); });
    }
  });
})(window.STAND);

(function (S) {
  'use strict';
  // o: checked, disabled, state (hover | down), color (light), error, shimmer
  function sel(o) {
    o = o || {};
    var a = (o.color ? ' data-color="' + o.color + '"' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + (o.error ? ' data-error' : '') + (o.shimmer ? ' data-shimmer' : '');
    return '<label class="selector"' + a + '><input type="checkbox" aria-label="Название пункта"' + (o.checked ? ' checked' : '') + (o.disabled ? ' disabled' : '') + (o.error ? ' aria-invalid="true"' : '') + '><span class="selector__box"></span></label>';
  }
  function row(list) { return list.map(sel).join('\n'); }
  // Color light стоит на статичных цветах — подложка тоже статичная, чтобы пример читался в обеих темах
  function onDark(html) { return '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;flex:1;margin:-24px;padding:24px;border-radius:var(--corner-radius-l);background:var(--static-stc-black)">\n' + html + '\n</div>'; }
  function withOpt(list, extra) { return list.map(function (x) { var o = {}, k; for (k in x) o[k] = x[k]; for (k in extra) o[k] = extra[k]; return o; }); }
  var off = [{}, { state: 'hover' }, { state: 'down' }, { disabled: true }, { error: true }];
  var on = [{ checked: true }, { checked: true, state: 'hover' }, { checked: true, state: 'down' }, { checked: true, disabled: true }];

  S.page('selector', {
    title: 'Selector',
    lead: 'Селектор — круглая плитка-чекбокс 32 × 32 без подписи: отметить карточку, строку таблицы или пункт списка. Внутри настоящий input, подпись задаётся через aria-label.',
    sections: [
      { title: 'Состояния', note: 'Hover и Down показаны принудительно через data-state; в работе это :hover и :active. Примеры живые.',
        groups: [
          { label: 'Не выбран: Passive · Hover · Down · Disabled · Error', html: row(off) },
          { label: 'Выбран: Passive · Hover · Down · Disabled', html: row(on) }
        ] },
      { title: 'Color: Light', note: 'Для тёмного фона: круг белый, галочка чёрная. Цвета статичные и с темой не меняются.',
        groups: [
          { label: 'Не выбран: Passive · Hover · Down · Disabled · Error', html: onDark(row(withOpt(off, { color: 'light' }))), code: row(withOpt(off, { color: 'light' })) },
          { label: 'Выбран: Passive · Hover · Down · Disabled', html: onDark(row(withOpt(on, { color: 'light' }))), code: row(withOpt(on, { color: 'light' })) }
        ] },
      { title: 'Shimmer', groups: [{ label: 'Скелетон', html: sel({ shimmer: true }) }] }
    ],
    props: [
      ['input checked', 'атрибут', '—', 'Выбранное состояние (Checked = true)'],
      ['input disabled', 'атрибут', '—', 'Недоступное состояние'],
      ['input aria-label', 'строка', '—', 'Подпись для скринридера: у селектора нет видимого текста'],
      ['data-color', 'dark · light', 'dark', 'Dark — для светлого фона, Light — для тёмного'],
      ['data-error', 'атрибут', '—', 'Рамка ошибки; полю добавить aria-invalid="true"'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон на время загрузки'],
      ['data-state', 'hover · down', '—', 'Только для витрины: показать состояние без наведения']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({
    'chevron-left': 'M15 6L9 12L15 18',
    'chart-line': 'M4 19H20M4 15L8 9L12 11L16 6L20 10',
    'file-invoice': 'M14 3V7C14 7.265 14.105 7.52 14.293 7.707C14.48 7.895 14.735 8 15 8H19M19 8L14 3H7C6.47 3 5.961 3.211 5.586 3.586C5.211 3.961 5 4.47 5 5V19C5 19.53 5.211 20.039 5.586 20.414C5.961 20.789 6.47 21 7 21H17C17.53 21 18.039 20.789 18.414 20.414C18.789 20.039 19 19.53 19 19V8ZM9 7H10M9 13H15M13 17H15',
    'message': 'M8 9H16M8 13H14M18 4C18.796 4 19.559 4.316 20.121 4.879C20.684 5.441 21 6.204 21 7V15C21 15.796 20.684 16.559 20.121 17.121C19.559 17.684 18.796 18 18 18H13L8 21V18H6C5.204 18 4.441 17.684 3.879 17.121C3.316 16.559 3 15.796 3 15V7C3 6.204 3.316 5.441 3.879 4.879C4.441 4.316 5.204 4 6 4H18Z',
    'folder': 'M5 4H9L12 7H19C19.53 7 20.039 7.211 20.414 7.586C20.789 7.961 21 8.47 21 9V17C21 17.53 20.789 18.039 20.414 18.414C20.039 18.789 19.53 19 19 19H5C4.47 19 3.961 18.789 3.586 18.414C3.211 18.039 3 17.53 3 17V6C3 5.47 3.211 4.961 3.586 4.586C3.961 4.211 4.47 4 5 4Z',
    'report': 'M8 5H6C5.47 5 4.961 5.211 4.586 5.586C4.211 5.961 4 6.47 4 7V19C4 19.53 4.211 20.039 4.586 20.414C4.961 20.789 5.47 21 6 21H11.697M8 5C8 4.47 8.211 3.961 8.586 3.586C8.961 3.211 9.47 3 10 3H12C12.53 3 13.039 3.211 13.414 3.586C13.789 3.961 14 4.47 14 5M8 5C8 5.53 8.211 6.039 8.586 6.414C8.961 6.789 9.47 7 10 7H12C12.53 7 13.039 6.789 13.414 6.414C13.789 6.039 14 5.53 14 5M18 14V18H22M22 18C22 19.061 21.579 20.078 20.828 20.828C20.078 21.579 19.061 22 18 22C16.939 22 15.922 21.579 15.172 20.828C14.421 20.078 14 19.061 14 18C14 16.939 14.421 15.922 15.172 15.172C15.922 14.421 16.939 14 18 14C19.061 14 20.078 14.421 20.828 15.172C21.579 15.922 22 16.939 22 18ZM18 11V7C18 6.47 17.789 5.961 17.414 5.586C17.039 5.211 16.53 5 16 5H14M8 11H12M8 15H11',
    'help-circle': 'M12 16V16.01M12 13C12.45 13.001 12.887 12.851 13.241 12.573C13.595 12.296 13.844 11.907 13.95 11.47C14.056 11.033 14.011 10.573 13.823 10.164C13.635 9.755 13.315 9.422 12.914 9.218C12.516 9.014 12.061 8.951 11.623 9.039C11.185 9.126 10.789 9.36 10.5 9.701M3 12C3 13.182 3.233 14.352 3.685 15.444C4.137 16.536 4.8 17.528 5.636 18.364C6.472 19.2 7.464 19.863 8.556 20.315C9.648 20.767 10.818 21 12 21C13.182 21 14.352 20.767 15.444 20.315C16.536 19.863 17.528 19.2 18.364 18.364C19.2 17.528 19.863 16.536 20.315 15.444C20.767 14.352 21 13.182 21 12C21 9.613 20.052 7.324 18.364 5.636C16.676 3.948 14.387 3 12 3C9.613 3 7.324 3.948 5.636 5.636C3.948 7.324 3 9.613 3 12Z'
  });
  /* пункты слота Items: [иконка, подпись] или строка — подпись группы */
  var ITEMS = [['home', 'Главная'], ['chart-line', 'Динамика'], 'Сервисы', ['file-invoice', 'Заявки'], ['message', 'Запрос менеджеру'], ['folder', 'Документы'], ['report', 'Отчёты'], 'Управление', ['help-circle', 'Помощь']];
  var EVENTS = [['9', 'окт', 'Выплата — АКЦЕНТ 5', '1 271,00 ₽'], ['16', 'окт', 'Выплата — АКЦЕНТ 4', '399,00 ₽'], ['16', 'окт', 'Вебинар', 'Рынок недвижимости']];
  function sidebar(collapsed) {
    var items = ITEMS.map(function (it, i) {
      if (typeof it === 'string') return '    <span class="sidebar__group">' + it + '</span>';
      return '    <a class="item" href="#sidebar" aria-label="' + it[1] + '"' + (i === 0 ? ' aria-current="page"' : '') + (collapsed ? ' data-with-icon="only"' : '') + '>' + I(it[0]) + '<span>' + it[1] + '</span></a>';
    }).join('\n');
    var events = EVENTS.map(function (e) {
      return '      <div class="sidebar__event"><span class="sidebar__event-date"><span class="sidebar__event-day">' + e[0] + '</span><span class="sidebar__event-month">' + e[1] + '</span></span><span class="sidebar__event-text"><span class="sidebar__event-title">' + e[2] + '</span><span class="sidebar__event-subtitle">' + e[3] + '</span></span></div>';
    }).join('\n');
    return '<aside class="sidebar" data-state="' + (collapsed ? 'collapsed' : 'open') + '" aria-label="Боковое меню">\n' +
      '  <div class="sidebar__header"><a class="sidebar__logo" href="#sidebar" aria-label="ACCENT">' + S.LOGO + '</a></div>\n' +
      '  <nav class="sidebar__items" aria-label="Разделы">\n' + items + '\n  </nav>\n' +
      '  <button class="nav-arrow sidebar__collapse" type="button" data-theme="gray" data-size="small" data-direction="' + (collapsed ? 'right' : 'left') + '" aria-expanded="' + !collapsed + '" aria-label="' + (collapsed ? 'Развернуть меню' : 'Свернуть меню') + '">' + I(collapsed ? 'chevron-right' : 'chevron-left') + '</button>\n' +
      '  <div class="sidebar__calendar">\n    <div class="sidebar__widget">\n      <span class="sidebar__widget-title">Календарь инвестора</span>\n' + events + '\n    </div>\n  </div>\n</aside>';
  }
  /* в коде примера логотип заменён комментарием, как иконки */
  function code(collapsed) { return sidebar(collapsed).replace(S.LOGO, '<!-- логотип ACCENT, svg 118 × 24 -->'); }
  /* высота экрана из макета — 900; у самого блока высота по родителю */
  function screen(html) { return '<div style="height:900px;display:flex">\n' + html + '\n</div>'; }
  S.page('sidebar', {
    title: 'Sidebar',
    lead: 'Боковая навигация кабинета: логотип, разделы с группами и виджет ближайших событий. Сворачивается до полосы иконок. В сетку контента не входит.',
    sections: [
      { title: 'State', note: 'Open — 260, Collapsed — 72. Кнопка на правой границе переключает состояние — в примерах она работает.',
        groups: [
          { label: 'Open · Collapsed', layout: 'top', html: '<div style="display:flex;gap:56px">\n' + screen(sidebar(false)) + '\n' + screen(sidebar(true)) + '\n</div>', code: code(false) }
        ] }
    ],
    props: [
      ['data-state', 'open · collapsed', 'open', 'Ширина 260 или 72; в collapsed скрыты подписи групп и текст событий, логотип — только знак'],
      ['.sidebar__items', 'слот', '—', 'Пункты <code>.item</code> и подписи групп <code>.sidebar__group</code>'],
      ['.item · aria-current', 'page', '—', 'Текущий раздел'],
      ['.item · data-with-icon', 'only', '—', 'Пункт только с иконкой — в collapsed; подпись скрыта, имя пункта — в aria-label'],
      ['.sidebar__collapse', 'часть', '—', 'Кнопка сворачивания: <code>.nav-arrow</code> gray small, нужны aria-label и aria-expanded'],
      ['.sidebar__calendar', 'слот', '—', 'Виджет событий <code>.sidebar__widget</code>: дата, название, подпись']
    ],
    init: function (root) {
      root.querySelectorAll('.sidebar').forEach(function (bar) {
        bar.addEventListener('click', function (e) {
          var btn = e.target.closest('.sidebar__collapse'); if (!btn) return;
          var collapse = bar.getAttribute('data-state') !== 'collapsed';
          bar.setAttribute('data-state', collapse ? 'collapsed' : 'open');
          bar.querySelectorAll('.item').forEach(function (it) { if (collapse) it.setAttribute('data-with-icon', 'only'); else it.removeAttribute('data-with-icon'); });
          btn.setAttribute('data-direction', collapse ? 'right' : 'left');
          btn.setAttribute('aria-expanded', String(!collapse));
          btn.setAttribute('aria-label', collapse ? 'Развернуть меню' : 'Свернуть меню');
          btn.innerHTML = I(collapse ? 'chevron-right' : 'chevron-left');
        });
      });
    }
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, N = 0;
  S.addIcons({ 'direction-horizontal': 'M10 9l-3 3l3 3M14 9l3 3l-3 3' });
  function box(html) { return '<div style="width:328px">\n' + html + '\n</div>'; }
  function pos(v, o) { return Math.round((v - o.min) / (o.max - o.min) * 1000) / 1000; }
  function labels(o) { var a = [], i; if (o.scale === 'interval') { for (i = o.min; i <= o.max; i++) a.push(i); } else a = [o.min, o.max]; return '<div class="slider__range" aria-hidden="true">' + a.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>'; }
  function dots(n) { var s = ''; while (n--) s += '<i></i>'; return '<span class="slider__scale">' + s + '</span>'; }
  function attrs(o) { return ' data-display-value-type="' + (o.input ? 'input' : 'line') + '"' + (o.cls === 'slider-ratio' ? '' : ' data-scale="' + (o.scale || 'base') + '"'); }
  function range(o, v, name) { return '<input class="slider__input" type="range" min="' + o.min + '" max="' + o.max + '" step="1" value="' + v + '" aria-label="' + name + '"' + (o.disabled ? ' disabled' : '') + '>'; }
  // значение: текстом (line) или полем ValueField (input)
  function val(o, v, prefix, part) {
    if (o.input) return '<label class="value-field" style="width:90px">' + (prefix ? '<span class="value-field__prefix">' + prefix + '</span>' : '') + '<input class="value-field__control" type="text" inputmode="numeric" value="' + v + '" style="width:' + String(v).length + 'ch" data-slider-value="' + part + '" aria-label="Значение"' + (o.disabled ? ' disabled' : '') + '><span class="value-field__unit">₽</span></label>';
    return '<span class="slider__value">' + (prefix ? '<span class="slider__prefix">' + prefix + '</span>' : '') + '<output data-slider-value="' + part + '">' + v + '</output><span>₽</span></span>';
  }
  function shimmer(cls, input) {
    var two = '<span class="slider__value"></span><span class="slider__value"></span>', rng = '<div class="slider__range"><span></span><span></span></div>';
    if (cls === 'slider') return box('<div class="slider" data-shimmer' + (input ? ' data-display-value-type="input"' : '') + ' aria-busy="true">\n  <div class="slider__head"><span class="slider__label"></span><span class="slider__value"></span></div>\n  <div class="slider__stripe"></div>\n  ' + rng + '\n</div>');
    return box('<div class="' + cls + '" data-shimmer' + (input ? ' data-display-value-type="input"' : '') + ' aria-busy="true">\n  <span class="slider__label"></span>\n  ' + '<div class="slider__values">' + two + '</div>\n  ' + '<div class="slider__stripe"></div>' + (cls === 'slider-range' ? '\n  ' + rng : '') + '\n</div>');
  }
  function slider(o) {
    o.min = 0; o.max = 10; o.cls = 'slider'; var v = o.value === undefined ? 7 : o.value, id = 'slider-' + (++N);
    return box('<div class="slider"' + attrs(o) + ' style="--slider-to:' + pos(v, o) + '">\n  <div class="slider__head"><span class="slider__label" id="' + id + '">Заголовок</span>' + (o.input ? '<span class="slider__value">' + val(o, v, '', 'to') + '</span>' : val(o, v, '', 'to')) + '</div>\n  <div class="slider__stripe">' + (o.dots ? dots(10) : '') + range(o, v, 'Заголовок') + '</div>\n  ' + labels(o) + '\n</div>');
  }
  function sliderRange(o) {
    o.min = 0; o.max = 10; o.cls = 'slider-range';
    return box('<div class="slider-range"' + attrs(o) + ' role="group" aria-label="Заголовок" style="--slider-from:' + pos(2, o) + ';--slider-to:' + pos(8, o) + '">\n  <span class="slider__label">Заголовок</span>\n  <div class="slider__values">' + val(o, 2, 'от', 'from') + val(o, 8, 'до', 'to') + '</div>\n  <div class="slider__stripe">' + range(o, 2, 'От') + range(o, 8, 'До') + '</div>\n  ' + labels(o) + '\n</div>');
  }
  function sliderRatio(o) {
    o.min = 0; o.max = 10; o.cls = 'slider-ratio';
    return box('<div class="slider-ratio"' + attrs(o) + (o.dots ? ' data-show-scale' : '') + ' style="--slider-to:' + pos(o.value, o) + '">\n  <span class="slider__label">Заголовок</span>\n  <div class="slider__values">' + val(o, o.value, 'от', 'to') + val(o, o.max - o.value, 'до', 'rest') + '</div>\n  <div class="slider__stripe">' + (o.dots ? dots(3) : '') + range(o, o.value, 'Заголовок') + I('direction-horizontal') + '</div>\n</div>');
  }

  S.page('sliders', {
    title: 'Sliders',
    lead: 'Слайдеры — выбор числа перетаскиванием. Slider задаёт одно значение, SliderRange — диапазон двумя бегунками, SliderRatio — соотношение двух значений. Значение показывается текстом или полем ValueField.',
    sections: [
      { title: 'Slider', note: 'Одно значение. Внутри настоящий input type="range": работает мышью, пальцем и стрелками с клавиатуры. Примеры живые.',
        groups: [
          { label: 'displayValueType: line · scale: base | interval', layout: 'top', html: slider({}) + '\n' + slider({ scale: 'interval' }) },
          { label: 'Show Scale — точки шкалы на полосе', layout: 'top', html: slider({ dots: true, value: 4 }) },
          { label: 'displayValueType: input · scale: base | interval', layout: 'top', html: slider({ input: true }) + '\n' + slider({ input: true, scale: 'interval' }), note: 'Значение — поле ValueField: введённое число после завершения ввода приводится к ближайшему допустимому.' },
          { label: 'disabled: line · input', layout: 'top', html: slider({ disabled: true }) + '\n' + slider({ disabled: true, input: true }) },
          { label: 'Shimmer: line · input', layout: 'top', html: shimmer('slider') + '\n' + shimmer('slider', true) }
        ] },
      { title: 'SliderRange', note: 'Диапазон: два бегунка на одной полосе, заливка между ними. Бегунки не заходят друг за друга.',
        groups: [
          { label: 'displayValueType: line · scale: base | interval', layout: 'top', html: sliderRange({}) + '\n' + sliderRange({ scale: 'interval' }) },
          { label: 'displayValueType: input · scale: base | interval', layout: 'top', html: sliderRange({ input: true }) + '\n' + sliderRange({ input: true, scale: 'interval' }) },
          { label: 'disabled: line · input', layout: 'top', html: sliderRange({ disabled: true }) + '\n' + sliderRange({ disabled: true, input: true }) },
          { label: 'Shimmer: line · input', layout: 'top', html: shimmer('slider-range') + '\n' + shimmer('slider-range', true) }
        ] },
      { title: 'SliderRatio', note: 'Соотношение: один бегунок делит полосу на две части разного цвета, значения слева и справа в сумме дают максимум.',
        groups: [
          { label: 'displayValue: line · showScale: false | true', layout: 'top', html: sliderRatio({ value: 7 }) + '\n' + sliderRatio({ value: 5, dots: true }) },
          { label: 'displayValue: input · showScale: false | true', layout: 'top', html: sliderRatio({ value: 7, input: true }) + '\n' + sliderRatio({ value: 5, input: true, dots: true }) },
          { label: 'disabled: line · input', layout: 'top', html: sliderRatio({ value: 7, disabled: true }) + '\n' + sliderRatio({ value: 7, disabled: true, input: true }) },
          { label: 'Shimmer: line · input', layout: 'top', html: shimmer('slider-ratio') + '\n' + shimmer('slider-ratio', true) }
        ] }
    ],
    props: [
      ['.slider · .slider-range · .slider-ratio', 'класс корня', '—', 'Набор: одно значение, диапазон, соотношение. Части у всех общие — .slider__*'],
      ['data-display-value-type', 'line · input', 'line', 'Значение текстом или полем ValueField'],
      ['data-scale', 'base · interval', 'base', 'Подписи диапазона: две крайние или до десяти промежуточных'],
      ['.slider__scale', 'элемент', '—', 'Точки шкалы на полосе (Show Scale, showScale)'],
      ['--slider-from · --slider-to', '0…1', '0 · 0.5', 'Положение бегунков долей ширины; обновляется при движении'],
      ['input disabled', 'атрибут', '—', 'Недоступное состояние'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон на время загрузки'],
      ['.slider__label · .slider__value · .slider__prefix · .slider__range', 'элементы', '—', 'Заголовок, значение, префикс («от», «до»), подписи диапазона — каждый можно убрать (Show Label / Value / Prefix / Range)']
    ],
    init: function (root) {
      // поле ValueField держит ширину по значению
      function set(c, part, v) { c.querySelectorAll('[data-slider-value="' + part + '"]').forEach(function (el) { if (el.tagName === 'INPUT') { el.value = v; el.style.width = String(v).length + 'ch'; } else el.textContent = v; }); }
      function sync(c, moved) {
        var inputs = c.querySelectorAll('.slider__input'), a = inputs[0], b = inputs[1], min = Number(a.min), max = Number(a.max);
        if (b) { // диапазон: бегунки не заходят друг за друга
          if (Number(a.value) > Number(b.value)) { if (moved === a) a.value = b.value; else b.value = a.value; }
          c.style.setProperty('--slider-from', (a.value - min) / (max - min)); c.style.setProperty('--slider-to', (b.value - min) / (max - min));
          set(c, 'from', a.value); set(c, 'to', b.value);
        } else { c.style.setProperty('--slider-to', (a.value - min) / (max - min)); set(c, 'to', a.value); set(c, 'rest', max - a.value); }
      }
      root.addEventListener('input', function (e) {
        var c = e.target.closest('.slider, .slider-range, .slider-ratio');
        if (c && e.target.classList.contains('slider__input')) sync(c, e.target);
        else if (c && e.target.classList.contains('value-field__control')) e.target.style.width = Math.max(1, e.target.value.length) + 'ch';
      });
      // поле значения: после завершения ввода подставляем ближайшее допустимое
      root.addEventListener('change', function (e) {
        var f = e.target, c = f.closest('.slider, .slider-range, .slider-ratio'), part = f.getAttribute && f.getAttribute('data-slider-value');
        if (!c || !part || f.tagName !== 'INPUT') return;
        var inputs = c.querySelectorAll('.slider__input'), a = inputs[0], min = Number(a.min), max = Number(a.max), v = Math.min(max, Math.max(min, Math.round(Number(f.value.replace(',', '.')) || 0)));
        var target = part === 'from' ? a : (inputs[1] || a);
        target.value = part === 'rest' ? max - v : v;
        sync(c, target);
      });
    }
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({
    'x': 'M18 6l-12 12M6 6l12 12',
    'alert-triangle': 'M12 9v4M12 17h.01M10.24 3.957L1.818 18.017c-.174.301-.265.642-.266.989c-.001.347.089.689.261.99c.172.302.42.553.719.73c.299.176.639.27.986.274h16.845c.347-.004.687-.098.986-.274c.3-.177.547-.428.719-.73c.172-.301.262-.643.261-.99c-.001-.347-.093-.688-.266-.989L13.64 3.957a1.99 1.99 0 0 0-.725-.7a1.99 1.99 0 0 0-1.95 0a1.99 1.99 0 0 0-.725.7z',
    'info-circle': 'M12 9h.01M11 12h1v4h1M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0',
    'circle-check': 'M9 12l2 2l4 -4M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0',
    'alert-circle': 'M12 8v4M12 16h.01M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0',
    'clock': 'M12 7v5l3 3M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0'
  });
  var ICON = { info: 'info-circle', attention: 'alert-triangle', success: 'circle-check', error: 'alert-circle' };
  var ACTION = { info: 'Хорошо', attention: 'Подробнее', success: 'Подробнее', error: 'Подробнее', timer: 'Отмена' };
  var TYPES = ['info', 'attention', 'success', 'timer', 'error'];
  /* o: type, style, button, platform, icon, description, close, attrs */
  function bar(o) {
    o = o || {};
    var type = o.type || 'info', mobile = o.platform === 'mobile';
    var h = '<div class="snackbar" role="status"' + (type !== 'info' ? ' data-type="' + type + '"' : '') + (o.style === 'colored' ? ' data-style="colored"' : '') + (mobile ? ' data-platform="mobile"' : '') + (o.attrs || '') + '>';
    if (type === 'timer') h += '\n  <span class="snackbar__timer" aria-label="Осталось 4 секунды">' + I('clock') + '<span>4</span></span>';
    else if (o.icon !== false) h += '\n  <span class="snackbar__icon">' + I(ICON[type]) + '</span>';
    h += '\n  <span class="snackbar__text"><span>Текст уведомления — коротко, что произошло</span>' + (o.description ? '<span class="snackbar__description">Описание — вторая строка уведомления</span>' : '') + '</span>';
    if (o.button !== false) h += '\n  <button class="snackbar__action" type="button">' + ACTION[type] + '</button>';
    if (o.close !== false) h += '\n  <button class="snackbar__close" type="button" aria-label="Закрыть">' + I('x') + '</button>';
    return h + '\n</div>';
  }
  function wrap(w, html) { return '<div style="width:' + w + 'px;max-width:100%">\n' + html + '\n</div>'; }
  function col(opts) { return TYPES.map(function (t) { var o = { type: t }; Object.keys(opts).forEach(function (k) { o[k] = opts[k]; }); return bar(o); }).join('\n'); }
  function mcol(opts) { return TYPES.map(function (t) { var o = { type: t, platform: 'mobile', close: false }; Object.keys(opts).forEach(function (k) { o[k] = opts[k]; }); return wrap(304, bar(o)); }).join('\n'); }
  S.page('snackbar', {
    title: 'Snackbar',
    lead: 'Короткое уведомление поверх интерфейса: что произошло и одно действие. Не встраивается в страницу — всплывает внизу экрана и исчезает само.',
    sections: [
      { title: 'Типы · Dark', note: 'Info · Attention · Success · Timer · Error. Тип Timer — для обратимых действий: отсчёт и кнопка «Отмена».',
        groups: [
          { label: 'С кнопкой', layout: 'start', html: col({}) },
          { label: 'Без кнопки', layout: 'start', html: col({ button: false }) }
        ] },
      { title: 'Типы · Colored', note: 'Плотная заливка по типу: Info — Secondary/Blue, Success — System/Success, Attention — System/Attention, Error — System/Error. Таймер цветным не бывает.',
        groups: [
          { label: 'С кнопкой', layout: 'start', html: col({ style: 'colored' }) },
          { label: 'Без кнопки', layout: 'start', html: col({ style: 'colored', button: false }) }
        ] },
      { title: 'Состав', note: 'Иконка отключается, под текстом может стоять вторая строка — описание.',
        groups: [
          { label: 'С описанием · без иконки', layout: 'start', html: bar({ description: true }) + '\n' + bar({ type: 'success', style: 'colored', description: true, button: false }) + '\n' + bar({ icon: false }) }
        ] },
      { title: 'Mobile', note: 'На экранах уже 768: на всю ширину с отступом 8 от краёв экрана, без крестика, вместо кольца таймера — иконка часов.',
        groups: [
          { label: 'Dark — с кнопкой', layout: 'top', html: mcol({}) },
          { label: 'Dark — без кнопки', layout: 'top', html: mcol({ button: false }) },
          { label: 'Colored', layout: 'top', html: mcol({ style: 'colored' }) }
        ] },
      { title: 'В работе', note: 'Живой пример: снэкбар с таймером на 5 секунд. «Отмена» и крестик закрывают его сразу.',
        groups: [
          { label: 'Показать и закрыть', layout: 'start',
            html: '<button class="btn" type="button" data-type="secondary" data-size="small" data-snackbar-show><span>Показать снэкбар</span></button>\n' + bar({ type: 'timer', attrs: ' data-snackbar-live hidden' }) }
        ] }
    ],
    props: [
      ['data-type', 'attention · success · error · timer', 'info', 'Тип: иконка и её цвет; timer — кольцо обратного отсчёта вместо иконки'],
      ['data-style', 'colored', 'dark', 'Плотная заливка по типу, содержимое белое'],
      ['data-platform', 'mobile', '768+', 'Мобильный вид без сужения экрана; на экранах уже 768 включается сам'],
      ['.snackbar__icon', 'span', '—', 'Иконка типа (Show icon): info-circle, alert-triangle, circle-check, alert-circle'],
      ['.snackbar__timer', 'span', '—', 'Таймер: число секунд и кольцо; доля круга — переменная --snackbar-progress (0–100 %)'],
      ['.snackbar__text', 'span', '—', 'Текст; вторая строка — .snackbar__description (Show description)'],
      ['.snackbar__action', 'button', '—', 'Действие (Button): «Хорошо», «Подробнее», «Отмена»'],
      ['.snackbar__close', 'button', '—', 'Крестик, только на 768+; зона нажатия 44 × 44, нужен aria-label']
    ],
    init: function (root) {
      /* живой пример: показать снэкбар, отсчитать 5 секунд, спрятать; «Отмена» и крестик прячут сразу */
      var live = root.querySelector('[data-snackbar-live]'), show = root.querySelector('[data-snackbar-show]'); if (!live || !show) return;
      var timer = live.querySelector('.snackbar__timer'), num = timer.querySelector('span:last-child'), id = 0;
      function stop() { clearInterval(id); id = 0; live.hidden = true; }
      function tick(left) { num.textContent = left; timer.style.setProperty('--snackbar-progress', (left * 20) + '%'); timer.setAttribute('aria-label', 'Осталось секунд: ' + left); }
      show.addEventListener('click', function () {
        var left = 5; clearInterval(id); live.hidden = false; tick(left);
        id = setInterval(function () { left -= 1; if (left <= 0) return stop(); tick(left); }, 1000);
      });
      live.addEventListener('click', function (e) { if (e.target.closest('.snackbar__action, .snackbar__close')) stop(); });
    }
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'user': 'M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2M8 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0' });
  var INNER = { pic: '<img src="../assets/placeholder.png?v=2" alt="">', placeholder: I('user'), serviceicon: I('components') };
  /* кружок: type pic | placeholder | serviceicon | more; extra — бейдж уведомления внутри кружка */
  function item(type, extra) {
    if (type === 'more') return '<span class="stack__item" data-type="morecount">+2</span>';
    return '<span class="stack__item"' + (type === 'serviceicon' ? ' data-type="serviceicon"' : '') + '>' + INNER[type] + (extra || '') + '</span>';
  }
  function attrs(o) { return (o.size ? ' data-size="' + o.size + '"' : '') + (o.theme ? ' data-theme="' + o.theme + '"' : '') + (o.platform ? ' data-platform="' + o.platform + '"' : ''); }
  /* o: type · size · theme · platform · more (false — без счётчика) */
  function stack(o) {
    var it = item(o.type || 'pic');
    return '<span class="stack" role="group" aria-label="Название группы"' + attrs(o) + '>\n  ' + [it, it, it].concat(o.more === false ? [] : [item('more')]).join('\n  ') + '\n</span>';
  }
  /* один кружок с бейджем: .Elements / Stack Item, Show NotificationBadge. Кружок 24 — точка, 32 и 40 — число */
  function badged(type, o) {
    var b = '<span class="notification-badge" data-theme="black"' + (o.dot ? ' role="status" aria-label="Есть новое"></span>' : ' data-size="medium">0</span>');
    return '<span class="stack"' + attrs(o) + '>\n  ' + item(type, b) + '\n</span>';
  }
  var TYPES = ['pic', 'placeholder', 'serviceicon'];
  function row(o) { return TYPES.map(function (t) { return stack({ type: t, size: o.size, theme: o.theme, platform: o.platform }); }).join('\n'); }
  function badgedRow(o) { return TYPES.map(function (t) { return badged(t, o); }).join('\n'); }
  S.page('stack', {
    title: 'Stack', lead: 'Ряд кружков внахлёст со счётчиком «+N»: участники, подключённые сервисы, вложения. Показывает первые три элемента, остальные сворачивает в число.',
    sections: [
      { title: 'Типы', note: 'Avatar (Pic) — картинка, Avatar (Placeholder) — иконка человека, ServiceIcon — иконка сервиса.', groups: [
        { label: 'Avatar (Pic) · Avatar (Placeholder) · ServiceIcon', html: row({}) },
        { label: 'Без счётчика — MoreCounter выключен', html: TYPES.map(function (t) { return stack({ type: t, more: false }); }).join('\n') }
      ] },
      { title: 'Размеры и платформа', note: 'На 768+ кружок 32 (small) и 40 (medium), на Mobile — 24 и 32. Размер переключается сам по ширине экрана; data-platform="mobile" задаёт мобильный вид явно.', groups: [
        { label: '768+ · small', html: row({}) },
        { label: '768+ · medium', html: row({ size: 'medium' }) },
        { label: 'Mobile · small', html: row({ platform: 'mobile' }) },
        { label: 'Mobile · medium', html: row({ platform: 'mobile', size: 'medium' }) }
      ] },
      { title: 'Тема', note: 'Обводка кружка повторяет цвет фона под стеком, счётчик контрастен к нему.', groups: [
        { label: 'onWhite — на белом', html: row({ size: 'medium' }) },
        { label: 'onGray — на сером', surface: 'gray', html: row({ size: 'medium', theme: 'ongray' }) },
        { label: 'onColor — на цветном', surface: 'dark', html: row({ size: 'medium', theme: 'oncolor' }) }
      ] },
      { title: 'Элемент с бейджем', note: 'Stack Item с NotificationBadge в левом нижнем углу: у кружка 24 — точка, у 32 и 40 — число. В самом стеке бейджи выключены.', groups: [
        { label: 'Small 24 · Medium 32 · Large 40', html: [badgedRow({ platform: 'mobile', dot: true }), badgedRow({}), badgedRow({ size: 'medium' })].join('\n'), code: badged('pic', {}) }
      ] }
    ],
    props: [
      ['data-size', 'small · medium', 'small', 'Размер кружка: 768+ — 32 · 40, Mobile — 24 · 32'],
      ['data-theme', 'onwhite · ongray · oncolor', 'onwhite', 'Фон под стеком: цвет обводки кружков и счётчика'],
      ['data-platform', 'mobile', 'по ширине экрана', 'Мобильный вид явно; без атрибута включается на экранах уже 768'],
      ['.stack__item', 'img · иконка', '—', 'Кружок: картинка или иконка человека'],
      ['.stack__item[data-type]', 'serviceicon · morecount', '—', 'Иконка сервиса · счётчик «+N» последним элементом'],
      ['.stack__item > .notification-badge', 'бейдж', '—', 'Бейдж уведомления в левом нижнем углу кружка']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  // o: items (2–5), active — номер текущего шага, align (left), view (vertical), marker (number | icon), content (all | active | none), header / paragraph / button (false — убрать)
  function marker(state, n, view) {
    var inner = state === 'checked' && view !== 'number' && view !== 'icon' ? I('check') : (view === 'icon' ? I('components') : n);
    return '<span class="stepper__marker" data-view="' + (inner === n ? 'number' : (view === 'icon' ? 'icon' : 'checkmark')) + '"' + (inner === n ? '' : ' role="img" aria-label="Шаг ' + n + (state === 'checked' ? ', пройден' : '') + '"') + '>' + inner + '</span>';
  }
  function content(o) {
    var t = (o.header === false ? '' : '<h4 class="stepper__header">Название шага</h4>') + (o.paragraph === false ? '' : '<p class="stepper__paragraph">Описание шага: что нужно сделать на этом этапе.</p>');
    return '\n    <div class="stepper__content">' + (t ? '<div class="stepper__text">' + t + '</div>' : '') + (o.button === false ? '' : h.btn('ghost', 'Подробнее', { size: 'xsmall' })) + '</div>';
  }
  function stepper(o) {
    o = o || {};
    var n = o.items || 5, active = o.active || 2, a = (o.view ? ' data-view="' + o.view + '"' : '') + (o.align ? ' data-align="' + o.align + '"' : ''), s = '', i, st;
    for (i = 1; i <= n; i++) {
      st = i < active ? 'checked' : (i === active ? 'active' : 'default');
      s += '\n  <li class="stepper__item" data-state="' + st + '"' + (st === 'active' ? ' aria-current="step"' : '') + '>\n    ' + marker(st, i, o.marker) + (o.content === 'none' || (o.content === 'active' && st !== 'active') ? '' : content(o)) + '\n  </li>';
    }
    return '<ol class="stepper"' + a + '>' + s + '\n</ol>';
  }
  function box(w, html) { return '<div style="width:' + w + 'px;max-width:100%">\n' + html + '\n</div>'; }
  function m(state, n, view) { return '<span class="stepper__item" data-state="' + state + '" style="flex:none;min-width:0">' + marker(state, n, view) + '</span>'; }

  S.page('stepper', {
    title: 'Stepper',
    lead: 'Шаги процесса: где пользователь сейчас, что уже пройдено и что впереди. Пройденный шаг отмечается галочкой, участок до текущего — сплошной линией.',
    sections: [
      { title: 'Горизонтальный', note: 'Шаги делят ширину поровну: 278 на платформе 1600, 214 на 1280, 168 на 1024.',
        groups: [
          { label: 'align: center · items: 5', layout: 'column', html: stepper() },
          { label: 'align: left · items: 5', layout: 'column', html: stepper({ align: 'left' }) },
          { label: 'items: 4 · 3 · 2', layout: 'column', html: stepper({ items: 4, active: 3 }) + '\n' + stepper({ items: 3 }) + '\n' + stepper({ items: 2 }) },
          { label: 'platform: 768 — шаг 158, ряд прокручивается', layout: 'start', html: box(672, stepper()) },
          { label: 'platform: 360 — align: center · left', layout: 'top', html: box(328, stepper()) + '\n' + box(328, stepper({ align: 'left' })) }
        ] },
      { title: 'Вертикальный', note: 'view: vertical — маркер слева, контент справа. Для узких экранов и боковых колонок.',
        groups: [
          { label: 'platform: 360 · items: 5 · 3', layout: 'top', html: box(328, stepper({ view: 'vertical' })) + '\n' + box(328, stepper({ view: 'vertical', items: 3, active: 3 })) }
        ] },
      { title: 'Маркер шага', note: 'state: default · active · checked. view: number · checkmark · icon.',
        groups: [
          { label: 'number: default · active · checked', html: m('default', 1, 'number') + m('active', 1, 'number') + m('checked', 1, 'number') },
          { label: 'icon: default · active · checked · checkmark', html: m('default', 1, 'icon') + m('active', 1, 'icon') + m('checked', 1, 'icon') + m('checked', 1) }
        ] },
      { title: 'Контент шага', note: 'Заголовок, описание и кнопка отключаются по отдельности. По правилу системы контент можно показывать только у текущего шага.',
        groups: [
          { label: 'Только заголовок', layout: 'column', html: stepper({ paragraph: false, button: false }) },
          { label: 'Контент только у текущего шага', layout: 'column', html: stepper({ content: 'active', active: 3 }) },
          { label: 'Маркеры-иконки, без кнопки', layout: 'column', html: stepper({ marker: 'icon', button: false, items: 4 }) }
        ] }
    ],
    props: [
      ['data-view', 'horizontal · vertical', 'horizontal', 'Направление ряда шагов'],
      ['data-align', 'center · left', 'center', 'Выравнивание маркера и текста в шаге'],
      ['.stepper__item data-state', 'default · active · checked', 'default', 'Будущий, текущий, пройденный шаг; от пройденного идёт сплошной соединитель'],
      ['.stepper__item aria-current', 'step', '—', 'Текущий шаг для скринридера'],
      ['.stepper__marker data-view', 'number · checkmark · icon', 'number', 'Содержимое маркера: номер, галочка пройденного шага или своя иконка'],
      ['.stepper__header · __paragraph · .btn', 'элементы', '—', 'Заголовок, описание и кнопка шага — каждый необязателен']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  /* o: size 'medium' · left — подпись слева на всю ширину · checked, disabled · state hovered | loader | waiting · theme 'on-gray' · label false — без подписи · shimmer */
  function sw(o) {
    o = o || {};
    var a = (o.size ? ' data-text-size="' + o.size + '"' : '') + (o.left ? ' data-text-position="left"' : '') + (o.theme ? ' data-theme="' + o.theme + '"' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + (o.shimmer ? ' data-shimmer aria-hidden="true"' : '');
    var busy = o.state === 'loader' || o.state === 'waiting';
    var input = '<input type="checkbox"' + (o.label === false ? ' aria-label="Название настройки"' : '') + (o.checked ? ' checked' : '') + (o.disabled || o.shimmer ? ' disabled' : '') + (busy ? ' aria-busy="true"' : '') + '><span class="switcher__body"></span>';
    var text = o.label === false ? '' : '<span>Подпись переключателя</span>';
    return '<label class="switcher"' + a + '>' + (o.left ? text + input : input + text) + '</label>';
  }
  function pair(o) { var on = { checked: true }; Object.keys(o).forEach(function (k) { on[k] = o[k]; }); return sw(o) + '\n' + sw(on); }
  function box(html) { return '<div style="width:298px;max-width:100%">\n' + html + '\n</div>'; }

  S.page('switcher', {
    title: 'Switcher',
    lead: 'Переключатель «включено / выключено» с подписью. Значение сохраняется сразу, без кнопки подтверждения.',
    sections: [
      { title: 'Размер и положение подписи', groups: [
        { label: 'textSize medium · подпись справа', html: pair({ size: 'medium' }) },
        { label: 'textSize small · подпись справа', html: pair({}) },
        { label: 'TextPosition left — подпись тянется, тело прижато вправо', layout: 'start', html: box(sw({ size: 'medium', left: true })) + '\n' + box(sw({ left: true, checked: true })) },
        { label: 'Без подписи (Show Label)', note: 'Подпись скрыта — название настройки уходит в aria-label.', html: pair({ label: false }) }
      ] },
      { title: 'Состояния', note: 'Тело 48 × 28, бегунок 24. Theme on white — на белом фоне.', groups: [
        { label: 'Regular · выключен и включён', html: pair({ label: false }) },
        { label: 'Hovered', html: pair({ label: false, state: 'hovered' }) },
        { label: 'Disabled', html: pair({ size: 'medium', disabled: true }) },
        { label: 'Loader — значение отправляется', html: pair({ label: false, state: 'loader' }) },
        { label: 'Waiting — ждём подтверждения', html: pair({ label: false, state: 'waiting' }) }
      ] },
      { title: 'На сером фоне', note: 'Theme on gray: дорожка на ступень темнее, чтобы не сливалась с фоном.', groups: [
        { label: 'Regular · Hovered · Disabled · Loader · Waiting', surface: 'gray', html: [pair({ label: false, theme: 'on-gray' }), pair({ label: false, theme: 'on-gray', state: 'hovered' }), pair({ label: false, theme: 'on-gray', disabled: true }), pair({ label: false, theme: 'on-gray', state: 'loader' }), pair({ label: false, theme: 'on-gray', state: 'waiting' })].join('\n') }
      ] },
      { title: 'Shimmer', groups: [
        { label: 'Подпись справа · слева', layout: 'start', html: sw({ shimmer: true }) + '\n' + box(sw({ shimmer: true, left: true })) }
      ] }
    ],
    props: [
      ['input checked', 'атрибут', '—', 'Включённое состояние'],
      ['input disabled', 'атрибут', '—', 'Недоступен: серый бегунок, подпись Grey 3'],
      ['data-text-size', 'small · medium', 'small', 'Подпись 12 / 18 или 15 / 24'],
      ['порядок в разметке', 'тело → подпись · подпись → тело', '—', 'TextPosition right или left'],
      ['data-text-position', 'left', '—', 'Подпись слева тянется на всю ширину, тело прижато вправо'],
      ['data-theme', 'on-gray', 'on white', 'Дорожка для серого фона: Grey 2 вместо Grey 1'],
      ['data-state', 'loader · waiting · hovered', 'regular', 'Спиннер в бегунке · бегунок с галочкой по центру · hovered — только для витрины'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон загрузки']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.addIcons({ 'chevron-left': 'M15 6l-6 6l6 6' });
  var T = 'Название вкладки', TWO = [T, T], THREE = [T, T, T];
  /* Одна вкладка в нужном состоянии: sel — активная, state — hover | pressed */
  function tab(o) { o = o || {}; return '\n  <button class="tabs__tab" role="tab" aria-selected="' + !!o.sel + '"' + (o.state ? ' data-state="' + o.state + '"' : '') + '>' + (o.icon ? I('components') : '') + (o.label || T) + (o.counter ? '<span class="tabs__counter">1</span>' : '') + (o.bubble ? '<span class="notification-badge" role="status" aria-label="Есть новое"></span>' : '') + '</button>'; }
  function tabs(attrs, list) { return '<div class="tabs" role="tablist"' + (attrs || '') + '>' + list.map(tab).join('') + '\n</div>'; }
  function onRed(html) { return '<div style="display:flex;padding:24px;border-radius:var(--corner-radius-l);background:var(--basic-brand-red)">\n' + html + '\n</div>'; }
  function box(w, html) { return '<div style="width:' + w + 'px;max-width:100%">\n' + html + '\n</div>'; }
  var STATES = [{ sel: true, label: 'Active' }, { label: 'Passive' }, { label: 'Hover', state: 'hover' }, { label: 'Pressed', state: 'pressed' }];
  var ARROWS = '\n  <button class="tabs__arrow" type="button" data-side="left" aria-label="Назад" hidden>' + I('chevron-left') + '</button>\n  <button class="tabs__arrow" type="button" aria-label="Дальше">' + I('chevron-right') + '</button>';

  S.page('tabs', {
    title: 'Tabs',
    lead: 'Переключатель разделов одного уровня. Активная вкладка — белая плашка на дорожке; неактивные приглушены и проявляются при наведении.',
    sections: [
      { title: 'Размеры', groups: [
        { label: 'Size medium — дорожка 44, вкладка 36', html: h.tabs('', TWO) },
        { label: 'Size large — дорожка 72, вкладка 56', html: h.tabs('', TWO, { size: 'large' }) },
        { label: 'Size large · Platform mobile — дорожка 60, вкладка 48', note: 'На экранах уже 768 большая дорожка становится ниже сама; data-platform="mobile" включает этот вид принудительно.', html: h.tabs('', TWO, { size: 'large', platform: 'mobile' }) }
      ] },
      { title: 'Темы', note: 'tabColorTheme задаёт цвет дорожки: White — на белом фоне, Gray — на сером, Red — на красном и на фото.', groups: [
        { label: 'White', html: h.tabs('', TWO) + '\n' + h.tabs('', TWO, { size: 'large' }) },
        { label: 'Gray', surface: 'gray', html: h.tabs('gray', TWO) + '\n' + h.tabs('gray', TWO, { size: 'large' }) },
        { label: 'Red', layout: 'column', html: onRed(h.tabs('red', TWO) + '\n' + h.tabs('red', TWO, { size: 'large' })) }
      ] },
      { title: 'Ширина', groups: [
        { label: 'autoWidth yes — по содержимому', html: h.tabs('', THREE) },
        { label: 'autoWidth no — вкладки делят ширину поровну', layout: 'start', html: box(304, h.tabs('', ['Вкладка', 'Вкладка'], { autoWidth: false })) + '\n' + box(400, h.tabs('', ['Вкладка', 'Вкладка'], { autoWidth: false, size: 'large' })) }
      ] },
      { title: 'Вкладка', note: 'Состояния .Elements/Tab. В витрине Hover и Pressed показаны принудительно.', groups: [
        { label: 'Active · Passive · Hover · Pressed', html: tabs('', STATES) },
        { label: 'Тема Red', layout: 'column', html: onRed(tabs(' data-color-theme="red"', STATES)) },
        { label: 'С иконкой · medium и large', html: h.tabs('', TWO, { icon: 'components' }) + '\n' + h.tabs('', TWO, { icon: 'components', size: 'large' }) },
        { label: 'Счётчик и точка-уведомление', note: 'hasCounter — число цвета Grey 3 после названия, hasBubble — NotificationBadge small.', html: tabs('', [{ sel: true, counter: true }, { counter: true, bubble: true }]) + '\n' + tabs(' data-size="large"', [{ sel: true, counter: true }, { counter: true, bubble: true }]) }
      ] },
      { title: 'Прокрутка', note: 'Когда вкладки не помещаются, лента прокручивается: у края появляется тень со стрелкой. Левая стрелка показывается после сдвига.', groups: [
        { label: 'Scroll yes', layout: 'start', html: box(362, h.tabs('', [T, T, T, T, T], { after: ARROWS })) + '\n' + box(482, h.tabs('gray', [T, T, T, T, T], { size: 'large', after: ARROWS })) },
        { label: 'Scroll yes · тема Red', layout: 'column', html: onRed(box(362, h.tabs('red', [T, T, T, T, T], { after: ARROWS }))) }
      ] },
      { title: 'Shimmer', groups: [
        { label: 'Medium · Large', html: '<div class="tabs" data-shimmer aria-hidden="true"></div>\n<div class="tabs" data-size="large" data-shimmer aria-hidden="true"></div>' }
      ] }
    ],
    props: [
      ['.tabs · data-size', 'medium · large', 'medium', 'Дорожка 44 / вкладка 36 или 72 / 56 (на мобильном 60 / 48)'],
      ['.tabs · data-color-theme', 'white · gray · red', 'white', 'Фон дорожки: Grey 0, Grey 1 или чёрный 20 % для красного фона'],
      ['.tabs · data-auto-width', 'no', 'yes', 'no — дорожка на всю ширину, вкладки делят её поровну'],
      ['.tabs · data-platform', 'mobile', '—', 'Принудительно мобильный вид большой дорожки'],
      ['.tabs · data-shimmer', 'атрибут', '—', 'Скелетон загрузки: пустая дорожка'],
      ['.tabs__tab · aria-selected', 'true · false', 'false', 'Активная вкладка'],
      ['.tabs__tab · .icon', 'иконка слева', '—', 'With Icon: 16 в ячейке 20, у large — 24 в ячейке 32'],
      ['.tabs__counter', 'span', '—', 'hasCounter: число после названия'],
      ['.tabs__tab · .notification-badge', 'span', '—', 'hasBubble: точка-уведомление'],
      ['.tabs__arrow', 'button', '—', 'Тень со стрелкой у края прокручиваемой ленты; data-side="left" — слева, hidden — скрыта'],
      ['.tabs__tab · data-state', 'hover · pressed', '—', 'Только для витрины: показать состояние без наведения']
    ],
    init: function (root) {
      root.querySelectorAll('.tabs').forEach(function (t) {
        var right = t.querySelector('.tabs__arrow:not([data-side])'), left = t.querySelector('.tabs__arrow[data-side="left"]');
        if (!right || !left) return;
        function update() { left.hidden = t.scrollLeft < 2; right.hidden = t.scrollLeft + t.clientWidth > t.scrollWidth - 2; }
        t.addEventListener('scroll', update);
        right.addEventListener('click', function () { t.scrollBy({ left: 160, behavior: 'smooth' }); });
        left.addEventListener('click', function () { t.scrollBy({ left: -160, behavior: 'smooth' }); });
        update();
      });
    }
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'x': 'M18 6L6 18M6 6L18 18' });
  var LONG = 'Тут должен быть введённый текст. Если текста больше одной строки — поле растянется по содержимому.';
  /* o: value, placeholder, focused, verification, disabled, theme, icon, clear, valid, required (по умолчанию да), notice (по умолчанию да), counter, textarea, flexible, shimmer */
  function tf(o) {
    o = o || {};
    var a = (o.theme ? ' data-theme="' + o.theme + '"' : '') + (o.focused ? ' data-focused' : '') + (o.verification ? ' data-verification="' + o.verification + '"' : '') + (o.flexible ? ' data-flexible' : '') + (o.shimmer ? ' data-shimmer aria-busy="true"' : '');
    var c = ' class="textfield__control" placeholder="' + (o.placeholder || ' ') + '"' + (o.counter ? ' maxlength="20"' : '') + (o.verification === 'error' ? ' aria-invalid="true"' : '') + (o.disabled ? ' disabled' : '');
    var control = o.textarea ? '<textarea' + c + '>' + (o.value || '') + '</textarea>' : '<input type="text"' + c + (o.value ? ' value="' + o.value + '"' : '') + '>';
    return '<label class="textfield"' + a + '>\n  <span class="textfield__input">\n    <span class="textfield__title">\n      <span class="textfield__label">Название поля' + (o.required === false ? '' : '<span class="textfield__required">*</span>') + '</span>\n      ' + control + '\n    </span>' +
      (o.icon ? '\n    <span class="textfield__icon">' + I('components') + '</span>' : '') +
      (o.clear ? '\n    <button class="textfield__clear" type="button" aria-label="Очистить">' + I('x') + '</button>' : '') +
      (o.valid ? '\n    <span class="textfield__valid">' + I('check') + '</span>' : '') +
      '\n  </span>' +
      (o.notice === false ? '' : '\n  <span class="textfield__notice">' + (o.counter ? '<span>Подсказка под полем</span><span class="textfield__counter">' + (o.value || '').length + '/20</span>' : 'Подсказка под полем') + '</span>') + '\n</label>';
  }
  /* группа: поля шириной 343, как варианты в Figma; dark — подложка под Theme white */
  function g(label, list, x) {
    x = x || {};
    var html = list.map(function (o) { return '<div style="width:343px">' + tf(o) + '</div>'; }).join('\n');
    if (x.dark) html = '<div style="display:flex;flex-wrap:wrap;align-items:flex-start;gap:12px;flex:1 1 100%;padding:24px;border-radius:var(--corner-radius-l);background:var(--static-stc-black)">\n' + html + '\n</div>';
    return { label: label, layout: 'top', note: x.note, html: html, code: list.map(tf).join('\n\n') };
  }
  var V = 'Введённое значение', P = 'Подсказка в поле';
  S.page('textfield', {
    title: 'Textfield',
    lead: 'Текстовое поле для ввода любых данных без выпадающих подсказок. Подпись стоит в строке ввода, пока поле пустое, и уходит наверх при фокусе и вводе. В формах между полями — 12.',
    sections: [
      { title: 'Состояния', note: 'Text configuration (Label · Placeholder · Input text) в коде не задаётся: вид зависит от фокуса и от того, пусто ли поле.', groups: [
        g('Label · Placeholder в фокусе', [{}, { focused: true, placeholder: P }]),
        g('Input text · Input text в фокусе', [{ value: V }, { value: V, focused: true, clear: true }]),
        g('Verification: error · valid', [{ verification: 'error', clear: true }, { value: V, verification: 'error', clear: true }, { value: V, verification: 'valid', valid: true }]),
        g('Disabled', [{ disabled: true }, { value: V, disabled: true }]),
        g('Shimmer', [{ shimmer: true }])
      ] },
      { title: 'With icon', note: 'Своя иконка справа занимает место кнопки очистки и галочки проверки.', groups: [
        g('Label · Input text · error · Disabled', [{ icon: true }, { value: V, icon: true }, { value: V, icon: true, verification: 'error' }, { value: V, icon: true, disabled: true }])
      ] },
      { title: 'Required, NoticeText, Counter', groups: [
        g('Без звёздочки · без подсказки · со счётчиком', [{ required: false }, { notice: false }, { value: V, counter: true }])
      ] },
      { title: 'TextArea', note: 'Многострочное поле: высота от 116 до 189, дальше текст прокручивается. Flexible — пользователь тянет высоту за уголок.', groups: [
        g('Label · Placeholder в фокусе · Input text', [{ textarea: true, flexible: true }, { textarea: true, flexible: true, focused: true, placeholder: P }, { textarea: true, flexible: true, value: LONG }]),
        g('error · Disabled · без Flexible', [{ textarea: true, flexible: true, value: LONG, verification: 'error' }, { textarea: true, flexible: true, value: LONG, disabled: true }, { textarea: true, value: LONG }]),
        g('Shimmer', [{ textarea: true, shimmer: true }])
      ] },
      { title: 'Theme white', note: 'Поле на цветном или тёмном фоне: цвета статичные и с темой не меняются.', groups: [
        g('Label · Placeholder в фокусе · Input text', [{ theme: 'white' }, { theme: 'white', focused: true, placeholder: P }, { theme: 'white', value: V }], { dark: true }),
        g('error · valid · Disabled', [{ theme: 'white', value: V, verification: 'error', clear: true }, { theme: 'white', value: V, verification: 'valid', valid: true }, { theme: 'white', disabled: true }, { theme: 'white', value: V, disabled: true }], { dark: true }),
        g('TextArea', [{ theme: 'white', textarea: true, flexible: true }, { theme: 'white', textarea: true, flexible: true, value: LONG }], { dark: true })
      ] },
      { title: 'Живой пример', note: 'Введите текст: подпись уходит наверх, счётчик считает символы, крестик очищает поле. После ухода из поля оно проверяется: пустое получает ошибку, заполненное — галочку.', groups: [
        { label: 'Поле с подсказкой, счётчиком и проверкой', layout: 'top', html: '<div style="width:343px" data-live>' + tf({ placeholder: P, counter: true, clear: true, valid: true }) + '</div>', code: tf({ placeholder: P, counter: true, clear: true, valid: true }) }
      ] }
    ],
    props: [
      ['data-theme', 'white', 'default', 'Поле на цветном или тёмном фоне'],
      ['textarea', 'контрол — textarea', 'input', 'Многострочное поле (TextArea)'],
      ['data-flexible', 'атрибут', '—', 'Только для textarea: высоту можно тянуть за уголок'],
      ['placeholder', 'текст или пробел', 'пробел', 'Подсказка в поле, видна в фокусе. Атрибут обязателен: по нему поле узнаёт, что оно пустое'],
      ['data-verification', 'error · valid', 'no', 'Результат проверки. Для ошибки ещё aria-invalid="true" на контроле'],
      ['disabled', 'атрибут контрола', '—', 'Недоступное поле'],
      ['data-shimmer', 'атрибут', '—', 'Загрузка: плашка вместо поля'],
      ['data-focused', 'атрибут', '—', 'Только для витрины: показать фокус без фокуса'],
      ['.textfield__required', 'часть', '—', 'Звёздочка обязательного поля (Required)'],
      ['.textfield__notice', 'часть', '—', 'Подсказка под полем (NoticeText), при ошибке — текст ошибки'],
      ['.textfield__counter', 'часть', '—', 'Счётчик символов (Counter), вместе с maxlength на контроле'],
      ['.textfield__icon', 'часть', '—', 'Своя иконка справа (With icon)'],
      ['.textfield__clear', 'часть, button', '—', 'Очистка: видна в фокусе, когда есть текст, и при ошибке'],
      ['.textfield__valid', 'часть', '—', 'Галочка, видна при data-verification="valid"']
    ],
    init: function (root) {
      /* очистка: работает в любом поле страницы; mousedown не отдаёт фокус кнопке, чтобы она не исчезла до клика */
      root.addEventListener('mousedown', function (e) { if (e.target.closest('.textfield__clear')) e.preventDefault(); });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('.textfield__clear'); if (!b) return;
        var c = b.closest('.textfield').querySelector('.textfield__control');
        c.value = ''; c.dispatchEvent(new Event('input', { bubbles: true })); c.focus();
      });
      root.addEventListener('input', function (e) {
        var c = e.target; if (!c.classList || !c.classList.contains('textfield__control')) return;
        var f = c.closest('.textfield'), n = f.querySelector('.textfield__counter');
        if (n) n.textContent = c.value.length + '/' + c.maxLength;
        if (f.closest('[data-live]')) check(f, c, false);
      });
      root.addEventListener('focusout', function (e) {
        var c = e.target; if (!c.classList || !c.classList.contains('textfield__control')) return;
        var f = c.closest('.textfield'); if (f.closest('[data-live]')) check(f, c, true);
      });
      function check(f, c, leaving) {
        var empty = !c.value.trim();
        if (!leaving) { f.removeAttribute('data-verification'); c.removeAttribute('aria-invalid'); return; }
        f.setAttribute('data-verification', empty ? 'error' : 'valid');
        if (empty) c.setAttribute('aria-invalid', 'true'); else c.removeAttribute('aria-invalid');
      }
    }
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'x': 'M18 6l-12 12M6 6l12 12', 'arrow-right': 'M5 12h14M13 6l6 6l-6 6' });
  var TEXT = 'Тут должно быть описание того, что ты хочешь подсказать пользователю. Если текста больше одной строки — подсказка растянется по содержимому.';
  /* o: placement, theme, size, close, platform, title, text, link */
  function tip(o) {
    o = o || {};
    var small = o.size === 'small', mobile = o.platform === 'mobile';
    var a = (o.placement && o.placement !== 'bottom' ? ' data-placement="' + o.placement + '"' : '') + (o.theme === 'black' ? ' data-color-theme="black"' : '') + (small ? ' data-size="small"' : '') + (mobile ? ' data-platform="mobile"' : '');
    var h = '<div class="tooltip" role="tooltip"' + a + '>';
    if (o.close !== false) h += '\n  <button class="tooltip__close" type="button" aria-label="Закрыть">' + I('x') + '</button>';
    if (small) return h + '\n  <p class="tooltip__title">Название действия</p>\n</div>';
    if (o.title !== false) h += '\n  <p class="tooltip__title">Заголовок подсказки</p>';
    if (o.text !== false) h += '\n  <p class="tooltip__text">' + TEXT + '</p>';
    if (o.link !== false) h += '\n  <a class="tooltip__link" href="#tooltip">' + (mobile ? 'Название действия' : 'Подробнее' + I('arrow-right')) + '</a>';
    return h + '\n</div>';
  }
  function row(list) { return list.map(tip).join('\n'); }
  var PL = ['bottom', 'top', 'right', 'left'];
  S.page('tooltip', {
    title: 'ToolTip',
    lead: 'Подсказка рядом с элементом: заголовок, пояснение и ссылка на подробности. Большая — для объяснений, малая — для названия действия. Стрелка показывает на цель.',
    sections: [
      { title: 'Темы', note: 'White — на светлом и сером фоне, Black — на любом фоне, с темой страницы не меняется.',
        groups: [
          { label: 'White · Black — с крестиком', surface: 'gray', layout: 'top', html: row([{}, { theme: 'black' }]) },
          { label: 'White · Black — без крестика', surface: 'gray', layout: 'top', html: row([{ close: false }, { theme: 'black', close: false }]) }
        ] },
      { title: 'Положение', note: 'Placement — с какой стороны от цели стоит подсказка: bottom — под целью, стрелка сверху; right — справа от цели, стрелка слева.',
        groups: [
          { label: 'Bottom · Top', surface: 'gray', layout: 'top', html: row([{ placement: 'bottom' }, { placement: 'top' }]) },
          { label: 'Right · Left', surface: 'gray', layout: 'top', html: row([{ placement: 'right' }, { placement: 'left' }]) },
          { label: 'Black: Bottom · Top · Right · Left', surface: 'gray', layout: 'top', html: row(PL.map(function (p) { return { placement: p, theme: 'black', close: false, link: false }; })) }
        ] },
      { title: 'Размер Small', note: 'Одна строка — название действия. Ширина 288, на мобильном 256.',
        groups: [
          { label: 'White: Bottom · Top · Right · Left — с крестиком', surface: 'gray', html: row(PL.map(function (p) { return { size: 'small', placement: p }; })) },
          { label: 'White — без крестика', surface: 'gray', html: row(PL.map(function (p) { return { size: 'small', placement: p, close: false }; })) },
          { label: 'Black — с крестиком и без', surface: 'gray', html: row([{ size: 'small', theme: 'black' }, { size: 'small', theme: 'black', placement: 'top' }, { size: 'small', theme: 'black', placement: 'right', close: false }, { size: 'small', theme: 'black', placement: 'left', close: false }]) }
        ] },
      { title: 'Состав', note: 'Заголовок, текст и ссылка отключаются по отдельности.',
        groups: [
          { label: 'Без ссылки · без заголовка · только текст', surface: 'gray', layout: 'top', html: row([{ link: false }, { title: false, close: false }, { title: false, link: false, close: false }]) }
        ] },
      { title: 'Mobile', note: 'На экранах уже 768 текст мельче, вместо ссылки со стрелкой — название действия.',
        groups: [
          { label: 'Big: White · Black', surface: 'gray', layout: 'top', html: row([{ platform: 'mobile' }, { platform: 'mobile', theme: 'black' }]) },
          { label: 'Small: White · Black', surface: 'gray', html: row([{ platform: 'mobile', size: 'small', close: false }, { platform: 'mobile', size: 'small' }, { platform: 'mobile', size: 'small', theme: 'black', close: false }, { platform: 'mobile', size: 'small', theme: 'black' }]) }
        ] }
    ],
    props: [
      ['data-placement', 'top · right · left', 'bottom', 'С какой стороны от цели стоит подсказка; стрелка — на противоположной стороне, по центру'],
      ['data-color-theme', 'black', 'white', 'Цветовая тема: black — чёрная подложка и белый текст в любой теме страницы'],
      ['data-size', 'small', 'big', 'Малая подсказка: одна строка названия, ширина 288 (256 на мобильном)'],
      ['data-platform', 'mobile', '768+', 'Мобильный вид без сужения экрана; на экранах уже 768 включается сам'],
      ['.tooltip__close', 'button', '—', 'Крестик (hasCloseButton): зона нажатия 44 × 44, нужен aria-label'],
      ['.tooltip__title', 'p', '—', 'Заголовок; в малой подсказке — название действия'],
      ['.tooltip__text', 'p', '—', 'Пояснение, подсказка растёт по содержимому'],
      ['.tooltip__link', 'a · button', '—', 'Ссылка «Подробнее» со стрелкой; на мобильном — название действия без стрелки']
    ]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({
    'x': 'M18 6L6 18M6 6L18 18',
    'upload': 'M4 17V19C4 19.5304 4.21071 20.0391 4.58579 20.4142C4.96086 20.7893 5.46957 21 6 21H18C18.5304 21 19.0391 20.7893 19.4142 20.4142C19.7893 20.0391 20 19.5304 20 19V17M17 9L12 4L7 9M12 4V16',
    'download': 'M4 17V19C4 19.5304 4.21071 20.0391 4.58579 20.4142C4.96086 20.7893 5.46957 21 6 21H18C18.5304 21 19.0391 20.7893 19.4142 20.4142C19.7893 20.0391 20 19.5304 20 19V17M17 11L12 16L7 11M12 16V4',
    'paperclip': 'M15 7.00045L8.50001 13.5005C8.10218 13.8983 7.87869 14.4378 7.87869 15.0005C7.87869 15.5631 8.10218 16.1026 8.50001 16.5005C8.89783 16.8983 9.4374 17.1218 10 17.1218C10.5626 17.1218 11.1022 16.8983 11.5 16.5005L18 10.0005C18.7957 9.2048 19.2427 8.12567 19.2427 7.00045C19.2427 5.87523 18.7957 4.7961 18 4.00045C17.2044 3.2048 16.1252 2.75781 15 2.75781C13.8748 2.75781 12.7957 3.2048 12 4.00045L5.50001 10.5005C4.30653 11.6939 3.63605 13.3126 3.63605 15.0005C3.63605 16.6883 4.30653 18.307 5.50001 19.5005C6.69348 20.6939 8.31218 21.3644 10 21.3644C11.6878 21.3644 13.3065 20.6939 14.5 19.5005L21 13.0005',
    'alert-triangle': 'M12 9.00045V13.0004M12 17.0004H12.01M10.24 3.95745L1.81802 18.0174C1.64449 18.3181 1.5527 18.659 1.55177 19.0062C1.55083 19.3534 1.64078 19.6948 1.81268 19.9964C1.98458 20.298 2.23244 20.5494 2.53162 20.7256C2.83079 20.9017 3.17086 20.9965 3.51802 21.0004H20.363C20.7102 20.9965 21.0502 20.9017 21.3494 20.7256C21.6486 20.5494 21.8965 20.298 22.0684 19.9964C22.2403 19.6948 22.3302 19.3534 22.3293 19.0062C22.3283 18.659 22.2365 18.3181 22.063 18.0174L13.64 3.95745C13.4627 3.66544 13.2131 3.42404 12.9153 3.25651C12.6176 3.08898 12.2817 3.00098 11.94 3.00098C11.5984 3.00098 11.2625 3.08898 10.9647 3.25651C10.667 3.42404 10.4174 3.66544 10.24 3.95745Z'
  });
  var KIND = { pdf: 'PDF', xls: 'XLS', doc: 'DOC', ppt: 'PPT', image: 'PNG', 'default': 'XXX' };
  var STATUS = { 'in-progress': ['загрузка 32%', 32], checking: ['проверка файла…', 32], ready: ['файл загружен', 100], error: ['Ошибка', 0], disabled: ['загрузка 32%', 32] };
  /* o: state (default | error | disabled) */
  function field(o) {
    o = o || {};
    return '<div class="upload-field"' + (o.state === 'error' ? ' data-state="error"' : '') + '>\n  <label class="upload-field__content">\n    <input class="upload-field__control" type="file" multiple' + (o.state === 'error' ? ' aria-invalid="true"' : '') + (o.state === 'disabled' ? ' disabled' : '') + '>\n    <span class="upload-field__icon">' + I('upload') + '</span>\n    <span class="upload-field__text"><span class="upload-field__link">Выберите файлы</span><span>или переместите их сюда' + (o.state === 'error' ? '<span class="upload-field__required">*</span>' : '') + '</span></span>\n    <span class="upload-field__info">Дополнительная информация</span>\n  </label>' +
      (o.state === 'error' ? '\n  <span class="upload-field__error">Выберите файл или перетащите сюда</span>' : '') + '\n</div>';
  }
  /* o: ext, state, scale (false — без шкалы), download (false — без кнопки), tag — li для списка формы */
  function file(o) {
    o = o || {};
    var ext = o.ext || 'default', state = o.state || 'in-progress', st = STATUS[state], off = state === 'disabled' ? ' disabled' : '', tag = o.tag || 'div', p = o.tag ? '    ' : '';
    return p + '<' + tag + ' class="upload-file-item" data-extension="' + ext + '" data-state="' + state + '">\n' + p + '  <div class="upload-file-item__row">\n' + p + '    <span class="upload-file-item__icon">' + (ext === 'image' ? I('photo', 32) : ext === 'default' ? I('paperclip') : '') + '</span>\n' + p +
      '    <div class="upload-file-item__text">\n' + p + '      <span class="upload-file-item__name">Название файла.pdf</span>\n' + p + '      <span class="upload-file-item__caption"><span>' + KIND[ext] + '</span><span>0,0 MB</span><span class="upload-file-item__status">' + st[0] + '</span></span>\n' + p + '    </div>\n' + p +
      '    <div class="upload-file-item__actions">' + (o.download === false ? '' : '\n' + p + '      <button class="upload-file-item__download" type="button" aria-label="Скачать файл"' + off + '>' + I('download') + '</button>') + '\n' + p + '      <button class="upload-file-item__close" type="button" aria-label="Убрать файл"' + off + '>' + I('x') + '</button>\n' + p + '    </div>\n' + p + '  </div>' +
      (o.scale === false ? '' : '\n' + p + '  <progress class="upload-file-item__scale" max="100" value="' + st[1] + '" aria-label="Загрузка файла"></progress>') + '\n' + p + '</' + tag + '>';
  }
  /* предупреждение формы — Notification Type warning, только заголовок */
  function note(text) { return '  <div class="notification" role="status" data-type="warning">\n    <span class="notification__icon">' + I('alert-triangle') + '</span>\n    <div class="notification__body">\n      <p class="notification__title">' + text + '</p>\n    </div>\n  </div>'; }
  function form(o) {
    o = o || {};
    var files = (o.files || []).map(function (f) { f.tag = 'li'; return file(f); }).join('\n');
    return '<div class="upload-form">\n' + field().replace(/^/gm, '  ') + '\n  <ul class="upload-form__files">' + (files ? '\n' + files + '\n  ' : '') + '</ul>' + (o.errors ? '\n' + note('Количество файлов больше 10') + '\n' + note('Общий размер файлов больше 7 МБ') : '') + '\n</div>';
  }
  /* блоки шириной 456, как варианты в Figma */
  function w(html, live) { return '<div style="width:456px;max-width:100%"' + (live ? ' data-live' : '') + '>' + html + '</div>'; }
  function g(label, list, x) { x = x || {}; return { label: label, layout: 'top', note: x.note, html: list.map(function (h) { return w(h, x.live); }).join('\n'), code: list.join('\n\n') }; }
  S.page('uploadform', {
    title: 'UploadForm',
    lead: 'Форма загрузки файлов: зона выбора и перетаскивания, под ней список файлов с ходом загрузки. Ошибки формы — количество и общий размер файлов — показываются уведомлениями под списком.',
    sections: [
      { title: 'UploadForm', groups: [
        g('errors no · errors yes', [form({ files: [{ ext: 'pdf' }, { ext: 'xls' }] }), form({ files: [{ ext: 'pdf', state: 'ready' }, { ext: 'xls', state: 'ready' }], errors: true })])
      ] },
      { title: 'UploadField', note: 'Зона выбора файлов. Внутри настоящий input type="file": открывается нажатием и с клавиатуры.', groups: [
        g('state default · error · disabled', [field(), field({ state: 'error' }), field({ state: 'disabled' })])
      ] },
      { title: 'UploadFileItem · State', note: 'Строка файла: значок формата, название, тип, размер и ход загрузки. Справа — скачать и убрать.', groups: [
        g('in progress · checking · ready', [file({ ext: 'pdf' }), file({ ext: 'pdf', state: 'checking' }), file({ ext: 'pdf', state: 'ready' })]),
        g('error · disabled', [file({ ext: 'pdf', state: 'error' }), file({ ext: 'pdf', state: 'disabled' })]),
        g('Без шкалы (Show scale) · без кнопки скачивания', [file({ ext: 'pdf', state: 'ready', scale: false }), file({ ext: 'pdf', state: 'ready', download: false })])
      ] },
      { title: 'UploadFileItem · Extension', note: 'Значок по типу файла; для остальных типов — скрепка.', groups: [
        g('pdf · xls · doc · ppt · image · default', ['pdf', 'xls', 'doc', 'ppt', 'image', 'default'].map(function (e) { return file({ ext: e }); }))
      ] },
      { title: 'Живой пример', note: 'Выберите файлы или перетащите их в зону: они встанут в список, крестик убирает файл. Больше трёх файлов — предупреждение.', groups: [
        g('Форма загрузки', [form()], { live: true })
      ] }
    ],
    props: [
      ['.upload-form__files', 'часть, ul', '—', 'Список загруженных файлов (Uploaded Files)'],
      ['.upload-field · data-state', 'error', 'default', 'Ошибка зоны выбора: красная рамка и текст .upload-field__error'],
      ['.upload-field · disabled', 'атрибут input', '—', 'Недоступная зона выбора'],
      ['.upload-file-item · data-extension', 'pdf · xls · doc · ppt · image · default', 'default', 'Значок формата файла'],
      ['.upload-file-item · data-state', 'in-progress · checking · ready · error · disabled', 'in-progress', 'Ход загрузки файла'],
      ['.upload-file-item__scale', 'часть, progress', '—', 'Шкала загрузки (Show scale); value — процент'],
      ['.upload-file-item__download', 'часть, button', '—', 'Скачать файл'],
      ['.upload-file-item__close', 'часть, button', '—', 'Убрать файл из списка']
    ],
    init: function (root) {
      var EXT = { pdf: 'pdf', xls: 'xls', xlsx: 'xls', csv: 'xls', doc: 'doc', docx: 'doc', rtf: 'doc', ppt: 'ppt', pptx: 'ppt', png: 'image', jpg: 'image', jpeg: 'image', gif: 'image', webp: 'image', svg: 'image' };
      function add(formEl, list) {
        var ul = formEl.querySelector('.upload-form__files');
        Array.prototype.forEach.call(list, function (f) {
          var e = (f.name.split('.').pop() || '').toLowerCase(), box = document.createElement('ul');
          box.innerHTML = file({ ext: EXT[e] || 'default', state: 'ready', download: false, tag: 'li' });
          var li = box.firstElementChild, cap = li.querySelector('.upload-file-item__caption').children;
          li.querySelector('.upload-file-item__name').textContent = f.name;
          cap[0].textContent = (e || 'файл').toUpperCase(); cap[1].textContent = (f.size / 1048576).toFixed(1).replace('.', ',') + ' MB';
          ul.appendChild(li);
        });
        warn(formEl);
      }
      function warn(formEl) {
        var n = formEl.querySelectorAll('.upload-file-item').length, old = formEl.querySelector('.notification');
        if (old) old.remove();
        if (n > 3) formEl.insertAdjacentHTML('beforeend', note('Количество файлов больше 3'));
      }
      root.addEventListener('change', function (e) {
        var c = e.target; if (!c.classList || !c.classList.contains('upload-field__control')) return;
        var f = c.closest('[data-live] .upload-form'); if (f) { add(f, c.files); c.value = ''; }
      });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-live] .upload-file-item__close'); if (!b) return;
        var f = b.closest('.upload-form'); b.closest('.upload-file-item').remove(); warn(f);
      });
      root.addEventListener('dragover', function (e) { if (e.target.closest('[data-live] .upload-field__content')) e.preventDefault(); });
      root.addEventListener('drop', function (e) {
        var z = e.target.closest('[data-live] .upload-field__content'); if (!z) return;
        e.preventDefault(); add(z.closest('.upload-form'), e.dataTransfer.files);
      });
    }
  });
})(window.STAND);

(function (S) {
  'use strict';
  /* o: value, placeholder, prefix, unit, state (active), disabled, shimmer; bg — background */
  function vf(o, bg, w) {
    o = o || {};
    return '<label class="value-field"' + (bg ? ' data-background="' + bg + '"' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + (o.shimmer ? ' data-shimmer aria-busy="true"' : '') + (w ? ' style="width:' + w + 'px"' : '') + '>' +
      (o.prefix ? '\n  <span class="value-field__prefix">до</span>' : '') +
      '\n  <input class="value-field__control" type="text" inputmode="numeric" aria-label="Значение"' + (o.placeholder ? ' placeholder="' + o.placeholder + '"' : '') + (o.value ? ' value="' + o.value + '"' : '') + (o.disabled ? ' disabled' : '') + '>' +
      (o.unit ? '\n  <span class="value-field__unit">₽</span>' : '') + '\n</label>';
  }
  var FULL = [{ prefix: 1, unit: 1, value: '8' }, { prefix: 1, unit: 1, value: '10', state: 'active' }, { prefix: 1, unit: 1, value: '10' }, { prefix: 1, unit: 1, value: '8', disabled: true }];
  var BARE = [{}, { placeholder: 'mask', state: 'active' }, { value: '23', state: 'active' }, { value: '23' }, { value: '23', disabled: true }];
  /* поля шириной 90, как варианты в Figma; red — подложка статичного красного под background red */
  function g(label, list, bg) {
    var html = list.map(function (o) { return vf(o, bg, 90); }).join('\n');
    if (bg === 'red') html = '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;flex:1 1 100%;padding:24px;border-radius:var(--corner-radius-l);background:var(--basic-brand-red)">\n' + html + '\n</div>';
    return { label: label, surface: bg === 'gray' ? 'gray' : undefined, html: html, code: list.map(function (o) { return vf(o, bg); }).join('\n') };
  }
  function set(bg) { return [g('С префиксом и единицей: default · active · filled · disabled', FULL, bg), g('Только значение: default · placeholder · active · filled · disabled', BARE, bg)]; }
  S.page('valuefield', {
    title: 'ValueField',
    lead: 'Короткое поле значения внутри других компонентов — слайдеров и счётчиков. Сам по себе в интерфейсе не ставится. Слева может стоять префикс, справа — единица; поле расширяется, если значение не помещается.',
    sections: [
      { title: 'background default', note: 'Поле на основном фоне.', groups: set('').concat([{ label: 'shimmer', html: vf({ shimmer: true, prefix: 1, unit: 1, value: '8' }, '', 90), code: vf({ shimmer: true, prefix: 1, unit: 1, value: '8' }) }]) },
      { title: 'background gray', note: 'Поле на сером фоне: рамка темнее, недоступное — белое.', groups: set('gray') },
      { title: 'background red', note: 'Поле на красном фоне: белая плашка на статичных цветах.', groups: set('red') },
      { title: 'Живой пример', note: 'Принимает только цифры; ширина растёт вместе со значением.', groups: [
        { label: 'Диапазон', html: '<div data-live style="display:flex;align-items:center;gap:12px">\n<label class="value-field">\n  <span class="value-field__prefix">от</span>\n  <input class="value-field__control" type="text" inputmode="numeric" aria-label="От" placeholder="0" value="100">\n  <span class="value-field__unit">₽</span>\n</label>\n<label class="value-field">\n  <span class="value-field__prefix">до</span>\n  <input class="value-field__control" type="text" inputmode="numeric" aria-label="До" placeholder="0" value="5000">\n  <span class="value-field__unit">₽</span>\n</label>\n</div>' }
      ] }
    ],
    props: [
      ['data-background', 'gray · red', 'default', 'Фон, на котором стоит поле'],
      ['disabled', 'атрибут контрола', '—', 'Недоступное поле'],
      ['data-shimmer', 'атрибут', '—', 'Загрузка: плашка вместо поля'],
      ['placeholder', 'текст', '—', 'Маска или подсказка, видна в фокусе (state placeholder)'],
      ['data-state', 'active', '—', 'Только для витрины: показать фокус без фокуса'],
      ['.value-field__prefix', 'часть', '—', 'Префикс слева (LeftValuePrefix)'],
      ['.value-field__unit', 'часть', '—', 'Единица справа (RightValuePrefix)']
    ],
    init: function (root) {
      /* запас для браузеров без field-sizing: ширина контрола по значению */
      var auto = window.CSS && CSS.supports && CSS.supports('field-sizing', 'content');
      function fit(c) { if (auto) return; c.style.width = '0'; c.style.width = Math.max(c.scrollWidth, 8) + 'px'; }
      root.querySelectorAll('.value-field__control').forEach(fit);
      root.addEventListener('input', function (e) {
        var c = e.target; if (!c.classList || !c.classList.contains('value-field__control')) return;
        if (c.closest('[data-live]')) c.value = c.value.replace(/\D/g, '');
        fit(c);
      });
    }
  });
})(window.STAND);
