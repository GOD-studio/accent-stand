(function (S) {
  'use strict';
  var LINES = ['Первый пункт списка', 'Второй пункт списка', 'Третий пункт списка', 'Четвёртый пункт списка', 'Пятый пункт списка', 'Шестой пункт списка', 'Седьмой пункт списка', 'Восьмой пункт списка', 'Девятый пункт списка', 'Десятый пункт списка'];
  var LIST = LINES.map(function (t) { return '\n  <p class="t-paragraph-wide" style="margin:0">' + t + '</p>'; }).join('');
  S.page('scrollbar', {
    title: 'ScrollBar',
    lead: 'Полоса прокрутки: тонкий ползунок без дорожки. Показывает, что содержимое длиннее области, и где сейчас находится пользователь.',
    sections: [
      { title: 'Ползунок', note: 'Ширина 4, высота зависит от доли видимого содержимого, но не меньше 48.',
        groups: [
          { label: 'ScrollBar_Thumb: 48 · 96 · 160', layout: 'top', html: '<span class="scroll-bar__thumb"></span>\n<span class="scroll-bar__thumb" style="height:96px"></span>\n<span class="scroll-bar__thumb" style="height:160px"></span>' },
          { label: 'На сером фоне', surface: 'gray', layout: 'top', html: '<span class="scroll-bar__thumb"></span>\n<span class="scroll-bar__thumb" style="height:96px"></span>' }
        ] },
      { title: 'Область с прокруткой', note: 'Класс .scroll-bar на прокручиваемом блоке оформляет его родную полосу как ползунок. Между содержимым и полосой — отступ 12. Пример живой.',
        groups: [
          { label: 'Вертикальная прокрутка', layout: 'start', html: '<div class="scroll-bar" tabindex="0" role="region" aria-label="Список с прокруткой" style="width:336px;height:160px;padding-right:12px">' + LIST + '\n</div>' },
          { label: 'Горизонтальная прокрутка', layout: 'start', html: '<div class="scroll-bar" data-orientation="horizontal" tabindex="0" role="region" aria-label="Ряд с прокруткой" style="width:336px;padding-bottom:12px">\n  <p class="t-paragraph-wide" style="margin:0;white-space:nowrap">' + LINES.join(' · ') + '</p>\n</div>' }
        ] }
    ],
    props: [
      ['.scroll-bar', 'класс на прокручиваемом блоке', '—', 'Родная полоса прокрутки в виде ползунка: ширина 4, без дорожки. Высоту блока и отступ до полосы (12) задаёт место применения'],
      ['data-orientation', 'horizontal', 'vertical', 'Горизонтальная прокрутка вместо вертикальной'],
      ['.scroll-bar__thumb', 'span', '—', 'Ползунок как отдельный элемент: 4 × 48, высота задаётся свойством height'],
      ['tabindex="0"', 'атрибут', '—', 'Чтобы область прокручивалась с клавиатуры; вместе с role="region" и aria-label']
    ]
  });
})(window.STAND);
