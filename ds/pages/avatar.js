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
