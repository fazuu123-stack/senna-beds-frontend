// components/product/ProductConfigurator.tsx
'use client'
import { useState, useMemo } from 'react'
import { Minus, Plus, ShoppingBag, Heart } from 'lucide-react'
import toast from 'react-hot-toast'
import { WCProduct, WCVariation, formatPrice } from '@/lib/woocommerce'
import { useCart } from '@/lib/store'

interface Props {
  product: WCProduct
  variations: WCVariation[]
}

// UK bed size labels
const SIZE_LABELS: Record<string, string> = {
  'single': "Single (3ft)",
  '3ft': "Single (3ft)",
  'small-double': "Small Double (4ft)",
  '4ft': "Small Double (4ft)",
  'double': "Double (4ft6)",
  '4ft6': "Double (4ft6)",
  'king': "King (5ft)",
  '5ft': "King (5ft)",
  'super-king': "Super King (6ft)",
  '6ft': "Super King (6ft)",
}

export function ProductConfigurator({ product, variations }: Props) {
  const { addItem } = useCart()

  // Build attribute options from product
  const attributes = product.attributes || []
  const [selected, setSelected] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {}
    attributes.forEach((attr) => {
      if (attr.options?.length) init[attr.name] = attr.options[0]
    })
    return init
  })
  const [quantity, setQuantity] = useState(1)

  // Find matching variation
  const matchedVariation = useMemo(() => {
    if (!variations.length) return null
    return variations.find((v) =>
      v.attributes.every(
        (a) => !selected[a.name] || selected[a.name] === a.option
      )
    ) || null
  }, [variations, selected])

  const currentPrice = matchedVariation?.price || product.price || '0'
  const isInStock = matchedVariation
    ? matchedVariation.stock_status === 'instock'
    : product.stock_status === 'instock'

  const handleAddToCart = () => {
    const cartId = `${product.id}-${matchedVariation?.id || 'base'}`
    addItem({
      id: cartId,
      productId: product.id,
      variationId: matchedVariation?.id,
      name: product.name,
      price: parseFloat(currentPrice),
      quantity,
      image: product.images?.[0]?.src || '',
      size: selected['Size'] || selected['Bed Size'],
      colour: selected['Colour'] || selected['Fabric'] || selected['Color'],
      storage: selected['Storage'],
    })
    toast.success(`${product.name} added to your basket`)
  }

  const sizeAttr = attributes.find(
    (a) => a.name === 'Size' || a.name === 'Bed Size' || a.name === 'size'
  )
  const colourAttr = attributes.find(
    (a) => a.name === 'Colour' || a.name === 'Color' || a.name === 'Fabric'
  )
  const storageAttr = attributes.find(
    (a) => a.name === 'Storage' || a.name === 'Drawers'
  )
  const otherAttrs = attributes.filter(
    (a) => a !== sizeAttr && a !== colourAttr && a !== storageAttr
  )

  return (
    <div className="space-y-6">
      {/* SIZE */}
      {sizeAttr && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-semibold text-navy uppercase tracking-wider">
              Size
            </label>
            <span className="text-sm text-gold font-medium">
              {SIZE_LABELS[selected[sizeAttr.name]?.toLowerCase()] || selected[sizeAttr.name]}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {sizeAttr.options.map((opt) => (
              <button
                key={opt}
                onClick={() => setSelected((s) => ({ ...s, [sizeAttr.name]: opt }))}
                className={`px-4 py-2 text-sm border-2 transition-all font-medium ${
                  selected[sizeAttr.name] === opt
                    ? 'border-navy bg-navy text-white'
                    : 'border-cream-400 text-gray-600 hover:border-navy'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* COLOUR / FABRIC */}
      {colourAttr && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-semibold text-navy uppercase tracking-wider">
              {colourAttr.name}
            </label>
            <span className="text-sm text-gold font-medium">
              {selected[colourAttr.name]}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {colourAttr.options.map((opt) => (
              <button
                key={opt}
                onClick={() => setSelected((s) => ({ ...s, [colourAttr.name]: opt }))}
                className={`px-3 py-1.5 text-xs border-2 transition-all ${
                  selected[colourAttr.name] === opt
                    ? 'border-navy bg-navy text-white'
                    : 'border-cream-400 text-gray-600 hover:border-navy'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STORAGE */}
      {storageAttr && (
        <div>
          <label className="block text-sm font-semibold text-navy uppercase tracking-wider mb-3">
            Storage Options
          </label>
          <div className="space-y-2">
            {storageAttr.options.map((opt) => (
              <label
                key={opt}
                className={`flex items-center gap-3 p-3 border-2 cursor-pointer transition-all ${
                  selected[storageAttr.name] === opt
                    ? 'border-navy bg-cream'
                    : 'border-cream-400 hover:border-navy/50'
                }`}
              >
                <input
                  type="radio"
                  name="storage"
                  checked={selected[storageAttr.name] === opt}
                  onChange={() => setSelected((s) => ({ ...s, [storageAttr.name]: opt }))}
                  className="accent-navy"
                />
                <span className="text-sm text-gray-700">{opt}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Other attributes */}
      {otherAttrs.map((attr) => (
        <div key={attr.id}>
          <label className="block text-sm font-semibold text-navy uppercase tracking-wider mb-3">
            {attr.name}
          </label>
          <div className="flex flex-wrap gap-2">
            {attr.options.map((opt) => (
              <button
                key={opt}
                onClick={() => setSelected((s) => ({ ...s, [attr.name]: opt }))}
                className={`px-3 py-1.5 text-xs border-2 transition-all ${
                  selected[attr.name] === opt
                    ? 'border-navy bg-navy text-white'
                    : 'border-cream-400 text-gray-600 hover:border-navy'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ))}

      {/* No variations — show simple defaults */}
      {!attributes.length && (
        <div className="bg-cream-300 border border-cream-400 p-4 text-sm text-gray-600">
          Please call us on <a href="tel:+441234567890" className="text-navy font-semibold">01234 567 890</a> to discuss available options for this product.
        </div>
      )}

      {/* Price display */}
      <div className="py-4 border-t border-b border-cream-400">
        <div className="flex items-baseline justify-between">
          <span className="text-sm text-gray-500">Your Price:</span>
          <span className="text-2xl font-bold text-navy">
            {formatPrice(currentPrice)}
          </span>
        </div>
        {!isInStock && (
          <p className="text-sm text-red-500 mt-1">
            This configuration is currently out of stock.
          </p>
        )}
      </div>

      {/* Quantity + Add to Cart */}
      <div className="flex gap-3">
        <div className="flex items-center border-2 border-cream-400">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-3 py-3 text-navy hover:bg-cream transition-colors"
          >
            <Minus size={16} />
          </button>
          <span className="px-4 text-navy font-semibold min-w-[3rem] text-center">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity((q) => q + 1)}
            className="px-3 py-3 text-navy hover:bg-cream transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={!isInStock}
          className="btn-primary flex-1 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ShoppingBag size={18} />
          {isInStock ? 'Add to Basket' : 'Out of Stock'}
        </button>

        <button className="w-12 h-12 border-2 border-cream-400 flex items-center justify-center text-gray-400 hover:border-navy hover:text-navy transition-colors">
          <Heart size={18} />
        </button>
      </div>
    </div>
  )
}
