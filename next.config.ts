import type { NextConfig } from "next";

// Tüm yanıtlara eklenen güvenlik başlıkları. Sıkı bir script-src CSP bilinçli olarak yok: uygulama tarayıcıda
// kod çalıştıran özellikler (PGlite/WASM, canlı demolar, mermaid) içeriyor; onları bozmadan çerçeveleme,
// biçim ve yönlendirme saldırılarına karşı koruyan kısımlar açık.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Yazılarım kaydı sunucu eylemiyle gider; varsayılan 1 MB uzun yazılarda yetmez. Vercel istek tavanı 4,5 MB.
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
