<script setup lang="ts">
type Social = {
  label: string
  href: string
  icon: string
  primary?: boolean
}

const socialLinks: Social[] = [
  { label: 'Instagram', href: '#', icon: 'instagram' },
  { label: 'Twitter', href: '#', icon: 'twitter' },
  { label: 'LinkedIn', href: '#', icon: 'linkedin' },
  { label: 'Telegram', href: '#', icon: 'telegram', primary: true },
  { label: 'Pinterest', href: '#', icon: 'pinterest' },
]
const year = new Date().getFullYear()
</script>

<template>
<footer class="bg-forest-900 text-white">
  <!-- TOP -->
  <div class="border-b border-white/5">
    <div class="max-w-6xl mx-auto px-6 py-8">

      <!-- GRID -->
      <div class="grid md:grid-cols-2 gap-12 items-center">

        <!-- LEFT -->
        <div class="text-left">
          <p class="text-xs uppercase tracking-widest text-white/40 mb-4">
            Newsletter
          </p>

          <h2 class="text-3xl md:text-4xl font-medium tracking-tight mb-4 leading-tight">
            Insights for modern plant living
          </h2>

          <p class="text-white/50 text-sm md:text-base max-w-md">
            Carefully curated updates, product drops, and practical guides to elevate your green space.
          </p>
        </div>

        <!-- RIGHT (FORM) -->
        <div class="w-full">
          <form
            class="flex flex-col sm:flex-row gap-3"
            @submit.prevent
          >
            <input
              type="email"
              placeholder="Enter your email"
              class="w-full px-5 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-white/20 focus:border-white/20 transition"
            >

            <button
              class="px-6 py-3.5 rounded-xl bg-white text-black text-sm font-medium hover:bg-white/90 transition active:scale-[0.98]"
            >
              Subscribe
            </button>
          </form>

          <!-- TRUST SIGNAL -->
          <p class="text-xs text-white/30 mt-3">
            No spam. Unsubscribe anytime.
          </p>
        </div>

      </div>

      <!-- SOCIAL -->
      <div class="flex justify-between items-center mt-16 pt-6 border-t border-white/5">

        <div class="flex gap-6 text-sm text-white/40">
          <a
            v-for="social in socialLinks"
            :key="social.label"
            :href="social.href"
            class="hover:text-white transition"
          >
            {{ social.label }}
          </a>
        </div>

      </div>

<div class="mt-8 flex justify-center">
  <div class="inline-flex items-center px-4 py-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm text-[11px] text-white/60 max-w-md text-center leading-relaxed">
    This is a portfolio project for demonstration purposes only. Not a real e-commerce platform and not connected to live services.
  </div>
</div>

    </div>
  </div>

  <!-- BOTTOM -->
  <div class="max-w-6xl mx-auto px-6 py-8">

    <div class="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">

      <p class="tracking-wide">
        © {{ year }} GreenHaven. All rights reserved.
      </p>

      <nav class="flex items-center gap-6">
        <NuxtLink to="/privacy" class="hover:text-white transition">Privacy</NuxtLink>
        <NuxtLink to="/terms" class="hover:text-white transition">Terms</NuxtLink>
        <NuxtLink to="/contact" class="hover:text-white transition">Contact</NuxtLink>
      </nav>

      
    </div>

  </div>
</footer>
</template>
