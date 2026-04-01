export type BlogCategory = 'care-guide' | 'beginners' | 'styling' | 'news' | 'seasonal'

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  image: string
  category: BlogCategory
  categoryLabel: string
  author: Author
  publishedAt: string
  readTime: string
  featured: boolean
  tags: string[]
}

export interface Author {
  name: string
  role: string
  avatar: string
}

// ---------------------------------------------------------------------------
// Mock blog data
// ---------------------------------------------------------------------------
const AUTHORS: Record<string, Author> = {
  elena: {
    name: 'Elena Voss',
    role: 'Head Horticulturist',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80',
  },
  james: {
    name: 'James Park',
    role: 'Plant Stylist',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80',
  },
  amara: {
    name: 'Amara Diallo',
    role: 'Care Specialist',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80',
  },
}

const POSTS: BlogPost[] = [
  {
    id: '1',
    slug: 'how-to-water-indoor-plants',
    title: 'How to water your indoor plants (without over-doing it)',
    excerpt: 'Overwatering is the #1 plant killer. Learn the finger test, pot drainage tricks, and how to read your plant\'s signals before it\'s too late.',
    content: `
Overwatering is responsible for more houseplant deaths than any other cause. The signs are subtle at first — slightly yellow leaves, a faint musty smell from the soil, stems that feel soft at the base — and by the time most people notice, root rot has already set in.

## The Golden Rule: Less is More

Most indoor plants originate from tropical or semi-arid environments where rain is followed by dry periods. This cycle of wet and dry is essential for healthy root development. When we water too frequently, roots sit in constantly damp soil, lose access to oxygen, and begin to decay.

## The Finger Test

Before watering any plant, push your index finger 1–2 inches into the soil. If it feels moist, wait. If it feels dry, it's time to water. For succulents and cacti, wait until the soil is bone-dry at least 2 inches deep.

## Know Your Plant's Needs

Different plants have different water requirements:

- **Tropical plants** (Monstera, Pothos, Philodendron): Water when the top 1–2 inches of soil are dry
- **Succulents & Cacti**: Water every 2–3 weeks in summer, once a month in winter
- **Ferns & Calathea**: Keep soil consistently moist but never waterlogged
- **Orchids**: Water once a week, letting water run through the bark

## Drainage is Everything

Never let a plant sit in standing water. Always ensure your pot has drainage holes, and empty the saucer 30 minutes after watering. Terracotta pots are ideal for plants prone to overwatering — they allow excess moisture to evaporate through the walls.

## Seasonal Adjustments

Plants need far less water in winter when growth slows. Reduce watering frequency by about 50% from October to February. Increase again as days lengthen in spring.

## Signs of Overwatering

- Yellow leaves (especially lower ones)
- Wilting despite moist soil
- Brown, mushy stems at the base
- Fungus gnats (they love wet soil)

## Signs of Underwatering

- Crispy brown leaf tips
- Soil pulling away from the pot edges
- Leaves curling inward
- Very light pot weight

With a little attention, you'll develop an intuitive sense for when your plants are thirsty. Trust the soil, not the calendar.
    `,
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=80',
    category: 'care-guide',
    categoryLabel: 'Care Guide',
    author: AUTHORS.elena,
    publishedAt: '2024-03-15',
    readTime: '4 min read',
    featured: true,
    tags: ['watering', 'overwatering', 'care tips', 'root rot'],
  },
  {
    id: '2',
    slug: '10-plants-you-cannot-kill',
    title: '10 plants you literally cannot kill — even if you tried',
    excerpt: 'New to the plant world? These ten forgiving species will thrive on neglect and still make your space look amazing.',
    content: `
We've all been there — excited about a new plant, giving it too much love, and watching it slowly decline. The truth is, some plants are so tough they almost want to be ignored.

Here are 10 plants that will forgive almost any mistake:

## 1. Pothos (Epipremnum aureum)

The ultimate beginner plant. Pothos thrives in any light condition from low to bright indirect, tolerates irregular watering, and will bounce back from even severe neglect. It trails beautifully from shelves and propagates in water with ease.

## 2. Snake Plant (Sansevieria)

NASA's top air-purifying plant. The Snake Plant can go weeks without water, tolerates low light, and actually prefers to be slightly neglected. The only way to kill it is to overwater it.

## 3. ZZ Plant (Zamioculcas zamiifolia)

The ZZ plant stores water in its rhizomes, making it extraordinarily drought-tolerant. It's one of the few plants that looks perfect in a dark corner. Water it once a month and forget about it.

## 4. Spider Plant (Chlorophytum comosum)

Fast-growing, pet-friendly, and nearly indestructible. Spider plants produce adorable "spiderettes" that you can propagate and give to friends. They adapt to virtually any household condition.

## 5. Aloe Vera

Both beautiful and useful — the gel inside is a natural remedy for burns and skin irritation. Aloe loves bright light, barely needs water, and will forgive months of neglect.

## 6. Rubber Plant (Ficus elastica)

A stunning statement plant with large, glossy burgundy or green leaves. The Rubber Plant tolerates lower light than most large-leaf tropicals and only needs watering every 1–2 weeks.

## 7. Peace Lily (Spathiphyllum)

One of the few flowering plants that genuinely thrives in low light. The Peace Lily will dramatically droop when thirsty, but bounces back within hours of watering — making it an excellent communicator.

## 8. Chinese Evergreen (Aglaonema)

Available in a stunning range of colours from deep green to pink and red. Chinese Evergreens tolerate low light, irregular watering, and low humidity — perfect for offices and poorly-lit rooms.

## 9. Cast Iron Plant (Aspidistra elatior)

Lives up to its name. This slow-growing beauty can survive cold, heat, dust, drought, and near darkness. It's the most tolerant houseplant on the planet.

## 10. Cacti

Cacti are essentially living sculptures that ask almost nothing of you. Weekly watering in summer, monthly in winter, bright light — that's all.

Start with any one of these, build your confidence, then branch out to more demanding species.
    `,
    image: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=900&q=80',
    category: 'beginners',
    categoryLabel: 'Beginners',
    author: AUTHORS.amara,
    publishedAt: '2024-02-28',
    readTime: '6 min read',
    featured: false,
    tags: ['beginners', 'easy plants', 'low maintenance', 'unkillable'],
  },
  {
    id: '3',
    slug: 'style-plants-small-apartment',
    title: 'How to style plants in a small apartment',
    excerpt: 'Vertical shelves, trailing vines and mini terrariums — five proven layout strategies that work in any tiny space.',
    content: `
Limited square footage doesn't mean limited greenery. The secret is thinking vertically, layering scales, and choosing the right plants for each micro-environment in your home.

## 1. Go Vertical with Floating Shelves

A column of floating shelves on a blank wall creates an instant plant gallery. Mix heights and textures — a tall Snake Plant at floor level, medium-sized plants on lower shelves, and trailing Pothos or String of Pearls cascading down from the top.

## 2. Use Your Windows Wisely

A south- or east-facing window ledge can hold 3–4 small plants. Succulents, cacti, herbs, and small Orchids all thrive here. Use a long, narrow trough planter to maximise the ledge.

## 3. Hang Them

Macramé hangers and ceiling hooks let you add plants without using any surface space at all. Hanging Pothos, Spider Plants, and Boston Ferns create a lush, jungle-like canopy that completely transforms a room.

## 4. Style a Plant Corner

Choose one corner and make it a dedicated botanical moment. A large Fiddle-Leaf Fig or Monstera as the centrepiece, surrounded by smaller plants at varying heights, instantly becomes a focal point.

## 5. Terrariums as Micro-Landscapes

Glass terrariums let you grow an entire miniature ecosystem in the space of a bedside table. They're self-watering, humidity-retaining, and endlessly customisable with mosses, pebbles, and miniature plants.

## Choosing the Right Plant for Each Space

- **Bathroom**: Ferns, Orchids, Spider Plants (love humidity)
- **Bedroom**: Snake Plant, Peace Lily, ZZ Plant (low light, air-purifying)
- **Kitchen windowsill**: Herbs, succulents, Aloe Vera
- **Dark corridor**: Cast Iron Plant, ZZ Plant, Chinese Evergreen
- **Living room**: Statement plants like Monstera, Fiddle-Leaf Fig, Bird of Paradise

Less really is more when space is limited. One well-chosen, well-styled statement plant beats fifteen neglected ones.
    `,
    image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=900&q=80',
    category: 'styling',
    categoryLabel: 'Styling',
    author: AUTHORS.james,
    publishedAt: '2024-02-10',
    readTime: '5 min read',
    featured: false,
    tags: ['styling', 'interior design', 'small spaces', 'decoration'],
  },
  {
    id: '4',
    slug: 'spring-plant-care-checklist',
    title: 'The complete spring plant care checklist',
    excerpt: 'Spring is the most important season for your plants. Here\'s everything you need to do in March and April to set them up for a spectacular growing season.',
    content: `
Spring is when your plants wake up. After months of slow winter growth, rising temperatures and longer days trigger a flush of new energy. This is the moment to act — repot, fertilise, propagate, and prune.

## March: Wake Up Your Plants

**Resume watering**: Gradually increase watering frequency as days lengthen. Don't jump straight to summer schedule — ease in gently over 2–3 weeks.

**First feed of the year**: Apply a balanced liquid fertiliser diluted to half strength. This gentle start avoids shocking roots that have been dormant.

**Check for pests**: Winter heating dries the air and creates ideal conditions for spider mites and scale insects. Inspect all plants carefully and treat immediately if found.

## April: Growth & Propagation

**Repotting**: If you see roots growing through drainage holes or circling the surface, it's time to move up one pot size. Spring is the best time — plants recover quickly.

**Propagation**: Take stem cuttings of Pothos, Philodendron, Monstera, and Rubber Plants. Root them in water or moist perlite for new plants to gift or expand your collection.

**Prune leggy growth**: Cut back any long, sparse stems to encourage bushier growth. Make clean cuts just above a leaf node.

## What to Buy This Spring

Our spring collection includes: new Calathea varieties, rare Monstera cultivars, and a curated selection of outdoor plants for balconies and patios. Shop the spring arrivals now.
    `,
    image: 'https://images.unsplash.com/photo-1458014854819-1a40aa70211c?w=900&q=80',
    category: 'seasonal',
    categoryLabel: 'Seasonal',
    author: AUTHORS.elena,
    publishedAt: '2024-03-01',
    readTime: '5 min read',
    featured: false,
    tags: ['spring', 'seasonal care', 'repotting', 'propagation'],
  },
  {
    id: '5',
    slug: 'pet-safe-plants-guide',
    title: 'The definitive pet-safe plants guide for cat and dog owners',
    excerpt: 'A curated list of beautiful, non-toxic plants that are completely safe for cats, dogs, and children — with care notes for each.',
    content: `
Many of the most popular houseplants are unfortunately toxic to cats and dogs. Monstera, Pothos, Peace Lily, and Philodendron all contain compounds that can cause drooling, vomiting, and lethargy if ingested.

But you don't have to choose between a lush home and a safe one. There are hundreds of beautiful non-toxic species.

## Top Pet-Safe Plants

### For Bright Spots
- **Ponytail Palm**: Dramatic, structural, completely non-toxic
- **Calathea / Maranta**: Stunning patterns, loves indirect light, safe for all pets
- **Spider Plant**: Fast-growing, trails beautifully, produces baby plants

### For Low-Light Areas
- **Boston Fern**: Lush and tropical, loves bathrooms and low-light corners
- **Prayer Plant (Maranta)**: Folds its leaves at night, safe for cats and dogs
- **Parlour Palm**: Elegant, slow-growing, one of the best low-light palms

### For Sunny Windows
- **Orchids (Phalaenopsis)**: Technically non-toxic, though discourage chewing
- **Bromeliad**: Exotic air-plant relatives that flower in bright light
- **Peperomia**: Hundreds of species, all non-toxic, all stunning

### Succulents
- **Echeveria**: Most Echeveria species are completely safe
- **Haworthia**: Safe, architectural, perfect for windowsills
- **Christmas Cactus**: Non-toxic, blooms in winter

## Creating Pet-Safe Zones

Even with non-toxic plants, discourage chewing by placing plants on high shelves, using citrus peels as deterrents, or misting leaves with diluted lemon juice.

Always double-check the ASPCA's toxic plant database if you're unsure about a species.
    `,
    image: 'https://images.unsplash.com/photo-1511268559489-34b624fbfcf5?w=900&q=80',
    category: 'care-guide',
    categoryLabel: 'Care Guide',
    author: AUTHORS.amara,
    publishedAt: '2024-01-20',
    readTime: '7 min read',
    featured: true,
    tags: ['pet-friendly', 'cats', 'dogs', 'non-toxic', 'safe plants'],
  },
  {
    id: '6',
    slug: 'greenhouse-behind-the-scenes',
    title: 'Behind the scenes: a day in our greenhouse',
    excerpt: 'From 5am seedling checks to afternoon potting sessions — follow our head horticulturist through a full working day.',
    content: `
5:00 AM — The greenhouse is already warm. Long before the first delivery van arrives, Elena Voss is walking the aisles, checking overnight temperature logs and inspecting new arrivals from our growers in the Netherlands.

"The first hour is my favourite," she says, misting a row of young Calathea. "The light is soft, everything is quiet, and you can really observe the plants without distraction."

## Morning: Inspection & Treatment

Each plant that arrives at GreenHaven goes through a 14-day quarantine period before it reaches our shelves. During this time, it's inspected for pests, monitored for root health, and acclimatised to our greenhouse conditions.

"We reject about 15% of incoming stock," Elena explains. "Any plant with signs of root rot, scale, or mealybug goes back. We'd rather have fewer plants than risk infecting our collection."

## Midday: Potting Services

By noon, the potting bench is busy. A queue of plants from that morning's online orders wait to be matched with their new homes — ceramic vessels, terracotta, hanging baskets, or hand-thrown stoneware from local makers.

"We try to match the aesthetic of the plant to the pot. A wild, sprawling Monstera wants something grounded and earthy. A delicate maidenhair fern needs something refined."

## Afternoon: Community Workshops

Every Saturday afternoon, the greenhouse opens for our "Hands in the Dirt" workshop. Plant parents of all experience levels come to learn propagation, terrarium building, or basic care techniques.

## Evening: Dispatching Orders

The last task of the day is packaging orders for next-day delivery. Each plant is wrapped in kraft paper, cushioned with recycled wood wool, and packed with a personalised care card.

"Every box we send out represents someone's new beginning with plants. That's something we take seriously."
    `,
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=80',
    category: 'news',
    categoryLabel: 'News',
    author: AUTHORS.james,
    publishedAt: '2024-01-05',
    readTime: '8 min read',
    featured: false,
    tags: ['greenhouse', 'behind the scenes', 'team', 'culture'],
  },
]

