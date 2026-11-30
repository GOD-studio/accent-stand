(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({
    'x': 'M18 6L6 18M6 6L18 18',
    'search': 'M21 21L15 15M3 10C3 10.9193 3.18106 11.8295 3.53284 12.6788C3.88463 13.5281 4.40024 14.2997 5.05025 14.9497C5.70026 15.5998 6.47194 16.1154 7.32122 16.4672C8.1705 16.8189 9.08075 17 10 17C10.9193 17 11.8295 16.8189 12.6788 16.4672C13.5281 16.1154 14.2997 15.5998 14.9497 14.9497C15.5998 14.2997 16.1154 13.5281 16.4672 12.6788C16.8189 11.8295 17 10.9193 17 10C17 9.08075 16.8189 8.1705 16.4672 7.32122C16.1154 6.47194 15.5998 5.70026 14.9497 5.05025C14.2997 4.40024 13.5281 3.88463 12.6788 3.53284C11.8295 3.18106 10.9193 3 10 3C9.08075 3 8.1705 3.18106 7.32122 3.53284C6.47194 3.88463 5.70026 4.40024 5.05025 5.05025C4.40024 5.70026 3.88463 6.47194 3.53284 7.32122C3.18106 8.1705 3 9.08075 3 10Z'
  });
  var Q = 'Введённый запрос', MASK = '+7 (___) ___-__-__', LONG = 'Введённый запрос длиннее одной строки: поле растёт по тексту, пока не дойдёт до предела';
  function list(n) {
    if (!n) return '';
    var h = '\n  <div class="dropdown search__list"' + (n > 6 ? ' data-scroll' : '') + ' role="listbox">';
    for (var i = 0; i < n; i++) h += '\n    <button class="item" type="button" role="option"><span>Пункт списка</span></button>';
    return h + '\n  </div>';
  }
  /* o: type (compact), theme, value, placeholder, focused, verification, disabled, shimmer, area, open, loader, required, notice */
  function search(o) {
    o = o || {};
    var ctl = ' role="combobox" aria-autocomplete="list" aria-expanded="' + !!o.open + '"' + (o.verification === 'error' ? ' aria-invalid="true"' : '') + (o.disabled ? ' disabled' : '');
    var loader = '<span class="search__loader"><span class="preloader" data-size="small"></span></span>';
    if (o.type === 'compact') {
      return '<div class="search" data-type="compact"' + (o.theme ? ' data-theme="' + o.theme + '"' : '') + (o.focused ? ' data-focused' : '') + (o.verification ? ' data-verification="' + o.verification + '"' : '') + (o.loader ? ' data-show-loader' : '') + (o.shimmer ? ' data-shimmer aria-busy="true"' : '') + '>' +
        '\n  <label class="search__input">\n    <span class="search__icon">' + I('search') + '</span>\n    <input class="search__control" type="search" aria-label="Поиск" placeholder="Поиск"' + (o.value ? ' value="' + o.value + '"' : '') + ctl + '>\n    ' + loader +
        '\n    <button class="search__clear" type="button" aria-label="Очистить">' + I('x') + '</button>\n  </label>' +
        (o.notice === false ? '' : '\n  <span class="search__notice">Подсказка под полем</span>') + list(o.items || (o.open ? 6 : 0)) + '\n</div>';
    }
    var a = (o.focused ? ' data-focused' : '') + (o.verification ? ' data-verification="' + o.verification + '"' : '') + (o.shimmer ? ' data-shimmer aria-busy="true"' : '');
    var c = ' class="textfield__control" placeholder="' + (o.placeholder || ' ') + '"' + ctl;
    var control = o.area ? '<textarea' + c + ' rows="1">' + (o.value || '') + '</textarea>' : '<input type="text"' + c + (o.value ? ' value="' + o.value + '"' : '') + '>';
    return '<div class="search"' + (o.loader ? ' data-show-loader' : '') + '>\n  <label class="textfield"' + a + '>\n    <span class="textfield__input">\n      <span class="textfield__title">\n        <span class="textfield__label">Название поля' + (o.required === false ? '' : '<span class="textfield__required">*</span>') + '</span>\n        ' + control +
      '\n      </span>\n      <span class="textfield__icon">' + I('search') + '</span>\n      ' + loader + '\n    </span>' +
      (o.notice === false ? '' : '\n    <span class="textfield__notice">Подсказка под полем</span>') + '\n  </label>' + list(o.items || (o.open ? 6 : 0)) + '\n</div>';
  }
  /* поля шириной 343, как варианты в Figma; h — высота под раскрытый список */
  function g(label, items, x) {
    x = x || {};
    return { label: label, layout: 'top', surface: x.surface, note: x.note,
      html: items.map(function (o) { return '<div style="width:343px' + (o.open ? ';height:' + (o.type === 'compact' ? 382 : 402) + 'px' : '') + '"' + (x.live ? ' data-live' : '') + '>' + search(o) + '</div>'; }).join('\n'),
      code: items.map(search).join('\n\n') };
  }
  function both(list, extra) { return list.map(function (o) { var r = {}, k; for (k in o) r[k] = o[k]; for (k in extra) r[k] = extra[k]; return r; }); }
  var C = { type: 'compact' };
  var compact = [
    ['Label · Placeholder в фокусе · Mask в фокусе · Input text', [{}, { focused: true }, { focused: true, value: MASK }, { value: Q }]],
    ['Verification: error · valid', [{ verification: 'error' }, { value: Q, verification: 'error' }, { value: Q, verification: 'valid' }]],
    ['Disabled · Shimmer', [{ disabled: true }, { value: Q, disabled: true }, { shimmer: true }]]
  ];
  S.page('search', {
    title: 'Search',
    lead: 'Поиск в двух видах. Compact — поисковая строка: крестик очищает поле, поэтому выход из поиска делается отдельно. Textfield — поле формы с подсказками из справочника, например для адреса.',
    sections: [
      { title: 'Type compact', note: 'Поисковая строка высотой 40. В фокусе темнеет и показывает крестик.', groups: compact.map(function (r) { return g(r[0], both(r[1], C)); }).concat([
        g('В фокусе с результатами и загрузкой (Show Result, Show Loader)', [{ type: 'compact', value: Q, open: true, loader: true }])
      ]) },
      { title: 'Type compact · Theme white', note: 'Белая строка для серого фона.', groups: compact.map(function (r) { return g(r[0], both(r[1], { type: 'compact', theme: 'white' }), { surface: 'gray' }); }) },
      { title: 'Type textfield', note: 'Тот же TextField с иконкой поиска. В формах между полями — 12.', groups: [
        g('Label · Placeholder в фокусе · Mask в фокусе · Input text', [{}, { focused: true, placeholder: 'Поиск' }, { focused: true, value: MASK }, { value: Q }]),
        g('Verification: error · valid', [{ verification: 'error' }, { value: Q, verification: 'error' }, { value: Q, verification: 'valid' }]),
        g('Disabled · Shimmer', [{ disabled: true }, { value: Q, disabled: true }, { shimmer: true }]),
        g('В фокусе с результатами и загрузкой (Show Result, Show Loader)', [{ value: Q, open: true, loader: true }])
      ] },
      { title: 'SearchArea', note: 'Длинный запрос переносится на новую строку: поле растёт от 60 до 189, дальше текст прокручивается.', groups: [
        g('Label · Input text в одну строку · в несколько строк', [{ area: true }, { area: true, value: Q }, { area: true, value: LONG }])
      ] },
      { title: 'Живой пример', note: 'Начните печатать: появится загрузка, затем список. Пункт подставляется в поле, крестик или Esc закрывают список.', groups: [
        g('Compact · Textfield', [{ type: 'compact', items: 8 }, { placeholder: 'Поиск', items: 8 }], { live: true })
      ] }
    ],
    props: [
      ['data-type', 'compact', 'textfield', 'Вид: поисковая строка или поле формы'],
      ['data-theme', 'white', 'default', 'Только compact: белая строка для серого фона'],
      ['data-verification', 'error · valid', 'no', 'Результат проверки. У compact — на .search, у textfield — на вложенном .textfield'],
      ['disabled', 'атрибут контрола', '—', 'Недоступное поле'],
      ['data-shimmer', 'атрибут', '—', 'Загрузка поля. У compact — на .search, у textfield — на вложенном .textfield'],
      ['data-show-loader', 'атрибут', '—', 'Идёт поиск: спиннер (Show Loader)'],
      ['aria-expanded', 'true · false', 'false', 'На контроле: список результатов открыт (Show Result)'],
      ['textarea', 'контрол — textarea', 'input', 'Только textfield: SearchArea, поле растёт по тексту'],
      ['data-focused', 'атрибут', '—', 'Только для витрины: показать фокус без фокуса'],
      ['.search__list', 'часть', '—', 'Список результатов: панель .dropdown с пунктами .item; больше шести пунктов — data-scroll'],
      ['.search__clear', 'часть, button', '—', 'Только compact: очистка, видна в фокусе']
    ],
    init: function (root) {
      var timer = {};
      function parts(el) { var s = el.closest('[data-live] .search'); return s && { s: s, c: s.querySelector('.search__control, .textfield__control') }; }
      function close(p) { p.c.setAttribute('aria-expanded', 'false'); p.s.removeAttribute('data-show-loader'); }
      root.addEventListener('input', function (e) {
        var p = parts(e.target); if (!p || e.target !== p.c) return;
        var id = p.s.dataset.id || (p.s.dataset.id = String(Math.random()));
        clearTimeout(timer[id]);
        if (!p.c.value.trim()) return close(p);
        p.s.setAttribute('data-show-loader', '');
        timer[id] = setTimeout(function () { p.s.removeAttribute('data-show-loader'); if (p.c.value.trim()) p.c.setAttribute('aria-expanded', 'true'); }, 500);
      });
      root.addEventListener('mousedown', function (e) { if (e.target.closest('[data-live] .search__clear, [data-live] .search__list')) e.preventDefault(); });
      root.addEventListener('click', function (e) {
        var p = parts(e.target), item = e.target.closest('.search__list .item'), clear = e.target.closest('.search__clear');
        root.querySelectorAll('[data-live] .search').forEach(function (s) { if (!p || s !== p.s) close({ s: s, c: s.querySelector('.search__control, .textfield__control') }); });
        if (!p) return;
        if (item) { p.c.value = item.textContent.trim(); close(p); p.c.focus(); }
        if (clear) { p.c.value = ''; close(p); p.c.focus(); }
      });
      root.addEventListener('keydown', function (e) { var p = parts(e.target); if (p && e.key === 'Escape') close(p); });
      /* запас для браузеров без field-sizing: высота SearchArea по тексту */
      function fit(t) { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }
      if (!(window.CSS && CSS.supports && CSS.supports('field-sizing', 'content'))) {
        root.querySelectorAll('.search textarea.textfield__control').forEach(fit);
        root.addEventListener('input', function (e) { if (e.target.matches && e.target.matches('.search textarea.textfield__control')) fit(e.target); });
      }
    }
  });
})(window.STAND);
