(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'x': 'M18 6L6 18M6 6L18 18' });
  var LONG = 'Тут должен быть введённый текст. Если текста больше одной строки — поле растянется по содержимому.';
  /* o: value, placeholder, focused, verification, disabled, theme, icon, clear, valid, required (по умолчанию да), notice (по умолчанию да), counter, textarea, flexible, shimmer */
  function tf(o) {
    o = o || {};
    var a = (o.theme ? ' data-theme="' + o.theme + '"' : '') + (o.focused ? ' data-focused' : '') + (o.verification ? ' data-verification="' + o.verification + '"' : '') + (o.flexible ? ' data-flexible' : '') + (o.shimmer ? ' data-shimmer aria-busy="true"' : '');
    var c = ' class="textfield__control" placeholder="' + (o.placeholder || ' ') + '"' + (o.counter ? ' maxlength="20"' : '') + (o.verification === 'error' ? ' aria-invalid="true"' : '') + (o.disabled ? ' disabled' : '');
    var control = o.textarea ? '<textarea' + c + '>' + (o.value || '') + '</textarea>' : '<input type="text"' + c + (o.value ? ' value="' + o.value + '"' : '') + '>';
    return '<label class="textfield"' + a + '>\n  <span class="textfield__input">\n    <span class="textfield__title">\n      <span class="textfield__label">Название поля' + (o.required === false ? '' : '<span class="textfield__required">*</span>') + '</span>\n      ' + control + '\n    </span>' +
      (o.icon ? '\n    <span class="textfield__icon">' + I('components') + '</span>' : '') +
      (o.clear ? '\n    <button class="textfield__clear" type="button" aria-label="Очистить">' + I('x') + '</button>' : '') +
      (o.valid ? '\n    <span class="textfield__valid">' + I('check') + '</span>' : '') +
      '\n  </span>' +
      (o.notice === false ? '' : '\n  <span class="textfield__notice">' + (o.counter ? '<span>Подсказка под полем</span><span class="textfield__counter">' + (o.value || '').length + '/20</span>' : 'Подсказка под полем') + '</span>') + '\n</label>';
  }
  /* группа: поля шириной 343, как варианты в Figma; dark — подложка под Theme white */
  function g(label, list, x) {
    x = x || {};
    var html = list.map(function (o) { return '<div style="width:343px">' + tf(o) + '</div>'; }).join('\n');
    if (x.dark) html = '<div style="display:flex;flex-wrap:wrap;align-items:flex-start;gap:12px;flex:1 1 100%;padding:24px;border-radius:var(--corner-radius-l);background:var(--static-stc-black)">\n' + html + '\n</div>';
    return { label: label, layout: 'top', note: x.note, html: html, code: list.map(tf).join('\n\n') };
  }
  var V = 'Введённое значение', P = 'Подсказка в поле';
  S.page('textfield', {
    title: 'Textfield',
    lead: 'Текстовое поле для ввода любых данных без выпадающих подсказок. Подпись стоит в строке ввода, пока поле пустое, и уходит наверх при фокусе и вводе. В формах между полями — 12.',
    sections: [
      { title: 'Состояния', note: 'Text configuration (Label · Placeholder · Input text) в коде не задаётся: вид зависит от фокуса и от того, пусто ли поле.', groups: [
        g('Label · Placeholder в фокусе', [{}, { focused: true, placeholder: P }]),
        g('Input text · Input text в фокусе', [{ value: V }, { value: V, focused: true, clear: true }]),
        g('Verification: error · valid', [{ verification: 'error', clear: true }, { value: V, verification: 'error', clear: true }, { value: V, verification: 'valid', valid: true }]),
        g('Disabled', [{ disabled: true }, { value: V, disabled: true }]),
        g('Shimmer', [{ shimmer: true }])
      ] },
      { title: 'With icon', note: 'Своя иконка справа занимает место кнопки очистки и галочки проверки.', groups: [
        g('Label · Input text · error · Disabled', [{ icon: true }, { value: V, icon: true }, { value: V, icon: true, verification: 'error' }, { value: V, icon: true, disabled: true }])
      ] },
      { title: 'Required, NoticeText, Counter', groups: [
        g('Без звёздочки · без подсказки · со счётчиком', [{ required: false }, { notice: false }, { value: V, counter: true }])
      ] },
      { title: 'TextArea', note: 'Многострочное поле: высота от 116 до 189, дальше текст прокручивается. Flexible — пользователь тянет высоту за уголок.', groups: [
        g('Label · Placeholder в фокусе · Input text', [{ textarea: true, flexible: true }, { textarea: true, flexible: true, focused: true, placeholder: P }, { textarea: true, flexible: true, value: LONG }]),
        g('error · Disabled · без Flexible', [{ textarea: true, flexible: true, value: LONG, verification: 'error' }, { textarea: true, flexible: true, value: LONG, disabled: true }, { textarea: true, value: LONG }]),
        g('Shimmer', [{ textarea: true, shimmer: true }])
      ] },
      { title: 'Theme white', note: 'Поле на цветном или тёмном фоне: цвета статичные и с темой не меняются.', groups: [
        g('Label · Placeholder в фокусе · Input text', [{ theme: 'white' }, { theme: 'white', focused: true, placeholder: P }, { theme: 'white', value: V }], { dark: true }),
        g('error · valid · Disabled', [{ theme: 'white', value: V, verification: 'error', clear: true }, { theme: 'white', value: V, verification: 'valid', valid: true }, { theme: 'white', disabled: true }, { theme: 'white', value: V, disabled: true }], { dark: true }),
        g('TextArea', [{ theme: 'white', textarea: true, flexible: true }, { theme: 'white', textarea: true, flexible: true, value: LONG }], { dark: true })
      ] },
      { title: 'Живой пример', note: 'Введите текст: подпись уходит наверх, счётчик считает символы, крестик очищает поле. После ухода из поля оно проверяется: пустое получает ошибку, заполненное — галочку.', groups: [
        { label: 'Поле с подсказкой, счётчиком и проверкой', layout: 'top', html: '<div style="width:343px" data-live>' + tf({ placeholder: P, counter: true, clear: true, valid: true }) + '</div>', code: tf({ placeholder: P, counter: true, clear: true, valid: true }) }
      ] }
    ],
    props: [
      ['data-theme', 'white', 'default', 'Поле на цветном или тёмном фоне'],
      ['textarea', 'контрол — textarea', 'input', 'Многострочное поле (TextArea)'],
      ['data-flexible', 'атрибут', '—', 'Только для textarea: высоту можно тянуть за уголок'],
      ['placeholder', 'текст или пробел', 'пробел', 'Подсказка в поле, видна в фокусе. Атрибут обязателен: по нему поле узнаёт, что оно пустое'],
      ['data-verification', 'error · valid', 'no', 'Результат проверки. Для ошибки ещё aria-invalid="true" на контроле'],
      ['disabled', 'атрибут контрола', '—', 'Недоступное поле'],
      ['data-shimmer', 'атрибут', '—', 'Загрузка: плашка вместо поля'],
      ['data-focused', 'атрибут', '—', 'Только для витрины: показать фокус без фокуса'],
      ['.textfield__required', 'часть', '—', 'Звёздочка обязательного поля (Required)'],
      ['.textfield__notice', 'часть', '—', 'Подсказка под полем (NoticeText), при ошибке — текст ошибки'],
      ['.textfield__counter', 'часть', '—', 'Счётчик символов (Counter), вместе с maxlength на контроле'],
      ['.textfield__icon', 'часть', '—', 'Своя иконка справа (With icon)'],
      ['.textfield__clear', 'часть, button', '—', 'Очистка: видна в фокусе, когда есть текст, и при ошибке'],
      ['.textfield__valid', 'часть', '—', 'Галочка, видна при data-verification="valid"']
    ],
    init: function (root) {
      /* очистка: работает в любом поле страницы; mousedown не отдаёт фокус кнопке, чтобы она не исчезла до клика */
      root.addEventListener('mousedown', function (e) { if (e.target.closest('.textfield__clear')) e.preventDefault(); });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('.textfield__clear'); if (!b) return;
        var c = b.closest('.textfield').querySelector('.textfield__control');
        c.value = ''; c.dispatchEvent(new Event('input', { bubbles: true })); c.focus();
      });
      root.addEventListener('input', function (e) {
        var c = e.target; if (!c.classList || !c.classList.contains('textfield__control')) return;
        var f = c.closest('.textfield'), n = f.querySelector('.textfield__counter');
        if (n) n.textContent = c.value.length + '/' + c.maxLength;
        if (f.closest('[data-live]')) check(f, c, false);
      });
      root.addEventListener('focusout', function (e) {
        var c = e.target; if (!c.classList || !c.classList.contains('textfield__control')) return;
        var f = c.closest('.textfield'); if (f.closest('[data-live]')) check(f, c, true);
      });
      function check(f, c, leaving) {
        var empty = !c.value.trim();
        if (!leaving) { f.removeAttribute('data-verification'); c.removeAttribute('aria-invalid'); return; }
        f.setAttribute('data-verification', empty ? 'error' : 'valid');
        if (empty) c.setAttribute('aria-invalid', 'true'); else c.removeAttribute('aria-invalid');
      }
    }
  });
})(window.STAND);
