<script setup lang="ts">
import { useBlog } from '~/composables/useBlog'

const route = useRoute()
const { getPostBySlug, getRelatedPosts, formatDate } = useBlog()

const slug = computed(() => route.params.slug as string)
const post = computed(() => getPostBySlug(slug.value))

if (!post.value) {
  throw createError({ statusCode: 404, message: 'Article not found' })
}

const p = post.value!

useSeoMeta({
  title: `${p.title} — GreenHaven Blog`,
  description: p.excerpt,
  ogTitle: p.title,
  ogDescription: p.excerpt,
  ogImage: p.image,
})

const relatedPosts = getRelatedPosts(p.slug)

// Simple markdown-to-HTML for the body content
// (headings, paragraphs, bold, lists — no external dependency needed)
function renderContent(md: string): string {
  return md
    .trim()
    .split('\n')
    .reduce((acc: string[], line: string) => {
      const trimmed = line.trim()
      if (!trimmed) {
        acc.push('<br>')
        return acc
      }
      if (trimmed.startsWith('## ')) {
        acc.push(`<h2 class="text-2xl font-black text-forest-900 mt-10 mb-4">${trimmed.slice(3)}</h2>`)
      }
      else if (trimmed.startsWith('### ')) {
        acc.push(`<h3 class="text-lg font-bold text-forest-900 mt-6 mb-2">${trimmed.slice(4)}</h3>`)
      }
      else if (trimmed.startsWith('- **')) {
        const match = trimmed.match(/^- \*\*(.+?)\*\*: (.+)$/)
        if (match) {
          acc.push(`<li class="text-forest-700 leading-relaxed mb-2"><strong class="text-forest-900">${match[1]}</strong>: ${match[2]}</li>`)
        }
        else {
          acc.push(`<li class="text-forest-700 leading-relaxed mb-2">${trimmed.slice(2)}</li>`)
        }
      }
      else if (trimmed.startsWith('- ')) {
        acc.push(`<li class="text-forest-700 leading-relaxed mb-2">${trimmed.slice(2)}</li>`)
      }
      else {
        // Inline bold
        const processed = trimmed.replace(/\*\*(.+?)\*\*/g, '<strong class="text-forest-900">$1</strong>')
        acc.push(`<p class="text-forest-700 leading-relaxed mb-4">${processed}</p>`)
      }
      return acc
    }, [])
    .join('\n')
}

const renderedContent = computed(() => renderContent(p.content))
</script>

