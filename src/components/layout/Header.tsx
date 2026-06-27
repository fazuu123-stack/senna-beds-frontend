// components/layout/Header.tsx
'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ShoppingBag, Phone, Menu, X, Search, ChevronDown } from 'lucide-react'
import { useCart } from '@/lib/store'

const nav = [
  {
    label: 'Beds',
    href: '/beds',
    children: [
      {
        label: 'Divan Beds',
        href: '/beds/divan-beds',
        desc: 'Classic comfort with storage options',
      },
      {
        label: 'Ottoman Beds',
        href: '/beds/ottoman-beds',
        desc: 'Gas-lift hidden storage beds',
      },
      {
        label: 'Upholstered Beds',
        href: '/beds/upholstered-beds',
        desc: 'Wingback, Chesterfield & more',
      },
    ],
  },
  {
    label: 'Furniture',
    href: '/furniture',
    children: [
      {
        label: 'Storage Boxes',
        href: '/furniture/storage-boxes',
        desc: 'Ottoman blanket boxes',
      },
      {
        label: 'Headboards',
        href: '/furniture/headboards',
        desc: 'Upholstered statement headboards',
      },
    ],
  },
  { label: 'About Us', href: '/about' },
  { label: 'Delivery', href: '/delivery' },
  { label: 'Contact', href: '/contact' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const { getCount, openCart } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-white transition-shadow duration-300 ${
          scrolled ? 'shadow-md' : 'shadow-sm'
        }`}
      >
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/logo.png"
                alt="Senna Beds"
                width={160}
                height={56}
                priority
                className="h-12 w-auto"
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {nav.map((item) =>
                item.children ? (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(item.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button className="nav-link flex items-center gap-1 py-6">
                      {item.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${
                          activeDropdown === item.label ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {activeDropdown === item.label && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-64 bg-white border border-cream-400 shadow-card-hover py-2 z-50">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block px-5 py-3 hover:bg-cream group"
                          >
                            <div className="text-sm font-semibold text-navy group-hover:text-gold transition-colors">
                              {child.label}
                            </div>
                            <div className="text-xs text-gray-500 mt-0.5">
                              {child.desc}
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link key={item.label} href={item.href!} className="nav-link py-6">
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <a
                href="tel:+441234567890"
                className="hidden md:flex items-center gap-2 text-navy hover:text-gold transition-colors text-sm font-medium"
              >
                <Phone size={16} />
                <span className="hidden xl:inline">01234 567 890</span>
              </a>

              <button
                aria-label="Search"
                className="p-2 text-navy hover:text-gold transition-colors"
              >
                <Search size={20} />
              </button>

              <button
                onClick={openCart}
                className="relative p-2 text-navy hover:text-gold transition-colors"
                aria-label="Shopping cart"
              >
                <ShoppingBag size={22} />
                {getCount() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {getCount()}
                  </span>
                )}
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 text-navy"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-white overflow-y-auto">
          <div className="flex items-center justify-between h-18 px-4 border-b border-cream-400">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              <Image src="/logo.png" alt="Senna Beds" width={140} height={48} className="h-11 w-auto" />
            </Link>
            <button onClick={() => setMobileOpen(false)} className="p-2 text-navy">
              <X size={24} />
            </button>
          </div>
          <nav className="px-6 py-8 space-y-6">
            {nav.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href || '#'}
                  className="text-xl font-serif text-navy block mb-2"
                  onClick={() => !item.children && setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="pl-4 space-y-2 border-l-2 border-gold/30">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block text-sm text-gray-600 hover:text-navy py-1"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 border-t border-cream-400">
              <a
                href="tel:+441234567890"
                className="flex items-center gap-2 text-navy font-medium"
              >
                <Phone size={18} />
                01234 567 890
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
