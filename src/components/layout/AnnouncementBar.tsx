// components/layout/AnnouncementBar.tsx
'use client'
import { useState } from 'react'
import { X, Truck, Shield, Star } from 'lucide-react'

const messages = [
  '🚚 Free UK Delivery on All Orders',
  '⭐ 5-Year Manufacturer Warranty Included',
  '🏭 Direct From Manufacturer — Best Prices Guaranteed',
  '0% Finance Available on Orders Over £500',
]

export function AnnouncementBar() {
  const [current, setCurrent] = useState(0)
  const [closed, setClosed] = useState(false)

  if (closed) return null

  return (
    <div className="announcement-bar">
      <div className="max-w-8xl mx-auto px-4 flex items-center justify-between">
        <div className="flex-1" />
        <p className="flex-1 text-center text-xs sm:text-sm font-medium tracking-wide">
          {messages[current]}
        </p>
        <div className="flex-1 flex items-center justify-end gap-3">
          <div className="hidden sm:flex gap-1">
            {messages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  i === current ? 'bg-gold w-3' : 'bg-white/40'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => setClosed(true)}
            className="text-white/60 hover:text-white transition-colors p-1"
            aria-label="Close announcement"
          >
            <X size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
