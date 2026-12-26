// 每个讲内容的页一份纯文字版，给 AI 读：/core/how-to/run-8d/ 的就是 /core/how-to/run-8d.md
import { agentPages, markdown, mdUrl } from '../lib/agent';
export const getStaticPaths = () => agentPages().map(({ lang, p }) => ({ params: { path: mdUrl(p).slice(1, -3) }, props: { lang, p } }));
export const GET = ({ props }: any) => new Response(markdown(props.lang, props.p), { headers: { 'content-type': 'text/markdown; charset=utf-8' } });
