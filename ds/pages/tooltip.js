(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'x': 'M18 6l-12 12M6 6l12 12', 'arrow-right': 'M5 12h14M13 6l6 6l-6 6' });
  var TEXT = 'Тут должно быть описание того, что ты хочешь подсказать пользователю. Если текста больше одной строки — подсказка растянется по содержимому.';
  /* o: placement, theme, size, close, platform, title, text, link */
  function tip(o) {
    o = o || {};
    var small = o.size === 'small', mobile = o.platform === 'mobile';
    var a = (o.placement && o.placement !== 'bottom' ? ' data-placement="' + o.placement + '"' : '') + (o.theme === 'black' ? ' data-color-theme="black"' : '') + (small ? ' data-size="small"' : '') + (mobile ? ' data-platform="mobile"' : '');
    var h = '<div class="tooltip" role="tooltip"' + a + '>';
    if (o.close !== false) h += '\n  <button class="tooltip__close" type="button" aria-label="Закрыть">' + I('x') + '</button>';
    if (small) return h + '\n  <p class="tooltip__title">Название действия</p>\n</div>';
    if (o.title !== false) h += '\n  <p class="tooltip__title">Заголовок подсказки</p>';
    if (o.text !== false) h += '\n  <p class="tooltip__text">' + TEXT + '</p>';
    if (o.link !== false) h += '\n  <a class="tooltip__link" href="#tooltip">' + (mobile ? 'Название действия' : 'Подробнее' + I('arrow-right')) + '</a>';
    return h + '\n</div>';
  }
  function row(list) { return list.map(tip).join('\n'); }
  var PL = ['bottom', 'top', 'right', 'left'];
  S.page('tooltip', {
    title: 'ToolTip',
    lead: 'Подсказка рядом с элементом: заголовок, пояснение и ссылка на подробности. Большая — для объяснений, малая — для названия действия. Стрелка показывает на цель.',
    sections: [
      { title: 'Темы', note: 'White — на светлом и сером фоне, Black — на любом фоне, с темой страницы не меняется.',
        groups: [
          { label: 'White · Black — с крестиком', surface: 'gray', layout: 'top', html: row([{}, { theme: 'black' }]) },
          { label: 'White · Black — без крестика', surface: 'gray', layout: 'top', html: row([{ close: false }, { theme: 'black', close: false }]) }
        ] },
      { title: 'Положение', note: 'Placement — с какой стороны от цели стоит подсказка: bottom — под целью, стрелка сверху; right — справа от цели, стрелка слева.',
        groups: [
          { label: 'Bottom · Top', surface: 'gray', layout: 'top', html: row([{ placement: 'bottom' }, { placement: 'top' }]) },
          { label: 'Right · Left', surface: 'gray', layout: 'top', html: row([{ placement: 'right' }, { placement: 'left' }]) },
          { label: 'Black: Bottom · Top · Right · Left', surface: 'gray', layout: 'top', html: row(PL.map(function (p) { return { placement: p, theme: 'black', close: false, link: false }; })) }
        ] },
      { title: 'Размер Small', note: 'Одна строка — название действия. Ширина 288, на мобильном 256.',
        groups: [
          { label: 'White: Bottom · Top · Right · Left — с крестиком', surface: 'gray', html: row(PL.map(function (p) { return { size: 'small', placement: p }; })) },
          { label: 'White — без крестика', surface: 'gray', html: row(PL.map(function (p) { return { size: 'small', placement: p, close: false }; })) },
          { label: 'Black — с крестиком и без', surface: 'gray', html: row([{ size: 'small', theme: 'black' }, { size: 'small', theme: 'black', placement: 'top' }, { size: 'small', theme: 'black', placement: 'right', close: false }, { size: 'small', theme: 'black', placement: 'left', close: false }]) }
        ] },
      { title: 'Состав', note: 'Заголовок, текст и ссылка отключаются по отдельности.',
        groups: [
          { label: 'Без ссылки · без заголовка · только текст', surface: 'gray', layout: 'top', html: row([{ link: false }, { title: false, close: false }, { title: false, link: false, close: false }]) }
        ] },
      { title: 'Mobile', note: 'На экранах уже 768 текст мельче, вместо ссылки со стрелкой — название действия.',
        groups: [
          { label: 'Big: White · Black', surface: 'gray', layout: 'top', html: row([{ platform: 'mobile' }, { platform: 'mobile', theme: 'black' }]) },
          { label: 'Small: White · Black', surface: 'gray', html: row([{ platform: 'mobile', size: 'small', close: false }, { platform: 'mobile', size: 'small' }, { platform: 'mobile', size: 'small', theme: 'black', close: false }, { platform: 'mobile', size: 'small', theme: 'black' }]) }
        ] }
    ],
    props: [
      ['data-placement', 'top · right · left', 'bottom', 'С какой стороны от цели стоит подсказка; стрелка — на противоположной стороне, по центру'],
      ['data-color-theme', 'black', 'white', 'Цветовая тема: black — чёрная подложка и белый текст в любой теме страницы'],
      ['data-size', 'small', 'big', 'Малая подсказка: одна строка названия, ширина 288 (256 на мобильном)'],
      ['data-platform', 'mobile', '768+', 'Мобильный вид без сужения экрана; на экранах уже 768 включается сам'],
      ['.tooltip__close', 'button', '—', 'Крестик (hasCloseButton): зона нажатия 44 × 44, нужен aria-label'],
      ['.tooltip__title', 'p', '—', 'Заголовок; в малой подсказке — название действия'],
      ['.tooltip__text', 'p', '—', 'Пояснение, подсказка растёт по содержимому'],
      ['.tooltip__link', 'a · button', '—', 'Ссылка «Подробнее» со стрелкой; на мобильном — название действия без стрелки']
    ]
  });
})(window.STAND);
