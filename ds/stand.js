/* Общие части дизайн-стенда ACCENT: логотип, иконки, верхняя полоса, переключатель темы */
(function () {
  'use strict';
  var S = window.STAND = {};
  /* Настройки стенда. figma — ссылка на файл Accent UI Kit для просмотра, открывается с обложки.
     Пусто — кнопка «Открыть в Figma» недоступна. */
  S.CONFIG = { figma: 'https://www.figma.com/design/B3b9qfODvZYLfE59IkJJlb/Accent-UI-Kit?node-id=1921-4' };
  S.LOGO = "<svg class=\"logo\" viewBox=\"0 0 236 48\" width=\"177\" height=\"36\"><path d=\"M114.685 10.0988C119.62 10.0988 122.601 11.8249 125.168 14.2706L122.144 17.7473C120.004 15.7587 117.704 14.4216 114.646 14.4216C109.521 14.4216 105.806 18.6273 105.806 23.9466C105.806 29.2658 109.516 33.4716 114.646 33.4716C117.938 33.4716 120.038 32.1344 122.338 29.9902L125.357 33.0534C122.566 35.9611 119.503 37.7991 114.495 37.7991C106.691 37.799 100.876 31.7162 100.876 23.9513L100.88 23.5908C101.055 16.1391 106.706 10.0988 114.685 10.0988Z\" fill=\"currentColor\"/><path d=\"M142.696 10.0988C147.631 10.0988 150.612 11.825 153.179 14.2706L150.155 17.7473C148.015 15.7587 145.715 14.4216 142.657 14.4216C137.532 14.4217 133.823 18.6274 133.823 23.9466C133.823 29.2658 137.532 33.4715 142.657 33.4716C145.949 33.4716 148.049 32.1344 150.349 29.9902L153.369 33.0534C150.578 35.9611 147.515 37.7991 142.507 37.7991C134.703 37.7991 128.888 31.7162 128.888 23.9513L128.892 23.5908C129.066 16.1391 134.717 10.0989 142.696 10.0988Z\" fill=\"currentColor\"/><path d=\"M235.988 14.9222H227.498V37.342H222.753V14.9222H214.263V10.5609H235.988V14.9222Z\" fill=\"currentColor\"/><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M98.4886 37.3373H93.5194L90.8016 30.8752H78.1355L75.3783 37.3373H70.56L82.3411 10.3664H86.7075L98.4886 37.3373ZM79.8614 26.7033H89.0803L84.4514 15.9872L79.8614 26.7033Z\" fill=\"currentColor\"/><path d=\"M178.779 14.7666H163.633V21.7294H177.058V25.9402H163.633V33.1313H178.973V37.3373H158.926V10.5609H178.779V14.7666Z\" fill=\"currentColor\"/><path d=\"M204.291 29.0761V10.5609H208.92V37.3373H204.982L190.215 18.2869V37.3373H185.586V10.5609H189.947L204.291 29.0761Z\" fill=\"currentColor\"/><path d=\"M57.623 0H10.391V48H57.623V0Z\" fill=\"#E8171F\"/><path d=\"M5.19552 0H0V16.32H5.19552V0Z\" fill=\"currentColor\"/></svg>";
  /* Глифы со страницы Icon (набор Tabler, штрих по оси Size Icon) */
  S.ICONS = {
    'home': 'M19 8.71l-5.333 -4.148a2.666 2.666 0 0 0 -3.274 0l-5.334 4.148a2.665 2.665 0 0 0 -1.029 2.105v7.2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-7.2c0 -.823 -.38 -1.6 -1.03 -2.105M16 15c-2.21 1.333 -5.792 1.333 -8 0',
    'chevron-right': 'M9 6l6 6l-6 6',
    'chevron-down': 'M6 9l6 6l6 -6',
    'components': 'M3 12l3 3l3 -3l-3 -3zM15 12l3 3l3 -3l-3 -3zM9 6l3 3l3 -3l-3 -3zM9 18l3 3l3 -3l-3 -3z',
    'layout-dashboard': 'M5 4h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1M5 16h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1M15 12h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1M15 4h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1',
    'palette': 'M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25M8.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0M12.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0M16.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
    'typography': 'M4 20l3 0M14 20l7 0M6.9 15l6.9 0M10.2 6.3l5.8 13.7M5 20l6 -16l2 0l7 16',
    'layout-grid': 'M4 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1zM14 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1zM4 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1zM14 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z',
    'icons': 'M6.5 6.5m-3.5 0a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0M2.5 21h8l-4 -7zM14 3l7 7M14 10l7 -7M14 14h7v7h-7z',
    'photo': 'M15 8h.01M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12zM3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3',
    'code': 'M7 8l-4 4l4 4M17 8l4 4l-4 4M14 4l-4 16',
    'copy': 'M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667zM4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1',
    'check': 'M5 12l5 5l10 -10',
    'external-link': 'M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6M11 13l9 -9M15 4h5v5'
  };
  S.icon = function (name, size) {
    return '<span class="icon"' + (size ? ' data-size-icon="' + size + '"' : '') + ' aria-hidden="true"><svg viewBox="0 0 24 24"><path d="' + (S.ICONS[name] || S.ICONS.components) + '"/></svg></span>';
  };
  /* Тема: data-theme на html, выбор хранится в браузере */
  var KEY = 'accent-stand-theme';
  S.setTheme = function (t) { document.documentElement.setAttribute('data-theme', t); try { localStorage.setItem(KEY, t); } catch (e) {} };
  var saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  var q = /[?&]theme=(dark|light)/.exec(location.search); if (q) saved = q[1];
  document.documentElement.setAttribute('data-theme', saved === 'dark' ? 'dark' : 'light');
  /* Верхняя полоса (Stand / Top bar) */
  S.topbar = function (root) {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return '<header class="stand-bar"><a class="stand-bar__brand t-caption-medium-wide" href="' + (root || '') + 'index.html">ACCENT | Design stand</a>' +
      '<label class="switcher" data-theme="on-gray"><span>Тёмная тема</span><input type="checkbox" id="stand-theme"' + (dark ? ' checked' : '') + '><span class="switcher__body"></span></label></header>';
  };
  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'stand-theme') S.setTheme(e.target.checked ? 'dark' : 'light'); });
})();
