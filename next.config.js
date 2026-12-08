/** @type {import('next').NextConfig} */
// ASCII only in this file (see Zodily: a non-ASCII byte in a comment broke two Railway builds).
module.exports = {
  poweredByHeader: false,
  async redirects() {
    const legal = ["/terms", "/tos", "/imprint", "/impressum", "/privacy", "/contact", "/contact-us", "/support", "/legal", "/mentions-legales", "/cgv"];
    return [
      ...legal.map((source) => ({ source, destination: "/en/legal", permanent: true })),
      { source: "/pricing", destination: "/en", permanent: true },
      { source: "/favicon.ico", destination: "/icon.svg", permanent: true },
    ];
  },
  async headers() {
    return [{
      source: "/(.*)",
      headers: [
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    }];
  },
};
