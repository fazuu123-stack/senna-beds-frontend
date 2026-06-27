import type { Metadata } from 'next'
import { getProducts, getCategoryBySlug, WCProduct } from '@/lib/woocommerce'
import { ProductGrid } from '@/components/product/ProductGrid'

export const metadata: Metadata = {
  title: 'Divan Beds | Direct from Manufacturer | Free UK Delivery',
  description:
    'Shop our full range of divan beds. Single, double, king and super king sizes. Optional storage drawers. Wide fabric selection. Free UK delivery.',
}

export default async function DivanBedsPage({
  searchParams,
}: {
  searchParams: { orderby?: string; page?: string }
}) {
  let products: WCProduct[] = []

  try {
    const category = await getCategoryBySlug('divan-beds')
    products = await getProducts({
      category: category.id,
      per_page: 12,
      page: parseInt(searchParams.page || '1'),
      orderby: searchParams.orderby || 'date',
    })
  } catch {
    products = []
  }

  return (
    <div>
      <div className="bg-navy text-white py-14">
        <div className="max-w-8xl mx-auto px-4">
          <nav className="text-xs text-white/40 mb-4 flex gap-2">
            <a href="/" className="hover:text-white">Home</a>
            <span>/</span>
            <a href="/beds" className="hover:text-white">Beds</a>
            <span>/</span>
            <span className="text-white">Divan Beds</span>
          </nav>
          <h1 className="font-serif text-4xl lg:text-5xl mb-3">Divan Beds</h1>
          <div className="w-16 h-0.5 mb-5" style={{ backgroundColor: 'var(--gold)' }} />
          <p className="text-white/70 max-w-xl leading-relaxed">
            Classic comfort and superior support. Our divan beds are handmade in the UK with a
            choice of fabrics, sizes and optional storage drawers.
          </p>
          <div className="flex gap-6 mt-6 text-sm text-white/60">
            <span>✓ Free UK Delivery</span>
            <span>✓ 5-Year Warranty</span>
            <span>✓ Made to Order</span>
          </div>
        </div>
      </div>

      <div className="max-w-8xl mx-auto px-4 py-12">
        <ProductGrid products={products} />
      </div>
    </div>
  )
}
