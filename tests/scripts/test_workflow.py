"""ci.yml 的结构。改坏了 CI 自己不会红：合并冲突时丢掉发布那一段，检查照样全绿，网站却不再更新。

用法：python -m unittest discover -s tests/scripts
"""
import json
import pathlib
import re
import unittest

import yaml

ROOT = pathlib.Path(__file__).resolve().parents[2]
FILES = sorted((ROOT / ".github" / "workflows").glob("*.y*ml"))


class Workflow(unittest.TestCase):
    def setUp(self):
        self.all = {f.name: yaml.safe_load(f.read_text(encoding="utf-8")) for f in FILES}
        self.jobs = self.all["ci.yml"]["jobs"]
        self.deploy = self.jobs["deploy"]

    def uses(self, action):
        return [(name, job) for name, flow in self.all.items() for job, body in flow["jobs"].items()
                for step in body["steps"] if step.get("uses", "").startswith(action + "@")]

    def test_published_in_exactly_one_place(self):
        self.assertEqual(self.uses("actions/deploy-pages"), [("ci.yml", "deploy")])
        self.assertEqual(self.uses("actions/upload-pages-artifact"), [("ci.yml", "check")])   # 发布的就是检查过的那一份
        self.assertEqual(self.jobs["check"]["steps"][-1]["uses"].split("@")[0], "actions/upload-pages-artifact")

    def test_published_only_from_main_after_the_checks(self):
        on = self.all["ci.yml"][True]   # YAML 把 on 读成 True
        self.assertEqual((set(on), on["push"]), ({"pull_request", "push", "workflow_dispatch"}, {"branches": ["main"]}))
        for step in (self.deploy, self.jobs["check"]["steps"][-1]):
            self.assertEqual(step["if"], "github.ref == 'refs/heads/main'")
        self.assertEqual((self.deploy["needs"], self.deploy["environment"]["name"]), ("check", "github-pages"))
        # PR 上顶掉旧的；main 上排队，不打断正在进行的发布
        self.assertEqual(self.all["ci.yml"]["concurrency"],
                         {"group": "ci-${{ github.ref }}", "cancel-in-progress": "${{ github.event_name == 'pull_request' }}"})

    def test_new_site_is_published_and_the_old_one_is_one_choice_away(self):
        """平时发布新网站；手动跑、选「旧网站」才发旧的。两个都在同一个 check 里先查过。"""
        site = self.all["ci.yml"][True]["workflow_dispatch"]["inputs"]["site"]
        self.assertEqual((site["type"], site["options"], site["default"]), ("choice", ["新网站", "旧网站"], "新网站"))
        steps = self.jobs["check"]["steps"]
        self.assertEqual(steps[-1]["with"]["path"], "${{ inputs.site == '旧网站' && 'site' || 'web/dist' }}")
        runs = [step.get("run", "") for step in steps]
        order = [next(i for i, run in enumerate(runs) if run.startswith(start)) for start in
                 ("python scripts/audit.py", "mkdocs build --strict", "npm ci", "npm run build --prefix web", "npm run check --prefix web")]
        self.assertEqual(order, sorted(order))   # 脱敏审计在任何构建之前；新网站构建完才查

    def browser_steps(self):
        steps = self.jobs["check"]["steps"]
        at = lambda ok: [i for i, step in enumerate(steps) if ok(step)]
        return (steps, at(lambda s: "playwright install" in s.get("run", "")), at(lambda s: "playwright test" in s.get("run", "")),
                at(lambda s: s.get("uses", "").startswith("actions/upload-artifact@")))

    def test_three_browsers_must_pass_before_the_site_is_handed_over(self):
        """浏览器测试在同一个 check 里，查的是要发布的那一份；它红了，后面的「交出网站」不跑，deploy 也不跑。"""
        steps, install, test, pictures = self.browser_steps()
        self.assertEqual([len(x) for x in (install, test, pictures)], [1, 1, 1])
        checked = next(i for i, step in enumerate(steps) if step.get("run") == "npm run check --prefix web")
        self.assertTrue(checked < install[0] < test[0] < pictures[0] < len(steps) - 1)
        self.assertEqual(steps[test[0]]["env"], {"SITE": "${{ github.workspace }}/web/dist"})
        self.assertEqual(steps[test[0]]["run"].strip(), "npx playwright test")   # 不能只跑一部分，也不能把失败吞掉
        self.assertNotIn("always()", str(steps[-1]["if"]))
        for engine in ("chromium", "firefox", "webkit"):
            self.assertIn(engine, steps[install[0]]["run"])
        # 每种浏览器一个电脑宽、一个手机宽，再加一个 360 宽的小手机
        config = (ROOT / "tests" / "browsers" / "playwright.config.mjs").read_text(encoding="utf-8")
        projects = dict(re.findall(r"\{ name: '([\w-]+)', use: \{ \.\.\.devices\['([^']+)'\]", config))
        self.assertEqual(projects, {"chrome-computer": "Desktop Chrome", "firefox-computer": "Desktop Firefox", "safari-computer": "Desktop Safari",
                                    "chrome-phone": "Pixel 7", "chrome-small-phone": "Pixel 7", "firefox-phone": "Desktop Firefox", "safari-phone": "Desktop Safari"})
        self.assertEqual(sorted(re.findall(r"name: '([\w-]+)'.*isMobile: true", config)), ["safari-phone"])   # Firefox 给了 isMobile 就起不来
        # 只有小手机挑着跑，挑的几个名字都真的有；别的一项不能少
        spec = (ROOT / "tests" / "browsers" / "site.spec.mjs").read_text(encoding="utf-8")
        self.assertEqual(re.findall(r"name: '([\w-]+)'.*viewport: \{ width: 360,.*grep: ", config), ["chrome-small-phone"])
        picked = re.findall(r"grep: /(.+?)/", config)
        self.assertEqual(len(picked), 1)
        for name in picked[0].split("|"):
            self.assertRegex(spec, r"(test|describe)\([`'][^`']*" + name)
        self.assertIn("retries: 1,", config)
        self.assertNotIn(".only(", spec)

    def test_browser_test_package_is_pinned(self):
        folder = ROOT / "tests" / "browsers"
        want = json.loads((folder / "package.json").read_text(encoding="utf-8"))["devDependencies"]
        self.assertRegex(want["@playwright/test"], r"^\d+\.\d+\.\d+$")
        lock = json.loads((folder / "package-lock.json").read_text(encoding="utf-8"))["packages"]
        self.assertEqual(lock["node_modules/@playwright/test"]["version"], want["@playwright/test"])

    def test_way_back_to_the_old_site_skips_the_browsers(self):
        """新网站在浏览器里坏了，正是要退回旧网站的时候：选「旧网站」时这几步都不跑，挡不住它。"""
        steps, install, test, pictures = self.browser_steps()
        for i in install + test:
            self.assertEqual(steps[i]["if"], "inputs.site != '旧网站'")
        self.assertEqual(steps[pictures[0]]["if"], "${{ !cancelled() && inputs.site != '旧网站' }}")   # 没过也交截图

    def test_private_words_reach_the_audit_only(self):
        secret = "${{ secrets.AUDIT_EXTRA_WORDS }}"
        with_secret = [step.get("run") for job in self.jobs.values() for step in job["steps"] if "secrets." in str(step)]
        self.assertEqual(with_secret, ["python scripts/audit.py"])
        self.assertIn({"AUDIT_EXTRA_WORDS": secret}, [step.get("env") for step in self.jobs["check"]["steps"]])

    def test_only_deploy_can_write(self):
        self.assertEqual(self.all["ci.yml"]["permissions"], {"contents": "read"})
        self.assertEqual({name: job["permissions"] for name, job in self.jobs.items() if "permissions" in job},
                         {"deploy": {"pages": "write", "id-token": "write"}})

    def test_name_that_branch_protection_waits_for(self):
        self.assertNotIn("name", self.jobs["check"])   # 写了 name，检查名就变了，PR 会一直等一个不会来的 check
        self.assertNotIn("if", self.jobs["check"])     # 跳过的检查算通过
        for step in self.jobs["check"]["steps"]:
            self.assertNotIn("continue-on-error", step)


if __name__ == "__main__":
    unittest.main()
