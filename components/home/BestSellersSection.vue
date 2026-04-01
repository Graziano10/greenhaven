<script setup lang="ts">
import { useProducts } from '~/composables/useProducts'

const { getFeaturedProducts } = useProducts()
// Show 4 featured products
const bestsellers = getFeaturedProducts().slice(0, 4)
</script>

<template>
  <section class="bg-forest-900 py-20" aria-label="Bestsellers">
    <div class="section-container">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p class="text-forest-400 text-sm font-medium uppercase tracking-widest mb-2">Most loved</p>
          <h2 class="text-4xl md:text-5xl font-black text-white">Bestsellers</h2>
        </div>
        <NuxtLink
          to="/shop"
          class="self-start md:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white/80 text-sm font-medium hover:bg-white hover:text-forest-900 transition-all duration-200"
        >
          View all plants
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 7l-10 10M17 7H7m10 0v10" />
          </svg>
        </NuxtLink>
      </div>

      <!-- Product row -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <ProductCard
          v-for="product in bestsellers"
          :key="product.id"
          :product="product"
        />
      </div>
    </div>
  </section>
</template>
