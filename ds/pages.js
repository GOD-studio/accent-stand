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
    var a = ' data-type="' + type + '" data-size="' + (o.size || 'medium') + '"' + (o.state ? ' data-state="' + o.state + '"' : '') + (o.loading ? ' data-loading' : '') + (o.iconOnly ? ' data-icon-only aria-label="' + (o.aria || 'Действие') + '"' : '') + (o.disabled ? ' disabled' : '');
    return '<button class="btn" type="button"' + a + '>' + (o.icon || o.iconOnly ? I('components') : '') + (o.iconOnly ? '' : '<span>' + label + '</span>') + '</button>';
  };
  S.h.typeGroup = function (type) {
    return { label: type.charAt(0).toUpperCase() + type.slice(1), html: [S.h.btn(type, 'Обычная'), S.h.btn(type, 'Недоступна', { disabled: true }), S.h.btn(type, 'Загрузка', { loading: true }), S.h.btn(type, 'С иконкой', { icon: true }), S.h.btn(type, '', { iconOnly: true })].join('\n') };
  };
  S.h.tabs = function (theme, labels) {
    return '<div class="tabs" role="tablist"' + (theme ? ' data-color-theme="' + theme + '"' : '') + '>' + labels.map(function (l, i) { return '\n  <button class="tabs__tab" role="tab" aria-selected="' + (i === 0) + '">' + l + '</button>'; }).join('') + '\n</div>';
  };
  S.h.listData = function (o) {
    return '<div class="list-data"' + (o.bg ? ' data-background="' + o.bg + '"' : '') + (o.disabled ? ' data-state="disabled"' : '') + (o.link ? ' data-link' : '') + '>' +
      (o.icon ? '\n  <span class="list-data__icon">' + I(o.icon) + '</span>' : '') +
      '\n  <span class="list-data__text"><span class="list-data__title">' + o.title + '</span>' + (o.sub ? '<span class="list-data__subtitle">' + o.sub + '</span>' : '') + '</span>' +
      (o.value ? '\n  <span class="list-data__value">' + o.value + '</span>' : '') + '\n</div>';
  };
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.page('badges', {
    title: 'Badges · PromoBadge', lead: 'Короткая метка рядом с заголовком или значением. В стенде сверстан PromoBadge.',
    sections: [{ title: 'Цвета', groups: [{ label: 'gray · white · red · red-20 · black', surface: 'gray', html: ['gray', 'white', 'red', 'red-20', 'black'].map(function (c) { return '<span class="promo-badge" data-color="' + c + '">Промо</span>'; }).join('\n') }] }],
    props: [['data-color', 'gray · white · red · red-20 · black', 'gray', 'Цвет метки']]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.page('buttons', {
    title: 'Button', lead: 'Кнопка запускает действие. Пять типов по важности, четыре размера, состояние загрузки не меняет ширину.',
    sections: [
      { title: 'Типы', groups: ['primary', 'secondary', 'outline', 'ghost', 'neutral'].map(h.typeGroup) },
      { title: 'Размеры', groups: [{ label: 'Large · Medium · Small · ExtraSmall', html: [h.btn('primary', 'Large', { size: 'large' }), h.btn('primary', 'Medium'), h.btn('primary', 'Small', { size: 'small' }), h.btn('primary', 'ExtraSmall', { size: 'xsmall' })].join('\n') }] },
      { title: 'Состояния', groups: [{ label: 'Passive · Hover · Down · Disabled', html: [h.btn('primary', 'Passive'), h.btn('primary', 'Hover', { state: 'hover' }), h.btn('primary', 'Down', { state: 'down' }), h.btn('primary', 'Disabled', { disabled: true })].join('\n') }] }
    ],
    props: [['data-type', 'primary · secondary · outline · ghost · neutral', '—', 'Тип кнопки по важности действия'], ['data-size', 'large · medium · small · xsmall', 'medium', 'Высота 60 · 52 · 40 · 24'], ['disabled', 'атрибут', '—', 'Недоступное состояние'], ['data-loading', 'атрибут', '—', 'Спиннер по центру, ширина кнопки сохраняется'], ['data-icon-only', 'атрибут', '—', 'Квадратная кнопка с одной иконкой, нужен aria-label'], ['data-state', 'hover · down', '—', 'Только для витрины: показать состояние без наведения']]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.page('dropdown', {
    title: 'Dropdown · Elements / Item', lead: 'Пункт выпадающего списка и навигации. Из него собран сайдбар кабинета и сайдбар этого стенда.',
    sections: [{ title: 'Состояния', groups: [{ label: 'Passive · Active · Disabled', layout: 'column', html: '<a class="item" href="#dropdown">' + I('components') + '<span>Пункт списка</span></a>\n<a class="item" href="#dropdown" data-state="active">' + I('components') + '<span>Пункт списка</span></a>\n<a class="item" href="#dropdown" data-state="disabled">' + I('components') + '<span>Пункт списка</span></a>\n<a class="item" href="#dropdown"><span>Пункт без иконки</span></a>' }] }],
    props: [['data-state', 'active · disabled', 'passive', 'Состояние пункта'], ['aria-current', 'page', '—', 'Текущая страница в навигации']]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.page('listdata', {
    title: 'ListData', lead: 'Строка списка: иконка, заголовок с подписью и значение справа. Из неё собраны плитки главной стенда.',
    sections: [{ title: 'Фон и состояния', groups: [
      { label: 'default', layout: 'column', html: h.listData({ title: 'Заголовок пункта', sub: 'Подпись пункта', value: '0 000 ₽' }) },
      { label: 'gray · с иконкой · ссылка', layout: 'column', html: h.listData({ bg: 'gray', icon: 'components', title: 'Заголовок пункта', sub: 'Подпись пункта', link: true }) },
      { label: 'gray · disabled · значение-бейдж', layout: 'column', html: h.listData({ bg: 'gray', icon: 'layout-dashboard', title: 'Заголовок пункта', sub: 'Подпись пункта', disabled: true, value: '<span class="promo-badge" data-color="white">Скоро</span>' }) }
    ] }],
    props: [['data-background', 'gray · white', 'default', 'Плашка под строкой'], ['data-state', 'disabled', 'default', 'Недоступная строка'], ['data-link', 'атрибут', '—', 'Заголовок-ссылка']]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.page('preloader', {
    title: 'Preloader', lead: 'Индикатор ожидания: кольцо с дугой. Тот же спиннер стоит в загрузке кнопки.',
    sections: [{ title: 'Размер и цвет', groups: [
      { label: 'Default · medium и small', html: '<span class="preloader"></span>\n<span class="preloader" data-size="small"></span>' },
      { label: 'White — на цветном фоне', surface: 'dark', html: '<span class="preloader" data-color="white"></span>\n<span class="preloader" data-color="white" data-size="small"></span>' },
      { label: 'Black', html: '<span class="preloader" data-color="black"></span>\n<span class="preloader" data-color="black" data-size="small"></span>' }
    ] }],
    props: [['data-size', 'small', 'medium', '24 или 16'], ['data-color', 'white · black', 'default', 'Brand Red, белый или чёрный 50 %']]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.page('switcher', {
    title: 'Switcher', lead: 'Переключатель «включено / выключено». Действует сразу, без кнопки подтверждения.',
    sections: [{ title: 'Состояния', groups: [{ label: 'Выключен · включён', html: '<label class="switcher"><span>Название настройки</span><input type="checkbox"><span class="switcher__body"></span></label>\n<label class="switcher"><span>Название настройки</span><input type="checkbox" checked><span class="switcher__body"></span></label>' }] }],
    props: [['input checked', 'атрибут', '—', 'Включённое состояние']]
  });
})(window.STAND);

(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.page('tabs', {
    title: 'Tabs', lead: 'Переключатель разделов одного уровня. Активная вкладка — белая плашка.',
    sections: [{ title: 'Темы', groups: [{ label: 'White', html: h.tabs('', ['Название вкладки', 'Название вкладки', 'Название вкладки']) }, { label: 'Gray', html: h.tabs('gray', ['Название вкладки', 'Название вкладки']) }] }],
    props: [['data-color-theme', 'gray', 'white', 'Фон дорожки: Grey 0 или Grey 1'], ['aria-selected', 'true · false', 'false', 'Активная вкладка']]
  });
})(window.STAND);
