/**
 * Slug generator utility
 * Generates SEO-friendly kebab-case slugs and ensures uniqueness by checking database.
 */

function toKebabCase(str) {
  if (!str) return '';
  return str
    .toString()
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[\s\W-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Generates a unique slug for a given Model and title/name.
 * If slug exists, appends numerical suffix (-1, -2, etc.).
 *
 * @param {mongoose.Model} Model
 * @param {string} text - Title or Name
 * @param {string} [customSlug] - User provided slug if any
 * @param {string} [excludeId] - Document ID to exclude (for updates)
 * @returns {Promise<string>}
 */
async function generateUniqueSlug(Model, text, customSlug = null, excludeId = null) {
  let baseSlug = toKebabCase(customSlug || text);
  if (!baseSlug) baseSlug = 'item';

  let currentSlug = baseSlug;
  let counter = 1;

  while (true) {
    const query = { slug: currentSlug };
    if (excludeId) {
      query._id = { $ne: excludeId };
    }

    const existing = await Model.findOne(query).select('_id').lean();
    if (!existing) {
      return currentSlug;
    }

    currentSlug = `${baseSlug}-${counter}`;
    counter++;
  }
}

module.exports = {
  toKebabCase,
  generateUniqueSlug,
};

