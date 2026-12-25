"""scripts/terms.py 的测试。"""
import unittest

from sandbox import Sandbox

PAGE = "core/reference/glossary.md"
SOURCES = "asq:\n  name: ASQ\n  title: ASQ Quality Glossary\n  url: https://asq.org/x\n  read: part\n"


def term(id_, en, zh, **more):
    base = {"id": id_, "label": en, "en": en, "zh": zh, "category": "quality", "status": "official", "source": "[asq]",
            "def_zh": "解释", "def_en": "Meaning", "added": "'2026-12-25'"}
    base.update(more)
    return {f"terms/{id_}.yml": "".join(f"{k}: {v}\n" for k, v in base.items() if v is not None)}


CP = term("control_plan", "Control plan", "控制计划", def_zh="见[工具](hardware/x.md#a)", def_en="See [tools](hardware/x.md#a)", also_en="[Process control plan]")
SC = term("special_characteristic", "Special characteristic", "特殊特性", abbr="SC", label="SC", was="[关键特性]")


class Terms(Sandbox):
    script = "terms.py"
    base = {"terms/_sources.yml": SOURCES, "terms/_ids.txt": "# 说明\ncontrol_plan\nspecial_characteristic\n",
            "terms/_page_zh.md": "# 术语\n\n{{ table }}\n", "terms/_page_en.md": "---\nsource: x\nsource_sha: 000000000000\n---\n\n# Terms\n\n{{ table }}\n",
            "docs/index.md": "# 首页\n", **CP, **SC}

    def built(self, files=None):
        code, out = self.run_script(files, "--build")
        self.assertEqual(code, 0, out)
        return (self.root / "docs" / PAGE).read_text("utf-8"), (self.root / "i18n/en" / PAGE).read_text("utf-8")

    def test_build(self):
        zh, en = self.built()
        self.assertIn('| <span id="special_characteristic"></span>SC | Special characteristic | 特殊特性 |', zh)
        self.assertIn("解释<br><small>`special_characteristic` · 出处：[ASQ](https://asq.org/x)；旧称：关键特性</small> | 质量 |", zh)
        self.assertIn("[工具](../../hardware/x.md#a)", zh)          # 链接换成从这一页算起
        self.assertIn("— (also Process control plan)", en)
        self.assertNotIn("000000000000", en)                        # 英文页的版本号跟着中文页走
        code, out = self.again()
        self.assertEqual(code, 0, out)
        self.assertIn("2 个词，2 个有官方出处", out)

    def test_page_edited_by_hand(self):
        self.built()
        page = self.root / "docs" / PAGE
        page.write_text(page.read_text("utf-8").replace("控制计划", "管制计划"), "utf-8")
        code, out = self.again()
        self.assertEqual(code, 1, out)
        self.assertIn("这一页是生成的", out)

    def test_ids_are_permanent(self):
        self.bad({"terms/_ids.txt": "control_plan\nspecial_characteristic\nold_term\n"}, "old_term 发过", "别删文件")
        self.bad({"terms/_ids.txt": "control_plan\n"}, "special_characteristic 没登记")
        self.bad({"terms/_ids.txt": "control_plan\ncontrol_plan\nspecial_characteristic\n"}, "写了两次")
        self.bad({"terms/control_plan.yml": CP["terms/control_plan.yml"].replace("id: control_plan", "id: cp")}, "和文件名一样")

    def test_bad_term(self):
        for more, why in (({"status": "sure"}, "status 只能是"), ({"category": "food"}, "category 只能是"), ({"source": None}, "就要有 source"),
                          ({"source": "[nope]"}, "没有 nope"), ({"note_zh": "注"}, "要么都有"), ({"def_en": None}, "缺 def_en"),
                          ({"was": "旧名"}, "写成列表"), ({"colour": "red"}, "不认识的字段"), ({"was": "[控制计划]"}, "又是旧名字"),
                          ({"abbr": "SC"}, "已经是"), ({"also_en": "[Special characteristics]"}, "正式名字")):
            self.bad(term("control_plan", "Control plan", "控制计划", **more), why)
        self.bad({"terms/control_plan.yml": "a: [1"}, "读不了")
        self.bad({"terms/control_plan.yml": "just text"}, "字段: 值")
        self.bad({"terms/_sources.yml": SOURCES + "iso:\n  name: ISO\n  title: x\n  read: full\n"}, "没有词用到")
        self.bad({"terms/_sources.yml": SOURCES.replace("https", "http")}, "https://")

    def test_retired(self):
        gone = term("cp_old", "Old plan", "旧计划", retired="'2027-01-01'", replaced_by="control_plan")
        ids = {"terms/_ids.txt": "control_plan\nspecial_characteristic\ncp_old\n"}
        zh, _ = self.built({**gone, **ids})
        self.assertIn('<span id="control_plan"></span><span id="cp_old"></span>Control plan', zh)  # 旧网址还能跳到
        self.assertNotIn("旧计划", zh)
        self.bad({**term("cp_old", "Old plan", "旧计划", replaced_by="control_plan"), **ids}, "retired 日期")

    def test_links(self):
        link = "# 首页\n\n[{}](core/reference/glossary.md#{})\n"
        for text in ("特殊特性", "SC", "Special characteristics"):
            self.built({"docs/index.md": link.format(text, "special_characteristic")})
        code, out = self.run_script({"docs/index.md": link.format("控制计划", "contrl_plan")}, "--build")
        self.assertEqual(code, 1, out)
        self.assertIn("docs/index.md:3: 术语编号 contrl_plan 不存在", out)
        code, out = self.run_script({"docs/index.md": link.format("关键特性", "special_characteristic")}, "--build")
        self.assertEqual(code, 1, out)
        self.assertIn("现在叫「特殊特性」，跑 --fix 会改", out)
        code, out = self.again("--fix")
        self.assertEqual(code, 0, out)
        self.assertIn("[特殊特性](core/reference/glossary.md#special_characteristic)", (self.root / "docs/index.md").read_text("utf-8"))

    def test_old_names(self):
        self.built({"docs/index.md": "# 首页\n\n关键特性单独控。\n"})
        code, out = self.again("--old")
        self.assertEqual(code, 0, out)
        self.assertIn("docs/index.md:3: 「关键特性」现在叫「特殊特性」（special_characteristic）", out)

    def test_arguments(self):
        for args in (("--all",), ("--build", "--fix")):
            code, out = self.run_script(None, *args)
            self.assertEqual(code, 2, out)


if __name__ == "__main__":
    unittest.main()
