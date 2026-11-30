(function (S) {
  'use strict';
  var h = S.h;
  var TEXT = 'Тут должно быть описание того, что произошло и что делать дальше. Если текста больше одной строки — блок растянется по содержимому.';
  /* o: mobile · full (ButtonFullWidth) · link primary | text · fullscreen · noLink · noButtons */
  function view(o) {
    var a = (o.mobile ? ' data-platform="mobile"' : '') + (o.fullscreen ? ' data-is-fullscreen' : '') + (o.full ? ' data-button-full-width' : '') + (o.link === 'text' ? ' data-link-type="text"' : '');
    var buttons = o.noButtons ? '' : '\n  <div class="content-view__actions">\n    <div class="content-view__buttons">\n      ' + h.btn('primary', 'Обновить') + (o.noLink ? '' : '\n      ' + h.btn(o.link === 'text' ? 'ghost' : 'secondary', 'Перейти')) + '\n    </div>\n  </div>';
    return '<div class="content-view"' + a + '>\n  <div class="content-view__main">\n    <img class="content-view__illustration" src="../assets/placeholder.png?v=2" alt="">\n    <div class="content-view__text">\n      <h3 class="content-view__title">Заголовок состояния</h3>\n      <p class="content-view__description">' + TEXT + '</p>\n    </div>\n  </div>' + buttons + '\n</div>';
  }
  /* ширина варианта в Figma — 360; у полноэкранного ещё и высота 560 */
  function w(html, height) { return '<div style="width:360px' + (height ? ';height:' + height + 'px' : '') + '">\n' + html + '\n</div>'; }
  S.page('contentview', {
    title: 'ContentView',
    lead: 'Экран состояния: пусто, ошибка, успех или ожидание — иллюстрация, заголовок, текст и кнопки. Не кладите его на серый фон: иллюстрация и текст теряют контраст.',
    sections: [
      { title: 'Platform 768+', note: 'Кнопки стоят в ряд по содержимому. LinkType: primary — вторая кнопка Secondary, text — Ghost.',
        groups: [
          { label: 'LinkType primary · text', layout: 'top', html: w(view({ link: 'primary' })) + '\n' + w(view({ link: 'text' })), code: view({ link: 'primary' }) }
        ] },
      { title: 'Platform Mobile', note: 'Кнопки в столбик. ButtonFullWidth растягивает их на ширину блока.',
        groups: [
          { label: 'ButtonFullWidth · LinkType primary · text', layout: 'top', html: w(view({ mobile: true, full: true, link: 'primary' })) + '\n' + w(view({ mobile: true, full: true, link: 'text' })), code: view({ mobile: true, full: true, link: 'primary' }) },
          { label: 'Кнопки по содержимому · LinkType primary · text', layout: 'top', html: w(view({ mobile: true, link: 'primary' })) + '\n' + w(view({ mobile: true, link: 'text' })), code: view({ mobile: true, link: 'primary' }) }
        ] },
      { title: 'isFullscreen', note: 'Когда у экрана нет другого контента: блок занимает всю высоту, картинка с текстом по центру, кнопки прижаты к низу.',
        groups: [
          { label: 'Mobile · на всю высоту · ButtonFullWidth · по содержимому', layout: 'top', html: w(view({ mobile: true, fullscreen: true, full: true, link: 'primary' }), 560) + '\n' + w(view({ mobile: true, fullscreen: true, link: 'primary' }), 560), code: view({ mobile: true, fullscreen: true, full: true, link: 'primary' }) }
        ] },
      { title: 'Состав', note: 'Текст, вторая кнопка и кнопки целиком — необязательные: убираются из разметки.',
        groups: [
          { label: 'Без второй кнопки · без кнопок', layout: 'top', html: w(view({ noLink: true })) + '\n' + w(view({ noButtons: true })), code: view({ noButtons: true }) }
        ] }
    ],
    props: [
      ['data-platform', 'mobile', 'по ширине экрана', 'Platform Mobile: кнопки в столбик, заголовок H3 18 / 24; 768+ — в ряд, H3 20 / 28'],
      ['data-button-full-width', 'атрибут', '—', 'Mobile: кнопки на ширину блока; без атрибута — по содержимому'],
      ['data-link-type', 'text', 'primary', 'Вторая кнопка — Ghost (в разметке ставится <code>.btn</code> типа ghost)'],
      ['data-is-fullscreen', 'атрибут', '—', 'Блок на всю высоту родителя, кнопки прижаты к низу'],
      ['.content-view__illustration', 'img 144 × 144', '—', 'Иллюстрация состояния из набора Illustration'],
      ['.content-view__actions', 'часть', '—', 'Кнопки; необязательная часть, как и текст']
    ]
  });
})(window.STAND);
