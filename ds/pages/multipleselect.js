(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'x': 'M18 6L6 18M6 6L18 18' });
  var P = 'Подсказка в поле', T = 'Выбранный пункт';
  function tag(text, o) {
    o = o || {};
    return '<span class="multiple-select__tag"' + (o.state ? ' data-state="' + o.state + '"' : '') + '><span>' + text + '</span><button class="multiple-select__remove" type="button" aria-label="Убрать: ' + text + '"' + (o.disabled || o.state === 'disabled' ? ' disabled' : '') + '>' + I('x') + '</button></span>';
  }
  function list(o) {
    var h = '', i, n = o.items || 6;
    if (o.checkbox) {
      for (i = 0; i < n; i++) h += '\n      <label class="checkbox"><input type="checkbox"><span class="checkbox__box"></span><span class="checkbox__label">Пункт списка' + (o.named ? ' ' + (i + 1) : '') + '</span></label>';
      return '\n  <div class="dropdown multiple-select__list" role="group" aria-label="Пункты списка">\n    <div class="checkbox-group">' + h + '\n    </div>\n  </div>';
    }
    for (i = 0; i < n; i++) h += '\n    <button class="item" type="button" role="option" aria-selected="false"><span>Пункт списка' + (o.named ? ' ' + (i + 1) : '') + '</span></button>';
    return '\n  <div class="dropdown multiple-select__list"' + (n > 6 ? ' data-scroll' : '') + ' role="listbox" aria-multiselectable="true">' + h + '\n  </div>';
  }
  /* o: tags (число), open, disabled, shimmer, notice (по умолчанию да), items, named, checkbox */
  function ms(o) {
    o = o || {};
    var tags = '', i;
    for (i = 0; i < (o.tags || 0); i++) tags += '\n        ' + tag(T, { disabled: o.disabled });
    return '<div class="multiple-select">\n  <div class="textfield"' + (o.shimmer ? ' data-shimmer aria-busy="true"' : '') + '>\n    <div class="textfield__input">\n      <div class="multiple-select__content">' + tags +
      '\n        <input class="multiple-select__control" type="text" role="combobox" aria-haspopup="listbox" aria-expanded="' + !!o.open + '" aria-label="Название поля" placeholder="' + P + '"' + (o.disabled ? ' disabled' : '') + '>\n      </div>\n      <span class="textfield__icon">' + I('chevron-down') + '</span>\n    </div>' +
      (o.notice === false ? '' : '\n    <span class="textfield__notice">Подсказка под полем</span>') + '\n  </div>' + (o.open || o.items ? list(o) : '') + '\n</div>';
  }
  /* поля шириной 384, как варианты в Figma; h — высота варианта с раскрытым списком */
  function g(label, items, x) {
    x = x || {};
    return { label: label, layout: 'top', note: x.note,
      html: items.map(function (o) { return '<div style="width:384px' + (o.h ? ';height:' + o.h + 'px' : '') + '"' + (x.live ? ' data-live' : '') + '>' + ms(o) + '</div>'; }).join('\n'),
      code: items.map(ms).join('\n\n') };
  }
  S.page('multipleselect', {
    title: 'MultipleSelect',
    lead: 'Выбор нескольких значений из списка. Выбранные пункты встают в поле тегами, каждый снимается крестиком; поле растёт вместе с тегами.',
    sections: [
      { title: 'Состояния', groups: [
        g('state default · disabled · shimmer', [{}, { disabled: true }, { shimmer: true }]),
        g('state open · open и active', [{ open: true, notice: false, h: 380 }, { open: true, tags: 3, notice: false, h: 460 }]),
        g('state filled · filled и disabled', [{ tags: 3 }, { tags: 3, disabled: true }])
      ] },
      { title: 'Тег выбранного пункта', note: 'Элемент MultipleSelect_tag: по наведению темнеет крестик.', groups: [
        { label: 'state default · hover · disabled', html: [tag(T), tag(T, { state: 'hover' }), tag(T, { state: 'disabled' })].join('\n') }
      ] },
      { title: 'Слот content', note: 'В списке — пункты .item, как в макете. Слот принимает и другое содержимое, например группу Checkbox.', groups: [
        g('Пункты Checkbox в списке', [{ open: true, checkbox: true, notice: false, h: 324 }])
      ] },
      { title: 'Живой пример', note: 'Нажмите на поле и выбирайте пункты: они встают тегами, повторное нажатие или крестик снимают выбор. Текст в поле сужает список, Esc закрывает.', groups: [
        g('Пункты .item · пункты Checkbox', [{ items: 8, named: true }, { items: 6, named: true, checkbox: true }], { live: true })
      ] }
    ],
    props: [
      ['aria-expanded', 'true · false', 'false', 'На контроле: список раскрыт (state open)'],
      ['disabled', 'атрибут контрола и кнопок тегов', '—', 'Недоступное поле'],
      ['data-shimmer', 'атрибут', '—', 'На вложенном .textfield: загрузка'],
      ['.multiple-select__content', 'часть', '—', 'Ряд тегов и строка ввода; переносится по ширине поля'],
      ['.multiple-select__tag', 'часть', '—', 'Тег выбранного пункта (state filled, active). data-state="hover | disabled" — для витрины'],
      ['.multiple-select__remove', 'часть, button', '—', 'Крестик тега, нужен aria-label'],
      ['.textfield__notice', 'часть', '—', 'Подсказка под полем (noticetext)'],
      ['.multiple-select__list', 'часть', '—', 'Слот content: панель .dropdown с пунктами .item (aria-selected) или группой Checkbox; больше шести пунктов — data-scroll']
    ],
    init: function (root) {
      function parts(el) { var s = el && el.closest && el.closest('[data-live] .multiple-select'); return s && { s: s, c: s.querySelector('.multiple-select__control'), l: s.querySelector('.multiple-select__list'), box: s.querySelector('.multiple-select__content') }; }
      function options(p) { return Array.prototype.slice.call(p.l.querySelectorAll('.item, .checkbox')); }
      function isOn(o) { var i = o.querySelector('input'); return i ? i.checked : o.getAttribute('aria-selected') === 'true'; }
      function set(o, on) {
        var i = o.querySelector('input');
        if (i) i.checked = on;
        else { o.setAttribute('aria-selected', String(on)); if (on) o.setAttribute('data-state', 'active'); else o.removeAttribute('data-state'); }
      }
      function open(p, on) { p.c.setAttribute('aria-expanded', String(on)); }
      /* теги пересобираются из выбранных пунктов */
      function render(p) {
        p.box.querySelectorAll('.multiple-select__tag').forEach(function (t) { t.remove(); });
        options(p).forEach(function (o, n) {
          if (!isOn(o)) return;
          var t = document.createElement('span'); t.className = 'multiple-select__tag'; t.dataset.n = n;
          var name = o.textContent.trim();
          t.innerHTML = '<span></span><button class="multiple-select__remove" type="button">' + I('x') + '</button>';
          t.firstChild.textContent = name; t.lastChild.setAttribute('aria-label', 'Убрать: ' + name);
          p.box.insertBefore(t, p.c);
        });
      }
      root.addEventListener('mousedown', function (e) { if (e.target.closest('[data-live] .multiple-select__list .item, [data-live] .multiple-select__remove')) e.preventDefault(); });
      root.addEventListener('click', function (e) {
        var p = parts(e.target);
        root.querySelectorAll('[data-live] .multiple-select').forEach(function (s) { if (!p || s !== p.s) s.querySelector('.multiple-select__control').setAttribute('aria-expanded', 'false'); });
        if (!p || p.c.disabled) return;
        var rm = e.target.closest('.multiple-select__remove'), item = e.target.closest('.multiple-select__list .item');
        if (rm) { set(options(p)[rm.parentNode.dataset.n], false); render(p); p.c.focus(); }
        else if (item) { set(item, !isOn(item)); render(p); p.c.focus(); }
        else if (e.target.closest('.textfield__input')) { open(p, e.target === p.c ? true : p.c.getAttribute('aria-expanded') !== 'true'); p.c.focus(); }
      });
      root.addEventListener('change', function (e) { var p = parts(e.target); if (p && e.target.closest('.multiple-select__list')) render(p); });
      root.addEventListener('input', function (e) {
        var p = parts(e.target); if (!p || e.target !== p.c) return;
        var q = p.c.value.trim().toLowerCase();
        options(p).forEach(function (o) { o.hidden = !!q && o.textContent.toLowerCase().indexOf(q) < 0; });
        open(p, true);
      });
      root.addEventListener('keydown', function (e) {
        var p = parts(e.target); if (!p) return;
        if (e.key === 'Escape') { open(p, false); p.c.focus(); }
        else if (e.key === 'ArrowDown' && e.target === p.c) { e.preventDefault(); open(p, true); var f = p.l.querySelector('.item:not([hidden]), .checkbox:not([hidden]) input'); if (f) f.focus(); }
      });
    }
  });
})(window.STAND);
