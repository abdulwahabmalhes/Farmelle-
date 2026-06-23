FARMELLE
Full E-Commerce Project Plan & Architecture
Premium Beauty  ·  Skincare  ·  Wellness  ·  UAE



June 2026
Prepared by: Eng.Abdulwahab Malhes
Confidential — Internal Use Only
 
1. Project Analysis	4
1.1 Reference Website Analysis (farmasi.com.tr)	4
1.2 Brand Identity — Farmelle	4
2. Sitemap	6
2.1 Public Pages (15 pages)	6
2.2 Admin Pages (Laravel Admin Panel)	6
3. User Flow	7
3.1 Discovery to Purchase Flow	7
3.2 Wishlist Flow	7
3.3 Influencer / Consultant Registration Flow	7
3.4 Language Switch Flow	7
4. Admin Flow	8
4.1 Product Management Flow	8
4.2 Homepage Management Flow	8
4.3 Order Management Flow	8
4.4 Influencer Application Flow	8
5. Database & Content Structure	10
5.1 Laravel Tables	10
5.2 Product Custom Fields (Filament)	10
5.3 Consultant & Referral Meta	11
6. Laravel Setup Plan	12
6.1 Core Package Stack	12
6.2 Custom Farmelle Package Structure	12
6.3 Hosting Recommendation	12
7. React / Vite Frontend Component Structure	13
7.1 Technology Stack	13
7.2 Directory Structure	13
7.3 RTL / LTR Implementation	14
8. API Architecture	15
8.1 Base API URLs	15
8.2 Endpoint Map	15
8.3 Data Fetching Strategy	16
9. Full Feature List	17
9.1 Storefront Features (P0 = Must Have, P1 = Should Have, P2 = Nice to Have)	17
9.2 Admin Features	18
9.3 Consultant / Referral System (Phase 2)	18
10. Development Phases	19
Phase 1 — Foundation (Weeks 1–4)	19
Phase 2 — Homepage & Shop (Weeks 5–8)	19
Phase 3 — Product & Cart (Weeks 9–12)	19
Phase 4 — Checkout & Accounts (Weeks 13–16)	19
Phase 5 — Content Pages (Weeks 17–18)	20
Phase 6 — Consultant System (Weeks 19–22)	20
Phase 7 — QA, Performance & Launch (Weeks 23–26)	20
11. Estimated Timeline	21
12. Risks & Recommendations	22
Key Recommendations	22
13. AI Frontend Generation Prompt	23
14. AI Laravel Backend Generation Prompt	24
Appendix A: Product Catalog Note	25
Appendix B: Recommended Third-Party Services	25

 
1. Project Analysis
1.1 Reference Website Analysis (farmasi.com.tr)
The Farmasi Turkey website was analyzed across the following dimensions:

Structure & Navigation
•	Mega-menu with category-heavy top navigation
•	Promotional banners rotating automatically
•	Category grid on homepage
•	Separate consultant/membership system deeply integrated
•	Turkish-first with no RTL support
•	Desktop-biased layout with limited mobile optimization

UX Strengths Observed
•	Clear product badge system (New, Bestseller, Sale)
•	Product quick-view modal
•	Promotional countdown timers
•	Bundle / frequently-bought-together placement on product pages
•	Loyalty membership and consultant portal integrated

UX Weaknesses — What Farmelle Improves
•	No luxury feel — Farmasi is mass-market; Farmelle targets premium
•	No RTL/Arabic support — Farmelle is UAE-first, bilingual
•	Limited filter UX on mobile — Farmelle uses a slide-in filter drawer
•	No immersive product storytelling — Farmelle adds skincare guide content per product
•	No influencer-native UX — Farmelle designs this from day one
•	No animated/premium transitions — Farmelle uses Framer Motion for elegance

1.2 Brand Identity — Farmelle
Attribute	Value
Brand Name	Farmelle
Tagline	Where Beauty Meets Luxury
Target Market	Women 20–45, UAE, GCC
Business Model	D2C E-commerce + Consultant/Referral
Languages	English (LTR) + Arabic (RTL)
Currency	AED (UAE Dirham)
Brand Tone	Warm, elegant, empowering, scientific

Brand Color Palette
Color Token	Hex Code	Usage
Rose Pink	#D8A7B1	Primary accent, CTAs, highlights
Nude Beige	#E9D8C7	Backgrounds, cards
Premium White	#F9F7F5	Page background
Elegant Gold	#C7A36B	Borders, decorative, premium badges
Deep Taupe	#6E5B52	Body text, icons, headings

