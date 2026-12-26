// 总目录太长时，一章一个文件；不长就一个也没有（见 lib/agent.ts 的 LIMIT）
import { parts, partText } from '../lib/agent';
export const getStaticPaths = () => parts().map((x) => ({ params: { part: `${x.lang}-${x.id}` }, props: { x } }));
export const GET = ({ props }: any) => new Response(partText(props.x));
