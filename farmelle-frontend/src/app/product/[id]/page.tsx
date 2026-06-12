'use client';

import { useState } from 'react';
import { ChevronRight, Heart, Share2, Plus, Minus } from 'lucide-react';
import ProductGrid from '@/components/home/ProductGrid';
import { use } from 'react';
import { useCartStore } from '@/store/useCartStore';

const mockProduct = {
  id: '1',
  name: 'Luminous Silk Foundation',
  price: 245.00,
  sku: 'FM-1001',
  stock: 'In Stock',
  shortDescription: 'Achieve a radiant, flawless complexion with our award-winning liquid foundation. This lightweight, buildable formula delivers a natural, luminous finish that lasts all day.',
  images: [
    'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?q=80&w=2670&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=2674&auto=format&fit=crop',
  ],
  shades: ['Light', 'Medium', 'Tan', 'Deep'],
  benefits: 'Provides medium buildable coverage. Leaves skin with a radiant, natural glow. Hydrating formula.',
  ingredients: 'Aqua / Water, Cyclopentasiloxane, Glycerin, Isododecane, Alcohol Denat., Polyglyceryl-4 Isostearate, Cetyl Peg/Ppg-10/1 Dimethicone.',
  howToUse: 'Apply with a foundation brush or sponge, starting from the center of the face and blending outwards.',
};

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [activeTab, setActiveTab] = useState('benefits');
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedShade, setSelectedShade] = useState(mockProduct.shades[0]);

  const { addItem, openCart } = useCartStore();

  const handleAddToCart = () => {
    addItem({
      id: mockProduct.id,
      name: mockProduct.name,
      price: mockProduct.price,
      quantity: quantity,
      image: mockProduct.images[0],
      shade: selectedShade
    });
    openCart();
  };

  return (
    <div className="bg-farmelle-white min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center text-sm font-sans uppercase tracking-widest text-farmelle-taupe/60 mb-8">
          <a href="/" className="hover:text-farmelle-pink transition-colors">Home</a>
          <ChevronRight size={14} className="mx-2" />
          <a href="/shop/makeup" className="hover:text-farmelle-pink transition-colors">Makeup</a>
          <ChevronRight size={14} className="mx-2" />
          <span className="text-farmelle-taupe">{mockProduct.name}</span>
        </div>

        {/* Product Top Section */}
        <div className="flex flex-col md:flex-row gap-12 lg:gap-24 mb-24">
          
          {/* Image Gallery */}
          <div className="w-full md:w-1/2 flex flex-col-reverse lg:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible">
              {mockProduct.images.map((img, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-24 lg:w-24 lg:h-32 flex-shrink-0 border-2 transition-colors ${activeImage === idx ? 'border-farmelle-gold' : 'border-transparent hover:border-farmelle-beige'}`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            {/* Main Image */}
            <div className="flex-1 bg-farmelle-beige relative aspect-[3/4] lg:aspect-[4/5]">
              <img src={mockProduct.images[activeImage]} alt={mockProduct.name} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Product Info */}
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            <h1 className="font-serif text-4xl lg:text-5xl text-farmelle-taupe mb-4">{mockProduct.name}</h1>
            <p className="font-sans text-2xl font-medium text-farmelle-taupe mb-6">AED {mockProduct.price.toFixed(2)}</p>
            
            <p className="text-farmelle-taupe/80 text-base leading-relaxed mb-8">
              {mockProduct.shortDescription}
            </p>

            {/* Shades */}
            {mockProduct.shades && (
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-sans text-sm font-medium uppercase tracking-wider text-farmelle-taupe">Select Shade: {selectedShade}</span>
                </div>
                <div className="flex flex-wrap gap-3">
                  {mockProduct.shades.map((shade) => (
                    <button 
                      key={shade}
                      onClick={() => setSelectedShade(shade)}
                      className={`py-3 px-6 text-sm font-medium border transition-colors ${selectedShade === shade ? 'border-farmelle-taupe bg-farmelle-taupe text-farmelle-white' : 'border-farmelle-beige text-farmelle-taupe hover:border-farmelle-taupe'}`}
                    >
                      {shade}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-6 mb-8">
              {/* Quantity */}
              <div className="flex items-center border border-farmelle-beige">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-4 text-farmelle-taupe hover:text-farmelle-pink transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-sans font-medium text-farmelle-taupe">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-4 text-farmelle-taupe hover:text-farmelle-pink transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* Add to Cart */}
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-farmelle-taupe text-farmelle-white py-4 font-bold uppercase tracking-wider text-sm hover:bg-farmelle-pink transition-colors"
              >
                Add to Cart
              </button>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-8 mb-12">
              <button className="flex items-center gap-2 text-sm uppercase tracking-wider text-farmelle-taupe hover:text-farmelle-pink transition-colors">
                <Heart size={18} />
                <span>Add to Wishlist</span>
              </button>
              <button className="flex items-center gap-2 text-sm uppercase tracking-wider text-farmelle-taupe hover:text-farmelle-pink transition-colors">
                <Share2 size={18} />
                <span>Share</span>
              </button>
            </div>

            {/* Meta */}
            <div className="space-y-2 text-sm text-farmelle-taupe/80">
              <p><span className="font-medium text-farmelle-taupe mr-2">SKU:</span> {mockProduct.sku}</p>
              <p><span className="font-medium text-farmelle-taupe mr-2">Availability:</span> {mockProduct.stock}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-t border-farmelle-beige/50 pt-16 mb-24">
          <div className="flex justify-center space-x-12 mb-12 border-b border-farmelle-beige/50">
            {['benefits', 'ingredients', 'how to use'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 uppercase tracking-wider text-sm font-bold transition-colors border-b-2 ${activeTab === tab ? 'border-farmelle-gold text-farmelle-taupe' : 'border-transparent text-farmelle-taupe/60 hover:text-farmelle-taupe'}`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="max-w-3xl mx-auto text-center text-farmelle-taupe/80 leading-relaxed">
            {activeTab === 'benefits' && <p>{mockProduct.benefits}</p>}
            {activeTab === 'ingredients' && <p>{mockProduct.ingredients}</p>}
            {activeTab === 'how to use' && <p>{mockProduct.howToUse}</p>}
          </div>
        </div>

        {/* Related Products */}
        <ProductGrid title="You May Also Like" />

      </div>
    </div>
  );
}
