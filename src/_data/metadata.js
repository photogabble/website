export default {
  commit: {
    ref: process.env.COMMIT_REF || null,
    url: process.env.REPOSITORY_URL
  },
  title: "PhotoGabble",
  description: "Blog and general digital garden of the full stack programmer Simon Dann.",
  url: "https://photogabble.co.uk",
  feedUrl: "https://photogabble.co.uk/writing/feed.xml",
  author: {
    name: "Simon Dann",
    email: "simon@photogabble.co.uk"
  },
  specialTags: {
    'type/changelog': {
      title: 'Changelog',
      sidebar_title: 'Release Notes / Changelog',
      permalink: '/changelog/'
    },
    'type/glossary': {
      title: 'Glossary',
      sidebar_title: 'Glossary Terms',
      permalink: '/glossary/',
    },
    'type/essay': {
      title: 'Essays',
      sidebar_title: 'Longform Writing',
      permalink: '/essays/',
    },
    'type/noteworthy': {
      title: 'Noteworthy',
      sidebar_title: 'Noteworthy items',
      permalink: '/noteworthy/',
    },
    'type/tutorial': {
      title: 'Tutorials',
      sidebar_title: 'How-to guides and tutorial series',
      permalink: '/tutorials/',
    },
    'type/thought': {
      title: 'Thoughts',
      sidebar_title: 'Thoughtful Thoughts',
      permalink: '/thoughts/',
    },
    'type/mirror': {
      title: 'Mirrored Code Snippets',
      permalink: '/mirrored/',
    },
    'type/resource': {
      title: 'Resources',
      permalink: '/resources/'
    },
    'resource/bookmark': {
      title: 'Bookmark',
      permalink: '/resources/bookmarks/'
    },
  },

  /**
   * Content types of writing. The key matches the `type/{key}` tag set by each
   * folder's 11tydata file. Queried by `typeMeta` filter.
   */
  types: {
    essay: {
      title: 'Essays',
      singular: 'Essay',
      permalink: '/essays/',
      description: 'Longform writing on ideas I am invested in and have spent time thinking about.',
    },
    tutorial: {
      title: 'Tutorials',
      singular: 'Tutorial',
      permalink: '/tutorials/',
      description: 'How-to guides and tutorial series; an attempt at spreading what I know.',
    },
    noteworthy: {
      title: 'Noteworthy',
      singular: 'Noteworthy',
      permalink: '/noteworthy/',
      description: 'Interesting things I have found, made or learned that I want to share.',
    },
    thought: {
      title: 'Thoughts',
      singular: 'Thought',
      permalink: '/thoughts/',
      description: 'Quick, weakly held ideas on things I haven’t fully worked out yet.',
    },
    glossary: {
      title: 'Glossary',
      singular: 'Glossary term',
      permalink: '/glossary/',
      description: 'Definitions of phrases as I understand and use them.',
    },
    changelog: {
      title: 'Changelog',
      singular: 'Release note',
      permalink: '/changelog/',
      description: 'Release notes for this website, it is never finished.',
      infoPartial: true,
    },
  },

  /**
   * Growth stages of a note, from `stage/{key}` tags.
   * @see https://maggieappleton.com/garden-history
   */
  stages: {
    seedling: {title: 'Seedling', icon: '🌱'},
    budding: {title: 'Budding', icon: '🌿'},
    evergreen: {title: 'Evergreen', icon: '🌳'},
    ephemeral: {title: 'Ephemeral', icon: '🍂'},
  },

  listGroups: {
    media: {
      title: 'Media',
      description: 'Lists of things I have read, watched or listened to.'
    },
    community: {
      title: 'Small Web Community',
      description: 'Lists of community paraphernalia related to the Small Web'
    },
    collection: {
      title: 'Collections'
    },
  },
}
