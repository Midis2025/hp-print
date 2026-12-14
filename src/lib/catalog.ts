import type { CategorySlug, Product } from "@/types";

export type SortOption = "newest" | "price-asc" | "price-desc" | "name-asc";

export interface CatalogFilters {
  category?: CategorySlug | "all";
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  colour?: "all" | "Color" | "Monochrome";
  wirelessOnly?: boolean;
  multifunctionOnly?: boolean;
  duplexOnly?: boolean;
  inStockOnly?: boolean;
  sort?: SortOption;
}

export function filterAndSortProducts(
  items: Product[],
  filters: CatalogFilters
): Product[] {
  const query = (filters.search ?? "").trim().toLowerCase();

  const filtered = items.filter((product) => {
    if (filters.category && filters.category !== "all" && product.category !== filters.category) {
      return false;
    }

    if (query) {
      const searchable = [
        product.name,
        product.modelNumber,
        product.categoryLabel,
        product.shortDescription,
        product.printTechnology,
        ...product.connectivity,
      ]
        .join(" ")
        .toLowerCase();
      if (!searchable.includes(query)) {
        return false;
      }
    }

    if (typeof filters.minPrice === "number" && product.price < filters.minPrice) {
      return false;
    }
    if (typeof filters.maxPrice === "number" && product.price > filters.maxPrice) {
      return false;
    }

    if (filters.colour && filters.colour !== "all" && product.colourCapability !== filters.colour) {
      return false;
    }

    if (filters.wirelessOnly && !product.wireless) {
      return false;
    }
    if (filters.multifunctionOnly && !product.multifunction) {
      return false;
    }
    if (filters.duplexOnly && !product.duplexSupport) {
      return false;
    }
    if (filters.inStockOnly && product.availability !== "In Stock") {
      return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (filters.sort ?? "newest") {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "name-asc":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "newest":
    default:
      sorted.sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
      break;
  }

  return sorted;
}
