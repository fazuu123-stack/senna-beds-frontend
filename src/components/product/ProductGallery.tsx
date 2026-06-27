// components/product/ProductGallery.tsx
'use client'
import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'

interface Props {
  images: { id: number; src: string; alt: string }[]
  productName: string
}

export function ProductGallery({ images, productName }: Props) {
  const [active, setActive] = useState(0)
  const [zoomed, setZoomed] = useState(false)

  if (!images?.length) {
    return (
      <div className="aspect-square bg-cream-300 flex items-center justify-center">
        <span className="text-6xl opacity-30">🛏️</span>
      </div>
    )
  }

  const prev = () => setActive((i) => (i === 0 ? images.length - 1 : i - 1))
  const next = () => setActive((i) => (i === images.length - 1 ? 0 : i + 1))

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div className="relative aspect-square bg-cream-200 overflow-hidden group">
        <Image
          src={images[active].src}
          alt={images[active].alt || productName}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
        />

        {/* Zoom hint */}
        <button
          onClick={() => setZoomed(true)}
          className="absolute bottom-3 right-3 bg-white/90 p-2 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-navy hover:text-white"
        >
          <ZoomIn size={18} />
        </button>

        {/* Nav arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 p-2 hover:bg-navy hover:text-white transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 p-2 hover:bg-navy hover:text-white transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {/* Counter */}
        <div className="absolute bottom-3 left-3 bg-navy/70 text-white text-xs px-2 py-1">
          {active + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setActive(i)}
              className={`relative flex-shrink-0 w-16 h-16 overflow-hidden border-2 transition-all ${
                i === active ? 'border-navy' : 'border-cream-400 hover:border-navy/50'
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt || `${productName} ${i + 1}`}
                fill
                className="object-cover"
                sizes="64px"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {zoomed && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setZoomed(false)}
        >
          <div className="relative max-w-4xl max-h-full w-full h-full">
            <Image
              src={images[active].src}
              alt={images[active].alt || productName}
              fill
              className="object-contain"
            />
          </div>
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white text-2xl"
            onClick={() => setZoomed(false)}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  )
}
