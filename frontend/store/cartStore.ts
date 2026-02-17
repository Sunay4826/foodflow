import { create } from 'zustand';

type CartItem = {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
};

type CartStore = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  decrementItem: (menuItemId: string) => void;
  removeItem: (menuItemId: string) => void;
  clear: () => void;
};

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  addItem: (item) =>
    set((state) => {
      const existing = state.items.find((entry) => entry.menuItemId === item.menuItemId);
      if (existing) {
        return {
          items: state.items.map((entry) =>
            entry.menuItemId === item.menuItemId ? { ...entry, quantity: entry.quantity + 1 } : entry
          )
        };
      }

      return { items: [...state.items, { ...item, quantity: 1 }] };
    }),
  decrementItem: (menuItemId) =>
    set((state) => {
      const existing = state.items.find((entry) => entry.menuItemId === menuItemId);
      if (!existing) return state;
      if (existing.quantity <= 1) {
        return { items: state.items.filter((entry) => entry.menuItemId !== menuItemId) };
      }
      return {
        items: state.items.map((entry) =>
          entry.menuItemId === menuItemId ? { ...entry, quantity: entry.quantity - 1 } : entry
        )
      };
    }),
  removeItem: (menuItemId) =>
    set((state) => ({
      items: state.items.filter((entry) => entry.menuItemId !== menuItemId)
    })),
  clear: () => set({ items: [] })
}));
