/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
    domains: ['www.newmetrics.net', 'images.unsplash.com', 'plus.unsplash.com'],
  },
}

export default nextConfig
