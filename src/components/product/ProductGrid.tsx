'use client'
import { WCProduct } from '@/lib/woocommerce'
import { ProductCard } from './ProductCard'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { SlidersHorizontal } from 'lucide-react'
import { Suspense } from 'react'

interface Props {
  products: WCProduct[]
}

const sortOptions = [
  { value: 'date', label: 'Newest First' },
  { value: 'popularity', label: 'Most Popular' },
  { value: 'price', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
]

function ProductGridInner({ products }: Props) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const currentSort = searchParams.get('orderby') || 'date'

  const handleSort = (value: string) => {
    const params = new URLSearchParams(searchParams)
    params.set('orderby', value)
    router.push(`${pathname}?${params}`)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8 pb-4" style={{ borderBottom: '1px solid var(--border)' }}>
        <p className="text-sm text-gray-500">
          {products.length} product{products.length !== 1 ? 's' : ''} found
        </p>
        <div className="flex items-center gap-3">
          <SlidersHorizontal size={16} className="text-gray-400" />
          <select
            value={currentSort}
            onChange={(e) => handleSort(e.target.value)}
            className="text-sm px-3 py-2 bg-white text-navy focus:outline-none"
            style={{ border: '1px solid var(--border)' }}
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-6xl mb-4">🛏️</p>
          <h3 className="font-serif text-2xl text-navy mb-2">No products found</h3>
          <p className="text-gray-500 mb-6">Products are being added soon. Check back shortly.</p>
          <a href="/contact" className="btn-outline">Contact Us to Order</a>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}

export function ProductGrid({ products }: Props) {
  return (
    <Suspense fallback={
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white aspect-[3/4] animate-pulse" style={{ border: '1px solid var(--border)' }} />
        ))}
      </div>
    }>
      <ProductGridInner products={products} />
    </Suspense>
  )
}
