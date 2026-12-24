/** @type {import('next').NextConfig} */
const basePath = "/nexo-mvp";

const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath,
  assetPrefix: `${basePath}/`,
  trailingSlash: true,
};

export default nextConfig;
