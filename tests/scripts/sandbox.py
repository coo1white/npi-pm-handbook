"""在临时目录里搭一个小仓库，原样跑 scripts/ 下的脚本，拿退出码和输出。给同目录的 test_*.py 用。

脚本是复制过去再跑的，所以它们自己算出来的 ROOT 就是临时目录，不用改脚本、也碰不到真仓库。
脚本抛异常（只有堆栈）时测试直接报错：坏输入必须得到一句看得懂的话，不能是崩溃。
"""
import contextlib
import io
import os
import pathlib
import runpy
import shutil
import sys
import tempfile
import unittest
from unittest import mock

REPO = pathlib.Path(__file__).resolve().parents[2]


class Sandbox(unittest.TestCase):
    script = ""  # 相对 scripts/
    base = {}    # 每次都放进临时仓库的文件

    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = pathlib.Path(tmp.name).resolve()

    def write(self, files):
        for name, content in files.items():
            path = self.root / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(content if isinstance(content, bytes) else content.encode("utf-8"))

    def run_script(self, files=None, *args, env=None):
        """清空临时仓库，写入 base + files，跑脚本，返回（退出码，输出）。"""
        for p in self.root.iterdir():
            shutil.rmtree(p) if p.is_dir() else p.unlink()
        self.write({**self.base, **(files or {})})
        return self.again(*args, env=env)

    def again(self, *args, env=None):
        """不动临时仓库里的文件，再跑一次。"""
        src, dst = REPO / "scripts" / self.script, self.root / "scripts" / self.script
        dst.parent.mkdir(parents=True, exist_ok=True)
        for f in src.parent.glob("*.py"):
            shutil.copy(f, dst.parent)
        if src.parent.name == "qb":  # qb/build.py 用到 scripts/i18n_check.py 里的几个函数
            shutil.copy(REPO / "scripts" / "i18n_check.py", self.root / "scripts")
        out = io.StringIO()
        with mock.patch.object(sys, "argv", [str(dst), *args]), mock.patch.object(sys, "path", list(sys.path)), \
                mock.patch.dict(os.environ, env or {}), mock.patch.object(sys, "dont_write_bytecode", True), \
                contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            for name in ("build", "i18n_check"):  # generate.py 会 import build，别拿到上一个临时目录的
                sys.modules.pop(name, None)
            try:
                runpy.run_path(str(dst), run_name="__main__")
                code = 0
            except SystemExit as e:
                code = e.code
                if isinstance(code, str):  # sys.exit("一句话")
                    print(code)
                    code = 1
        return code or 0, out.getvalue()

    def ok(self, files=None, *expect, **kw):
        with self.subTest(files=files):
            code, out = self.run_script(files, **kw)
            self.assertEqual(code, 0, out)
            for s in expect:
                self.assertIn(s, out)
            return out

    def bad(self, files, *expect, **kw):
        with self.subTest(files=files):
            code, out = self.run_script(files, **kw)
            self.assertEqual(code, 1, out)
            for s in expect:
                self.assertIn(s, out)
            return out
