import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Retired e-commerce routes mapped to their technical support equivalents.
  // Kept temporary (307) until the route structure is approved for launch.
  async redirects() {
    return [
      { source: "/shop", destination: "/services", permanent: false },
      { source: "/shop/category/:slug", destination: "/services", permanent: false },
      { source: "/product/:slug", destination: "/services", permanent: false },
      { source: "/cart", destination: "/support-request", permanent: false },
      { source: "/checkout", destination: "/support-request", permanent: false },
      { source: "/shipping-policy", destination: "/service-disclaimer", permanent: false },
      { source: "/return-policy", destination: "/service-disclaimer", permanent: false },
    ];
  },
};

export default nextConfig;
