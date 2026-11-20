/**
 * Files within this folder become the details page for a given topic (tag).
 * This is useful when you want to give some description or story behind why
 * a certain topic exists, such as with #blogging and #oldWeb where I have
 * an extensive personal history that I would like to share.
 */
export default {
  // Tagged as special topic type, these aren't regular pages
  tags: ['type/topic'],
  tint: 'sage',
  eleventyComputed: {
    kicker: () => '<a href="/topic/">Topic</a>',
    // todo: not sure if this is used
    statistics_collection(data) {
      return data.collections.topics.find(({topic}) => topic === (data.topic ?? data.title));
    },
    description: 'Hello <strong>World</strong>',
    permalink: data => `/topic/${data.page.fileSlug}/`,
    items(data) {
      const name = data.topic ?? data.title;
      return (data.collections.topics ?? []).find(topic => topic.name === name)?.items ?? [];
    },
  },
}
