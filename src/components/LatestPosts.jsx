import React from 'react';
import PropTypes from 'prop-types';

/**
 * LatestPosts
 * Displays up to three latest blog posts from localStorage.
 * Handles loading, error, and empty state gracefully.
 *
 * @param {Object} props
 * @param {Array} props.posts - Array of latest blog post objects
 * @param {boolean} props.loading - Loading state
 * @param {string|null} props.error - Error message if any
 */
const LatestPosts = ({ posts, loading, error }) => {
  // Render loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center py-8" aria-live="polite">
        <span className="text-gray-500 text-lg">Loading latest posts...</span>
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <div
        className="flex flex-col items-center justify-center py-8"
        role="alert"
        aria-live="assertive"
      >
        <svg
          className="h-8 w-8 text-red-400 mb-2"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M18.364 5.636l-1.414-1.414A9 9 0 103 12.999h2a7 7 0 1111.95-5.364l1.414-1.414z"
          />
        </svg>
        <span className="text-red-600 text-lg">{error}</span>
      </div>
    );
  }

  // Render empty state
  if (!posts || posts.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-8"
        aria-live="polite"
      >
        <svg
          className="h-8 w-8 text-gray-400 mb-2"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span className="text-gray-600 text-lg">
          No blog posts yet. Be the first to write!
        </span>
      </div>
    );
  }

  // Render up to 3 latest posts
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {posts.map((post) => (
        <article
          key={post.id || post.title}
          className="bg-white rounded-lg shadow hover:shadow-md transition flex flex-col"
          tabIndex={0}
          aria-label={`Blog post: ${post.title}`}
        >
          <div className="p-6 flex-1 flex flex-col">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {post.title}
            </h3>
            <p className="text-gray-700 flex-1 mb-4 line-clamp-4">
              {post.excerpt || post.content?.slice(0, 120) || ''}
              {post.content && post.content.length > 120 ? '...' : ''}
            </p>
            <div className="flex items-center justify-between mt-auto">
              <span className="text-sm text-gray-500">
                {post.author ? `By ${post.author}` : 'By Guest'}
              </span>
              <span className="text-sm text-gray-400">
                {post.date
                  ? new Date(post.date).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })
                  : ''}
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

LatestPosts.propTypes = {
  posts: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      title: PropTypes.string.isRequired,
      excerpt: PropTypes.string,
      content: PropTypes.string,
      author: PropTypes.string,
      date: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    })
  ),
  loading: PropTypes.bool,
  error: PropTypes.string,
};

LatestPosts.defaultProps = {
  posts: [],
  loading: false,
  error: null,
};

export default LatestPosts;