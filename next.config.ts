import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Sem basePath: funciona em raiz, em subpath, em localhost — URL relativo resolve tudo
};

export default nextConfig;