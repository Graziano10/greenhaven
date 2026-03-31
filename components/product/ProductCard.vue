<script setup lang="ts">
import type { Product } from '~/types'
import { useCart } from '~/composables/useCart'

const props = defineProps<{
  product: Product
}>()

const { addToCart, isInCart } = useCart()
const isWishlisted = ref(false)

function handleAddToCart() {
  addToCart(props.product)
}

const formattedPrice = computed(() =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(props.product.price),
)

const formattedOriginalPrice = computed(() =>
  props.product.originalPrice
    ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(props.product.originalPrice)
    : null,
)
</script>

<template>
  <article class="product-card group relative flex flex-col" :aria-label="product.name">
    <!-- Image container -->
    <div class="relative overflow-hidden rounded-t-3xl bg-cream-100 aspect-[4/3]">
      <NuxtLink :to="`/product/${product.slug}`" tabindex="-1" aria-hidden="true">
        <img
          :src="product.image"
          :alt="product.name"
          class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        >
      </NuxtLink>

      <!-- Wishlist button -->
      <button
        class="absolute top-3 left-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-soft transition-all duration-200 hover:scale-110"
        :aria-label="isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'"
        @click="isWishlisted = !isWishlisted"
      >
        <svg
          class="w-4 h-4 transition-colors"
          :class="isWishlisted ? 'text-red-500 fill-red-500' : 'text-forest-400'"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>

      <!-- Badge: New / Sale -->
      <div class="absolute top-3 right-3 flex flex-col gap-1">
        <span
          v-if="product.isNew"
          class="bg-forest-900 text-white text-xs font-semibold px-2.5 py-1 rounded-full"
        >
          New
        </span>
        <span
          v-if="product.originalPrice"
          class="bg-sage-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full"
        >
          Sale
        </span>
      </div>

      <!-- Pet friendly badge -->
      <div v-if="product.petFriendly" class="absolute bottom-3 left-3">
        <span class="bg-white/90 backdrop-blur-sm text-forest-700 text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1">
          <span>🐾</span> Pet Safe
        </span>
      </div>
    </div>

    <!-- Card body -->
    <div class="flex-1 flex flex-col p-4">
      <!-- Name & care note -->
      <NuxtLink :to="`/product/${product.slug}`">
        <h3 class="font-semibold text-forest-900 hover:text-forest-600 transition-colors leading-tight">
          {{ product.name }}
        </h3>
      </NuxtLink>
      <p class="text-xs text-forest-500 mt-0.5 line-clamp-1">
        {{ product.shortDescription }}
      </p>

      <!-- Price row + Add button -->
      <div class="flex items-center justify-between mt-auto pt-4">
        <div>
          <span class="font-bold text-forest-900">{{ formattedPrice }}</span>
          <span
            v-if="formattedOriginalPrice"
            class="text-forest-400 line-through text-sm ml-2"
          >
            {{ formattedOriginalPrice }}
          </span>
        </div>

        <button
          class="w-9 h-9 rounded-full bg-forest-900 text-white flex items-center justify-center flex-shrink-0 hover:bg-forest-700 active:scale-90 transition-all duration-200 shadow-botanical"
          :class="{ 'bg-forest-600': isInCart(product.id) }"
          :aria-label="`Add ${product.name} to cart`"
          @click="handleAddToCart"
        >
          <svg v-if="!isInCart(product.id)" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </button>
      </div>
    </div>
  </article>
</template>
