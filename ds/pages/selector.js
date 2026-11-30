(function (S) {
  'use strict';
  // o: checked, disabled, state (hover | down), color (light), error, shimmer
  function sel(o) {
    o = o || {};
    var a = (o.color ? ' data-color="' + o.color + '"' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + (o.error ? ' data-error' : '') + (o.shimmer ? ' data-shimmer' : '');
    return '<label class="selector"' + a + '><input type="checkbox" aria-label="Название пункта"' + (o.checked ? ' checked' : '') + (o.disabled ? ' disabled' : '') + (o.error ? ' aria-invalid="true"' : '') + '><span class="selector__box"></span></label>';
  }
  function row(list) { return list.map(sel).join('\n'); }
  // Color light стоит на статичных цветах — подложка тоже статичная, чтобы пример читался в обеих темах
  function onDark(html) { return '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;flex:1;margin:-24px;padding:24px;border-radius:var(--corner-radius-l);background:var(--static-stc-black)">\n' + html + '\n</div>'; }
  function withOpt(list, extra) { return list.map(function (x) { var o = {}, k; for (k in x) o[k] = x[k]; for (k in extra) o[k] = extra[k]; return o; }); }
  var off = [{}, { state: 'hover' }, { state: 'down' }, { disabled: true }, { error: true }];
  var on = [{ checked: true }, { checked: true, state: 'hover' }, { checked: true, state: 'down' }, { checked: true, disabled: true }];

  S.page('selector', {
    title: 'Selector',
    lead: 'Селектор — круглая плитка-чекбокс 32 × 32 без подписи: отметить карточку, строку таблицы или пункт списка. Внутри настоящий input, подпись задаётся через aria-label.',
    sections: [
      { title: 'Состояния', note: 'Hover и Down показаны принудительно через data-state; в работе это :hover и :active. Примеры живые.',
        groups: [
          { label: 'Не выбран: Passive · Hover · Down · Disabled · Error', html: row(off) },
          { label: 'Выбран: Passive · Hover · Down · Disabled', html: row(on) }
        ] },
      { title: 'Color: Light', note: 'Для тёмного фона: круг белый, галочка чёрная. Цвета статичные и с темой не меняются.',
        groups: [
          { label: 'Не выбран: Passive · Hover · Down · Disabled · Error', html: onDark(row(withOpt(off, { color: 'light' }))), code: row(withOpt(off, { color: 'light' })) },
          { label: 'Выбран: Passive · Hover · Down · Disabled', html: onDark(row(withOpt(on, { color: 'light' }))), code: row(withOpt(on, { color: 'light' })) }
        ] },
      { title: 'Shimmer', groups: [{ label: 'Скелетон', html: sel({ shimmer: true }) }] }
    ],
    props: [
      ['input checked', 'атрибут', '—', 'Выбранное состояние (Checked = true)'],
      ['input disabled', 'атрибут', '—', 'Недоступное состояние'],
      ['input aria-label', 'строка', '—', 'Подпись для скринридера: у селектора нет видимого текста'],
      ['data-color', 'dark · light', 'dark', 'Dark — для светлого фона, Light — для тёмного'],
      ['data-error', 'атрибут', '—', 'Рамка ошибки; полю добавить aria-invalid="true"'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон на время загрузки'],
      ['data-state', 'hover · down', '—', 'Только для витрины: показать состояние без наведения']
    ]
  });
})(window.STAND);
