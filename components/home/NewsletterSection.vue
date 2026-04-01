<script setup lang="ts">
const email = ref('')
const submitted = ref(false)
const isLoading = ref(false)

async function handleSubmit() {
  if (!email.value || !email.value.includes('@')) return
  isLoading.value = true
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 800))
  submitted.value = true
  isLoading.value = false
}
</script>

<template>
  <section class="relative overflow-hidden bg-forest-900 py-20" aria-label="Newsletter signup">
    <!-- Decorative leaves -->
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div class="absolute -top-12 -left-12 w-64 h-64 bg-forest-700/40 rounded-full blur-3xl" />
      <div class="absolute -bottom-12 -right-12 w-96 h-96 bg-sage-600/20 rounded-full blur-3xl" />
    </div>

    <div class="relative section-container">
      <div class="max-w-2xl mx-auto text-center">
        <span class="text-4xl mb-4 block">🌱</span>
        <h2 class="text-4xl md:text-5xl font-black text-white mb-4">
          Get plant tips in<br>your inbox
        </h2>
        <p class="text-white/50 mb-10 leading-relaxed">
          Join 5,000+ plant parents who receive our weekly care guides, seasonal picks, and exclusive offers.
        </p>

        <!-- Success state -->
        <Transition name="fade" mode="out-in">
          <div v-if="submitted" class="bg-white/10 border border-white/20 rounded-3xl px-8 py-10">
            <div class="text-5xl mb-4">🎉</div>
            <h3 class="text-2xl font-bold text-white mb-2">You're in!</h3>
            <p class="text-white/60">Check your inbox for a welcome gift from our greenhouse.</p>
          </div>

          <!-- Form -->
          <form v-else class="flex flex-col sm:flex-row gap-3" @submit.prevent="handleSubmit">
            <label class="sr-only" for="footer-email">Email address</label>
            <input
              id="footer-email"
              v-model="email"
              type="email"
              placeholder="Enter your email address"
              required
              autocomplete="email"
              class="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-transparent"
            >
            <button
              type="submit"
              :disabled="isLoading"
              class="px-8 py-4 bg-white text-forest-900 rounded-full text-sm font-bold hover:bg-cream-100 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex-shrink-0"
            >
              <span v-if="isLoading" class="flex items-center gap-2">
                <svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Subscribing…
              </span>
              <span v-else>Subscribe free</span>
            </button>
          </form>
        </Transition>

        <p class="text-white/30 text-xs mt-5">No spam. Unsubscribe at any time.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from,
.fade-leave-to { opacity: 0; }
</style>
