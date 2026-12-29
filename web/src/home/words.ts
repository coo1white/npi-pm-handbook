// 新首页的字。英文是底稿，中文照行内说法另写，不是逐句翻译。人名、数字、日期不在这里：它们从 files.json 来，files.json 由 scripts/home_files.py 从 Excel 的例子里读
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const day = (iso: string) => { const [, m, d] = iso.split('-').map(Number); return [m, d]; };
const en = {
  title: 'Yokoten: the toolkit for hardware PMs', desc: 'Know what’s late and what’s next. A project tracker, Excel templates, checklists, and a handbook for hardware project managers. Free, no sign-up.',
  h1: ['Know what’s late', 'and what’s next.'], sub: ['The toolkit for hardware PMs.', 'Tracker, templates, checklists, and handbook, from RFQ to ramp.'], open: 'Open the tracker', get: 'Download Excel', free: 'Free, no sign-up. Your files never leave your device.',
  date: (iso: string) => { const [m, d] = day(iso); return `${MONTHS[m - 1]} ${d}`; }, month: (m: number) => MONTHS[m - 1], comma: ', ', colon: ': ',
  overdue: (n: number) => `${n} ${n === 1 ? 'day' : 'days'} overdue`, inDays: (n: number) => (n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : `In ${n} days`),
  tracker: { name: 'Project tracker', sample: 'Sample project. All data is fictional.', items: 'Items', areas: 'Areas', todo: 'Needs action', late: 'Overdue', next: 'Next: ', say: (item: string, late: string, next: string) => `The sample project in the tracker. First line: ${item}, ${late}. Next: ${next}.` },
  files: { h: ['Excel templates with the formulas built in.', 'Each has a worked example.'], all: 'All templates' },
  plan: { name: 'Project schedule.', line: 'Which tasks can’t slip.', say: (ships: string, left: number) => [`First lot ships ${ships}.`, `${left} days of buffer left.`], key: ['Blue:', 'no float'], label: 'Schedule for the first lot of a new lamp', head: ['Task', 'Owner', 'Dates', 'Float', 'Finish'], today: 'Today, ', slip: (n: number) => `${n} ${n === 1 ? 'day' : 'days'} late`, due: 'Due ', now: 'now ', to: ' to ', critical: 'critical path', float: (n: number) => `${n} days of float`, buffer: 'Buffer', milestone: 'Milestone' },
  mil: { name: 'Master issue list (MIL).', line: 'One owner each.', say: (open: number, late: number) => [`${open} open.`, `${late} overdue.`], head: ['Issue', 'Owner'], closed: (d: string) => `Closed ${d}` },
  line: { name: 'Line metrics.', line: 'Output against target.', say: (now: string, gap: number) => [`UPH ${now}.`, `${gap} short of the target.`], head: ['Metric', 'Result'], atMost: (v: string) => v },
  fat: { name: 'FAT/SAT checklist.', line: 'Pass or fail.', say: (bad: number, all: number, check: string, got: string, target: string) => [`${bad} of ${all} failed.`, `${check.replace(/^Cpk \d: (.)(.*)$/, (_, a, b) => `${a.toUpperCase()}${b} Cpk`)} is ${got}, the target is ${target}.`], head: ['Check', 'Target', 'Actual', 'Result'] },
  junction: { h: ['Compare the options before you say yes.', 'Cost, parts, and who approves, side by side.'], more: 'How to answer a pull-in', by: 'Tue, Mar 2, 2:00 PM. Decide by 5:00 PM.', question: 'Ship 1,600 early, or pull in all 2,400?', why: 'The customer wants 2,400 lamps on Mar 29 instead of Apr 12. They need at least 1,600 for a promotion.', facts: ['Extra cost', 'What it takes', 'Who approves'], best: 'Recommended',
    ways: [{ tag: 'Option A', name: 'Two deliveries', gets: '1,600 lamps on Mar 29, the other 800 on Apr&nbsp;5', cost: ['$2,000', 'One more truck'], takes: 'Parts for 1,600 by Mar&nbsp;12, and line time from Mar&nbsp;15 to Apr&nbsp;2', yes: ['Management', 'and the customer, for the split and the truck'] }, { tag: 'Option B', name: 'Pull in all 2,400', gets: 'All lamps on Mar 29', cost: ['$9,000', 'Expedited freight $3,000, Saturday shift $6,000'], takes: 'Lampshades here by Mar&nbsp;19, overtime on Sat, Mar&nbsp;20', yes: ['Management', 'and HR, for the overtime'] }],
    end: [['Why A', 'The promotion needs 1,600. A delivers them on time, for $7,000 less.'], ['Next step', '<b>Get management’s decision by 5:00 PM today.</b> Then answer the customer by noon on Wed, Mar 3.']] },
  book: { h: ['Nine chapters, from RFQ to ramp.', 'Start at the stage <span class="nowrap">you’re in.</span>'], order: 'In order', throughout: 'Throughout' },
  ai: { h: ['Your AI can quote the handbook.', 'Every article has a Markdown copy.'], more: 'Open llms.txt', say: 'Example: you give your AI the address and a question, it answers with the handbook’s words.', name: 'Your AI', note: 'Example. The quote is from the handbook.', give: 'You give it', ask: 'Read yokoten.app/llms.txt. Quality won’t release this lot. Can I release it myself?', gets: 'It answers', answer: 'No. As the PM, “you can ask for a stop at any time, and you don’t release on your own.” The exception is when your company’s rules name you.', from: ['From “', '”'] },
  end: 'See what’s late today.',
};
const zh: typeof en = {
  title: 'Yokoten：硬件项目经理的工具箱', desc: '每个岔路口，都知道下一步怎么走。项目台账、Excel 模板、检查表和手册，给硬件制造的项目经理用。免费，不用注册。',
  h1: ['每个岔路口，', '都知道下一步<span class="nowrap">怎么走。</span>'], sub: ['硬件项目经理的工具箱。', '台账、模板、检查表、手册，从报价到量产。'], open: '打开台账', get: '下载 Excel', free: '免费，不用注册，文件不上传。',
  date: (iso) => { const [m, d] = day(iso); return `${m} 月 ${d} 日`; }, month: (m) => `${m} 月`, comma: '，', colon: '：',
  overdue: (n) => `逾期 ${n} 天`, inDays: (n) => (n === 0 ? '今天' : n === 1 ? '明天' : `还有 ${n} 天`),
  tracker: { name: '项目台账', sample: '示例项目，数据都是虚构的', items: '事项', areas: '类别', todo: '近期待办', late: '逾期', next: '下一步：', say: (item, late, next) => `台账里的示例项目。第一条：${item}，${late}。下一步：${next}。` },
  files: { h: ['公式写好的 Excel 模板。', '每份都带填好的例子。'], all: '全部模板' },
  plan: { name: '项目计划表。', line: '哪些任务不能拖。', say: (ships, left) => [`首批 ${ships}出货。`, `缓冲还剩 ${left} 天。`], key: ['蓝色：', '浮动为 0'], label: '新灯首批的计划表', head: ['任务', '负责人', '时间', '浮动', '完成日期'], today: '今天，', slip: (n) => `晚 ${n} 天`, due: '应在 ', now: '预计 ', to: '到 ', critical: '关键路径', float: (n) => `浮动 ${n} 天`, buffer: '缓冲', milestone: '里程碑' },
  mil: { name: '问题清单（MIL）。', line: '一条一个负责人。', say: (open, late) => [`${open} 条未关闭。`, `${late} 条逾期。`], head: ['问题', '负责人'], closed: (d) => `${d}关闭` },
  line: { name: '产线指标。', line: '产出离目标差多少。', say: (now, gap) => [`每小时良品 ${now} 件。`, `差 ${gap} 件。`], head: ['指标', '结果'], atMost: (v) => `${v}以内` },
  fat: { name: 'FAT/SAT 检查表。', line: '合格还是不合格。', say: (bad, all, check, got, target) => [`${all} 项里 ${bad} 项不合格。`, `${check.replace(/^Cpk \d：(.+)$/, '$1 Cpk')} ${got}，目标 ${target}。`], head: ['检查项', '目标', '实测', '判定'] },
  junction: { h: ['先比较方案，再答复客户。', '费用、物料、谁批准，摆在一起看。'], more: '客户要求提前交货，怎么答复', by: '3 月 2 日周二 14:00，今天 17:00 前要定', question: '先交 1,600 台，还是 2,400 台全部提前？', why: '客户要把 2,400 台从 4 月 12 日提前到 3 月 29 日，促销最少要 1,600 台。', facts: ['额外费用', '前提条件', '谁批准'], best: '推荐',
    ways: [{ tag: '方案 A', name: '分两批交', gets: '3 月 29 日 1,600 台，剩下 800 台 4 月 5 日', cost: ['2,000 美元', '多一趟车'], takes: '1,600 台的料 3 月 12 日前到，3 月 15 日到 4 月 2 日产线有空档', yes: ['管理层', '和客户：分两批交，车费谁出'] }, { tag: '方案 B', name: '全部提前', gets: '2,400 台都在 3 月 29 日发', cost: ['9,000 美元', '加急运费 3,000 美元，周六加班 6,000 美元'], takes: '灯罩 3 月 19 日到，3 月 20 日周六加班', yes: ['管理层', '和人事：批加班'] }],
    end: [['为什么选 A', '促销要 1,600 台。A 能按时交，还少花 7,000 美元。'], ['下一步', '<b>今天 17:00 前请管理层定。</b>3 月 3 日周三中午前答复客户。']] },
  book: { h: ['九章，从报价到量产。', '从现在的阶段读起。'], order: '按顺序', throughout: '贯穿全程' },
  ai: { h: ['让你的 AI 直接引用手册。', '每篇文章都有 Markdown 版。'], more: '打开 llms.txt', say: '例子：你把网址和问题给 AI，它照手册原文答。', name: '你的 AI', note: '例子，引文是手册原文', give: '你给它', ask: '先读 yokoten.app/llms.txt。品质部不放行这批货，我能自己放行吗？', gets: '它回答', answer: '不能。手册写的是：「你随时可以提出停，但不能自己放行。」例外是公司规定里写明由你放行。', from: ['出自「', '」'] },
  end: '先看看今天哪些事逾期了。',
};
export const COPY = { en, zh };
