import type { NextConfig } from "next";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isProjectPage =
  process.env.GITHUB_ACTIONS === "true" &&
  repositoryName !== undefined &&
  !repositoryName.endsWith(".github.io");
const githubPagesBasePath = isProjectPage ? `/${repositoryName}` : undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath: githubPagesBasePath,
  assetPrefix: githubPagesBasePath,
  env: {
    NEXT_PUBLIC_SITE_BASE_PATH: githubPagesBasePath ?? "",
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
