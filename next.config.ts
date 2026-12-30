import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isGitHubPages
    ? {
        output: "export",
        basePath: "/vnoi",
        assetPrefix: "/vnoi/",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        serverExternalPackages: ["node:sqlite"],
      }),
};

export default nextConfig;
