import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_STATIC_MODE: isGitHubPages ? "true" : "false",
  },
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
