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
    var a = ' data-type="' + type + '" data-size="' + (o.size || 'medium') + '"' + (o.state ? ' data-state="' + o.state + '"' : '') + (o.loading ? ' data-loading' : '') + (o.shimmer ? ' data-shimmer aria-hidden="true"' : '') + (o.iconOnly ? ' data-icon-only aria-label="' + (o.aria || 'Действие') + '"' : '') + (o.disabled ? ' disabled' : '');
    return '<button class="btn" type="button"' + a + '>' + (o.icon || o.iconOnly ? I('components') : '') + (o.iconOnly ? '' : '<span>' + label + '</span>') + '</button>';
  };
  S.h.typeGroup = function (type) {
    return { label: type.charAt(0).toUpperCase() + type.slice(1), html: [S.h.btn(type, 'Обычная'), S.h.btn(type, 'Недоступна', { disabled: true }), S.h.btn(type, 'Загрузка', { loading: true }), S.h.btn(type, 'С иконкой', { icon: true }), S.h.btn(type, '', { iconOnly: true })].join('\n') };
  };
  /* tabs(theme, labels, opts): opts.size 'large' · autoWidth false · platform 'mobile' · icon — иконка в каждой вкладке · counter, bubble — у первой неактивной · attrs — строка атрибутов */
  S.h.tabs = function (theme, labels, o) {
    o = o || {};
    var a = (theme ? ' data-color-theme="' + theme + '"' : '') + (o.size ? ' data-size="' + o.size + '"' : '') + (o.autoWidth === false ? ' data-auto-width="no"' : '') + (o.platform ? ' data-platform="' + o.platform + '"' : '') + (o.attrs || '');
    return '<div class="tabs" role="tablist"' + a + '>' + labels.map(function (l, i) {
      return '\n  <button class="tabs__tab" role="tab" aria-selected="' + (i === 0) + '">' + (o.icon ? I(o.icon) : '') + l + (o.counter && i === 1 ? '<span class="tabs__counter">' + o.counter + '</span>' : '') + (o.bubble && i === 1 ? '<span class="notification-badge" role="status" aria-label="Есть новое"></span>' : '') + '</button>';
    }).join('') + (o.after || '') + '\n</div>';
  };
  /* listData(o): bg 'gray' | 'white' · icon — имя иконки · iconType 'colored-icon' · before — готовая разметка слева (аватар) · title, sub · value — строка или разметка, valueSub — подпись значения, valueType · disabled, link, shimmer */
  S.h.listData = function (o) {
    var value = o.value ? (o.valueSub ? '<span>' + o.value + '</span><span class="list-data__value-subtitle">' + o.valueSub + '</span>' : o.value) : '';
    return '<div class="list-data"' + (o.bg ? ' data-background="' + o.bg + '"' : '') + (o.iconType ? ' data-icon-type="' + o.iconType + '"' : '') + (o.disabled ? ' data-state="disabled"' : '') + (o.link ? ' data-link' : '') + (o.shimmer ? ' data-shimmer aria-hidden="true"' : '') + '>' +
      (o.before ? '\n  ' + o.before : '') + (o.icon ? '\n  <span class="list-data__icon">' + I(o.icon) + '</span>' : '') +
      '\n  <span class="list-data__text"><span class="list-data__title">' + o.title + '</span>' + (o.sub ? '<span class="list-data__subtitle">' + o.sub + '</span>' : '') + '</span>' +
      (value ? '\n  <span class="list-data__value"' + (o.valueType ? ' data-value-type="' + o.valueType + '"' : '') + '>' + value + '</span>' : '') + '\n</div>';
  };
})(window.STAND);
