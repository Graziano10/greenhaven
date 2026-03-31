<script setup lang="ts">
import { useCart } from '~/composables/useCart'

const { itemCount, toggleCart } = useCart()
const route = useRoute()
const isMobileMenuOpen = ref(false)

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Contact', to: '/contact' },
  { label: 'Blog', to: '/blog' },
]

function isActive(path: string) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

// Close mobile menu on route change
watch(() => route.path, () => { isMobileMenuOpen.value = false })
</script>

<template>
  <header class="sticky top-0 z-50 py-4 px-4 sm:px-6">
    <nav
      class="max-w-7xl mx-auto flex items-center justify-between bg-white/90 backdrop-blur-md rounded-full px-3 py-2 shadow-soft border border-white/50"
      aria-label="Main navigation"
    >
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-2 pl-2 flex-shrink-0" aria-label="GreenHaven home">
        <div class="w-8 h-8 bg-forest-900 rounded-full flex items-center justify-center">
          <svg class="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 0c0 4.97 2.015 9 4.5 9S21 12 21 12M12 3v18" />
          </svg>
        </div>
      </NuxtLink>

      <!-- Desktop Nav Links -->
      <div class="hidden md:flex items-center gap-1">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
          :class="isActive(link.to)
            ? 'bg-forest-900 text-white'
            : 'text-forest-700 hover:bg-forest-50'"
        >
          {{ link.label }}
        </NuxtLink>
      </div>

      <!-- Right Actions -->
      <div class="flex items-center gap-1">
        <!-- Search -->
        <NuxtLink
          to="/shop"
          class="w-9 h-9 flex items-center justify-center rounded-full text-forest-700 hover:bg-forest-50 transition-colors"
          aria-label="Search plants"
        >
          <svg class="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </NuxtLink>

        <!-- Shop pill -->
        <NuxtLink
          to="/shop"
          class="hidden sm:flex px-4 py-2 rounded-full text-sm font-medium text-forest-700 hover:bg-forest-50 transition-colors"
        >
          Shop
        </NuxtLink>

        <!-- Cart -->
        <button
          class="relative w-9 h-9 flex items-center justify-center rounded-full text-forest-700 hover:bg-forest-50 transition-colors"
          aria-label="Open cart"
          @click="toggleCart"
        >
          <svg class="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <Transition name="badge">
            <span
              v-if="itemCount > 0"
              class="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-forest-900 text-white text-[10px] font-bold rounded-full flex items-center justify-center"
            >
              {{ itemCount > 9 ? '9+' : itemCount }}
            </span>
          </Transition>
        </button>

        <!-- Log in -->
        <NuxtLink
          to="/login"
          class="hidden sm:flex px-4 py-2 rounded-full text-sm font-medium text-forest-700 hover:bg-forest-50 transition-colors"
        >
          Log in
        </NuxtLink>

        <!-- Mobile menu button -->
        <button
          class="md:hidden w-9 h-9 flex items-center justify-center rounded-full text-forest-700 hover:bg-forest-50 transition-colors"
          :aria-expanded="isMobileMenuOpen"
          aria-label="Toggle menu"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <svg v-if="!isMobileMenuOpen" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </nav>

    <!-- Mobile menu -->
    <Transition name="slide-down">
      <div
        v-if="isMobileMenuOpen"
        class="md:hidden mt-2 max-w-7xl mx-auto bg-white rounded-3xl shadow-card px-4 py-4 border border-cream-200"
      >
        <div class="flex flex-col gap-1">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="px-4 py-3 rounded-2xl text-sm font-medium transition-colors"
            :class="isActive(link.to)
              ? 'bg-forest-900 text-white'
              : 'text-forest-700 hover:bg-cream-100'"
          >
            {{ link.label }}
          </NuxtLink>
          <NuxtLink to="/shop" class="px-4 py-3 rounded-2xl text-sm font-medium text-forest-700 hover:bg-cream-100 transition-colors">
            Shop
          </NuxtLink>
          <NuxtLink to="/login" class="px-4 py-3 rounded-2xl text-sm font-medium text-forest-700 hover:bg-cream-100 transition-colors">
            Log in
          </NuxtLink>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.badge-enter-active,
.badge-leave-active {
  transition: all 0.2s ease;
}
.badge-enter-from,
.badge-leave-to {
  opacity: 0;
  transform: scale(0);
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.25s ease;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.w-4\.5 {
  width: 1.125rem;
}
.h-4\.5 {
  height: 1.125rem;
}
.w-4\.5.h-4\.5 {
  width: 1.125rem;
  height: 1.125rem;
}
</style>
