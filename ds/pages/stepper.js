(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  // o: items (2–5), active — номер текущего шага, align (left), view (vertical), marker (number | icon), content (all | active | none), header / paragraph / button (false — убрать)
  function marker(state, n, view) {
    var inner = state === 'checked' && view !== 'number' && view !== 'icon' ? I('check') : (view === 'icon' ? I('components') : n);
    return '<span class="stepper__marker" data-view="' + (inner === n ? 'number' : (view === 'icon' ? 'icon' : 'checkmark')) + '"' + (inner === n ? '' : ' role="img" aria-label="Шаг ' + n + (state === 'checked' ? ', пройден' : '') + '"') + '>' + inner + '</span>';
  }
  function content(o) {
    var t = (o.header === false ? '' : '<h4 class="stepper__header">Название шага</h4>') + (o.paragraph === false ? '' : '<p class="stepper__paragraph">Описание шага: что нужно сделать на этом этапе.</p>');
    return '\n    <div class="stepper__content">' + (t ? '<div class="stepper__text">' + t + '</div>' : '') + (o.button === false ? '' : h.btn('ghost', 'Подробнее', { size: 'xsmall' })) + '</div>';
  }
  function stepper(o) {
    o = o || {};
    var n = o.items || 5, active = o.active || 2, a = (o.view ? ' data-view="' + o.view + '"' : '') + (o.align ? ' data-align="' + o.align + '"' : ''), s = '', i, st;
    for (i = 1; i <= n; i++) {
      st = i < active ? 'checked' : (i === active ? 'active' : 'default');
      s += '\n  <li class="stepper__item" data-state="' + st + '"' + (st === 'active' ? ' aria-current="step"' : '') + '>\n    ' + marker(st, i, o.marker) + (o.content === 'none' || (o.content === 'active' && st !== 'active') ? '' : content(o)) + '\n  </li>';
    }
    return '<ol class="stepper"' + a + '>' + s + '\n</ol>';
  }
  function box(w, html) { return '<div style="width:' + w + 'px;max-width:100%">\n' + html + '\n</div>'; }
  function m(state, n, view) { return '<span class="stepper__item" data-state="' + state + '" style="flex:none;min-width:0">' + marker(state, n, view) + '</span>'; }

  S.page('stepper', {
    title: 'Stepper',
    lead: 'Шаги процесса: где пользователь сейчас, что уже пройдено и что впереди. Пройденный шаг отмечается галочкой, участок до текущего — сплошной линией.',
    sections: [
      { title: 'Горизонтальный', note: 'Шаги делят ширину поровну: 278 на платформе 1600, 214 на 1280, 168 на 1024.',
        groups: [
          { label: 'align: center · items: 5', layout: 'column', html: stepper() },
          { label: 'align: left · items: 5', layout: 'column', html: stepper({ align: 'left' }) },
          { label: 'items: 4 · 3 · 2', layout: 'column', html: stepper({ items: 4, active: 3 }) + '\n' + stepper({ items: 3 }) + '\n' + stepper({ items: 2 }) },
          { label: 'platform: 768 — шаг 158, ряд прокручивается', layout: 'start', html: box(672, stepper()) },
          { label: 'platform: 360 — align: center · left', layout: 'top', html: box(328, stepper()) + '\n' + box(328, stepper({ align: 'left' })) }
        ] },
      { title: 'Вертикальный', note: 'view: vertical — маркер слева, контент справа. Для узких экранов и боковых колонок.',
        groups: [
          { label: 'platform: 360 · items: 5 · 3', layout: 'top', html: box(328, stepper({ view: 'vertical' })) + '\n' + box(328, stepper({ view: 'vertical', items: 3, active: 3 })) }
        ] },
      { title: 'Маркер шага', note: 'state: default · active · checked. view: number · checkmark · icon.',
        groups: [
          { label: 'number: default · active · checked', html: m('default', 1, 'number') + m('active', 1, 'number') + m('checked', 1, 'number') },
          { label: 'icon: default · active · checked · checkmark', html: m('default', 1, 'icon') + m('active', 1, 'icon') + m('checked', 1, 'icon') + m('checked', 1) }
        ] },
      { title: 'Контент шага', note: 'Заголовок, описание и кнопка отключаются по отдельности. По правилу системы контент можно показывать только у текущего шага.',
        groups: [
          { label: 'Только заголовок', layout: 'column', html: stepper({ paragraph: false, button: false }) },
          { label: 'Контент только у текущего шага', layout: 'column', html: stepper({ content: 'active', active: 3 }) },
          { label: 'Маркеры-иконки, без кнопки', layout: 'column', html: stepper({ marker: 'icon', button: false, items: 4 }) }
        ] }
    ],
    props: [
      ['data-view', 'horizontal · vertical', 'horizontal', 'Направление ряда шагов'],
      ['data-align', 'center · left', 'center', 'Выравнивание маркера и текста в шаге'],
      ['.stepper__item data-state', 'default · active · checked', 'default', 'Будущий, текущий, пройденный шаг; от пройденного идёт сплошной соединитель'],
      ['.stepper__item aria-current', 'step', '—', 'Текущий шаг для скринридера'],
      ['.stepper__marker data-view', 'number · checkmark · icon', 'number', 'Содержимое маркера: номер, галочка пройденного шага или своя иконка'],
      ['.stepper__header · __paragraph · .btn', 'элементы', '—', 'Заголовок, описание и кнопка шага — каждый необязателен']
    ]
  });
})(window.STAND);
