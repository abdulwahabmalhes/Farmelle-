import Link from 'next/link';
import { Search, User, Heart, Menu } from 'lucide-react';
import CartButton from './CartButton';
import { fetchCategories } from '@/lib/api';

export default async function Header() {
  const categories = await fetchCategories();

  // Filter out the default "Uncategorized" category and only take the first 4-5 categories for the header
  const headerCategories = categories
    .filter((cat: any) => cat.slug !== 'uncategorized')
    .slice(0, 5);

  return (
    <header className="sticky top-0 z-50 w-full bg-farmelle-white border-b border-farmelle-beige/50 backdrop-blur-md bg-opacity-90">
      {/* Top Announcement Bar */}
      <div className="bg-farmelle-taupe text-farmelle-white text-xs font-sans py-2 text-center uppercase tracking-widest">
        Free shipping on all orders over 500 AED
      </div>
      
      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Mobile Menu & Search (Left) */}
          <div className="flex items-center gap-4 flex-1">
            <button className="p-2 -ml-2 lg:hidden text-farmelle-taupe hover:text-farmelle-pink transition-colors">
              <Menu size={24} />
            </button>
            <div className="hidden lg:flex items-center text-farmelle-taupe hover:text-farmelle-pink transition-colors cursor-pointer">
              <Search size={20} />
              <span className="ml-2 text-sm font-medium uppercase tracking-wide">Search</span>
            </div>
          </div>

          {/* Logo (Center) */}
          <Link href="/" className="flex-1 text-center">
            <span className="font-serif text-3xl font-bold tracking-tight text-farmelle-taupe">
              FARMELLE
            </span>
          </Link>

          {/* Icons (Right) */}
          <div className="flex items-center justify-end gap-4 flex-1">
            <Link href="/login" className="hidden lg:block p-2 text-farmelle-taupe hover:text-farmelle-pink transition-colors">
              <User size={22} />
            </Link>
            <Link href="/wishlist" className="hidden lg:block p-2 text-farmelle-taupe hover:text-farmelle-pink transition-colors">
              <Heart size={22} />
            </Link>
            <CartButton />
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex justify-center pb-4">
          <ul className="flex space-x-8 text-sm font-medium uppercase tracking-wide text-farmelle-taupe">
            <li><Link href="/shop" className="hover:text-farmelle-pink transition-colors">Shop All</Link></li>
            
            {headerCategories.map((cat: any) => (
              <li key={cat.id}>
                <Link href={`/shop/${cat.slug}`} className="hover:text-farmelle-pink transition-colors">
                  {cat.name}
                </Link>
              </li>
            ))}

            <li><Link href="/offers" className="text-farmelle-gold hover:text-farmelle-pink transition-colors">Special Offers</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
