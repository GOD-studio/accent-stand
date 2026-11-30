(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.addIcons({ 'bolt': 'M13 3v7h6l-8 11v-7h-6l8 -11z' });
  var BADGE = {
    promo: '<span class="promo-badge" data-color="red">Промо</span>',
    counter: '<span class="counter-badge" data-type="limitedcount" data-theme="red" data-is-adaptive><span>0/0</span>' + I('bolt') + '</span>',
    notification: '<span class="notification-badge" data-size="big">0</span>'
  };
  var ARROW = '<span class="row__arrow">' + I('chevron-right') + '</span>';
  /* o: attr default | badge | value | switch | button · size big · icon simple | colored · bg stroke | gray | white
        subtitle, arrow (false — выключить) · valueSub · badge promo | counter | notification · shimmer */
  function row(o) {
    o = o || {};
    var a = (o.size ? ' data-size="' + o.size + '"' : '') + (o.icon ? ' data-with-icon="' + o.icon + '"' : '') + (o.bg ? ' data-background="' + o.bg + '"' : '');
    if (o.shimmer) return '<div class="row"' + a + ' data-shimmer aria-busy="true"></div>';
    var attr = o.attr || 'default', arrow = o.arrow === false ? '' : ARROW, right = '', tag = 'a', link = ' href="#row"';
    if (attr === 'default') right = arrow ? '\n  ' + arrow : '';
    if (attr === 'badge') right = '\n  <span class="row__right">' + BADGE[o.badge || 'promo'] + arrow + '</span>';
    if (attr === 'value') right = '\n  <span class="row__right"><span class="row__value">0 000 ₽' + (o.valueSub ? '<small>Подзаголовок строки</small>' : '') + '</span>' + arrow + '</span>';
    if (attr === 'switch') { tag = 'div'; link = ''; right = '\n  <label class="switcher" data-text-size="medium"><input type="checkbox" aria-label="Заголовок строки"><span class="switcher__body"></span></label>'; }
    if (attr === 'button') { tag = 'div'; link = ''; right = '\n  ' + h.btn('ghost', 'Изменить', { size: 'small' }); }
    return '<' + tag + ' class="row"' + link + a + '>' + (o.icon ? '\n  <span class="row__icon">' + I('components') + '</span>' : '') +
      '\n  <span class="row__text"><span class="row__title">Заголовок строки</span>' + (o.subtitle === false ? '' : '<span class="row__subtitle">Подзаголовок строки</span>') + '</span>' + right + '\n</' + tag + '>';
  }
  /* колонка примеров шириной варианта в Figma: 1280+ — 550, 768 — 326, 360 — 328 */
  var W = { 'tablet-768': 326, mobile: 328 };
  function col(rows, platform) { return '<div style="display:flex;flex-direction:column;gap:12px;width:' + (W[platform] || 550) + 'px;max-width:100%"' + (platform ? ' data-platform="' + platform + '"' : '') + '>\n' + rows.join('\n') + '\n</div>'; }
  function ex(label, list, extra) { var g = { label: label, layout: 'start', html: col(list.map(row)), code: row(list[0]) }; if (extra) Object.keys(extra).forEach(function (k) { g[k] = extra[k]; }); return g; }
  function group(size, bg, platform) {
    var r = row({ attr: 'value', icon: 'simple', bg: bg, size: size });
    return '<div class="row-group"' + (size ? ' data-size="' + size + '"' : '') + (platform ? ' data-platform="' + platform + '"' : '') + ' style="width:' + (W[platform] || 550) + 'px;max-width:100%">\n' + [r, r, r].join('\n') + '\n</div>';
  }
  S.page('row', {
    title: 'Row', lead: 'Строка для перехода между экранами и вызова функций: в теле экрана или в списке. Справа — стрелка, значение, бейдж, переключатель или кнопка. Между строками оставляют 12.',
    sections: [
      { title: 'Attribute', note: 'Что стоит справа: стрелка для перехода, бейдж, значение, переключатель настройки или кнопка действия.', groups: [
        ex('default — переход на другой экран', [{}]),
        ex('badge', [{ attr: 'badge' }]),
        ex('value', [{ attr: 'value' }]),
        ex('switch/selector', [{ attr: 'switch' }]),
        ex('button', [{ attr: 'button' }])
      ] },
      { title: 'Иконка', note: 'with icon: no · simple icon — серая плашка · colored icon — цветная.', groups: [
        ex('simple icon · colored icon', [{ icon: 'simple' }, { icon: 'colored' }, { icon: 'colored', attr: 'value' }])
      ] },
      { title: 'Подложка', note: 'backgroundView. Тень — на белом фоне, серая — чтобы снизить акцент, обводка — только на белом. Тень на сером не используют.', groups: [
        ex('shadow', [{ icon: 'simple' }]),
        ex('stroke', [{ icon: 'simple', bg: 'stroke' }]),
        ex('gray', [{ icon: 'simple', bg: 'gray' }]),
        ex('white — на сером фоне', [{ icon: 'simple', bg: 'white' }], { surface: 'gray' })
      ] },
      { title: 'Размер', note: 'Size big отличается полями, плашкой иконки и стилем заголовка и значения.', groups: [
        ex('small', [{}, { icon: 'simple', attr: 'value' }]),
        ex('big', [{ size: 'big' }, { size: 'big', icon: 'simple', attr: 'value' }, { size: 'big', attr: 'button' }])
      ] },
      { title: 'Состав', groups: [
        ex('Subtitle выключен', [{ subtitle: false }, { subtitle: false, icon: 'simple', attr: 'value' }]),
        ex('Arrow выключен', [{ arrow: false }, { arrow: false, attr: 'value' }]),
        ex('Value Subtitle — подпись под значением', [{ attr: 'value', valueSub: true }]),
        ex('Бейдж: PromoBadge · CounterBadge · NotificationBadge', [{ attr: 'badge' }, { attr: 'badge', badge: 'counter' }, { attr: 'badge', badge: 'notification' }])
      ] },
      { title: 'Загрузка', groups: [
        ex('Shimmer · small и big', [{ shimmer: true }, { shimmer: true, size: 'big' }])
      ] },
      { title: 'Платформа', note: 'Поля, плашка иконки, стрелка и подзаголовок меняются по ширине экрана: 1024 и шире, 768, 360. data-platform задаёт вид явно. Size big на 360 нет.', groups: [
        { label: '768 · small и big', layout: 'start', html: col([row({}), row({ icon: 'simple', attr: 'value' }), row({ size: 'big', icon: 'simple' }), row({ size: 'big', attr: 'button' })], 'tablet-768'), code: '<div data-platform="tablet-768">\n' + row({}) + '\n</div>' },
        { label: '360 · small', layout: 'start', html: col([row({}), row({ icon: 'simple' }), row({ icon: 'colored', attr: 'value' }), row({ attr: 'button' }), row({ shimmer: true })], 'mobile'), code: '<div data-platform="mobile">\n' + row({}) + '\n</div>' }
      ] },
      { title: 'Row Group', note: 'Группа держит зазор между строками: 12 у small и 16 у big.', groups: [
        { label: 'Small', layout: 'start', html: group('', 'gray'), code: '<div class="row-group">\n' + row({ attr: 'value', icon: 'simple', bg: 'gray' }) + '\n</div>' },
        { label: 'Big', layout: 'start', html: group('big', 'gray'), code: '<div class="row-group" data-size="big">\n' + row({ attr: 'value', icon: 'simple', bg: 'gray', size: 'big' }) + '\n</div>' },
        { label: '360 · Small', layout: 'start', html: group('', 'gray', 'mobile'), code: '<div class="row-group" data-platform="mobile">\n' + row({ attr: 'value', icon: 'simple', bg: 'gray' }) + '\n</div>' }
      ] }
    ],
    props: [
      ['data-size', 'small · big', 'small', 'Поля, плашка иконки, стиль заголовка и значения'],
      ['data-with-icon', 'simple · colored', 'нет иконки', 'Цвет плашки под иконкой <code>.row__icon</code>'],
      ['data-background', 'shadow · stroke · gray · white', 'shadow', 'Подложка строки (backgroundView)'],
      ['data-platform', 'tablet-768 · mobile', 'по ширине экрана', 'Вид для 768 и 360 явно'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон загрузки, содержимое скрыто'],
      ['.row__right', 'бейдж · значение + стрелка', '—', 'Атрибут справа: badge и value; переключатель и кнопка ставятся без обёртки и без стрелки'],
      ['.row__value small', 'текст', '—', 'Подпись под значением (Value Subtitle)'],
      ['.row__arrow', 'иконка', '—', 'Стрелка перехода (Arrow)'],
      ['.row-group', 'обёртка', '—', 'Колонка строк с зазором 12 · 16']
    ]
  });
})(window.STAND);
