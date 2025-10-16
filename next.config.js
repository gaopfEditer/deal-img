/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['localhost'],
  },
  webpack: (config, { isServer }) => {
    // 在服务端渲染时忽略canvas模块
    if (isServer) {
      config.externals.push('canvas');
    }
    
    // 忽略canvas模块的警告
    config.resolve.fallback = {
      ...config.resolve.fallback,
      canvas: false,
    };
    
    return config;
  },
}

module.exports = nextConfig
