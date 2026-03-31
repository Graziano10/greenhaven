<script setup lang="ts">
const isVideoPlaying = ref(false)
</script>

<template>
  <section class="section-container py-20" aria-label="Quality plants and curated goods">
    <div class="text-center max-w-2xl mx-auto mb-12">
      <h2 class="text-4xl md:text-5xl font-black text-forest-900 leading-tight">
        Quality Plants &amp; Curated Goods
      </h2>
      <p class="text-forest-500 mt-4 text-sm leading-relaxed">
        We offer a carefully curated selection of indoor and outdoor plants, hand crafted home goods that put quality ahead of quantity, and living art made right here in the shop: terrariums, landscapes, arrangements, vessels, and holders.
      </p>
    </div>

    <!-- Video placeholder -->
    <div class="relative max-w-2xl mx-auto rounded-3xl overflow-hidden bg-forest-900 shadow-botanical">
      <!-- Thumbnail -->
      <div class="aspect-video relative">
        <img
          src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=80"
          alt="GreenHaven plant care video"
          class="w-full h-full object-cover opacity-80"
          loading="lazy"
        >
        <div class="absolute inset-0 bg-forest-900/30" />

        <!-- Play button -->
        <button
          v-if="!isVideoPlaying"
          class="absolute inset-0 flex items-center justify-center group focus:outline-none"
          aria-label="Play video"
          @click="isVideoPlaying = true"
        >
          <div class="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-botanical group-hover:scale-110 transition-transform duration-300">
            <svg class="w-8 h-8 text-forest-900 ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </button>
      </div>
    </div>
  </section>
</template>
