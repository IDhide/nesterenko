import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Изображения, загруженные через админ-панель (Django)
      { protocol: "http", hostname: "localhost", port: "8000" },
      { protocol: "http", hostname: "127.0.0.1", port: "8000" },
    ],
    // Dev: оптимизатор ходит на локальный Django (SSRF-защита Next 16)
    dangerouslyAllowLocalIP: true,
  },
};

export default nextConfig;
