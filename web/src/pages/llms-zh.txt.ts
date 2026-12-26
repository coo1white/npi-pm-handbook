import { llms } from '../lib/agent'; export const GET = () => new Response(llms('zh'));
