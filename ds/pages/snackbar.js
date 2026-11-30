(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({
    'x': 'M18 6l-12 12M6 6l12 12',
    'alert-triangle': 'M12 9v4M12 17h.01M10.24 3.957L1.818 18.017c-.174.301-.265.642-.266.989c-.001.347.089.689.261.99c.172.302.42.553.719.73c.299.176.639.27.986.274h16.845c.347-.004.687-.098.986-.274c.3-.177.547-.428.719-.73c.172-.301.262-.643.261-.99c-.001-.347-.093-.688-.266-.989L13.64 3.957a1.99 1.99 0 0 0-.725-.7a1.99 1.99 0 0 0-1.95 0a1.99 1.99 0 0 0-.725.7z',
    'info-circle': 'M12 9h.01M11 12h1v4h1M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0',
    'circle-check': 'M9 12l2 2l4 -4M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0',
    'alert-circle': 'M12 8v4M12 16h.01M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0',
    'clock': 'M12 7v5l3 3M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0'
  });
  var ICON = { info: 'info-circle', attention: 'alert-triangle', success: 'circle-check', error: 'alert-circle' };
  var ACTION = { info: 'Хорошо', attention: 'Подробнее', success: 'Подробнее', error: 'Подробнее', timer: 'Отмена' };
  var TYPES = ['info', 'attention', 'success', 'timer', 'error'];
  /* o: type, style, button, platform, icon, description, close, attrs */
  function bar(o) {
    o = o || {};
    var type = o.type || 'info', mobile = o.platform === 'mobile';
    var h = '<div class="snackbar" role="status"' + (type !== 'info' ? ' data-type="' + type + '"' : '') + (o.style === 'colored' ? ' data-style="colored"' : '') + (mobile ? ' data-platform="mobile"' : '') + (o.attrs || '') + '>';
    if (type === 'timer') h += '\n  <span class="snackbar__timer" aria-label="Осталось 4 секунды">' + I('clock') + '<span>4</span></span>';
    else if (o.icon !== false) h += '\n  <span class="snackbar__icon">' + I(ICON[type]) + '</span>';
    h += '\n  <span class="snackbar__text"><span>Текст уведомления — коротко, что произошло</span>' + (o.description ? '<span class="snackbar__description">Описание — вторая строка уведомления</span>' : '') + '</span>';
    if (o.button !== false) h += '\n  <button class="snackbar__action" type="button">' + ACTION[type] + '</button>';
    if (o.close !== false) h += '\n  <button class="snackbar__close" type="button" aria-label="Закрыть">' + I('x') + '</button>';
    return h + '\n</div>';
  }
  function wrap(w, html) { return '<div style="width:' + w + 'px;max-width:100%">\n' + html + '\n</div>'; }
  function col(opts) { return TYPES.map(function (t) { var o = { type: t }; Object.keys(opts).forEach(function (k) { o[k] = opts[k]; }); return bar(o); }).join('\n'); }
  function mcol(opts) { return TYPES.map(function (t) { var o = { type: t, platform: 'mobile', close: false }; Object.keys(opts).forEach(function (k) { o[k] = opts[k]; }); return wrap(304, bar(o)); }).join('\n'); }
  S.page('snackbar', {
    title: 'Snackbar',
    lead: 'Короткое уведомление поверх интерфейса: что произошло и одно действие. Не встраивается в страницу — всплывает внизу экрана и исчезает само.',
    sections: [
      { title: 'Типы · Dark', note: 'Info · Attention · Success · Timer · Error. Тип Timer — для обратимых действий: отсчёт и кнопка «Отмена».',
        groups: [
          { label: 'С кнопкой', layout: 'start', html: col({}) },
          { label: 'Без кнопки', layout: 'start', html: col({ button: false }) }
        ] },
      { title: 'Типы · Colored', note: 'Плотная заливка по типу: Info — Secondary/Blue, Success — System/Success, Attention — System/Attention, Error — System/Error. Таймер цветным не бывает.',
        groups: [
          { label: 'С кнопкой', layout: 'start', html: col({ style: 'colored' }) },
          { label: 'Без кнопки', layout: 'start', html: col({ style: 'colored', button: false }) }
        ] },
      { title: 'Состав', note: 'Иконка отключается, под текстом может стоять вторая строка — описание.',
        groups: [
          { label: 'С описанием · без иконки', layout: 'start', html: bar({ description: true }) + '\n' + bar({ type: 'success', style: 'colored', description: true, button: false }) + '\n' + bar({ icon: false }) }
        ] },
      { title: 'Mobile', note: 'На экранах уже 768: на всю ширину с отступом 8 от краёв экрана, без крестика, вместо кольца таймера — иконка часов.',
        groups: [
          { label: 'Dark — с кнопкой', layout: 'top', html: mcol({}) },
          { label: 'Dark — без кнопки', layout: 'top', html: mcol({ button: false }) },
          { label: 'Colored', layout: 'top', html: mcol({ style: 'colored' }) }
        ] },
      { title: 'В работе', note: 'Живой пример: снэкбар с таймером на 5 секунд. «Отмена» и крестик закрывают его сразу.',
        groups: [
          { label: 'Показать и закрыть', layout: 'start',
            html: '<button class="btn" type="button" data-type="secondary" data-size="small" data-snackbar-show><span>Показать снэкбар</span></button>\n' + bar({ type: 'timer', attrs: ' data-snackbar-live hidden' }) }
        ] }
    ],
    props: [
      ['data-type', 'attention · success · error · timer', 'info', 'Тип: иконка и её цвет; timer — кольцо обратного отсчёта вместо иконки'],
      ['data-style', 'colored', 'dark', 'Плотная заливка по типу, содержимое белое'],
      ['data-platform', 'mobile', '768+', 'Мобильный вид без сужения экрана; на экранах уже 768 включается сам'],
      ['.snackbar__icon', 'span', '—', 'Иконка типа (Show icon): info-circle, alert-triangle, circle-check, alert-circle'],
      ['.snackbar__timer', 'span', '—', 'Таймер: число секунд и кольцо; доля круга — переменная --snackbar-progress (0–100 %)'],
      ['.snackbar__text', 'span', '—', 'Текст; вторая строка — .snackbar__description (Show description)'],
      ['.snackbar__action', 'button', '—', 'Действие (Button): «Хорошо», «Подробнее», «Отмена»'],
      ['.snackbar__close', 'button', '—', 'Крестик, только на 768+; зона нажатия 44 × 44, нужен aria-label']
    ],
    init: function (root) {
      /* живой пример: показать снэкбар, отсчитать 5 секунд, спрятать; «Отмена» и крестик прячут сразу */
      var live = root.querySelector('[data-snackbar-live]'), show = root.querySelector('[data-snackbar-show]'); if (!live || !show) return;
      var timer = live.querySelector('.snackbar__timer'), num = timer.querySelector('span:last-child'), id = 0;
      function stop() { clearInterval(id); id = 0; live.hidden = true; }
      function tick(left) { num.textContent = left; timer.style.setProperty('--snackbar-progress', (left * 20) + '%'); timer.setAttribute('aria-label', 'Осталось секунд: ' + left); }
      show.addEventListener('click', function () {
        var left = 5; clearInterval(id); live.hidden = false; tick(left);
        id = setInterval(function () { left -= 1; if (left <= 0) return stop(); tick(left); }, 1000);
      });
      live.addEventListener('click', function (e) { if (e.target.closest('.snackbar__action, .snackbar__close')) stop(); });
    }
  });
})(window.STAND);
