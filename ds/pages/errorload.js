(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'rotate-clockwise': 'M4.05 11C4.303 9.071 5.25 7.3 6.715 6.019C8.179 4.737 10.06 4.034 12.006 4.04C13.952 4.046 15.829 4.76 17.286 6.05C18.742 7.34 19.679 9.117 19.92 11.048C20.162 12.978 19.691 14.931 18.597 16.54C17.502 18.148 15.859 19.303 13.975 19.788C12.09 20.272 10.094 20.053 8.359 19.172C6.624 18.291 5.27 16.808 4.55 15M4.05 20V15H9.05' });
  var TITLE = 'Не удалось загрузить данные', TEXT = 'Описание ошибки загрузки: что произошло и что делать дальше.';
  /* o: dir vertical | horisontal · big · caching · color (on color) · w — ширина примера, как у варианта в Figma */
  function el(o) {
    var size = o.caching ? 'xsmall' : (o.big && o.dir === 'vertical' ? 'medium' : 'small');
    var btn = '<button class="btn" type="button" data-type="' + (o.color ? 'secondary' : 'primary') + '" data-size="' + size + '" data-icon-only aria-label="Повторить загрузку">' + I('rotate-clockwise') + '</button>';
    var text = '<div class="error-load__text"><p class="error-load__title">' + TITLE + '</p>' + (o.big ? '<p class="error-load__description">' + TEXT + '</p>' : '') + '</div>';
    var a = ' data-cardinal-direction="' + o.dir + '"' + (o.big ? ' data-big' : '') + (o.caching ? ' data-caching' : '') + (o.color ? ' data-background="on-color"' : '');
    return '<div class="error-load"' + a + ' role="alert">\n  ' + (o.caching ? btn + '\n  ' + text : text + '\n  ' + btn) + '\n</div>';
  }
  function w(px, html) { return '<div style="width:' + px + 'px">\n' + html + '\n</div>'; }
  /* ряд вариантов: big · small · caching; m — Mobile (ширины вариантов Mobile) */
  function row(dir, color, m) {
    var big = { dir: dir, big: true, color: color }, small = { dir: dir, color: color };
    var list = dir === 'vertical'
      ? [w(m ? 240 : 272, el(big)), w(m ? 110 : 128, el(small))]
      : [w(color ? 327 : 338, el(big)), w(275, el(small)), w(m ? 208 : 174, el({ dir: dir, caching: true, color: color }))];
    return list.join('\n');
  }
  /* подложка для on color: в макете это цветной блок, на который кладут сообщение */
  function onColor(html, m) { return '<div' + (m ? ' data-platform="mobile"' : '') + ' style="display:flex;flex-wrap:wrap;align-items:center;gap:24px;align-self:stretch;padding:24px;border-radius:var(--corner-radius-l);background:var(--basic-brand-red)">\n' + html + '\n</div>'; }
  function onBase(html, m) { return m ? '<div data-platform="mobile" style="display:flex;flex-wrap:wrap;align-items:center;gap:24px">\n' + html + '\n</div>' : html; }
  S.page('errorload', {
    title: 'ErrorLoad',
    lead: 'Состояние, когда данные не загрузились: коротко сообщает о проблеме и даёт повторить загрузку. Встаёт на место блока, который не пришёл.',
    sections: [
      { title: 'On base', note: 'На базовом фоне: кнопка Primary. vertical — для блоков с крупными и мелкими заглушками, которые грузятся поэтапно; horisontal — для небольших блоков.',
        groups: [
          { label: 'vertical · big on · big off', html: row('vertical'), code: el({ dir: 'vertical', big: true }) },
          { label: 'horisontal · big on · big off · caching on', note: 'caching — рядом с сообщением остаются сохранённые данные: строка с маленькой кнопкой слева.', html: row('horisontal'), code: el({ dir: 'horisontal', big: true }) + '\n\n' + el({ dir: 'horisontal', caching: true }) }
        ] },
      { title: 'On color', note: 'На цветной подложке: текст белый, кнопка Secondary с тенью.',
        groups: [
          { label: 'vertical · big on · big off', layout: 'column', html: onColor(row('vertical', true)), code: el({ dir: 'vertical', big: true, color: true }) },
          { label: 'horisontal · big on · big off · caching on', layout: 'column', html: onColor(row('horisontal', true)), code: el({ dir: 'horisontal', big: true, color: true }) }
        ] },
      { title: 'Platform Mobile', note: 'На Mobile меняется только заголовок крупного варианта: H3 18 / 24 вместо 20 / 28.',
        groups: [
          { label: 'vertical · horisontal', html: onBase(row('vertical', false, true) + '\n' + row('horisontal', false, true), true), code: '<div data-platform="mobile">\n' + el({ dir: 'vertical', big: true }) + '\n</div>' }
        ] }
    ],
    props: [
      ['data-cardinal-direction', 'vertical · horisontal', 'vertical', 'Сообщение над кнопкой или в строку с ней'],
      ['data-big', 'атрибут', '—', 'Крупный вариант: поля 16, заголовок H3 и описание; в vertical кнопка Medium'],
      ['data-caching', 'атрибут', '—', 'Строка с кнопкой ExtraSmall слева — когда рядом показаны сохранённые данные (только horisontal, без big)'],
      ['data-background', 'on-color', 'on base', 'Для цветной подложки: белый текст; кнопку ставят Secondary'],
      ['.btn', 'primary · secondary', 'primary', 'Кнопка «повторить» — Button с одной иконкой, нужен aria-label'],
      ['data-platform', 'mobile', 'по ширине экрана', 'Размер заголовка big по токену Typography/H3']
    ]
  });
})(window.STAND);
