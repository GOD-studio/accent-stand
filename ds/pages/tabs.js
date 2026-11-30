(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.addIcons({ 'chevron-left': 'M15 6l-6 6l6 6' });
  var T = 'Название вкладки', TWO = [T, T], THREE = [T, T, T];
  /* Одна вкладка в нужном состоянии: sel — активная, state — hover | pressed */
  function tab(o) { o = o || {}; return '\n  <button class="tabs__tab" role="tab" aria-selected="' + !!o.sel + '"' + (o.state ? ' data-state="' + o.state + '"' : '') + '>' + (o.icon ? I('components') : '') + (o.label || T) + (o.counter ? '<span class="tabs__counter">1</span>' : '') + (o.bubble ? '<span class="notification-badge" role="status" aria-label="Есть новое"></span>' : '') + '</button>'; }
  function tabs(attrs, list) { return '<div class="tabs" role="tablist"' + (attrs || '') + '>' + list.map(tab).join('') + '\n</div>'; }
  function onRed(html) { return '<div style="display:flex;padding:24px;border-radius:var(--corner-radius-l);background:var(--basic-brand-red)">\n' + html + '\n</div>'; }
  function box(w, html) { return '<div style="width:' + w + 'px;max-width:100%">\n' + html + '\n</div>'; }
  var STATES = [{ sel: true, label: 'Active' }, { label: 'Passive' }, { label: 'Hover', state: 'hover' }, { label: 'Pressed', state: 'pressed' }];
  var ARROWS = '\n  <button class="tabs__arrow" type="button" data-side="left" aria-label="Назад" hidden>' + I('chevron-left') + '</button>\n  <button class="tabs__arrow" type="button" aria-label="Дальше">' + I('chevron-right') + '</button>';

  S.page('tabs', {
    title: 'Tabs',
    lead: 'Переключатель разделов одного уровня. Активная вкладка — белая плашка на дорожке; неактивные приглушены и проявляются при наведении.',
    sections: [
      { title: 'Размеры', groups: [
        { label: 'Size medium — дорожка 44, вкладка 36', html: h.tabs('', TWO) },
        { label: 'Size large — дорожка 72, вкладка 56', html: h.tabs('', TWO, { size: 'large' }) },
        { label: 'Size large · Platform mobile — дорожка 60, вкладка 48', note: 'На экранах уже 768 большая дорожка становится ниже сама; data-platform="mobile" включает этот вид принудительно.', html: h.tabs('', TWO, { size: 'large', platform: 'mobile' }) }
      ] },
      { title: 'Темы', note: 'tabColorTheme задаёт цвет дорожки: White — на белом фоне, Gray — на сером, Red — на красном и на фото.', groups: [
        { label: 'White', html: h.tabs('', TWO) + '\n' + h.tabs('', TWO, { size: 'large' }) },
        { label: 'Gray', surface: 'gray', html: h.tabs('gray', TWO) + '\n' + h.tabs('gray', TWO, { size: 'large' }) },
        { label: 'Red', layout: 'column', html: onRed(h.tabs('red', TWO) + '\n' + h.tabs('red', TWO, { size: 'large' })) }
      ] },
      { title: 'Ширина', groups: [
        { label: 'autoWidth yes — по содержимому', html: h.tabs('', THREE) },
        { label: 'autoWidth no — вкладки делят ширину поровну', layout: 'start', html: box(304, h.tabs('', ['Вкладка', 'Вкладка'], { autoWidth: false })) + '\n' + box(400, h.tabs('', ['Вкладка', 'Вкладка'], { autoWidth: false, size: 'large' })) }
      ] },
      { title: 'Вкладка', note: 'Состояния .Elements/Tab. В витрине Hover и Pressed показаны принудительно.', groups: [
        { label: 'Active · Passive · Hover · Pressed', html: tabs('', STATES) },
        { label: 'Тема Red', layout: 'column', html: onRed(tabs(' data-color-theme="red"', STATES)) },
        { label: 'С иконкой · medium и large', html: h.tabs('', TWO, { icon: 'components' }) + '\n' + h.tabs('', TWO, { icon: 'components', size: 'large' }) },
        { label: 'Счётчик и точка-уведомление', note: 'hasCounter — число цвета Grey 3 после названия, hasBubble — NotificationBadge small.', html: tabs('', [{ sel: true, counter: true }, { counter: true, bubble: true }]) + '\n' + tabs(' data-size="large"', [{ sel: true, counter: true }, { counter: true, bubble: true }]) }
      ] },
      { title: 'Прокрутка', note: 'Когда вкладки не помещаются, лента прокручивается: у края появляется тень со стрелкой. Левая стрелка показывается после сдвига.', groups: [
        { label: 'Scroll yes', layout: 'start', html: box(362, h.tabs('', [T, T, T, T, T], { after: ARROWS })) + '\n' + box(482, h.tabs('gray', [T, T, T, T, T], { size: 'large', after: ARROWS })) },
        { label: 'Scroll yes · тема Red', layout: 'column', html: onRed(box(362, h.tabs('red', [T, T, T, T, T], { after: ARROWS }))) }
      ] },
      { title: 'Shimmer', groups: [
        { label: 'Medium · Large', html: '<div class="tabs" data-shimmer aria-hidden="true"></div>\n<div class="tabs" data-size="large" data-shimmer aria-hidden="true"></div>' }
      ] }
    ],
    props: [
      ['.tabs · data-size', 'medium · large', 'medium', 'Дорожка 44 / вкладка 36 или 72 / 56 (на мобильном 60 / 48)'],
      ['.tabs · data-color-theme', 'white · gray · red', 'white', 'Фон дорожки: Grey 0, Grey 1 или чёрный 20 % для красного фона'],
      ['.tabs · data-auto-width', 'no', 'yes', 'no — дорожка на всю ширину, вкладки делят её поровну'],
      ['.tabs · data-platform', 'mobile', '—', 'Принудительно мобильный вид большой дорожки'],
      ['.tabs · data-shimmer', 'атрибут', '—', 'Скелетон загрузки: пустая дорожка'],
      ['.tabs__tab · aria-selected', 'true · false', 'false', 'Активная вкладка'],
      ['.tabs__tab · .icon', 'иконка слева', '—', 'With Icon: 16 в ячейке 20, у large — 24 в ячейке 32'],
      ['.tabs__counter', 'span', '—', 'hasCounter: число после названия'],
      ['.tabs__tab · .notification-badge', 'span', '—', 'hasBubble: точка-уведомление'],
      ['.tabs__arrow', 'button', '—', 'Тень со стрелкой у края прокручиваемой ленты; data-side="left" — слева, hidden — скрыта'],
      ['.tabs__tab · data-state', 'hover · pressed', '—', 'Только для витрины: показать состояние без наведения']
    ],
    init: function (root) {
      root.querySelectorAll('.tabs').forEach(function (t) {
        var right = t.querySelector('.tabs__arrow:not([data-side])'), left = t.querySelector('.tabs__arrow[data-side="left"]');
        if (!right || !left) return;
        function update() { left.hidden = t.scrollLeft < 2; right.hidden = t.scrollLeft + t.clientWidth > t.scrollWidth - 2; }
        t.addEventListener('scroll', update);
        right.addEventListener('click', function () { t.scrollBy({ left: 160, behavior: 'smooth' }); });
        left.addEventListener('click', function () { t.scrollBy({ left: -160, behavior: 'smooth' }); });
        update();
      });
    }
  });
})(window.STAND);
