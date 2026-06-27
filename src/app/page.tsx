// app/page.tsx — Senna Beds Homepage
import { Suspense } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { getFeaturedProducts, WCProduct } from '@/lib/woocommerce'
import { ProductCard } from '@/components/product/ProductCard'
import { ArrowRight, Star, CheckCircle } from 'lucide-react'

// ─── HERO ────────────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative bg-navy overflow-hidden min-h-[580px] flex items-center">
      {/* Background texture overlay */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 10px,
              rgba(255,255,255,0.1) 10px,
              rgba(255,255,255,0.1) 20px
            )`,
          }}
        />
      </div>

      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="text-white">
            <div className="inline-flex items-center gap-2 bg-gold/20 border border-gold/30 px-4 py-2 mb-6">
              <span className="text-gold text-xs font-semibold uppercase tracking-widest">
                Direct from Manufacturer
              </span>
            </div>
            <h1 className="font-serif text-5xl lg:text-6xl leading-tight mb-6">
              Sleep Better.{' '}
              <span className="text-gold italic">Pay Less.</span>
            </h1>
            <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-lg">
              Premium divan beds, ottoman storage beds and upholstered frames — handmade in the UK and sold direct from our workshop. No showroom. No middleman. Just quality at honest prices.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/shop" className="btn-gold">
                Shop All Beds
                <ArrowRight size={16} />
              </Link>
              <Link href="/beds/ottoman-beds" className="btn-outline !border-white/30 !text-white hover:!bg-white hover:!text-navy">
                Ottoman Storage Beds
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-10 pt-8 border-t border-white/10">
              {[
                { n: '5★', label: 'Rated' },
                { n: '5yr', label: 'Warranty' },
                { n: 'Free', label: 'UK Delivery' },
                { n: '0%', label: 'Finance' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-gold font-serif text-2xl font-bold">{s.n}</p>
                  <p className="text-white/50 text-xs uppercase tracking-wider">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero image placeholder (replace with actual product image) */}
          <div className="hidden lg:block relative">
            <div className="aspect-[4/3] bg-white/5 border border-white/10 flex items-center justify-center">
              <p className="text-white/30 text-sm">Hero Product Image</p>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-gold text-white px-6 py-4 shadow-lg">
              <p className="font-serif text-2xl font-bold">40+</p>
              <p className="text-xs uppercase tracking-wider opacity-90">Bed Styles</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── TRUST BADGES ────────────────────────────────────────────────────────────
function TrustBadges() {
  const badges = [
    { icon: '🚚', title: 'Free UK Delivery', desc: 'On every order, no minimum' },
    { icon: '🏭', title: 'Direct from Factory', desc: 'No middleman markup' },
    { icon: '🛡️', title: '5-Year Warranty', desc: 'Full manufacturer guarantee' },
    { icon: '🇬🇧', title: 'Handmade in UK', desc: 'Premium British craftsmanship' },
    { icon: '💳', title: '0% Finance', desc: 'Spread the cost, interest-free' },
  ]

  return (
    <section className="bg-cream-300 border-y border-cream-400 py-8">
      <div className="max-w-8xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {badges.map((b) => (
            <div key={b.title} className="trust-badge">
              <span className="text-3xl">{b.icon}</span>
              <p className="font-semibold text-navy text-sm">{b.title}</p>
              <p className="text-gray-500 text-xs">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── CATEGORIES ──────────────────────────────────────────────────────────────
function CategoryGrid() {
  const categories = [
    {
      label: 'Divan Beds',
      href: '/beds/divan-beds',
      desc: '12 styles • Storage options',
      color: 'bg-navy',
    },
    {
      label: 'Ottoman Beds',
      href: '/beds/ottoman-beds',
      desc: '12 styles • Gas-lift storage',
      color: 'bg-navy-700',
    },
    {
      label: 'Upholstered Beds',
      href: '/beds/upholstered-beds',
      desc: '18 styles • Wingback & Chesterfield',
      color: 'bg-navy-600',
    },
    {
      label: 'Storage Boxes',
      href: '/furniture/storage-boxes',
      desc: '4 styles • Ottoman blanket boxes',
      color: 'bg-gold-600',
    },
    {
      label: 'Headboards',
      href: '/furniture/headboards',
      desc: '5 styles • All sizes available',
      color: 'bg-gold-500',
    },
  ]

  return (
    <section className="py-20 max-w-8xl mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="section-title">Shop by Category</h2>
        <div className="gold-line" />
        <p className="section-subtitle max-w-lg mx-auto">
          From classic divan sets to statement upholstered frames — everything direct from our UK factory.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.slice(0, 3).map((cat) => (
          <Link
            key={cat.href}
            href={cat.href}
            className={`${cat.color} text-white p-8 group hover:opacity-90 transition-opacity`}
          >
            <div className="flex flex-col h-32 justify-end">
              <p className="font-serif text-xl font-medium group-hover:text-gold transition-colors">
                {cat.label}
              </p>
              <p className="text-white/60 text-sm mt-1">{cat.desc}</p>
              <ArrowRight
                size={18}
                className="mt-3 text-gold transform group-hover:translate-x-2 transition-transform"
              />
            </div>
          </Link>
        ))}
        {categories.slice(3).map((cat) => (
          <Link
            key={cat.href}
            href={cat.href}
            className={`${cat.color} text-white p-8 group hover:opacity-90 transition-opacity`}
          >
            <div className="flex flex-col h-32 justify-end">
              <p className="font-serif text-xl font-medium group-hover:text-gold-100 transition-colors">
                {cat.label}
              </p>
              <p className="text-white/60 text-sm mt-1">{cat.desc}</p>
              <ArrowRight
                size={18}
                className="mt-3 text-gold-200 transform group-hover:translate-x-2 transition-transform"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

// ─── FEATURED PRODUCTS ───────────────────────────────────────────────────────
async function FeaturedProducts() {
  let products: WCProduct[] = []
  try {
    products = await getFeaturedProducts(8)
  } catch {
    // fallback — no products shown in build if API not connected yet
  }

  if (!products.length) {
    return (
      <section className="py-20 max-w-8xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title">Featured Beds</h2>
          <div className="gold-line" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white aspect-[3/4] animate-pulse" />
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 max-w-8xl mx-auto px-4">
      <div className="flex items-end justify-between mb-12">
        <div>
          <h2 className="section-title">Featured Beds</h2>
          <div className="gold-line !mx-0" />
        </div>
        <Link href="/shop" className="btn-outline hidden sm:inline-flex">
          View All
          <ArrowRight size={16} />
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      <div className="text-center mt-8 sm:hidden">
        <Link href="/shop" className="btn-outline">
          View All Products
        </Link>
      </div>
    </section>
  )
}

// ─── WHY SENNA ───────────────────────────────────────────────────────────────
function WhySenna() {
  const points = [
    'Direct from our UK factory — no showroom costs passed to you',
    'Every bed handmade to order in your chosen fabric and size',
    'All sizes: Single, Small Double, Double, King, Super King',
    'Free white-glove delivery to your room',
    '5-year full structural warranty on all beds',
    '0% interest-free finance available',
  ]

  return (
    <section className="bg-navy text-white py-20">
      <div className="max-w-8xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-gold text-sm uppercase tracking-widest mb-3 font-semibold">
            Why Choose Senna Beds
          </p>
          <h2 className="font-serif text-4xl leading-tight mb-8">
            Quality You Can Feel.<br />
            <span className="text-gold italic">Prices You'll Love.</span>
          </h2>
          <ul className="space-y-4">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-white/80 text-sm leading-relaxed">
                <CheckCircle size={18} className="text-gold flex-shrink-0 mt-0.5" />
                {p}
              </li>
            ))}
          </ul>
          <Link href="/about" className="btn-gold mt-8 inline-flex">
            Learn More About Us
            <ArrowRight size={16} />
          </Link>
        </div>
        {/* Video / image placeholder */}
        <div className="aspect-video bg-white/5 border border-white/10 flex items-center justify-center">
          <div className="text-center text-white/30">
            <p className="text-4xl mb-2">▶</p>
            <p className="text-sm">How our beds are made</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── TESTIMONIALS ────────────────────────────────────────────────────────────
function Testimonials() {
  const reviews = [
    {
      name: 'Sarah M.',
      location: 'Manchester',
      rating: 5,
      text: 'Absolutely stunning bed! The quality is incredible for the price. Delivery was quick and the team were so helpful. Would definitely recommend Senna Beds.',
      product: 'Amelia Wing Divan Bed',
    },
    {
      name: 'James T.',
      location: 'London',
      rating: 5,
      text: "Ordered the Hannah Ottoman bed and I'm so impressed. Huge storage space underneath and the velvet fabric is gorgeous. Exactly as described.",
      product: 'Hannah Ottoman Storage Bed',
    },
    {
      name: 'Priya K.',
      location: 'Birmingham',
      rating: 5,
      text: 'Great experience from start to finish. The Moscow Chesterfield is a real statement piece in our bedroom. Delivery was smooth and on time.',
      product: 'Moscow Chesterfield Bed',
    },
  ]

  return (
    <section className="py-20 max-w-8xl mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="section-title">What Our Customers Say</h2>
        <div className="gold-line" />
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {reviews.map((r) => (
          <div key={r.name} className="bg-white p-8 shadow-card">
            <div className="flex gap-1 mb-4">
              {[...Array(r.rating)].map((_, i) => (
                <Star key={i} size={16} className="fill-gold text-gold" />
              ))}
            </div>
            <p className="text-gray-700 text-sm leading-relaxed mb-5 italic">"{r.text}"</p>
            <div className="border-t border-cream-400 pt-4">
              <p className="font-semibold text-navy text-sm">{r.name}</p>
              <p className="text-gray-400 text-xs">{r.location} • {r.product}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── NEWSLETTER ──────────────────────────────────────────────────────────────
function Newsletter() {
  return (
    <section className="bg-cream-300 border-y border-cream-400 py-16">
      <div className="max-w-xl mx-auto px-4 text-center">
        <p className="text-gold text-sm uppercase tracking-widest font-semibold mb-2">
          Exclusive Offers
        </p>
        <h2 className="font-serif text-3xl text-navy mb-3">
          Get £20 Off Your First Order
        </h2>
        <p className="text-gray-500 text-sm mb-8">
          Sign up to our newsletter for exclusive discounts, new arrivals and bedroom inspiration.
        </p>
        <form className="flex gap-0 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Your email address"
            className="input-field flex-1"
          />
          <button type="submit" className="btn-primary whitespace-nowrap">
            Get £20 Off
          </button>
        </form>
        <p className="text-xs text-gray-400 mt-3">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  )
}

// ─── PAGE ────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBadges />
      <CategoryGrid />
      <Suspense fallback={<div className="h-96" />}>
        <FeaturedProducts />
      </Suspense>
      <WhySenna />
      <Testimonials />
      <Newsletter />
    </>
  )
}
