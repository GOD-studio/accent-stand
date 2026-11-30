#!/usr/bin/env python3
"""Собирает ds/tokens.css из tokens/figma-tokens.json (снимок переменных Figma «Accent 3.0»).

Имена CSS-переменных берутся из поля codeSyntax.WEB — те же, что разработчик видит в Dev Mode.
Режимы коллекций становятся атрибутами: data-theme, data-platform, data-size-icon.
Запуск: python3 tools/build_tokens.py
"""
import json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
data = json.loads((ROOT / "tokens" / "figma-tokens.json").read_text(encoding="utf-8"))
C = data["collections"]
UNITLESS = {"--grid-columns"}


def css_value(name, v):
    if isinstance(v, str):
        if v.startswith("#"):
            if "/" in v:
                h, a = v.split("/")
                r, g, b = int(h[1:3], 16), int(h[3:5], 16), int(h[5:7], 16)
                return f"rgba({r}, {g}, {b}, {float(a):g})"
            return v
        return f'"{v}"'
    if name in UNITLESS:
        return f"{v:g}"
    return f"{v:g}px"


def block(selector, coll, mode=None):
    lines = []
    for var, val in C[coll]["variables"].items():
        name = C[coll]["codeSyntax"][var]["WEB"]
        v = val[mode] if isinstance(val, dict) else val
        lines.append(f"  {name}: {css_value(name, v)};")
    return f"{selector} {{\n" + "\n".join(lines) + "\n}\n"


out = [
    "/* ACCENT DS · токены. Файл собран скриптом tools/build_tokens.py из tokens/figma-tokens.json,",
    f"   снимок Figma от {data['_meta']['exported']}. Руками не править: правка идёт в Figma, затем снимок и сборка.",
    "   Имена — поле Code Syntax (WEB) переменных Figma. */",
    "",
    "/* Theme: светлая тема по умолчанию, тёмная — data-theme=\"dark\" на любом предке */",
    block(':root, [data-theme="light"]', "Theme", "Light"),
    block('[data-theme="dark"]', "Theme", "Dark"),
    "/* Style и Components: один режим */",
    block(":root", "Style"),
    block(":root", "Components"),
    "/* Platform: по умолчанию Desktop, дальше по ширине экрана; data-platform задаёт режим явно */",
    block(":root", "Platform", "Desktop"),
    "@media (max-width: 1279px) {\n" + block(":root", "Platform", "Tablet 1024") + "}\n",
    "@media (max-width: 1023px) {\n" + block(":root", "Platform", "Tablet 768") + "}\n",
    "@media (max-width: 767px) {\n" + block(":root", "Platform", "Mobile") + "}\n",
    block('[data-platform="desktop"]', "Platform", "Desktop"),
    block('[data-platform="tablet-1024"]', "Platform", "Tablet 1024"),
    block('[data-platform="tablet-768"]', "Platform", "Tablet 768"),
    block('[data-platform="mobile"]', "Platform", "Mobile"),
    "/* Size Icon: по умолчанию 24, data-size-icon задаёт размер иконки и толщину линии */",
    block(":root", "Size Icon", "24"),
]
for m in C["Size Icon"]["modes"]:
    out.append(block(f'[data-size-icon="{m}"]', "Size Icon", m))

(ROOT / "ds" / "tokens.css").write_text("\n".join(out), encoding="utf-8")
# данные для страниц основы (цвета, сетка, радиусы, токены в коде) — без запросов к серверу
payload = {k: {"modes": C[k]["modes"], "variables": C[k]["variables"], "codeSyntax": C[k]["codeSyntax"]} for k in ["Theme", "Platform", "Style", "Components", "Size Icon"]}
payload["textStyles"] = data.get("textStyles", [])
payload["exported"] = data["_meta"]["exported"]
(ROOT / "ds" / "tokens-data.js").write_text("window.ACCENT_TOKENS = " + json.dumps(payload, ensure_ascii=False) + ";\n", encoding="utf-8")
print("ds/tokens.css:", sum(len(C[c]["variables"]) for c in ["Theme", "Platform", "Style", "Components", "Size Icon"]), "переменных")
