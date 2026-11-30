(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.addIcons({
    'clock': 'M12 7v5l3 3M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0',
    'bolt': 'M13 3v7h6l-8 11v-7h-6l8 -11z',
    'sparkles': 'M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zM16 6a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zM9 18a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6z',
    'currency-rubel': 'M8 19v-14h6a3 3 0 0 1 0 6h-8M14 15h-8'
  });
  function attrs(o) { return Object.keys(o).map(function (k) { return o[k] === true ? ' ' + k : (o[k] ? ' ' + k + '="' + o[k] + '"' : ''); }).join(''); }
  function each(list, base, fn) { return list.map(function (t) { var p = { theme: t }; Object.keys(base).forEach(function (k) { p[k] = base[k]; }); return fn(p); }).join('\n'); }
  var THEMES = ['green', 'blue', 'gray', 'orange', 'red'], COUNTER = ['red', 'light-blue', 'white'];

  /* StatusBadge */
  function status(o) {
    var dot = o.view === 'dot';
    var a = attrs({ 'data-view': dot ? 'dot' : 'icon', 'data-theme': o.theme || 'green', 'data-background': dot ? '' : (o.bg || 'stroke'), 'data-is-adaptive': !!o.adaptive, 'data-underline': dot && o.underline !== false, 'data-state': o.state, 'data-shimmer': !!o.shimmer });
    if (o.shimmer) return '<span class="status-badge"' + a + ' aria-hidden="true"></span>';
    return '<span class="status-badge"' + a + '>' + (dot ? '' : I('clock')) + '<span class="status-badge__caption">Статус</span>' + (!dot && o.arrow !== false ? I('chevron-down') : '') + '</span>';
  }

  /* CounterBadge */
  function counter(o) {
    var a = attrs({ 'data-type': o.total ? 'totalcount' : 'limitedcount', 'data-theme': o.theme || 'red', 'data-is-adaptive': !!o.adaptive, 'data-shimmer': !!o.shimmer });
    if (o.shimmer) return '<span class="counter-badge"' + a + ' aria-hidden="true"></span>';
    return '<span class="counter-badge"' + a + '><span>' + (o.total ? '0' : '0/0') + '</span>' + (o.icon ? I('bolt') : '') + '</span>';
  }

  /* NotificationBadge */
  function dot(size, theme) { return '<span class="notification-badge"' + attrs({ 'data-size': size, 'data-theme': theme }) + (size === 'small' ? ' role="status" aria-label="Есть новое"></span>' : '>0</span>'); }

  /* InfoBadge */
  var INFO = ['grey', 'brand', 'orange', 'red', 'black'], INFO_W = ['white-gray', 'white-brand', 'white-orange', 'white-red'];
  function info(o) {
    var a = attrs({ 'data-theme': o.theme, 'data-size': o.big ? 'big' : 'small', 'data-is-adaptive': !!o.adaptive, 'data-shimmer': !!o.shimmer });
    if (o.shimmer) return '<span class="info-badge"' + a + ' aria-hidden="true"></span>';
    if (o.big) return '<div class="info-badge"' + a + '>' + I('currency-rubel') + '<span class="info-badge__text"><span class="info-badge__title"><span class="info-badge__value">0</span><span>Статус</span></span>' + (o.subtitle === false ? '' : '<span class="info-badge__subtitle">Подпись</span>') + '</span></div>';
    return '<span class="info-badge"' + a + '>' + I('clock') + '<span>Статус</span></span>';
  }
  function w343(html) { return '<div style="width:343px">' + html + '</div>'; }

  /* TimerBadge */
  function timer(o) {
    var a = attrs({ 'data-state': o.state || 'normal', 'data-glow': !!o.glow, 'data-shimmer': !!o.shimmer });
    if (o.shimmer) return '<span class="timer-badge"' + a + ' aria-hidden="true"></span>';
    return '<span class="timer-badge"' + a + ' role="timer">' + I('clock') + '<span>00:00</span></span>';
  }

  /* PromoBadge */
  var PROMO = ['red', 'red-20', 'black', 'blue', 'gray', 'white'];
  function promo(c, size, icon) { return '<span class="promo-badge" data-color="' + c + '"' + (size ? ' data-size="' + size + '"' : '') + '>' + (icon ? I('sparkles') : '') + 'Промо</span>'; }

  S.page('badges', {
    title: 'Badges',
    lead: 'Короткие метки рядом с заголовком, строкой списка или значением: статус сущности, счётчик, точка-уведомление, сообщение об услуге, обратный отсчёт и категория промо-предложения.',
    sections: [
      { title: 'StatusBadge', note: 'Статус сущности в списке. Цвет по смыслу: green — выполнено, blue — предстоит, gray — неактивно, orange — предупреждение, red — ошибка. Когда бейджей на экране много (больше десяти), берут вид с точкой.',
        groups: [
          { label: 'View icon · background stroke', html: each(THEMES, {}, status) },
          { label: 'View icon · background white', surface: 'gray', html: each(THEMES, { bg: 'white' }, status) },
          { label: 'View icon · background soft', html: each(THEMES, { bg: 'soft' }, status) },
          { label: 'View icon · без стрелки', note: 'Стрелка стоит, когда по клику открывается подсказка с подробностями. Нет подробностей — нет стрелки.', html: each(THEMES, { arrow: false }, status) },
          { label: 'View icon · isAdaptive', note: 'Крупный вид для широких экранов.', html: each(THEMES, { adaptive: true }, status) + '\n' + status({ adaptive: true, bg: 'soft', theme: 'orange' }) },
          { label: 'View dot', html: each(THEMES, { view: 'dot' }, status) },
          { label: 'View dot · без подчёркивания · наведение', note: 'Подчёркивание — признак того, что по клику откроются подробности. При наведении точка увеличивается, линия темнеет.', html: status({ view: 'dot', theme: 'red', underline: false }) + '\n' + status({ view: 'dot', theme: 'red', state: 'hover' }) },
          { label: 'View dot · isAdaptive', html: each(THEMES, { view: 'dot', adaptive: true }, status) },
          { label: 'Shimmer', html: [status({ shimmer: true }), status({ shimmer: true, adaptive: true }), status({ shimmer: true, view: 'dot' }), status({ shimmer: true, view: 'dot', adaptive: true })].join('\n') }
        ] },
      { title: 'CounterBadge', note: 'Счётчик элементов внутри блока или раздела: «занято / всего» или просто количество.',
        groups: [
          { label: 'Type limitedCount · с иконкой · red · light-blue · white', surface: 'gray', html: each(COUNTER, { icon: true }, counter) },
          { label: 'Type limitedCount · без иконки', surface: 'gray', html: each(COUNTER, {}, counter) },
          { label: 'Type totalCount', surface: 'gray', html: each(COUNTER, { total: true }, counter) },
          { label: 'isAdaptive', surface: 'gray', html: [each(COUNTER, { icon: true, adaptive: true }, counter), each(COUNTER, { adaptive: true }, counter), each(COUNTER, { total: true, adaptive: true }, counter)].join('\n') },
          { label: 'Shimmer', html: counter({ shimmer: true }) + '\n' + counter({ shimmer: true, adaptive: true }) }
        ] },
      { title: 'NotificationBadge', note: 'Точка-уведомление: есть новое. Small — без числа, Medium и Big — с числом.',
        groups: [
          { label: 'Theme red · small · medium · big', html: [dot('small', 'red'), dot('medium', 'red'), dot('big', 'red')].join('\n') },
          { label: 'Theme black · small · medium · big', html: [dot('small', 'black'), dot('medium', 'black'), dot('big', 'black')].join('\n') }
        ] },
      { title: 'InfoBadge', note: 'Сообщает о статусе услуги или опции. Белые темы — для серого и цветного фона.',
        groups: [
          { label: 'Size small · grey · brand · orange · red · black', html: INFO.map(function (t) { return info({ theme: t }); }).join('\n') },
          { label: 'Size small · белые темы', surface: 'gray', html: INFO_W.map(function (t) { return info({ theme: t }); }).join('\n') },
          { label: 'Size small · isAdaptive', html: INFO.map(function (t) { return info({ theme: t, adaptive: true }); }).join('\n') },
          { label: 'Size big', layout: 'top', html: INFO.map(function (t) { return w343(info({ theme: t, big: true })); }).join('\n') },
          { label: 'Size big · белые темы · без подписи', surface: 'gray', layout: 'top', html: INFO_W.map(function (t) { return w343(info({ theme: t, big: true })); }).join('\n') + '\n' + w343(info({ theme: 'white-brand', big: true, subtitle: false })) },
          { label: 'Shimmer', layout: 'top', html: info({ theme: 'grey', shimmer: true }) + '\n' + info({ theme: 'grey', shimmer: true, adaptive: true }) + '\n' + w343(info({ theme: 'grey', shimmer: true, big: true })) }
        ] },
      { title: 'TimerBadge', note: 'Обратный отсчёт. Alarm — время на исходе, Glow добавляет свечение под иконкой.',
        groups: [
          { label: 'Normal · Alarm · Alarm + Glow · Shimmer', html: [timer({}), timer({ state: 'alarm' }), timer({ state: 'alarm', glow: true }), timer({ shimmer: true })].join('\n') }
        ] },
      { title: 'PromoBadge', note: 'Категория промо-предложения. Цвет закрепляется за категорией.',
        groups: [
          { label: 'Size medium · red · red-20 · black · blue · gray · white', surface: 'gray', html: PROMO.map(function (c) { return promo(c); }).join('\n') },
          { label: 'Size small', surface: 'gray', html: PROMO.map(function (c) { return promo(c, 'small'); }).join('\n') },
          { label: 'С иконкой (icon personal) · gray и white', surface: 'gray', html: [promo('gray', '', true), promo('white', '', true), promo('gray', 'small', true), promo('white', 'small', true)].join('\n') }
        ] }
    ],
    props: [
      ['.status-badge · data-view', 'icon · dot', 'icon', 'Бейдж с иконкой в рамке или точка с подписью'],
      ['.status-badge · data-theme', 'green · blue · gray · orange · red', 'green', 'Смысл статуса; красит иконку, точку и мягкий фон'],
      ['.status-badge · data-background', 'stroke · white · soft', 'stroke', 'Только для view icon: обводка, белая или мягкая плашка'],
      ['.status-badge · data-is-adaptive', 'атрибут', '—', 'Крупный вид: высота 32 (dot — 24), текст 15 / 24'],
      ['.status-badge · data-underline', 'атрибут', '—', 'Для view dot: подчёркивание, по клику есть подробности'],
      ['.status-badge · .icon после подписи', 'иконка chevron-down', '—', 'Для view icon: стрелка, по клику есть подробности'],
      ['.counter-badge · data-type', 'limitedcount · totalcount', 'limitedcount', '«0/0» или одно число'],
      ['.counter-badge · data-theme', 'red · light-blue · white', 'red', 'Цвет плашки'],
      ['.counter-badge · .icon', 'иконка справа', '—', 'Show Icon: поле справа сжимается до 4'],
      ['.counter-badge · data-is-adaptive', 'атрибут', '—', 'Высота 28, текст 15 / 18'],
      ['.notification-badge · data-size', 'small · medium · big', 'small', '8 без числа · 16 · 24'],
      ['.notification-badge · data-theme', 'red · black', 'red', 'Цвет точки'],
      ['.info-badge · data-theme', 'grey · brand · orange · red · black · white-gray · white-brand · white-orange · white-red', 'grey', 'Цвет плашки и текста'],
      ['.info-badge · data-size', 'small · big', 'small', 'Big — иконка 24, заголовок с числом и подпись, тянется на ширину'],
      ['.info-badge · data-is-adaptive', 'атрибут', '—', 'Для small: высота 32, текст 15 / 24'],
      ['.timer-badge · data-state', 'normal · alarm', 'normal', 'Цвет иконки и времени'],
      ['.timer-badge · data-glow', 'атрибут', '—', 'Свечение под иконкой'],
      ['.promo-badge · data-color', 'gray · white · red · red-20 · black · blue', 'gray', 'Цвет метки'],
      ['.promo-badge · data-size', 'medium · small', 'medium', 'Высота 24 или 20'],
      ['.promo-badge · .icon', 'иконка слева', '—', 'Вид icon personal: иконка 16 цвета Brand Red'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон загрузки у StatusBadge, CounterBadge, InfoBadge, TimerBadge'],
      ['data-state', 'hover', '—', 'Только для витрины: наведение у StatusBadge dot']
    ]
  });
})(window.STAND);
