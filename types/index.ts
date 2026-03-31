export interface Product {
  id: string
  name: string
  slug: string
  price: number
  originalPrice?: number
  image: string
  images: string[]
  category: ProductCategory
  tags: ProductTag[]
  description: string
  shortDescription: string
  careInstructions: CareInstructions
  petFriendly: boolean
  indoor: boolean
  stock: number
  featured: boolean
  isNew: boolean
  family: string
}

export interface CareInstructions {
  watering: string
  sunlight: string
  humidity: string
  temperature: string
  soil: string
  fertilizer: string
}

export type ProductCategory =
  | 'tropical'
  | 'succulent'
  | 'orchid'
  | 'fern'
  | 'flowering'
  | 'foliage'
  | 'cactus'
  | 'herb'

export type ProductTag =
  | 'pet-friendly'
  | 'indoor'
  | 'outdoor'
  | 'low-light'
  | 'air-purifying'
  | 'beginner-friendly'
  | 'rare'
  | 'new'

export interface CartItem {
  product: Product
  quantity: number
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  family?: string
  count?: number
  color?: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface FilterState {
  category: string | null
  tags: ProductTag[]
  minPrice: number | null
  maxPrice: number | null
  sortBy: SortOption
  petFriendly: boolean | null
  indoor: boolean | null
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc' | 'newest'

export interface CheckoutItem {
  productId: string
  name: string
  price: number
  quantity: number
  image: string
}

export interface CheckoutSessionResponse {
  url: string
  sessionId: string
}
