/* ACCENT · личный кабинет · поведение примера страницы.
   Только то, что нужно показать макет: иконки, меню, выпадающие списки, расширенный поиск,
   переключение состояний и темы. Запросов, проверок полей и логики кабинета здесь нет. */
(function () {
  'use strict';
  var doc = document, html = doc.documentElement, body = doc.body;
  var ICONS = window.LK_ICONS || {};
  function each(sel, fn, root) { Array.prototype.forEach.call((root || doc).querySelectorAll(sel), fn); }
  function glyph(name) { return '<svg viewBox="0 0 24 24"><path d="' + (ICONS[name] || '') + '"/></svg>'; }

  /* Иконки: <span class="icon" data-icon="имя"> — глиф из набора ACCENT DS. Логотип: data-logo */
  each('[data-icon]', function (el) { el.innerHTML = glyph(el.getAttribute('data-icon')); });
  each('[data-logo]', function (el) { el.innerHTML = window.LK_LOGO || ''; });

  /* Тема: ?theme=dark или переключатель служебной панели */
  var params = new URLSearchParams(location.search);
  function setTheme(t) { html.setAttribute('data-theme', t); var sw = doc.getElementById('lk-theme'); if (sw) sw.checked = t === 'dark'; }
  setTheme(params.get('theme') === 'dark' ? 'dark' : 'light');

  /* Состояние страницы: ?view=list | empty | nofound | loading | error. Блок виден, если его data-show содержит состояние */
  var VIEWS = ['list', 'empty', 'nofound', 'loading', 'error'];
  function setView(v) {
    if (VIEWS.indexOf(v) < 0) v = 'list';
    body.setAttribute('data-view', v);
    each('[data-show]', function (el) { el.hidden = el.getAttribute('data-show').split(' ').indexOf(v) < 0; });
    each('[data-view-go]', function (tab) { tab.setAttribute('aria-selected', String(tab.getAttribute('data-view-go') === v)); });
  }
  setView(params.get('view') || 'list');
  if (params.get('demo') === 'off') each('.lk-demo', function (el) { el.hidden = true; });
  /* ?advanced=open — расширенный поиск раскрыт сразу */
  if (params.get('advanced') === 'open') each('[data-toggle]', function (b) { doc.getElementById(b.getAttribute('data-toggle')).hidden = false; b.setAttribute('aria-expanded', 'true'); });

  function closeLists(except) {
    each('.select [aria-expanded="true"]', function (c) { if (c !== except) c.setAttribute('aria-expanded', 'false'); });
  }
  function setNav(open) {
    if (open) body.setAttribute('data-nav', 'open'); else body.removeAttribute('data-nav');
    each('.lk-burger', function (b) { b.setAttribute('aria-expanded', String(open)); b.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню'); });
  }

  doc.addEventListener('change', function (e) { if (e.target.id === 'lk-theme') setTheme(e.target.checked ? 'dark' : 'light'); });

  doc.addEventListener('click', function (e) {
    var t = e.target, el;

    /* ссылки примера никуда не ведут */
    el = t.closest('a[href="#"]'); if (el) e.preventDefault();

    el = t.closest('[data-view-go]'); if (el) { setView(el.getAttribute('data-view-go')); return; }

    /* Sidebar: свернуть и развернуть */
    el = t.closest('.sidebar__collapse');
    if (el) {
      var bar = el.closest('.sidebar'), collapse = bar.getAttribute('data-state') !== 'collapsed';
      bar.setAttribute('data-state', collapse ? 'collapsed' : 'open');
      each('.item', function (it) { if (collapse) it.setAttribute('data-with-icon', 'only'); else it.removeAttribute('data-with-icon'); }, bar);
      el.setAttribute('data-direction', collapse ? 'right' : 'left');
      el.setAttribute('aria-expanded', String(!collapse));
      el.setAttribute('aria-label', collapse ? 'Развернуть меню' : 'Свернуть меню');
      el.querySelector('.icon').innerHTML = glyph(collapse ? 'chevron-right' : 'chevron-left');
      return;
    }

    /* Меню на узком экране */
    if (t.closest('.lk-burger')) { setNav(body.getAttribute('data-nav') !== 'open'); return; }
    if (t.closest('.lk-scrim') || t.closest('.sidebar .item')) setNav(false);

    /* Расширенный поиск */
    el = t.closest('[data-toggle]');
    if (el) {
      var panel = doc.getElementById(el.getAttribute('data-toggle')), open = panel.hidden;
      panel.hidden = !open; el.setAttribute('aria-expanded', String(open));
      return;
    }

    /* Select: раскрыть список, выбрать пункт */
    el = t.closest('.select [role="option"]');
    if (el) {
      var control = el.closest('.select').querySelector('.textfield__control');
      control.value = el.textContent.trim(); control.setAttribute('aria-expanded', 'false');
      return;
    }
    el = t.closest('.select .textfield');
    if (el) {
      e.preventDefault();
      var c = el.querySelector('.textfield__control'), was = c.getAttribute('aria-expanded') === 'true';
      closeLists(c); c.setAttribute('aria-expanded', String(!was));
      return;
    }
    closeLists();
  });

  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeLists(); setNav(false); } });
})();
