(function (S) {
  'use strict';
  var I = S.icon, N = 0;
  S.addIcons({ 'direction-horizontal': 'M10 9l-3 3l3 3M14 9l3 3l-3 3' });
  function box(html) { return '<div style="width:328px">\n' + html + '\n</div>'; }
  function pos(v, o) { return Math.round((v - o.min) / (o.max - o.min) * 1000) / 1000; }
  function labels(o) { var a = [], i; if (o.scale === 'interval') { for (i = o.min; i <= o.max; i++) a.push(i); } else a = [o.min, o.max]; return '<div class="slider__range" aria-hidden="true">' + a.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>'; }
  function dots(n) { var s = ''; while (n--) s += '<i></i>'; return '<span class="slider__scale">' + s + '</span>'; }
  function attrs(o) { return ' data-display-value-type="' + (o.input ? 'input' : 'line') + '"' + (o.cls === 'slider-ratio' ? '' : ' data-scale="' + (o.scale || 'base') + '"'); }
  function range(o, v, name) { return '<input class="slider__input" type="range" min="' + o.min + '" max="' + o.max + '" step="1" value="' + v + '" aria-label="' + name + '"' + (o.disabled ? ' disabled' : '') + '>'; }
  // значение: текстом (line) или полем ValueField (input)
  function val(o, v, prefix, part) {
    if (o.input) return '<label class="value-field" style="width:90px">' + (prefix ? '<span class="value-field__prefix">' + prefix + '</span>' : '') + '<input class="value-field__control" type="text" inputmode="numeric" value="' + v + '" style="width:' + String(v).length + 'ch" data-slider-value="' + part + '" aria-label="Значение"' + (o.disabled ? ' disabled' : '') + '><span class="value-field__unit">₽</span></label>';
    return '<span class="slider__value">' + (prefix ? '<span class="slider__prefix">' + prefix + '</span>' : '') + '<output data-slider-value="' + part + '">' + v + '</output><span>₽</span></span>';
  }
  function shimmer(cls, input) {
    var two = '<span class="slider__value"></span><span class="slider__value"></span>', rng = '<div class="slider__range"><span></span><span></span></div>';
    if (cls === 'slider') return box('<div class="slider" data-shimmer' + (input ? ' data-display-value-type="input"' : '') + ' aria-busy="true">\n  <div class="slider__head"><span class="slider__label"></span><span class="slider__value"></span></div>\n  <div class="slider__stripe"></div>\n  ' + rng + '\n</div>');
    return box('<div class="' + cls + '" data-shimmer' + (input ? ' data-display-value-type="input"' : '') + ' aria-busy="true">\n  <span class="slider__label"></span>\n  ' + '<div class="slider__values">' + two + '</div>\n  ' + '<div class="slider__stripe"></div>' + (cls === 'slider-range' ? '\n  ' + rng : '') + '\n</div>');
  }
  function slider(o) {
    o.min = 0; o.max = 10; o.cls = 'slider'; var v = o.value === undefined ? 7 : o.value, id = 'slider-' + (++N);
    return box('<div class="slider"' + attrs(o) + ' style="--slider-to:' + pos(v, o) + '">\n  <div class="slider__head"><span class="slider__label" id="' + id + '">Заголовок</span>' + (o.input ? '<span class="slider__value">' + val(o, v, '', 'to') + '</span>' : val(o, v, '', 'to')) + '</div>\n  <div class="slider__stripe">' + (o.dots ? dots(10) : '') + range(o, v, 'Заголовок') + '</div>\n  ' + labels(o) + '\n</div>');
  }
  function sliderRange(o) {
    o.min = 0; o.max = 10; o.cls = 'slider-range';
    return box('<div class="slider-range"' + attrs(o) + ' role="group" aria-label="Заголовок" style="--slider-from:' + pos(2, o) + ';--slider-to:' + pos(8, o) + '">\n  <span class="slider__label">Заголовок</span>\n  <div class="slider__values">' + val(o, 2, 'от', 'from') + val(o, 8, 'до', 'to') + '</div>\n  <div class="slider__stripe">' + range(o, 2, 'От') + range(o, 8, 'До') + '</div>\n  ' + labels(o) + '\n</div>');
  }
  function sliderRatio(o) {
    o.min = 0; o.max = 10; o.cls = 'slider-ratio';
    return box('<div class="slider-ratio"' + attrs(o) + (o.dots ? ' data-show-scale' : '') + ' style="--slider-to:' + pos(o.value, o) + '">\n  <span class="slider__label">Заголовок</span>\n  <div class="slider__values">' + val(o, o.value, 'от', 'to') + val(o, o.max - o.value, 'до', 'rest') + '</div>\n  <div class="slider__stripe">' + (o.dots ? dots(3) : '') + range(o, o.value, 'Заголовок') + I('direction-horizontal') + '</div>\n</div>');
  }

  S.page('sliders', {
    title: 'Sliders',
    lead: 'Слайдеры — выбор числа перетаскиванием. Slider задаёт одно значение, SliderRange — диапазон двумя бегунками, SliderRatio — соотношение двух значений. Значение показывается текстом или полем ValueField.',
    sections: [
      { title: 'Slider', note: 'Одно значение. Внутри настоящий input type="range": работает мышью, пальцем и стрелками с клавиатуры. Примеры живые.',
        groups: [
          { label: 'displayValueType: line · scale: base | interval', layout: 'top', html: slider({}) + '\n' + slider({ scale: 'interval' }) },
          { label: 'Show Scale — точки шкалы на полосе', layout: 'top', html: slider({ dots: true, value: 4 }) },
          { label: 'displayValueType: input · scale: base | interval', layout: 'top', html: slider({ input: true }) + '\n' + slider({ input: true, scale: 'interval' }), note: 'Значение — поле ValueField: введённое число после завершения ввода приводится к ближайшему допустимому.' },
          { label: 'disabled: line · input', layout: 'top', html: slider({ disabled: true }) + '\n' + slider({ disabled: true, input: true }) },
          { label: 'Shimmer: line · input', layout: 'top', html: shimmer('slider') + '\n' + shimmer('slider', true) }
        ] },
      { title: 'SliderRange', note: 'Диапазон: два бегунка на одной полосе, заливка между ними. Бегунки не заходят друг за друга.',
        groups: [
          { label: 'displayValueType: line · scale: base | interval', layout: 'top', html: sliderRange({}) + '\n' + sliderRange({ scale: 'interval' }) },
          { label: 'displayValueType: input · scale: base | interval', layout: 'top', html: sliderRange({ input: true }) + '\n' + sliderRange({ input: true, scale: 'interval' }) },
          { label: 'disabled: line · input', layout: 'top', html: sliderRange({ disabled: true }) + '\n' + sliderRange({ disabled: true, input: true }) },
          { label: 'Shimmer: line · input', layout: 'top', html: shimmer('slider-range') + '\n' + shimmer('slider-range', true) }
        ] },
      { title: 'SliderRatio', note: 'Соотношение: один бегунок делит полосу на две части разного цвета, значения слева и справа в сумме дают максимум.',
        groups: [
          { label: 'displayValue: line · showScale: false | true', layout: 'top', html: sliderRatio({ value: 7 }) + '\n' + sliderRatio({ value: 5, dots: true }) },
          { label: 'displayValue: input · showScale: false | true', layout: 'top', html: sliderRatio({ value: 7, input: true }) + '\n' + sliderRatio({ value: 5, input: true, dots: true }) },
          { label: 'disabled: line · input', layout: 'top', html: sliderRatio({ value: 7, disabled: true }) + '\n' + sliderRatio({ value: 7, disabled: true, input: true }) },
          { label: 'Shimmer: line · input', layout: 'top', html: shimmer('slider-ratio') + '\n' + shimmer('slider-ratio', true) }
        ] }
    ],
    props: [
      ['.slider · .slider-range · .slider-ratio', 'класс корня', '—', 'Набор: одно значение, диапазон, соотношение. Части у всех общие — .slider__*'],
      ['data-display-value-type', 'line · input', 'line', 'Значение текстом или полем ValueField'],
      ['data-scale', 'base · interval', 'base', 'Подписи диапазона: две крайние или до десяти промежуточных'],
      ['.slider__scale', 'элемент', '—', 'Точки шкалы на полосе (Show Scale, showScale)'],
      ['--slider-from · --slider-to', '0…1', '0 · 0.5', 'Положение бегунков долей ширины; обновляется при движении'],
      ['input disabled', 'атрибут', '—', 'Недоступное состояние'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон на время загрузки'],
      ['.slider__label · .slider__value · .slider__prefix · .slider__range', 'элементы', '—', 'Заголовок, значение, префикс («от», «до»), подписи диапазона — каждый можно убрать (Show Label / Value / Prefix / Range)']
    ],
    init: function (root) {
      // поле ValueField держит ширину по значению
      function set(c, part, v) { c.querySelectorAll('[data-slider-value="' + part + '"]').forEach(function (el) { if (el.tagName === 'INPUT') { el.value = v; el.style.width = String(v).length + 'ch'; } else el.textContent = v; }); }
      function sync(c, moved) {
        var inputs = c.querySelectorAll('.slider__input'), a = inputs[0], b = inputs[1], min = Number(a.min), max = Number(a.max);
        if (b) { // диапазон: бегунки не заходят друг за друга
          if (Number(a.value) > Number(b.value)) { if (moved === a) a.value = b.value; else b.value = a.value; }
          c.style.setProperty('--slider-from', (a.value - min) / (max - min)); c.style.setProperty('--slider-to', (b.value - min) / (max - min));
          set(c, 'from', a.value); set(c, 'to', b.value);
        } else { c.style.setProperty('--slider-to', (a.value - min) / (max - min)); set(c, 'to', a.value); set(c, 'rest', max - a.value); }
      }
      root.addEventListener('input', function (e) {
        var c = e.target.closest('.slider, .slider-range, .slider-ratio');
        if (c && e.target.classList.contains('slider__input')) sync(c, e.target);
        else if (c && e.target.classList.contains('value-field__control')) e.target.style.width = Math.max(1, e.target.value.length) + 'ch';
      });
      // поле значения: после завершения ввода подставляем ближайшее допустимое
      root.addEventListener('change', function (e) {
        var f = e.target, c = f.closest('.slider, .slider-range, .slider-ratio'), part = f.getAttribute && f.getAttribute('data-slider-value');
        if (!c || !part || f.tagName !== 'INPUT') return;
        var inputs = c.querySelectorAll('.slider__input'), a = inputs[0], min = Number(a.min), max = Number(a.max), v = Math.min(max, Math.max(min, Math.round(Number(f.value.replace(',', '.')) || 0)));
        var target = part === 'from' ? a : (inputs[1] || a);
        target.value = part === 'rest' ? max - v : v;
        sync(c, target);
      });
    }
  });
})(window.STAND);
