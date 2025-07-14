import { BASE_PATH } from '@/configs/constant';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  output: 'standalone',
  basePath: `/${BASE_PATH}`,
  async redirects() {
    return [
      {
        source: '/',
        destination: `/dashboard/host-management`,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
