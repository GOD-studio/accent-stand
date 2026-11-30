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
