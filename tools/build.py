#!/usr/bin/env python3
"""Сборка витрины: ds/src/*.css -> ds/components.css, ds/pages/*.js -> ds/pages.js.
Запуск из корня репозитория: python3 tools/build.py
Запись атомарная: сборку можно запускать одновременно из нескольких мест."""
import glob, os, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def bundle(pattern, out, head):
    files = sorted(glob.glob(os.path.join(ROOT, pattern)), key=lambda p: os.path.basename(p))
    parts = [head]
    for f in files:
        parts.append(open(f, encoding='utf-8').read().rstrip() + '\n')
    data = '\n'.join(parts)
    fd, tmp = tempfile.mkstemp(dir=os.path.dirname(os.path.join(ROOT, out)))
    with os.fdopen(fd, 'w', encoding='utf-8') as fh:
        fh.write(data)
    os.chmod(tmp, 0o644)
    os.replace(tmp, os.path.join(ROOT, out))
    return len(files)

n = bundle('ds/src/*.css', 'ds/components.css', '/* ACCENT DS · компоненты. Файл собран из ds/src/*.css скриптом tools/build.py — руками не править. */\n')
m = bundle('ds/pages/*.js', 'ds/pages.js', '/* Страницы витрины. Файл собран из ds/pages/*.js скриптом tools/build.py — руками не править. */\n')
print('components.css: %d файлов · pages.js: %d файлов' % (n, m))

# --stamp: сменить метку ?v=… в подключениях, чтобы браузер не взял старые файлы из кэша (перед публикацией)
if '--stamp' in sys.argv:
    import re, time
    v = time.strftime('%Y%m%d%H%M')
    for f in ('index.html', 'ds/index.html', 'flow/index.html', 'flow/lk/index.html', 'flow/lk/screens/claims/index.html', 'flow/lk/screens/claims/spec.html'):
        path = os.path.join(ROOT, f)
        t = open(path, encoding='utf-8').read()
        open(path, 'w', encoding='utf-8').write(re.sub(r'\?v=[0-9a-z]+', '?v=' + v, t))
    print('метка версии:', v)