Typography
•	English Headings: Cormorant Garamond (serif, luxury feel)
•	Arabic Headings: Cairo or Tajawal (Google Fonts, modern Arabic)
•	English Body: DM Sans or Inter
•	Arabic Body: Noto Sans Arabic
 
2. Sitemap
2.1 Public Pages (15 pages)
/ (Home)  /shop  /shop/[category]  /product/[slug]  /offers  /cart
/checkout  /checkout/success
/account  /account/login  /account/register  /account/orders
/account/wishlist  /account/profile
/about  /join-as-consultant  /beauty-guide  /beauty-guide/[slug]
/contact  /privacy-policy  /terms-and-conditions  /return-policy

2.2 Admin Pages (Laravel Admin Panel)
•	Products: All Products / Add New / Categories / Tags / Attributes
•	Orders: All Orders / Processing / Completed
•	Coupons / Customers
•	Farmelle Homepage: Hero Slider / Promo Banners / Featured Sections
•	Beauty Guide (Blog/Eloquent Model)
•	Influencer Applications
•	Translations (Laravel Localization) / Reports / Settings
 
3. User Flow
3.1 Discovery to Purchase Flow
STEP 1 — LAND: User lands on Home. Sees luxury hero slider. Scrolls through categories, bestsellers, new arrivals.
STEP 2 — BROWSE: User clicks category or uses search. Applies filters (skin type, shade, price, brand line). Sees product cards with badges and quick-add.
STEP 3 — EXPLORE: User clicks product. Views image gallery, selects shade and size. Reads ingredients, benefits, how-to-use tabs.
STEP 4 — CART: User clicks Add to Cart. Slide-in mini cart appears. Option to apply coupon or proceed to checkout.
STEP 5 — CHECKOUT: Guest checkout or login. Fills UAE address. Selects shipping and payment (card / COD / Apple Pay). Reviews and places order.
STEP 6 — CONFIRM: Order success page shown. Email confirmation sent. Order trackable in /account/orders.

3.2 Wishlist Flow
User clicks heart icon on product → Added to wishlist (Laravel Sanctum) → Accessible via /account/wishlist → Move to cart from wishlist page.

3.3 Influencer / Consultant Registration Flow
User visits /join-as-consultant → Fills application form → Laravel Eloquent Model stores application → Admin reviews and approves → Account created with Consultant role → Unique referral link generated → Commission tracked automatically.

3.4 Language Switch Flow
User clicks EN/AR toggle → Page reloads with full RTL layout in Arabic → All content switches language → Preference stored in cookie → React i18next: /en/... and /ar/...
 
4. Admin Flow
4.1 Product Management Flow
•	Products > Add New → Name EN + AR, description, short description
•	Set: regular price, sale price, SKU, stock quantity
•	Upload product image gallery
•	Set: category, tags, brand line
•	Filament Fields: skin type, hair type, ingredients, benefits, how to use, warnings
•	Configure shade options and size/volume options
•	Check badges: New / Bestseller / Offer / Limited Edition
•	Link related products and frequently bought together
•	Translate Arabic fields via Laravel Localization → Publish

4.2 Homepage Management Flow
•	Hero Slider: add/remove/reorder slides (image, title EN/AR, CTA link)
•	Promo Banners: upload images, set target URL and position
•	Featured Categories: select categories, upload custom icons
•	Best Sellers: select product IDs or use bestseller tag
•	Offers Section: auto from products with sale price
•	Featured Collections: select products for Skincare / Makeup / Wellness tabs
•	Testimonials: name, review EN/AR, star rating, photo
•	WhatsApp CTA: set phone number and button text EN/AR
•	Save → React pulls data from /api/homepage

4.3 Order Management Flow
•	New order → Admin receives email notification
•	Admin views order details → Updates status to Shipped (enters tracking number)
•	Customer receives automated email with tracking info
•	Admin marks Completed upon delivery confirmation

4.4 Influencer Application Flow
•	Application appears in Influencer Applications Eloquent Model
•	Admin reviews profile, IG handle, follower count
•	On approval: Laravel creates user with Consultant role automatically
•	Unique referral code auto-generated (e.g., FARM-SARA123)
•	Commission rate set on profile (default 10%)
•	Consultant views referral dashboard with orders and earnings
•	Admin runs monthly commission report CSV export
 
