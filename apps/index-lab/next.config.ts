import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@vmc/concorde-adapter"],
  // Solo dev: el dueño abre el lab en 127.0.0.1 (localhost le da 431 por cookies); sin esto Next no hidrata ahí.
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
