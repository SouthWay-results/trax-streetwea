import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-black text-white overflow-x-hidden">
      
      {/* SECTION 1: MASSIVE FULL-SCREEN HERO */}
      <section className="relative h-screen w-full flex flex-col justify-between p-6 md:p-12 border-b border-zinc-900">
        
        {/* Giant Centered Watermark Logo */}
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20 pointer-events-none p-4">
          <Image 
            src="/logo.png" 
            alt="TRAX Logo" 
            width={800} // Drastically increased width
            height={800} 
            priority 
            className="object-contain"
          />
        </div>

        {/* Top Header Label (Inside Hero) */}
        <div className="relative z-10 w-full flex justify-between items-center">
          <span className="text-xs font-mono tracking-[0.4em] text-zinc-500 uppercase">DROP_001 // LIVE</span>
          <span className="text-xs font-mono tracking-[0.4em] text-zinc-500 uppercase">UK UNDERGROUND</span>
        </div>

        {/* Central Giant Typography */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center my-auto">
          {/* Huge font sizes: text-8xl scaling up to text-[14vw] */}
          <h1 className="font-black text-8xl sm:text-9xl md:text-[14vw] leading-none tracking-tighter uppercase select-none w-full border-b border-t border-zinc-900/50 py-4">
            TRAX
          </h1>
          <p className="text-zinc-400 font-bold text-xs sm:text-sm md:text-xl tracking-[0.4em] uppercase mt-6 max-w-2xl">
            Built Different. Worn Loud.
          </p>
        </div>

        {/* Bottom Call to Action Grid */}
        <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
          <p className="text-zinc-500 text-xs uppercase tracking-widest max-w-sm leading-relaxed hidden md:block">
            Premium heavyweight garments crafted for the subculture. Heavy knits, custom typography, gold embroidery.
          </p>
          <div className="flex justify-end">
            <Link 
              href="/shop" 
              className="w-full md:w-auto bg-white text-black font-black text-sm uppercase tracking-[0.2em] px-16 py-6 text-center hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:-translate-y-1 shadow-2xl"
            >
              Enter The Catalog
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 2: GIANT FEATURED PRODUCT FOCUS */}
      <section className="w-full min-h-screen py-24 px-6 md:px-12 max-w-[1800px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 border-b border-zinc-900 pb-6">
          <h2 className="text-3xl md:text-6xl font-black uppercase tracking-tighter">
            Featured Drop
          </h2>
          <span className="font-mono text-zinc-600 text-sm uppercase tracking-widest mt-2 md:mt-0">
            [ Quantity Limited to 50 Pieces ]
          </span>
        </div>

        {/* Massive 2-Column Split for the Polo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Gigantic Product Image Container */}
          <div className="lg:col-span-7 border border-zinc-900 p-6 bg-zinc-950 group">
            <div className="relative w-full aspect-[4/5] sm:aspect-square md:aspect-[16/10] lg:aspect-[4/5] bg-zinc-900 overflow-hidden border border-zinc-800">
              <Image 
                src="/product-front.png" 
                alt="TRAX Midnight Navy Polo" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
              />
            </div>
          </div>

          {/* Right Column: Large Typographic Info */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-8 lg:pl-6">
            <div>
              <span className="text-xs font-mono text-blue-500 uppercase tracking-widest font-bold">DROP EXCLUSIVE</span>
              <h3 className="font-black text-4xl md:text-6xl uppercase tracking-tight mt-2 leading-none text-white">
                TRAX "Gothic Gold" Crest Polo
              </h3>
              <p className="text-2xl md:text-3xl font-mono text-zinc-400 mt-4 font-bold">£75.00</p>
            </div>

            <p className="text-zinc-400 text-sm md:text-base leading-relaxed border-t border-b border-zinc-900 py-6">
              Premium heavyweight British-cut cotton polo jersey. Features a customized gothic typography chest embroidery and signature running stallion motifs finished in deep metallic gold thread. Contrast knit tipping lines the collar and cuffs.
            </p>

            <Link 
              href="/product/gothic-gold-polo" 
              className="block w-full text-center bg-zinc-900 text-white font-black text-sm uppercase tracking-widest py-5 border border-zinc-800 hover:bg-white hover:text-black hover:border-white transition-all duration-300 transform"
            >
              Inspect Asset Details
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}