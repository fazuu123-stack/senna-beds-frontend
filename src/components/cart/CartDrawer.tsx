// components/cart/CartDrawer.tsx
'use client'
import { useCart } from '@/lib/store'
import Link from 'next/link'
import Image from 'next/image'
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react'
import { formatPrice } from '@/lib/woocommerce'

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getTotal, getCount } = useCart()

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="cart-overlay"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="cart-drawer flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-cream-400">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-navy" />
            <h2 className="font-serif text-lg text-navy">
              Your Basket ({getCount()})
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="p-2 text-gray-400 hover:text-navy transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag size={48} className="mx-auto text-cream-400 mb-4" />
              <p className="text-gray-500 mb-6">Your basket is empty</p>
              <button onClick={closeCart} className="btn-primary">
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 py-4 border-b border-cream-400">
                  {/* Image */}
                  <div className="relative w-20 h-20 bg-cream-200 flex-shrink-0">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl">🛏️</div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-navy text-sm leading-tight mb-1 line-clamp-2">
                      {item.name}
                    </h3>
                    <div className="text-xs text-gray-400 space-y-0.5">
                      {item.size && <p>Size: {item.size}</p>}
                      {item.colour && <p>Colour: {item.colour}</p>}
                      {item.storage && <p>Storage: {item.storage}</p>}
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      {/* Qty controls */}
                      <div className="flex items-center border border-cream-400">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-1 text-gray-500 hover:text-navy"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-3 text-sm text-navy">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1 text-gray-500 hover:text-navy"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="font-bold text-navy text-sm">
                        {formatPrice(String(item.price * item.quantity))}
                      </span>
                    </div>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-cream-400 px-6 py-6 space-y-4">
            {/* Subtotal */}
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-bold text-navy text-xl">
                {formatPrice(String(getTotal()))}
              </span>
            </div>
            <p className="text-xs text-gray-400">
              Free UK delivery included • Tax calculated at checkout
            </p>

            {/* CTA */}
            <Link
              href="/checkout"
              onClick={closeCart}
              className="btn-primary w-full justify-center"
            >
              Proceed to Checkout
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/cart"
              onClick={closeCart}
              className="btn-outline w-full justify-center"
            >
              View Full Basket
            </Link>
          </div>
        )}
      </div>
    </>
  )
}
