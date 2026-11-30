(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  /* o: size 'medium' · left — подпись слева на всю ширину · checked, disabled · state hovered | loader | waiting · theme 'on-gray' · label false — без подписи · shimmer */
  function sw(o) {
    o = o || {};
    var a = (o.size ? ' data-text-size="' + o.size + '"' : '') + (o.left ? ' data-text-position="left"' : '') + (o.theme ? ' data-theme="' + o.theme + '"' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + (o.shimmer ? ' data-shimmer aria-hidden="true"' : '');
    var busy = o.state === 'loader' || o.state === 'waiting';
    var input = '<input type="checkbox"' + (o.label === false ? ' aria-label="Название настройки"' : '') + (o.checked ? ' checked' : '') + (o.disabled || o.shimmer ? ' disabled' : '') + (busy ? ' aria-busy="true"' : '') + '><span class="switcher__body"></span>';
    var text = o.label === false ? '' : '<span>Подпись переключателя</span>';
    return '<label class="switcher"' + a + '>' + (o.left ? text + input : input + text) + '</label>';
  }
  function pair(o) { var on = { checked: true }; Object.keys(o).forEach(function (k) { on[k] = o[k]; }); return sw(o) + '\n' + sw(on); }
  function box(html) { return '<div style="width:298px;max-width:100%">\n' + html + '\n</div>'; }

  S.page('switcher', {
    title: 'Switcher',
    lead: 'Переключатель «включено / выключено» с подписью. Значение сохраняется сразу, без кнопки подтверждения.',
    sections: [
      { title: 'Размер и положение подписи', groups: [
        { label: 'textSize medium · подпись справа', html: pair({ size: 'medium' }) },
        { label: 'textSize small · подпись справа', html: pair({}) },
        { label: 'TextPosition left — подпись тянется, тело прижато вправо', layout: 'start', html: box(sw({ size: 'medium', left: true })) + '\n' + box(sw({ left: true, checked: true })) },
        { label: 'Без подписи (Show Label)', note: 'Подпись скрыта — название настройки уходит в aria-label.', html: pair({ label: false }) }
      ] },
      { title: 'Состояния', note: 'Тело 48 × 28, бегунок 24. Theme on white — на белом фоне.', groups: [
        { label: 'Regular · выключен и включён', html: pair({ label: false }) },
        { label: 'Hovered', html: pair({ label: false, state: 'hovered' }) },
        { label: 'Disabled', html: pair({ size: 'medium', disabled: true }) },
        { label: 'Loader — значение отправляется', html: pair({ label: false, state: 'loader' }) },
        { label: 'Waiting — ждём подтверждения', html: pair({ label: false, state: 'waiting' }) }
      ] },
      { title: 'На сером фоне', note: 'Theme on gray: дорожка на ступень темнее, чтобы не сливалась с фоном.', groups: [
        { label: 'Regular · Hovered · Disabled · Loader · Waiting', surface: 'gray', html: [pair({ label: false, theme: 'on-gray' }), pair({ label: false, theme: 'on-gray', state: 'hovered' }), pair({ label: false, theme: 'on-gray', disabled: true }), pair({ label: false, theme: 'on-gray', state: 'loader' }), pair({ label: false, theme: 'on-gray', state: 'waiting' })].join('\n') }
      ] },
      { title: 'Shimmer', groups: [
        { label: 'Подпись справа · слева', layout: 'start', html: sw({ shimmer: true }) + '\n' + box(sw({ shimmer: true, left: true })) }
      ] }
    ],
    props: [
      ['input checked', 'атрибут', '—', 'Включённое состояние'],
      ['input disabled', 'атрибут', '—', 'Недоступен: серый бегунок, подпись Grey 3'],
      ['data-text-size', 'small · medium', 'small', 'Подпись 12 / 18 или 15 / 24'],
      ['порядок в разметке', 'тело → подпись · подпись → тело', '—', 'TextPosition right или left'],
      ['data-text-position', 'left', '—', 'Подпись слева тянется на всю ширину, тело прижато вправо'],
      ['data-theme', 'on-gray', 'on white', 'Дорожка для серого фона: Grey 2 вместо Grey 1'],
      ['data-state', 'loader · waiting · hovered', 'regular', 'Спиннер в бегунке · бегунок с галочкой по центру · hovered — только для витрины'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон загрузки']
    ]
  });
})(window.STAND);
