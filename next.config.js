/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  
  // Allow images from Figma MCP server
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3845',
        pathname: '/assets/**',
      },
    ],
  },

  // Proxy requests to Figma MCP server (optional fallback)
  async rewrites() {
    return [
      {
        source: '/figma-mcp/:path*',
        destination: 'http://localhost:3845/:path*',
      },
    ]
  },
}

module.exports = nextConfig
