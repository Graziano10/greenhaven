<script setup lang="ts">
import { CATEGORIES } from '~/composables/useProducts'

const filterTabs = [
  { label: 'Outdoor Plant', slug: 'outdoor' },
  { label: 'Indoor Plant', slug: 'indoor' },
  { label: 'Flower Pot', slug: 'flower-pot' },
  { label: 'Potted Plant', slug: 'potted-plant' },
]

const activeTab = ref('outdoor')

// The 3 featured categories matching the design
const featuredCategories = CATEGORIES.slice(0, 3)
</script>

<template>
  <section id="categories" class="section-container py-12" aria-label="Plant categories">
    <!-- Filter pills row -->
    <div class="flex items-center justify-between gap-3 mb-8 flex-wrap">
      <div class="flex items-center gap-2 flex-wrap">
        <button
          v-for="tab in filterTabs"
          :key="tab.slug"
          class="category-pill"
          :class="activeTab === tab.slug ? 'category-pill-active' : 'category-pill-inactive'"
          @click="activeTab = tab.slug"
        >
          {{ tab.label }}
        </button>
      </div>
      <NuxtLink
        to="/shop"
        class="category-pill category-pill-inactive font-semibold"
      >
        See All
      </NuxtLink>
    </div>

    <!-- Category cards grid -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <!-- Large first card -->
      <div class="sm:col-span-1">
        <CategoryCard :category="featuredCategories[0]" :large="true" />
      </div>

      <!-- 2 stacked smaller cards -->
      <div class="sm:col-span-2 grid grid-cols-2 gap-4">
        <CategoryCard :category="featuredCategories[1]" />
        <CategoryCard :category="featuredCategories[2]" />
      </div>
    </div>
  </section>
</template>
