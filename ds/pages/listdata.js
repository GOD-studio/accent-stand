(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.addIcons({ 'x': 'M18 6l-12 12M6 6l12 12' });
  var AVATAR = '<span class="avatar" data-type="pic"><img src="../assets/placeholder.png?v=2" alt=""></span>';
  var SELECTOR = '<label class="selector"><input type="checkbox" aria-label="Выбрать пункт" checked><span class="selector__box"></span></label>';
  function row(o) { var p = { title: 'Заголовок пункта', sub: 'Подпись пункта', value: '0 000 ₽', valueSub: 'Подпись значения' }; Object.keys(o || {}).forEach(function (k) { p[k] = o[k]; }); return h.listData(p); }
  function box(html, w) { return '<div style="width:' + (w || 472) + 'px;max-width:100%">\n' + html + '\n</div>'; }
  function group(attrs, rows) { return '<div class="list-data-group"' + attrs + '>\n' + rows.join('\n') + '\n</div>'; }
  var HR = '<hr class="divider">';
  var VALUES = [
    ['text — значение и подпись', {}],
    ['button — кнопка Small (на мобильном ExtraSmall)', { value: h.btn('primary', 'Название действия', { size: 'small' }), valueSub: '', valueType: 'button' }],
    ['badge — PromoBadge', { value: '<span class="promo-badge" data-color="red">Промо</span>', valueSub: '', valueType: 'badge' }],
    ['selector — выбор пункта', { value: SELECTOR, valueSub: '', valueType: 'selector' }],
    ['control — кнопка-иконка', { value: '<button type="button" aria-label="Действие">' + I('components') + '</button>', valueSub: '', valueType: 'control' }],
    ['dragndrop — ручка перетаскивания', { value: I('components'), valueSub: '', valueType: 'dragndrop' }],
    ['delete — убрать пункт', { value: '<button type="button" aria-label="Удалить">' + I('x') + '</button>', valueSub: '', valueType: 'delete' }]
  ];

  S.page('listdata', {
    title: 'ListData',
    lead: 'Пункт списка данных: слева иконка или аватар, заголовок с подписью, справа значение или действие. Из таких пунктов собраны плитки главной стенда.',
    sections: [
      { title: 'Фон', note: 'backgroundView: default — без плашки и боковых полей, gray и white — плашка с полями.', groups: [
        { label: 'default', html: box(row()) },
        { label: 'gray', html: box(row({ bg: 'gray' })) },
        { label: 'white', surface: 'gray', html: box(row({ bg: 'white' })) }
      ] },
      { title: 'Иконка', note: 'Show Icon и Icon Type: простая иконка, иконка на цветной плашке или аватар. Плашка иконки 40 × 40.', groups: [
        { label: 'simple icon · default · gray · white', surface: 'gray', layout: 'start', html: [box(row({ icon: 'components' })), box(row({ icon: 'components', bg: 'gray' })), box(row({ icon: 'components', bg: 'white' }))].join('\n') },
        { label: 'colored icon', html: box(row({ icon: 'components', iconType: 'colored-icon' })) },
        { label: 'avatar', html: box(row({ before: AVATAR })) }
      ] },
      { title: 'Состав', groups: [
        { label: 'Без подписи и значения', html: box(h.listData({ title: 'Заголовок пункта' })) },
        { label: 'Link — заголовок-ссылка', html: box(row({ link: true })) + '\n' + box(row({ link: true, bg: 'gray', icon: 'components' })) },
        { label: 'State disabled', html: box(row({ disabled: true, icon: 'components' })) + '\n' + box(row({ disabled: true, bg: 'gray', icon: 'components' })) }
      ] },
      { title: 'Значение', note: 'ValueType — что стоит справа. В блок значения кладётся готовый компонент.', groups: VALUES.map(function (v) { return { label: v[0], html: box(row(v[1])) }; }) },
      { title: 'Мобильный', note: 'Platform 360: тот же пункт на ширине 328, кнопка в значении — ExtraSmall.', groups: [
        { label: 'default · gray', layout: 'start', html: box(row({ icon: 'components' }), 328) + '\n' + box(row({ bg: 'gray', value: h.btn('primary', 'Действие', { size: 'xsmall' }), valueSub: '', valueType: 'button' }), 328) }
      ] },
      { title: 'Shimmer', groups: [
        { label: 'default · gray · white', surface: 'gray', layout: 'start', html: [box(row({ shimmer: true })), box(row({ shimmer: true, bg: 'gray' })), box(row({ shimmer: true, bg: 'white', icon: 'components' }))].join('\n') }
      ] },
      { title: 'ListDataGroup', note: 'Группа пунктов. Без фона пункты идут вплотную, по желанию — с линией между ними; на плашках — с зазором 4.', groups: [
        { label: 'default', html: box(group('', [row(), row(), row()])) },
        { label: 'default · showDivider', html: box(group('', [row(), HR, row(), HR, row()])) },
        { label: 'gray', html: box(group(' data-background="gray"', [row({ bg: 'gray' }), row({ bg: 'gray' }), row({ bg: 'gray' })])) },
        { label: 'white', surface: 'gray', html: box(group(' data-background="white"', [row({ bg: 'white' }), row({ bg: 'white' }), row({ bg: 'white' })])) }
      ] }
    ],
    props: [
      ['.list-data · data-background', 'gray · white', 'default', 'Плашка с полями 12 / 16 / 12 / 12 и радиусом L; без неё — поля 8 / 0'],
      ['.list-data · data-state', 'disabled', 'default', 'Недоступный пункт: содержимое с прозрачностью 50 %'],
      ['.list-data · data-link', 'атрибут', '—', 'Заголовок подчёркнут — пункт ведёт на другую страницу'],
      ['.list-data · data-icon-type', 'colored-icon', 'simple icon', 'Плашка иконки цвета Soft / Brand Red 10'],
      ['.list-data · data-shimmer', 'атрибут', '—', 'Скелетон загрузки'],
      ['.list-data__icon', 'span с иконкой', '—', 'Show Icon: плашка 40 × 40, иконка 24'],
      ['.avatar', 'компонент Avatar', '—', 'Icon Type avatar — вместо плашки иконки'],
      ['.list-data__title · .list-data__subtitle', 'span', '—', 'Заголовок 15 / 18 Medium и подпись 12 / 18 в одну строку'],
      ['.list-data__value', 'span', '—', 'Значение справа: текст или готовый компонент'],
      ['.list-data__value-subtitle', 'span', '—', 'Подпись под значением'],
      ['.list-data__value · data-value-type', 'text · button · badge · selector · control · dragndrop · delete', 'text', 'Что лежит в значении; delete уменьшает иконку до 16'],
      ['.list-data-group', 'div', '—', 'Группа пунктов; между пунктами можно ставить hr.divider'],
      ['.list-data-group · data-background', 'gray · white', 'default', 'Зазор 4 между плашками']
    ]
  });
})(window.STAND);
