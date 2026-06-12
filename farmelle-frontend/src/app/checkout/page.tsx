'use client';

import { useCartStore } from '@/store/useCartStore';
import { ChevronRight, Lock } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const { items, subtotal } = useCartStore();
  const shipping = 25.00;
  const total = subtotal + (subtotal > 0 ? shipping : 0);

  return (
    <div className="bg-farmelle-white min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex justify-center mb-12">
          <h1 className="font-serif text-3xl md:text-4xl text-farmelle-taupe text-center">Secure Checkout</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Checkout Form */}
          <div className="flex-1">
            <div className="bg-white p-8 shadow-sm border border-farmelle-beige/50">
              <h2 className="font-serif text-2xl text-farmelle-taupe mb-6">Contact Information</h2>
              <div className="mb-8">
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="w-full border border-farmelle-beige p-3 text-sm focus:outline-none focus:border-farmelle-gold mb-4"
                />
                <label className="flex items-center gap-2 text-sm text-farmelle-taupe/80">
                  <input type="checkbox" className="accent-farmelle-gold" />
                  Email me with news and offers
                </label>
              </div>

              <h2 className="font-serif text-2xl text-farmelle-taupe mb-6">Shipping Address</h2>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <input type="text" placeholder="First name" className="col-span-2 sm:col-span-1 w-full border border-farmelle-beige p-3 text-sm focus:outline-none focus:border-farmelle-gold" />
                <input type="text" placeholder="Last name" className="col-span-2 sm:col-span-1 w-full border border-farmelle-beige p-3 text-sm focus:outline-none focus:border-farmelle-gold" />
                <input type="text" placeholder="Address" className="col-span-2 w-full border border-farmelle-beige p-3 text-sm focus:outline-none focus:border-farmelle-gold" />
                <input type="text" placeholder="Apartment, suite, etc. (optional)" className="col-span-2 w-full border border-farmelle-beige p-3 text-sm focus:outline-none focus:border-farmelle-gold" />
                <input type="text" placeholder="City" className="col-span-2 sm:col-span-1 w-full border border-farmelle-beige p-3 text-sm focus:outline-none focus:border-farmelle-gold" />
                <input type="text" placeholder="Postal code" className="col-span-2 sm:col-span-1 w-full border border-farmelle-beige p-3 text-sm focus:outline-none focus:border-farmelle-gold" />
                <input type="tel" placeholder="Phone" className="col-span-2 w-full border border-farmelle-beige p-3 text-sm focus:outline-none focus:border-farmelle-gold" />
              </div>

              <Link href="/checkout/success">
                <button className="w-full bg-farmelle-taupe text-farmelle-white py-4 font-bold uppercase tracking-wider text-sm hover:bg-farmelle-pink transition-colors flex items-center justify-center gap-2">
                  <Lock size={16} /> Pay AED {total.toFixed(2)}
                </button>
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-96">
            <div className="bg-farmelle-beige/20 p-8 border border-farmelle-beige/50 sticky top-24">
              <h2 className="font-serif text-xl text-farmelle-taupe mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
                {items.map((item) => (
                  <div key={`${item.id}-${item.shade}`} className="flex gap-4">
                    <div className="w-16 h-20 bg-farmelle-beige relative flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      <span className="absolute -top-2 -right-2 bg-farmelle-taupe text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif text-sm text-farmelle-taupe line-clamp-1">{item.name}</h3>
                      {item.shade && <p className="text-xs text-farmelle-taupe/60">{item.shade}</p>}
                      <p className="font-sans text-sm font-medium text-farmelle-taupe mt-1">AED {item.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-farmelle-beige pt-6 space-y-3 text-sm text-farmelle-taupe">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium">AED {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-medium">{subtotal > 0 ? `AED ${shipping.toFixed(2)}` : 'AED 0.00'}</span>
                </div>
              </div>

              <div className="border-t border-farmelle-beige mt-6 pt-6 flex justify-between items-center text-farmelle-taupe">
                <span className="font-serif text-xl">Total</span>
                <span className="font-serif text-2xl">AED {total.toFixed(2)}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
