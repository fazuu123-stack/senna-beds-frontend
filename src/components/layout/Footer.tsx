// components/layout/Footer.tsx
import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-navy text-white mt-24">
      {/* Trust Strip */}
      <div className="border-b border-white/10 py-8">
        <div className="max-w-8xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: '🚚', title: 'Free UK Delivery', sub: 'On all orders' },
            { icon: '🏭', title: 'Direct Manufacturer', sub: 'Best prices guaranteed' },
            { icon: '🛡️', title: '5-Year Warranty', sub: 'On all products' },
            { icon: '🇬🇧', title: 'Handmade in UK', sub: 'Premium craftsmanship' },
          ].map((b) => (
            <div key={b.title} className="flex flex-col items-center gap-1">
              <span className="text-2xl">{b.icon}</span>
              <p className="font-semibold text-sm">{b.title}</p>
              <p className="text-white/50 text-xs">{b.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-8xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <Image src="/logo.png" alt="Senna Beds" width={140} height={48} className="h-11 w-auto brightness-0 invert mb-5" />
          <p className="text-white/60 text-sm leading-relaxed mb-5">
            Quality beds and furniture, handmade in the UK and sold direct from our manufacturer. Saving you money without compromising on quality.
          </p>
          <div className="flex gap-3">
            <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold flex items-center justify-center transition-colors">
              <Facebook size={16} />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold flex items-center justify-center transition-colors">
              <Instagram size={16} />
            </a>
          </div>
        </div>

        {/* Products */}
        <div>
          <h3 className="font-serif text-lg mb-5 text-gold">Products</h3>
          <ul className="space-y-2.5">
            {[
              { label: 'Divan Beds', href: '/beds/divan-beds' },
              { label: 'Ottoman Beds', href: '/beds/ottoman-beds' },
              { label: 'Upholstered Beds', href: '/beds/upholstered-beds' },
              { label: 'Storage Boxes', href: '/furniture/storage-boxes' },
              { label: 'Headboards', href: '/furniture/headboards' },
              { label: 'Shop All', href: '/shop' },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/60 hover:text-white text-sm transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Information */}
        <div>
          <h3 className="font-serif text-lg mb-5 text-gold">Information</h3>
          <ul className="space-y-2.5">
            {[
              { label: 'About Us', href: '/about' },
              { label: 'Delivery Information', href: '/delivery' },
              { label: 'Returns Policy', href: '/returns' },
              { label: '0% Finance', href: '/finance' },
              { label: 'Fabric Swatches', href: '/swatches' },
              { label: 'Blog', href: '/blog' },
              { label: 'Privacy Policy', href: '/privacy' },
              { label: 'Terms & Conditions', href: '/terms' },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/60 hover:text-white text-sm transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-serif text-lg mb-5 text-gold">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex gap-3 text-white/60 text-sm">
              <Phone size={16} className="text-gold flex-shrink-0 mt-0.5" />
              <a href="tel:+441234567890" className="hover:text-white transition-colors">01234 567 890</a>
            </li>
            <li className="flex gap-3 text-white/60 text-sm">
              <Mail size={16} className="text-gold flex-shrink-0 mt-0.5" />
              <a href="mailto:info@sennabeds.co.uk" className="hover:text-white transition-colors">info@sennabeds.co.uk</a>
            </li>
            <li className="flex gap-3 text-white/60 text-sm">
              <MapPin size={16} className="text-gold flex-shrink-0 mt-0.5" />
              <span>United Kingdom</span>
            </li>
          </ul>
          <div className="mt-6 p-4 bg-white/5 border border-white/10">
            <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Opening Hours</p>
            <p className="text-sm text-white/70">Mon–Fri: 9am – 6pm</p>
            <p className="text-sm text-white/70">Sat: 10am – 4pm</p>
            <p className="text-sm text-white/50">Sun: Closed</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-5">
        <div className="max-w-8xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/40 text-xs">
          <p>© {new Date().getFullYear()} Senna Beds. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Secure payments by</span>
            <span className="text-white/60 font-semibold">Stripe</span>
            <span className="text-white/60 font-semibold">Klarna</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
