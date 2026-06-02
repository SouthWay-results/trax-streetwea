'use client';

import { useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

export default function SuccessPage() {
  const { clearCart } = useCart();

  // Clear the local storage cart instantly since the order is paid for
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="max-w-2xl mx-auto text-center py-40 px-6 bg-black text-white min-h-screen flex flex-col justify-center items-center">
      
      {/* Premium Minimal Success Check Icon */}
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-zinc-950 border border-emerald-500 text-emerald-400 font-bold text-2xl mb-8 animate-pulse">
        ✓
      </div>

      <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
        Order Authorized
      </h1>
      
      <p className="text-zinc-500 text-sm font-mono max-w-md uppercase tracking-widest leading-relaxed mb-12">
        Payment completed successfully. Your package is scheduled for manufacturing verification and tracking allocation. A manifest receipt has been sent to your email.
      </p>

      <Link 
        href="/shop" 
        className="bg-white text-black font-black text-xs uppercase tracking-[0.2em] px-12 py-5 hover:bg-blue-600 hover:text-white transition duration-300 transform active:scale-[0.99]"
      >
        Continue Browsing Drops
      </Link>
      
    </div>
  );
}