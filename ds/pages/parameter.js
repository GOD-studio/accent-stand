(function (S) {
  'use strict';
  var I = S.icon;
  /* заголовок: icon · tooltip · badge */
  function title(o) {
    return '<div class="parameter__title">' + (o.badge ? '<span class="promo-badge" data-color="red">Промо</span>' : '') +
      '<span class="parameter__title-content">' + (o.icon ? I('components') : '') + '<span>Заголовок параметра</span>' + (o.tooltip ? '<button class="parameter__tooltip" type="button" aria-label="Подсказка">' + I('components') + '</button>' : '') + '</span></div>';
  }
  /* значение: frame false — без плашки · valueIcon */
  function value(o) { return '<div class="parameter__value"' + (o.frame === false ? ' data-value-frame-color="false"' : '') + '><span>Значение</span>' + (o.valueIcon ? I('components') : '') + '</div>'; }
  var LINK = '<a class="parameter__link" href="#parameter">Описание параметра</a>';
  var NOTE = '<span class="parameter__note"><span>Описание параметра</span><small>Описание параметра</small></span>';
  /* подзаголовок: view subtitle | many | hidden | custom */
  function subtitle(view) {
    var inner = view === 'many' ? '<span>Подзаголовок</span>' + LINK : view === 'hidden' ? LINK : view === 'custom' ? '<span>Описание параметра</span>' + NOTE + NOTE : 'Подзаголовок';
    return '<div class="parameter__subtitle">' + inner + '</div>';
  }
  function attrs(o) { return (o.pad ? ' data-padding-size="' + o.pad + '"' : '') + (o.gray ? ' data-on-gray' : '') + (o.top ? ' data-border-top' : '') + (o.bottom ? ' data-border-bottom' : ''); }
  /* mergedValue: значение напротив заголовка, подзаголовок под ними. o.items — число блоков (item2), o.sub false — без подзаголовка, o.val false — без значения */
  function merged(o) {
    o = o || {};
    var item = '  <div class="parameter__item">\n    <div class="parameter__row">' + title(o) + (o.val === false ? '' : value(o)) + '</div>' + (o.sub === false ? '' : '\n    ' + subtitle(o.view)) + '\n  </div>';
    return '<div class="parameter" data-merged-value' + attrs(o) + '>\n' + (o.items === 2 ? item + '\n' + item : item) + '\n</div>';
  }
  /* без mergedValue: заголовок и строки «подзаголовок — значение» */
  function split(o) {
    o = o || {};
    var r = '  <div class="parameter__row">' + subtitle(o.view) + value(o) + '</div>';
    return '<div class="parameter"' + attrs(o) + '>\n  ' + title(o) + '\n' + r + (o.items === 1 ? '' : '\n' + r) + '\n</div>';
  }
  /* ширина примера — как у варианта в Figma: 740 и 328 */
  function box(html, mobile) { return '<div style="width:' + (mobile ? 328 : 740) + 'px;max-width:100%"' + (mobile ? ' data-platform="mobile"' : '') + '>\n' + html + '\n</div>'; }
  function ex(label, html, extra) { var g = { label: label, layout: 'start', html: box(html), code: html }; if (extra) Object.keys(extra).forEach(function (k) { g[k] = extra[k]; }); return g; }
  function withLines(o) { o.top = true; o.bottom = true; return o; }
  S.page('parameter', {
    title: 'Parameter', lead: 'Параметр «заголовок — значение»: условия продукта, реквизиты, итоги расчёта. Заголовок может нести иконку, подсказку и бейдж, значение — стоять на плашке.',
    sections: [
      { title: 'mergedValue', note: 'С mergedValue значение стоит напротив заголовка, подзаголовок — под ними. Без него заголовок сверху, а у каждого подзаголовка своё значение.', groups: [
        ex('mergedValue · true', merged(withLines({ pad: 'big' }))),
        ex('mergedValue · false', split(withLines({ pad: 'big' }))),
        ex('item2 — второй блок в одном параметре', merged(withLines({ pad: 'big', items: 2 })))
      ] },
      { title: 'Поля и линии', note: 'paddingSize: small 12 · medium 16 · big 24. В стопке верхний параметр — без верхней линии, нижний — без нижней; обе линии только у одиночного.', groups: [
        ex('paddingSize small · medium · big', [merged(withLines({ sub: false })), merged(withLines({ pad: 'medium', sub: false })), merged(withLines({ pad: 'big', sub: false }))].join('\n<div style="height:24px"></div>\n'), { code: merged(withLines({ pad: 'medium', sub: false })) }),
        ex('Только borderTop · только borderBottom · без линий', [merged({ pad: 'medium', sub: false, top: true }), merged({ pad: 'medium', sub: false, bottom: true }), merged({ pad: 'medium', sub: false })].join('\n<div style="height:24px"></div>\n'), { code: merged({ pad: 'medium', sub: false, top: true }) })
      ] },
      { title: 'Заголовок и значение', groups: [
        ex('Только заголовок (value выключен)', merged(withLines({ pad: 'medium', sub: false, val: false }))),
        ex('Иконка, подсказка и бейдж у заголовка', merged(withLines({ pad: 'medium', sub: false, icon: true, tooltip: true, badge: true }))),
        ex('valueIcon — иконка в значении', merged(withLines({ pad: 'medium', sub: false, valueIcon: true }))),
        ex('valueFrameColor · false — значение без плашки', merged(withLines({ pad: 'medium', sub: false, frame: false }))),
        ex('on gray — плашка значения белая', merged(withLines({ pad: 'medium', gray: true })), { surface: 'gray' })
      ] },
      { title: 'Подзаголовок', note: 'view: subtitle — текст · manySubtitles — текст и ссылка на скрытое описание · hiddenSubtitle — только ссылка · custom — свои блоки.', groups: [
        ex('subtitle', merged(withLines({ pad: 'medium' }))),
        ex('manySubtitles', merged(withLines({ pad: 'medium', view: 'many' }))),
        ex('hiddenSubtitle', merged(withLines({ pad: 'medium', view: 'hidden' }))),
        ex('custom', merged(withLines({ pad: 'medium', view: 'custom' })))
      ] },
      { title: 'Mobile', note: 'На узком экране меняется только ширина и размер значения (H3 по платформе).', groups: [
        { label: 'mergedValue true · false', layout: 'top', html: box(merged(withLines({ pad: 'big' })), true) + '\n' + box(split(withLines({ pad: 'big' })), true), code: merged(withLines({ pad: 'big' })) }
      ] },
      { title: 'Parameter Group', note: 'Параметры вплотную: группа сама ставит одну линию на стык и по краям.', groups: [
        { label: 'Группа', layout: 'start', html: box('<div class="parameter-group">\n' + [1, 2, 3, 4].map(function () { return merged({ sub: false }); }).join('\n') + '\n</div>'), code: '<div class="parameter-group">\n' + merged({ sub: false }) + '\n' + merged({ sub: false }) + '\n</div>' }
      ] }
    ],
    props: [
      ['data-padding-size', 'small · medium · big', 'small', 'Поля сверху и снизу: 12 · 16 · 24'],
      ['data-merged-value', 'атрибут', '—', 'Значение напротив заголовка, блоки <code>.parameter__item</code> с зазором 20'],
      ['data-border-top · data-border-bottom', 'атрибуты', '—', 'Линия сверху и снизу, высоту не меняет'],
      ['data-on-gray', 'атрибут', '—', 'Параметр на сером фоне: плашка значения белая'],
      ['.parameter__value[data-value-frame-color]', 'false', 'true', 'Значение без плашки'],
      ['.parameter__title', 'бейдж · иконка · текст · подсказка', '—', 'Заголовок H5; всё, кроме текста, необязательно'],
      ['.parameter__subtitle', 'текст · .parameter__link · .parameter__note', '—', 'Подзаголовок: текст, ссылка на скрытое описание, свои блоки'],
      ['.parameter-group', 'обёртка', '—', 'Стопка параметров с линиями на стыках']
    ]
  });
})(window.STAND);
