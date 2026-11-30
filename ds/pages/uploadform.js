(function (S) {
  'use strict';
  var I = S.icon;
  S.addIcons({
    'x': 'M18 6L6 18M6 6L18 18',
    'upload': 'M4 17V19C4 19.5304 4.21071 20.0391 4.58579 20.4142C4.96086 20.7893 5.46957 21 6 21H18C18.5304 21 19.0391 20.7893 19.4142 20.4142C19.7893 20.0391 20 19.5304 20 19V17M17 9L12 4L7 9M12 4V16',
    'download': 'M4 17V19C4 19.5304 4.21071 20.0391 4.58579 20.4142C4.96086 20.7893 5.46957 21 6 21H18C18.5304 21 19.0391 20.7893 19.4142 20.4142C19.7893 20.0391 20 19.5304 20 19V17M17 11L12 16L7 11M12 16V4',
    'paperclip': 'M15 7.00045L8.50001 13.5005C8.10218 13.8983 7.87869 14.4378 7.87869 15.0005C7.87869 15.5631 8.10218 16.1026 8.50001 16.5005C8.89783 16.8983 9.4374 17.1218 10 17.1218C10.5626 17.1218 11.1022 16.8983 11.5 16.5005L18 10.0005C18.7957 9.2048 19.2427 8.12567 19.2427 7.00045C19.2427 5.87523 18.7957 4.7961 18 4.00045C17.2044 3.2048 16.1252 2.75781 15 2.75781C13.8748 2.75781 12.7957 3.2048 12 4.00045L5.50001 10.5005C4.30653 11.6939 3.63605 13.3126 3.63605 15.0005C3.63605 16.6883 4.30653 18.307 5.50001 19.5005C6.69348 20.6939 8.31218 21.3644 10 21.3644C11.6878 21.3644 13.3065 20.6939 14.5 19.5005L21 13.0005',
    'alert-triangle': 'M12 9.00045V13.0004M12 17.0004H12.01M10.24 3.95745L1.81802 18.0174C1.64449 18.3181 1.5527 18.659 1.55177 19.0062C1.55083 19.3534 1.64078 19.6948 1.81268 19.9964C1.98458 20.298 2.23244 20.5494 2.53162 20.7256C2.83079 20.9017 3.17086 20.9965 3.51802 21.0004H20.363C20.7102 20.9965 21.0502 20.9017 21.3494 20.7256C21.6486 20.5494 21.8965 20.298 22.0684 19.9964C22.2403 19.6948 22.3302 19.3534 22.3293 19.0062C22.3283 18.659 22.2365 18.3181 22.063 18.0174L13.64 3.95745C13.4627 3.66544 13.2131 3.42404 12.9153 3.25651C12.6176 3.08898 12.2817 3.00098 11.94 3.00098C11.5984 3.00098 11.2625 3.08898 10.9647 3.25651C10.667 3.42404 10.4174 3.66544 10.24 3.95745Z'
  });
  var KIND = { pdf: 'PDF', xls: 'XLS', doc: 'DOC', ppt: 'PPT', image: 'PNG', 'default': 'XXX' };
  var STATUS = { 'in-progress': ['загрузка 32%', 32], checking: ['проверка файла…', 32], ready: ['файл загружен', 100], error: ['Ошибка', 0], disabled: ['загрузка 32%', 32] };
  /* o: state (default | error | disabled) */
  function field(o) {
    o = o || {};
    return '<div class="upload-field"' + (o.state === 'error' ? ' data-state="error"' : '') + '>\n  <label class="upload-field__content">\n    <input class="upload-field__control" type="file" multiple' + (o.state === 'error' ? ' aria-invalid="true"' : '') + (o.state === 'disabled' ? ' disabled' : '') + '>\n    <span class="upload-field__icon">' + I('upload') + '</span>\n    <span class="upload-field__text"><span class="upload-field__link">Выберите файлы</span><span>или переместите их сюда' + (o.state === 'error' ? '<span class="upload-field__required">*</span>' : '') + '</span></span>\n    <span class="upload-field__info">Дополнительная информация</span>\n  </label>' +
      (o.state === 'error' ? '\n  <span class="upload-field__error">Выберите файл или перетащите сюда</span>' : '') + '\n</div>';
  }
  /* o: ext, state, scale (false — без шкалы), download (false — без кнопки), tag — li для списка формы */
  function file(o) {
    o = o || {};
    var ext = o.ext || 'default', state = o.state || 'in-progress', st = STATUS[state], off = state === 'disabled' ? ' disabled' : '', tag = o.tag || 'div', p = o.tag ? '    ' : '';
    return p + '<' + tag + ' class="upload-file-item" data-extension="' + ext + '" data-state="' + state + '">\n' + p + '  <div class="upload-file-item__row">\n' + p + '    <span class="upload-file-item__icon">' + (ext === 'image' ? I('photo', 32) : ext === 'default' ? I('paperclip') : '') + '</span>\n' + p +
      '    <div class="upload-file-item__text">\n' + p + '      <span class="upload-file-item__name">Название файла.pdf</span>\n' + p + '      <span class="upload-file-item__caption"><span>' + KIND[ext] + '</span><span>0,0 MB</span><span class="upload-file-item__status">' + st[0] + '</span></span>\n' + p + '    </div>\n' + p +
      '    <div class="upload-file-item__actions">' + (o.download === false ? '' : '\n' + p + '      <button class="upload-file-item__download" type="button" aria-label="Скачать файл"' + off + '>' + I('download') + '</button>') + '\n' + p + '      <button class="upload-file-item__close" type="button" aria-label="Убрать файл"' + off + '>' + I('x') + '</button>\n' + p + '    </div>\n' + p + '  </div>' +
      (o.scale === false ? '' : '\n' + p + '  <progress class="upload-file-item__scale" max="100" value="' + st[1] + '" aria-label="Загрузка файла"></progress>') + '\n' + p + '</' + tag + '>';
  }
  /* предупреждение формы — Notification Type warning, только заголовок */
  function note(text) { return '  <div class="notification" role="status" data-type="warning">\n    <span class="notification__icon">' + I('alert-triangle') + '</span>\n    <div class="notification__body">\n      <p class="notification__title">' + text + '</p>\n    </div>\n  </div>'; }
  function form(o) {
    o = o || {};
    var files = (o.files || []).map(function (f) { f.tag = 'li'; return file(f); }).join('\n');
    return '<div class="upload-form">\n' + field().replace(/^/gm, '  ') + '\n  <ul class="upload-form__files">' + (files ? '\n' + files + '\n  ' : '') + '</ul>' + (o.errors ? '\n' + note('Количество файлов больше 10') + '\n' + note('Общий размер файлов больше 7 МБ') : '') + '\n</div>';
  }
  /* блоки шириной 456, как варианты в Figma */
  function w(html, live) { return '<div style="width:456px;max-width:100%"' + (live ? ' data-live' : '') + '>' + html + '</div>'; }
  function g(label, list, x) { x = x || {}; return { label: label, layout: 'top', note: x.note, html: list.map(function (h) { return w(h, x.live); }).join('\n'), code: list.join('\n\n') }; }
  S.page('uploadform', {
    title: 'UploadForm',
    lead: 'Форма загрузки файлов: зона выбора и перетаскивания, под ней список файлов с ходом загрузки. Ошибки формы — количество и общий размер файлов — показываются уведомлениями под списком.',
    sections: [
      { title: 'UploadForm', groups: [
        g('errors no · errors yes', [form({ files: [{ ext: 'pdf' }, { ext: 'xls' }] }), form({ files: [{ ext: 'pdf', state: 'ready' }, { ext: 'xls', state: 'ready' }], errors: true })])
      ] },
      { title: 'UploadField', note: 'Зона выбора файлов. Внутри настоящий input type="file": открывается нажатием и с клавиатуры.', groups: [
        g('state default · error · disabled', [field(), field({ state: 'error' }), field({ state: 'disabled' })])
      ] },
      { title: 'UploadFileItem · State', note: 'Строка файла: значок формата, название, тип, размер и ход загрузки. Справа — скачать и убрать.', groups: [
        g('in progress · checking · ready', [file({ ext: 'pdf' }), file({ ext: 'pdf', state: 'checking' }), file({ ext: 'pdf', state: 'ready' })]),
        g('error · disabled', [file({ ext: 'pdf', state: 'error' }), file({ ext: 'pdf', state: 'disabled' })]),
        g('Без шкалы (Show scale) · без кнопки скачивания', [file({ ext: 'pdf', state: 'ready', scale: false }), file({ ext: 'pdf', state: 'ready', download: false })])
      ] },
      { title: 'UploadFileItem · Extension', note: 'Значок по типу файла; для остальных типов — скрепка.', groups: [
        g('pdf · xls · doc · ppt · image · default', ['pdf', 'xls', 'doc', 'ppt', 'image', 'default'].map(function (e) { return file({ ext: e }); }))
      ] },
      { title: 'Живой пример', note: 'Выберите файлы или перетащите их в зону: они встанут в список, крестик убирает файл. Больше трёх файлов — предупреждение.', groups: [
        g('Форма загрузки', [form()], { live: true })
      ] }
    ],
    props: [
      ['.upload-form__files', 'часть, ul', '—', 'Список загруженных файлов (Uploaded Files)'],
      ['.upload-field · data-state', 'error', 'default', 'Ошибка зоны выбора: красная рамка и текст .upload-field__error'],
      ['.upload-field · disabled', 'атрибут input', '—', 'Недоступная зона выбора'],
      ['.upload-file-item · data-extension', 'pdf · xls · doc · ppt · image · default', 'default', 'Значок формата файла'],
      ['.upload-file-item · data-state', 'in-progress · checking · ready · error · disabled', 'in-progress', 'Ход загрузки файла'],
      ['.upload-file-item__scale', 'часть, progress', '—', 'Шкала загрузки (Show scale); value — процент'],
      ['.upload-file-item__download', 'часть, button', '—', 'Скачать файл'],
      ['.upload-file-item__close', 'часть, button', '—', 'Убрать файл из списка']
    ],
    init: function (root) {
      var EXT = { pdf: 'pdf', xls: 'xls', xlsx: 'xls', csv: 'xls', doc: 'doc', docx: 'doc', rtf: 'doc', ppt: 'ppt', pptx: 'ppt', png: 'image', jpg: 'image', jpeg: 'image', gif: 'image', webp: 'image', svg: 'image' };
      function add(formEl, list) {
        var ul = formEl.querySelector('.upload-form__files');
        Array.prototype.forEach.call(list, function (f) {
          var e = (f.name.split('.').pop() || '').toLowerCase(), box = document.createElement('ul');
          box.innerHTML = file({ ext: EXT[e] || 'default', state: 'ready', download: false, tag: 'li' });
          var li = box.firstElementChild, cap = li.querySelector('.upload-file-item__caption').children;
          li.querySelector('.upload-file-item__name').textContent = f.name;
          cap[0].textContent = (e || 'файл').toUpperCase(); cap[1].textContent = (f.size / 1048576).toFixed(1).replace('.', ',') + ' MB';
          ul.appendChild(li);
        });
        warn(formEl);
      }
      function warn(formEl) {
        var n = formEl.querySelectorAll('.upload-file-item').length, old = formEl.querySelector('.notification');
        if (old) old.remove();
        if (n > 3) formEl.insertAdjacentHTML('beforeend', note('Количество файлов больше 3'));
      }
      root.addEventListener('change', function (e) {
        var c = e.target; if (!c.classList || !c.classList.contains('upload-field__control')) return;
        var f = c.closest('[data-live] .upload-form'); if (f) { add(f, c.files); c.value = ''; }
      });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-live] .upload-file-item__close'); if (!b) return;
        var f = b.closest('.upload-form'); b.closest('.upload-file-item').remove(); warn(f);
      });
      root.addEventListener('dragover', function (e) { if (e.target.closest('[data-live] .upload-field__content')) e.preventDefault(); });
      root.addEventListener('drop', function (e) {
        var z = e.target.closest('[data-live] .upload-field__content'); if (!z) return;
        e.preventDefault(); add(z.closest('.upload-form'), e.dataTransfer.files);
      });
    }
  });
})(window.STAND);
