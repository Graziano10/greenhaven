<script setup lang="ts">
const socialLinks = [
  { label: 'Instagram', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Pinterest', href: '#' },
  { label: 'YouTube', href: '#' },
]

const footerColumns = [
  {
    title: 'Shop',
    links: [
      { label: 'Indoor Plants', to: '/shop' },
      { label: 'Pots & Accessories', to: '/shop' },
      { label: 'Gift Bundles', to: '/shop' },
      { label: 'New Arrivals', to: '/shop' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Our Story', to: '/' },
      { label: 'Journal', to: '/blog' },
      { label: 'Contact', to: '/contact' },
      { label: 'Careers', to: '/contact' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Shipping & Returns', to: '/contact' },
      { label: 'Plant Care Guide', to: '/blog' },
      { label: 'FAQs', to: '/contact' },
      { label: 'Help Center', to: '/contact' },
    ],
  },
]

const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-forest-950 text-white mt-24">
    <div class="relative overflow-hidden border-b border-white/10">
      <div class="absolute -top-32 -left-20 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl" />
      <div class="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

      <div class="section-container relative py-16">
        <div class="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p class="text-xs uppercase tracking-[0.2em] text-emerald-100/70 mb-3 font-semibold">GreenHaven Collective</p>
            <h2 class="text-3xl md:text-4xl font-black leading-tight mb-4">Bring premium greenery into every room.</h2>
            <p class="text-white/70 max-w-xl">Weekly care tips, early access to limited plants, and member-only offers crafted for modern plant enthusiasts.</p>
          </div>

          <form class="bg-white rounded-3xl p-3 sm:p-4 flex flex-col sm:flex-row gap-3" @submit.prevent>
            <label for="footer-email" class="sr-only">Email address</label>
            <input
              id="footer-email"
              type="email"
              placeholder="Email address"
              class="flex-1 rounded-2xl border border-forest-100 px-4 py-3 text-forest-900 placeholder:text-forest-500 focus:outline-none focus:ring-2 focus:ring-forest-700"
              autocomplete="email"
            >
            <button type="submit" class="btn-primary px-6 py-3 whitespace-nowrap">Subscribe</button>
          </form>
        </div>
      </div>
    </div>

    <div class="section-container py-14">
      <div class="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
        <div class="lg:col-span-2">
          <NuxtLink to="/" class="inline-flex items-center gap-2 text-2xl font-black mb-4">
            <span class="h-2.5 w-2.5 rounded-full bg-emerald-300" />
            GreenHaven
          </NuxtLink>
          <p class="text-white/65 max-w-sm mb-6">A refined plant destination with greenhouse-fresh quality, fast delivery, and expert care guidance.</p>
          <div class="flex flex-wrap gap-2">
            <a
              v-for="social in socialLinks"
              :key="social.label"
              :href="social.href"
              :aria-label="`Follow us on ${social.label}`"
              class="rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 hover:bg-white hover:text-forest-900 transition-colors"
            >
              {{ social.label }}
            </a>
          </div>
        </div>

        <div v-for="column in footerColumns" :key="column.title">
          <h3 class="font-semibold text-white mb-4">{{ column.title }}</h3>
          <ul class="space-y-3 text-sm text-white/70">
            <li v-for="link in column.links" :key="link.label">
              <NuxtLink :to="link.to" class="hover:text-white transition-colors">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="section-container py-5 text-sm text-white/60 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>© {{ year }} GreenHaven. All rights reserved.</p>
        <div class="flex items-center gap-5">
          <NuxtLink to="/privacy" class="hover:text-white">Privacy</NuxtLink>
          <NuxtLink to="/terms" class="hover:text-white">Terms</NuxtLink>
          <NuxtLink to="/contact" class="hover:text-white">Contact</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>
