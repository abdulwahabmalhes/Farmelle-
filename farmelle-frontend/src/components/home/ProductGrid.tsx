import Link from 'next/link';
import Image from 'next/image';

const mockProducts = [
  {
    id: '1',
    name: 'Luminous Silk Foundation',
    price: 245.00,
    category: 'Makeup',
    image: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?q=80&w=2670&auto=format&fit=crop',
    badge: 'Bestseller'
  },
  {
    id: '2',
    name: 'Rosewater Hydration Mist',
    price: 180.00,
    category: 'Skincare',
    image: 'https://images.unsplash.com/photo-1608248593842-8021c6403064?q=80&w=2574&auto=format&fit=crop',
    badge: 'New'
  },
  {
    id: '3',
    name: 'Velvet Matte Lipstick',
    price: 135.00,
    category: 'Makeup',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=2630&auto=format&fit=crop',
    badge: ''
  },
  {
    id: '4',
    name: 'Golden Elixir Serum',
    price: 320.00,
    category: 'Skincare',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=2574&auto=format&fit=crop',
    badge: 'Limited Edition'
  }
];

export default function ProductGrid({ title }: { title: string }) {
  return (
    <section className="py-24 bg-farmelle-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-farmelle-taupe mb-4">{title}</h2>
          <div className="w-16 h-[1px] bg-farmelle-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {mockProducts.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden bg-farmelle-beige mb-4">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                />
                {product.badge && (
                  <div className="absolute top-4 left-4 bg-farmelle-white text-farmelle-taupe text-[10px] uppercase font-bold tracking-wider py-1 px-3">
                    {product.badge}
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-full bg-farmelle-taupe text-farmelle-white py-3 text-sm font-bold uppercase tracking-wider hover:bg-farmelle-pink transition-colors">
                    Quick Add
                  </button>
                </div>
              </div>
              <div className="text-center">
                <p className="text-farmelle-taupe/60 text-xs uppercase tracking-widest mb-1">{product.category}</p>
                <h3 className="font-serif text-lg text-farmelle-taupe mb-2 group-hover:text-farmelle-pink transition-colors">
                  <Link href={`/product/${product.id}`}>{product.name}</Link>
                </h3>
                <p className="font-sans font-medium text-farmelle-taupe">AED {product.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <Link 
            href="/shop"
            className="inline-block border border-farmelle-taupe text-farmelle-taupe font-bold uppercase tracking-wider text-sm py-4 px-10 hover:bg-farmelle-taupe hover:text-farmelle-white transition-all duration-300"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
