/* Общее для страниц витрины: регистрация страниц, иконки, разметка базовых компонентов.
   Страница: STAND.page(id, { title, lead, sections: [{ title, note, groups: [{ label, html, code, surface, layout, note }] }], props: [[атрибут, значения, по умолчанию, что делает]], init(root) })
   id — имя пункта сайдбара в нижнем регистре: accordion, multipleselect, navarrow, header… */
(function (S) {
  'use strict';
  var I = S.icon;
  S.PAGES = {};
  S.page = function (id, def) { S.PAGES[id] = def; };
  S.addIcons = function (map) { Object.keys(map).forEach(function (k) { if (!S.ICONS[k]) S.ICONS[k] = map[k]; }); };
  S.h = {};
  S.h.btn = function (type, label, o) {
    o = o || {};
    var a = ' data-type="' + type + '" data-size="' + (o.size || 'medium') + '"' + (o.state ? ' data-state="' + o.state + '"' : '') + (o.loading ? ' data-loading' : '') + (o.iconOnly ? ' data-icon-only aria-label="' + (o.aria || 'Действие') + '"' : '') + (o.disabled ? ' disabled' : '');
    return '<button class="btn" type="button"' + a + '>' + (o.icon || o.iconOnly ? I('components') : '') + (o.iconOnly ? '' : '<span>' + label + '</span>') + '</button>';
  };
  S.h.typeGroup = function (type) {
    return { label: type.charAt(0).toUpperCase() + type.slice(1), html: [S.h.btn(type, 'Обычная'), S.h.btn(type, 'Недоступна', { disabled: true }), S.h.btn(type, 'Загрузка', { loading: true }), S.h.btn(type, 'С иконкой', { icon: true }), S.h.btn(type, '', { iconOnly: true })].join('\n') };
  };
  S.h.tabs = function (theme, labels) {
    return '<div class="tabs" role="tablist"' + (theme ? ' data-color-theme="' + theme + '"' : '') + '>' + labels.map(function (l, i) { return '\n  <button class="tabs__tab" role="tab" aria-selected="' + (i === 0) + '">' + l + '</button>'; }).join('') + '\n</div>';
  };
  S.h.listData = function (o) {
    return '<div class="list-data"' + (o.bg ? ' data-background="' + o.bg + '"' : '') + (o.disabled ? ' data-state="disabled"' : '') + (o.link ? ' data-link' : '') + '>' +
      (o.icon ? '\n  <span class="list-data__icon">' + I(o.icon) + '</span>' : '') +
      '\n  <span class="list-data__text"><span class="list-data__title">' + o.title + '</span>' + (o.sub ? '<span class="list-data__subtitle">' + o.sub + '</span>' : '') + '</span>' +
      (o.value ? '\n  <span class="list-data__value">' + o.value + '</span>' : '') + '\n</div>';
  };
})(window.STAND);
