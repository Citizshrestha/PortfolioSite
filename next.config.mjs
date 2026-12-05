/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/assets/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  // Only local images are used, so no remote hosts are allowed.
  // To load external images later, add a strict images.remotePatterns entry.
  images: {
    formats: ['image/webp', 'image/avif'],
    qualities: [75, 100], // 100 is used by the hero photo (components/Photo.jsx)
  },
  // Increase body size limit for large files
  experimental: {
    largePageDataBytes: 128 * 1000, // 128KB
  },
};

export default nextConfig;
