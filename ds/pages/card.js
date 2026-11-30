(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'arrow-right': 'M5 12h14M13 6l6 6l-6 6', 'bolt': 'M13 3v7h6l-8 11v-7h-6l8 -11z', 'user': 'M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2M8 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0' });
  var STACK_THEME = { onwhite: 'ongray', color: 'oncolor' };   // фон карточки → тема стека
  var BADGE_THEME = { onwhite: 'white', color: 'white' };      // фон карточки → тема счётчика CounterBadge
  function content(o) {
    if (o.type === 'illustration') return '<img class="card__image" src="../assets/placeholder.png?v=2" alt="">';
    if (o.type === 'badge') return '<span class="counter-badge" data-type="limitedcount" data-theme="' + (BADGE_THEME[o.theme] || 'red') + '"><span>0/0</span>' + I('bolt') + '</span>';
    if (o.type === 'stack') {
      var it = '<span class="stack__item">' + I('user') + '</span>', t = STACK_THEME[o.theme];
      return '<span class="stack"' + (o.size === 'small' ? '' : ' data-size="medium"') + (t ? ' data-theme="' + t + '"' : '') + ' data-platform="mobile">' + it + it + '<span class="stack__item" data-type="morecount">+2</span></span>';
    }
    return '<span class="card__icon">' + I('components') + '</span>';
  }
  /* o: type icon | illustration | badge | stack · align up · size small · theme onwhite | color · title h3 | caption */
  function card(o) {
    o = o || {};
    var a = (o.align === 'up' ? ' data-text-alignment="up"' : '') + (o.size === 'small' ? ' data-size="small"' : '') + (o.theme ? ' data-theme="' + o.theme + '"' : '') + (o.title ? ' data-title="' + o.title + '"' : '');
    return '<a class="card" href="#card"' + a + '>\n  <span class="card__content">' + content(o) + '</span>\n  <span class="card__text">\n    <span class="card__titles"><span class="card__title">' + (o.title === 'h3' ? '0 000 ₽' : 'Заголовок карточки') + '</span><span class="card__subtitle">Описание карточки</span></span>\n    <span class="card__arrow">' + I('arrow-right') + '</span>\n  </span>\n</a>';
  }
  var TYPES = ['icon', 'illustration', 'badge', 'stack'];
  /* ряд карточек фиксированной ширины, как варианты в Figma: Desktop 176, Mobile 156 */
  function grid(cards, mobile) { return '<div style="display:grid;grid-template-columns:repeat(' + cards.length + ',' + (mobile ? 156 : 176) + 'px);gap:12px;align-items:start"' + (mobile ? ' data-platform="mobile"' : '') + '>\n' + cards.join('\n') + '\n</div>'; }
  function types(o, mobile, list) { return grid((list || TYPES).map(function (t) { return card({ type: t, align: o.align, theme: o.theme, size: o.size, title: o.title }); }), mobile); }
  function layout(type, mobile, dots) {
    var c = card({ align: 'up' });
    return '<div class="card-layout" data-type="' + type + '"' + (mobile ? ' data-platform="mobile"' : '') + ' style="width:' + (mobile ? 328 : 672) + 'px">\n<div class="card-layout__cards">\n' + (mobile ? [c, c] : [c, c, c]).join('\n') + '\n</div>' + (dots || '') + '\n</div>';
  }
  /* точки под слайдером — Pagination из Carousel */
  var DOTS = '\n<div class="carousel__pagination" aria-hidden="true"><span class="carousel__dot" aria-current="true"></span><span class="carousel__dot"></span><span class="carousel__dot"></span><span class="carousel__dot"></span><span class="carousel__dot"></span></div>';
  S.page('card', {
    title: 'Card', lead: 'Плитка-ссылка на раздел или действие: сверху или снизу — иконка, иллюстрация, метка или стек, рядом заголовок с описанием и стрелка. Тянется на ширину ячейки.',
    sections: [
      { title: 'Содержимое', note: 'ContentType: Icon · Illustration · Badge (счётчик CounterBadge) · Stack. Карточка темы onGray — белая, кладётся на серый фон.', groups: [
        { label: 'TextAlignment Down — текст снизу', surface: 'gray', html: types({}), code: card({}) },
        { label: 'TextAlignment Up — текст сверху', surface: 'gray', html: types({ align: 'up' }), code: card({ align: 'up' }) }
      ] },
      { title: 'Тема', note: 'Theme называет фон под карточкой: onGray — белая карточка на сером, onWhite — серая на белом, Color — тёмная.', groups: [
        { label: 'onWhite', html: types({ theme: 'onwhite' }), code: card({ theme: 'onwhite' }) },
        { label: 'Color', html: types({ theme: 'color' }), code: card({ theme: 'color' }) }
      ] },
      { title: 'Mobile', note: 'На экранах уже 768 карточка сжимается сама; data-platform="mobile" включает мобильный вид явно. Size small есть только здесь, в нём нет иллюстрации.', groups: [
        { label: 'Medium · Down', surface: 'gray', html: types({}, true), code: card({}) },
        { label: 'Medium · Up', surface: 'gray', html: types({ align: 'up' }, true), code: card({ align: 'up' }) },
        { label: 'Small · Down — заголовок Caption', surface: 'gray', html: types({ size: 'small', title: 'caption' }, true, ['icon', 'badge', 'stack']), code: card({ size: 'small', title: 'caption' }) },
        { label: 'Small · Up', surface: 'gray', html: types({ size: 'small', align: 'up' }, true, ['icon', 'badge', 'stack']), code: card({ size: 'small', align: 'up' }) },
        { label: 'Small · onWhite и Color', html: grid([card({ size: 'small', title: 'caption', theme: 'onwhite' }), card({ type: 'stack', size: 'small', title: 'caption', theme: 'onwhite' }), card({ size: 'small', title: 'caption', theme: 'color' }), card({ type: 'stack', size: 'small', title: 'caption', theme: 'color' })], true), code: card({ size: 'small', title: 'caption', theme: 'color' }) }
      ] },
      { title: 'Заголовок', note: 'Ось Title текста карточки: H5 — обычный, H3 — число или сумма, Caption — мелкий. На Desktop заголовок всегда H3.', groups: [
        { label: 'Mobile · H5 · H3 · Caption', surface: 'gray', html: grid([card({}), card({ title: 'h3' }), card({ title: 'caption' })], true), code: card({ title: 'h3' }) }
      ] },
      { title: 'CardLayout', note: 'Раскладка карточек в ряд. Fill — делят ширину поровну, autoWidth — фиксированная ширина, Slider — прокручиваемый ряд с точками.', groups: [
        { label: 'Fill · Desktop', surface: 'gray', layout: 'start', html: layout('fill') },
        { label: 'autoWidth · Desktop', surface: 'gray', layout: 'start', html: layout('autowidth') },
        { label: 'Slider · Desktop — с точками (Show Pagination)', surface: 'gray', layout: 'start', html: layout('slider', false, DOTS) },
        { label: 'Fill · Mobile', surface: 'gray', layout: 'start', html: layout('fill', true) }
      ] }
    ],
    props: [
      ['data-text-alignment', 'down · up', 'down', 'Где текст: снизу (содержимое сверху) или сверху'],
      ['data-theme', 'ongray · onwhite · color', 'ongray', 'Фон под карточкой: белая · серая · тёмная карточка'],
      ['data-size', 'medium · small', 'medium', 'Small — только Mobile: поля 8, минимальная высота 84'],
      ['data-title', 'h5 · h3 · caption', 'h5', 'Стиль заголовка на Mobile; на Desktop всегда H3'],
      ['data-platform', 'mobile', 'по ширине экрана', 'Мобильный вид явно; без атрибута включается на экранах уже 768'],
      ['.card__content', 'слот', '—', 'Иконка на плашке <code>.card__icon</code>, картинка <code>.card__image</code>, бейдж или стек'],
      ['.card-layout[data-type]', 'fill · autowidth · slider', 'fill', 'Раскладка ряда карточек']
    ]
  });
})(window.STAND);
