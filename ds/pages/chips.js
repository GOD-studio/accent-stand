(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'x': 'M18 6l-12 12M6 6l12 12' });
  // o: checked, disabled, state (hover | opened), theme (gray), color (black), type (filter), shimmer, icon / counter / arrow (false — убрать), badge, reset, text, mobile
  function chip(o) {
    o = o || {};
    var a = (o.type ? ' data-type="' + o.type + '"' : '') + (o.theme ? ' data-color-theme="' + o.theme + '"' : '') + (o.color ? ' data-color="' + o.color + '"' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + (o.mobile ? ' data-platform="mobile"' : '');
    if (o.shimmer) return '<span class="chip" data-shimmer aria-busy="true"' + a + '></span>';
    var filter = o.type === 'filter';
    var inner = (o.icon === false ? '' : I('components')) + (filter ? '' : '<span class="chip__caption">' + (o.text || 'Название чипса') + '</span>') +
      (o.counter === false || (filter && !o.checked) ? '' : '<span class="chip__counter">6</span>') + (filter || o.arrow === false ? '' : '<span class="chip__arrow">' + I('components') + '</span>');
    var badge = o.badge ? '<span class="promo-badge" data-color="red" data-size="small">Промо</span>' : '';
    if (o.reset) return '<span class="chip" data-checked' + a + '>' + badge + '<button class="chip__action" type="button" aria-pressed="true">' + inner + '</button><button class="chip__reset" type="button" aria-label="Сбросить">' + I('x') + '</button></span>';
    return '<button class="chip" type="button" aria-pressed="' + !!o.checked + '"' + a + (filter ? ' aria-label="Фильтры"' : '') + (o.state === 'opened' ? ' aria-expanded="true"' : '') + (o.disabled ? ' disabled' : '') + '>' + badge + inner + '</button>';
  }
  function row(list) { return list.map(chip).join('\n'); }
  function withOpt(list, extra) { return list.map(function (x) { var o = {}, k; for (k in x) o[k] = x[k]; for (k in extra) o[k] = extra[k]; return o; }); }
  var states = [{}, { checked: true }, { state: 'hover' }, { state: 'opened' }, { disabled: true }];
  var fstates = [{ type: 'filter' }, { type: 'filter', checked: true }, { type: 'filter', state: 'hover' }, { type: 'filter', state: 'opened' }, { type: 'filter', disabled: true }];
  function chips(o) {
    o = o || {};
    var names = ['Все', 'Название чипса', 'Название чипса', 'Название чипса', 'Название чипса', 'Название чипса', 'Ещё'];
    var a = (o.scroll ? ' data-scrollable' : '') + (o.theme ? ' data-color-theme="' + o.theme + '"' : '') + (o.color ? ' data-color="' + o.color + '"' : '') + (o.mobile ? ' data-platform="mobile"' : '');
    return '<div class="chips" role="group" aria-label="Фильтр"' + a + '>\n  ' + names.slice(0, o.n || 7).map(function (t, i) { return chip({ text: t, checked: i === 0, icon: false, counter: false, arrow: false }); }).join('\n  ') + '\n</div>';
  }
  // ChipsSuggest
  function sug(o) {
    o = o || {};
    var a = (o.size ? ' data-size="' + o.size + '"' : '') + (o.theme ? ' data-color-theme="' + o.theme + '"' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + (o.mobile ? ' data-platform="mobile"' : '');
    if (o.shimmer) return '<span class="chips-suggest__item" data-shimmer aria-busy="true"' + a + '></span>';
    return '<button class="chips-suggest__item" type="button"' + a + '>' + (o.icon === false ? '' : I('components')) + '<span>Быстрое действие</span></button>';
  }
  function srow(list) { return list.map(sug).join('\n'); }
  function suggest(o) {
    o = o || {};
    var a = (o.scroll ? ' data-scrollable' : '') + (o.size ? ' data-size="' + o.size + '"' : '') + (o.theme ? ' data-color-theme="' + o.theme + '"' : '') + (o.mobile ? ' data-platform="mobile"' : '');
    return '<div class="chips-suggest"' + a + '>\n  ' + [1, 2, 3, 4, 5].map(function () { return sug({ icon: o.icon }); }).join('\n  ') + '\n</div>';
  }
  function phone(html) { return '<div style="width:360px;max-width:100%">\n' + html + '\n</div>'; }
  var sstates = [{}, { state: 'hover' }, { state: 'down' }];

  S.page('chips', {
    title: 'Chips',
    lead: 'Чипсы — компактные переключатели в ряд. Chips фильтруют контент под собой: категории, периоды, значения фильтра. ChipsSuggest — группа кнопок быстрых действий.',
    sections: [
      { title: 'Chip', note: 'Чипс-фильтр. Выбранное состояние — aria-pressed="true". Hover и opened показаны принудительно через data-state.',
        groups: [
          { label: 'Default · Checked · Hover · Opened · Disabled', html: row(states) },
          { label: 'color: black', html: row(withOpt([{}, { checked: true }], { color: 'black' })) },
          { label: 'theme: gray — для серого фона', surface: 'gray', html: row(withOpt(states, { theme: 'gray' })) },
          { label: 'type: filter — Default · Checked · Hover · Opened · Disabled · Checked black', html: row(fstates) + '\n' + chip({ type: 'filter', checked: true, color: 'black' }), note: 'Кнопка открытия фильтров: только иконка, у выбранного — счётчик применённых фильтров.' },
          { label: 'Части: без иконки · без счётчика · без стрелки · только подпись', html: row([{ icon: false }, { counter: false }, { arrow: false }, { icon: false, counter: false, arrow: false }]) },
          { label: 'badge · ResetButton', html: '<div style="display:flex;gap:12px;padding-top:16px">\n' + chip({ badge: true }) + '\n' + chip({ reset: true }) + '\n</div>', note: 'Бейдж — PromoBadge Small над правым краем. Сброс — отдельная кнопка внутри выбранного чипса, поэтому корень здесь не button.' },
          { label: 'Shimmer', html: chip({ shimmer: true }) },
          { label: 'platform: 360', html: row(withOpt([{}, { checked: true }, { type: 'filter' }, { type: 'filter', checked: true }, { shimmer: true }], { mobile: true })), note: 'Высота 32. На экранах уже 768 включается сама, в витрине — через data-platform="mobile".' }
        ] },
      { title: 'Chips', note: 'Ряд чипсов со слотом Items. Пример живой: выбирается один чипс.',
        groups: [
          { label: 'isScrollable: false — перенос на новую строку', layout: 'column', html: chips() },
          { label: 'isScrollable: true — прокрутка по горизонтали', layout: 'column', html: '<div style="width:672px;max-width:100%">\n' + chips({ scroll: true }) + '\n</div>' },
          { label: 'color: black', layout: 'column', html: chips({ color: 'black', n: 4 }) },
          { label: 'theme: gray', layout: 'column', surface: 'gray', html: chips({ theme: 'gray', n: 4 }) },
          { label: 'platform: 360 · isScrollable', layout: 'start', html: phone(chips({ scroll: true, mobile: true })) }
        ] },
      { title: 'ChipsSuggest', note: 'Быстрые действия. Theme White стоит на сером фоне, Theme Gray — на белом.',
        groups: [
          { label: 'Theme: White — Default · Hover · Down', surface: 'gray', html: srow(sstates) },
          { label: 'Theme: Gray — Default · Hover · Down', html: srow(withOpt(sstates, { theme: 'gray' })) },
          { label: 'Size: medium · small · WithIcon: false · Shimmer', surface: 'gray', html: srow([{}, { size: 'small' }, { icon: false }, { size: 'small', icon: false }, { shimmer: true }, { shimmer: true, size: 'small' }]) },
          { label: 'Ряд · isScrollable: false', layout: 'column', surface: 'gray', html: suggest() },
          { label: 'Ряд · Theme: Gray · Size: small · isScrollable: true', layout: 'column', html: '<div style="width:672px;max-width:100%">\n' + suggest({ theme: 'gray', size: 'small', scroll: true }) + '\n</div>' },
          { label: 'Platform: 360 — Size medium · small, ряд с прокруткой', layout: 'start', surface: 'gray', html: phone('<div class="chips-suggest" data-platform="mobile">\n' + srow([{}, { size: 'small' }, { icon: false }, { shimmer: true }]) + '\n</div>') + '\n' + phone(suggest({ mobile: true, scroll: true })) }
        ] }
    ],
    props: [
      ['.chip aria-pressed', 'true · false', 'false', 'Выбранный чипс (checked)'],
      ['.chip data-type', 'default · filter', 'default', 'filter — кнопка открытия фильтров: иконка и счётчик'],
      ['.chip data-color', 'default · black', 'default', 'Цвет выбранного чипса: красный или чёрный'],
      ['data-color-theme', 'white · gray', 'white', 'Свойство theme: на каком фоне стоит чипс. Работает у .chip, .chips, .chips-suggest и его элемента'],
      ['.chip disabled', 'атрибут', '—', 'Недоступный чипс'],
      ['.chip aria-expanded', 'true', '—', 'Состояние opened: открыт список или окно фильтра'],
      ['.chip__caption · __counter · __arrow · __reset', 'элементы', '—', 'Подпись, счётчик, стрелка (show Arrow), кнопка сброса (ResetButton)'],
      ['.chips · .chips-suggest data-scrollable', 'атрибут', '—', 'Ряд в одну строку с прокруткой вместо переноса'],
      ['.chips-suggest__item data-size', 'medium · small', 'medium', 'Высота 40 или 32; на платформе 360 — 32 с текстом 15 или 12'],
      ['data-platform', 'mobile', '—', 'Вид платформы 360 на широком экране'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон на время загрузки'],
      ['data-state', 'hover · opened · down', '—', 'Только для витрины: показать состояние без наведения']
    ],
    init: function (root) {
      /* Ряд с прокруткой показывает только целые элементы: ширина подрезается до последнего чипса, который помещается */
      function fit() {
        Array.prototype.forEach.call(root.querySelectorAll('.chips[data-scrollable], .chips-suggest[data-scrollable]'), function (el) {
          el.style.width = '';
          var max = el.clientWidth, gap = parseFloat(getComputedStyle(el).columnGap) || 0, w = 0, n = 0;
          Array.prototype.some.call(el.children, function (c) { var cw = c.getBoundingClientRect().width, next = w + (n ? gap : 0) + cw; if (next > max + .5) return true; w = next; n += 1; });
          if (n && n < el.children.length) el.style.width = Math.ceil(w) + 'px';
        });
      }
      fit(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
      root.addEventListener('click', function (e) {
        var c = e.target.closest('.chips .chip');
        if (!c) return;
        c.parentNode.querySelectorAll('.chip').forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
      });
    }
  });
})(window.STAND);
