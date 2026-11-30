(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.addIcons({ 'chevron-left': 'M15 6L9 12L15 18', 'clock': 'M12 7V12L15 15M3 12C3 13.182 3.233 14.352 3.685 15.444C4.137 16.536 4.8 17.528 5.636 18.364C6.472 19.2 7.464 19.863 8.556 20.315C9.648 20.767 10.818 21 12 21C13.182 21 14.352 20.767 15.444 20.315C16.536 19.863 17.528 19.2 18.364 18.364C19.2 17.528 19.863 16.536 20.315 15.444C20.767 14.352 21 13.182 21 12C21 9.613 20.052 7.324 18.364 5.636C16.676 3.948 14.387 3 12 3C9.613 3 7.324 3.948 5.636 5.636C3.948 7.324 3 9.613 3 12Z' });
  var ACTION = 'Название действия';
  /* .Elements/BannerButtons: на красном и чёрном — Secondary и Ghost, на светлых — Primary и Outline */
  function buttons(bg) {
    var L = { size: 'large' };
    if (bg === 'gray' || bg === 'red-light') return h.btn('primary', ACTION, L) + h.btn('outline', ACTION, L);
    return h.btn('secondary', ACTION, L) + (bg === 'black' ? '' : h.btn('ghost', ACTION, L));
  }
  /* один слайд; own — фон задан на самом слайде (в карусели у слайдов он разный) */
  function slide(bg, own) {
    return '      <article class="banner__slide"' + (own ? ' data-background="' + bg + '"' : '') + '>\n        <div class="banner__content">\n          <div class="banner__info">\n            <div class="banner__text-badge">\n' +
      '              <div class="banner__top"><span class="info-badge" data-theme="white-gray">' + I('clock') + '<span>Статус</span></span><span class="banner__advertising">#реклама</span></div>\n' +
      '              <div class="banner__text">\n                <h2 class="banner__title">Заголовок баннера</h2>\n                <p class="banner__subtitle">Подзаголовок баннера</p>\n                <p class="banner__coast"><span>от</span><span class="banner__price">0 000 ₽</span></p>\n              </div>\n            </div>\n' +
      '            <div class="banner__buttons">' + buttons(bg) + '</div>\n          </div>\n' +
      '          <div class="banner__image"><img src="../assets/placeholder-plate.png?v=2" alt=""></div>\n        </div>\n      </article>';
  }
  function dots(n, type, colors) {
    var d = ''; for (var i = 0; i < n; i++) d += '<span class="banner__dot"' + (i === 0 ? ' aria-current="true"' : '') + '></span>';
    return '<div class="banner__pagination"' + (type === 'flat' ? ' data-type="flat"' : '') + (colors ? ' data-static-colors="' + colors + '"' : '') + ' aria-hidden="true">' + d + '</div>';
  }
  function arrow(dir) { return '<button class="nav-arrow banner__arrow" type="button" data-theme="white" data-size="large" data-direction="' + dir + '" aria-label="' + (dir === 'left' ? 'Предыдущий баннер' : 'Следующий баннер') + '">' + I('chevron-' + dir) + '</button>'; }
  /* o: bg — фон блока или slides — фоны слайдов карусели · platform · full · top · next */
  function banner(o) {
    var carousel = !!o.slides, list = o.slides || [o.bg];
    var a = ' data-platform="' + (o.platform || 'desktop') + '"' + (carousel ? ' data-carousel' : ' data-background="' + o.bg + '"') + (o.top ? ' data-pagination-top-in' : '') + (o.next ? ' data-show-next-slide' : '') + (o.full ? ' data-is-image-full-width' : '');
    return '<section class="banner"' + a + (carousel ? ' aria-roledescription="carousel"' : '') + ' aria-label="Промо">\n  <div class="banner__body">\n    <div class="banner__track">\n' +
      list.map(function (bg) { return slide(bg, carousel); }).join('\n') + '\n    </div>' +
      (carousel ? '\n    ' + dots(list.length, o.top ? 'flat' : 'dot', o.top ? 'light' : '') + '\n    ' + arrow('left') + '\n    ' + arrow('right') : '') + '\n  </div>\n</section>';
  }
  function w(px, html) { return '<div style="width:' + px + 'px">\n' + html + '\n</div>'; }
  function plate(bg, html) { return '<div style="display:flex;flex-direction:column;gap:24px;width:376px;padding:24px;border-radius:var(--corner-radius-l);background:var(' + bg + ')">\n' + html + '\n</div>'; }
  S.page('banner', {
    title: 'Banner',
    lead: 'Промо-баннер: метка, заголовок, подзаголовок, цена, кнопки и картинка. Один или несколько слайдов в карусели. Картинка — PNG на прозрачном фоне, на Desktop занимает правую половину.',
    sections: [
      { title: 'background', note: 'red · red-light · black · gray. На красном и чёрном кнопки Secondary и Ghost, на светлых — Primary и Outline.',
        groups: [
          { label: 'red', layout: 'column', html: banner({ bg: 'red' }) },
          { label: 'red-light', layout: 'column', html: banner({ bg: 'red-light' }) },
          { label: 'black', layout: 'column', html: banner({ bg: 'black' }) },
          { label: 'gray', layout: 'column', html: banner({ bg: 'gray' }) }
        ] },
      { title: 'isImageFullWidth', note: 'Только Desktop: картинка на всю высоту баннера. Выключают, когда композиция картинки расположена посередине.',
        groups: [
          { label: 'Картинка на всю высоту', layout: 'column', html: banner({ bg: 'red', full: true }) }
        ] },
      { title: 'Carousel', note: 'Слайды листаются прокруткой и стрелками, точки показывают текущий. Стрелки стоят в полях блока с вылетом за край слайда; на 768 и 360 их нет.',
        groups: [
          { label: 'Точки под баннером', layout: 'column', html: banner({ slides: ['red', 'gray', 'black'] }) },
          { label: 'paginationTop-in — полоски внутри баннера', layout: 'column', html: banner({ slides: ['red', 'black', 'red'], top: true }) }
        ] },
      { title: 'Platform 768 · 360', note: 'Столбик: текст, под ним картинка. На 768 текст и кнопки по центру, на 360 — слева, заголовок H2, кнопки в столбик.',
        groups: [
          { label: '768', html: w(672, banner({ bg: 'red', platform: 'tablet-768' })), code: banner({ bg: 'red', platform: 'tablet-768' }) },
          { label: '360 · статичный · карусель с краем следующего слайда · полоски внутри', layout: 'top', html: w(328, banner({ bg: 'red', platform: 'mobile' })) + '\n' + w(328, banner({ slides: ['red', 'black', 'gray'], platform: 'mobile', next: true })) + '\n' + w(328, banner({ slides: ['red', 'black', 'red'], platform: 'mobile', top: true })), code: banner({ slides: ['red', 'black'], platform: 'mobile', next: true }) }
        ] },
      { title: 'Пагинация', note: 'Type dot — точки, flat — полоски на ширину. Цвета по теме или статичные: light — для цветного и тёмного фона, dark — для светлой картинки.',
        groups: [
          { label: 'По теме · static light · static dark', layout: 'top', html: plate('--basic-base', dots(5, 'dot') + '\n' + dots(5, 'flat')) + '\n' + plate('--basic-brand-red', dots(5, 'dot', 'light') + '\n' + dots(5, 'flat', 'light')) + '\n' + plate('--static-stc-white', dots(5, 'flat', 'dark')), code: dots(5, 'dot') + '\n' + dots(5, 'flat', 'light') }
        ] }
    ],
    props: [
      ['data-background', 'red · red-light · black · gray', 'red', 'Фон и цвет текста; ставится на блок или на отдельный <code>.banner__slide</code>'],
      ['data-platform', 'desktop · tablet-1024 · tablet-768 · mobile', 'по ширине экрана', 'Platform 1280 · 1024 · 768 · 360 (1600 — по ширине экрана): колонка текста 480 · 368, ниже — столбик'],
      ['data-is-image-full-width', 'атрибут', '—', 'Desktop: картинка 448 на всю высоту вместо 16 : 10 по центру'],
      ['data-carousel', 'атрибут', '—', 'Несколько слайдов: поля под стрелки, точки под баннером'],
      ['data-pagination-top-in', 'атрибут', '—', 'Пагинация полосками внутри слайда, сверху'],
      ['data-show-next-slide', 'атрибут', '—', '360: слайд уже блока, виден край следующего'],
      ['.banner__pagination · data-type', 'flat', 'dot', 'Точки или полоски; текущий слайд — <code>aria-current="true"</code> у <code>.banner__dot</code>'],
      ['.banner__pagination · data-static-colors', 'light · dark', '—', 'Статичные цвета вместо Brand Red и Grey 2'],
      ['.banner__arrow', 'часть', '—', 'Стрелки карусели: <code>.nav-arrow</code> white large']
    ],
    init: function (root) {
      root.querySelectorAll('.banner[data-carousel]').forEach(function (b) {
        var track = b.querySelector('.banner__track'), slides = track.children, marks = b.querySelectorAll('.banner__dot');
        function current() { var best = 0, min = Infinity; for (var i = 0; i < slides.length; i++) { var d = Math.abs(slides[i].offsetLeft - track.offsetLeft - track.scrollLeft); if (d < min) { min = d; best = i; } } return best; }
        function sync() { var c = current(); marks.forEach(function (m, i) { if (i === c) m.setAttribute('aria-current', 'true'); else m.removeAttribute('aria-current'); }); }
        b.addEventListener('click', function (e) {
          var a = e.target.closest('.banner__arrow'); if (!a) return;
          var next = (current() + (a.getAttribute('data-direction') === 'left' ? -1 : 1) + slides.length) % slides.length;
          track.scrollTo({ left: slides[next].offsetLeft - track.offsetLeft, behavior: 'smooth' });
        });
        track.addEventListener('scroll', sync, { passive: true });
      });
    }
  });
})(window.STAND);
