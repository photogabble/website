import {newest} from "./filters.js";

/**
 * Is the given tag a special tag? Special tags are used to denote content that belongs to a list
 * or series with the prefix: list/ or series/. Other special tags might exist in-future, but
 * at time of writing only the aforementioned are used.
 *
 * @param tag {string}
 * @return {boolean}
 */
export const isSpecialTag = (tag = '') => tag.includes('/');

/**
 * Tags that I don't want to display on the front end in a posts topics list.
 */
export const hiddenTags = ['writing', 'all', 'post', 'posts'];

/**
 *
 * @param {Array<string>} tags
 * @returns {Array<string>}
 */
export const topicTags = (tags = []) => (Array.isArray(tags) ? tags : [tags])
  .filter(tag => typeof tag === 'string' && !isSpecialTag(tag) && !hiddenTags.includes(tag));

/**
 * Convert a value into an instance of Date, or undefined on failure.
 */
export const toDate = (value) => {
  if (!value) return undefined;
  if (value instanceof Date) return value;
  const d = new Date(value);
  return isNaN(d.getTime()) ? undefined : d;
};
