import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import FeaturesOverview from '../components/FeaturesOverview';
import LatestPosts from '../components/LatestPosts';
import Footer from '../components/Footer';
import { getLatestBlogPosts } from '../utils/localStorage';

/**
 * LandingPage
 * Main public landing page for WriteSpace.
 * Displays navbar, hero, features, latest blog posts, and footer.
 * Handles blog post fetching and error/empty states.
 */
const LandingPage = () => {
  const [latestPosts, setLatestPosts] = useState([]);
  const [postsError, setPostsError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch latest blog posts from localStorage on mount
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setPostsError(null);

    try {
      const posts = getLatestBlogPosts(3); // Get up to 3 posts
      if (isMounted) {
        setLatestPosts(posts);
      }
    } catch (err) {
      // Log error for debugging, but do not expose sensitive info
      // eslint-disable-next-line no-console
      console.error('Error fetching blog posts:', err);
      if (isMounted) {
        setPostsError('Unable to load blog posts at this time.');
        setLatestPosts([]);
      }
    } finally {
      if (isMounted) setLoading(false);
    }

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-900">
      {/* Adaptive Navbar */}
      <Navbar />

      {/* Hero Section */}
      <main className="flex-1">
        <HeroSection />

        {/* Features Overview */}
        <section aria-labelledby="features-heading" className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2
              id="features-heading"
              className="text-2xl font-bold text-center mb-8 text-gray-800"
            >
              Why WriteSpace?
            </h2>
            <FeaturesOverview />
          </div>
        </section>

        {/* Latest Blog Posts */}
        <section
          aria-labelledby="latest-posts-heading"
          className="py-12 bg-white"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2
              id="latest-posts-heading"
              className="text-2xl font-bold text-center mb-8 text-gray-800"
            >
              Latest Blog Posts
            </h2>
            <LatestPosts
              posts={latestPosts}
              loading={loading}
              error={postsError}
            />
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default LandingPage;