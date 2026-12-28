import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  reactStrictMode: true,
  output: "standalone",
  outputFileTracingIncludes: {
    "/**": ["./node_modules/@chakra-ui/**/*"],
  },
  async rewrites() {
    return [
      { source: "/favicon.ico", destination: "/api/favicon" },
      {
        source: "/courses/:file",
        destination: "/api/courses/image?file=:file",
      },
    ];
  },
};

export default nextConfig;
