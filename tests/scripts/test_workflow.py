"""ci.yml 的结构。改坏了 CI 自己不会红：合并冲突时丢掉发布那一段，检查照样全绿，网站却不再更新。

用法：python -m unittest discover -s tests/scripts
"""
import pathlib
import unittest

import yaml

FILES = sorted((pathlib.Path(__file__).resolve().parents[2] / ".github" / "workflows").glob("*.y*ml"))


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
