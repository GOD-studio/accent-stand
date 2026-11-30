(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.page('tabs', {
    title: 'Tabs', lead: 'Переключатель разделов одного уровня. Активная вкладка — белая плашка.',
    sections: [{ title: 'Темы', groups: [{ label: 'White', html: h.tabs('', ['Название вкладки', 'Название вкладки', 'Название вкладки']) }, { label: 'Gray', html: h.tabs('gray', ['Название вкладки', 'Название вкладки']) }] }],
    props: [['data-color-theme', 'gray', 'white', 'Фон дорожки: Grey 0 или Grey 1'], ['aria-selected', 'true · false', 'false', 'Активная вкладка']]
  });
})(window.STAND);
