<script setup lang="ts">
import { useProducts } from '~/composables/useProducts'

const { getNewProducts } = useProducts()
const newProducts = getNewProducts()
</script>

<template>
  <section class="section-container py-16" aria-label="New plants">
    <!-- Section header -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
      <h2 class="text-5xl md:text-6xl font-black text-forest-900">
        New Plants
      </h2>
      <p class="text-forest-500 max-w-xs leading-relaxed text-sm md:text-right">
        Bring nature inside and shop our big selections of fresh indoor plants,
        including Instagram-worthy houseplants, pet-friendly plants, orchids and
        one-of-a-kind rare plants.
      </p>
    </div>

    <!-- Product carousel / grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <ProductCard
        v-for="product in newProducts"
        :key="product.id"
        :product="product"
      />
    </div>

    <!-- Carousel dots (decorative, desktop) -->
    <div class="flex justify-center gap-2 mt-8">
      <div class="w-2 h-2 rounded-full bg-forest-200" />
      <div class="w-2 h-2 rounded-full bg-forest-200" />
      <div class="w-8 h-2 rounded-full bg-forest-900" />
    </div>
  </section>
</template>
