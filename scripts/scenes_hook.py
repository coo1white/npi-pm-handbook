"""MkDocs 钩子：旧网站没有场景练习，指向 scenes/名字.md 的链接去掉，只留文字。中英两站共用。

场景练习的文字在 web/src/content/scenes/，只有新网站会画成页。旧网站原样留着链接，严格构建会停下来，读者点了也打不开。
新网站不经过这里：web/read/read.py 自己认得这种链接。以后整个删掉旧网站时，这个文件和 mkdocs.yml 里那一行一起删；留着退路就不能删。
"""
import re

LINK = re.compile(r"(?<!!)\[([^\[\]]+)\]\((?:\.\./)*scenes/[\w-]+\.md(?:#[^)\s]*)?\)")


def on_page_markdown(markdown, page, config, files):
    return LINK.sub(r"\1", markdown)
