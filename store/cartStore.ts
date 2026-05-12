import { Product, products as staticProducts } from "@/data/product";
import { create } from "zustand";

interface ProductStore {
  allProducts: Product[];
  increaseQuantity: (id: number) => void;
  decreaseQuantity: (id: number) => void;
  getProductQuantity: (id: number) => number;
  resetQuantity: (id: number) => void;
}

interface CartStore {
  cart: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  increaseCartQuantity: (id: number) => void;
  decreaseCartQuantity: (id: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>((set, get) => ({
  cart: [],

  addToCart: (product) =>
    set((state) => {
      const isItemInCart = state.cart.find((item) => item.id === product.id);

      if (isItemInCart) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + product.quantity }
              : item,
          ),
        };
      }

      return { cart: [...state.cart, product] };
    }),

  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
    })),

  increaseCartQuantity: (id) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    })),

  decreaseCartQuantity: (id) =>
    set((state) => ({
      cart: state.cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    })),

  clearCart: () => set({ cart: [] }),
}));

export const useProductStore = create<ProductStore>((set, get) => ({
  allProducts: staticProducts,

  increaseQuantity: (id) =>
    set((state) => ({
      allProducts: state.allProducts.map((p) =>
        p.id === id ? { ...p, quantity: p.quantity + 1 } : p,
      ),
    })),

  decreaseQuantity: (id) =>
    set((state) => ({
      allProducts: state.allProducts.map((p) =>
        p.id === id && p.quantity > 0 ? { ...p, quantity: p.quantity - 1 } : p,
      ),
    })),

  getProductQuantity: (id) => {
    const item = get().allProducts.find((p) => p.id === id);
    return item ? item.quantity : 0;
  },

  resetQuantity: (id) =>
    set((state) => ({
      allProducts: state.allProducts.map((p) =>
        p.id === id ? { ...p, quantity: 1 } : p,
      ),
    })),
}));
