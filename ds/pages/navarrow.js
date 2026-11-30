(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'chevron-left': 'M15 6l-6 6l6 6' });
  /* одна стрелка: тема, направление, состояние, размер */
  function arrow(theme, dir, state, size) {
    var a = (theme !== 'dark' ? ' data-theme="' + theme + '"' : '') + ' data-direction="' + dir + '"' + (size && size !== 'middle' ? ' data-size="' + size + '"' : '') +
      (state === 'hover' || state === 'down' ? ' data-state="' + state + '"' : '') + (state === 'disabled' ? ' disabled' : '');
    return '<button class="nav-arrow" type="button"' + a + ' aria-label="' + (dir === 'left' ? 'Назад' : 'Вперёд') + '">' + I('chevron-' + dir) + '</button>';
  }
  function states(theme, size) {
    return ['left', 'right'].map(function (d) { return ['passive', 'hover', 'down', 'disabled'].map(function (s) { return arrow(theme, d, s, size); }).join('\n'); }).join('\n');
  }
  function sizes(theme, list) {
    return list.map(function (z) { return arrow(theme, 'left', 'passive', z) + '\n' + arrow(theme, 'right', 'passive', z); }).join('\n');
  }
  S.page('navarrow', {
    title: 'NavArrow',
    lead: 'Круглая кнопка-стрелка для каруселей и галерей. Четыре темы под разный фон, три размера, направление задаёт глиф.',
    sections: [
      { title: 'Темы и состояния', note: 'В каждом ряду: Passive · Hover · Down · Disabled — сначала влево, затем вправо.',
        groups: [
          { label: 'dark — поверх изображения', surface: 'gray', html: states('dark') },
          { label: 'white', surface: 'gray', html: states('white') },
          { label: 'red', html: states('red') },
          { label: 'gray — только small', html: states('gray', 'small') }
        ] },
      { title: 'Размеры', note: 'small 28 (шеврон 16) — только white и gray · middle 40 · large 64 (шеврон 24).',
        groups: [
          { label: 'dark · middle · large', surface: 'gray', html: sizes('dark', ['middle', 'large']) },
          { label: 'white · small · middle · large', surface: 'gray', html: sizes('white', ['small', 'middle', 'large']) },
          { label: 'red · middle · large', html: sizes('red', ['middle', 'large']) },
          { label: 'large · состояния', surface: 'gray', html: states('dark', 'large') + '\n' + states('white', 'large') }
        ] }
    ],
    props: [
      ['data-theme', 'white · red · gray', 'dark', 'Цветовая тема: dark — полупрозрачная чёрная поверх изображения, white и gray — с тенью, red — фирменный красный'],
      ['data-size', 'small · large', 'middle', 'Диаметр 28 · 40 · 64; small — только у white и gray, gray — только small'],
      ['data-direction', 'left · right', '—', 'Направление; сам глиф — chevron-left или chevron-right внутри кнопки'],
      ['disabled', 'атрибут', '—', 'Недоступное состояние: кнопка на 30 % непрозрачности'],
      ['aria-label', 'текст', '—', 'Обязательная подпись кнопки-иконки: «Назад», «Вперёд»'],
      ['data-state', 'hover · down', '—', 'Только для витрины: показать состояние без наведения']
    ]
  });
})(window.STAND);
