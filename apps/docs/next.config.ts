import path from "node:path";

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname, "../.."),
    rules: {
      // Examples are compiled from package source, where CodeBlock imports its
      // language icons as text with Vite's `?raw`.
      "*.svg": {
        condition: { query: /[?&]raw(?=&|$)/ },
        type: "raw",
      },
    },
  },
};

export default nextConfig;