// ---------------------------------------------------------------------------
// Composable
// ---------------------------------------------------------------------------
export function useBlog() {
  const posts = readonly(ref<BlogPost[]>(POSTS))

  function getAllPosts(): BlogPost[] {
    return [...POSTS]
  }

  function getPostBySlug(slug: string): BlogPost | undefined {
    return POSTS.find((p) => p.slug === slug)
  }

  function getFeaturedPosts(): BlogPost[] {
    return POSTS.filter((p) => p.featured)
  }

  function getPostsByCategory(category: BlogCategory | null): BlogPost[] {
    if (!category) return [...POSTS]
    return POSTS.filter((p) => p.category === category)
  }

  function getRelatedPosts(currentSlug: string, limit = 3): BlogPost[] {
    const current = getPostBySlug(currentSlug)
    if (!current) return POSTS.slice(0, limit)
    return POSTS
      .filter((p) => p.slug !== currentSlug && p.category === current.category)
      .slice(0, limit)
  }

  const CATEGORIES = [
    { value: null, label: 'All posts' },
    { value: 'care-guide', label: 'Care Guides' },
    { value: 'beginners', label: 'Beginners' },
    { value: 'styling', label: 'Styling' },
    { value: 'seasonal', label: 'Seasonal' },
    { value: 'news', label: 'News' },
  ] as const

  function formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return {
    posts,
    getAllPosts,
    getPostBySlug,
    getFeaturedPosts,
    getPostsByCategory,
    getRelatedPosts,
    CATEGORIES,
    formatDate,
  }
}
