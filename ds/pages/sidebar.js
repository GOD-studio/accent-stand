(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({
    'chevron-left': 'M15 6L9 12L15 18',
    'chart-line': 'M4 19H20M4 15L8 9L12 11L16 6L20 10',
    'file-invoice': 'M14 3V7C14 7.265 14.105 7.52 14.293 7.707C14.48 7.895 14.735 8 15 8H19M19 8L14 3H7C6.47 3 5.961 3.211 5.586 3.586C5.211 3.961 5 4.47 5 5V19C5 19.53 5.211 20.039 5.586 20.414C5.961 20.789 6.47 21 7 21H17C17.53 21 18.039 20.789 18.414 20.414C18.789 20.039 19 19.53 19 19V8ZM9 7H10M9 13H15M13 17H15',
    'message': 'M8 9H16M8 13H14M18 4C18.796 4 19.559 4.316 20.121 4.879C20.684 5.441 21 6.204 21 7V15C21 15.796 20.684 16.559 20.121 17.121C19.559 17.684 18.796 18 18 18H13L8 21V18H6C5.204 18 4.441 17.684 3.879 17.121C3.316 16.559 3 15.796 3 15V7C3 6.204 3.316 5.441 3.879 4.879C4.441 4.316 5.204 4 6 4H18Z',
    'folder': 'M5 4H9L12 7H19C19.53 7 20.039 7.211 20.414 7.586C20.789 7.961 21 8.47 21 9V17C21 17.53 20.789 18.039 20.414 18.414C20.039 18.789 19.53 19 19 19H5C4.47 19 3.961 18.789 3.586 18.414C3.211 18.039 3 17.53 3 17V6C3 5.47 3.211 4.961 3.586 4.586C3.961 4.211 4.47 4 5 4Z',
    'report': 'M8 5H6C5.47 5 4.961 5.211 4.586 5.586C4.211 5.961 4 6.47 4 7V19C4 19.53 4.211 20.039 4.586 20.414C4.961 20.789 5.47 21 6 21H11.697M8 5C8 4.47 8.211 3.961 8.586 3.586C8.961 3.211 9.47 3 10 3H12C12.53 3 13.039 3.211 13.414 3.586C13.789 3.961 14 4.47 14 5M8 5C8 5.53 8.211 6.039 8.586 6.414C8.961 6.789 9.47 7 10 7H12C12.53 7 13.039 6.789 13.414 6.414C13.789 6.039 14 5.53 14 5M18 14V18H22M22 18C22 19.061 21.579 20.078 20.828 20.828C20.078 21.579 19.061 22 18 22C16.939 22 15.922 21.579 15.172 20.828C14.421 20.078 14 19.061 14 18C14 16.939 14.421 15.922 15.172 15.172C15.922 14.421 16.939 14 18 14C19.061 14 20.078 14.421 20.828 15.172C21.579 15.922 22 16.939 22 18ZM18 11V7C18 6.47 17.789 5.961 17.414 5.586C17.039 5.211 16.53 5 16 5H14M8 11H12M8 15H11',
    'help-circle': 'M12 16V16.01M12 13C12.45 13.001 12.887 12.851 13.241 12.573C13.595 12.296 13.844 11.907 13.95 11.47C14.056 11.033 14.011 10.573 13.823 10.164C13.635 9.755 13.315 9.422 12.914 9.218C12.516 9.014 12.061 8.951 11.623 9.039C11.185 9.126 10.789 9.36 10.5 9.701M3 12C3 13.182 3.233 14.352 3.685 15.444C4.137 16.536 4.8 17.528 5.636 18.364C6.472 19.2 7.464 19.863 8.556 20.315C9.648 20.767 10.818 21 12 21C13.182 21 14.352 20.767 15.444 20.315C16.536 19.863 17.528 19.2 18.364 18.364C19.2 17.528 19.863 16.536 20.315 15.444C20.767 14.352 21 13.182 21 12C21 9.613 20.052 7.324 18.364 5.636C16.676 3.948 14.387 3 12 3C9.613 3 7.324 3.948 5.636 5.636C3.948 7.324 3 9.613 3 12Z'
  });
  /* пункты слота Items: [иконка, подпись] или строка — подпись группы */
  var ITEMS = [['home', 'Главная'], ['chart-line', 'Динамика'], 'Сервисы', ['file-invoice', 'Заявки'], ['message', 'Запрос менеджеру'], ['folder', 'Документы'], ['report', 'Отчёты'], 'Управление', ['help-circle', 'Помощь']];
  var EVENTS = [['9', 'окт', 'Выплата — АКЦЕНТ 5', '1 271,00 ₽'], ['16', 'окт', 'Выплата — АКЦЕНТ 4', '399,00 ₽'], ['16', 'окт', 'Вебинар', 'Рынок недвижимости']];
  function sidebar(collapsed) {
    var items = ITEMS.map(function (it, i) {
      if (typeof it === 'string') return '    <span class="sidebar__group">' + it + '</span>';
      return '    <a class="item" href="#sidebar" aria-label="' + it[1] + '"' + (i === 0 ? ' aria-current="page"' : '') + (collapsed ? ' data-with-icon="only"' : '') + '>' + I(it[0]) + '<span>' + it[1] + '</span></a>';
    }).join('\n');
    var events = EVENTS.map(function (e) {
      return '      <div class="sidebar__event"><span class="sidebar__event-date"><span class="sidebar__event-day">' + e[0] + '</span><span class="sidebar__event-month">' + e[1] + '</span></span><span class="sidebar__event-text"><span class="sidebar__event-title">' + e[2] + '</span><span class="sidebar__event-subtitle">' + e[3] + '</span></span></div>';
    }).join('\n');
    return '<aside class="sidebar" data-state="' + (collapsed ? 'collapsed' : 'open') + '" aria-label="Боковое меню">\n' +
      '  <div class="sidebar__header"><a class="sidebar__logo" href="#sidebar" aria-label="ACCENT">' + S.LOGO + '</a></div>\n' +
      '  <nav class="sidebar__items" aria-label="Разделы">\n' + items + '\n  </nav>\n' +
      '  <button class="nav-arrow sidebar__collapse" type="button" data-theme="gray" data-size="small" data-direction="' + (collapsed ? 'right' : 'left') + '" aria-expanded="' + !collapsed + '" aria-label="' + (collapsed ? 'Развернуть меню' : 'Свернуть меню') + '">' + I(collapsed ? 'chevron-right' : 'chevron-left') + '</button>\n' +
      '  <div class="sidebar__calendar">\n    <div class="sidebar__widget">\n      <span class="sidebar__widget-title">Календарь инвестора</span>\n' + events + '\n    </div>\n  </div>\n</aside>';
  }
  /* в коде примера логотип заменён комментарием, как иконки */
  function code(collapsed) { return sidebar(collapsed).replace(S.LOGO, '<!-- логотип ACCENT, svg 118 × 24 -->'); }
  /* высота экрана из макета — 900; у самого блока высота по родителю */
  function screen(html) { return '<div style="height:900px;display:flex">\n' + html + '\n</div>'; }
  S.page('sidebar', {
    title: 'Sidebar',
    lead: 'Боковая навигация кабинета: логотип, разделы с группами и виджет ближайших событий. Сворачивается до полосы иконок. В сетку контента не входит.',
    sections: [
      { title: 'State', note: 'Open — 260, Collapsed — 72. Кнопка на правой границе переключает состояние — в примерах она работает.',
        groups: [
          { label: 'Open · Collapsed', layout: 'top', html: '<div style="display:flex;gap:56px">\n' + screen(sidebar(false)) + '\n' + screen(sidebar(true)) + '\n</div>', code: code(false) }
        ] }
    ],
    props: [
      ['data-state', 'open · collapsed', 'open', 'Ширина 260 или 72; в collapsed скрыты подписи групп и текст событий, логотип — только знак'],
      ['.sidebar__items', 'слот', '—', 'Пункты <code>.item</code> и подписи групп <code>.sidebar__group</code>'],
      ['.item · aria-current', 'page', '—', 'Текущий раздел'],
      ['.item · data-with-icon', 'only', '—', 'Пункт только с иконкой — в collapsed; подпись скрыта, имя пункта — в aria-label'],
      ['.sidebar__collapse', 'часть', '—', 'Кнопка сворачивания: <code>.nav-arrow</code> gray small, нужны aria-label и aria-expanded'],
      ['.sidebar__calendar', 'слот', '—', 'Виджет событий <code>.sidebar__widget</code>: дата, название, подпись']
    ],
    init: function (root) {
      root.querySelectorAll('.sidebar').forEach(function (bar) {
        bar.addEventListener('click', function (e) {
          var btn = e.target.closest('.sidebar__collapse'); if (!btn) return;
          var collapse = bar.getAttribute('data-state') !== 'collapsed';
          bar.setAttribute('data-state', collapse ? 'collapsed' : 'open');
          bar.querySelectorAll('.item').forEach(function (it) { if (collapse) it.setAttribute('data-with-icon', 'only'); else it.removeAttribute('data-with-icon'); });
          btn.setAttribute('data-direction', collapse ? 'right' : 'left');
          btn.setAttribute('aria-expanded', String(!collapse));
          btn.setAttribute('aria-label', collapse ? 'Развернуть меню' : 'Свернуть меню');
          btn.innerHTML = I(collapse ? 'chevron-right' : 'chevron-left');
        });
      });
    }
  });
})(window.STAND);
