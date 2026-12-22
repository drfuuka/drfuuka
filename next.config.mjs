/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // The artwork is already WebP; re-encoding to AVIF costs seconds on a cold cache.
    formats: ["image/webp"],
    qualities: [75, 85],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
