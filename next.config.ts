import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  turbopack: { root: process.cwd() },
  trailingSlash: true,
  experimental: { inlineCss: true },
};

export default config;
