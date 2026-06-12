'use client';

import { ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

export default function CartButton() {
  const { openCart, totalItems } = useCartStore();

  return (
    <button 
      onClick={openCart}
      className="p-2 text-farmelle-taupe hover:text-farmelle-pink transition-colors relative"
    >
      <ShoppingBag size={22} />
      {totalItems > 0 && (
        <span className="absolute top-1 right-1 bg-farmelle-pink text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
          {totalItems}
        </span>
      )}
    </button>
  );
}
