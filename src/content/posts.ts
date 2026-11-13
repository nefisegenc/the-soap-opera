// Journal posts, kept in Portable Text until they move into Sanity.
import type { PortableTextBlock } from '@portabletext/types';
import type { Post } from '@/lib/blog';

type Span = string | { text: string; href: string };

let keyCount = 0;
const key = () => `k${(keyCount++).toString(36)}`;

const block = (style: string, spans: Span[], listItem?: 'number' | 'bullet'): PortableTextBlock => {
    const markDefs: { _type: 'link'; _key: string; href: string }[] = [];
    const children = spans.map((span) => {
        if (typeof span === 'string') return { _type: 'span', _key: key(), text: span, marks: [] };
        const markKey = key();
        markDefs.push({ _type: 'link', _key: markKey, href: span.href });
        return { _type: 'span', _key: key(), text: span.text, marks: [markKey] };
    });
    return { _type: 'block', _key: key(), style, markDefs, children, ...(listItem && { listItem, level: 1 }) };
};

const p = (...spans: Span[]) => block('normal', spans);
const h2 = (text: string) => block('h2', [text]);
const li = (text: string) => block('normal', [text], 'number');

export const POSTS: Post[] = [
    {
        slug: 'olive-oil-soap-heritage-gaziantep-aleppo',
        title: 'Back to Basics: The Olive Oil Soap Heritage of Gaziantep and Aleppo',
        excerpt:
            'For centuries, olive oil soap was all anyone needed. Discover the shared soap tradition of Gaziantep and Aleppo, and why we’re returning to it.',
        publishedAt: '2026-11-13',
        language: 'en',
        coverImage: {
            src: '/blog/olive-oil-soap-heritage.jpg',
            alt: 'Olive trees beside an old stone house, with bars of olive oil soap and a loofah on a wooden table',
        },
        body: [
            p('Soap-making begins in the olive grove. In the sun-warmed hills around Gaziantep, olive trees have been tended for generations, and the oil pressed from them is the foundation of everything we make.'),
            p('Just a short journey south lies Aleppo, a city whose name is known around the world for its soap. Aleppo soap is often described as one of the oldest and most prized soaps in history. The two regions sit roughly a hundred kilometres apart, and they share olive groves, trade routes and a long devotion to the craft.'),
            h2('It was enough'),
            p('For centuries, people here washed with olive oil soap, and it was enough. There were no long ingredient lists, no added fragrance, no plastic bottles and no endless range of products for every small need. There was good olive oil, water and patient craftsmanship. Soap was made slowly, cured with care and valued as a small luxury.'),
            p('Somewhere along the way, we started to believe that more was better. More ingredients, more scents, more packaging. Today, we’ve realised that most of these extras are unnecessary, and we believe the older way was wiser.'),
            h2('Going back to basics'),
            p('That is why our Quiet Ritual bar has only three ingredients: olive oil, water and naturally occurring glycerin. It contains no perfume and no plastic packaging, and it is vegan. It is handmade in Gaziantep, the source of the olive oil this tradition depends on, and reimagined in the Netherlands by two sisters carrying that heritage forward.'),
            p('When a recipe is this simple, there is nowhere to hide. Quality is everything, and you can feel it in the soft, creamy lather and in how natural olive oil feels on the skin.'),
            h2('Luxury without the extras'),
            p('We believe true luxury is not complicated. It is a well-made product that does one thing beautifully, and it is the calm of an unhurried moment. For us, real clean also means leaving no trace, with no unnecessary waste and nothing harmful left for the people who come after us.'),
            h2('A ritual, not a routine'),
            p('In the spirit of the soap-makers before us, we treat washing as a small ritual:'),
            li('Meet the soap with water.'),
            li('Lather it slowly between your palms.'),
            li('Pause, breathe and enjoy the moment.'),
            p('Those few seconds are your own luxury, with no rush and nothing extra.'),
            h2('The only drama you need'),
            p('We named our brand with a wink: the only drama you need is in the bubbles. Everything else can be quiet, simple and unhurried, as it has been in this land for centuries.'),
            p('Ready to go back to basics? ', { text: 'Discover the Quiet Ritual bar →', href: '/#products' }),
        ],
    },
];
