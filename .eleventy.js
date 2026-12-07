import interlinker from '@photogabble/eleventy-plugin-interlinker';
import wordstats from '@photogabble/eleventy-plugin-word-stats';
import blogtimes from '@photogabble/eleventy-plugin-blogtimes';
import screenshot from './lib/helpers/screenshot.js';
import rss from '@11ty/eleventy-plugin-rss';
import syntaxHighlight from '@11ty/eleventy-plugin-syntaxhighlight';
import postGraph from '@rknightuk/eleventy-plugin-post-graph';
import postcss from '@jgarber/eleventy-plugin-postcss';
import hashtags from './lib/helpers/hashtags.js';
import markdown from './lib/markdown.js';
import {registerShortcodes} from "./lib/shortcodes.js";
import {registerFilters} from "./lib/filters.js";
import {registerCollections} from "./lib/collections.js";
import * as Eleventy from '@11ty/eleventy';
import ToCPlugin from '@uncenter/eleventy-plugin-toc';
const {EleventyRenderPlugin} = Eleventy;

const isProduction = process.env.ELEVENTY_ENV === 'production';

export default async function (eleventyConfig) {

  // Drafts are visible when developing but never make it into a production build.
  eleventyConfig.addPreprocessor('drafts', '*', (data) => {
    if (data.draft && isProduction) return false;
  });

  // Don't use the .gitignore for ignoring paths
  eleventyConfig.setUseGitIgnore(false);

  //
  // Install Plugins
  //

  /**
   * Table of Contents Plugin
   * @deprecated replaced by use toc_headings filter
   * @see https://github.com/uncenter/eleventy-plugin-toc
   */
  eleventyConfig.addPlugin(ToCPlugin, {
    ignoredElements: ['a']
  });

  /**
   * 11ty Render Plugin
   * @see https://www.11ty.dev/docs/plugins/render/
   */
  eleventyConfig.addPlugin(EleventyRenderPlugin);

  /**
   * @rknightuk/eleventy-plugin-post-graph
   * @see https://www.npmjs.com/package/@rknightuk/eleventy-plugin-post-graph
   */
  eleventyConfig.addPlugin(postGraph, {
    boxColor: 'var(--stats-box)',
    highlightColor: 'var(--stats-box-highlight)',
    textColor: 'var(--page-text-colour)',
  });

  // TODO: REL2024, should this be its own external plugin? Are there alternatives to use?
  // TODO: Disabled until fixed as part of REL2024
  eleventyConfig.addPlugin(screenshot);

  /**
   * @photogabble/eleventy-plugin-interlinker
   * @see https://www.npmjs.com/package/@photogabble/eleventy-plugin-interlinker
   */
  eleventyConfig.addPlugin(interlinker, {
    defaultLayout: 'layouts/embed.liquid',
  });

  /**
   * Plugin normalises hashtags being converted into page tags.
   * @photogabble/eleventy-plugin-tag-normaliser
   * @see https://www.npmjs.com/package/@photogabble/eleventy-plugin-tag-normaliser
   */
  eleventyConfig.addPlugin(hashtags, {
    ignore: ['PHP', 'JavaScript', 'DOScember'],
    similar: {
      'Old Web': ['OldWeb'],
      'Game Development': ['GameDev'],
      'Retro Computing': ['RetroComputing'],
      'Node JS': ['Node'],
      '365 Day Project': ['365DayProject']
    },
  });

  /**
   * Plugin registers PostCSS as a renderer for .css files.
   * @jgarber/eleventy-plugin-postcss
   * @see https://www.npmjs.com/package/@jgarber/eleventy-plugin-postcss
   */
  eleventyConfig.addPlugin(postcss);

  /**
   * @photogabble/eleventy-plugin-blogtimes
   * @see https://www.npmjs.com/package/@photogabble/eleventy-plugin-blogtimes
   */
  eleventyConfig.addPlugin(blogtimes, {
    generateHTML: (outputUrl, options) => `<img alt="Blogtimes histogram" width="${options.width}" height="${options.height}" src="${outputUrl}" style="min-width: auto;" />`,
    lastXDays: 180,
  });

  /**
   * @photogabble/eleventy-plugin-word-stats
   * @see https://www.npmjs.com/package/@photogabble/eleventy-plugin-word-stats
   */
  const numberFormat = new Intl.NumberFormat('en-GB');

  eleventyConfig.addPlugin(wordstats, {
    output: (stats) => {
      const words = numberFormat.format(stats.words);
      return {
        words: stats.words,
        time: stats.text,
        text: `~${words} words, ${Math.round(stats.minutes)} min`
      };
    }
  });

  /**
   * @11ty/eleventy-plugin-rss
   * Provides helper functions for creating RSS Feeds
   * @see https://www.11ty.dev/docs/plugins/rss/
   */
  eleventyConfig.addPlugin(rss);

  /**
   * @11ty/eleventy-plugin-syntaxhighlight
   * Provides build time transformation of code blocks using PrismJS syntax highlighting
   * @todo check highlighting of tree and other special languages I had set before still works
   * @see https://www.11ty.dev/docs/plugins/syntaxhighlight/
   */
  eleventyConfig.addPlugin(syntaxHighlight, {
    preAttributes: { tabindex: 0 }
  });

  //
  // Filters, Collections, Transformers and Shortcodes
  //

  registerShortcodes(eleventyConfig);
  registerFilters(eleventyConfig);
  registerCollections(eleventyConfig);

  //
  // Static assets
  //

  eleventyConfig.addPassthroughCopy({
    'public/favicon': '/',
    'public/files': 'files',
    'public/img': 'img',
    'public/sounds': 'sounds',
    '_redirects': '_redirects',
    'public/og-image': 'img/og-image',
    'public/main.js': 'main.js',
  });

  //
  // Markdown-It
  //

  eleventyConfig.setLibrary('md', markdown());

  return {
    templateFormats: ["md", "njk", "html"],
    // Markdown is not pre-processed by a template engine: posts contain code samples with {{ }}.
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
    dir: {
      input: "src",
      output: "_site"
    }
  };
};
