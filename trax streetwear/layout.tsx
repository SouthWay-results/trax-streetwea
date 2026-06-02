import './globals.css'; 
import Link from 'next/link';

export const metadata = {
  title: 'TRAX STREETWEAR',
  description: 'Core Drop System',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">
        
        {/* GLOBAL NAVIGATION HEADER */}
        <header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-zinc-900/50 px-6 md:px-12 py-4 flex justify-between items-center">
          
          {/* Top Left: Graphic Logo Image */}
          <Link href="/" className="hover:opacity-80 transition-opacity flex items-center">
            <img src="/logo.png" alt="TRAX Logo" className="h-8 w-auto object-contain" />
          </Link>

          {/* Top Right: Navigation Links */}
          <nav className="flex items-center space-x-6 text-xs uppercase tracking-widest font-mono text-zinc-400">
            <Link href="/shop" className="hover:text-white transition-colors">
              Catalog
            </Link>
            <Link href="/cart" className="hover:text-white transition-colors">
              Bag
            </Link>
          </nav>

        </header>

        {/* PAGE CONTENT */}
        <main>
          {children}
        </main>

      </body>
    </html>
  );
}