/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
      remotePatterns: [
        { protocol: 'https', hostname: '**.supabase.co' },
        { protocol: 'https', hostname: 'i.imgur.com' },
        { protocol: 'https', hostname: '**.instagram.com' },
        { protocol: 'https', hostname: 'instagram.com' },
      ],
    },
    experimental: {
      serverActions: {
        allowedOrigins: ['localhost:3000'],
      },
    },
  }
  
  module.exports = nextConfig