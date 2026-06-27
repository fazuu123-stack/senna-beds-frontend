// app/products/[slug]/page.tsx — Single Product Page
import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getProduct, getProductVariations, formatPrice, getDiscountPercent } from '@/lib/woocommerce'
import { ProductGallery } from '@/components/product/ProductGallery'
import { ProductConfigurator } from '@/components/product/ProductConfigurator'
import { Shield, Truck, RotateCcw, Award } from 'lucide-react'

interface Props {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const product = await getProduct(params.slug)
    return {
      title: product.name,
      description: product.short_description?.replace(/<[^>]+>/g, '').slice(0, 160),
      openGraph: {
        title: product.name,
        images: product.images?.[0] ? [{ url: product.images[0].src }] : [],
      },
    }
  } catch {
    return { title: 'Product Not Found' }
  }
}

export default async function ProductPage({ params }: Props) {
  let product, variations
  try {
    product = await getProduct(params.slug)
    variations = product.variations?.length
      ? await getProductVariations(product.id)
      : []
  } catch {
    notFound()
  }

  const isOnSale = product.on_sale && product.sale_price
  const discount = isOnSale
    ? getDiscountPercent(product.regular_price, product.sale_price)
    : 0

  return (
    <div className="max-w-8xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="text-xs text-gray-400 mb-8 flex items-center gap-2">
        <a href="/" className="hover:text-navy">Home</a>
        <span>/</span>
        {product.categories?.[0] && (
          <>
            <a href={`/beds/${product.categories[0].slug}`} className="hover:text-navy capitalize">
              {product.categories[0].name}
            </a>
            <span>/</span>
          </>
        )}
        <span className="text-navy">{product.name}</span>
      </nav>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Gallery */}
        <ProductGallery images={product.images} productName={product.name} />

        {/* Right: Info + Configurator */}
        <div>
          {/* Category */}
          {product.categories?.[0] && (
            <p className="text-gold text-xs uppercase tracking-widest font-semibold mb-2">
              {product.categories[0].name}
            </p>
          )}

          <h1 className="font-serif text-3xl lg:text-4xl text-navy mb-4">
            {product.name}
          </h1>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-2">
            {isOnSale ? (
              <>
                <span className="text-3xl font-bold text-navy">
                  {formatPrice(product.sale_price)}
                </span>
                <span className="text-xl text-gray-400 line-through">
                  {formatPrice(product.regular_price)}
                </span>
                <span className="badge-sale">Save {discount}%</span>
              </>
            ) : (
              <span className="text-3xl font-bold text-navy">
                {product.price ? `From ${formatPrice(product.price)}` : 'Price on request'}
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 mb-6">
            Price shown is for base configuration. Final price updates when you select options below.
          </p>

          {/* Short description */}
          {product.short_description && (
            <div
              className="prose prose-sm text-gray-600 mb-8 border-l-2 border-gold pl-4"
              dangerouslySetInnerHTML={{ __html: product.short_description }}
            />
          )}

          {/* Configurator */}
          <ProductConfigurator
            product={product}
            variations={variations}
          />

          {/* Trust strip */}
          <div className="grid grid-cols-2 gap-3 mt-8 pt-8 border-t border-cream-400">
            {[
              { icon: Truck, text: 'Free UK Delivery' },
              { icon: Shield, text: '5-Year Warranty' },
              { icon: RotateCcw, text: '30-Day Returns' },
              { icon: Award, text: 'Handmade in UK' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm text-gray-600">
                <Icon size={16} className="text-gold flex-shrink-0" />
                {text}
              </div>
            ))}
          </div>

          {/* Finance note */}
          <div className="mt-6 p-4 bg-cream-300 border border-cream-400 text-sm text-gray-600">
            💳 0% finance available from £{Math.ceil(parseFloat(product.price || '0') / 12)}/mo.{' '}
            <a href="/finance" className="text-navy underline">Learn more</a>
          </div>
        </div>
      </div>

      {/* Full Description */}
      {product.description && (
        <section className="mt-16 pt-12 border-t border-cream-400">
          <h2 className="font-serif text-2xl text-navy mb-6">Product Details</h2>
          <div
            className="prose prose-sm max-w-none text-gray-600 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: product.description }}
          />
        </section>
      )}
    </div>
  )
}
