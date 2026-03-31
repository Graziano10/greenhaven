<script setup lang="ts">
import { CATEGORIES } from '~/composables/useProducts'

// Philodendron & Calathea from the design
const indoorCategories = CATEGORIES.filter((c) =>
  ['philodendron', 'calathea'].includes(c.id),
)

// Air purifying & low light categories
const specialCategories = CATEGORIES.filter((c) =>
  ['air-purifying', 'low-light'].includes(c.id),
)
</script>

<template>
  <section class="bg-white py-16" aria-label="Indoor collection">
    <div class="section-container">
      <!-- Header row -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <p class="text-forest-500 text-sm max-w-xs leading-relaxed">
          Check out our video content including informative webinars where you can learn more about your indoor plants.
        </p>
        <h2 class="text-4xl md:text-5xl font-black text-forest-900 md:text-right">
          Indoor Collection
        </h2>
      </div>

      <!-- Indoor category cards (2-col) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <CategoryCard
          v-for="cat in indoorCategories"
          :key="cat.id"
          :category="cat"
          :large="true"
        />
      </div>

      <!-- Special category cards (2-col, shorter) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <CategoryCard
          v-for="cat in specialCategories"
          :key="cat.id"
          :category="cat"
        />
      </div>
    </div>
  </section>
</template>
