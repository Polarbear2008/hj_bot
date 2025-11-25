/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    swcMinify: true,
    // Disable static optimization for API routes
    experimental: {
        isrMemoryCacheSize: 0,
    },
}

module.exports = nextConfig
