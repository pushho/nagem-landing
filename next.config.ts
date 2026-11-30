import type { NextConfig } from "next";
import { BASE_PATH } from "./lib/paths";

// All ad landings live under /ads/* on the WordPress host.
// Example: https://nagemclinic.com/ads/dental-clinic-dubai/
// Later:   https://nagemclinic.com/ads/laser-treatment/
const nextConfig: NextConfig = {
  // Static HTML/CSS/JS for cPanel shared hosting.
  // `pnpm build` writes to `out/`, then copies to `ads/` for upload.
  output: "export",
  trailingSlash: true,
  basePath: BASE_PATH,
  assetPrefix: BASE_PATH,
  images: {
    unoptimized: true,
  },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
