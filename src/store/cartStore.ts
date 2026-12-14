"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, Product } from "@/types";

interface CartState {
  items: CartItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const MAX_ITEM_QTY = 25;

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isDrawerOpen: false,
      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),
      addItem: (product, quantity = 1) => {
        const safeQty = Math.max(1, Math.min(MAX_ITEM_QTY, Math.floor(quantity) || 1));
        set((state) => {
          const existing = state.items.find((i) => i.productId === product.id);
          if (existing) {
            const nextQty = Math.min(MAX_ITEM_QTY, existing.quantity + safeQty);
            return {
              items: state.items.map((i) =>
                i.productId === product.id ? { ...i, quantity: nextQty } : i
              ),
              isDrawerOpen: true,
            };
          }
          const primaryImage = product.imageGallery[0]?.src ?? "/images/products/pf-c140-front.webp";
          return {
            items: [
              ...state.items,
              {
                productId: product.id,
                slug: product.slug,
                name: product.name,
                modelNumber: product.modelNumber,
                categoryLabel: product.categoryLabel,
                price: product.price,
                currency: product.currency,
                image: primaryImage,
                quantity: safeQty,
              },
            ],
            isDrawerOpen: true,
          };
        });
      },
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        })),
      updateQuantity: (productId, quantity) => {
        const parsed = Math.floor(quantity);
        if (!Number.isFinite(parsed) || parsed < 1) {
          set((state) => ({
            items: state.items.filter((i) => i.productId !== productId),
          }));
          return;
        }
        const clamped = Math.min(MAX_ITEM_QTY, parsed);
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId ? { ...i, quantity: clamped } : i
          ),
        }));
      },
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "printform-demo-cart-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
);
