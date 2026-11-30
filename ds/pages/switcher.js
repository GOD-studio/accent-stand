(function (S) {
  'use strict';
  var I = S.icon, h = S.h;
  S.page('switcher', {
    title: 'Switcher', lead: 'Переключатель «включено / выключено». Действует сразу, без кнопки подтверждения.',
    sections: [{ title: 'Состояния', groups: [{ label: 'Выключен · включён', html: '<label class="switcher"><span>Название настройки</span><input type="checkbox"><span class="switcher__body"></span></label>\n<label class="switcher"><span>Название настройки</span><input type="checkbox" checked><span class="switcher__body"></span></label>' }] }],
    props: [['input checked', 'атрибут', '—', 'Включённое состояние']]
  });
})(window.STAND);
