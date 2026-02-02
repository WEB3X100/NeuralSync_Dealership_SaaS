
import { withNextVideo } from 'next-video/process';
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'standalone', // Required for Docker
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'stream.mux.com',
        port: '',
        pathname: '/**',
      }
    ]
  }
};

export default withNextVideo(nextConfig);