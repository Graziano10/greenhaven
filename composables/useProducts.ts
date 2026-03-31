import type { Product, Category, FilterState, SortOption } from '~/types'

// ---------------------------------------------------------------------------
// Mock product catalog — swap for a real API / CMS later
// ---------------------------------------------------------------------------
const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Monstera Deliciosa',
    slug: 'monstera-deliciosa',
    price: 34.99,
    originalPrice: 44.99,
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=800&q=80',
      'https://images.unsplash.com/photo-1545241047-6083a3684587?w=800&q=80',
    ],
    category: 'tropical',
    tags: ['indoor', 'air-purifying', 'beginner-friendly'],
    description:
      'The Monstera Deliciosa, also known as the Swiss Cheese Plant, is one of the most iconic houseplants. Native to the tropical rainforests of Southern Mexico and Panama, it features dramatic split leaves that create a stunning visual statement in any interior.',
    shortDescription: 'Iconic split-leaf tropical beauty. Low maintenance, high impact.',
    careInstructions: {
      watering: 'Water every 1–2 weeks, allowing soil to dry out between waterings.',
      sunlight: 'Bright, indirect light. Avoid direct afternoon sun.',
      humidity: 'Prefers 60–80% humidity. Mist leaves occasionally.',
      temperature: '65–85°F (18–30°C). Avoid cold drafts.',
      soil: 'Well-draining potting mix with perlite.',
      fertilizer: 'Feed monthly during spring and summer.',
    },
    petFriendly: false,
    indoor: true,
    stock: 24,
    featured: true,
    isNew: false,
    family: 'Araceae',
  },
  {
    id: '2',
    name: 'Peperomia Plants',
    slug: 'peperomia-plants',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1511268559489-34b624fbfcf5?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1511268559489-34b624fbfcf5?w=800&q=80',
      'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=800&q=80',
    ],
    category: 'foliage',
    tags: ['indoor', 'pet-friendly', 'beginner-friendly', 'new'],
    description:
      'Peperomia is a diverse genus with over 1,000 species, offering an incredible range of leaf shapes, textures, and colors. These compact, easy-care plants are perfect for small spaces, desks, and shelves.',
    shortDescription: 'Moist but well-drained. Perfect for small spaces.',
    careInstructions: {
      watering: 'Water every 7–10 days. Allow top inch of soil to dry.',
      sunlight: 'Medium to bright indirect light.',
      humidity: 'Tolerates average household humidity.',
      temperature: '65–80°F (18–27°C).',
      soil: 'Well-draining cactus or succulent mix.',
      fertilizer: 'Feed every 4–6 weeks in growing season.',
    },
    petFriendly: true,
    indoor: true,
    stock: 45,
    featured: true,
    isNew: true,
    family: 'Piperaceae',
  },
  {
    id: '3',
    name: 'Fiddle-Leaf Fig',
    slug: 'fiddle-leaf-fig',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    ],
    category: 'tropical',
    tags: ['indoor', 'air-purifying'],
    description:
      'The Fiddle-Leaf Fig is a striking statement plant with large, violin-shaped leaves. It has become a design icon in modern interiors, adding architectural beauty to any space.',
    shortDescription: 'Medium moisture, well-draining. Architectural statement plant.',
    careInstructions: {
      watering: 'Water every 7–10 days. Consistent moisture is key.',
      sunlight: 'Bright, indirect light. Rotate quarterly.',
      humidity: 'Above 30% humidity. Mist occasionally.',
      temperature: '60–80°F (16–27°C). Avoid temperature fluctuations.',
      soil: 'Fast-draining potting mix.',
      fertilizer: 'Feed monthly during spring and summer.',
    },
    petFriendly: false,
    indoor: true,
    stock: 12,
    featured: true,
    isNew: true,
    family: 'Moraceae',
  },
  {
    id: '4',
    name: 'Calathea Orbifolia',
    slug: 'calathea-orbifolia',
    price: 42.99,
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=800&q=80',
    ],
    category: 'foliage',
    tags: ['indoor', 'pet-friendly', 'low-light', 'new'],
    description:
      'Calathea Orbifolia is celebrated for its large, round leaves with elegant silver-green stripes. It moves its leaves throughout the day, a phenomenon called nyctinasty — truly a living piece of art.',
    shortDescription: 'Moist but well-drained. Pet-safe and low-light tolerant.',
    careInstructions: {
      watering: 'Water every 5–7 days. Keep soil evenly moist.',
      sunlight: 'Low to medium indirect light.',
      humidity: 'High humidity (60%+). Use a humidifier or pebble tray.',
      temperature: '65–85°F (18–30°C). Avoid cold drafts.',
      soil: 'Well-draining, moisture-retentive mix.',
      fertilizer: 'Feed monthly during growing season.',
    },
    petFriendly: true,
    indoor: true,
    stock: 18,
    featured: true,
    isNew: true,
    family: 'Marantaceae',
  },
  {
    id: '5',
    name: 'Echeveria Succulent',
    slug: 'echeveria-succulent',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=800&q=80',
    ],
    category: 'succulent',
    tags: ['indoor', 'outdoor', 'pet-friendly', 'beginner-friendly'],
    description:
      'Echeveria are rosette-forming succulents native to semi-arid regions of Central America. Their jewel-toned, architectural rosettes make them one of the most sought-after succulent genera.',
    shortDescription: 'Drought-tolerant rosette. Perfect for sunny windowsills.',
    careInstructions: {
      watering: 'Water every 2–3 weeks. Allow to dry completely.',
      sunlight: 'Full sun to bright indirect light.',
      humidity: 'Low to average household humidity.',
      temperature: '65–80°F (18–27°C).',
      soil: 'Cactus or succulent mix with coarse sand.',
      fertilizer: 'Feed monthly during spring and summer.',
    },
    petFriendly: true,
    indoor: true,
    stock: 60,
    featured: false,
    isNew: false,
    family: 'Crassulaceae',
  },
  {
    id: '6',
    name: 'Phalaenopsis Orchid',
    slug: 'phalaenopsis-orchid',
    price: 28.99,
    originalPrice: 35.99,
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=80',
    ],
    category: 'orchid',
    tags: ['indoor', 'air-purifying'],
    description:
      'Phalaenopsis, the moth orchid, is the most popular orchid worldwide. With blooms lasting up to 3 months and the ability to rebloom with proper care, these elegant flowers are a spectacular long-lasting gift.',
    shortDescription: 'Elegant blooms lasting up to 3 months. Reblooms with care.',
    careInstructions: {
      watering: 'Water every 7 days. Never let sit in standing water.',
      sunlight: 'Bright, indirect light. East or west window.',
      humidity: '50–70% humidity ideal.',
      temperature: '65–85°F (18–30°C). Needs 10°F night drop to rebloom.',
      soil: 'Orchid bark mix. Repot every 1–2 years.',
      fertilizer: 'Feed with orchid fertilizer every 2 weeks when blooming.',
    },
    petFriendly: false,
    indoor: true,
    stock: 30,
    featured: true,
    isNew: false,
    family: 'Orchidaceae',
  },
  {
    id: '7',
    name: 'Philodendron Brasil',
    slug: 'philodendron-brasil',
    price: 22.99,
    image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1545241047-6083a3684587?w=800&q=80',
    ],
    category: 'tropical',
    tags: ['indoor', 'air-purifying', 'beginner-friendly'],
    description:
      'Philodendron Brasil is a vibrant trailing plant with heart-shaped leaves variegated in shades of green and yellow. Fast-growing and forgiving, it thrives in hanging baskets or trained up a pole.',
    shortDescription: 'Fast-growing variegated trailer. Incredibly easy care.',
    careInstructions: {
      watering: 'Water when top 50% of soil is dry.',
      sunlight: 'Medium to bright indirect light.',
      humidity: 'Tolerates average household humidity.',
      temperature: '65–85°F (18–30°C).',
      soil: 'Standard well-draining potting mix.',
      fertilizer: 'Feed monthly during spring and summer.',
    },
    petFriendly: false,
    indoor: true,
    stock: 35,
    featured: false,
    isNew: false,
    family: 'Araceae',
  },
  {
    id: '8',
    name: 'Snake Plant',
    slug: 'snake-plant',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80',
    ],
    category: 'foliage',
    tags: ['indoor', 'air-purifying', 'low-light', 'beginner-friendly'],
    description:
      'Sansevieria, the Snake Plant or Mother-in-Law\'s Tongue, is virtually indestructible. One of NASA\'s top air-purifying plants, it converts CO₂ to oxygen at night, making it perfect for bedrooms.',
    shortDescription: 'Virtually indestructible. Top air-purifier for bedrooms.',
    careInstructions: {
      watering: 'Water every 2–4 weeks. Allow to dry completely.',
      sunlight: 'Any light condition — low light to bright indirect.',
      humidity: 'Tolerates very low humidity.',
      temperature: '60–80°F (16–27°C).',
      soil: 'Well-draining cactus or succulent mix.',
      fertilizer: 'Feed 1–2 times per year in spring.',
    },
    petFriendly: false,
    indoor: true,
    stock: 50,
    featured: false,
    isNew: false,
    family: 'Asparagaceae',
  },
  {
    id: '9',
    name: 'Peace Lily',
    slug: 'peace-lily',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1616690710400-a16d146927c5?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1616690710400-a16d146927c5?w=800&q=80',
    ],
    category: 'flowering',
    tags: ['indoor', 'air-purifying', 'low-light'],
    description:
      'The Peace Lily is one of the few flowering plants that thrives in low-light conditions. Its elegant white spathes and glossy dark leaves bring both beauty and excellent air-purifying benefits.',
    shortDescription: 'Elegant white blooms in low light. Outstanding air purifier.',
    careInstructions: {
      watering: 'Water when top inch is dry. Will dramatically wilt when thirsty.',
      sunlight: 'Low to medium indirect light.',
      humidity: 'Prefers higher humidity.',
      temperature: '65–80°F (18–27°C).',
      soil: 'Standard well-draining potting mix.',
      fertilizer: 'Feed every 6 weeks during spring and summer.',
    },
    petFriendly: false,
    indoor: true,
    stock: 40,
    featured: false,
    isNew: false,
    family: 'Araceae',
  },
  {
    id: '10',
    name: 'Boston Fern',
    slug: 'boston-fern',
    price: 16.99,
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&q=80',
    ],
    category: 'fern',
    tags: ['indoor', 'outdoor', 'pet-friendly', 'air-purifying'],
    description:
      'Boston Ferns are lush, cascading beauties with arching fronds of deep green. They\'re natural air humidifiers and purifiers, perfect for bathrooms or any humid space.',
    shortDescription: 'Lush cascading fronds. Natural air humidifier.',
    careInstructions: {
      watering: 'Keep soil evenly moist. Never let dry completely.',
      sunlight: 'Bright, indirect light.',
      humidity: 'High humidity essential (above 50%).',
      temperature: '60–75°F (16–24°C).',
      soil: 'Rich, moisture-retentive potting mix.',
      fertilizer: 'Feed monthly during growing season.',
    },
    petFriendly: true,
    indoor: true,
    stock: 22,
    featured: false,
    isNew: false,
    family: 'Nephrolepidaceae',
  },
  {
    id: '11',
    name: 'Aloe Vera',
    slug: 'aloe-vera',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1567748157439-651aca2ff064?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1567748157439-651aca2ff064?w=800&q=80',
    ],
    category: 'succulent',
    tags: ['indoor', 'outdoor', 'beginner-friendly', 'air-purifying'],
    description:
      'Aloe Vera is a medicinal succulent with thick, fleshy leaves containing a soothing gel used for centuries to treat burns and skin conditions. An essential plant for every home.',
    shortDescription: 'Medicinal succulent with healing gel. Essential for every home.',
    careInstructions: {
      watering: 'Water every 2–3 weeks. Allow to dry completely.',
      sunlight: 'Bright, direct or indirect light.',
      humidity: 'Tolerates low humidity.',
      temperature: '55–80°F (13–27°C).',
      soil: 'Cactus or succulent mix.',
      fertilizer: 'Feed once in spring with diluted fertilizer.',
    },
    petFriendly: false,
    indoor: true,
    stock: 55,
    featured: false,
    isNew: false,
    family: 'Asphodelaceae',
  },
  {
    id: '12',
    name: 'Pothos Golden',
    slug: 'pothos-golden',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=800&q=80',
    ],
    category: 'tropical',
    tags: ['indoor', 'air-purifying', 'low-light', 'beginner-friendly'],
    description:
      'Golden Pothos is the quintessential beginner plant — nearly impossible to kill and incredibly rewarding. Its trailing vines with golden-yellow variegated leaves cascade beautifully from shelves and hanging baskets.',
    shortDescription: 'Nearly impossible to kill. Trails beautifully from any shelf.',
    careInstructions: {
      watering: 'Water when top 50% of soil is dry.',
      sunlight: 'Any light from low to bright indirect.',
      humidity: 'Tolerates any household humidity.',
      temperature: '65–85°F (18–30°C).',
      soil: 'Standard potting mix.',
      fertilizer: 'Feed monthly during spring and summer.',
    },
    petFriendly: false,
    indoor: true,
    stock: 70,
    featured: false,
    isNew: false,
    family: 'Araceae',
  },
]

