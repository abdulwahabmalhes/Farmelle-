import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-farmelle-taupe text-farmelle-beige pt-16 pb-8 border-t border-farmelle-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <span className="font-serif text-3xl font-bold tracking-tight text-farmelle-white block mb-6">
              FARMELLE
            </span>
            <p className="text-sm leading-relaxed text-farmelle-beige/80">
              Luxury cosmetics, skincare, and beauty products crafted for elegance and sophistication. Experience the essence of true beauty.
            </p>
          </div>

          <div>
            <h4 className="text-farmelle-gold font-serif text-lg mb-6 uppercase tracking-widest">Shop</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link href="/shop/makeup" className="hover:text-farmelle-pink transition-colors">Makeup</Link></li>
              <li><Link href="/shop/skincare" className="hover:text-farmelle-pink transition-colors">Skincare</Link></li>
              <li><Link href="/shop/fragrance" className="hover:text-farmelle-pink transition-colors">Fragrance</Link></li>
              <li><Link href="/offers" className="hover:text-farmelle-pink transition-colors">Offers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-farmelle-gold font-serif text-lg mb-6 uppercase tracking-widest">About Us</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link href="/about" className="hover:text-farmelle-pink transition-colors">Our Story</Link></li>
              <li><Link href="/consultant" className="hover:text-farmelle-pink transition-colors">Join as Consultant</Link></li>
              <li><Link href="/contact" className="hover:text-farmelle-pink transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-farmelle-gold font-serif text-lg mb-6 uppercase tracking-widest">Newsletter</h4>
            <p className="text-sm leading-relaxed text-farmelle-beige/80 mb-4">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="bg-transparent border border-farmelle-beige/30 text-farmelle-white px-4 py-3 text-sm focus:outline-none focus:border-farmelle-gold transition-colors w-full"
              />
              <button type="button" className="bg-farmelle-gold text-farmelle-taupe font-bold uppercase tracking-wider text-sm py-3 px-6 hover:bg-farmelle-white transition-colors w-full">
                Subscribe
              </button>
            </form>
          </div>

        </div>
        
        <div className="pt-8 border-t border-farmelle-beige/20 flex flex-col md:flex-row justify-between items-center text-xs text-farmelle-beige/60">
          <p>&copy; {new Date().getFullYear()} Farmelle. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-farmelle-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-farmelle-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
