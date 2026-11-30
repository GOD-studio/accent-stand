(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'user': 'M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2M8 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0' });
  var INNER = { pic: '<img src="../assets/placeholder.png?v=2" alt="">', placeholder: I('user'), serviceicon: I('components') };
  /* кружок: type pic | placeholder | serviceicon | more; extra — бейдж уведомления внутри кружка */
  function item(type, extra) {
    if (type === 'more') return '<span class="stack__item" data-type="morecount">+2</span>';
    return '<span class="stack__item"' + (type === 'serviceicon' ? ' data-type="serviceicon"' : '') + '>' + INNER[type] + (extra || '') + '</span>';
  }
  function attrs(o) { return (o.size ? ' data-size="' + o.size + '"' : '') + (o.theme ? ' data-theme="' + o.theme + '"' : '') + (o.platform ? ' data-platform="' + o.platform + '"' : ''); }
  /* o: type · size · theme · platform · more (false — без счётчика) */
  function stack(o) {
    var it = item(o.type || 'pic');
    return '<span class="stack" role="group" aria-label="Название группы"' + attrs(o) + '>\n  ' + [it, it, it].concat(o.more === false ? [] : [item('more')]).join('\n  ') + '\n</span>';
  }
  /* один кружок с бейджем: .Elements / Stack Item, Show NotificationBadge. Кружок 24 — точка, 32 и 40 — число */
  function badged(type, o) {
    var b = '<span class="notification-badge" data-theme="black"' + (o.dot ? ' role="status" aria-label="Есть новое"></span>' : ' data-size="medium">0</span>');
    return '<span class="stack"' + attrs(o) + '>\n  ' + item(type, b) + '\n</span>';
  }
  var TYPES = ['pic', 'placeholder', 'serviceicon'];
  function row(o) { return TYPES.map(function (t) { return stack({ type: t, size: o.size, theme: o.theme, platform: o.platform }); }).join('\n'); }
  function badgedRow(o) { return TYPES.map(function (t) { return badged(t, o); }).join('\n'); }
  S.page('stack', {
    title: 'Stack', lead: 'Ряд кружков внахлёст со счётчиком «+N»: участники, подключённые сервисы, вложения. Показывает первые три элемента, остальные сворачивает в число.',
    sections: [
      { title: 'Типы', note: 'Avatar (Pic) — картинка, Avatar (Placeholder) — иконка человека, ServiceIcon — иконка сервиса.', groups: [
        { label: 'Avatar (Pic) · Avatar (Placeholder) · ServiceIcon', html: row({}) },
        { label: 'Без счётчика — MoreCounter выключен', html: TYPES.map(function (t) { return stack({ type: t, more: false }); }).join('\n') }
      ] },
      { title: 'Размеры и платформа', note: 'На 768+ кружок 32 (small) и 40 (medium), на Mobile — 24 и 32. Размер переключается сам по ширине экрана; data-platform="mobile" задаёт мобильный вид явно.', groups: [
        { label: '768+ · small', html: row({}) },
        { label: '768+ · medium', html: row({ size: 'medium' }) },
        { label: 'Mobile · small', html: row({ platform: 'mobile' }) },
        { label: 'Mobile · medium', html: row({ platform: 'mobile', size: 'medium' }) }
      ] },
      { title: 'Тема', note: 'Обводка кружка повторяет цвет фона под стеком, счётчик контрастен к нему.', groups: [
        { label: 'onWhite — на белом', html: row({ size: 'medium' }) },
        { label: 'onGray — на сером', surface: 'gray', html: row({ size: 'medium', theme: 'ongray' }) },
        { label: 'onColor — на цветном', surface: 'dark', html: row({ size: 'medium', theme: 'oncolor' }) }
      ] },
      { title: 'Элемент с бейджем', note: 'Stack Item с NotificationBadge в левом нижнем углу: у кружка 24 — точка, у 32 и 40 — число. В самом стеке бейджи выключены.', groups: [
        { label: 'Small 24 · Medium 32 · Large 40', html: [badgedRow({ platform: 'mobile', dot: true }), badgedRow({}), badgedRow({ size: 'medium' })].join('\n'), code: badged('pic', {}) }
      ] }
    ],
    props: [
      ['data-size', 'small · medium', 'small', 'Размер кружка: 768+ — 32 · 40, Mobile — 24 · 32'],
      ['data-theme', 'onwhite · ongray · oncolor', 'onwhite', 'Фон под стеком: цвет обводки кружков и счётчика'],
      ['data-platform', 'mobile', 'по ширине экрана', 'Мобильный вид явно; без атрибута включается на экранах уже 768'],
      ['.stack__item', 'img · иконка', '—', 'Кружок: картинка или иконка человека'],
      ['.stack__item[data-type]', 'serviceicon · morecount', '—', 'Иконка сервиса · счётчик «+N» последним элементом'],
      ['.stack__item > .notification-badge', 'бейдж', '—', 'Бейдж уведомления в левом нижнем углу кружка']
    ]
  });
})(window.STAND);
