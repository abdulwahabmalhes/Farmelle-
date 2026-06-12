import HeroSlider from "@/components/home/HeroSlider";
import ProductGrid from "@/components/home/ProductGrid";
import { fetchHomepageData } from "@/lib/api";

export default async function Home() {
  const data = await fetchHomepageData();

  // Extract dynamic data from WordPress API
  const dynamicBanners = data?.promotional_banners || [];
  
  // Mock Data Fallbacks if WP has no data yet
  const banner1 = dynamicBanners[0] || {
    image: "https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=2674&auto=format&fit=crop",
    subtitle: "The Beauty Guide",
    title: "Reveal Your Inner Radiance",
    description: "Discover the secret to flawless, glowing skin with our newly formulated Elixir de Rose. Handcrafted with precision, designed for elegance.",
    link_url: "/shop/skincare",
    link_text: "Read The Guide"
  };

  const banner2 = dynamicBanners[1] || {
    image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=2574&auto=format&fit=crop",
    subtitle: "Exclusive Collection",
    title: "The Gold Standard",
    description: "Elevate your makeup routine with our premium selection of golden-hued cosmetics. Perfect for any evening occasion.",
    link_url: "/shop/makeup",
    link_text: "Shop Collection"
  };

  return (
    <>
      {/* Pass dynamic slides if available, else HeroSlider uses internal fallback */}
      <HeroSlider slides={data?.hero_slides} />
      
      {/* Dynamic Product Grid 1 (Best Sellers) */}
      <ProductGrid title="Discover Our Best Sellers" products={data?.best_sellers} />
      
      {/* Promotional Banner 1 */}
      <section className="bg-farmelle-beige py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <img 
                src={banner1.image} 
                alt={banner1.title} 
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="w-full md:w-1/2 flex flex-col justify-center">
              <h4 className="text-farmelle-gold font-sans uppercase tracking-[0.2em] text-sm mb-4">
                {banner1.subtitle}
              </h4>
              <h2 className="text-farmelle-taupe font-serif text-4xl md:text-5xl mb-6 leading-tight">
                {banner1.title}
              </h2>
              <p className="text-farmelle-taupe/80 text-lg mb-8 leading-relaxed">
                {banner1.description}
              </p>
              <div>
                <a 
                  href={banner1.link_url}
                  className="inline-block border-b-2 border-farmelle-taupe text-farmelle-taupe font-bold uppercase tracking-wider text-sm pb-1 hover:text-farmelle-pink hover:border-farmelle-pink transition-colors"
                >
                  {banner1.link_text}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Product Grid 2 (New Arrivals) */}
      <ProductGrid title="New Arrivals" products={data?.new_arrivals} />

      {/* Promotional Banner 2 */}
      <section className="bg-farmelle-taupe py-20 text-farmelle-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row-reverse items-center gap-12">
            <div className="w-full md:w-1/2">
              <img 
                src={banner2.image} 
                alt={banner2.title} 
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="w-full md:w-1/2 flex flex-col justify-center">
              <h4 className="text-farmelle-gold font-sans uppercase tracking-[0.2em] text-sm mb-4">
                {banner2.subtitle}
              </h4>
              <h2 className="font-serif text-4xl md:text-5xl mb-6 leading-tight">
                {banner2.title}
              </h2>
              <p className="text-farmelle-white/80 text-lg mb-8 leading-relaxed">
                {banner2.description}
              </p>
              <div>
                <a 
                  href={banner2.link_url}
                  className="inline-block border-b-2 border-farmelle-white text-farmelle-white font-bold uppercase tracking-wider text-sm pb-1 hover:text-farmelle-gold hover:border-farmelle-gold transition-colors"
                >
                  {banner2.link_text}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Product Grid 3 (Limited Edition) */}
      <ProductGrid title="Limited Edition" products={data?.limited_edition} />

    </>
  );
}
