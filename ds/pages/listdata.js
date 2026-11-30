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
