import { askData } from '../../lib/ask';
export const GET = () => new Response(askData('en'), { headers: { 'content-type': 'application/json' } });
