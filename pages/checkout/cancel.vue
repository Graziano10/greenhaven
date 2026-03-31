<script setup lang="ts">
useSeoMeta({ title: 'Checkout Cancelled — GreenHaven' })
</script>

<template>
  <div class="bg-cream-100 min-h-screen flex items-center justify-center px-4">
    <div class="max-w-lg w-full text-center">
      <div class="w-24 h-24 bg-cream-200 rounded-full flex items-center justify-center mx-auto mb-8">
        <svg class="w-12 h-12 text-forest-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      </div>

      <h1 class="text-4xl font-black text-forest-900 mb-4">
        Checkout Cancelled
      </h1>
      <p class="text-forest-600 mb-8 leading-relaxed">
        No worries — your cart has been saved. Come back whenever you're ready to complete your purchase.
      </p>

      <div class="flex flex-col sm:flex-row gap-3 justify-center">
        <NuxtLink to="/cart" class="btn-primary px-8 py-4 text-base">
          Return to Cart
        </NuxtLink>
        <NuxtLink to="/shop" class="btn-outline px-8 py-4 text-base">
          Keep Shopping
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
