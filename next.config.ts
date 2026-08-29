import type { NextConfig } from "next";

// Домен продакшена (совпадает с DOMAIN на бэкенде)
const domain = process.env.DOMAIN ?? "nesterenko.design";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Изображения, загруженные через админ-панель (Django)
      { protocol: "http", hostname: "localhost", port: "8000" },
      { protocol: "http", hostname: "127.0.0.1", port: "8000" },
      // Прод: те же изображения с боевого домена
      { protocol: "https", hostname: domain },
      { protocol: "https", hostname: `www.${domain}` },
    ],
    // Dev: оптимизатор ходит на локальный Django (SSRF-защита Next 16)
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== "production",
  },
};

export default nextConfig;
