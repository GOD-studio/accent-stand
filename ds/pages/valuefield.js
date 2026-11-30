(function (S) {
  'use strict';
  /* o: value, placeholder, prefix, unit, state (active), disabled, shimmer; bg — background */
  function vf(o, bg, w) {
    o = o || {};
    return '<label class="value-field"' + (bg ? ' data-background="' + bg + '"' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + (o.shimmer ? ' data-shimmer aria-busy="true"' : '') + (w ? ' style="width:' + w + 'px"' : '') + '>' +
      (o.prefix ? '\n  <span class="value-field__prefix">до</span>' : '') +
      '\n  <input class="value-field__control" type="text" inputmode="numeric" aria-label="Значение"' + (o.placeholder ? ' placeholder="' + o.placeholder + '"' : '') + (o.value ? ' value="' + o.value + '"' : '') + (o.disabled ? ' disabled' : '') + '>' +
      (o.unit ? '\n  <span class="value-field__unit">₽</span>' : '') + '\n</label>';
  }
  var FULL = [{ prefix: 1, unit: 1, value: '8' }, { prefix: 1, unit: 1, value: '10', state: 'active' }, { prefix: 1, unit: 1, value: '10' }, { prefix: 1, unit: 1, value: '8', disabled: true }];
  var BARE = [{}, { placeholder: 'mask', state: 'active' }, { value: '23', state: 'active' }, { value: '23' }, { value: '23', disabled: true }];
  /* поля шириной 90, как варианты в Figma; red — подложка статичного красного под background red */
  function g(label, list, bg) {
    var html = list.map(function (o) { return vf(o, bg, 90); }).join('\n');
    if (bg === 'red') html = '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;flex:1 1 100%;padding:24px;border-radius:var(--corner-radius-l);background:var(--basic-brand-red)">\n' + html + '\n</div>';
    return { label: label, surface: bg === 'gray' ? 'gray' : undefined, html: html, code: list.map(function (o) { return vf(o, bg); }).join('\n') };
  }
  function set(bg) { return [g('С префиксом и единицей: default · active · filled · disabled', FULL, bg), g('Только значение: default · placeholder · active · filled · disabled', BARE, bg)]; }
  S.page('valuefield', {
    title: 'ValueField',
    lead: 'Короткое поле значения внутри других компонентов — слайдеров и счётчиков. Сам по себе в интерфейсе не ставится. Слева может стоять префикс, справа — единица; поле расширяется, если значение не помещается.',
    sections: [
      { title: 'background default', note: 'Поле на основном фоне.', groups: set('').concat([{ label: 'shimmer', html: vf({ shimmer: true, prefix: 1, unit: 1, value: '8' }, '', 90), code: vf({ shimmer: true, prefix: 1, unit: 1, value: '8' }) }]) },
      { title: 'background gray', note: 'Поле на сером фоне: рамка темнее, недоступное — белое.', groups: set('gray') },
      { title: 'background red', note: 'Поле на красном фоне: белая плашка на статичных цветах.', groups: set('red') },
      { title: 'Живой пример', note: 'Принимает только цифры; ширина растёт вместе со значением.', groups: [
        { label: 'Диапазон', html: '<div data-live style="display:flex;align-items:center;gap:12px">\n<label class="value-field">\n  <span class="value-field__prefix">от</span>\n  <input class="value-field__control" type="text" inputmode="numeric" aria-label="От" placeholder="0" value="100">\n  <span class="value-field__unit">₽</span>\n</label>\n<label class="value-field">\n  <span class="value-field__prefix">до</span>\n  <input class="value-field__control" type="text" inputmode="numeric" aria-label="До" placeholder="0" value="5000">\n  <span class="value-field__unit">₽</span>\n</label>\n</div>' }
      ] }
    ],
    props: [
      ['data-background', 'gray · red', 'default', 'Фон, на котором стоит поле'],
      ['disabled', 'атрибут контрола', '—', 'Недоступное поле'],
      ['data-shimmer', 'атрибут', '—', 'Загрузка: плашка вместо поля'],
      ['placeholder', 'текст', '—', 'Маска или подсказка, видна в фокусе (state placeholder)'],
      ['data-state', 'active', '—', 'Только для витрины: показать фокус без фокуса'],
      ['.value-field__prefix', 'часть', '—', 'Префикс слева (LeftValuePrefix)'],
      ['.value-field__unit', 'часть', '—', 'Единица справа (RightValuePrefix)']
    ],
    init: function (root) {
      /* запас для браузеров без field-sizing: ширина контрола по значению */
      var auto = window.CSS && CSS.supports && CSS.supports('field-sizing', 'content');
      function fit(c) { if (auto) return; c.style.width = '0'; c.style.width = Math.max(c.scrollWidth, 8) + 'px'; }
      root.querySelectorAll('.value-field__control').forEach(fit);
      root.addEventListener('input', function (e) {
        var c = e.target; if (!c.classList || !c.classList.contains('value-field__control')) return;
        if (c.closest('[data-live]')) c.value = c.value.replace(/\D/g, '');
        fit(c);
      });
    }
  });
})(window.STAND);
