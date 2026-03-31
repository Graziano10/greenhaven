<script setup lang="ts">
import type { FilterState, SortOption, ProductTag } from '~/types'
import { useProducts } from '~/composables/useProducts'

useSeoMeta({
  title: 'Shop — GreenHaven',
  description: 'Browse our full collection of premium indoor and outdoor houseplants.',
})

const route = useRoute()
const { filterProducts } = useProducts()

// ---------------------------------------------------------------------------
// Filters state
// ---------------------------------------------------------------------------
const filters = reactive<FilterState>({
  category: (route.query.category as string) || null,
  tags: [],
  minPrice: null,
  maxPrice: null,
  sortBy: 'featured',
  petFriendly: null,
  indoor: null,
})

const priceRange = reactive({ min: '', max: '' })

const tagOptions: { label: string; value: ProductTag }[] = [
  { label: 'Pet Friendly', value: 'pet-friendly' },
  { label: 'Indoor', value: 'indoor' },
  { label: 'Outdoor', value: 'outdoor' },
  { label: 'Low Light', value: 'low-light' },
  { label: 'Air Purifying', value: 'air-purifying' },
  { label: 'Beginner Friendly', value: 'beginner-friendly' },
]

const sortOptions: { label: string; value: SortOption }[] = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Name A–Z', value: 'name-asc' },
  { label: 'Newest First', value: 'newest' },
]

const categoryOptions = [
  { label: 'All', value: null },
  { label: 'Tropical', value: 'tropical' },
  { label: 'Foliage', value: 'foliage' },
  { label: 'Orchid', value: 'orchid' },
  { label: 'Succulent', value: 'succulent' },
  { label: 'Fern', value: 'fern' },
  { label: 'Flowering', value: 'flowering' },
]

// ---------------------------------------------------------------------------
// Apply price filter with debounce
// ---------------------------------------------------------------------------
watchDebounced(
  priceRange,
  (val) => {
    filters.minPrice = val.min ? parseFloat(val.min) : null
    filters.maxPrice = val.max ? parseFloat(val.max) : null
  },
  { debounce: 400 },
)

function toggleTag(tag: ProductTag) {
  const idx = filters.tags.indexOf(tag)
  if (idx === -1) {
    filters.tags.push(tag)
  }
  else {
    filters.tags.splice(idx, 1)
  }
}

function clearFilters() {
  filters.category = null
  filters.tags = []
  filters.minPrice = null
  filters.maxPrice = null
  filters.petFriendly = null
  filters.indoor = null
  priceRange.min = ''
  priceRange.max = ''
}

// ---------------------------------------------------------------------------
// Filtered products
// ---------------------------------------------------------------------------
const filteredProducts = computed(() => filterProducts(filters))
const hasActiveFilters = computed(() =>
  filters.category !== null
  || filters.tags.length > 0
  || filters.minPrice !== null
  || filters.maxPrice !== null
  || filters.petFriendly !== null
  || filters.indoor !== null,
)

// Mobile filter panel
const showFilters = ref(false)
</script>

