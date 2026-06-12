import { create } from 'zustand';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  shade?: string;
}

interface CartStore {
  isOpen: boolean;
  items: CartItem[];
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: CartItem) => void;
  removeItem: (id: string, shade?: string) => void;
  updateQuantity: (id: string, quantity: number, shade?: string) => void;
  totalItems: number;
  subtotal: number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  isOpen: false,
  items: [],
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  addItem: (newItem) => set((state) => {
    const existingItemIndex = state.items.findIndex(
      (item) => item.id === newItem.id && item.shade === newItem.shade
    );

    if (existingItemIndex > -1) {
      const updatedItems = [...state.items];
      updatedItems[existingItemIndex].quantity += newItem.quantity;
      return { items: updatedItems };
    }

    return { items: [...state.items, newItem] };
  }),
  removeItem: (id, shade) => set((state) => ({
    items: state.items.filter((item) => !(item.id === id && item.shade === shade))
  })),
  updateQuantity: (id, quantity, shade) => set((state) => ({
    items: state.items.map((item) => 
      item.id === id && item.shade === shade 
        ? { ...item, quantity: Math.max(1, quantity) } 
        : item
    )
  })),
  get totalItems() {
    return get().items.reduce((total, item) => total + item.quantity, 0);
  },
  get subtotal() {
    return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
}));
