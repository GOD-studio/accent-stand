(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.page('badges', {
    title: 'Badges · PromoBadge', lead: 'Короткая метка рядом с заголовком или значением. В стенде сверстан PromoBadge.',
    sections: [{ title: 'Цвета', groups: [{ label: 'gray · white · red · red-20 · black', surface: 'gray', html: ['gray', 'white', 'red', 'red-20', 'black'].map(function (c) { return '<span class="promo-badge" data-color="' + c + '">Промо</span>'; }).join('\n') }] }],
    props: [['data-color', 'gray · white · red · red-20 · black', 'gray', 'Цвет метки']]
  });
})(window.STAND);
