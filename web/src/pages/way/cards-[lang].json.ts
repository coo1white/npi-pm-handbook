import { cards } from '../../lib/cards'; import type { Lang } from '../../lib/data';
export const getStaticPaths = () => ['zh', 'en'].map((lang) => ({ params: { lang } }));
export const GET = ({ params }: { params: { lang: Lang } }) => new Response(cards(params.lang));
