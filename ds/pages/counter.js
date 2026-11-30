(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'minus': 'M5 12h14', 'plus': 'M12 5v14M5 12h14' });
  // o: size (medium | large), disabled, shimmer, value, min, max, minus / plus — состояние кнопки для витрины (hover | disabled)
  function btn(type, label, state, off) {
    return '<button class="counter__button" type="button" data-type="' + type + '"' + (state === 'hover' ? ' data-state="hover"' : '') + (off || state === 'disabled' ? ' disabled' : '') + ' aria-label="' + label + '">' + I(type) + '</button>';
  }
  function counter(o) {
    o = o || {};
    var a = (o.size ? ' data-size="' + o.size + '"' : '') + (o.disabled ? ' data-disabled' : '') + (o.shimmer ? ' data-shimmer aria-busy="true"' : '') + (o.min !== undefined ? ' data-min="' + o.min + '"' : '') + (o.max !== undefined ? ' data-max="' + o.max + '"' : '');
    return '<div class="counter" role="group" aria-label="Количество"' + a + '>\n  ' + btn('minus', 'Уменьшить', o.minus, o.disabled) + '\n  <output class="counter__body">' + (o.value === undefined ? 5 : o.value) + '</output>\n  ' + btn('plus', 'Увеличить', o.plus, o.disabled) + '\n</div>';
  }
  S.page('counter', {
    title: 'Counter',
    lead: 'Счётчик количества: кнопка «−», поле с числом, кнопка «+». Для небольших целых значений, которые удобнее менять шагом, чем вводить.',
    sections: [
      { title: 'Размеры', note: 'Примеры живые: значение меняется кнопками в пределах data-min и data-max, на границе кнопка выключается.',
        groups: [{ label: 'Small 32 · Medium 40 · Large 52', html: [counter({ min: 0, max: 10 }), counter({ size: 'medium', min: 0, max: 10 }), counter({ size: 'large', min: 0, max: 10 })].join('\n') }] },
      { title: 'Состояния', groups: [
          { label: 'Кнопка: Passive · Hover · Disabled', html: [counter(), counter({ plus: 'hover' }), counter({ value: 0, minus: 'disabled' })].join('\n'), note: 'Hover показан принудительно через data-state. Disabled у одной кнопки — значение на границе.' },
          { label: 'Disabled: Small · Medium · Large', html: [counter({ disabled: true }), counter({ size: 'medium', disabled: true }), counter({ size: 'large', disabled: true })].join('\n') },
          { label: 'Shimmer: Small · Medium · Large', html: [counter({ shimmer: true }), counter({ size: 'medium', shimmer: true }), counter({ size: 'large', shimmer: true })].join('\n') }
        ] }
    ],
    props: [
      ['data-size', 'small · medium · large', 'small', 'Высота 32 · 40 · 52'],
      ['data-disabled', 'атрибут', '—', 'Счётчик выключен целиком; обеим кнопкам добавить disabled'],
      ['data-shimmer', 'атрибут', '—', 'Скелетон на время загрузки'],
      ['data-min · data-max', 'число', '—', 'Границы значения для поведения из витрины'],
      ['.counter__button data-type', 'minus · plus', '—', 'Сторона кнопки и её скругление'],
      ['.counter__button disabled', 'атрибут', '—', 'Кнопка недоступна: значение на границе'],
      ['data-state', 'hover', '—', 'Только для витрины: показать состояние без наведения']
    ],
    init: function (root) {
      function sync(c) {
        var v = Number(c.querySelector('.counter__body').textContent), min = c.getAttribute('data-min'), max = c.getAttribute('data-max');
        c.querySelector('[data-type="minus"]').disabled = min !== null && v <= Number(min);
        c.querySelector('[data-type="plus"]').disabled = max !== null && v >= Number(max);
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('.counter__button'), c = b && b.closest('.counter');
        if (!c || !c.hasAttribute('data-min') || c.hasAttribute('data-disabled')) return;
        var out = c.querySelector('.counter__body');
        out.textContent = Number(out.textContent) + (b.getAttribute('data-type') === 'plus' ? 1 : -1);
        sync(c);
      });
    }
  });
})(window.STAND);
