<script setup lang="ts">
import { useCart } from '~/composables/useCart'

useSeoMeta({ title: 'Order Confirmed — GreenHaven' })

const { clearCart } = useCart()
const route = useRoute()

// Clear cart after successful payment
onMounted(() => {
  clearCart()
})

const sessionId = computed(() => route.query.session_id as string | undefined)
</script>

<template>
  <div class="bg-cream-100 min-h-screen flex items-center justify-center px-4">
    <div class="max-w-lg w-full text-center">
      <!-- Success animation -->
      <div class="w-24 h-24 bg-forest-900 rounded-full flex items-center justify-center mx-auto mb-8 shadow-botanical">
        <svg class="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h1 class="text-4xl font-black text-forest-900 mb-4">
        Order Confirmed!
      </h1>
      <p class="text-forest-600 text-lg mb-2">
        Thank you for your purchase 🌱
      </p>
      <p class="text-forest-500 text-sm mb-8 leading-relaxed">
        Your plants are being carefully packed and will be on their way soon. You'll receive a confirmation email with tracking information.
      </p>

      <div v-if="sessionId" class="bg-white rounded-2xl px-5 py-3 border border-cream-200 mb-8 text-xs text-forest-400 break-all">
        Order reference: {{ sessionId }}
      </div>

      <div class="flex flex-col sm:flex-row gap-3 justify-center">
        <NuxtLink to="/shop" class="btn-primary px-8 py-4 text-base">
          Continue Shopping
        </NuxtLink>
        <NuxtLink to="/" class="btn-outline px-8 py-4 text-base">
          Back to Home
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