// ---------------------------------------------------------------------------
// Categories
// ---------------------------------------------------------------------------
export const CATEGORIES: Category[] = [
  {
    id: 'pet-friendly',
    name: 'Pet Friendly Plants',
    slug: 'pet-friendly',
    description:
      'There are many houseplants options for your home that are nontoxic. These plants will add life to your home while keeping your kids and pets safe.',
    image: 'https://images.unsplash.com/photo-1511268559489-34b624fbfcf5?w=600&q=80',
    family: 'Piperaceae',
    count: 4,
    color: '#1a4a3a',
  },
  {
    id: 'orchids',
    name: 'Orchids',
    slug: 'orchids',
    description:
      'Orchids are easily everyones favorite flowering plant. Find new orchids, and orchid success items in this collection.',
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&q=80',
    family: 'Araceae',
    count: 1,
    color: '#2d5a3d',
  },
  {
    id: 'succulents',
    name: 'Succulents',
    slug: 'succulents',
    description:
      'All succulents are cacti, but not all cacti are succulents. Both make low maintenance houseplants.',
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&q=80',
    family: 'Moraceae',
    count: 2,
    color: '#1e3a2f',
  },
  {
    id: 'philodendron',
    name: 'Philodendron',
    slug: 'philodendron',
    description:
      'Philodendron comes in a variety of leaf shapes and colors, making it a great plant to complement your home decor while also being low maintenance.',
    image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=600&q=80',
    count: 2,
    color: '#0f2f2f',
  },
  {
    id: 'calathea',
    name: 'Calathea',
    slug: 'calathea',
    description:
      'Calathea plants are known for their stunning, intricate leaf patterns and their unique movement — leaves open during the day and close at night.',
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=600&q=80',
    count: 1,
    color: '#1a3d2b',
  },
  {
    id: 'air-purifying',
    name: 'Air Purifying',
    slug: 'air-purifying',
    description:
      'These plants are NASA-certified air purifiers that remove toxins and improve indoor air quality while beautifying your space.',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
    count: 6,
    color: '#2d4a3e',
  },
  {
    id: 'low-light',
    name: 'Low Light Tolerant',
    slug: 'low-light',
    description:
      'Perfect for north-facing rooms, offices, or any space without direct natural light. These plants thrive in shadier conditions.',
    image: 'https://images.unsplash.com/photo-1616690710400-a16d146927c5?w=600&q=80',
    count: 4,
    color: '#1f3d35',
  },
]

