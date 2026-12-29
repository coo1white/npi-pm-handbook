// 首页的字。英文是底稿，中文照行内说法另写，不是逐句翻译。那九句话在 cases.ts；台账里的人名、数字、日期从 files.json 来，files.json 由 scripts/home_files.py 从 Excel 的例子里读
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const day = (iso: string) => { const [, m, d] = iso.split('-').map(Number); return [m, d]; };
const en = {
  title: 'Yokoten: the toolkit for hardware PMs', desc: 'Always know your next step. Pick what you just heard: parts late, line down, price too high. Get the first step, the tool to use, and the words to say. For hardware project managers. Free, no sign-up.',
  who: 'The free toolkit for hardware PMs.', h1: ['Always know', 'your next step.'], sub: ['Pick what you just heard.', 'Get the first step, the tool to use, and the words to say.'],
  date: (iso: string) => { const [m, d] = day(iso); return `${MONTHS[m - 1]} ${d}`; }, month: (m: number) => MONTHS[m - 1], comma: ', ', colon: ': ',
  overdue: (n: number) => `${n} ${n === 1 ? 'day' : 'days'} overdue`, inDays: (n: number) => (n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : `In ${n} days`),
  tracker: { name: 'Project tracker', sample: 'Sample project. All data is fictional.', items: 'Items', areas: 'Areas', todo: 'Needs action', late: 'Overdue', next: 'Next: ', say: (item: string, late: string, next: string) => `The sample project in the tracker. First line: ${item}, ${late}. Next: ${next}.` },
  else: { h: 'Looking for something else?',
    templates: 'Templates', templateList: [['core/reference/templates/weekly-report.md', 'Weekly report'], ['core/reference/templates/meeting-minutes.md', 'Meeting minutes'], ['core/reference/templates/mil.md', 'Issue list (MIL)'], ['core/reference/templates/schedule.md', 'Project schedule'], ['hardware/reference/templates/sop.md', 'Work instruction (SOP)']] as [string, string][], templateAll: 'See all templates',
    stages: 'Your project stage', stageSay: ['read, price, quote', 'to pilot run', 'PPAP, FAT, SAT', 'parts, shipping, payment', 'lower cost, faster line'], stageAll: 'See the whole handbook',
    start: 'New PM or new project', startList: [['hardware/tutorial/index.md', 'Walk through one project, start to finish'], ['core/how-to/take-over-project.md', 'Take over a project midway'], ['core/reference/decision-rights.md', 'What you can decide, and what you can’t'], ['core/how-to/get-others-to-deliver.md', 'Get other teams to deliver']] as [string, string][], startAll: 'See more situations' },
  own: { h: 'Project tracker: your own open items in one place.', say: 'An Excel file you fill in. Open it on this site to see what’s late and who to ask. No sign-up, and the file stays on your device.', get: 'Get the blank Excel', open: 'See a filled sample' },
};
const zh: typeof en = {
  title: 'Yokoten：硬件项目经理的工具箱', desc: '每个岔路口，都知道下一步怎么走。点一句你刚听到的话：零件晚到、产线停了、客户要降价，马上看到第一步做什么、用什么、英文怎么说。给硬件制造的项目经理用。免费，不用注册。',
  who: '硬件项目经理的工具箱，免费。', h1: ['每个岔路口，', '都知道下一步怎么走。'], sub: ['点一句你刚听到的话，', '看第一步做什么、用什么、英文怎么说。'],
  date: (iso) => { const [m, d] = day(iso); return `${m} 月 ${d} 日`; }, month: (m) => `${m} 月`, comma: '，', colon: '：',
  overdue: (n) => `逾期 ${n} 天`, inDays: (n) => (n === 0 ? '今天' : n === 1 ? '明天' : `还有 ${n} 天`),
  tracker: { name: '项目台账', sample: '示例项目，数据都是虚构的', items: '事项', areas: '类别', todo: '近期待办', late: '逾期', next: '下一步：', say: (item, late, next) => `台账里的示例项目。第一条：${item}，${late}。下一步：${next}。` },
  else: { h: '想找别的？',
    templates: '模板', templateList: [['core/reference/templates/weekly-report.md', '周报'], ['core/reference/templates/meeting-minutes.md', '会议纪要'], ['core/reference/templates/mil.md', '问题清单（MIL）'], ['core/reference/templates/schedule.md', '项目计划表'], ['hardware/reference/templates/sop.md', '作业指导书（SOP）']], templateAll: '看全部模板',
    stages: '按项目阶段看', stageSay: ['读 RFQ、报价', '从启动到试产', 'PPAP、FAT/SAT 验收', '备料、出货、收款', '降本、提效率'], stageAll: '看整本手册',
    start: '刚当 PM，或刚接项目', startList: [['hardware/tutorial/index.md', '跟着一个项目从头走到尾'], ['core/how-to/take-over-project.md', '中途接手一个项目'], ['core/reference/decision-rights.md', '哪些事你能定，哪些不能'], ['core/how-to/get-others-to-deliver.md', '让别的部门按时做完']], startAll: '看更多情况' },
  own: { h: '项目台账：自己的未关事项，一处看全。', say: '一份 Excel，你自己填。在本站打开它，就看到哪件逾期、该找谁。不用注册，文件不上传。', get: '下载空白 Excel', open: '看填好的示例' },
};
export const COPY = { en, zh };
