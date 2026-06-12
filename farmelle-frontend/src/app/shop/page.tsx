import SidebarFilter from '@/components/shop/SidebarFilter';
import ProductGrid from '@/components/home/ProductGrid';

export default function ShopPage() {
  return (
    <div className="bg-farmelle-white min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-12">
          <div className="text-sm font-sans uppercase tracking-widest text-farmelle-taupe/60 mb-2">
            Home / Shop
          </div>
          <h1 className="font-serif text-5xl text-farmelle-taupe">Shop All</h1>
        </div>

        {/* Toolbar */}
        <div className="flex justify-between items-center py-4 border-y border-farmelle-beige/50 mb-8">
          <div className="text-sm text-farmelle-taupe/80">
            Showing 1-24 of 142 results
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-farmelle-taupe/80">Sort by:</span>
            <select className="bg-transparent border-none text-sm text-farmelle-taupe font-medium focus:ring-0 focus:outline-none cursor-pointer">
              <option>Default sorting</option>
              <option>Sort by popularity</option>
              <option>Sort by latest</option>
              <option>Sort by price: low to high</option>
              <option>Sort by price: high to low</option>
            </select>
          </div>
        </div>

        {/* Layout */}
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <div className="hidden lg:block">
            <SidebarFilter />
          </div>

          {/* Product Grid Area */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Reuse the items from ProductGrid but styled for a wider area */}
              {/* For now we just import the component, but in a real app we'd map products directly here */}
            </div>
            {/* We will reuse the internal logic of ProductGrid to show items */}
            <ShopProductList />
          </div>
        </div>

      </div>
    </div>
  );
}

// Temporary component to display the grid inside the shop page
const mockProducts = [
  { id: '1', name: 'Luminous Silk Foundation', price: 245.00, category: 'Makeup', image: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?q=80&w=2670&auto=format&fit=crop', badge: 'Bestseller' },
  { id: '2', name: 'Rosewater Hydration Mist', price: 180.00, category: 'Skincare', image: 'https://images.unsplash.com/photo-1608248593842-8021c6403064?q=80&w=2574&auto=format&fit=crop', badge: 'New' },
  { id: '3', name: 'Velvet Matte Lipstick', price: 135.00, category: 'Makeup', image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=2630&auto=format&fit=crop', badge: '' },
  { id: '4', name: 'Golden Elixir Serum', price: 320.00, category: 'Skincare', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=2574&auto=format&fit=crop', badge: 'Limited Edition' },
  { id: '5', name: 'Volumizing Mascara', price: 110.00, category: 'Makeup', image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=2574&auto=format&fit=crop', badge: '' },
  { id: '6', name: 'Midnight Recovery Cream', price: 280.00, category: 'Skincare', image: 'https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=2574&auto=format&fit=crop', badge: 'Offer' },
];

function ShopProductList() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
                Add to Cart
              </button>
            </div>
          </div>
          <div className="text-center">
            <p className="text-farmelle-taupe/60 text-xs uppercase tracking-widest mb-1">{product.category}</p>
            <h3 className="font-serif text-lg text-farmelle-taupe mb-2 group-hover:text-farmelle-pink transition-colors">
              <a href={`/product/${product.id}`}>{product.name}</a>
            </h3>
            <p className="font-sans font-medium text-farmelle-taupe">AED {product.price.toFixed(2)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
