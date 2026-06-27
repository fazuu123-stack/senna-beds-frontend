// components/product/ProductCard.tsx
'use client'
import Link from 'next/link'
import Image from 'next/image'
import { ShoppingBag, Heart } from 'lucide-react'
import { WCProduct, formatPrice, getDiscountPercent } from '@/lib/woocommerce'

interface Props {
  product: WCProduct
}

export function ProductCard({ product }: Props) {
  const image = product.images?.[0]
  const isOnSale = product.on_sale && product.sale_price
  const discount = isOnSale
    ? getDiscountPercent(product.regular_price, product.sale_price)
    : 0

  return (
    <div className="product-card">
      {/* Image */}
      <Link href={`/products/${product.slug}`} className="block relative aspect-[4/3] bg-cream-200 overflow-hidden">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt || product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-cream-300">
            <span className="text-4xl opacity-30">🛏️</span>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {isOnSale && discount > 0 && (
            <span className="badge-sale">Save {discount}%</span>
          )}
          {product.tags?.some((t) => t.slug === 'new') && (
            <span className="badge-new">New</span>
          )}
        </div>

        {/* Wishlist */}
        <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-navy hover:text-white">
          <Heart size={14} />
        </button>
      </Link>

      {/* Info */}
      <div className="p-4">
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-serif text-navy text-base font-medium leading-tight hover:text-gold transition-colors line-clamp-2 mb-2">
            {product.name}
          </h3>
        </Link>

        {/* Categories */}
        {product.categories?.[0] && (
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-3">
            {product.categories[0].name}
          </p>
        )}

        {/* Price + CTA */}
        <div className="flex items-center justify-between gap-2">
          <div>
            {isOnSale ? (
              <div className="flex items-baseline gap-2">
                <span className="font-bold text-navy text-lg">
                  {formatPrice(product.sale_price)}
                </span>
                <span className="text-sm text-gray-400 line-through">
                  {formatPrice(product.regular_price)}
                </span>
              </div>
            ) : (
              <span className="font-bold text-navy text-lg">
                {product.price ? formatPrice(product.price) : 'From £POA'}
              </span>
            )}
            <p className="text-xs text-gray-400">From</p>
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="flex-shrink-0 w-9 h-9 bg-navy hover:bg-gold flex items-center justify-center transition-colors"
            aria-label={`View ${product.name}`}
          >
            <ShoppingBag size={16} className="text-white" />
          </Link>
        </div>

        {/* Size pills preview */}
        <div className="flex gap-1 mt-3 flex-wrap">
          {['3ft', '4ft6', '5ft', '6ft'].map((s) => (
            <span
              key={s}
              className="text-xs border border-cream-400 text-gray-500 px-2 py-0.5"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
