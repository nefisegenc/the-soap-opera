import type { NextConfig } from "next";
import { LANGUAGES } from "./src/lib/i18n";

const languageParam = `:lang(${LANGUAGES.map(({ code }) => code).join("|")})`;

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // thesoapopera.nl is a second domain; send it to the main one so carts and search rankings stay in one place.
      // Its home page opens the Dutch site; other paths get the visitor's language from the proxy.
      ...["thesoapopera.nl", "www.thesoapopera.nl"].flatMap((host) => [
        {
          source: "/",
          has: [{ type: "host" as const, value: host }],
          destination: "https://www.thesoapopera.co/nl",
          permanent: true,
        },
        {
          source: "/:path+",
          has: [{ type: "host" as const, value: host }],
          destination: "https://www.thesoapopera.co/:path+",
          permanent: true,
        },
      ]),
      // The journal lives on the home page; posts stay at /[lang]/blog/[slug]
      { source: "/blog", destination: "/#blog", permanent: false },
      { source: `/${languageParam}/blog`, destination: "/:lang#blog", permanent: false },
    ];
  },
};

export default nextConfig;
