<script setup lang="ts">
// No reactive state needed — pure presentational
</script>

<template>
  <section class="section-container py-16" aria-label="About our plants">
    <div class="grid md:grid-cols-2 gap-8 items-center">
      <!-- Left: Text -->
      <div>
        <h2 class="text-3xl md:text-4xl font-black text-forest-900 leading-tight">
          Plants for the<br>People
        </h2>
        <p class="text-forest-500 text-sm mt-2">
          We want our visitors to be inspired to get their hands dirty
        </p>
      </div>

      <!-- Right: Image + description -->
      <div class="flex items-start gap-6">
        <!-- Play video button / thumbnail -->
        <div class="relative flex-shrink-0 w-28 h-28 rounded-2xl overflow-hidden shadow-card">
          <img
            src="https://images.unsplash.com/photo-1545241047-6083a3684587?w=300&q=80"
            alt="Houseplant care demonstration"
            class="w-full h-full object-cover"
            loading="lazy"
          >
          <div class="absolute inset-0 flex items-center justify-center bg-forest-900/30">
            <div class="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-card">
              <svg class="w-4 h-4 text-forest-900 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Text + leaf icons -->
        <div class="flex-1">
          <p class="text-forest-800 font-medium text-lg leading-snug">
            Each plant is cared
            <span class="inline-flex items-center mx-1">
              <span class="w-8 h-8 bg-forest-100 rounded-full flex items-center justify-center">
                <svg class="w-4 h-4 text-forest-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17 8C8 10 5.9 16.17 3.82 19H5.71c.24-.85.5-1.72.82-2.56A13.79 13.79 0 0112 14.5c.29 0 .59.01.88.04a7.48 7.48 0 00-.88-.04c-1.4 0-2.7.36-3.82.97.33-.97.71-1.88 1.13-2.73.97-.71 2.15-1.13 3.44-1.13 2.1 0 4.24.74 6.25 2.67z" />
                </svg>
              </span>
            </span>
            for by our horticultural experts, so they are as happy as healthy as they get.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