<template>
  <div v-if="post" class="bg-cream-100">
    <!-- Hero image -->
    <div class="relative h-[50vh] min-h-[340px] bg-forest-900 overflow-hidden">
      <img
        :src="post.image"
        :alt="post.title"
        class="absolute inset-0 w-full h-full object-cover opacity-60"
        fetchpriority="high"
      >
      <div class="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-900/30 to-transparent" />

      <!-- Category badge -->
      <div class="absolute top-8 left-0 right-0 section-container">
        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-sm text-white/60">
          <NuxtLink to="/" class="hover:text-white transition-colors">Home</NuxtLink>
          <span>/</span>
          <NuxtLink to="/blog" class="hover:text-white transition-colors">Blog</NuxtLink>
          <span>/</span>
          <span class="text-white/80">{{ post.categoryLabel }}</span>
        </nav>
      </div>
    </div>

    <!-- Article container -->
    <div class="section-container max-w-5xl">
      <!-- Title card (overlapping the hero) -->
      <div class="-mt-20 relative z-10 bg-white rounded-3xl p-8 md:p-12 shadow-botanical mb-10">
        <div class="flex flex-wrap items-center gap-3 mb-6">
          <span class="bg-forest-900 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
            {{ post.categoryLabel }}
          </span>
          <span class="text-forest-400 text-sm">{{ post.readTime }}</span>
          <span class="text-forest-200">·</span>
          <span class="text-forest-400 text-sm">{{ formatDate(post.publishedAt) }}</span>
        </div>

        <h1 class="text-3xl md:text-5xl font-black text-forest-900 leading-tight mb-6">
          {{ post.title }}
        </h1>

        <p class="text-forest-600 text-lg leading-relaxed mb-8">
          {{ post.excerpt }}
        </p>

        <!-- Author -->
        <div class="flex items-center gap-4 pt-6 border-t border-cream-200">
          <img
            :src="post.author.avatar"
            :alt="post.author.name"
            class="w-12 h-12 rounded-full object-cover"
            loading="lazy"
          >
          <div>
            <p class="font-semibold text-forest-900">{{ post.author.name }}</p>
            <p class="text-sm text-forest-400">{{ post.author.role }}</p>
          </div>

          <!-- Share buttons -->
          <div class="ml-auto flex items-center gap-2">
            <span class="text-xs text-forest-400 mr-1">Share:</span>
            <button
              class="w-8 h-8 rounded-full bg-cream-100 flex items-center justify-center text-forest-600 hover:bg-forest-900 hover:text-white transition-all duration-200 text-xs font-bold"
              aria-label="Share on Twitter"
              @click="() => {}"
            >
              𝕏
            </button>
            <button
              class="w-8 h-8 rounded-full bg-cream-100 flex items-center justify-center text-forest-600 hover:bg-forest-900 hover:text-white transition-all duration-200"
              aria-label="Copy link"
              @click="() => {}"
            >
              <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Body + Sidebar -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-10 pb-20">
        <!-- Article body -->
        <article class="lg:col-span-2">
          <div class="bg-white rounded-3xl p-8 md:p-10 border border-cream-200 prose-article">
            <!-- eslint-disable-next-line vue/no-v-html -->
            <div v-html="renderedContent" />
          </div>

          <!-- Tags -->
          <div class="mt-6 flex flex-wrap gap-2">
            <span
              v-for="tag in post.tags"
              :key="tag"
              class="bg-white border border-cream-200 text-forest-600 text-xs font-medium px-3 py-1.5 rounded-full"
            >
              #{{ tag }}
            </span>
          </div>
        </article>

        <!-- Sidebar -->
        <aside class="space-y-6">
          <!-- About the author -->
          <div class="bg-white rounded-3xl p-6 border border-cream-200 sticky top-24">
            <h3 class="font-bold text-forest-900 mb-4">About the author</h3>
            <div class="flex items-center gap-3 mb-4">
              <img :src="post.author.avatar" :alt="post.author.name" class="w-12 h-12 rounded-full object-cover">
              <div>
                <p class="font-semibold text-forest-900 text-sm">{{ post.author.name }}</p>
                <p class="text-xs text-forest-400">{{ post.author.role }}</p>
              </div>
            </div>
            <p class="text-forest-500 text-sm leading-relaxed">
              Our plant specialist with over 10 years of greenhouse experience. Passionate about helping beginners build confidence with plants.
            </p>
          </div>

          <!-- Related posts -->
          <div v-if="relatedPosts.length > 0" class="bg-white rounded-3xl p-6 border border-cream-200">
            <h3 class="font-bold text-forest-900 mb-4">Related articles</h3>
            <div class="space-y-4">
              <NuxtLink
                v-for="related in relatedPosts"
                :key="related.id"
                :to="`/blog/${related.slug}`"
                class="flex gap-3 group"
              >
                <img
                  :src="related.image"
                  :alt="related.title"
                  class="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                  loading="lazy"
                >
                <div>
                  <p class="text-xs font-semibold text-forest-900 leading-snug line-clamp-2 group-hover:text-forest-600 transition-colors">
                    {{ related.title }}
                  </p>
                  <p class="text-xs text-forest-400 mt-1">{{ related.readTime }}</p>
                </div>
              </NuxtLink>
            </div>
          </div>

          <!-- CTA -->
          <div class="bg-forest-900 rounded-3xl p-6 text-white">
            <p class="text-2xl mb-2">🌿</p>
            <h3 class="font-bold text-lg mb-2">Ready to grow?</h3>
            <p class="text-white/60 text-sm mb-4 leading-relaxed">
              Browse our curated collection of premium plants.
            </p>
            <NuxtLink
              to="/shop"
              class="block text-center py-3 bg-white text-forest-900 rounded-full text-sm font-semibold hover:bg-cream-100 transition-colors"
            >
              Shop plants
            </NuxtLink>
          </div>
        </aside>
      </div>
    </div>

    <!-- Related posts footer strip -->
    <div class="bg-white py-16 border-t border-cream-200">
      <div class="section-container">
        <div class="flex items-center justify-between mb-8">
          <h2 class="text-2xl font-black text-forest-900">
            More from the blog
          </h2>
          <NuxtLink to="/blog" class="text-sm font-medium text-forest-600 hover:text-forest-900 transition-colors flex items-center gap-1">
            View all
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </NuxtLink>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <NuxtLink
            v-for="related in relatedPosts"
            :key="related.id"
            :to="`/blog/${related.slug}`"
            class="group bg-cream-50 rounded-3xl overflow-hidden border border-cream-200 hover:shadow-card transition-shadow"
          >
            <div class="aspect-[16/9] overflow-hidden">
              <img :src="related.image" :alt="related.title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">
            </div>
            <div class="p-5">
              <span class="text-xs text-forest-500 font-medium">{{ related.categoryLabel }} · {{ related.readTime }}</span>
              <h3 class="font-bold text-forest-900 mt-1 line-clamp-2 group-hover:text-forest-600 transition-colors">
                {{ related.title }}
              </h3>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.prose-article :deep(h2) {
  @apply text-2xl font-black text-forest-900 mt-10 mb-4;
}
.prose-article :deep(h3) {
  @apply text-lg font-bold text-forest-900 mt-6 mb-2;
}
.prose-article :deep(p) {
  @apply text-forest-700 leading-relaxed mb-4;
}
.prose-article :deep(li) {
  @apply text-forest-700 leading-relaxed mb-2 ml-5 list-disc;
}
</style>
