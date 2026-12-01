import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Yazılarım kaydı sunucu eylemiyle gider; varsayılan 1 MB uzun yazılarda yetmez. Vercel istek tavanı 4,5 MB.
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
};

export default nextConfig;
