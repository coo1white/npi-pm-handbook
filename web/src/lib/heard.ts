// 搜索用的九句话：读者常听到的，和他们会打的别的说法（also；= 开头的，要打的正好是这个词才算）。搜到了就去 page 那一页。titles.ts 把它们放在搜索目录最前面
import type { Lang } from './data';
type Heard = { id: string; page: string; line: Record<Lang, string>; also: Record<Lang, string[]> };
export const HEARD: Heard[] = [
  { id: 'parts-late', page: 'english/supplier-delay.md', line: { en: 'The parts will be a week late.', zh: '零件要晚一周才到。' },
    also: { en: ['supplier late', 'late delivery', 'late parts', 'parts late', '=shortage'], zh: ['晚到', '供应商延期', '来料晚', '=缺料', '料没到'] } },
  { id: 'line-down', page: 'hardware/how-to/handle-line-abnormality.md', line: { en: 'The line just stopped.', zh: '产线刚停了。' },
    also: { en: ['line down', 'line stopped', '=downtime'], zh: ['产线停', '停拉', '生产停'] } },
  { id: 'quality-hold', page: 'hardware/reference/quality-decisions.md', line: { en: 'I can’t release this lot.', zh: '这批不能放行。' },
    also: { en: ['lot on hold', '=hold', '=on hold', 'won’t release', 'quality hold'], zh: ['不放行', '扣货', '卡货'] } },
  { id: 'bad-parts', page: 'core/how-to/run-8d.md', line: { en: 'We got bad parts. We need an answer today.', zh: '收到不良品，今天就要答复。' },
    also: { en: ['=defect', '=defects', 'defective parts', '=rejects', 'customer complaint', '=complaint'], zh: ['=客诉', '坏件', '=退货', '客户退货'] } },
  { id: 'not-accepted', page: 'english/buyoff-meeting.md', line: { en: 'The test failed. We can’t sign the FAT report.', zh: '验收没过，FAT 报告不能签。' },
    also: { en: ['failed the test', '=buyoff', '=won’t sign', 'won’t sign the fat'], zh: ['=不签字', '=不签', '验收不签', '没验收'] } },
  { id: 'rfq', page: 'hardware/how-to/read-rfq.md', line: { en: 'Please read our RFQ and send a quote.', zh: 'RFQ 发你了，看完报个价。' },
    also: { en: ['send a quote', 'quote request'], zh: ['客户询价', '要报价'] } },
  { id: 'price-cut', page: 'hardware/how-to/price-down-brief.md', line: { en: 'We need a 10% price cut.', zh: '价格要降 10%。' },
    also: { en: ['a discount', '=discount', '=discounts', '=cheaper', '% off', 'too expensive', 'price cut', 'cost down', 'lower price', 'price too high', 'price is too high', 'price reduction'], zh: ['降5', '降价', '要便宜', '=便宜', '便宜点', '打折', '砍价', '太贵', '年降', '价格太高'] } },
  { id: 'small-change', page: 'core/how-to/change-control.md', line: { en: 'Can you just change one small thing?', zh: '顺手改个小地方吧。' },
    also: { en: ['new feature', 'scope creep', 'extra feature', 'one more thing', 'spec change'], zh: ['加功能', '加需求', '改需求', '加个功能', '改规格', '小功能'] } },
  { id: 'not-paid', page: 'hardware/how-to/receipt-to-payment.md', line: { en: 'The customer still hasn’t paid.', zh: '客户的款还没到。' },
    also: { en: ['late payment', 'overdue invoice', 'unpaid', 'not paid', 'invoice is late', 'late invoice', 'payment is late', '=invoice', '=invoices'], zh: ['没付款', '不付款', '款没到', '没收到款', '没到账', '催款', '收款', '欠款', '逾期付款', '=发票', '=付款', '拖着不付'] } },
];
