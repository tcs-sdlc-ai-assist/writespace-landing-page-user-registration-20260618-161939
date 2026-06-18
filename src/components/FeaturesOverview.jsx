import React from 'react';

/**
 * FeaturesOverview
 * Showcase of WriteSpace features.
 * Responsive and accessible.
 */
const features = [
  {
    name: 'Write & Publish',
    description:
      'Create beautiful blog posts with our intuitive editor. Share your thoughts and stories with the world in just a few clicks.',
    icon: (
      <svg
        className="h-8 w-8 text-blue-600"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 20h9"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.5 3.5a2.121 2.121 0 113 3L7 19l-4 1 1-4L16.5 3.5z"
        />
      </svg>
    ),
  },
  {
    name: 'Discover Content',
    description:
      'Explore the latest posts from the community. Find inspiration, learn new things, and connect with fellow writers.',
    icon: (
      <svg
        className="h-8 w-8 text-blue-600"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    name: 'Safe & Secure',
    description:
      'Your privacy matters. We use secure practices to keep your data safe and never expose sensitive information.',
    icon: (
      <svg
        className="h-8 w-8 text-blue-600"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
  },
];

const FeaturesOverview = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    {features.map((feature, idx) => (
      <div
        key={feature.name}
        className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow hover:shadow-md transition"
      >
        <div className="mb-4" aria-hidden="true">
          {feature.icon}
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {feature.name}
        </h3>
        <p className="text-gray-600">{feature.description}</p>
      </div>
    ))}
  </div>
);

export default FeaturesOverview;