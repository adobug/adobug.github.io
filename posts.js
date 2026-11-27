// posts.js – blog article registry
// Add new entries here. The 'slug' must be unique.
const POSTS = [
    {
        slug: 'the-fear-of-losing-yourself',
        title: 'The fear of losing yourself and your hobbies',
        date: '2026-07-16',
        file: 'posts/thefearoflosthobbies.md',
        excerpt: 'My first post! A talk about my struggles.',
        tags: ['tech', 'sports', 'studying'],
    },
    {
        slug: "on-multiple-accounts",
        title: "On: multiple accounts",
        date: "2026-11-06",
        file: 'posts/on-multiple-accounts.md',
        excerpt: "accounts, accounts, accounts...",
        tags: ['social','on:'],
    },
    {
        slug: 'more-on-social-media',
        title: 'More on social media',
        date: '2026-11-07',  // set to the publish date
        file: 'posts/more-on-social-media.md',
        excerpt: 'A follow-up to my last post.',
        tags: ['social'],
    },
    {
        slug: 'on-warmth',
        title: 'On: warmth',
        date: '2026-11-27',  // set to the publish date
        file: 'posts/on-warmth.md',
        excerpt: 'Being warm costs nothing.',
        tags: ['social', 'on:'],
    },
];
