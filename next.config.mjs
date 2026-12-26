/** @type {import('next').NextConfig} */
const nextConfig = {
  // fetchloom's landing page is a static build in public/fetchloom/
  async rewrites() {
    return [
      { source: '/fetchloom', destination: '/fetchloom/index.html' },
      { source: '/fetchloom/compare/:page', destination: '/fetchloom/compare/:page/index.html' },
    ]
  },
}
export default nextConfig
