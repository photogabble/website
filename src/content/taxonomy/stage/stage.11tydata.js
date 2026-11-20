/**
 * Content Stages
 *
 */
export default {
    // Tagged as special topic type, these aren't regular pages
    tags: ['type/stage'],
    tint: 'sage',

    eleventyComputed: {
        kicker: () => '<a href="/growth/">Growth stage</a>',
        permalink: data => (data.permalink === '')
                ? `/growth/${data.page.fileSlug}/`
                : data.permalink,
        items: data => data.collections[`stage/${data.page.fileSlug}`] ?? [],
    },
}
