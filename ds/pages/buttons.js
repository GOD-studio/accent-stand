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
