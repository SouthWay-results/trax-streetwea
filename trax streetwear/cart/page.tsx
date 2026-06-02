'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import Image from 'next/image';

export default function CartPage() {
  const { cart, removeFromCart, cartTotal } = useCart();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setLoading(true);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart }),
      });
      const data = await response.json();
      if (data.url) window.location.href = data.url;
    } catch (err) {
      console.error('Checkout routing error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center py-40 px-6 bg-black text-white min-h-screen flex flex-col justify-center items-center">
        <h1 className="text-4xl font-black uppercase tracking-tighter mb-4">Your Bag is Empty</h1>
        <p className="text-zinc-500 text-sm max-w-sm mb-8 uppercase tracking-widest font-mono">
          Secure pieces from the current active drop before your size runs out.
        </p>
        <Link href="/shop" className="bg-white text-black font-black text-xs uppercase tracking-[0.2em] px-10 py-5 hover:bg-blue-600 hover:text-white transition duration-300">
          Return To Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 bg-black text-white min-h-screen mt-12">
      <div className="border-b border-zinc-900 pb-6 mb-12">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Your Bag</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* LEFT CONTAINER: Selected Garments List */}
        <div className="lg:col-span-7 space-y-4">
          {cart.map((item) => (
            <div key={`${item.id}-${item.size}`} className="flex items-center justify-between border border-zinc-900 p-6 bg-zinc-950 transition-colors hover:border-zinc-800">
              <div className="flex items-center space-x-6">
                <div className="relative w-24 h-24 bg-zinc-900 border border-zinc-800 shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div>
                  <h2 className="font-black text-lg uppercase tracking-tight text-white">{item.name}</h2>
                  <div className="text-xs text-zinc-500 font-mono mt-1 uppercase tracking-wider">
                    Size: <span className="text-white font-bold">{item.size}</span> | Qty: <span className="text-white font-bold">{item.quantity}</span>
                  </div>
                </div>
              </div>
              
              <div className="text-right pl-4">
                <div className="font-mono text-base font-bold text-white">£{(item.price * item.quantity).toFixed(2)}</div>
                <button 
                  onClick={() => removeFromCart(item.id, item.size)}
                  className="text-xs text-zinc-500 uppercase font-bold tracking-widest hover:text-red-500 transition-colors mt-2 block ml-auto"
                >
                  [ Clear ]
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT CONTAINER: Totals & Checkouts Summary */}
        <div className="lg:col-span-5 border border-zinc-900 p-8 bg-zinc-950 space-y-6">
          <h2 className="text-xl font-black uppercase tracking-tight border-b border-zinc-900 pb-4">Summary</h2>
          
          <div className="space-y-3 font-mono text-xs uppercase tracking-wider text-zinc-400">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-white font-bold">£{cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-b border-zinc-900 pb-4">
              <span>Shipping</span>
              <span className="text-zinc-500">Calculated at next step</span>
            </div>
            <div className="flex justify-between pt-2 text-sm">
              <span className="text-white font-black">Estimated Total</span>
              <span className="text-white font-black text-xl">£{cartTotal.toFixed(2)}</span>
            </div>
          </div>

          <button
            disabled={loading}
            onClick={handleCheckout}
            className="w-full bg-blue-600 text-white font-black text-xs uppercase tracking-[0.2em] py-5 hover:bg-blue-700 transition disabled:opacity-50 transform active:scale-[0.99]"
          >
            {loading ? 'Opening Payment Gateway...' : 'Secure Checkout'}
          </button>
        </div>

      </div>
    </div>
  );
}