<template>
  <div class="bg-cream-100 min-h-screen">
    <!-- Page header -->
    <div class="bg-forest-900 text-white py-16">
      <div class="section-container">
        <p class="text-forest-400 text-sm mb-2">Explore our collection</p>
        <h1 class="text-5xl font-black">
          Shop Plants
        </h1>
        <p class="text-white/60 mt-2">{{ filteredProducts.length }} plants available</p>
      </div>
    </div>

    <div class="section-container py-10">
      <div class="flex gap-8">
        <!-- Sidebar filters (desktop) -->
        <aside class="hidden lg:block w-64 flex-shrink-0 space-y-6">
          <!-- Sort -->
          <div>
            <h3 class="text-sm font-semibold text-forest-700 uppercase tracking-wide mb-3">
              Sort By
            </h3>
            <div class="space-y-1">
              <button
                v-for="opt in sortOptions"
                :key="opt.value"
                class="w-full text-left px-3 py-2 rounded-xl text-sm transition-colors"
                :class="filters.sortBy === opt.value
                  ? 'bg-forest-900 text-white font-medium'
                  : 'text-forest-700 hover:bg-white'"
                @click="filters.sortBy = opt.value"
              >
                {{ opt.label }}
              </button>
            </div>
          </div>

          <!-- Category -->
          <div>
            <h3 class="text-sm font-semibold text-forest-700 uppercase tracking-wide mb-3">
              Category
            </h3>
            <div class="space-y-1">
              <button
                v-for="opt in categoryOptions"
                :key="String(opt.value)"
                class="w-full text-left px-3 py-2 rounded-xl text-sm transition-colors"
                :class="filters.category === opt.value
                  ? 'bg-forest-900 text-white font-medium'
                  : 'text-forest-700 hover:bg-white'"
                @click="filters.category = opt.value"
              >
                {{ opt.label }}
              </button>
            </div>
          </div>

          <!-- Tags -->
          <div>
            <h3 class="text-sm font-semibold text-forest-700 uppercase tracking-wide mb-3">
              Tags
            </h3>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="tag in tagOptions"
                :key="tag.value"
                class="category-pill text-xs"
                :class="filters.tags.includes(tag.value)
                  ? 'category-pill-active'
                  : 'category-pill-inactive'"
                @click="toggleTag(tag.value)"
              >
                {{ tag.label }}
              </button>
            </div>
          </div>

          <!-- Price range -->
          <div>
            <h3 class="text-sm font-semibold text-forest-700 uppercase tracking-wide mb-3">
              Price Range
            </h3>
            <div class="flex gap-2">
              <div class="flex-1">
                <label class="sr-only" for="min-price">Min price</label>
                <input
                  id="min-price"
                  v-model="priceRange.min"
                  type="number"
                  placeholder="Min"
                  min="0"
                  class="w-full px-3 py-2 rounded-xl border border-cream-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-forest-400"
                >
              </div>
              <div class="flex-1">
                <label class="sr-only" for="max-price">Max price</label>
                <input
                  id="max-price"
                  v-model="priceRange.max"
                  type="number"
                  placeholder="Max"
                  min="0"
                  class="w-full px-3 py-2 rounded-xl border border-cream-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-forest-400"
                >
              </div>
            </div>
          </div>

          <!-- Clear -->
          <Transition name="fade">
            <button
              v-if="hasActiveFilters"
              class="text-sm text-forest-600 underline hover:text-forest-900 transition-colors"
              @click="clearFilters"
            >
              Clear all filters
            </button>
          </Transition>
        </aside>

        <!-- Main content -->
        <div class="flex-1 min-w-0">
          <!-- Mobile: Sort + Filter bar -->
          <div class="flex items-center justify-between gap-3 mb-6 lg:hidden">
            <button
              class="flex items-center gap-2 px-4 py-2 bg-white rounded-full text-sm font-medium text-forest-700 border border-cream-200 hover:border-forest-400 transition-colors"
              @click="showFilters = !showFilters"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Filters
              <span v-if="hasActiveFilters" class="w-2 h-2 bg-forest-500 rounded-full" />
            </button>

            <select
              v-model="filters.sortBy"
              class="px-4 py-2 bg-white rounded-full text-sm font-medium text-forest-700 border border-cream-200 focus:outline-none focus:ring-2 focus:ring-forest-400"
            >
              <option v-for="opt in sortOptions" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </option>
            </select>
          </div>

          <!-- Product grid -->
          <div
            v-if="filteredProducts.length > 0"
            class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
          >
            <ProductCard
              v-for="product in filteredProducts"
              :key="product.id"
              :product="product"
            />
          </div>

          <!-- Empty state -->
          <div v-else class="py-24 text-center">
            <p class="text-4xl mb-4">🌱</p>
            <h3 class="text-xl font-semibold text-forest-900">
              No plants found
            </h3>
            <p class="text-forest-500 mt-2 text-sm">
              Try adjusting your filters
            </p>
            <button
              class="btn-outline mt-6 px-6 py-2.5 text-sm"
              @click="clearFilters"
            >
              Clear filters
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
