<script setup lang="ts">
import { useBlog, type BlogCategory } from '~/composables/useBlog'

useSeoMeta({
  title: 'Blog — GreenHaven',
  description: 'Plant care guides, styling inspiration, and news from our greenhouse.',
})

const { getAllPosts, getFeaturedPosts, getPostsByCategory, CATEGORIES, formatDate } = useBlog()

const activeCategory = ref<BlogCategory | null>(null)

const allPosts = getAllPosts()
const featuredPosts = getFeaturedPosts()

const filteredPosts = computed(() => getPostsByCategory(activeCategory.value))
const gridPosts = computed(() =>
  activeCategory.value
    ? filteredPosts.value
    : filteredPosts.value.filter((p) => !p.featured),
)
</script>

<template>
  <div class="bg-cream-100">
    <!-- Hero header -->
    <div class="bg-forest-900 text-white">
      <div class="section-container py-20">
        <p class="text-forest-400 text-sm font-medium uppercase tracking-widest mb-3">From the greenhouse</p>
        <h1 class="text-5xl md:text-6xl font-black mb-4">The GreenHaven Blog</h1>
        <p class="text-white/60 max-w-lg leading-relaxed">
          Plant care guides, styling inspiration, seasonal tips, and behind-the-scenes stories from our horticultural team.
        </p>
      </div>
    </div>

    <!-- Featured posts (only when no filter active) -->
    <div v-if="!activeCategory" class="bg-white py-16">
      <div class="section-container">
        <p class="text-forest-500 text-sm font-medium uppercase tracking-widest mb-6">Featured</p>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <NuxtLink
            v-for="post in featuredPosts"
            :key="post.id"
            :to="`/blog/${post.slug}`"
            class="group relative rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[380px] block"
          >
            <img
              :src="post.image"
              :alt="post.title"
              class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            >
            <!-- Gradient -->
            <div class="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-900/40 to-transparent" />

            <!-- Content -->
            <div class="absolute bottom-0 left-0 right-0 p-7">
              <span class="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-3">
                {{ post.categoryLabel }}
              </span>
              <h2 class="text-white font-black text-xl md:text-2xl leading-snug mb-2 group-hover:text-forest-200 transition-colors">
                {{ post.title }}
              </h2>
              <p class="text-white/60 text-sm line-clamp-2 mb-4">{{ post.excerpt }}</p>
              <div class="flex items-center gap-3">
                <img :src="post.author.avatar" :alt="post.author.name" class="w-7 h-7 rounded-full object-cover">
                <span class="text-white/70 text-xs">{{ post.author.name }} · {{ post.readTime }}</span>
              </div>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- All posts + category filter -->
    <div class="section-container py-16">
      <!-- Category tabs -->
      <div class="flex items-center gap-2 flex-wrap mb-10 overflow-x-auto scrollbar-hide">
        <button
          v-for="cat in CATEGORIES"
          :key="String(cat.value)"
          class="category-pill flex-shrink-0"
          :class="activeCategory === cat.value ? 'category-pill-active' : 'category-pill-inactive'"
          @click="activeCategory = cat.value as BlogCategory | null"
        >
          {{ cat.label }}
        </button>
      </div>

      <!-- Posts grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <NuxtLink
          v-for="post in gridPosts"
          :key="post.id"
          :to="`/blog/${post.slug}`"
          class="group bg-white rounded-3xl overflow-hidden border border-cream-200 hover:shadow-card-hover transition-all duration-300 flex flex-col"
        >
          <!-- Image -->
          <div class="relative overflow-hidden aspect-[16/10]">
            <img
              :src="post.image"
              :alt="post.title"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            >
            <span class="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-forest-800 text-xs font-semibold px-3 py-1.5 rounded-full">
              {{ post.categoryLabel }}
            </span>
          </div>

          <!-- Body -->
          <div class="flex-1 flex flex-col p-6 gap-3">
            <h2 class="font-bold text-forest-900 text-base leading-snug group-hover:text-forest-600 transition-colors line-clamp-2">
              {{ post.title }}
            </h2>
            <p class="text-forest-500 text-sm leading-relaxed flex-1 line-clamp-3">
              {{ post.excerpt }}
            </p>

            <!-- Author + meta -->
            <div class="flex items-center justify-between pt-4 border-t border-cream-100">
              <div class="flex items-center gap-2">
                <img :src="post.author.avatar" :alt="post.author.name" class="w-7 h-7 rounded-full object-cover flex-shrink-0">
                <div>
                  <p class="text-xs font-medium text-forest-900">{{ post.author.name }}</p>
                  <p class="text-xs text-forest-400">{{ formatDate(post.publishedAt) }}</p>
                </div>
              </div>
              <span class="text-xs text-forest-400">{{ post.readTime }}</span>
            </div>
          </div>
        </NuxtLink>
      </div>

      <!-- Empty state -->
      <div v-if="gridPosts.length === 0" class="py-20 text-center">
        <p class="text-4xl mb-4">📰</p>
        <p class="text-xl font-semibold text-forest-900">No articles in this category yet</p>
      </div>
    </div>
  </div>
</template>
