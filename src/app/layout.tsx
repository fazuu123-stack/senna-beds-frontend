// app/layout.tsx
import type { Metadata } from 'next'
import '@/styles/globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { CartDrawer } from '@/components/cart/CartDrawer'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: {
    default: 'Senna Beds | Quality Beds Direct from Manufacturer | UK',
    template: '%s | Senna Beds',
  },
  description:
    'Senna Beds — premium divan beds, ottoman storage beds and upholstered beds. Handmade in the UK, direct from manufacturer. Free UK delivery. 5-year warranty.',
  keywords: [
    'divan beds UK',
    'ottoman storage beds',
    'upholstered beds',
    'beds direct from manufacturer',
    'senna beds',
    'cheap divan beds',
    'bed frames UK',
  ],
  openGraph: {
    title: 'Senna Beds | Quality Beds Direct from Manufacturer',
    description: 'Premium handmade beds. Direct from manufacturer. Free UK delivery.',
    url: 'https://sennabeds.co.uk',
    siteName: 'Senna Beds',
    locale: 'en_GB',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://sennabeds.co.uk',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1B2D4F',
              color: '#fff',
              borderRadius: '0',
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
            },
          }}
        />
        <AnnouncementBar />
        <Header />
        <CartDrawer />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
