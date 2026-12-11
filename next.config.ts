import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isGithubPages ? "/clinicaessence" : undefined,
  assetPrefix: isGithubPages ? "/clinicaessence/" : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
