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
