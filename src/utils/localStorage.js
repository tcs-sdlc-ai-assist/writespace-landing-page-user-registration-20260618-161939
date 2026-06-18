/**
 * Safe localStorage access helpers with error handling.
 * All access is wrapped in try/catch and returns sensible defaults on error.
 */

/**
 * Safely get an item from localStorage and parse as JSON.
 * @param {string} key
 * @returns {any|null}
 */
export function safeGetItem(key) {
  try {
    const value = window.localStorage.getItem(key);
    if (value === null || value === undefined) return null;
    return JSON.parse(value);
  } catch (err) {
    // Do not log sensitive data
    // Optionally log error for debugging: console.error('localStorage get error:', err);
    return null;
  }
}

/**
 * Safely set an item in localStorage as JSON.
 * @param {string} key
 * @param {any} value
 */
export function safeSetItem(key, value) {
  try {
    if (value === undefined) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, JSON.stringify(value));
    }
  } catch (err) {
    // Do not log sensitive data
    // Optionally log error for debugging: console.error('localStorage set error:', err);
  }
}

/**
 * Get up to `count` latest blog posts from localStorage.
 * Blog posts are expected to be stored under 'ws_blog_posts' as an array.
 * @param {number} count
 * @returns {Array}
 */
export function getLatestBlogPosts(count = 3) {
  try {
    const posts = safeGetItem('ws_blog_posts');
    if (!Array.isArray(posts)) return [];
    // Sort by date descending (if available), fallback to insertion order
    return posts
      .slice()
      .sort((a, b) => {
        const da = a.date ? new Date(a.date).getTime() : 0;
        const db = b.date ? new Date(b.date).getTime() : 0;
        return db - da;
      })
      .slice(0, count);
  } catch (err) {
    // Do not log sensitive data
    return [];
  }
}