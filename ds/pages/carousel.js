(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({ 'chevron-left': 'M15 6L9 12L15 18', 'arrow-right': 'M5 12H19M13 6L19 12L13 18' });
  /* карточка слота — компонент Card с иллюстрацией */
  var CARD = '<a class="card" href="#carousel">\n        <span class="card__content"><img class="card__image" src="../assets/placeholder.png?v=2" alt=""></span>\n        <span class="card__text"><span class="card__titles"><span class="card__title">Заголовок карточки</span><span class="card__subtitle">Описание карточки</span></span><span class="card__arrow">' + I('arrow-right') + '</span></span>\n      </a>';
  function dots(n) { var d = ''; for (var i = 0; i < n; i++) d += '<span class="carousel__dot"' + (i === 0 ? ' aria-current="true"' : '') + '></span>'; return d; }
  function arrow(theme, dir) { return '<button class="nav-arrow carousel__arrow" type="button" data-theme="' + theme + '" data-direction="' + dir + '" aria-label="' + (dir === 'left' ? 'Назад' : 'Вперёд') + '">' + I('chevron-' + dir) + '</button>'; }
  /* theme light | red · n — число карточек */
  function carousel(theme, n) {
    var cards = []; for (var i = 0; i < n; i++) cards.push('      ' + CARD);
    return '<div class="carousel"' + (theme === 'red' ? ' data-nav-theme="red"' : '') + ' role="group" aria-roledescription="carousel" aria-label="Карточки">\n  <div class="carousel__row">\n    <div class="carousel__content">\n' + cards.join('\n') + '\n    </div>\n    ' +
      arrow(theme === 'red' ? 'red' : 'white', 'left') + '\n    ' + arrow(theme === 'red' ? 'red' : 'white', 'right') + '\n  </div>\n  <div class="carousel__pagination" aria-hidden="true">' + dots(5) + '</div>\n</div>';
  }
  function code(theme) { return carousel(theme, 2).replace(/(      <a class="card"[\s\S]*?<\/a>\n)(      <a class="card"[\s\S]*?<\/a>)/, '$1      <!-- …ещё карточки… -->'); }
  S.page('carousel', {
    title: 'Carousel',
    lead: 'Карусель карточек: ряд листается прокруткой и стрелками, точки показывают текущий экран. В слот кладут свои карточки — они делят ширину ряда поровну.',
    sections: [
      { title: 'navTheme', note: 'light — белые стрелки с тенью и красная текущая точка. red — красные стрелки и белые точки: для тёмного и цветного фона. Стрелки стоят по центру краёв ряда и выступают в поля блока.',
        groups: [
          { label: 'light', layout: 'column', surface: 'gray', html: carousel('light', 8), code: code('light') },
          { label: 'red', layout: 'column', html: '<div style="padding:24px;border-radius:var(--corner-radius-xl);background:var(--static-stc-black)">\n' + carousel('red', 8) + '\n</div>', code: code('red') }
        ] },
      { title: 'Ширина', note: 'В ряду шириной от 1120 — четыре карточки; уже — три, две и одна: карточка не сжимается меньше 265.',
        groups: [
          { label: 'Ряд 550 — две карточки · ряд 288 — одна', layout: 'top', surface: 'gray', html: '<div style="width:590px">\n' + carousel('light', 6) + '\n</div>\n<div style="width:328px">\n' + carousel('light', 3) + '\n</div>', code: code('light') }
        ] }
    ],
    props: [
      ['data-nav-theme', 'red', 'light', 'Цвет точек; стрелкам в разметке ставится <code>data-theme</code> white или red'],
      ['.carousel__content', 'слот', '—', 'Карточки: любые блоки, ширину делят поровну'],
      ['.carousel__arrow', 'часть', '—', 'Стрелки: <code>.nav-arrow</code> middle с <code>data-direction</code> left и right'],
      ['.carousel__pagination', 'часть', '—', 'Точки <code>.carousel__dot</code> по числу экранов; текущая — <code>aria-current="true"</code>']
    ],
    init: function (root) {
      root.querySelectorAll('.carousel').forEach(function (c) {
        var track = c.querySelector('.carousel__content'), box = c.querySelector('.carousel__pagination');
        /* шаг — ширина видимого ряда вместе с зазором; экранов — сколько раз ряд укладывается в ленту */
        function step() { return track.clientWidth - 20; }
        function pages() { return Math.max(1, Math.ceil((track.scrollWidth - 20) / step() - 0.01)); }
        function current() { var max = track.scrollWidth - track.clientWidth; return max > 0 && track.scrollLeft >= max - 2 ? pages() - 1 : Math.round(track.scrollLeft / step()); }
        function sync() {
          var n = pages(), cur = current();
          if (box.children.length !== n) { var d = ''; for (var i = 0; i < n; i++) d += '<span class="carousel__dot"></span>'; box.innerHTML = d; }
          Array.prototype.forEach.call(box.children, function (m, i) { if (i === cur) m.setAttribute('aria-current', 'true'); else m.removeAttribute('aria-current'); });
        }
        /* лента зациклена: с последнего экрана стрелка «вперёд» возвращает к первому */
        c.addEventListener('click', function (e) {
          var a = e.target.closest('.carousel__arrow'); if (!a) return;
          var back = a.getAttribute('data-direction') === 'left', cur = current(), last = pages() - 1;
          if (back && cur === 0) track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
          else if (!back && cur === last) track.scrollTo({ left: 0, behavior: 'smooth' });
          else track.scrollBy({ left: (back ? -1 : 1) * step(), behavior: 'smooth' });
        });
        track.addEventListener('scroll', sync, { passive: true });
        sync();
      });
    }
  });
})(window.STAND);
