/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'www.cgtta.in' },
      { protocol: 'https', hostname: 'images.unsplash.com' }
    ]
  },
  reactStrictMode: true
};
export default nextConfig;
