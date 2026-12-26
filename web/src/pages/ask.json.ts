import { askData } from '../lib/ask';
export const GET = () => new Response(askData('zh'), { headers: { 'content-type': 'application/json' } });
