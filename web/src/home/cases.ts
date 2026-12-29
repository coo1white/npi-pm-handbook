// 首页的主体：「你刚听到哪句话」。每一种情况是一句话、谁说的、第一步、用什么工具、英文怎么说，各通到手册里写好的一页。
// 以后手册页也用这一块，所以内容和画法都在这里，不在 page.ts。加一种情况之前先看：三个去处都写好了吗？最多九种，读者看到第五、六句就开始扫。
// also 是搜索用的：读者会打的别的说法，页面上看不到；= 开头的，要打的正好是这个词才算。words 是手册原文，一字不差，check/home.test.mjs 会去通到的三页上找
import { escape as e, icon, type Lang } from './parts.ts';
type Two = Record<Lang, string>; type Place = { page: string; part?: Two };
/** 手册里的一页，或者这一页里的一节 → 网址。part 写小标题的字：编号会变，字不会 */
export type Find = (place: Place) => string;
export type Case = { id: string; who: Two; line: Two; also: Record<Lang, string[]>; first: Two; then: Two; steps: Place; tool: Two; does: Two; toolAt: Place; words: string; means: string; more: Two; wordsAt: Place };
type Group = { name: Two; cases: Case[] };
export const CASES: Group[] = [
  { name: { en: 'Build and ship', zh: '生产和交付' }, cases: [
    { id: 'parts-late', who: { en: 'Supplier', zh: '供应商' }, line: { en: 'The parts will be a week late.', zh: '零件要晚一周才到。' },
      also: { en: ['supplier late', 'late delivery', 'late parts', 'parts late', '=shortage'], zh: ['晚到', '供应商延期', '来料晚', '=缺料', '料没到'] },
      first: { en: 'Get the new date in writing. Find the day your line runs out of parts.', zh: '让供应商书面确认新日期，再算出产线哪天断料。' }, then: { en: 'Then ask what can ship this week, and whether overtime or air freight would help.', zh: '接着问这周能先发多少件，加班或空运能不能更快。' }, steps: { page: 'english/supplier-delay.md' },
      tool: { en: 'Delivery plan', zh: '交付计划' }, does: { en: 'Count back from the customer’s dock. See if your promised date still works.', zh: '从客户的收货码头往回数，看答应的日期还赶不赶得上。' }, toolAt: { page: 'hardware/how-to/delivery-plan.md' },
      words: 'Can you confirm the new delivery date in writing?', means: '请对方书面确认新日期。', more: { en: 'More to say to the supplier', zh: '对供应商还能怎么说' }, wordsAt: { page: 'english/supplier-delay.md', part: { en: 'Key phrases', zh: '核心句型' } } },
    { id: 'line-down', who: { en: 'Production', zh: '生产' }, line: { en: 'The line just stopped.', zh: '产线刚停了。' },
      also: { en: ['line down', 'line stopped', '=downtime'], zh: ['产线停', '停拉', '生产停'] },
      first: { en: 'Make sure no one is hurt. Then hold everything made since the last good check.', zh: '先确认没人受伤，再把上次确认合格以后做的全部隔离。' }, then: { en: 'Tell the customer within 30 minutes: what you see, what’s affected, what you’ve done, and the next update time.', zh: '30 分钟内通知客户：看到什么、影响多少、做了什么、下次几点更新。' }, steps: { page: 'hardware/how-to/handle-line-abnormality.md' },
      tool: { en: 'FACA report', zh: 'FACA 报告' }, does: { en: 'Problem, containment, root cause, and fix on one form.', zh: '问题、围堵、根因、对策，写在一份报告里。' }, toolAt: { page: 'core/reference/templates/faca.md' },
      words: 'We don’t know the cause yet.', means: '原因还不清楚，就直说。', more: { en: 'What to say on the first call', zh: '第一个电话怎么打' }, wordsAt: { page: 'english/line-stop-notice.md' } },
    { id: 'quality-hold', who: { en: 'Quality', zh: '品质' }, line: { en: 'I can’t release this lot.', zh: '这批不能放行。' },
      also: { en: ['lot on hold', '=hold', '=on hold', 'won’t release', 'quality hold'], zh: ['不放行', '扣货', '卡货'] },
      first: { en: 'Ask what they need to see to release it.', zh: '先问：要看到什么，才能放行？' }, then: { en: 'Then offer something smaller: sort the lot, or ship only the part the records can clear.', zh: '再提一个小一点的方案：全检挑选，或者只发记录上说得清的那一部分。' }, steps: { page: 'hardware/reference/quality-decisions.md', part: { en: 'When you don’t agree with a hold', zh: '你不同意扣货，怎么办' } },
      tool: { en: 'Release request', zh: '放行申请' }, does: { en: 'Facts, quantities, and one yes-or-no question.', zh: '写清事实和数量，最后只问一句：放，还是不放？' }, toolAt: { page: 'hardware/how-to/work-with-quality.md', part: { en: 'A release request that quality can answer quickly', zh: '一份质量很快就能答复的放行申请' } },
      words: 'What would you need to see to release this lot?', means: '要看到什么，这批才能放？', more: { en: 'More to say to quality', zh: '和品质还能怎么说' }, wordsAt: { page: 'hardware/how-to/work-with-quality.md', part: { en: 'Say it in English', zh: '用英文怎么说' } } },
    { id: 'bad-parts', who: { en: 'Customer', zh: '客户' }, line: { en: 'We got bad parts. We need an answer today.', zh: '收到不良品，今天就要答复。' },
      also: { en: ['=defect', '=defects', 'defective parts', '=rejects', 'customer complaint', '=complaint'], zh: ['=客诉', '坏件', '=退货', '客户退货'] },
      first: { en: 'Answer within one hour, and stop the shipments.', zh: '一小时内先回客户，同时停止出货。' }, then: { en: 'Say what you’re doing and when the next update comes. Don’t explain the cause yet.', zh: '说清正在做什么、下次几点更新。先不解释原因。' }, steps: { page: 'core/how-to/run-8d.md' },
      tool: { en: 'FACA report', zh: 'FACA 报告' }, does: { en: 'Problem, containment, root cause, and fix on one form.', zh: '问题、围堵、根因、对策，写在一份报告里。' }, toolAt: { page: 'core/reference/templates/faca.md' },
      words: 'We’ve stopped shipments and we’re checking our stock now.', means: '已经停止出货，正在查库存。', more: { en: 'What to say to an angry customer', zh: '客户很生气，怎么说' }, wordsAt: { page: 'english/customer-escalates-to-you.md' } },
    { id: 'not-accepted', who: { en: 'Customer', zh: '客户' }, line: { en: 'The test failed. We can’t sign the FAT report.', zh: '验收没过，FAT 报告不能签。' },
      also: { en: ['failed the test', '=buyoff', '=won’t sign', 'won’t sign the fat'], zh: ['=不签字', '=不签', '验收不签', '没验收'] },
      first: { en: 'Go through every item: target, measured, pass or fail.', zh: '一项一项过：目标多少、实测多少、过没过。' }, then: { en: 'If they dispute a result, open the test method you agreed on. If one item failed, ask them to sign with one open item.', zh: '对结果有争议，就打开说好的测试方法。只有一项没过，就请客户带一条遗留项先签。' }, steps: { page: 'english/buyoff-meeting.md' },
      tool: { en: 'FAT/SAT checklist', zh: 'FAT/SAT 检查表' }, does: { en: 'Every check with its target, its result, and pass or fail.', zh: '每一项的目标、实测、合格还是不合格。' }, toolAt: { page: 'hardware/reference/checklists/buyoff.md' },
      words: 'Could you sign today, with one open item?', means: '今天能不能先签，留一条遗留项？', more: { en: 'What to say in the meeting', zh: '这场会怎么讲' }, wordsAt: { page: 'english/buyoff-meeting.md', part: { en: 'Key phrases', zh: '核心句型' } } },
  ] },
  { name: { en: 'Quote, change, get paid', zh: '报价、变更、收款' }, cases: [
    { id: 'rfq', who: { en: 'Customer', zh: '客户' }, line: { en: 'Please read our RFQ and send a quote.', zh: 'RFQ 发你了，看完报个价。' },
      also: { en: ['send a quote', 'quote request'], zh: ['客户询价', '要报价'] },
      first: { en: 'List every file with its revision and date. Then list every gap.', zh: '每份文件登记版本和日期，再把缺口一条条列出来。' }, then: { en: 'For each gap: ask the customer, write down an assumption, or exclude it. Take safety and legal gaps to management first.', zh: '每个缺口：问客户，写成假设，或者写明不含。安全、法规拿不准的，先找领导。' }, steps: { page: 'hardware/how-to/read-rfq.md' },
      tool: { en: 'Q&A list', zh: 'Q&A 清单' }, does: { en: 'One table of questions. The customer answers in writing.', zh: '所有问题放一张表，请客户书面答复。' }, toolAt: { page: 'hardware/reference/templates/qa-list.md' },
      words: 'Before we quote, I have three questions that affect the price.', means: '报价之前，有三个问题会影响价格。', more: { en: 'What to say from first call to price', zh: '从第一个电话到报价，怎么说' }, wordsAt: { page: 'english/business-quote.md' } },
    { id: 'price-cut', who: { en: 'Customer', zh: '客户' }, line: { en: 'We need a 10% price cut.', zh: '价格要降 10%。' },
      also: { en: ['a discount', '=discount', '=discounts', '=cheaper', '% off', 'too expensive', 'price cut', 'cost down', 'lower price', 'price too high', 'price is too high', 'price reduction'], zh: ['降5', '降价', '要便宜', '=便宜', '便宜点', '打折', '砍价', '太贵', '年降', '价格太高'] },
      first: { en: 'Don’t agree on the call. Ask what’s behind the 10%.', zh: '电话里先不答应，问清这 10% 是怎么来的。' }, then: { en: 'Check if the contract already promises a yearly cut. Then take management your recommendation: what you give, and what you get back.', zh: '先看合同有没有写每年降价。再带着你的推荐去找领导拍板：让多少，换回什么。' }, steps: { page: 'hardware/how-to/price-down-brief.md' },
      tool: { en: 'One-page decision request', zh: '一页纸请示' }, does: { en: 'Where you stand, the options, your pick, and the date you need an answer.', zh: '现状、几个方案、你推荐哪个、最晚哪天定。' }, toolAt: { page: 'core/reference/decision-rights.md', part: { en: 'Ask for a decision on one page', zh: '要一个决定，用一页纸' } },
      words: 'What’s behind the 10%? Is it your target cost, your selling price, or another quote?', means: '这 10% 怎么来的：目标成本、售价，还是别家的报价？', more: { en: 'What to say as you negotiate', zh: '降价怎么谈' }, wordsAt: { page: 'english/business-price-down.md' } },
    { id: 'small-change', who: { en: 'Customer', zh: '客户' }, line: { en: 'Can you just change one small thing?', zh: '顺手改个小地方吧。' },
      also: { en: ['new feature', 'scope creep', 'extra feature', 'one more thing', 'spec change'], zh: ['加功能', '加需求', '改需求', '加个功能', '改规格', '小功能'] },
      first: { en: 'Repeat it back, and say when you’ll answer.', zh: '复述一遍，说好什么时候答复。' }, then: { en: 'Check the cost, the timing, and the risk. Start only when the person who can approve it says yes in writing.', zh: '评估费用、时间和风险。有权批的人书面同意了，才开始做。' }, steps: { page: 'core/how-to/change-control.md', part: { en: 'When the customer asks for a change verbally', zh: '客户改需求、口头要改，怎么办' } },
      tool: { en: 'Change request', zh: '变更请求' }, does: { en: 'One change on one page: what, why, impact, and who approves.', zh: '一次变更一页纸：改什么、为什么、影响、谁批。' }, toolAt: { page: 'core/reference/templates/change-request.md' },
      words: 'I’ll get back to you on the cost, the timing, and the risk by noon tomorrow, our time.', means: '费用、时间和风险，明天中午前答复。', more: { en: 'What to say on the call and after', zh: '电话里怎么说，会后怎么写' }, wordsAt: { page: 'english/customer-change-request.md' } },
    { id: 'not-paid', who: { en: 'Finance', zh: '财务' }, line: { en: 'The customer still hasn’t paid.', zh: '客户的款还没到。' },
      also: { en: ['late payment', 'overdue invoice', 'unpaid', 'not paid', 'invoice is late', 'late invoice', 'payment is late', '=invoice', '=invoices'], zh: ['没付款', '不付款', '款没到', '没收到款', '没到账', '催款', '收款', '欠款', '逾期付款', '=发票', '=付款', '拖着不付'] },
      first: { en: 'Check your own side: is it past due, and did the right person get a correct invoice?', zh: '先查自己这边：到期没有，发票对不对，送没送到该收的人手上。' }, then: { en: 'Then find what doesn’t match: order, receipt, or invoice. No answer? Follow up, firmer each time.', zh: '再找对不上的那张单子：订单、收货单，还是发票。没人回，就一封比一封硬地催。' }, steps: { page: 'hardware/how-to/receipt-to-payment.md', part: { en: 'When the money is overdue', zh: '到期了还没收到' } },
      tool: { en: 'Project tracker', zh: '项目台账' }, does: { en: 'Unpaid invoices in one list, each with a next step and a date.', zh: '没收到的款列在一起，每笔写明下一步和日期。' }, toolAt: { page: 'hardware/how-to/project-book.md' },
      words: 'Which document doesn’t match, who can fix it, and by when?', means: '哪张单子对不上，谁能改，哪天改好？', more: { en: 'What to write if they don’t answer', zh: '催办邮件怎么写' }, wordsAt: { page: 'english/follow-up-email.md' } },
  ] },
];
const W = { en: { first: 'First step', tool: 'Tool', words: 'Words', steps: 'See every step', open: (t: string) => `Open the ${/^[A-Z]{2,}|^Q&/.test(t) ? t : t[0].toLowerCase() + t.slice(1)}`, says: (who: string) => `${who}: `, quote: ['“', '”'] }, zh: { first: '第一步', tool: '用什么', words: '英文这样说', steps: '看每一步', open: (t: string) => `打开${/^[A-Z]/.test(t) ? ' ' : ''}${t}`, says: (who: string) => `${who}：`, quote: ['「', '」'] } };
/** 左边一张单子，右边是选中那一句的答案；手机上答案在那一句下面。没有脚本时，网址里的 #parts-late 决定开哪一个，没有就开第一个 */
export const cases = (lang: Lang, find: Find) => { const w = W[lang], go = (place: Place, text: string) => `<a class="link more" href="${find(place)}">${e(text)}${icon('right', 16)}</a>`;
  const one = (c: Case, i: number, j: number) => `<li class="case${i + j ? '' : ' is-open'}" id="${c.id}"><a class="case-line" href="#${c.id}"><span class="case-who">${c.who[lang]}</span><span class="visually-hidden">${lang === 'zh' ? '：' : ': '}</span><span class="case-said">${w.quote[0]}${e(c.line[lang])}${w.quote[1]}</span></a><div class="case-answer on-black" id="${c.id}-answer"><div class="case-first"><p class="case-label">${w.first}</p><p class="case-do">${e(c.first[lang])}</p><p class="case-then">${e(c.then[lang])}</p><div class="actions"><a class="btn main" href="${find(c.steps)}"><span class="nowrap">${w.steps}</span></a></div></div><div><p class="case-label">${w.tool}</p><p class="case-name">${e(c.tool[lang])}</p><p class="case-does">${e(c.does[lang])}</p>${go(c.toolAt, w.open(c.tool[lang]))}</div><div><p class="case-label">${w.words}</p><p class="case-name"${lang === 'zh' ? ' lang="en"' : ''}>“${e(c.words)}”</p>${lang === 'zh' ? `<p class="case-means">${e(c.means)}</p>` : ''}${go(c.wordsAt, c.more[lang])}</div></div></li>`;
  return `<div class="cases">${CASES.map((g, i) => `<h2 class="case-group" id="cases-${i + 1}">${g.name[lang]}</h2><ul class="case-list" role="list" aria-labelledby="cases-${i + 1}">${g.cases.map((c, j) => one(c, i, j)).join('')}</ul>`).join('')}<button class="case-find" type="button" data-search>${icon('search', 20)}<span>${lang === 'zh' ? '这里没有？搜「不回我」「良率」试试' : 'Not here? Try “no reply” or “yield”'}</span></button></div>`; };
