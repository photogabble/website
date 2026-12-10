/**
 * Files within this folder describe my lists and collections. This replaces the legacy lists-meta.js data file.
 * The file slug becomes the list's identifier e.g. test.md will reference all posts tagged as `list/test`. This
 * allows writing a custom copy for each list as well as easily deciding which layout to use.
 */

export default {
  // Do not include in RSS Feed
  excludeFromFeed: true,

  // Tagged as a special topic type, these aren't regular pages
  tags: ['type/list'],

  // Do not display page metadata
  hide_meta: true,

  folder: ['lists'],

  // Defaulting to a grid of bookmarks as most lists will be of this type.
  sidebar_component: 'bookmark-grid',

  // This is used by the lists sidebar component to group lists.
  // Current valid values are: media or collection.
  list_category: 'collection',

  // Most lists use the list page layout
  layout: 'layouts/taxonomy.njk',

  eleventyComputed: {
    kicker: () => '<a href="/lists/">Lists</a>',
    permalink: data => data.permalink || `/lists/${data.page.fileSlug}/`,
    items(data) {
      const slug = data.list_slug ?? data.page.fileSlug;
      return (data.collections.lists ?? []).find(list => list.slug === slug)?.items ?? [];
    },
  },
}
