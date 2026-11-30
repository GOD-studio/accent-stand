(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.addIcons({
    'bell': 'M9 17V18C9 18.796 9.316 19.559 9.879 20.121C10.441 20.684 11.204 21 12 21C12.796 21 13.559 20.684 14.121 20.121C14.684 19.559 15 18.796 15 18V17M10 5C10 4.47 10.211 3.961 10.586 3.586C10.961 3.211 11.47 3 12 3C12.53 3 13.039 3.211 13.414 3.586C13.789 3.961 14 4.47 14 5C15.148 5.543 16.127 6.388 16.832 7.445C17.537 8.502 17.94 9.731 18 11V14C18.075 14.622 18.295 15.217 18.643 15.738C18.99 16.259 19.455 16.691 20 17H4C4.545 16.691 5.01 16.259 5.357 15.738C5.705 15.217 5.925 14.622 6 14V11C6.06 9.731 6.463 8.502 7.168 7.445C7.873 6.388 8.852 5.543 10 5Z',
    'arrow-left': 'M5 12H19M11 6L5 12L11 18',
    'dots-vertical': 'M11 12C11 12.265 11.105 12.52 11.293 12.707C11.48 12.895 11.735 13 12 13C12.265 13 12.52 12.895 12.707 12.707C12.895 12.52 13 12.265 13 12C13 11.735 12.895 11.48 12.707 11.293C12.52 11.105 12.265 11 12 11C11.735 11 11.48 11.105 11.293 11.293C11.105 11.48 11 11.735 11 12ZM11 19C11 19.265 11.105 19.52 11.293 19.707C11.48 19.895 11.735 20 12 20C12.265 20 12.52 19.895 12.707 19.707C12.895 19.52 13 19.265 13 19C13 18.735 12.895 18.48 12.707 18.293C12.52 18.105 12.265 18 12 18C11.735 18 11.48 18.105 11.293 18.293C11.105 18.48 11 18.735 11 19ZM11 5C11 5.265 11.105 5.52 11.293 5.707C11.48 5.895 11.735 6 12 6C12.265 6 12.52 5.895 12.707 5.707C12.895 5.52 13 5.265 13 5C13 4.735 12.895 4.48 12.707 4.293C12.52 4.105 12.265 4 12 4C11.735 4 11.48 4.105 11.293 4.293C11.105 4.48 11 4.735 11 5Z',
    'circle-check': 'M9 12L11 14L15 10M3 12C3 13.182 3.233 14.352 3.685 15.444C4.137 16.536 4.8 17.528 5.636 18.364C6.472 19.2 7.464 19.863 8.556 20.315C9.648 20.767 10.818 21 12 21C13.182 21 14.352 20.767 15.444 20.315C16.536 19.863 17.528 19.2 18.364 18.364C19.2 17.528 19.863 16.536 20.315 15.444C20.767 14.352 21 13.182 21 12C21 10.818 20.767 9.648 20.315 8.556C19.863 7.464 19.2 6.472 18.364 5.636C17.528 4.8 16.536 4.137 15.444 3.685C14.352 3.233 13.182 3 12 3C10.818 3 9.648 3.233 8.556 3.685C7.464 4.137 6.472 4.8 5.636 5.636C4.8 6.472 4.137 7.464 3.685 8.556C3.233 9.648 3 10.818 3 12Z'
  });
  function iconBtn(icon, label) { return '<button class="btn" type="button" data-type="secondary" data-size="small" data-icon-only aria-label="' + label + '">' + I(icon) + '</button>'; }
  var STATUS = '<span class="status-badge" data-view="icon" data-theme="green" data-background="soft">' + I('circle-check') + '<span class="status-badge__caption">Статус</span></span>';
  var PROMO = '<span class="promo-badge" data-color="red-20">Промо</span>';
  /* o: type page | card · section — раздел в крошках · badge — точка уведомлений */
  function header(o) {
    var card = o.type === 'card';
    var nav = '  <div class="header__nav">\n' +
      '    <nav class="breadcrumbs" aria-label="Путь"><a href="#header" aria-label="Главная">' + I('home') + '</a><span class="breadcrumbs__sep"></span>' + (o.section ? '<a href="#header">Раздел</a><span class="breadcrumbs__sep"></span>' : '') + '<span>Текущая страница</span></nav>\n' +
      '    <div class="header__right">\n' +
      '      <span class="header__notifications">' + iconBtn('bell', 'Уведомления') + (o.badge === false ? '' : '<span class="notification-badge" role="status" aria-label="Есть новое"></span>') + '</span>\n' +
      '      <div class="header__name-card"><span class="avatar" data-type="letters" data-color="red">СГ</span><span class="header__name-text"><span class="header__name">Имя Фамилия</span><span class="header__subtitle">Подпись</span></span></div>\n' +
      '    </div>\n  </div>\n';
    var main = '  <div class="header__main">\n    <div class="header__line">\n      <div class="header__title-group">\n' +
      (card ? '        ' + iconBtn('arrow-left', 'Назад') + '\n' : '') +
      '        <div class="header__title"><h1 class="header__heading">Заголовок страницы</h1><div class="header__badges">' + STATUS + (card ? PROMO : '') + '</div></div>\n      </div>\n' +
      '      <div class="header__actions">' + (card ? iconBtn('dots-vertical', 'Ещё действия') : '') + h.btn('secondary', 'Ещё', { size: 'small' }) + h.btn('primary', 'Основное действие', { size: 'small' }) + '</div>\n    </div>\n' +
      (card ? '    <p class="header__meta">Подпись · метаданные страницы</p>\n' : '') + '  </div>\n';
    var tabs = card ? '  <div class="header__tabs">\n' + h.tabs('', ['Название вкладки', 'Название вкладки']).replace(/^/gm, '    ') + '\n  </div>\n' : '';
    return '<header class="header" data-type="' + o.type + '">\n' + nav + main + tabs + '</header>';
  }
  S.page('header', {
    title: 'Header',
    lead: 'Шапка приложения: путь и пользователь в верхней полосе, под ней заголовок страницы с метками и действиями. Тянется на ширину области контента.',
    sections: [
      { title: 'Type', note: 'Page — шапка раздела: заголовок, метки и действия. Card — шапка карточки объекта: добавляются кнопка «назад», строка метаданных и вкладки.',
        groups: [
          { label: 'Page', layout: 'column', html: header({ type: 'page' }) },
          { label: 'Card', layout: 'column', html: header({ type: 'card', section: true }) }
        ] },
      { title: 'Состав', note: 'Точка у колокольчика, метки, действия, метаданные и вкладки — необязательные: видимость задаётся наличием содержимого.',
        groups: [
          { label: 'Page без уведомлений', layout: 'column', html: header({ type: 'page', badge: false }) }
        ] }
    ],
    props: [
      ['data-type', 'page · card', 'page', 'Card: кнопка «назад», отступ строки метаданных под заголовок, вкладки'],
      ['.header__nav', 'часть', '—', 'Верхняя полоса 56: <code>.breadcrumbs</code>, уведомления и карточка пользователя'],
      ['.header__notifications', 'часть', '—', 'Кнопка-колокольчик; точка <code>.notification-badge</code> ставится, когда есть новое'],
      ['.header__name-card', 'часть', '—', 'Карточка пользователя: <code>.avatar</code>, имя и подпись'],
      ['.header__badges', 'слот', '—', 'Метки рядом с заголовком: <code>.status-badge</code>, <code>.promo-badge</code>'],
      ['.header__actions', 'слот', '—', 'Действия страницы: кнопки Small'],
      ['.header__meta', 'слот', '—', 'Строка метаданных под заголовком'],
      ['.header__tabs', 'слот', '—', 'Вкладки <code>.tabs</code> (только Card)']
    ]
  });
})(window.STAND);
