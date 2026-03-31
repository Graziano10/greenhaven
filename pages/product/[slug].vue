<script setup lang="ts">
import { useProducts } from '~/composables/useProducts'
import { useCart } from '~/composables/useCart'

const route = useRoute()
const { getProductBySlug } = useProducts()
const { addToCart, isInCart, getItemQuantity } = useCart()

const slug = computed(() => route.params.slug as string)
const product = computed(() => getProductBySlug(slug.value))

// Redirect if product not found
if (!product.value) {
  throw createError({ statusCode: 404, message: 'Plant not found' })
}

const p = product.value!

useSeoMeta({
  title: `${p.name} — GreenHaven`,
  description: p.shortDescription,
  ogTitle: `${p.name} — GreenHaven`,
  ogDescription: p.shortDescription,
  ogImage: p.image,
})

// Gallery
const activeImage = ref(p.images[0] ?? p.image)
const quantity = ref(1)

function increment() {
  if (quantity.value < p.stock) quantity.value++
}
function decrement() {
  if (quantity.value > 1) quantity.value--
}

function handleAddToCart() {
  addToCart(p, quantity.value)
}

const formattedPrice = computed(() =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(p.price),
)

const careItems = computed(() => [
  { icon: '💧', label: 'Watering', value: p.careInstructions.watering },
  { icon: '☀️', label: 'Sunlight', value: p.careInstructions.sunlight },
  { icon: '💨', label: 'Humidity', value: p.careInstructions.humidity },
  { icon: '🌡️', label: 'Temperature', value: p.careInstructions.temperature },
  { icon: '🪴', label: 'Soil', value: p.careInstructions.soil },
  { icon: '🌿', label: 'Fertilizer', value: p.careInstructions.fertilizer },
])
</script>

<template>
  <div v-if="product" class="bg-cream-100 min-h-screen">
    <!-- Breadcrumb -->
    <div class="section-container pt-8 pb-4">
      <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-sm text-forest-500">
        <NuxtLink to="/" class="hover:text-forest-900 transition-colors">Home</NuxtLink>
        <span>/</span>
        <NuxtLink to="/shop" class="hover:text-forest-900 transition-colors">Shop</NuxtLink>
        <span>/</span>
        <span class="text-forest-900 font-medium">{{ product.name }}</span>
      </nav>
    </div>

    <div class="section-container pb-20">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <!-- Left: Image Gallery -->
        <div class="space-y-4 lg:sticky lg:top-24">
          <!-- Main image -->
          <div class="relative rounded-3xl overflow-hidden bg-forest-100 aspect-square shadow-card">
            <img
              :src="activeImage"
              :alt="product.name"
              class="w-full h-full object-cover transition-opacity duration-300"
              fetchpriority="high"
            >
            <!-- Badges -->
            <div class="absolute top-4 left-4 flex flex-col gap-2">
              <span v-if="product.isNew" class="bg-forest-900 text-white text-xs font-semibold px-3 py-1.5 rounded-full">New</span>
              <span v-if="product.petFriendly" class="bg-white text-forest-800 text-xs font-medium px-3 py-1.5 rounded-full">🐾 Pet Safe</span>
            </div>
          </div>

          <!-- Thumbnails -->
          <div v-if="product.images.length > 1" class="flex gap-3">
            <button
              v-for="(img, i) in product.images"
              :key="i"
              class="w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all duration-200"
              :class="activeImage === img ? 'border-forest-900' : 'border-transparent hover:border-forest-300'"
              :aria-label="`View image ${i + 1}`"
              @click="activeImage = img"
            >
              <img :src="img" :alt="`${product.name} ${i + 1}`" class="w-full h-full object-cover" loading="lazy">
            </button>
          </div>
        </div>

        <!-- Right: Product details -->
        <div class="space-y-6">
          <!-- Name and family -->
          <div>
            <p class="text-forest-500 text-sm font-medium italic mb-1">
              {{ product.family }}
            </p>
            <h1 class="text-4xl font-black text-forest-900 leading-tight">
              {{ product.name }}
            </h1>
          </div>

          <!-- Tags -->
          <div class="flex flex-wrap gap-2">
            <span
              v-for="tag in product.tags"
              :key="tag"
              class="bg-forest-100 text-forest-700 text-xs font-medium px-3 py-1.5 rounded-full capitalize"
            >
              {{ tag.replace(/-/g, ' ') }}
            </span>
          </div>

          <!-- Price -->
          <div class="flex items-baseline gap-3">
            <span class="text-4xl font-black text-forest-900">{{ formattedPrice }}</span>
            <span v-if="product.originalPrice" class="text-forest-400 line-through text-xl">
              ${{ product.originalPrice.toFixed(2) }}
            </span>
          </div>

          <!-- Description -->
          <p class="text-forest-600 leading-relaxed">
            {{ product.description }}
          </p>

          <!-- Stock indicator -->
          <div
            class="flex items-center gap-2 text-sm"
            :class="product.stock > 10 ? 'text-sage-600' : product.stock > 0 ? 'text-amber-600' : 'text-red-600'"
          >
            <div class="w-2 h-2 rounded-full" :class="product.stock > 10 ? 'bg-sage-500' : product.stock > 0 ? 'bg-amber-500' : 'bg-red-500'" />
            <span v-if="product.stock > 10">In stock</span>
            <span v-else-if="product.stock > 0">Only {{ product.stock }} left</span>
            <span v-else>Out of stock</span>
          </div>

          <!-- Quantity + Add to cart -->
          <div class="flex items-center gap-4">
            <!-- Quantity control -->
            <div class="flex items-center gap-3 bg-white rounded-2xl px-4 py-3 border border-cream-200">
              <button
                class="w-7 h-7 rounded-full hover:bg-cream-100 flex items-center justify-center text-forest-700 transition-colors disabled:opacity-30"
                :disabled="quantity <= 1"
                aria-label="Decrease quantity"
                @click="decrement"
              >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M20 12H4" />
                </svg>
              </button>
              <span class="font-semibold text-forest-900 w-6 text-center">{{ quantity }}</span>
              <button
                class="w-7 h-7 rounded-full hover:bg-cream-100 flex items-center justify-center text-forest-700 transition-colors disabled:opacity-30"
                :disabled="quantity >= product.stock"
                aria-label="Increase quantity"
                @click="increment"
              >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>

            <!-- Add to cart button -->
            <button
              :disabled="product.stock === 0"
              class="flex-1 btn-primary py-4 font-semibold rounded-2xl text-base disabled:opacity-50 disabled:cursor-not-allowed"
              :class="{ 'bg-forest-600': isInCart(product.id) }"
              @click="handleAddToCart"
            >
              <span v-if="isInCart(product.id)">
                ✓ Added ({{ getItemQuantity(product.id) }} in cart)
              </span>
              <span v-else>Add to Cart</span>
            </button>
          </div>

          <!-- Divider -->
          <hr class="border-cream-200">

          <!-- Care guide -->
          <div>
            <h2 class="text-lg font-bold text-forest-900 mb-4">
              Plant Care Guide
            </h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div
                v-for="care in careItems"
                :key="care.label"
                class="bg-white rounded-2xl p-4 border border-cream-200"
              >
                <div class="flex items-center gap-2 mb-1.5">
                  <span class="text-lg">{{ care.icon }}</span>
                  <span class="text-xs font-semibold text-forest-600 uppercase tracking-wide">{{ care.label }}</span>
                </div>
                <p class="text-sm text-forest-700 leading-relaxed">
                  {{ care.value }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
