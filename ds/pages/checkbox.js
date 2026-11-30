(function (S) {
  'use strict';
  // o: checked, disabled, state (hover | down), size (small), color (light), error, shimmer, required, label (false — без подписи)
  function cb(text, o) {
    o = o || {};
    var a = (o.size ? ' data-font-size="' + o.size + '"' : '') + (o.color ? ' data-color="' + o.color + '"' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + (o.error ? ' data-error' : '') + (o.shimmer ? ' data-shimmer' : '');
    var i = '<input type="checkbox"' + (o.checked ? ' checked' : '') + (o.disabled ? ' disabled' : '') + (o.error ? ' aria-invalid="true"' : '') + (o.label === false ? ' aria-label="' + text + '"' : '') + '>';
    return '<label class="checkbox"' + a + '>' + i + '<span class="checkbox__box"></span>' + (o.label === false ? '' : '<span class="checkbox__label">' + text + (o.required ? '<span class="checkbox__required">*</span>' : '') + '</span>') + '</label>';
  }
  function row(list) { return list.map(function (x) { return cb(x[0], x[1]); }).join('\n'); }
  // Color light стоит на статичных цветах — подложка тоже статичная, чтобы пример читался в обеих темах
  function onDark(html) { return '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;flex:1;margin:-24px;padding:24px;border-radius:var(--corner-radius-l);background:var(--static-stc-black)">\n' + html + '\n</div>'; }
  var T = 'Подпись чекбокса';
  var off = [[T, {}], [T, { state: 'hover' }], [T, { state: 'down' }], [T, { disabled: true }], [T, { error: true }]];
  var on = [[T, { checked: true }], [T, { checked: true, state: 'hover' }], [T, { checked: true, state: 'down' }], [T, { checked: true, disabled: true }]];
  function withOpt(list, extra) { return list.map(function (x) { var o = {}, k; for (k in x[1]) o[k] = x[1][k]; for (k in extra) o[k] = extra[k]; return [x[0], o]; }); }
  var group = '<fieldset class="checkbox-group">\n  ' + [1, 2, 3, 4, 5].map(function (n) { return cb(T, { checked: n === 2 }); }).join('\n  ') + '\n</fieldset>';

  S.page('checkbox', {
    title: 'Checkbox',
    lead: 'Чекбокс — выбор одного или нескольких пунктов из списка. Нажимается и по плашке, и по подписи; внутри настоящий input, поэтому работает с клавиатуры и в формах.',
    sections: [
      { title: 'Состояния', note: 'Hover и Down показаны принудительно через data-state; в работе это :hover и :active.',
        groups: [
          { label: 'Не выбран: Passive · Hover · Down · Disabled · Error', html: row(off) },
          { label: 'Выбран: Passive · Hover · Down · Disabled', html: row(on) }
        ] },
      { title: 'Размер подписи', groups: [
          { label: 'fontSize: Regular', html: row([[T, {}], [T, { checked: true }]]) },
          { label: 'fontSize: Small', html: row(withOpt(off, { size: 'small' })) + '\n' + row(withOpt(on, { size: 'small' })) }
        ] },
      { title: 'Color: Light', note: 'Для тёмного фона: плашка белая, галочка чёрная. Цвета статичные и с темой не меняются.',
        groups: [
          { label: 'Не выбран: Passive · Hover · Down · Disabled · Error', html: onDark(row(withOpt(off, { color: 'light' }))), code: row(withOpt(off, { color: 'light' })) },
          { label: 'Выбран: Passive · Hover · Down · Disabled', html: onDark(row(withOpt(on, { color: 'light' }))), code: row(withOpt(on, { color: 'light' })) },
          { label: 'fontSize: Small', html: onDark(row(withOpt([off[0], on[0], off[3], on[3]], { color: 'light', size: 'small' }))), code: row(withOpt([off[0], on[0], off[3], on[3]], { color: 'light', size: 'small' })) }
        ] },
      { title: 'Подпись', groups: [
          { label: 'Required · без подписи (Show Label = false)', html: row([[T, { required: true }], [T, { label: false }], [T, { label: false, checked: true }]]), note: 'Без видимой подписи чекбоксу нужен aria-label.' },
          { label: 'Shimmer: Regular · Small', html: row([[T, { shimmer: true }], [T, { shimmer: true, size: 'small' }]]) }
        ] },
      { title: 'Checkbox Group', note: 'Вертикальный список, зазор 8. Пример живой.',
        groups: [{ label: 'Группа из пяти', layout: 'start', html: group }] }
    ],
    props: [
      ['input checked', 'атрибут', '—', 'Выбранное состояние (Checked = Yes)'],
      ['input disabled', 'атрибут', '—', 'Недоступное состояние'],
      ['data-font-size', 'regular · small', 'regular', 'Подпись 15 / 24 или 12 / 18'],
      ['data-color', 'dark · light', 'dark', 'Dark — для светлого фона, Light — для тёмного'],
      ['data-error', 'атрибут', '—', 'Рамка ошибки; полю добавить aria-invalid="true"'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон на время загрузки'],
      ['.checkbox__required', 'элемент', '—', 'Звёздочка обязательного поля после подписи'],
      ['data-state', 'hover · down', '—', 'Только для витрины: показать состояние без наведения']
    ]
  });
})(window.STAND);
