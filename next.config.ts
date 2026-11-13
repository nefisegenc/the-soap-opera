import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The journal lives on the home page; posts stay at /blog/[slug]
  async redirects() {
    return [{ source: "/blog", destination: "/#blog", permanent: false }];
  },
};

export default nextConfig;
