<script setup lang="ts">
const features = [
  {
    icon: '🌿',
    title: 'Expert-curated collection',
    description: 'Every plant in our catalog is hand-selected by our in-house horticultural team for quality, health, and beauty.',
    bg: 'bg-forest-900',
    text: 'text-white',
  },
  {
    icon: '📦',
    title: 'Live arrival guarantee',
    description: 'We guarantee every plant arrives alive and thriving. If it doesn\'t, we replace it free of charge — no questions asked.',
    bg: 'bg-sage-50',
    text: 'text-forest-900',
  },
  {
    icon: '🐾',
    title: 'Pet-safe options',
    description: 'Over 30 non-toxic species clearly labelled so you can shop with confidence for your four-legged family members.',
    bg: 'bg-cream-200',
    text: 'text-forest-900',
  },
  {
    icon: '🪴',
    title: 'Professional potting',
    description: 'Order a potting service at checkout and your plant arrives ready to display — no soil, no mess, no stress.',
    bg: 'bg-forest-800',
    text: 'text-white',
  },
]
</script>

<template>
  <section class="bg-cream-100 py-20" aria-label="Why choose GreenHaven">
    <div class="section-container">
      <!-- Header -->
      <div class="text-center max-w-2xl mx-auto mb-14">
        <p class="text-forest-500 text-sm font-medium uppercase tracking-widest mb-3">Why GreenHaven</p>
        <h2 class="text-4xl md:text-5xl font-black text-forest-900">
          More than a plant shop
        </h2>
        <p class="text-forest-500 mt-4 leading-relaxed">
          We combine greenhouse expertise with e-commerce convenience so every purchase feels personal, safe, and green.
        </p>
      </div>

      <!-- 2×2 bento grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div
          v-for="feature in features"
          :key="feature.title"
          class="rounded-3xl p-8 flex flex-col gap-4 min-h-[220px] group hover:scale-[1.01] transition-transform duration-300"
          :class="[feature.bg, feature.text]"
        >
          <span class="text-4xl">{{ feature.icon }}</span>
          <div>
            <h3 class="text-xl font-bold leading-snug mb-2">{{ feature.title }}</h3>
            <p class="text-sm leading-relaxed opacity-75">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
