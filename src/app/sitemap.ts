import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

const BASE_URL = "https://printform-demo.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/shop",
    "/about",
    "/cart",
    "/checkout",
    "/contact",
    "/faq",
    "/privacy-policy",
    "/cookie-policy",
    "/terms-and-conditions",
    "/shipping-policy",
    "/return-policy",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: "weekly",
    priority: route === "/" ? 1 : 0.7,
  }));

  for (const cat of categories) {
    entries.push({
      url: `${BASE_URL}/shop/category/${cat.slug}`,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  for (const product of products) {
    entries.push({
      url: `${BASE_URL}/product/${product.slug}`,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  return entries;
}
