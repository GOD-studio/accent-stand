(function (S) {
  'use strict';
  var I = S.icon;
  var V = 'Выбранное значение', P = 'Подсказка в поле';
  function list(n, named) {
    var h = '\n  <div class="dropdown select__list"' + (n > 6 ? ' data-scroll' : '') + ' role="listbox">';
    for (var i = 0; i < n; i++) h += '\n    <button class="item" type="button" role="option"><span>Пункт списка' + (named ? ' ' + (i + 1) : '') + '</span></button>';
    return h + '\n  </div>';
  }
  /* o: type (combobox), value, placeholder, open, verification, disabled, shimmer, notice, required, items, named */
  function select(o) {
    o = o || {};
    var combo = o.type === 'combobox';
    var a = (o.verification ? ' data-verification="' + o.verification + '"' : '') + (o.shimmer ? ' data-shimmer aria-busy="true"' : '');
    var c = '<input class="textfield__control" type="text" role="combobox" aria-haspopup="listbox" aria-expanded="' + !!o.open + '"' + (combo ? ' aria-autocomplete="list"' : ' readonly') + ' placeholder="' + (o.placeholder || ' ') + '"' + (o.value ? ' value="' + o.value + '"' : '') + (o.verification === 'error' ? ' aria-invalid="true"' : '') + (o.disabled ? ' disabled' : '') + '>';
    return '<div class="select">\n  <label class="textfield"' + a + '>\n    <span class="textfield__input">\n      <span class="textfield__title">\n        <span class="textfield__label">Название поля' + (o.required ? '<span class="textfield__required">*</span>' : '') + '</span>\n        ' + c + '\n      </span>' +
      (combo ? '' : '\n      <span class="textfield__icon">' + I('chevron-down') + '</span>') + '\n    </span>' +
      (o.notice ? '\n    <span class="textfield__notice">Подсказка под полем</span>' : '') + '\n  </label>' +
      (o.open || o.items ? list(o.items || 6, o.named) : '') + '\n</div>';
  }
  /* поля шириной 384, как варианты в Figma; раскрытому нужна высота под список */
  function g(label, items, x) {
    x = x || {};
    return { label: label, layout: 'top', note: x.note,
      html: items.map(function (o) { return '<div style="width:384px' + (o.open ? ';height:380px' : '') + '"' + (x.live ? ' data-live' : '') + '>' + select(o) + '</div>'; }).join('\n'),
      code: items.map(select).join('\n\n') };
  }
  function type(t) {
    function w(list) { return list.map(function (o) { o.type = t; return o; }); }
    return [
      g('Label · Input text', w([{}, { value: V }])),
      g('Раскрыт (Focused): Placeholder · Input text', w([{ open: true, placeholder: P }, { open: true, value: V }])),
      g('Verification: error · valid', w([{ value: V, verification: 'error' }, { value: V, verification: 'valid' }])),
      g('Disabled', w([{ disabled: true }, { value: V, disabled: true }]))
    ];
  }
  S.page('select', {
    title: 'Select',
    lead: 'Выбор одного значения из списка. Classic — только выбор, Combobox — с вводом: текст сужает список. Собран на текстовом поле, список раскрывается под ним.',
    sections: [
      { title: 'Type classic', note: 'Поле с шевроном: нажатие раскрывает список, печатать нельзя.', groups: type('classic') },
      { title: 'Type combobox', note: 'Поле без шеврона: список раскрывается при вводе.', groups: type('combobox') },
      { title: 'Shimmer, Noticetext, Required', groups: [
        g('Shimmer · с подсказкой · ошибка с подсказкой · со звёздочкой', [{ shimmer: true }, { notice: true }, { value: V, verification: 'error', notice: true }, { required: true }])
      ] },
      { title: 'Живой пример', note: 'Classic открывается нажатием, Enter, пробелом или стрелкой вниз; Combobox — при вводе и сужает список. Стрелки ходят по пунктам, Esc закрывает.', groups: [
        g('Classic · Combobox', [{ items: 8, named: true }, { type: 'combobox', placeholder: P, items: 8, named: true }], { live: true })
      ] }
    ],
    props: [
      ['readonly', 'атрибут контрола', '—', 'Type classic: только выбор из списка, справа шеврон. Без атрибута — Type combobox'],
      ['aria-expanded', 'true · false', 'false', 'На контроле: список раскрыт (Focused)'],
      ['data-verification', 'error · valid', 'no', 'На вложенном .textfield: результат проверки. Для ошибки ещё aria-invalid="true" на контроле'],
      ['disabled', 'атрибут контрола', '—', 'Недоступное поле'],
      ['data-shimmer', 'атрибут', '—', 'На вложенном .textfield: загрузка'],
      ['.textfield__notice', 'часть', '—', 'Подсказка под полем (Noticetext)'],
      ['.select__list', 'часть', '—', 'Список: панель .dropdown с пунктами .item; больше шести пунктов — data-scroll. Выбранный пункт — aria-selected="true" и data-state="active"']
    ],
    init: function (root) {
      function parts(el) { var s = el && el.closest && el.closest('[data-live] .select'); return s && { s: s, c: s.querySelector('.textfield__control'), l: s.querySelector('.select__list') }; }
      function items(p) { return Array.prototype.filter.call(p.l.querySelectorAll('.item'), function (i) { return !i.hidden; }); }
      function open(p, on) { p.c.setAttribute('aria-expanded', String(on)); }
      function isOpen(p) { return p.c.getAttribute('aria-expanded') === 'true'; }
      function closeOthers(p) { root.querySelectorAll('[data-live] .select').forEach(function (s) { if (!p || s !== p.s) s.querySelector('.textfield__control').setAttribute('aria-expanded', 'false'); }); }
      function pick(p, item) {
        p.l.querySelectorAll('.item').forEach(function (i) { var on = i === item; i.setAttribute('aria-selected', String(on)); if (on) i.setAttribute('data-state', 'active'); else i.removeAttribute('data-state'); i.hidden = false; });
        p.c.value = item.textContent.trim(); open(p, false); p.c.focus();
      }
      /* нажатие на список не забирает фокус у поля, иначе список закроется раньше клика */
      root.addEventListener('mousedown', function (e) { if (e.target.closest('[data-live] .select__list')) e.preventDefault(); });
      root.addEventListener('click', function (e) {
        var p = parts(e.target), item = e.target.closest('.select__list .item');
        closeOthers(p);
        if (!p) return;
        if (item) return pick(p, item);
        /* клик по подписи и шеврону приходит ещё раз — уже на контрол: считаем только его */
        if (e.target === p.c && !p.c.disabled) open(p, p.c.readOnly ? !isOpen(p) : true);
      });
      root.addEventListener('input', function (e) {
        var p = parts(e.target); if (!p || e.target !== p.c) return;
        var q = p.c.value.trim().toLowerCase(), n = 0;
        p.l.querySelectorAll('.item').forEach(function (i) { i.hidden = q && i.textContent.toLowerCase().indexOf(q) < 0; if (!i.hidden) n++; });
        open(p, n > 0);
      });
      root.addEventListener('keydown', function (e) {
        var p = parts(e.target); if (!p) return;
        var list = items(p), at = list.indexOf(document.activeElement);
        if (e.key === 'Escape') { open(p, false); p.c.focus(); }
        else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (!isOpen(p)) open(p, true);
          var next = list[e.key === 'ArrowDown' ? Math.min(at + 1, list.length - 1) : at - 1];
          (next || p.c).focus();
        }
        else if ((e.key === 'Enter' || e.key === ' ') && e.target === p.c && p.c.readOnly) { e.preventDefault(); open(p, !isOpen(p)); }
      });
      root.addEventListener('focusout', function (e) { var p = parts(e.target); if (p && !p.s.contains(e.relatedTarget)) open(p, false); });
    }
  });
})(window.STAND);
