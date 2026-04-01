<script setup lang="ts">
const tips = [
  {
    category: 'Care guide',
    title: 'How to water your indoor plants (without over-doing it)',
    excerpt: 'Overwatering is the #1 plant killer. Learn the finger test, pot drainage tricks, and how to read your plant\'s signals.',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80',
    readTime: '4 min read',
    slug: 'how-to-water-indoor-plants',
  },
  {
    category: 'Beginners',
    title: '10 plants you literally cannot kill — even if you tried',
    excerpt: 'New to the plant world? These ten forgiving species will thrive on neglect and still make your space look amazing.',
    image: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=600&q=80',
    readTime: '6 min read',
    slug: '10-plants-you-cannot-kill',
  },
  {
    category: 'Styling',
    title: 'How to style plants in a small apartment',
    excerpt: 'Vertical shelves, trailing vines and mini terrariums — five proven layout strategies that work in any tiny space.',
    image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=600&q=80',
    readTime: '5 min read',
    slug: 'style-plants-small-apartment',
  },
]
</script>

<template>
  <section class="bg-cream-100 py-20" aria-label="Plant care tips">
    <div class="section-container">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p class="text-forest-500 text-sm font-medium uppercase tracking-widest mb-2">From the blog</p>
          <h2 class="text-4xl md:text-5xl font-black text-forest-900">Plant tips &<br>inspiration</h2>
        </div>
        <NuxtLink
          to="/blog"
          class="self-start md:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-full border border-forest-200 text-forest-700 text-sm font-medium hover:bg-forest-900 hover:text-white hover:border-forest-900 transition-all duration-200"
        >
          Read all articles
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 7l-10 10M17 7H7m10 0v10" />
          </svg>
        </NuxtLink>
      </div>

      <!-- Cards grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <NuxtLink
          v-for="tip in tips"
          :key="tip.slug"
          :to="`/blog/${tip.slug}`"
          class="group bg-white rounded-3xl overflow-hidden border border-cream-200 hover:shadow-card-hover transition-shadow duration-300 flex flex-col"
        >
          <!-- Image -->
          <div class="relative overflow-hidden aspect-[16/10]">
            <img
              :src="tip.image"
              :alt="tip.title"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            >
            <div class="absolute top-4 left-4">
              <span class="bg-white/90 backdrop-blur-sm text-forest-800 text-xs font-semibold px-3 py-1.5 rounded-full">
                {{ tip.category }}
              </span>
            </div>
          </div>

          <!-- Body -->
          <div class="p-6 flex flex-col flex-1 gap-3">
            <h3 class="font-bold text-forest-900 text-base leading-snug group-hover:text-forest-600 transition-colors">
              {{ tip.title }}
            </h3>
            <p class="text-forest-500 text-sm leading-relaxed flex-1">{{ tip.excerpt }}</p>
            <div class="flex items-center justify-between pt-2 border-t border-cream-200">
              <span class="text-xs text-forest-400">{{ tip.readTime }}</span>
              <span class="text-xs font-semibold text-forest-700 group-hover:text-forest-900 transition-colors flex items-center gap-1">
                Read more
                <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
