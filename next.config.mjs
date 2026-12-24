import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

export default {
  poweredByHeader: false,
  outputFileTracingIncludes: { "/*": ["./public/mods/**/*"] },
  experimental: { inlineCss: true },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.modrinth.com" },
      { protocol: "https", hostname: "**.forgecdn.net" },
    ],
    minimumCacheTTL: 2678400,
  },
  webpack(config, { webpack, isServer, dev }) {
    if (!isServer && !dev) {
      config.plugins.push(new webpack.NormalModuleReplacementPlugin(/build[\\/]polyfills[\\/]polyfill-module(\.js)?$/, path.join(root, "lib/empty-polyfill.js")));
    }
    return config;
  },
};