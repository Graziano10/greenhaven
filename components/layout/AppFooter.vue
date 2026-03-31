<script setup lang="ts">
const socialLinks = [
  { label: 'Instagram', href: '#', icon: 'instagram' },
  { label: 'Twitter', href: '#', icon: 'twitter' },
  { label: 'LinkedIn', href: '#', icon: 'linkedin' },
  { label: 'Telegram', href: '#', icon: 'telegram' },
  { label: 'Pinterest', href: '#', icon: 'pinterest' },
]

const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-forest-900 text-white">
    <!-- Community / Newsletter CTA -->
    <div class="relative overflow-hidden">
      <!-- Background botanical pattern -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-0 left-0 w-64 h-64 bg-forest-500 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div class="absolute bottom-0 right-0 w-96 h-96 bg-forest-700 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div class="relative section-container py-20 text-center">
        <!-- Leaf icon -->
        <div class="inline-flex items-center justify-center w-12 h-12 border border-white/20 rounded-full mb-6">
          <svg class="w-6 h-6 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 0c0 4.97 2.015 9 4.5 9S21 12 21 12M12 3v18" />
          </svg>
        </div>

        <h2 class="text-4xl md:text-5xl font-black mb-4">
          Join the community!
        </h2>
        <p class="text-white/60 text-lg mb-10 max-w-md mx-auto">
          Subscribe to GreenHaven to receive monthly plant tips, store updates, promotions &amp; more
        </p>

        <!-- Social links -->
        <div class="flex flex-wrap items-center justify-center gap-2 mb-12">
          <a
            v-for="social in socialLinks"
            :key="social.label"
            :href="social.href"
            class="px-5 py-2.5 rounded-full text-sm font-medium border transition-all duration-200"
            :class="social.label === 'Telegram'
              ? 'bg-white text-forest-900 border-white'
              : 'bg-transparent text-white border-white/30 hover:border-white hover:bg-white/10'"
            :aria-label="`Follow us on ${social.label}`"
          >
            {{ social.label }}
          </a>
        </div>

        <!-- Email signup -->
        <form
          class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          @submit.prevent
        >
          <label class="sr-only" for="newsletter-email">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            placeholder="your@email.com"
            class="flex-1 px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent"
            autocomplete="email"
          >
          <button
            type="submit"
            class="px-6 py-3 bg-white text-forest-900 rounded-full text-sm font-semibold hover:bg-cream-100 transition-colors active:scale-95"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="border-t border-white/10">
      <div class="section-container py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/40">
        <p>©{{ year }} GreenHaven. All Rights Reserved.</p>
        <div class="flex gap-6">
          <NuxtLink to="/privacy" class="hover:text-white/70 transition-colors">Privacy</NuxtLink>
          <NuxtLink to="/terms" class="hover:text-white/70 transition-colors">Terms</NuxtLink>
          <NuxtLink to="/contact" class="hover:text-white/70 transition-colors">Contact</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>
