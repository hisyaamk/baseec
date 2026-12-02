import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig = {
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      { source: "/link", destination: "/contact", permanent: true },
      { source: "/link.html", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
