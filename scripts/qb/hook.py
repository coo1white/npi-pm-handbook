"""MkDocs 钩子：构建网站时从 questions/*.yml 生成题库页面、数据和 Anki 卡组。

题目有错就让构建失败，错误信息和 `python scripts/qb/build.py` 一样。
"""
import pathlib
import sys

from mkdocs.exceptions import PluginError
from mkdocs.structure.files import File

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import build  # noqa: E402


def on_files(files, config):
    qs, errs = build.load()
    if errs:
        raise PluginError("题库检查失败：\n" + "\n".join(errs))
    for rel, text in build.outputs(qs).items():
        # docs/ 里可能已有 scripts/qb/generate.py 写的旧生成物（给 Zensical 用），先去掉再加，以钩子生成的为准
        if (old := files.get_file_from_path(rel)) is not None:
            files.remove(old)
        files.append(File.generated(config, rel, content=text))
    return files
