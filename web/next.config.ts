import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@electric-sql/pglite"],

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy-Report-Only",
            value: "require-trusted-types-for 'script'; trusted-types 'none'",
          },
        ],
      },
    ];
  },
};

export default nextConfig;