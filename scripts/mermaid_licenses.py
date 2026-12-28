#!/usr/bin/env python3
"""Mermaid 打包进去的那些包，各自的许可全文。升级 docs/assets/vendor/mermaid/ 时重新做一次。

从官方 npm 包的 source map 看打包了哪些包，再从 npm 取每个包的许可全文。要联网，只用标准库。
Mermaid 的解析器（@mermaid-js/parser）是先单独打包好的，它里面的包只写在它自己的 source map 里，所以两个都要读。
用法：
  npm pack mermaid@版本                 # 解到一个空文件夹，里面是 package/
  npm pack @mermaid-js/parser@版本      # 版本看 mermaid 的 package.json，解到另一个空文件夹
  python scripts/mermaid_licenses.py mermaid的package 解析器的package docs/assets/vendor/mermaid-packages.LICENSE.txt
"""
import io, json, pathlib, re, sys, tarfile, urllib.request

# 有的包发布前又打包了别的包，source map 里看不到：谁带的写在后面，升级时打开它的 package.json 对一遍
INSIDE = [("heap", "0.2.7"), ("lodash", "4.17.21"),                     # cytoscape
          ("vscode-uri", "3.1.0"), ("path-browserify", "1.0.1"),       # 解析器，和它带的 vscode-uri
          ("hachure-fill", "0.5.2"), ("path-data-parser", "0.1.0"),    # roughjs；没写准确版本，按它要求的最低版
          ("points-on-curve", "0.2.0"), ("points-on-path", "0.2.1"),
          ("fmin", "0.0.4")]                                           # @upsetjs/venn.js
mermaid, parser, out = map(pathlib.Path, sys.argv[1:4])
info = lambda root: json.loads((root / "package.json").read_text(encoding="utf-8"))
maps = [*mermaid.glob("dist/chunks/mermaid.esm.min/*.map"), mermaid / "dist/mermaid.esm.min.mjs.map", *parser.glob("dist/**/*.map")]
found = {*INSIDE, ("@mermaid-js/parser", info(parser)["version"])}
for path in maps:
    for source in json.loads(path.read_text(encoding="utf-8")).get("sources", []):
        for folder in re.findall(r"\.pnpm/([^/]+)/", source)[-1:]:
            name, version = folder.split("_")[0].rsplit("@", 1)
            found.add((name.replace("+", "/"), version))


def get(url: str) -> bytes:
    return urllib.request.urlopen(url, timeout=60).read()


def licence(name: str, version: str) -> tuple[str, str, str]:
    """许可名、仓库、全文。没有单独许可文件的，取 README 里 License 那一节。"""
    meta = json.loads(get(f"https://registry.npmjs.org/{name.replace('/', '%2f')}/{version}"))
    files = tarfile.open(fileobj=io.BytesIO(get(meta["dist"]["tarball"])))
    read = lambda pattern: [files.extractfile(f).read().decode("utf8", "replace").strip() for f in files.getmembers()
                            if f.isfile() and re.fullmatch(r"[^/]+/" + pattern, f.name, re.I)]
    text = "\n\n".join(read(r"(licen[cs]e|copying|notice)[^/]*"))
    if not text:
        section = re.search(r"^#+ *licen[cs]e\s*\n(.*?)(?=^#+ |\Z)", "\n".join(read(r"readme[^/]*")), re.M | re.S | re.I)
        text = section[1].strip() if section else ""
    return meta.get("license") or "see the text below", (meta.get("repository") or {}).get("url", ""), text


parts, missing = [], []
for name, version in sorted(found):
    kind, home, text = licence(name, version)
    if len(text) < 300:
        missing.append(f"{name}@{version} {kind}")
    parts.append(f"{'=' * 70}\n{name} {version}\nLicense: {kind}\n{home}\n{'-' * 70}\n{text}")
if missing:
    sys.exit(f"没找到许可全文，先手工找到再发布：{missing}")
out.write_text(f"Mermaid {info(mermaid)['version']} is bundled with the packages below. Each keeps its own licence.\n"
               "This list was made from the source maps in the official npm packages.\n\n" + "\n\n".join(parts) + "\n", encoding="utf-8")
print(len(found), "个包")