5. Database & Content Structure
5.1 Laravel Tables
•	wp_posts — products, orders, coupons, pages
•	wp_postmeta — product meta: price, SKU, Filament fields
•	wp_terms / wp_term_taxonomy — categories, attributes
•	wp_Laravel E-commerce_order_items — order line items
•	wp_users / wp_usermeta — customer and consultant data

Custom Post Types:
Eloquent Model Slug	Label	Purpose
farmelle_slider	Hero Slides	Homepage hero management
farmelle_banner	Promo Banners	Homepage promotional banners
farmelle_testimonial	Testimonials	Customer reviews on homepage
farmelle_consultant	Consultant Profiles	Approved consultants
farmelle_application	Influencer Applications	Pending applications
farmelle_guide	Beauty Guide Articles	Blog and skincare guide

5.2 Product Custom Fields (Filament)
Field Name	Type	Values / Options
brand_line	Select	Skincare, Makeup, Wellness, Perfume, Hair Care, Supplements
skin_type	Checkbox	Dry, Oily, Combination, Normal, Sensitive, All
hair_type	Checkbox	Dry, Oily, Curly, Straight, Damaged, All
shade_options	Repeater	shade_name EN/AR, shade_hex color
size_options	Repeater	size_label EN/AR, size_value, sku_suffix
ingredients	Textarea	Full ingredients list
benefits	Repeater	benefit_text_en, benefit_text_ar
how_to_use	Textarea	Usage instructions EN + AR
warnings	Textarea	Safety warnings EN + AR
badges	Checkbox	new, bestseller, offer, limited_edition
frequently_bought	Relationship	Links to up to 4 other products

5.3 Consultant & Referral Meta
Field	Type	Notes
referral_code	string	Unique code e.g. FARM-SARA123
commission_rate	float	Default 10%
total_earnings	float	Cumulative all-time earnings
pending_earnings	float	Unpaid commissions awaiting payout
paid_earnings	float	Total paid out to consultant
consultant_status	enum	pending, active, suspended
instagram_handle	string	Instagram username
follower_count	integer	Self-reported at application
 
6. Laravel Setup Plan
6.1 Core Package Stack
Package	Purpose
Laravel E-commerce	Products, cart, checkout, orders
Advanced Custom Fields Pro	Custom product fields and options pages
Laravel Localization	Arabic and English translation management
Laravel Sanctumentication for WP REST API	Secure API auth for React frontend
WP REST Cache	API response caching for performance
WP Mail SMTP	Reliable transactional email delivery
Yoast SEO	SEO meta tags management
Laravel E-commerce Stripe Gateway	Card payment (UAE)
Laravel E-commerce COD	Cash on delivery payment option
Custom Farmelle Core Package	All custom API endpoints, Eloquent Models, consultant logic

