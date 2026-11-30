(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  var ITEM = '<div class="list-data"><span class="list-data__text"><span class="list-data__title">Заголовок пункта</span></span></div>';
  var LIST = '<div class="list-data-group">\n      ' + [ITEM, ITEM, ITEM].join('\n      <hr class="divider">\n      ') + '\n    </div>';
  var STUB = h.listData({ bg: 'gray', title: 'Значение', sub: 'Название', value: h.btn('primary', 'Название', { size: 'small' }) });
  /* o: position · open · shimmer · icon (false — без иконки) · content */
  function section(o) {
    o = o || {};
    var a = (o.position ? ' data-position="' + o.position + '"' : '') + (o.open ? ' open' : '') + (o.shimmer ? ' data-shimmer aria-busy="true"' : '');
    return '<details class="section-accordion"' + a + '>\n  <summary class="section-accordion__title">' + (o.icon === false ? '' : I('components')) + '<span class="section-accordion__text">Заголовок секции</span><span class="section-accordion__button">' + I('chevron-down') + '</span></summary>\n  <div class="section-accordion__content">\n    ' + (o.content || LIST) + '\n  </div>\n</details>';
  }
  /* ширина примера — как у варианта в Figma: 740 и 336 */
  function box(html, mobile) { return '<div style="width:' + (mobile ? 336 : 740) + 'px;max-width:100%"' + (mobile ? ' data-platform="mobile"' : '') + '>\n' + html + '\n</div>'; }
  function group(n, o, mobile) { var a = []; while (n--) a.push(section(o)); return box('<div class="section-accordion-group">\n' + a.join('\n') + '\n</div>', mobile); }
  function ex(label, o, mobile, note) { return { label: label, note: note, surface: 'gray', layout: 'start', html: box(section(o), mobile), code: section(o) }; }
  S.page('sectionaccordion', {
    title: 'SectionAccordion', lead: 'Секция-аккордеон для содержимого сложнее, чем у обычного аккордеона: списки, параметры, вложенные вопросы. Лежит на сером фоне без подложек; секции стыкуются в группу.',
    sections: [
      { title: 'Position · 768+', note: 'Position задаёт скругления и поля для стыковки секций: у внешнего края — большое скругление и поле 4, у стыка — 8 и без поля.', groups: [
        ex('Single — одиночная', {}),
        ex('Top — первая в группе', { position: 'top' }),
        ex('Between — между секциями', { position: 'between' }),
        ex('Down — последняя в группе', { position: 'down' })
      ] },
      { title: 'Состояния', note: 'Раскрытие живое: это нативный details. В открытом виде секция скругляется целиком, шапка отделяется линией.', groups: [
        ex('Opened', { open: true }),
        ex('Show icon выключен', { icon: false }),
        ex('Shimmer · закрыта', { shimmer: true }),
        ex('Shimmer · открыта', { shimmer: true, open: true, content: STUB })
      ] },
      { title: 'Mobile', note: 'На экранах уже 768 шапка 56, заголовок H5, кнопка 24; data-platform="mobile" включает мобильный вид явно.', groups: [
        { label: 'Single · Top · Between · Down', surface: 'gray', layout: 'top', html: [box(section(), true), box(section({ position: 'top' }), true), box(section({ position: 'between' }), true), box(section({ position: 'down' }), true)].join('\n'), code: section({ position: 'top' }) },
        { label: 'Opened · Shimmer', surface: 'gray', layout: 'top', html: [box(section({ open: true }), true), box(section({ shimmer: true }), true), box(section({ shimmer: true, open: true, content: STUB }), true)].join('\n'), code: section({ open: true }) }
      ] },
      { title: 'SectionAccordionGroup', note: 'Группа стыкует секции с зазором 1 и сама расставляет Position. Открытая секция отделяется от соседей зазором и скругляется целиком.', groups: [
        { label: '768+ · With icon', surface: 'gray', layout: 'start', html: group(5, {}), code: '<div class="section-accordion-group">\n' + section() + '\n' + section() + '\n</div>' },
        { label: '768+ · без иконок', surface: 'gray', layout: 'start', html: group(4, { icon: false }), code: '<div class="section-accordion-group">\n' + section({ icon: false }) + '\n' + section({ icon: false }) + '\n</div>' },
        { label: 'Mobile', surface: 'gray', layout: 'start', html: group(5, {}, true), code: '<div class="section-accordion-group" data-platform="mobile">\n' + section() + '\n' + section() + '\n</div>' }
      ] }
    ],
    props: [
      ['open', 'атрибут details', '—', 'Открытое состояние (State Opened); переключается кликом и с клавиатуры'],
      ['data-position', 'single · top · between · down', 'single', 'Скругления и поля для стыковки; внутри <code>.section-accordion-group</code> выставляется само'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон: полоса вместо заголовка, шапка не нажимается'],
      ['data-platform', 'mobile', 'по ширине экрана', 'Мобильный вид явно; без атрибута включается на экранах уже 768'],
      ['.section-accordion__title', 'иконка · текст · бейдж · кнопка', '—', 'Шапка: иконка и бейдж необязательны'],
      ['.section-accordion__content', 'слот', '—', 'Содержимое секции, зазор между блоками 16'],
      ['.section-accordion-group', 'обёртка', '—', 'Колонка секций с зазором 1']
    ]
  });
})(window.STAND);
