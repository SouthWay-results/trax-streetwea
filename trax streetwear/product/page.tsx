'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';

export default function ProductDetailPage() {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const { addToCart } = useCart();

  // Updated product data featuring the TRAX Midnight Navy Polo at £39.99
  const product = {
    id: 'midnight-navy-polo',
    name: 'TRAX "Midnight Navy" Polo',
    price: 39.99,
    category: 'POLOS // DROP_001',
    description: 'Premium heavyweight British-cut cotton polo jersey. Features a customized gothic typography chest embroidery and signature running stallion motifs finished in deep metallic gold thread. Contrast knit tipping lines the collar and cuffs.',
    images: ['/product-front.png', '/product-back.png']
  };

  const handleAddToBag = () => {
    setIsAdding(true);
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: selectedSize,
      quantity: quantity
    });
    
    setTimeout(() => {
      setIsAdding(false);
    }, 1000);
  };

  return (
    <div className="bg-black text-white min-h-screen w-full px-6 md:px-12 py-12 max-w-[1800px] mx-auto mt-12">
      
      <div className="mb-8">
        <a href="/shop" className="text-xs uppercase tracking-[0.3em] text-zinc-500 hover:text-white transition">
          ← Back to Drop Catalog
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
        
        {/* LEFT COLUMN: PRODUCT IMAGES */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative aspect-[4/5] w-full border border-zinc-950 bg-zinc-950 overflow-hidden">
            <Image 
              src={product.images[activeImage]} 
              alt={product.name} 
              fill 
              className="object-cover"
              priority 
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {product.images.map((img, index) => (
              <button 
                key={index} 
                onClick={() => setActiveImage(index)}
                className={`relative aspect-[4/5] bg-zinc-950 border transition-all duration-300 ${
                  activeImage === index ? 'border-white opacity-100' : 'border-zinc-900 opacity-40 hover:opacity-70'
                }`}
              >
                <Image src={img} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: PRODUCT METADATA & ACTIONS */}
        <div className="lg:col-span-5 flex flex-col justify-between py-2">
          <div className="space-y-8">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-blue-500">
              {product.category}
            </span>

            <div>
              <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight">
                {product.name}
              </h1>
              <p className="text-2xl md:text-3xl font-mono text-zinc-400 mt-4 font-bold">
                £{product.price.toFixed(2)}
              </p>
            </div>

            <p className="text-zinc-400 text-sm md:text-base leading-relaxed border-t border-b border-zinc-900 py-6">
              {product.description}
            </p>
            
            {/* SIZES */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xs uppercase tracking-widest font-mono text-zinc-500 font-bold">Select Size</h3>
                <span className="text-xs text-zinc-600 underline cursor-pointer hover:text-zinc-400">Size Guide</span>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {['S', 'M', 'L', 'XL'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-4 text-sm font-bold tracking-widest transition-all duration-200 border ${
                      selectedSize === size 
                        ? 'bg-white text-black border-white' 
                        : 'bg-transparent text-zinc-400 border-zinc-900 hover:border-zinc-700'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* QUANTITY */}
            <div>
              <h3 className="text-xs uppercase tracking-widest font-mono text-zinc-500 font-bold mb-3">Quantity</h3>
              <div className="flex items-center space-x-6 border border-zinc-900 w-max bg-zinc-950 px-2">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                  className="px-3 py-2 text-lg font-bold text-zinc-500 hover:text-white transition"
                >
                  -
                </button>
                <span className="font-mono text-base w-6 text-center text-white">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)} 
                  className="px-3 py-2 text-lg font-bold text-zinc-500 hover:text-white transition"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <button 
              onClick={handleAddToBag}
              className={`w-full font-black text-sm uppercase tracking-[0.2em] py-5 transition-all duration-300 transform active:scale-[0.99] ${
                isAdding 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-[0_0_30px_rgba(37,99,235,0.3)]'
              }`}
            >
              {isAdding ? 'Added to Bag ✓' : 'Add to Shopping Bag'}
            </button>
            <div className="text-[11px] font-mono tracking-widest text-zinc-600 text-center mt-3 uppercase">
              Secure Checkout via Stripe // Express Shipping Options Available
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}