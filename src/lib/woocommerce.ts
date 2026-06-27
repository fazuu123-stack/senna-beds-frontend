// lib/woocommerce.ts
// WooCommerce REST API v3 client for Senna Beds

const WC_URL = process.env.NEXT_PUBLIC_WC_URL || 'https://sennabeds.co.uk'
const CK = process.env.WC_CONSUMER_KEY!
const CS = process.env.WC_CONSUMER_SECRET!

function getAuthHeader() {
  const credentials = Buffer.from(`${CK}:${CS}`).toString('base64')
  return { Authorization: `Basic ${credentials}` }
}

async function wcFetch(endpoint: string, options: RequestInit = {}) {
  const url = `${WC_URL}/wp-json/wc/v3${endpoint}`
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
      ...options.headers,
    },
    next: { revalidate: 60 }, // ISR: revalidate every 60s
  })
  if (!res.ok) {
    throw new Error(`WooCommerce API error: ${res.status} ${res.statusText}`)
  }
  return res.json()
}

// ─── TYPES ───────────────────────────────────────────────────────────────────

export interface WCProduct {
  id: number
  name: string
  slug: string
  permalink: string
  type: string
  status: string
  description: string
  short_description: string
  price: string
  regular_price: string
  sale_price: string
  on_sale: boolean
  stock_status: string
  categories: { id: number; name: string; slug: string }[]
  tags: { id: number; name: string; slug: string }[]
  images: { id: number; src: string; alt: string }[]
  attributes: {
    id: number
    name: string
    options: string[]
    variation: boolean
  }[]
  variations: number[]
  meta_data: { key: string; value: string }[]
}

export interface WCVariation {
  id: number
  price: string
  regular_price: string
  sale_price: string
  stock_status: string
  attributes: { id: number; name: string; option: string }[]
  image: { id: number; src: string; alt: string } | null
}

export interface WCCategory {
  id: number
  name: string
  slug: string
  parent: number
  description: string
  image: { src: string; alt: string } | null
  count: number
}

export interface WCOrder {
  id: number
  status: string
  total: string
  billing: Record<string, string>
  shipping: Record<string, string>
  line_items: {
    id: number
    name: string
    product_id: number
    quantity: number
    total: string
    image: { src: string } | null
  }[]
}

// ─── PRODUCTS ────────────────────────────────────────────────────────────────

export async function getProducts(params: {
  category?: string | number
  per_page?: number
  page?: number
  orderby?: string
  order?: 'asc' | 'desc'
  on_sale?: boolean
  search?: string
} = {}) {
  const query = new URLSearchParams()
  if (params.category) query.set('category', String(params.category))
  if (params.per_page) query.set('per_page', String(params.per_page))
  if (params.page) query.set('page', String(params.page))
  if (params.orderby) query.set('orderby', params.orderby)
  if (params.order) query.set('order', params.order)
  if (params.on_sale) query.set('on_sale', 'true')
  if (params.search) query.set('search', params.search)
  query.set('status', 'publish')

  return wcFetch(`/products?${query}`) as Promise<WCProduct[]>
}

export async function getProduct(slug: string): Promise<WCProduct> {
  const products = await wcFetch(`/products?slug=${slug}`) as WCProduct[]
  if (!products.length) throw new Error(`Product not found: ${slug}`)
  return products[0]
}

export async function getProductById(id: number): Promise<WCProduct> {
  return wcFetch(`/products/${id}`) as Promise<WCProduct>
}

export async function getProductVariations(productId: number): Promise<WCVariation[]> {
  return wcFetch(`/products/${productId}/variations?per_page=100`) as Promise<WCVariation[]>
}

export async function getFeaturedProducts(limit = 8): Promise<WCProduct[]> {
  return wcFetch(`/products?featured=true&per_page=${limit}&status=publish`) as Promise<WCProduct[]>
}

// ─── CATEGORIES ──────────────────────────────────────────────────────────────

export async function getCategories(): Promise<WCCategory[]> {
  return wcFetch('/products/categories?per_page=100&hide_empty=true') as Promise<WCCategory[]>
}

export async function getCategoryBySlug(slug: string): Promise<WCCategory> {
  const cats = await wcFetch(`/products/categories?slug=${slug}`) as WCCategory[]
  if (!cats.length) throw new Error(`Category not found: ${slug}`)
  return cats[0]
}

// ─── ORDERS ──────────────────────────────────────────────────────────────────

export async function createOrder(orderData: Record<string, unknown>): Promise<WCOrder> {
  return wcFetch('/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  }) as Promise<WCOrder>
}

export async function getOrder(orderId: number): Promise<WCOrder> {
  return wcFetch(`/orders/${orderId}`) as Promise<WCOrder>
}

// ─── HELPERS ─────────────────────────────────────────────────────────────────

export function formatPrice(price: string): string {
  const num = parseFloat(price)
  if (isNaN(num)) return '£0.00'
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format(num)
}

export function getDiscountPercent(regular: string, sale: string): number {
  const r = parseFloat(regular)
  const s = parseFloat(sale)
  if (!r || !s) return 0
  return Math.round(((r - s) / r) * 100)
}

// Senna Beds category map (matches WooCommerce slugs you'll create)
export const CATEGORY_MAP = {
  'divan-beds': {
    label: 'Divan Beds',
    description: 'Classic comfort with superior support. Our divan beds come with optional storage drawers and a wide range of fabric choices.',
    hero: '/images/category-divan.jpg',
  },
  'ottoman-beds': {
    label: 'Ottoman Beds',
    description: 'Maximise your storage with our gas-lift ottoman beds. Lift the base to reveal a large hidden storage compartment.',
    hero: '/images/category-ottoman.jpg',
  },
  'upholstered-beds': {
    label: 'Upholstered Beds',
    description: 'Statement beds with luxurious upholstery, crafted by hand in the UK. From wingbacks to chesterfields.',
    hero: '/images/category-upholstered.jpg',
  },
  'storage-boxes': {
    label: 'Storage Boxes',
    description: 'Beautiful ottoman storage boxes, perfect for blankets, cushions and bedroom essentials.',
    hero: '/images/category-storage.jpg',
  },
  'headboards': {
    label: 'Headboards',
    description: 'Upgrade any bed with a statement headboard. Available in all sizes and fabrics.',
    hero: '/images/category-headboards.jpg',
  },
} as const
