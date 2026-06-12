'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import Link from 'next/link';

export default function CartDrawer() {
  const { isOpen, closeCart, items, removeItem, updateQuantity, subtotal } = useCartStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-farmelle-taupe/40 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-farmelle-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-farmelle-beige/50">
              <h2 className="font-serif text-2xl text-farmelle-taupe">Your Cart</h2>
              <button 
                onClick={closeCart}
                className="text-farmelle-taupe hover:text-farmelle-pink transition-colors p-2 -mr-2"
              >
                <X size={24} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="text-center text-farmelle-taupe/60 pt-12">
                  <p className="mb-6">Your cart is currently empty.</p>
                  <button 
                    onClick={closeCart}
                    className="border-b-2 border-farmelle-taupe text-farmelle-taupe font-bold uppercase tracking-wider text-sm pb-1 hover:text-farmelle-pink hover:border-farmelle-pink transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={`${item.id}-${item.shade}`} className="flex gap-4 border-b border-farmelle-beige/30 pb-6">
                    <div className="w-24 h-32 bg-farmelle-beige flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-serif text-lg text-farmelle-taupe">{item.name}</h3>
                        <button 
                          onClick={() => removeItem(item.id, item.shade)}
                          className="text-farmelle-taupe/40 hover:text-farmelle-pink transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      {item.shade && (
                        <p className="text-xs uppercase tracking-wider text-farmelle-taupe/60 mb-2">
                          Shade: {item.shade}
                        </p>
                      )}
                      <p className="font-sans font-medium text-farmelle-taupe mb-4">
                        AED {item.price.toFixed(2)}
                      </p>
                      <div className="flex items-center mt-auto border border-farmelle-beige w-max">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1, item.shade)}
                          className="p-2 text-farmelle-taupe hover:text-farmelle-pink transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1, item.shade)}
                          className="p-2 text-farmelle-taupe hover:text-farmelle-pink transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-farmelle-beige/50 bg-farmelle-white">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-sans font-medium text-farmelle-taupe">Subtotal</span>
                  <span className="font-serif text-2xl text-farmelle-taupe">AED {subtotal.toFixed(2)}</span>
                </div>
                <p className="text-xs text-farmelle-taupe/60 mb-6 text-center">
                  Shipping, taxes, and discounts calculated at checkout.
                </p>
                <Link href="/checkout" onClick={closeCart}>
                  <button className="w-full bg-farmelle-taupe text-farmelle-white py-4 font-bold uppercase tracking-wider text-sm hover:bg-farmelle-pink transition-colors">
                    Checkout Now
                  </button>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
