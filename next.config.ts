import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // thesoapopera.nl is a second domain; send it to the main one so carts and search rankings stay in one place
      ...["thesoapopera.nl", "www.thesoapopera.nl"].map((host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host }],
        destination: "https://www.thesoapopera.co/:path*",
        permanent: true,
      })),
      // The journal lives on the home page; posts stay at /blog/[slug]
      { source: "/blog", destination: "/#blog", permanent: false },
    ];
  },
};

export default nextConfig;
