import type { NextConfig } from "next";

const githubPages = process.env.GITHUB_PAGES === "true";
const repository = "aether-studio";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: githubPages ? `/${repository}` : undefined,
  assetPrefix: githubPages ? `/${repository}/` : undefined,
  turbopack: {
    root: process.cwd(),
  },
  transpilePackages: [
    "three",
    "@react-three/fiber",
    "@react-three/drei",
    "@react-three/postprocessing",
  ],
};

export default nextConfig;
