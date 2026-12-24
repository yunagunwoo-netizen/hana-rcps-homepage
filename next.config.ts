import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const staticCacheHeaders = [
  {
    key: "Cache-Control",
    value: "public, max-age=86400, stale-while-revalidate=604800",
  },
];

// 댕이톡 소개는 앱의 소개 페이지 한 곳에서만 관리한다. app/dangitalk 는 되돌릴 때를 위해 남겨 둔 옛 페이지다.
const dangitalkAbout = "https://talk.ping.ai.kr/about";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/dangitalk", destination: dangitalkAbout, permanent: false },
      { source: "/dangitalk.html", destination: dangitalkAbout, permanent: false },
      { source: "/dangitalk.htm", destination: dangitalkAbout, permanent: false },
      { source: "/dang-v7.html", destination: dangitalkAbout, permanent: false },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/company-v6.html", destination: "/", permanent: true },
      { source: "/ping.html", destination: "https://ping.ai.kr/", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/images/:path*", headers: staticCacheHeaders },
      { source: "/videos/:path*", headers: staticCacheHeaders },
      { source: "/renewal/assets/:path*", headers: staticCacheHeaders },
    ];
  },
};

export default nextConfig;
