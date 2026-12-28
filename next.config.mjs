/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "standalone",
  poweredByHeader: false,
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      canvg: false,
      html2canvas: false,
      dompurify: false,
    };
    return config;
  },
  turbopack: {
    resolveAlias: {
      canvg: "./src/app/utils/emptyModule.ts",
      html2canvas: "./src/app/utils/emptyModule.ts",
      dompurify: "./src/app/utils/emptyModule.ts",
    },
  },
};

export default nextConfig;
