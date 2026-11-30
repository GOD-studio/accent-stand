(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.page('dropdown', {
    title: 'Dropdown · Elements / Item', lead: 'Пункт выпадающего списка и навигации. Из него собран сайдбар кабинета и сайдбар этого стенда.',
    sections: [{ title: 'Состояния', groups: [{ label: 'Passive · Active · Disabled', layout: 'column', html: '<a class="item" href="#dropdown">' + I('components') + '<span>Пункт списка</span></a>\n<a class="item" href="#dropdown" data-state="active">' + I('components') + '<span>Пункт списка</span></a>\n<a class="item" href="#dropdown" data-state="disabled">' + I('components') + '<span>Пункт списка</span></a>\n<a class="item" href="#dropdown"><span>Пункт без иконки</span></a>' }] }],
    props: [['data-state', 'active · disabled', 'passive', 'Состояние пункта'], ['aria-current', 'page', '—', 'Текущая страница в навигации']]
  });
})(window.STAND);
