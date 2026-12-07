"""앱 전체(HTML, CSS, JS, 폰트, 아이콘)를 HTML 파일 하나로 합쳐 dist/weihnachten.html 을 만들어요.
사용법: python3 tools/bundle.py
"""
import base64, json, os, re

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def b64(path, mime):
    with open(os.path.join(root, path), "rb") as f:
        return f"data:{mime};base64," + base64.b64encode(f.read()).decode()

html = open(f"{root}/index.html").read()
css = open(f"{root}/style.css").read()
js = open(f"{root}/app.js").read()

css = re.sub(r'url\("(fonts/[^"]+\.woff2)"\)', lambda m: f'url("{b64(m.group(1), "font/woff2")}")', css)
css = re.sub(r'url\("(fonts/[^"]+\.woff)"\)', lambda m: f'url("{b64(m.group(1), "font/woff")}")', css)
css = re.sub(r'url\("(images/[^"]+\.svg)"\)', lambda m: f'url("{b64(m.group(1), "image/svg+xml")}")', css)

icons = {f[:-4]: b64("images/icons/" + f, "image/svg+xml")
         for f in sorted(os.listdir(f"{root}/images/icons")) if f.endswith(".svg")}
js = js.replace("images/icons/${name}.svg", '${ICON_SRC[name] || ""}')
photos = {"market/" + f: b64("images/market/" + f, "image/jpeg")
          for f in sorted(os.listdir(f"{root}/images/market")) if f.endswith(".jpg")}
assert 'const photoSrc = (p) => "images/" + p;' in js, "app.js photoSrc changed; update bundle.py"
js = js.replace('const photoSrc = (p) => "images/" + p;', 'const photoSrc = (p) => PHOTO_SRC[p] || "images/" + p;')
js = "const ICON_SRC = " + json.dumps(icons) + ";\nconst PHOTO_SRC = " + json.dumps(photos) + ";\n" + js

html = html.replace('<link rel="stylesheet" href="style.css">', "<style>\n" + css + "\n</style>")
html = html.replace('<script src="app.js"></script>', "<script>\n" + js.replace("</script>", "<\\/script>") + "\n</script>")
# 파일 하나로 열 때는 설치 관련 링크가 동작하지 않으니 아이콘만 남겨요
html = html.replace('  <link rel="manifest" href="manifest.webmanifest">\n', "")
html = html.replace('href="images/app/icon.svg"', f'href="{b64("images/app/icon.svg", "image/svg+xml")}"')
html = html.replace('href="images/app/apple-touch-icon.png"', f'href="{b64("images/app/apple-touch-icon.png", "image/png")}"')

os.makedirs(f"{root}/dist", exist_ok=True)
open(f"{root}/dist/weihnachten.html", "w").write(html)
print("dist/weihnachten.html", round(os.path.getsize(f"{root}/dist/weihnachten.html") / 1024), "KB")
