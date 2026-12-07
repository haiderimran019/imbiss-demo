import type { NextConfig } from "next";

// GitHub Pages serves the site from /<repo-name>/, so the Pages workflow sets
// PAGES_BASE_PATH (e.g. "/imbiss-demo"). Locally and on Vercel it is empty.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export", // plain static files: works on GitHub Pages and Vercel
  trailingSlash: true,
  basePath,
  images: { unoptimized: true }, // no image server on static hosting
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
