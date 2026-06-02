'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Hoodies', 'T-Shirts', 'Cargos', 'Polos'];

  // Local product array reflecting your exact name and £39.99 price point
  const products = [
    {
      id: 'midnight-navy-polo',
      name: 'TRAX "Midnight Navy" Polo',
      price: 39.99,
      category: 'Polos',
      image: '/product-front.png'
    }
  ];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="max-w-[1800px] mx-auto px-6 md:px-12 py-16 min-h-screen bg-black text-white mt-12">
      
      {/* Title Header */}
      <div className="border-b border-zinc-900 pb-8 mb-12 flex flex-col md:flex-row justify-between items-baseline gap-4">
        <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter">
          Catalog Drops
        </h1>
        <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
          Showing {filteredProducts.length} of {products.length} Releases
        </p>
      </div>
      
      {/* Dynamic Filter Menu */}
      <div className="flex flex-wrap gap-3 mb-16 border-b border-zinc-900/50 pb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-8 py-4 text-xs uppercase tracking-[0.2em] font-black border transition-all duration-300 ${
              activeCategory === cat 
                ? 'bg-white text-black border-white' 
                : 'bg-transparent border-zinc-900 text-zinc-500 hover:text-white hover:border-zinc-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Big Showcase Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredProducts.map((product) => (
            <div key={product.id} className="border border-zinc-900 p-6 bg-zinc-950 flex flex-col justify-between group transition-all duration-300 hover:border-zinc-800">
              
              {/* Product Frame */}
              <div className="relative w-full aspect-[4/5] bg-zinc-900 mb-6 overflow-hidden border border-zinc-800/80">
                <Image 
                  src={product.image} 
                  alt={product.name} 
                  fill 
                  className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out" 
                />
              </div>

              {/* Text Meta Details */}
              <div className="space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <h2 className="font-black text-xl uppercase tracking-tight text-white group-hover:text-blue-500 transition-colors duration-300">
                    {product.name}
                  </h2>
                  <p className="text-lg font-mono font-bold text-zinc-400">
                    £{product.price.toFixed(2)}
                  </p>
                </div>
                
                <Link 
                  href={`/product/${product.id}`} 
                  className="mt-6 block w-full text-center bg-zinc-900 text-white font-black text-xs uppercase tracking-widest py-4 border border-zinc-800 hover:bg-blue-600 hover:border-blue-600 transition-all duration-300"
                >
                  Inspect Piece
                </Link>
              </div>

            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="py-24 border border-dashed border-zinc-900 text-center rounded">
          <p className="font-mono text-xs text-zinc-600 uppercase tracking-widest">
            No pieces allocated to this category section yet.
          </p>
        </div>
      )}

    </div>
  );
}