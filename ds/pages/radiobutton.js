(function (S) {
  'use strict';
  var N = 0;
  // o: checked, disabled, state (hover | down), size (small), color (light), shimmer, label (false — без подписи), name
  function rb(text, o) {
    o = o || {};
    var a = (o.size ? ' data-text-size="' + o.size + '"' : '') + (o.color ? ' data-color="' + o.color + '"' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + (o.shimmer ? ' data-shimmer' : '');
    var i = '<input type="radio" name="' + (o.name || 'radio-demo-' + (++N)) + '"' + (o.checked ? ' checked' : '') + (o.disabled ? ' disabled' : '') + (o.label === false ? ' aria-label="' + text + '"' : '') + '>';
    return '<label class="radiobutton"' + a + '>' + i + '<span class="radiobutton__box"></span>' + (o.label === false ? '' : '<span class="radiobutton__label">' + text + '</span>') + '</label>';
  }
  function row(list) { return list.map(function (x) { return rb(x[0], x[1]); }).join('\n'); }
  // Color light стоит на статичных цветах — подложка тоже статичная, чтобы пример читался в обеих темах
  function onDark(html) { return '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;flex:1;margin:-24px;padding:24px;border-radius:var(--corner-radius-l);background:var(--static-stc-black)">\n' + html + '\n</div>'; }
  function withOpt(list, extra) { return list.map(function (x) { var o = {}, k; for (k in x[1]) o[k] = x[1][k]; for (k in extra) o[k] = extra[k]; return [x[0], o]; }); }
  var T = 'Подпись радиокнопки';
  var off = [[T, {}], [T, { state: 'hover' }], [T, { state: 'down' }], [T, { disabled: true }]];
  var on = [[T, { checked: true }], [T, { checked: true, state: 'hover' }], [T, { checked: true, state: 'down' }], [T, { checked: true, disabled: true }]];
  var group = '<fieldset class="radiobutton-group" role="radiogroup" aria-label="Название группы">\n  ' + [1, 2, 3, 4, 5].map(function (n) { return rb(T, { checked: n === 1, name: 'radio-group' }); }).join('\n  ') + '\n</fieldset>';

  S.page('radiobutton', {
    title: 'Radiobutton',
    lead: 'Радиокнопка — выбор одного пункта из нескольких. Кнопки одной группы связаны общим name; внутри настоящий input, поэтому работает с клавиатуры и в формах.',
    sections: [
      { title: 'Состояния', note: 'Hover и Down показаны принудительно через data-state; в работе это :hover и :active.',
        groups: [
          { label: 'Не выбрана: Passive · Hover · Down · Disabled', html: row(off) },
          { label: 'Выбрана: Passive · Hover · Down · Disabled', html: row(on) }
        ] },
      { title: 'Размер подписи', groups: [
          { label: 'textSize: Medium', html: row([off[0], on[0]]) },
          { label: 'textSize: Small', html: row(withOpt(off, { size: 'small' })) + '\n' + row(withOpt(on, { size: 'small' })) }
        ] },
      { title: 'Color: Light', note: 'Для тёмного фона: круг белый, точка чёрная. Цвета статичные и с темой не меняются.',
        groups: [
          { label: 'Не выбрана: Passive · Hover · Down · Disabled', html: onDark(row(withOpt(off, { color: 'light' }))), code: row(withOpt(off, { color: 'light' })) },
          { label: 'Выбрана: Passive · Hover · Down · Disabled', html: onDark(row(withOpt(on, { color: 'light' }))), code: row(withOpt(on, { color: 'light' })) },
          { label: 'textSize: Small', html: onDark(row(withOpt([off[0], on[0], off[3], on[3]], { color: 'light', size: 'small' }))), code: row(withOpt([off[0], on[0], off[3], on[3]], { color: 'light', size: 'small' })) }
        ] },
      { title: 'Подпись', groups: [
          { label: 'Без подписи (Show Label = false)', html: row([[T, { label: false }], [T, { label: false, checked: true }]]), note: 'Без видимой подписи радиокнопке нужен aria-label.' },
          { label: 'Shimmer: Medium · Small', html: row([[T, { shimmer: true }], [T, { shimmer: true, size: 'small' }]]) }
        ] },
      { title: 'Radiobutton Group', note: 'Вертикальный список, зазор 12. Пример живой: общий name оставляет выбранным один пункт.',
        groups: [{ label: 'Группа из пяти', layout: 'start', html: group }] }
    ],
    props: [
      ['input checked', 'атрибут', '—', 'Выбранное состояние (isChecked = Yes)'],
      ['input name', 'строка', '—', 'Общее имя связывает кнопки в группу'],
      ['input disabled', 'атрибут', '—', 'Недоступное состояние'],
      ['data-text-size', 'medium · small', 'medium', 'Подпись 15 / 24 или 12 / 18'],
      ['data-color', 'dark · light', 'dark', 'Dark — для светлого фона, Light — для тёмного'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон на время загрузки'],
      ['data-state', 'hover · down', '—', 'Только для витрины: показать состояние без наведения']
    ]
  });
})(window.STAND);