6.2 Custom Farmelle Package Structure
farmelle-core/
  farmelle-core.php  (Package header + autoloader + init hooks)
  includes/
    api/
      class-api-home.php        GET /farmelle/v1/homepage
      class-api-products.php    GET /farmelle/v1/products/{id} (Filament merged)
      class-api-categories.php  GET /farmelle/v1/categories
      class-api-offers.php      GET /farmelle/v1/offers
      class-api-wishlist.php    GET/POST/DELETE /farmelle/v1/wishlist
      class-api-consultant.php  POST/GET /farmelle/v1/consultant/*
      class-api-page-content.php GET /farmelle/v1/page/{slug}
    Eloquent Model/  class-Eloquent Model-slider.php  class-Eloquent Model-banner.php
          class-Eloquent Model-testimonial.php  class-Eloquent Model-consultant.php
    referral/  class-referral-tracker.php  class-commission-calc.php
    admin/     class-admin-menus.php
  Filament-json/

6.3 Hosting Recommendation
•	Hosting: Cloudways (UAE region via DigitalOcean or AWS)
•	PHP 8.2+ | MySQL 8.0 | Object Cache: Redis (Cloudways one-click)
•	CDN: Cloudflare free tier | SSL: Automatic via Cloudflare
 
7. React / Vite Frontend Component Structure
7.1 Technology Stack
Layer	Technology
Framework	React 14 with App Router
Language	TypeScript
Styling	Tailwind CSS with CSS Variables for brand tokens
Animation	Framer Motion
Global State	Zustand (cart, wishlist, UI state)
Server State	TanStack Query / React Query
Forms	React Hook Form with Zod validation
Internationalization	react-i18next (EN + AR)
Icons	Lucide React and custom SVG
Fonts	Google Fonts: Cormorant Garamond, DM Sans, Cairo
Image Optimization	React built-in Image component
Authentication	JWT via Laravel E-commerce with custom auth hooks

7.2 Directory Structure
farmelle-frontend/
  app/[locale]/
    page.tsx  shop/  shop/[category]/  product/[slug]/  offers/  cart/
    checkout/  checkout/success/  account/login  account/register
    account/orders  account/wishlist  account/profile
    about/  join-as-consultant/  beauty-guide/  beauty-guide/[slug]/
    contact/  privacy-policy/  terms-and-conditions/  return-policy/

  components/
    layout/   Header.tsx  MegaMenu.tsx  MobileMenu.tsx  Footer.tsx  WhatsAppButton.tsx
    home/     HeroSlider.tsx  PromoBanners.tsx  CategoryIcons.tsx  BestSellers.tsx
              NewArrivals.tsx  OffersSection.tsx  FeaturedCollections.tsx
              InfluencerBanner.tsx  Testimonials.tsx  InstagramSection.tsx  WhatsAppCTA.tsx
    shop/     ProductCard.tsx  ProductGrid.tsx  FilterSidebar.tsx  FilterDrawer.tsx
              FilterChips.tsx  SortDropdown.tsx  SearchBar.tsx  QuickView.tsx
    product/  ProductGallery.tsx  ShadeSelector.tsx  SizeSelector.tsx
              ProductBadges.tsx  ProductTabs.tsx  RelatedProducts.tsx  FrequentlyBought.tsx
    cart/     CartDrawer.tsx  CartItem.tsx  CartSummary.tsx  CouponInput.tsx
    checkout/ AddressForm.tsx  ShippingOptions.tsx  PaymentOptions.tsx  OrderReview.tsx
    account/  OrdersList.tsx  OrderDetail.tsx  WishlistGrid.tsx  ProfileForm.tsx
    ui/       Button.tsx  Badge.tsx  Modal.tsx  Drawer.tsx  Skeleton.tsx  Toast.tsx
              StarRating.tsx  PriceDisplay.tsx  LanguageToggle.tsx  Breadcrumb.tsx
    consultant/ ApplicationForm.tsx  ConsultantBenefits.tsx

  hooks/   useCart.ts  useWishlist.ts  useAuth.ts  useProducts.ts  useRTL.ts
  store/   cartStore.ts  wishlistStore.ts  uiStore.ts
  i18n/    en.json  ar.json
  styles/  globals.css  tokens.css
  types/   product.ts  cart.ts  order.ts  consultant.ts

7.3 RTL / LTR Implementation
The locale layout file sets the HTML dir attribute. Arabic sets dir="rtl", English sets dir="ltr". All Tailwind classes use rtl: variants to mirror layouts. Padding, margins, flex direction, text alignment, and icon positions all flip automatically.
 
8. API Architecture
8.1 Base API URLs
API	Base URL
Laravel Core API	https://cms.farmelle.ae/api
Laravel E-commerce REST API	https://cms.farmelle.ae/api/wc/v3
Laravel E-commerce Store API (Cart)	https://cms.farmelle.ae/api/wc/store/v1
Farmelle Custom API	https://cms.farmelle.ae/api

8.2 Endpoint Map
Homepage:
GET /farmelle/v1/homepage
Returns: hero_slides, promo_banners, categories, bestsellers, new_arrivals, offers, featured_collections (skincare/makeup/wellness), influencer_banner, testimonials, instagram_images, whatsapp.

Products:
GET /wc/v3/products  ?category ?tag ?min_price ?max_price ?orderby ?search ?per_page
GET /wc/v3/products/{id}                (full product with Filament merged)
GET /farmelle/v1/products/{id}/related
GET /farmelle/v1/products/{id}/frequently-bought

Cart (session cookie based):
GET    /wc/store/v1/cart
POST   /wc/store/v1/cart/add-item        { id, quantity }
PUT    /wc/store/v1/cart/update-item     { item_key, quantity }
DELETE /wc/store/v1/cart/remove-item     { item_key }
POST   /wc/store/v1/cart/apply-coupon    { code }

Checkout:
POST /wc/store/v1/checkout  { billing, shipping, payment_method, payment_data }

Authentication:
POST /jwt-auth/v1/token     Login → returns JWT
POST /wc/v3/customers       Register new customer
GET  /wp/v2/users/me        Get current user (Bearer token)

Wishlist (JWT required):
GET    /farmelle/v1/wishlist
POST   /farmelle/v1/wishlist/add     { product_id }
DELETE /farmelle/v1/wishlist/remove  { product_id }

Consultant:
POST /farmelle/v1/consultant/apply      { name, email, phone, instagram_handle, ... }
GET  /farmelle/v1/consultant/dashboard  (JWT + Consultant role)

8.3 Data Fetching Strategy
Data Type	Strategy	Revalidation
Homepage data	ISR	60 seconds
Product listing	ISR	30 seconds
Product detail	ISR	60 seconds
Cart & Wishlist	Client-side React Query	Real-time
Checkout	Client-side	Real-time
User account	Client-side on mount	On mount
Beauty Guide articles	ISR	300 seconds
 
9. Full Feature List
9.1 Storefront Features (P0 = Must Have, P1 = Should Have, P2 = Nice to Have)
Feature	Priority
Bilingual EN/AR with full RTL/LTR switching	P0
Responsive mobile-first design	P0
Luxury animated hero slider	P0
Product category navigation with mega menu	P0
Live product search with autocomplete	P0
Advanced filters: category, price, skin type, shade, brand	P0
Mobile slide-in filter drawer	P0
Product image gallery with zoom	P0
Shade/color swatch selector	P0
Size/volume selector	P0
Product badges: New, Bestseller, Offer, Limited Edition	P0
Add to cart with slide-in animation	P0
Mini cart slide-in drawer	P0
Coupon code input at cart	P0
Guest checkout (no account required)	P0
Multiple payment methods (card, COD)	P0
Floating WhatsApp contact button	P0
Promo banner management from admin	P0
Product quick view modal	P1
Wishlist — save and manage favourite products	P1
Customer account — orders, profile, wishlist	P1
Product ingredients / benefits / how-to-use tabs	P1
Related products section	P1
Frequently bought together bundles	P1
Testimonials carousel on homepage	P1
Promotional countdown timers on offers	P1
Influencer / consultant application form	P1
Beauty Guide / Blog	P2
Instagram lifestyle image grid	P2

9.2 Admin Features
Feature	Priority
Product CRUD with all custom Filament fields	P0
Product translations EN and AR via Laravel Localization	P0
Category and attribute management	P0
Homepage section management via Filament Options	P0
Hero slider management from dashboard	P0
Promo banner management from dashboard	P0
Order management and status updates	P0
Customer management	P0
Coupon creation and management	P0
SEO meta per product and page	P1
Influencer application review and approval	P1
Consultant role assignment and management	P1
Beauty Guide article management	P2
Commission reports CSV export	P2

9.3 Consultant / Referral System (Phase 2)
Feature	Detail
Unique referral code	Auto-generated on approval e.g. FARM-SARA123
Shareable referral link	farmelle.ae?ref=FARM-SARA123
Referral tracking cookie	30-day browser cookie set on link click
Order attribution	Commission awarded if order within 30 days of click
Commission rate	Configurable per consultant, default 10%
Consultant dashboard	Orders, total earnings, pending payout, paid
Admin commission report	Monthly CSV export
Payout method	Manual bank transfer, admin-controlled
 
10. Development Phases
Phase 1 — Foundation (Weeks 1–4)
Laravel Backend:
•	Install Laravel + Laravel E-commerce on Cloudways UAE region
•	Install: Laravel Filament, Laravel Localization, Laravel Sanctum, WP REST Cache
•	Create Farmelle Core Package with all Eloquent Model registrations
•	Define all Filament field groups for products and homepage options
•	Configure Laravel Localization EN/AR. Add 10–15 sample products in both languages
•	Expose /farmelle/v1/homepage endpoint. Configure Laravel E-commerce: AED, UAE shipping, payment
Frontend Setup:
•	Initialize React 14 + TypeScript + App Router
•	Configure Tailwind with brand tokens. Set up react-i18next EN/AR routing
•	Set up Zustand stores + React Query. Build Header, Footer, MobileMenu
Deliverable: Working API connected to React shell.

Phase 2 — Homepage & Shop (Weeks 5–8)
•	Build all homepage sections: Hero, Categories, Bestsellers, New Arrivals, Offers, Featured Collections, Influencer Banner, Testimonials, Instagram, WhatsApp CTA
•	Build Shop page: ProductGrid, ProductCard, FilterSidebar, FilterDrawer, SortDropdown
•	Build Category page and Search results page. Implement RTL switching
Deliverable: Homepage + Shop fully functional in EN and AR.

Phase 3 — Product & Cart (Weeks 9–12)
•	Build Product Detail page with gallery, shade selector, size selector, tabs, badges
•	Build Related Products and Frequently Bought Together
•	Build CartDrawer, full Cart page, CouponInput, wishlist, QuickView modal
•	Expose product detail API with Filament fields merged, wishlist endpoints
Deliverable: Full shopping experience from browse to cart.

Phase 4 — Checkout & Accounts (Weeks 13–16)
•	Build Checkout flow: address, shipping, payment, order review
•	Build Order Success page, Login, Register, Account dashboard
•	Implement Laravel Sanctum flow. Configure payment gateway. EN/AR email templates
Deliverable: Complete purchase flow + customer accounts.

Phase 5 — Content Pages (Weeks 17–18)
•	Build: About, Contact, Beauty Guide, Privacy Policy, Terms, Return Policy, Join as Consultant
Deliverable: All 15 required pages complete.

Phase 6 — Consultant System (Weeks 19–22)
•	Referral cookie tracking, commission calculation, consultant dashboard
•	Admin consultant management UI, commission CSV export
Deliverable: Full consultant/referral system.

Phase 7 — QA, Performance & Launch (Weeks 23–26)
•	Cross-browser + device testing. Lighthouse 90+ optimization
•	Core Web Vitals, SEO audit, Security audit, Load testing
•	Soft launch → Full public launch
Deliverable: Production-ready Farmelle platform launched.
 


Role	Headcount
Full-Stack Developer (React + Laravel)	1–2
UI/UX Designer	1
Laravel Specialist	1
QA Engineer	1 (part-time from Phase 6)

Solo Developer Estimate: 36–40 weeks (9–10 months) working full-time.
 
12. Risks & Recommendations
Risk	Severity	Mitigation
Arabic RTL layout breaks on complex UI components	High	Test RTL from Day 1. Use Tailwind rtl: variants on every component.
Laravel E-commerce API rate limits slowing frontend	Medium	Use ISR + edge caching. Use /farmelle/v1/homepage combined endpoint.
Laravel Localization + Laravel E-commerce translation sync complexity	Medium	Use Laravel E-commerce Multilingual addon. Test workflow before frontend.
Payment gateway UAE compliance / Stripe restrictions	High	Use Telr or PayTabs (UAE-native, AED support, no geographic blocks).
Commission edge cases on returns and refunds	Medium	Hold commission pending until 14-day return window passes.
Product catalog scaling to 1000+ products	Medium	Redis object caching + WP_Query optimization + paginate all API responses.
Image performance with large product galleries	Medium	React Image + WebP + Cloudflare CDN + lazy loading.
Arabic content SEO indexing	Medium	Separate Arabic sitemap + correct hreflang tags on all pages.

Key Recommendations
•	1. Use Telr or PayTabs instead of Stripe — UAE-native gateways with AED support.
•	2. Set up Cloudways + Cloudflare before writing any code — Redis and CDN are essential.
•	3. Keep consultant system in Phase 2 — don't delay the core shop launch.
•	4. Build the design system first (tokens, components) before any pages — saves ~40% rework.
•	5. Hire a native Arabic beauty industry translator — machine translation destroys premium brand perception.
•	6. Launch with 30–50 hero products with complete data rather than hundreds with incomplete fields.
 
13. AI Frontend Generation Prompt
Copy and paste the following prompt into Cursor, V0, Lovable, or Claude:

You are a senior full-stack developer building a premium luxury e-commerce
website called Farmelle for the UAE beauty market.

TECH STACK: React 14 App Router + TypeScript. Tailwind CSS with brand tokens.
Framer Motion. Zustand. TanStack Query. react-i18next (EN/AR RTL/LTR). React Hook Form + Zod.

BRAND COLORS: rose-pink #D8A7B1 | nude-beige #E9D8C7 | premium-white #F9F7F5
              elegant-gold #C7A36B | deep-taupe #6E5B52

TYPOGRAPHY: EN headings: Cormorant Garamond. AR headings: Cairo.
EN body: DM Sans. AR body: Noto Sans Arabic.

VISUAL STYLE: Luxury feminine. Clean whitespace, soft shadows, gold accents,
smooth hover transitions. Inspired by Charlotte Tilbury, Byredo, Tatcha.

RTL/LTR: All components use Tailwind rtl: variants. layout.tsx sets dir attribute.
API BASE: https://cms.farmelle.ae/api

BUILD IN ORDER:
1. Header.tsx — Logo, nav, search, wishlist, cart, EN/AR toggle, account. Sticky + blur.
2. HeroSlider.tsx — 100vh desktop / 70vh mobile. Framer Motion fade+reveal. Auto-play 5s.
3. ProductCard.tsx — Nude-beige card. Hover: scale+Add to Cart slide up. Badges. Wishlist heart.
4. FilterDrawer.tsx — Mobile slide-in. Category, Price, Skin Type, Shades, Brand.
5. CartDrawer.tsx — Slide-in. Cart items, quantity stepper, coupon input, checkout CTA.
6. ShadeSelector.tsx — 32px circular swatches. Gold ring on selected. Name EN+AR below.

Each component: TypeScript + Tailwind only + RTL + Framer Motion + ARIA + Skeleton + mobile-first.
 
14. AI Laravel Backend Generation Prompt
Copy and paste the following prompt into Cursor or Claude:

You are a senior Laravel developer building a headless Laravel E-commerce backend
for Farmelle — a premium UAE beauty e-commerce brand.

ENVIRONMENT: Laravel 6.5+ | Laravel E-commerce 8.x | Laravel Filament | Laravel Localization | Laravel Sanctum

BUILD: Package 'Farmelle Core' (farmelle-core)

FILES:
  farmelle-core.php — Package header, autoloader, init hooks
  class-Eloquent Model-setup.php — Eloquent Models: farmelle_slide, farmelle_banner,
                            farmelle_testimonial, farmelle_consultant_app
  class-api-home.php — GET /farmelle/v1/homepage (all data in 1 call)
  class-api-products.php — GET /farmelle/v1/products/{id} (Filament merged)
  class-api-offers.php — GET /farmelle/v1/offers (discount % calculated)
  class-api-wishlist.php — GET/POST/DELETE /farmelle/v1/wishlist (JWT)
  class-api-consultant.php — POST apply (public) / GET dashboard (auth)
  class-referral-tracker.php — Cookie tracking + commission on order complete

Laravel FilamentDUCT FIELDS: brand_line, skin_type, hair_type, shade_options (repeater),
size_options (repeater), ingredients, benefits (repeater), how_to_use_en/ar,
warnings_en/ar, product_badges, frequently_bought (relationship max 4).

Filament OPTIONS 'Farmelle Homepage': hero_slides, promo_banners, featured_categories,
bestseller_ids, featured_skincare/makeup/wellness (max 6 each),
influencer_banner fields, testimonials, instagram_images, whatsapp fields.

CORS on all endpoints: Origin: https://farmelle.ae
STANDARDS: WPCS | sanitize all inputs | capability checks | PHPDoc.
Start with farmelle-core.php. Complete each file fully before the next.

 
Appendix A: Product Catalog Note
A product catalog PDF was referenced in the project brief but was not available at the time of plan creation. Once shared, extract:
•	Full product category list with actual SKUs and product lines
•	Brand line names specific to Farmelle
•	Shade and color naming conventions
•	Packaging visual style guidelines for product imagery
•	Ingredients format and listing standard
•	Any existing pricing structure or tier logic

Appendix B: Recommended Third-Party Services
Service	Purpose	Est. Monthly Cost
Cloudways DigitalOcean 2GB	Laravel headless CMS hosting	USD 14–22
Cloudflare Free Plan	CDN and DDoS protection	Free
Telr or PayTabs	UAE-native payment gateway	Per-transaction %
Sendgrid / Mailchimp	Order and account emails	Free–USD 15
Vercel	React frontend hosting	Free–USD 20
Google Fonts	Typography: Cairo, Cormorant, DM Sans	Free
Laravel Filament License	Advanced custom fields	USD 49/year
Laravel Localization License	Multilingual EN + AR	USD 99/year

Estimated total monthly infrastructure cost at launch: USD 40–70 per month.


FARMELLE E-Commerce Project Plan
Prepared June 2026  ·  Confidential  ·  Internal Use Only



