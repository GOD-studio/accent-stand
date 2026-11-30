(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({
    'x': 'M18 6l-12 12M6 6l12 12',
    'chevron-up': 'M6 15l6 -6l6 6',
    'alert-triangle': 'M12 9v4M12 17h.01M10.24 3.957L1.818 18.017c-.174.301-.265.642-.266.989c-.001.347.089.689.261.99c.172.302.42.553.719.73c.299.176.639.27.986.274h16.845c.347-.004.687-.098.986-.274c.3-.177.547-.428.719-.73c.172-.301.262-.643.261-.99c-.001-.347-.093-.688-.266-.989L13.64 3.957a1.99 1.99 0 0 0-.725-.7a1.99 1.99 0 0 0-1.95 0a1.99 1.99 0 0 0-.725.7z',
    'info-circle': 'M12 9h.01M11 12h1v4h1M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0',
    'circle-check': 'M9 12l2 2l4 -4M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0'
  });
  var ICON = { error: 'alert-triangle', warning: 'alert-triangle', info: 'info-circle', success: 'circle-check' };
  var TEXT = 'Тут должно быть описание того, что ты хочешь сообщить пользователю. Если текста больше одной строки — уведомление растянется по содержимому.';
  /* o: type, collapse (no | closed | opened), platform, title, text, button, link, close, long */
  function note(o) {
    o = o || {};
    var type = o.type || 'error', mobile = o.platform === 'mobile', size = mobile ? 'xsmall' : 'small', col = o.collapse && o.collapse !== 'no' ? o.collapse : '';
    var h = '<div class="notification" role="status"' + (type !== 'error' ? ' data-type="' + type + '"' : '') + (col ? ' data-collapse="' + col + '"' : '') + (mobile ? ' data-platform="mobile"' : '') + '>';
    h += '\n  <span class="notification__icon">' + I(ICON[type]) + '</span>\n  <div class="notification__body">';
    if (o.title !== false) h += '\n    <p class="notification__title">Заголовок уведомления</p>';
    if (o.text !== false) h += '\n    <p class="notification__text">' + TEXT + (o.long ? ' ' + TEXT : '') + '</p>';
    var acts = '';
    if (o.button !== false) acts += '\n      <button class="btn" type="button" data-type="primary" data-size="' + size + '"><span>Внести</span></button>';
    if (col) acts += '\n      <button class="btn" type="button" data-type="secondary" data-size="' + size + '" data-notification-toggle aria-expanded="' + (col === 'opened') + '">' + I(col === 'opened' ? 'chevron-up' : 'chevron-down') + '<span>' + (col === 'opened' ? 'Свернуть' : 'Подробнее') + '</span></button>';
    else if (o.link !== false) acts += '\n      <button class="btn" type="button" data-type="secondary" data-size="' + size + '"><span>Подробнее</span></button>';
    if (acts) h += '\n    <div class="notification__actions">' + acts + '\n    </div>';
    h += '\n  </div>';
    if (o.close !== false) h += '\n  <button class="notification__close" type="button" aria-label="Закрыть">' + I('x') + '</button>';
    return h + '\n</div>';
  }
  var TYPES = ['error', 'warning', 'info', 'success'];
  function wrap(w, html) { return '<div style="width:' + w + 'px;max-width:100%">\n' + html + '\n</div>'; }
  S.page('notification', {
    title: 'Notification',
    lead: 'Уведомление внутри страницы: сообщает о событии или состоянии и предлагает действие. Четыре типа по смыслу, длинный текст можно свернуть.',
    sections: [
      { title: 'Типы', note: 'Тип задаёт иконку и её цвет. Уведомление занимает всю ширину контейнера.',
        groups: TYPES.map(function (t) { return { label: t.charAt(0).toUpperCase() + t.slice(1), layout: 'column', surface: 'gray', html: note({ type: t }) }; }) },
      { title: 'Сворачивание', note: 'Collapse: Closed — текст свёрнут до двух строк и кнопка «Подробнее», Opened — весь текст и «Свернуть». Пример живой.',
        groups: [
          { label: 'Closed', layout: 'column', surface: 'gray', html: note({ type: 'info', collapse: 'closed', long: true }) },
          { label: 'Opened', layout: 'column', surface: 'gray', html: note({ type: 'warning', collapse: 'opened', long: true }) }
        ] },
      { title: 'Состав', note: 'Заголовок, текст, кнопка, ссылка «Подробнее» и крестик отключаются по отдельности.',
        groups: [
          { label: 'Без кнопок', layout: 'column', surface: 'gray', html: note({ type: 'success', button: false, link: false }) },
          { label: 'Только текст, без крестика', layout: 'column', surface: 'gray', html: note({ type: 'info', title: false, button: false, link: false, close: false }) },
          { label: 'Только заголовок и кнопка', layout: 'column', surface: 'gray', html: note({ text: false, link: false }) }
        ] },
      { title: 'Mobile', note: 'На экранах уже 768: меньше поля, мелкий текст, кнопки ExtraSmall (размер кнопок задаёт разметка).',
        groups: [
          { label: 'Error · Warning · Info · Success', layout: 'top', surface: 'gray', html: TYPES.map(function (t) { return wrap(320, note({ type: t, platform: 'mobile' })); }).join('\n') },
          { label: 'Closed · Opened', layout: 'top', surface: 'gray', html: wrap(320, note({ platform: 'mobile', collapse: 'closed' })) + '\n' + wrap(320, note({ type: 'success', platform: 'mobile', collapse: 'opened' })) }
        ] }
    ],
    props: [
      ['data-type', 'warning · info · success', 'error', 'Тип: иконка, её цвет и оттенок рамки'],
      ['data-collapse', 'closed · opened', 'no', 'Сворачиваемый текст: closed — две строки и «Подробнее», opened — весь текст и «Свернуть»'],
      ['data-platform', 'mobile', '768+', 'Мобильный вид без сужения экрана; на экранах уже 768 включается сам'],
      ['.notification__icon', 'span', '—', 'Иконка типа: alert-triangle, info-circle, circle-check'],
      ['.notification__title · __text', 'p', '—', 'Заголовок и текст; каждый можно убрать'],
      ['.notification__actions', 'div', '—', 'Кнопки — базовая .btn: primary и secondary, Small на 768+, ExtraSmall на мобильном'],
      ['.notification__close', 'button', '—', 'Крестик (hasCloseButton): зона нажатия 44 × 44, нужен aria-label'],
      ['aria-expanded', 'true · false', '—', 'На кнопке «Подробнее / Свернуть»: состояние раскрытия текста']
    ],
    init: function (root) {
      /* «Подробнее / Свернуть»: переключает data-collapse у своего уведомления */
      if (root.__notificationInit) return; root.__notificationInit = true;
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-notification-toggle]'); if (!b) return;
        var n = b.closest('.notification'), open = n.getAttribute('data-collapse') !== 'opened';
        n.setAttribute('data-collapse', open ? 'opened' : 'closed');
        b.setAttribute('aria-expanded', String(open));
        b.innerHTML = I(open ? 'chevron-up' : 'chevron-down') + '<span>' + (open ? 'Свернуть' : 'Подробнее') + '</span>';
      });
    }
  });
})(window.STAND);
