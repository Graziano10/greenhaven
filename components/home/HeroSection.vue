<script setup lang="ts">
const scrollToContent = () => {
  document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section
    class="relative min-h-[90vh] flex flex-col justify-end overflow-hidden bg-forest-900"
    aria-label="Hero"
  >
    <!-- Background botanical image -->
    <div class="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=1600&q=80"
        alt=""
        aria-hidden="true"
        class="w-full h-full object-cover opacity-40"
        fetchpriority="high"
      >
      <!-- Gradient overlay -->
      <div class="absolute inset-0 bg-gradient-to-b from-forest-900/60 via-forest-900/30 to-forest-950/90" />
    </div>

    <!-- Floating decorative circles -->
    <div class="absolute top-1/4 right-1/4 w-96 h-96 bg-forest-500/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
    <div class="absolute bottom-1/3 left-1/5 w-64 h-64 bg-sage-500/15 rounded-full blur-2xl pointer-events-none" aria-hidden="true" />

    <!-- Main content -->
    <div class="relative section-container pb-16 pt-32">
      <div class="max-w-4xl">
        <!-- Eyebrow -->
        <p class="text-white/70 text-lg font-light tracking-wider mb-2 animate-fade-up">
          Petal power
        </p>

        <!-- Hero headline -->
        <h1 class="text-[clamp(5rem,16vw,12rem)] font-black text-white leading-none tracking-tight animate-fade-up">
          growth
        </h1>

        <!-- Descriptor -->
        <p class="text-white/60 text-base max-w-sm mt-4 leading-relaxed animate-fade-up">
          We're your online houseplant destination. We offer a wide range of houseplants and accessories shipped directly from our greenhouse to yours.
        </p>

        <!-- CTA row -->
        <div class="flex flex-wrap items-end gap-6 mt-10">
          <!-- Stats badge -->
          <div class="bg-forest-800/80 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-3 border border-white/10">
            <div class="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
              <img
                src="https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=100&q=80"
                alt="Plant"
                class="w-full h-full object-cover"
                loading="lazy"
              >
            </div>
            <div>
              <p class="text-white font-bold text-lg leading-none">100+ Plants</p>
              <p class="text-white/50 text-xs mt-1 max-w-[140px] leading-relaxed">
                We want our visitors to be inspired to get their hands dirty
              </p>
            </div>
          </div>

          <!-- CTA Button -->
          <NuxtLink
            to="/shop?category=tropical"
            class="btn-secondary px-7 py-4 text-base font-semibold shadow-botanical"
          >
            Shop tropical plants
          </NuxtLink>
        </div>
      </div>

      <!-- Scroll indicator -->
      <button
        class="absolute right-6 bottom-0 w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition-all duration-200 animate-float"
        aria-label="Scroll down"
        @click="scrollToContent"
      >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </button>
    </div>
  </section>
</template>
