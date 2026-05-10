/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: __dirname,
  },
  experimental: {
    cpus: 2,
  },
}

module.exports = nextConfig