// ---------------------------------------------------------------------------
// Composable
// ---------------------------------------------------------------------------
export function useProducts() {
  const products = readonly(ref<Product[]>(PRODUCTS))

  function getProductById(id: string): Product | undefined {
    return PRODUCTS.find((p) => p.id === id)
  }

  function getProductBySlug(slug: string): Product | undefined {
    return PRODUCTS.find((p) => p.slug === slug)
  }

  function getFeaturedProducts(): Product[] {
    return PRODUCTS.filter((p) => p.featured)
  }

  function getNewProducts(): Product[] {
    return PRODUCTS.filter((p) => p.isNew)
  }

  function filterProducts(filters: Partial<FilterState>): Product[] {
    let result = [...PRODUCTS]

    if (filters.category) {
      result = result.filter((p) => p.category === filters.category)
    }

    if (filters.tags && filters.tags.length > 0) {
      result = result.filter((p) =>
        filters.tags!.every((tag) => p.tags.includes(tag)),
      )
    }

    if (filters.petFriendly !== null && filters.petFriendly !== undefined) {
      result = result.filter((p) => p.petFriendly === filters.petFriendly)
    }

    if (filters.indoor !== null && filters.indoor !== undefined) {
      result = result.filter((p) => p.indoor === filters.indoor)
    }

    if (filters.minPrice !== null && filters.minPrice !== undefined) {
      result = result.filter((p) => p.price >= filters.minPrice!)
    }

    if (filters.maxPrice !== null && filters.maxPrice !== undefined) {
      result = result.filter((p) => p.price <= filters.maxPrice!)
    }

    // Sorting
    switch (filters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
        break
      case 'featured':
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    return result
  }

  return {
    products,
    getProductById,
    getProductBySlug,
    getFeaturedProducts,
    getNewProducts,
    filterProducts,
  }
}
