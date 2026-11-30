(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'chevron-left': 'M15 6l-6 6l6 6' });
  var MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  var DOW = '<div class="calendar__days-of-week" aria-hidden="true"><span>Пн</span><span>Вт</span><span>Ср</span><span>Чт</span><span>Пт</span><span>Сб</span><span>Вс</span></div>';
  function day(n, state) {
    var a = state === 'disabled' ? ' disabled' : state === 'active' ? ' aria-pressed="true"' : state ? ' data-state="' + state + '"' : '';
    return '<button class="calendar__day" type="button"' + a + '>' + n + '</button>';
  }
  function week(cells, small) { return '<div class="calendar__week"' + (small ? ' data-size="small"' : '') + '>' + cells.join('') + '</div>'; }
  /* недели месяца с понедельника; marks — состояния по числам: { 9: 'start', 10: 'between' } */
  function weeks(y, m, small, marks) {
    marks = marks || {};
    var shift = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate(), prev = new Date(y, m, 0).getDate(), cells = [], i, k = 1, rows = [];
    for (i = 0; i < shift; i++) cells.push(day(prev - shift + 1 + i, 'disabled'));
    for (i = 1; i <= days; i++) cells.push(day(i, marks[i]));
    while (cells.length % 7) cells.push(day(k++, 'disabled'));
    for (i = 0; i < cells.length; i += 7) rows.push('\n      ' + week(cells.slice(i, i + 7), small));
    return '<div class="calendar__weeks">' + rows.join('') + '\n    </div>';
  }
  function title(y, m) { return MONTHS[m] + ' ' + y; }
  function classicPane(y, m, marks) {
    return '<div class="calendar__pane">\n    <div class="calendar__header"><button class="calendar__nav" type="button" data-calendar-nav="-1" aria-label="Предыдущий месяц">' + I('chevron-left') + '</button><p class="calendar__month" aria-live="polite">' + title(y, m) + '</p><button class="calendar__nav" type="button" data-calendar-nav="1" aria-label="Следующий месяц">' + I('chevron-right') + '</button></div>\n    ' + DOW + '\n    <hr class="divider">\n    ' + weeks(y, m, true, marks) + '\n  </div>';
  }
  function modernPane(y, m, marks) { return '<div class="calendar__pane">\n    <p class="calendar__month">' + title(y, m) + '</p>\n    ' + DOW + '\n    ' + weeks(y, m, false, marks) + '\n  </div>'; }
  var RANGE = { 9: 'start', 10: 'between', 11: 'between', 12: 'between', 13: 'between', 14: 'between', 15: 'between', 16: 'between', 17: 'between', 18: 'end' }, WITH_HOVER = { 24: 'hover' };
  Object.keys(RANGE).forEach(function (k) { WITH_HOVER[k] = RANGE[k]; });
  function classic(marks, attrs) { return '<div class="calendar"' + (attrs || '') + '>\n  ' + classicPane(2026, 11, marks) + '\n</div>'; }
  function modern(marks) { return '<div class="calendar" data-type="modern">\n  ' + modernPane(2026, 11, marks) + '\n</div>'; }
  var STATES = ['', 'hover', 'active', 'start', 'between', 'end', 'disabled'];
  function stateWeek(small) { return '<div style="width:280px">\n  ' + week(STATES.map(function (s, i) { return day(i + 1, s); }), small) + '\n</div>'; }
  S.page('calendar', {
    title: 'Calendar',
    lead: 'Календарь для выбора даты или периода. Classic листается стрелками, Modern — прокруткой месяцев. Дни вне доступного диапазона недоступны.',
    sections: [
      { title: 'Типы', note: 'Classic — компактный, дни 32 по высоте. Modern — крупные дни 38, месяцы идут друг под другом.',
        groups: [
          { label: 'Classic · Modern — выбран период', surface: 'gray', layout: 'top', html: classic(WITH_HOVER) + '\n' + modern(RANGE) },
          { label: 'Classic · Modern — выбрана одна дата', surface: 'gray', layout: 'top', html: classic({ 9: 'active' }) + '\n' + modern({ 9: 'active' }) },
          { label: 'Classic · Modern — даты не выбраны', surface: 'gray', layout: 'top', html: classic() + '\n' + modern() }
        ] },
      { title: 'Modern с прокруткой', note: 'Show Scroll: высота окна — один месяц, остальные месяцы прокручиваются. Полоса прокрутки — компонент ScrollBar.',
        groups: [
          { label: 'Show Scroll = Yes', surface: 'gray', layout: 'start', html: '<div class="calendar scroll-bar" data-type="modern" data-show-scroll tabindex="0" role="group" aria-label="Календарь">\n  ' + modernPane(2026, 11) + '\n  ' + modernPane(2027, 0) + '\n  ' + modernPane(2027, 1) + '\n</div>' }
        ] },
      { title: 'Элементы', note: 'Неделя — семь дней в ряд. Состояния дня: regular · hover · active · start · between · end · disabled.',
        groups: [
          { label: 'Week · Size regular (Day)', layout: 'start', html: stateWeek(false) },
          { label: 'Week · Size small (Day Small)', layout: 'start', html: stateWeek(true) },
          { label: 'Month · DaysOfWeek', layout: 'start', html: '<div style="width:280px">\n  <p class="calendar__month">Декабрь 2026</p>\n</div>\n<div style="width:280px">\n  ' + DOW + '\n</div>' }
        ] },
      { title: 'В работе', note: 'Живой пример: первый щелчок выбирает дату, второй — конец периода, третий начинает выбор заново. Стрелки листают месяцы.',
        groups: [{ label: 'Classic — выбор даты и периода', surface: 'gray', layout: 'start', html: classic({ 9: 'active' }, ' data-calendar-live') }] }
    ],
    props: [
      ['data-type', 'modern', 'classic', 'Classic — со стрелками и разделителем, ширина 280; Modern — без стрелок, ширина 336'],
      ['data-show-scroll', 'атрибут', '—', 'Modern: окно высотой в один месяц с прокруткой; на тот же блок ставится класс .scroll-bar'],
      ['.calendar__pane', 'div', '—', 'Один месяц: заголовок, дни недели, недели'],
      ['.calendar__header · __nav · __month', 'div · button · p', '—', 'Заголовок месяца; в Classic — со стрелками «предыдущий / следующий месяц» (нужен aria-label)'],
      ['.calendar__days-of-week', 'div', '—', 'Ряд «Пн … Вс»'],
      ['.calendar__week', 'div', '—', 'Неделя; data-size="small" — дни Small (Classic)'],
      ['.calendar__day', 'button', '—', 'День: aria-pressed="true" — выбран; data-state="start | between | end" — период; disabled — недоступен'],
      ['data-state', 'hover · active', '—', 'Только для витрины: показать состояние дня без наведения и выбора']
    ],
    init: function (root) {
      var cal = root.querySelector('[data-calendar-live]'); if (!cal) return;
      var y = 2026, m = 11, a = null, b = null;
      function paint() {
        var days = [].slice.call(cal.querySelectorAll('.calendar__day:not(:disabled)')), s = b === null ? a : Math.min(a, b), e = b === null ? a : Math.max(a, b);
        days.forEach(function (d, i) {
          d.removeAttribute('data-state'); d.removeAttribute('aria-pressed');
          if (s === null) return;
          if (s === e) { if (i === s) d.setAttribute('aria-pressed', 'true'); }
          else if (i === s) d.setAttribute('data-state', 'start'); else if (i === e) d.setAttribute('data-state', 'end'); else if (i > s && i < e) d.setAttribute('data-state', 'between');
        });
      }
      cal.addEventListener('click', function (e) {
        var nav = e.target.closest('[data-calendar-nav]'), d = e.target.closest('.calendar__day');
        if (nav) { m += Number(nav.getAttribute('data-calendar-nav')); if (m < 0) { m = 11; y -= 1; } if (m > 11) { m = 0; y += 1; } a = b = null; cal.innerHTML = classicPane(y, m); return; }
        if (!d || d.disabled) return;
        var i = [].slice.call(cal.querySelectorAll('.calendar__day:not(:disabled)')).indexOf(d);
        if (a === null || b !== null) { a = i; b = null; } else b = i;
        paint();
      });
      a = 8; /* в разметке выбрано 9-е число */
    }
  });
})(window.STAND);
