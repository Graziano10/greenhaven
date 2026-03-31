<script setup lang="ts">
import type { Category } from '~/types'

const props = defineProps<{
  category: Category
  large?: boolean
}>()
</script>

<template>
  <NuxtLink
    :to="`/shop?category=${category.slug}`"
    class="relative group overflow-hidden rounded-3xl cursor-pointer block"
    :class="large ? 'aspect-[4/5]' : 'aspect-square'"
  >
    <!-- Background image -->
    <img
      :src="category.image"
      :alt="category.name"
      class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      loading="lazy"
    >

    <!-- Dark gradient overlay -->
    <div class="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-900/40 to-transparent" />

    <!-- Content -->
    <div class="absolute inset-0 flex flex-col justify-between p-5">
      <!-- Top: category indicator -->
      <div
        v-if="category.family"
        class="self-start flex items-center gap-2 bg-black/30 backdrop-blur-sm rounded-full px-3 py-1.5"
      >
        <div class="w-4 h-4 rounded-full bg-forest-400/60 flex items-center justify-center">
          <svg class="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 8 8">
            <circle cx="4" cy="4" r="3" />
          </svg>
        </div>
        <span class="text-white/70 text-xs">{{ category.family }}</span>
      </div>
      <div v-else class="h-8" />

      <!-- Bottom: name, description, arrow -->
      <div>
        <h3 class="text-white font-bold text-lg leading-tight">
          {{ category.name }}
        </h3>
        <p class="text-white/60 text-xs mt-1 line-clamp-2 leading-relaxed">
          {{ category.description }}
        </p>

        <!-- Arrow button -->
        <div
          class="mt-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-forest-900 transition-all duration-300"
        >
          <svg class="w-3.5 h-3.5 text-white group-hover:text-forest-900 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 7l-10 10M17 7H7m10 0v10" />
          </svg>
        </div>
      </div>
    </div>
  </NuxtLink>
</template>
