import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'http',
        hostname: 'googleusercontent.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'blog-api.urbantrends.dev',
        pathname: '/media/**',
      },
      {
        protocol: 'http',
        hostname: 'blog-api.urbantrends.dev',
        pathname: '/media/**',
      },
    ],
  },
};

export default nextConfig;
