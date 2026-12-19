import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  experimental: { inlineCss: true },
};

export default config;
