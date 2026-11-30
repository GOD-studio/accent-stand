(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'chevron-left': 'M15 6l-6 6l6 6', 'dots': 'M4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0M18 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0' });
  function arrow(side, o) {
    o = o || {};
    return '<button class="pagination-arrow" type="button" data-side="' + side + '"' + (o.bg ? ' data-background="' + o.bg + '"' : '') + (o.state === 'hover' ? ' data-state="hover"' : '') + (o.disabled ? ' disabled' : '') + ' aria-label="' + (side === 'left' ? 'Предыдущая страница' : 'Следующая страница') + '">' + I('chevron-' + side) + '</button>';
  }
  function num(n, o) {
    o = o || {};
    return '<button class="pagination-number" type="button"' + (o.bg ? ' data-background="' + o.bg + '"' : '') + (o.state === 'hover' ? ' data-state="hover"' : '') + (o.selected ? ' aria-current="page"' : '') + '>' + n + '</button>';
  }
  function more(dir, o) {
    o = o || {};
    return '<button class="pagination-more" type="button" data-direction="' + dir + '"' + (o.bg ? ' data-background="' + o.bg + '"' : '') + (o.state ? ' data-state="hover-' + dir + '"' : '') + ' aria-label="' + (dir === 'next' ? 'Следующие страницы' : 'Предыдущие страницы') + '">' + I('dots') + I(dir === 'next' ? 'chevron-right' : 'chevron-left') + '</button>';
  }
  /* поле «На страницу» — компонент ValueField, фон у него тот же, что у пагинации */
  function select(bg) { return '\n  <div class="pagination__select-page">\n    <span>На страницу</span>\n    <label class="value-field"' + (bg ? ' data-background="' + bg + '"' : '') + ' style="width:90px"><input class="value-field__control" type="text" inputmode="numeric" aria-label="На страницу"></label>\n  </div>'; }
  /* items: числа — страницы, '<' и '>' — многоточия; o: current, bg, select, mobile, first, last, attrs */
  function pager(items, o) {
    o = o || {};
    var li = items.map(function (x) { return '\n    <li>' + (x === '>' ? more('next') : x === '<' ? more('previous') : num(x, { selected: x === o.current })) + '</li>'; }).join('');
    return '<nav class="pagination"' + (o.bg ? ' data-background="' + o.bg + '"' : '') + (o.mobile ? ' data-breakpoint="360"' : '') + (o.attrs || '') + ' aria-label="Страницы">\n  <ul class="pagination__pages">\n    <li>' + arrow('left', { disabled: o.first !== false }) + '</li>' + li + '\n    <li>' + arrow('right', { disabled: o.last }) + '</li>\n  </ul>' + (o.select ? select(o.bg) : '') + '\n</nav>';
  }
  var SIMPLE = [1, 2, 3, 4, 5, 6], FIRST = [1, 2, 3, 4, '>', 100], MIDDLE = [1, '<', 97, 98, 99, '>', 100], LAST = [1, '<', 97, 98, 99, 100];
  function onRed(html) { return '<div style="padding:16px;border-radius:var(--corner-radius-l);background:var(--basic-brand-red)">\n' + html + '\n</div>'; }
  function parts(bg) {
    return [num(1, { bg: bg }), num(1, { bg: bg, state: 'hover' }), num(1, { bg: bg, selected: true }), arrow('left', { bg: bg }), arrow('left', { bg: bg, state: 'hover' }), arrow('left', { bg: bg, disabled: true }), arrow('right', { bg: bg }), arrow('right', { bg: bg, state: 'hover' }), arrow('right', { bg: bg, disabled: true }), more('next', { bg: bg }).replace(' data-state="hover-next"', ''), more('next', { bg: bg, state: true }), more('previous', { bg: bg, state: true })].join('\n');
  }
  S.page('pagination', {
    title: 'Pagination',
    lead: 'Пагинация переключает страницы длинного списка. Когда страниц много, середина сворачивается в многоточие, а нужную страницу можно ввести числом.',
    sections: [
      { title: 'Виды', note: 'Мало страниц — все номера подряд. Много страниц — многоточие и поле «На страницу». Первый пример живой.',
        groups: [
          { label: 'Мало страниц', layout: 'start', html: pager(SIMPLE, { current: 1, attrs: ' data-pagination-live' }) },
          { label: 'Много страниц · default — первая страница', layout: 'start', html: pager(FIRST, { current: 1, select: true }) },
          { label: 'Много страниц · middle page', layout: 'start', html: pager(MIDDLE, { current: 97, select: true, first: false }) },
          { label: 'Много страниц · last page', layout: 'start', html: pager(LAST, { current: 100, select: true, first: false, last: true }) }
        ] },
      { title: 'Фон', note: 'background — на каком фоне стоит пагинация: от него зависят наведение, обводка выбранной страницы и цвет цифр.',
        groups: [
          { label: 'white', layout: 'start', html: pager(MIDDLE, { current: 97, first: false, select: true }) },
          { label: 'gray', surface: 'gray', layout: 'start', html: pager(MIDDLE, { current: 97, first: false, bg: 'gray', select: true }) },
          { label: 'red', layout: 'start', html: onRed(pager(MIDDLE, { current: 97, first: false, bg: 'red', select: true })) }
        ] },
      { title: 'Элементы', note: 'PaginationNumber: default · hover · selected. PaginationArrow: default · hover · disabled, влево и вправо. PaginationMore: default · hover next · hover previous — при наведении точки сменяются шевроном.',
        groups: [
          { label: 'background: default', html: parts('') },
          { label: 'background: gray', surface: 'gray', html: parts('gray') },
          { label: 'background: red', layout: 'start', html: onRed('<div style="display:flex;flex-wrap:wrap;gap:12px">\n' + parts('red') + '\n</div>') }
        ] },
      { title: 'Загрузка', groups: [{ label: 'shimmer', layout: 'start', html: '<div class="pagination" data-shimmer aria-busy="true" aria-label="Страницы загружаются">\n  <span></span><span></span><span></span>\n</div>' }] },
      { title: 'Breakpoint 360', note: 'На узком экране элементы стоят вплотную, номеров меньше, поле «На страницу» уходит на вторую строку.',
        groups: [
          { label: 'Мало страниц · много страниц: default · middle page · last page', layout: 'top', html: pager([1, 2, 3, 4, 5], { current: 1, mobile: true }) + '\n' + pager([1, 2, 3, '>', 100], { current: 1, mobile: true, select: true }) + '\n' + pager([1, '<', 97, 98, 99, '>', 100], { current: 97, mobile: true, select: true, first: false }) + '\n' + pager([1, '<', 98, 99, 100], { current: 100, mobile: true, select: true, first: false, last: true }) }
        ] }
    ],
    props: [
      ['data-background', 'gray · red', 'white', 'Фон, на котором стоит пагинация: меняет наведение, обводку выбранной страницы и цвет цифр; сам блок фон не красит'],
      ['data-breakpoint', '360', '768+', 'Узкий вид без сужения экрана; на экранах уже 768 включается сам'],
      ['data-shimmer', 'атрибут', '—', 'Заглушка на время загрузки: внутри три пустых span'],
      ['.pagination__pages', 'ul', '—', 'Ряд стрелок, номеров и многоточий'],
      ['.pagination__select-page', 'div', '—', 'Поле «На страницу» (SelectPage) — компонент ValueField шириной 90'],
      ['.pagination-number', 'button · a', '—', 'Номер страницы; aria-current="page" — выбранная'],
      ['.pagination-arrow', 'button', '—', 'Стрелка: data-side="left | right", disabled на первой и последней странице, нужен aria-label'],
      ['.pagination-more', 'button', '—', 'Многоточие: внутри точки и шеврон, data-direction="next | previous"; при наведении показывается шеврон'],
      ['data-state', 'hover · hover-next · hover-previous', '—', 'Только для витрины: показать наведение без мыши']
    ],
    init: function (root) {
      /* живой пример: выбор страницы номером и стрелками */
      var nav = root.querySelector('[data-pagination-live]'); if (!nav) return;
      nav.addEventListener('click', function (e) {
        var nums = [].slice.call(nav.querySelectorAll('.pagination-number')), cur = nums.indexOf(nav.querySelector('[aria-current="page"]'));
        var n = e.target.closest('.pagination-number'), a = e.target.closest('.pagination-arrow');
        var next = n ? nums.indexOf(n) : a ? cur + (a.getAttribute('data-side') === 'left' ? -1 : 1) : cur;
        if (next === cur || next < 0 || next >= nums.length) return;
        nums.forEach(function (b, i) { if (i === next) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
        nav.querySelector('[data-side="left"]').disabled = next === 0;
        nav.querySelector('[data-side="right"]').disabled = next === nums.length - 1;
      });
    }
  });
})(window.STAND);
