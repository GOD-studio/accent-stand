(function (S) {
  'use strict';
  var I = S.icon;
  var TEXT = 'Тут должно быть описание того, что ты хочешь рассказать пользователю. Если текста больше одной строки — аккордеон растянется по содержимому.';
  /* o: open · state hover · shimmer */
  function accordion(o) {
    o = o || {};
    if (o.shimmer) return '<div class="accordion" data-shimmer aria-busy="true"></div>';
    return '<details class="accordion"' + (o.open ? ' open' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + '>\n  <summary class="accordion__title"><span>Заголовок аккордеона</span><span class="accordion__button">' + I('chevron-down') + '</span></summary>\n  <div class="accordion__content"><p>' + TEXT + '</p></div>\n</details>';
  }
  /* ширина примера — как у варианта в Figma: токен --accordion-width (740 и 288) */
  function box(html, mobile) { return '<div style="width:var(--accordion-width);max-width:100%"' + (mobile ? ' data-platform="mobile"' : '') + '>\n' + html + '\n</div>'; }
  function group(n, mobile) { var a = []; while (n--) a.push(accordion()); return box('<div class="accordion-group">\n' + a.join('\n') + '\n</div>', mobile); }
  S.page('accordion', {
    title: 'Accordion', lead: 'Сворачивает дополнительную информацию под заголовок — например, ответы на частые вопросы. Внутри — конечный текст, таблица параметров или простые ссылки, без сложной навигации. Кладётся на белый фон.',
    sections: [
      { title: 'Состояния · 768+', note: 'Раскрытие живое: это нативный details. Стрелка разворачивается, фон заголовка темнеет при наведении.', groups: [
        { label: 'Закрыт', layout: 'start', html: box(accordion()), code: accordion() },
        { label: 'Открыт', layout: 'start', html: box(accordion({ open: true })), code: accordion({ open: true }) },
        { label: 'Hover · закрыт', layout: 'start', html: box(accordion({ state: 'hover' })), code: accordion({ state: 'hover' }) },
        { label: 'Hover · открыт', layout: 'start', html: box(accordion({ open: true, state: 'hover' })), code: accordion({ open: true, state: 'hover' }) },
        { label: 'Shimmer', layout: 'start', html: box(accordion({ shimmer: true })), code: accordion({ shimmer: true }) }
      ] },
      { title: 'Mobile', note: 'На экранах уже 768 поля, кнопка и стиль заголовка уменьшаются сами; data-platform="mobile" включает мобильный вид явно.', groups: [
        { label: 'Закрыт · открыт · Shimmer', layout: 'top', html: [box(accordion(), true), box(accordion({ open: true }), true), box(accordion({ shimmer: true }), true)].join('\n'), code: '<div data-platform="mobile">\n' + accordion() + '\n</div>' }
      ] },
      { title: 'Accordion Group', note: 'Группа держит фиксированный зазор между аккордеонами: 12 на 768+ и 8 на Mobile.', groups: [
        { label: '768+', layout: 'start', html: group(4), code: '<div class="accordion-group">\n' + accordion() + '\n' + accordion() + '\n</div>' },
        { label: 'Mobile', layout: 'start', html: group(4, true), code: '<div class="accordion-group" data-platform="mobile">\n' + accordion() + '\n' + accordion() + '\n</div>' }
      ] }
    ],
    props: [
      ['open', 'атрибут details', '—', 'Открытое состояние (isOpened); переключается кликом и с клавиатуры'],
      ['data-platform', 'mobile', 'по ширине экрана', 'Мобильный вид явно; без атрибута включается на экранах уже 768'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон загрузки высотой закрытого аккордеона, без содержимого'],
      ['data-state', 'hover', '—', 'Только для витрины: показать наведение без курсора'],
      ['.accordion__content', 'слот', '—', 'Содержимое: текст, параметры, ссылки; зазор между блоками 16'],
      ['.accordion-group', 'обёртка', '—', 'Колонка аккордеонов с зазором 12 · 8']
    ]
  });
})(window.STAND);
