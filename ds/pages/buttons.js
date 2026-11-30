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
