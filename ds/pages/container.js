(function (S) {
  'use strict';
  /* контейнер с подписью-заглушкой в слоте; высота задана только для примера — у самого блока её нет */
  function box(platform, content, text, h) {
    return '<div class="container" data-platform="' + platform + '"' + (content === 'narrow' ? ' data-content="narrow"' : '') + ' style="height:' + (h || 240) + 'px">\n  <div class="container__content" style="display:grid;place-items:center;padding:16px;text-align:center"><span class="t-paragraph-wide" style="color:var(--basic-grey-3)">' + text + '</span></div>\n</div>';
  }
  function code(platform, content) {
    return '<div class="container" data-platform="' + platform + '"' + (content === 'narrow' ? ' data-content="narrow"' : '') + '>\n  <div class="container__content">…секции страницы…</div>\n</div>';
  }
  var FULL = 'Контент на всю ширину — 12 колонок', NARROW = 'Контент — 8 колонок (Accordion/Width 740)';
  S.page('container', {
    title: 'Container',
    lead: 'Контейнер страницы по сетке ACCENT: держит ширину, боковые поля и зазор между секциями. Вертикальных полей нет — ритм по вертикали задают секции и компоненты.',
    sections: [
      { title: 'Content', note: 'full — контент на всю ширину сетки. narrow — колонка 740 для внутренних страниц без широкого контента. В витрине контейнер тянется на ширину карточки: поля те же, что у 1280.',
        groups: [
          { label: 'Platform 1280 · full — поля 80, зазор 20', layout: 'column', html: box('desktop', 'full', FULL), code: code('desktop', 'full') },
          { label: 'Platform 1280 · narrow', layout: 'column', html: box('desktop', 'narrow', NARROW), code: code('desktop', 'narrow') }
        ] },
      { title: 'Platform', note: 'Режим берётся по ширине экрана; data-platform задаёт его явно. Серым показаны поля, белым — область контента.',
        groups: [
          { label: 'Platform 1024 · full — поля 64, зазор 20', layout: 'column', html: box('tablet-1024', 'full', FULL), code: code('tablet-1024', 'full') },
          { label: 'Platform 1024 · narrow', layout: 'column', html: box('tablet-1024', 'narrow', NARROW), code: code('tablet-1024', 'narrow') },
          { label: 'Platform 768 · full — поля 48, зазор 20', layout: 'column', html: box('tablet-768', 'full', FULL), code: code('tablet-768', 'full') },
          { label: 'Platform 360 · full — поля 16, зазор 16', layout: 'column', html: box('mobile', 'full', 'Контент на всю ширину — 4 колонки'), code: code('mobile', 'full') }
        ] }
    ],
    props: [
      ['data-platform', 'desktop · tablet-1024 · tablet-768 · mobile', 'по ширине экрана', 'Platform 1280 · 1024 · 768 · 360: ширина 1280 · 1024 · 768 · 360, поля 80 · 64 · 48 · 16, зазор 20 · 20 · 20 · 16'],
      ['data-content', 'narrow', 'full', 'Колонка контента 740 вместо всей ширины; у 768 и 360 варианта narrow нет'],
      ['.container__content', 'слот', '—', 'Область контента: секции страницы']
    ]
  });
})(window.STAND);
