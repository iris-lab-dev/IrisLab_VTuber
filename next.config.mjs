/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  output: 'export', // 정적 HTML로 내보내기 설정
  distDir: 'docs',  // 빌드 결과물이 저장될 폴더명 지정
}

export default nextConfig
