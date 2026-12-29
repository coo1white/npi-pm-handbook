// 首页的字。英文是底稿，中文照行内说法另写，不是逐句翻译。答案卡的字在 topics.json
const en = {
  title: 'Yokoten: the free handbook for hardware PMs', desc: 'Always know your next step. Say where you’re stuck and see what to do first, who decides, which tool to use, and what to say. A free handbook for hardware project managers.',
  who: 'Free handbook for hardware project managers.', h1: ['Always know', 'your next step.'], ask: 'Where are you stuck right now?', go: 'Show me the first step', book: 'Or open the whole handbook', open: 'Open the whole handbook', note: 'What you type stays on this device.',
  /** 脚本要用的字，写在页面里给它读 */
  say: { eg: 'e.g. ', examples: ['My supplier is a week late', 'The customer wants a 10% discount', 'The line just stopped', 'They want to change one small thing', 'The test failed and they won’t sign'],
    wait: 'Looking it up…', done: 'Here is an answer.', heard: 'You said: ', see: 'See every step', later: 'The full page on this is still being revised.', again: 'Ask about something else', who: 'Who decides', tool: 'Tool', words: 'Words to use', number: 'number', open: 'Open the handbook',
    ask: 'Which of these is it?', none: 'None of these',
    lost: ['The handbook has no page on this yet.', 'Try other words, or open the whole handbook.'], hide: ['The handbook won’t help with this.', 'It doesn’t explain how to hide something or change a record. Stop, write down the facts, and report it.'], off: ['Couldn’t connect. Open the handbook for now.', 'Or try again in a moment.'],
    // 有人出事（danger.ts 认出来的）：不下载也看得到。号码和网址由 cut.js 做成链接；911、988、12356、findahelpline.com 查过官方来源，改之前再查一遍
    hurt: ['Get people safe first. Call your emergency number now.', 'In the US, call 911. Then tell the person responsible for safety. The report and the schedule can wait.'], safety: 'What to do on the line',
    self: ['I’m really glad you typed that. Please talk to someone now.', 'In the US, call or text 988, any time. Elsewhere, findahelpline.com lists free lines by country. If you may be in danger right now, call your emergency number, or stay with someone you trust. If it’s a colleague, stay with them and call together.'] },
  heads: '',
};
const zh: typeof en = {
  title: 'Yokoten：给硬件项目经理的免费手册', desc: '每个岔路口，都知道下一步怎么走。说一句你卡在哪，马上看到第一步做什么、谁拍板、用什么、英文怎么说。给硬件项目经理的手册，免费。',
  who: '给硬件项目经理的手册，免费。', h1: ['每个岔路口，', '都知道下一步怎么走。'], ask: '你现在卡在哪一步？', go: '告诉我第一步', book: '或者，打开整本手册', open: '打开整本手册', note: '你打的字只留在这台设备上。',
  say: { eg: '比如：', examples: ['供应商说零件要晚一周', '客户要降价 10%', '产线刚停了', '客户说顺手改个小地方', '验收没过，客户不签字'],
    wait: '正在翻手册……', done: '答案出来了。', heard: '你说：', see: '看每一步', later: '讲这件事的那一页还在修订。', again: '换一件事', who: '谁拍板', tool: '用什么', words: '英文怎么说', number: '这个降幅', open: '打开整本手册',
    ask: '你说的是哪一件？', none: '都不是',
    lost: ['手册里还没有这一页。', '换个说法再试，或者打开整本手册。'], hide: ['这件事手册不教。', '怎么瞒、怎么改记录，手册都不写。先停下来，记下事实，报上去。'], off: ['没连上，先打开整本手册。', '网络好了，再试一次。'],
    hurt: ['先让人离开危险，马上打急救或火警电话。', '中国大陆：急救 120，火警 119。有人触电，先断电再碰人；有气体，别冲进去，也别碰开关。然后通知负责安全的人，报告和进度都可以等。'], safety: '产线上接着怎么做',
    self: ['谢谢你把这句话打出来。现在就找个人说说话。', '中国大陆可以打 12356，全国统一的心理援助热线。别的地方在 findahelpline.com 按国家找免费热线。如果现在有危险，先打急救电话，或者去一个你信得过的人身边。如果是同事，陪着他，一起打。'] },
  heads: '',
};
// 答案里当大字用的句子：scripts/home_fonts.py 照着它们留字
for (const c of [en, zh]) c.heads = [c.say.ask, c.say.lost[0], c.say.hide[0], c.say.off[0], c.say.hurt[0], c.say.self[0], c.say.number].join('');
/** 五句示例各是哪一件（topics.json 的编号）：读者没打字就提交，或者照着打，直接给这一张，不用猜 */
export const EXAMPLE_CARDS = [28, 49, 25, 4, 42];
export const COPY = { en, zh };
