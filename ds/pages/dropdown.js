(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  /* Пункт Elements / Item: o.icon — With icon yes, o.only — With icon only, o.state — hover | active | disabled */
  function item(o) {
    o = o || {};
    var dis = o.state === 'disabled';
    var a = (o.only ? ' data-with-icon="only" aria-label="Пункт списка"' : '') + (o.state && !dis ? ' data-state="' + o.state + '"' : '') + (dis ? ' disabled' : '') + (o.state === 'active' ? ' aria-current="true"' : '');
    return '<button class="item" type="button" role="menuitem"' + a + '>' + (o.icon || o.only ? I('components') : '') + (o.only ? '' : '<span>' + (o.label || 'Пункт списка') + '</span>') + '</button>';
  }
  function list(n, o) {
    o = o || {};
    var rows = [];
    for (var i = 0; i < n; i++) rows.push('  ' + item({ icon: o.icon, state: o.active === i ? 'active' : '' }));
    return '<div class="dropdown" role="menu"' + (o.scroll ? ' data-scroll tabindex="0"' : '') + (o.attrs || '') + '>\n' + rows.join('\n') + '\n</div>';
  }
  var STATES = [['Passive', ''], ['Hover', 'hover'], ['Active', 'active'], ['Disabled', 'disabled']];
  function states(o) { return STATES.map(function (s) { var p = { state: s[1] }; Object.keys(o).forEach(function (k) { p[k] = o[k]; }); return item(p); }).join('\n'); }

  S.page('dropdown', {
    title: 'Dropdown',
    lead: 'Выпадающий список: белая панель с тенью и пунктами Elements / Item. Тот же пункт работает в навигации — из него собран сайдбар кабинета и сайдбар этого стенда.',
    sections: [
      { title: 'Drop down', note: 'Панель шириной 384 с полями 16. Пункты кладутся в неё как есть — без иконки или с иконкой.',
        groups: [
          { label: 'Scroll no · With icon no', surface: 'gray', layout: 'top', html: list(7) },
          { label: 'Scroll no · With icon yes', surface: 'gray', layout: 'top', html: list(7, { icon: true }) },
          { label: 'Scroll yes', note: 'Список выше 320 прокручивается, бегунок 4 × 48 стоит в правом поле.', surface: 'gray', layout: 'top', html: list(10, { scroll: true }) + '\n' + list(10, { scroll: true, icon: true }) },
          { label: 'Выбранный пункт', surface: 'gray', layout: 'top', html: list(4, { active: 1 }) + '\n' + list(4, { active: 1, icon: true }) },
          { label: 'Группы пунктов', note: 'Между группами ставится линия Elements / Divider.', surface: 'gray', layout: 'top', html: '<div class="dropdown" role="menu">\n  ' + item({ icon: true }) + '\n  ' + item({ icon: true }) + '\n  <hr class="divider">\n  ' + item({ icon: true }) + '\n</div>' }
        ] },
      { title: 'Elements / Item', note: 'Состояния пункта: Passive · Hover · Active · Disabled. Active — выбранный пункт списка или текущая страница в навигации.',
        groups: [
          { label: 'With icon no', layout: 'column', html: '<div style="width:384px">\n' + states({}) + '\n</div>' },
          { label: 'With icon yes', layout: 'column', html: '<div style="width:384px">\n' + states({ icon: true }) + '\n</div>' },
          { label: 'With icon only', note: 'Плитка 48 × 48 для свёрнутой навигации. Нужен aria-label.', html: states({ only: true }) },
          { label: 'Ссылка в навигации', note: 'Текущая страница отмечается aria-current="page", недоступный пункт — aria-disabled="true".', layout: 'column', html: '<nav style="width:260px" aria-label="Пример навигации">\n<a class="item" href="#dropdown" aria-current="page">' + I('components') + '<span>Текущий раздел</span></a>\n<a class="item" href="#dropdown">' + I('components') + '<span>Раздел</span></a>\n<a class="item" aria-disabled="true">' + I('components') + '<span>Скоро</span></a>\n</nav>' }
        ] },
      { title: 'Поведение', note: 'Панель открывается под кнопкой, закрывается выбором пункта, клавишей Esc и уходом фокуса.',
        groups: [
          { label: 'Открыть и выбрать', layout: 'start', html: '<div style="position:relative;height:300px" data-dd>\n' + h.btn('secondary', 'Выбрать пункт', { size: 'small' }).replace('<button', '<button data-dd-toggle aria-haspopup="menu" aria-expanded="false"') + '\n<div style="position:absolute;left:0;top:48px;z-index:2">' + list(4, { icon: true, attrs: ' hidden' }) + '</div>\n</div>' }
        ] }
    ],
    props: [
      ['.dropdown', 'панель', '—', 'Ширина 384, поля 16, радиус L, тень 0 8 28 / 10 %'],
      ['.dropdown · data-scroll', 'атрибут', '—', 'Высота не больше 320, вертикальная прокрутка, бегунок в правом поле'],
      ['.dropdown · hidden', 'атрибут', '—', 'Панель закрыта'],
      ['.item · .icon', 'иконка слева', '—', 'With icon yes: иконка 24 в ячейке 32, поля 8 / 16 / 8 / 12'],
      ['.item · data-with-icon', 'only', '—', 'Плитка 48 × 48 с одной иконкой'],
      ['.item · data-state', 'hover · active · disabled', 'passive', 'Состояние пункта; hover — только для витрины'],
      ['.item · aria-current', 'page · true', '—', 'Текущая страница или выбранный пункт — вид Active'],
      ['.item · disabled / aria-disabled', 'атрибут · true', '—', 'Недоступный пункт: кнопка — disabled, ссылка — aria-disabled'],
      ['.divider', 'hr', '—', 'Линия между группами пунктов']
    ],
    init: function (root) {
      var box = root.querySelector('[data-dd]'); if (!box) return;
      var btn = box.querySelector('[data-dd-toggle]'), menu = box.querySelector('.dropdown');
      function set(open) { menu.hidden = !open; btn.setAttribute('aria-expanded', String(open)); }
      btn.addEventListener('click', function () { set(menu.hidden); });
      menu.addEventListener('click', function (e) {
        var it = e.target.closest('.item'); if (!it) return;
        menu.querySelectorAll('.item').forEach(function (x) { x.removeAttribute('data-state'); x.removeAttribute('aria-current'); });
        it.setAttribute('data-state', 'active'); it.setAttribute('aria-current', 'true'); set(false); btn.focus();
      });
      box.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); btn.focus(); } });
      box.addEventListener('focusout', function (e) { if (e.relatedTarget && !box.contains(e.relatedTarget)) set(false); });
    }
  });
})(window.STAND);
