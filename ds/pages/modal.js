(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.addIcons({ 'x': 'M18 6l-12 12M6 6l12 12', 'chevron-left': 'M15 6l-6 6l6 6' });
  var TEXT = '<p class="t-paragraph-wide">Тут содержимое окна: текст, поля, список. Высота окна растёт по содержимому.</p>';
  var ACTIONS = '<div class="modal__actions">' + h.btn('primary', 'Название действия') + h.btn('secondary', 'Отмена') + '</div>';
  function mbtn(view, o) {
    o = o || {};
    return '<button class="buttons-modal" type="button" data-view="' + view + '"' + (o.theme ? ' data-theme="' + o.theme + '"' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + (o.stat ? ' data-static' : '') + (o.attrs || '') + ' aria-label="' + (view === 'back' ? 'Назад' : 'Закрыть') + '">' + I(view === 'back' ? 'chevron-left' : 'x') + '</button>';
  }
  /* o: background, back, title, close, outside, image, width, padding, mobileView, card, actions, tag, attrs, closeAttrs */
  function modal(o) {
    o = o || {};
    var tag = o.tag || 'div', white = o.background === 'white' || o.outside || o.image;
    var a = (white ? ' data-background="white"' : '') + (o.width ? ' data-width="' + o.width + '"' : '') + (o.padding ? ' data-content-padding="' + o.padding + '"' : '') + (o.outside ? ' data-outside-header-buttons' : '') + (o.mobileView ? ' data-mobile-view' : '') + (o.attrs || '');
    var hd = '\n  <header class="modal-header"' + (o.image ? ' data-buttons-theme="white"' : '') + '>' + (o.back ? '\n    ' + mbtn('back') : '') +
      (o.title !== false && !o.outside && !o.image ? '\n    <h3 class="modal-header__title">Заголовок окна</h3>' : '') + (o.close !== false ? '\n    ' + mbtn('close', { attrs: o.closeAttrs }) : '') + '\n  </header>';
    var body = (o.outside ? '<p class="t-paragraph-wide">Тут содержимое окна.</p>' : TEXT) + (o.actions !== false ? '\n    ' + ACTIONS : '');
    var content = '\n  <div class="modal__content">\n    ' + (o.card ? '<div class="modal__card">' + body + '</div>' : body) + '\n  </div>';
    return '<' + tag + ' class="modal"' + (tag === 'div' ? ' role="dialog" aria-label="Заголовок окна"' : '') + a + '>' + hd + (o.image ? '\n  <img class="modal__image" src="../assets/placeholder.png?v=2" alt="">' : '') + content + '\n</' + tag + '>';
  }
  function screen(o) { return '<div class="modal-overlay" data-platform="mobile" style="width:360px;height:591px">\n' + modal(o) + '\n</div>'; }
  var STATES = ['', 'hover', 'down'];
  S.page('modal', {
    title: 'Modal',
    lead: 'Модальное окно показывает информацию или целый сценарий, не уводя со страницы. Шапка с заголовком и кнопками, содержимое — любое; кнопки действий стоят внизу окна.',
    sections: [
      { title: 'Фон', note: 'Gray — для блочной структуры: содержимое лежит карточками. White — для простого текста и форм.',
        groups: [
          { label: 'Gray · содержимое карточкой', surface: 'dark', layout: 'start', html: modal({ card: true }) },
          { label: 'White', surface: 'dark', layout: 'start', html: modal({ background: 'white' }) }
        ] },
      { title: 'Шапка', note: 'Кнопка «Назад» появляется на втором шаге сценария. Заголовок можно убрать — тогда остаются только кнопки поверх содержимого. С картинкой кнопки белые.',
        groups: [
          { label: 'С кнопкой «Назад»', surface: 'dark', layout: 'start', html: modal({ background: 'white', back: true }) },
          { label: 'Без заголовка: кнопки поверх содержимого', surface: 'dark', layout: 'start', html: modal({ outside: true }) },
          { label: 'Картинка в шапке', surface: 'dark', layout: 'start', html: modal({ image: true }) }
        ] },
      { title: 'Ширина и поля', note: 'Ширина окна: default 740 · medium 540 · small 400. Поля содержимого: large 32 · default 24 · small 16. Всё — переменные коллекции Components.',
        groups: [
          { label: 'Medium · поля large', surface: 'dark', layout: 'start', html: modal({ background: 'white', width: 'medium', padding: 'large' }) },
          { label: 'Small · поля small', surface: 'dark', layout: 'start', html: modal({ background: 'white', width: 'small', padding: 'small' }) }
        ] },
      { title: 'Кнопки шапки', note: 'Круглые кнопки «Закрыть» и «Назад»: Default · Hover · Down. Видимая кнопка 32 × 32, зона нажатия 44 × 44.',
        groups: [
          { label: 'on white', html: STATES.map(function (s) { return mbtn('close', { state: s, stat: true }); }).concat(STATES.map(function (s) { return mbtn('back', { state: s, stat: true }); })).join('\n') },
          { label: 'on color', surface: 'dark', html: STATES.map(function (s) { return mbtn('close', { state: s, stat: true, theme: 'on-color' }); }).concat(STATES.map(function (s) { return mbtn('back', { state: s, stat: true, theme: 'on-color' }); })).join('\n') }
        ] },
      { title: 'Mobile', note: 'На экранах уже 768 окно — лист от нижнего края с затемнением. По умолчанию во весь экран, mobileView — по высоте содержимого. В одном сценарии вид не меняется от шага к шагу.',
        groups: [
          { label: 'Во весь экран: Gray · White', layout: 'top', html: screen({ card: true }) + '\n' + screen({ background: 'white', back: true }) },
          { label: 'Кнопки поверх содержимого · картинка в шапке', layout: 'top', html: screen({ outside: true }) + '\n' + screen({ image: true }) },
          { label: 'По содержимому (mobileView): с заголовком · без заголовка', layout: 'top', html: screen({ background: 'white', mobileView: true }) + '\n' + screen({ outside: true, mobileView: true }) }
        ] },
      { title: 'В работе', note: 'Живой пример на элементе dialog: затемнение, закрытие по крестику, кнопке и клавише Esc.',
        groups: [
          { label: 'Открыть окно', layout: 'start',
            html: '<button class="btn" type="button" data-type="secondary" data-size="small" data-modal-open><span>Открыть окно</span></button>\n' + modal({ tag: 'dialog', background: 'white', width: 'medium', attrs: ' data-modal-live aria-label="Заголовок окна"' }) }
        ] }
    ],
    props: [
      ['data-background', 'white', 'gray', 'Фон окна: gray — под карточки, white — под текст и формы'],
      ['data-width', 'medium · small', 'default', 'Ширина на 768+: 740 · 540 · 400'],
      ['data-content-padding', 'large · small', 'default', 'Поля содержимого на 768+: 32 · 24 · 16'],
      ['data-outside-header-buttons', 'атрибут', '—', 'Шапка без подложки лежит поверх содержимого (окно без заголовка)'],
      ['data-mobile-view', 'атрибут', '—', 'На мобильном: высота по содержимому вместо полноэкранного листа'],
      ['data-platform', 'mobile', '768+', 'Мобильный вид без сужения экрана; ставится на .modal-overlay или .modal'],
      ['.modal-header', 'header', '—', 'Шапка: заголовок .modal-header__title и кнопки; data-buttons-theme="white" — белые кнопки поверх картинки'],
      ['.buttons-modal', 'button', '—', 'Кнопка шапки: data-view="close | back", data-theme="on-color"; нужен aria-label'],
      ['.modal__content', 'div', '—', 'Слот содержимого; .modal__card — карточка на сером фоне, .modal__actions — ряд кнопок (базовая .btn)'],
      ['.modal__image', 'img', '—', 'Картинка в шапке: 174 на 768+, 272 на мобильном. Под ней фон Soft/Brand Red 10 — виден у картинок с прозрачным фоном'],
      ['dialog.modal', 'элемент', '—', 'Окно поверх страницы: showModal() даёт затемнение и фокус внутри окна']
    ],
    init: function (root) {
      var dlg = root.querySelector('[data-modal-live]'), open = root.querySelector('[data-modal-open]'); if (!dlg || !open || !dlg.showModal) return;
      open.addEventListener('click', function () { dlg.showModal(); });
      dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('.buttons-modal, .modal__actions .btn')) dlg.close(); });
    }
  });
})(window.STAND);
