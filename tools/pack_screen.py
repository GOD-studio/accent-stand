#!/usr/bin/env python3
"""Архив экрана Flow для разработки: вёрстка страницы, инструкция и копия стилей ACCENT DS.

Запуск из корня стенда:  python3 tools/pack_screen.py flow/lk/screens/claims accent-lk-claims 2026-12-14
Кладёт flow/lk/screens/<экран>/download/<имя>-<дата>.zip. Внутри — папка <имя>-<дата>/:
index.html, spec.html, lk.css, lk.js, lk-icons.js, ds/tokens.css, ds/components.css, assets/placeholder.png.
Пути к стилям стенда (../../../../ds/) переписываются на локальные (ds/), метки ?v= убираются.
Выложенный архив не меняется: новая версия — новая дата в имени. Существующий файл скрипт не перезаписывает."""
import pathlib, re, sys, zipfile

root = pathlib.Path(__file__).resolve().parent.parent
screen = root / sys.argv[1]
name = sys.argv[2] + '-' + sys.argv[3]
out = screen / 'download' / (name + '.zip')
if out.exists():
    sys.exit('Архив уже выложен и не меняется: ' + str(out.relative_to(root)) + ' — для новой версии укажи новую дату')

def local(html):
    html = re.sub(r'(?:\.\./)+ds/', 'ds/', html)
    html = re.sub(r'(?:\.\./)+assets/', 'assets/', html)
    return re.sub(r'\?v=[0-9a-z]+', '', html)

files = []
for f in ('index.html', 'spec.html'):
    files.append((f, local((screen / f).read_text(encoding='utf-8')).encode('utf-8')))
for f in ('lk.css', 'lk.js', 'lk-icons.js'):
    files.append((f, (screen / f).read_bytes()))
for f, src in (('ds/tokens.css', 'ds/tokens.css'), ('ds/components.css', 'ds/components.css'), ('assets/placeholder.png', 'assets/placeholder.png')):
    files.append((f, (root / src).read_bytes()))

out.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    for path, data in files:
        info = zipfile.ZipInfo(name + '/' + path, date_time=tuple(int(x) for x in sys.argv[3].split('-')) + (12, 0, 0))
        info.compress_type = zipfile.ZIP_DEFLATED
        info.external_attr = 0o644 << 16
        z.writestr(info, data)
print(out.relative_to(root), round(out.stat().st_size / 1024), 'КБ,', len(files), 'файлов')
