"""MkDocs 钩子：构建网站时从 questions/*.yml 生成题库页面、数据和 Anki 卡组。

中文站（mkdocs.yml）和英文站（mkdocs.en.yml）都用它，看 docs_dir 分辨是哪个站。
英文站的文字来自 i18n/en/questions/ 和 i18n/en/practice/decks/，没翻译的不放，过期的照用，都只报数量。
题目或译文有错就让构建失败，错误信息和 `python scripts/qb/build.py` 一样。
"""
import logging
import pathlib
import sys

from mkdocs.exceptions import PluginError
from mkdocs.structure.files import File

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import build  # noqa: E402

log = logging.getLogger("mkdocs.hooks.qb")


def on_files(files, config):
    qs, errs = build.load()
    if errs:
        raise PluginError("题库检查失败：\n" + "\n".join(errs))
    if pathlib.Path(config.docs_dir).resolve() == build.EN:
        out, errs, report = build.outputs_en(qs)
        if errs:
            raise PluginError("英文译文检查失败：\n" + "\n".join(errs))
        log.info("\n".join(report))
    else:
        out = build.outputs(qs)
    for rel, text in out.items():
        # docs/ 里可能已有 scripts/qb/generate.py 写的旧生成物（给 Zensical 用），先去掉再加，以钩子生成的为准
        if (old := files.get_file_from_path(rel)) is not None:
            files.remove(old)
        files.append(File.generated(config, rel, content=text))
    return files
