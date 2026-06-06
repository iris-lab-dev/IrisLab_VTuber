/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  output: 'export', // 정적 HTML로 내보내기 설정
  trailingSlash: true,
}

export default nextConfig
