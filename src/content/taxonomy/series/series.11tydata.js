/**
 * Series and Volumes
 *
 * This folder contains landing pages for long-running series, the idea here is
 * to group serial content such as tutorials under an index page. I also
 * want to make use of this for the Week In Review, in which case the different
 * years will be different _volumes_ of the same series.
 *
 */
export default {
  // Tagged as special topic type, these aren't regular pages
  tags: ['type/series'],
  listing: 'ordered',
  eleventyComputed: {
    kicker: () => '<a href="/series/">Series</a>',
    permalink: data => `series/${data.page.fileSlug}/`,
    items(data) {
      // TODO: remove sidebar_topic, for series_tag
      const tag = data.series_tag ?? data.sidebar_topic ?? `series/${data.page.fileSlug}`;
      return data.collections[tag] ?? [];
    },
  },
}
