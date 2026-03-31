<script setup lang="ts">
import { useCart } from '~/composables/useCart'
import { useStripe } from '~/composables/useStripe'

useSeoMeta({ title: 'Cart — GreenHaven' })

const {
  items,
  isEmpty,
  formattedSubtotal,
  subtotal,
  removeFromCart,
  updateQuantity,
  clearCart,
} = useCart()

const cartStore = useCartStore()
const { isLoading, error, redirectToCheckout } = useStripe()

async function handleCheckout() {
  await redirectToCheckout(cartStore.items)
}

const shippingThreshold = 75
const shippingCost = computed(() => subtotal.value >= shippingThreshold ? 0 : 9.99)
const total = computed(() => subtotal.value + shippingCost.value)

const formattedTotal = computed(() =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(total.value),
)

const freeShippingProgress = computed(() =>
  Math.min((subtotal.value / shippingThreshold) * 100, 100),
)
</script>

<template>
  <div class="bg-cream-100 min-h-screen py-10">
    <div class="section-container">
      <h1 class="text-4xl font-black text-forest-900 mb-8">
        Your Cart
      </h1>

      <!-- Empty state -->
      <div v-if="isEmpty" class="py-24 text-center">
        <div class="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-soft">
          <svg class="w-12 h-12 text-forest-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h2 class="text-2xl font-semibold text-forest-900 mb-3">
          Your cart is empty
        </h2>
        <p class="text-forest-500 mb-8">
          Add some beautiful plants to get started
        </p>
        <NuxtLink to="/shop" class="btn-primary px-8 py-4 text-base">
          Browse Plants
        </NuxtLink>
      </div>

      <!-- Cart content -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Items list -->
        <div class="lg:col-span-2 space-y-4">
          <!-- Free shipping bar -->
          <div class="bg-white rounded-2xl p-5 border border-cream-200">
            <div class="flex items-center justify-between text-sm mb-3">
              <span class="text-forest-700 font-medium">
                <span v-if="shippingCost === 0" class="text-sage-600 font-semibold">🎉 You have free shipping!</span>
                <span v-else>
                  Add
                  <strong>${{ (shippingThreshold - subtotal).toFixed(2) }}</strong>
                  more for free shipping
                </span>
              </span>
              <span class="text-forest-500">${{ shippingThreshold }}</span>
            </div>
            <div class="h-2 bg-cream-200 rounded-full overflow-hidden">
              <div
                class="h-full bg-forest-900 rounded-full transition-all duration-500"
                :style="{ width: freeShippingProgress + '%' }"
              />
            </div>
          </div>

          <!-- Cart items -->
          <TransitionGroup name="list" tag="div" class="space-y-4">
            <div
              v-for="item in items"
              :key="item.product.id"
              class="bg-white rounded-3xl p-5 border border-cream-200 flex gap-5"
            >
              <!-- Image -->
              <NuxtLink :to="`/product/${item.product.slug}`" class="flex-shrink-0">
                <img
                  :src="item.product.image"
                  :alt="item.product.name"
                  class="w-24 h-24 rounded-2xl object-cover"
                  loading="lazy"
                >
              </NuxtLink>

              <!-- Details -->
              <div class="flex-1 min-w-0">
                <div class="flex items-start justify-between gap-4">
                  <div>
                    <NuxtLink
                      :to="`/product/${item.product.slug}`"
                      class="font-semibold text-forest-900 hover:text-forest-600 transition-colors"
                    >
                      {{ item.product.name }}
                    </NuxtLink>
                    <p class="text-sm text-forest-500 mt-0.5">
                      {{ item.product.shortDescription }}
                    </p>
                  </div>
                  <button
                    class="text-forest-400 hover:text-red-500 transition-colors flex-shrink-0"
                    :aria-label="`Remove ${item.product.name}`"
                    @click="removeFromCart(item.product.id)"
                  >
                    <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>

                <div class="flex items-center justify-between mt-4">
                  <!-- Quantity -->
                  <div class="flex items-center gap-2 bg-cream-100 rounded-full px-3 py-1.5">
                    <button
                      class="w-6 h-6 rounded-full hover:bg-white flex items-center justify-center text-forest-700 transition-colors"
                      :aria-label="`Decrease quantity of ${item.product.name}`"
                      @click="updateQuantity(item.product.id, item.quantity - 1)"
                    >
                      <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M20 12H4" />
                      </svg>
                    </button>
                    <span class="font-medium text-sm w-5 text-center">{{ item.quantity }}</span>
                    <button
                      class="w-6 h-6 rounded-full hover:bg-white flex items-center justify-center text-forest-700 transition-colors"
                      :aria-label="`Increase quantity of ${item.product.name}`"
                      @click="updateQuantity(item.product.id, item.quantity + 1)"
                    >
                      <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>

                  <!-- Line total -->
                  <span class="font-bold text-forest-900">
                    ${{ (item.product.price * item.quantity).toFixed(2) }}
                  </span>
                </div>
              </div>
            </div>
          </TransitionGroup>

          <!-- Clear cart -->
          <div class="text-right">
            <button
              class="text-sm text-forest-400 hover:text-red-500 transition-colors"
              @click="clearCart"
            >
              Clear cart
            </button>
          </div>
        </div>

        <!-- Order summary -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-3xl p-6 border border-cream-200 sticky top-24 space-y-4">
            <h2 class="text-xl font-bold text-forest-900">
              Order Summary
            </h2>

            <div class="space-y-3 text-sm">
              <div class="flex justify-between text-forest-700">
                <span>Subtotal</span>
                <span>{{ formattedSubtotal }}</span>
              </div>
              <div class="flex justify-between text-forest-700">
                <span>Shipping</span>
                <span :class="shippingCost === 0 ? 'text-sage-600 font-semibold' : ''">
                  {{ shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}` }}
                </span>
              </div>
              <div class="flex justify-between text-forest-700">
                <span>Tax</span>
                <span class="text-forest-400">Calculated at checkout</span>
              </div>
            </div>

            <hr class="border-cream-200">

            <div class="flex justify-between font-bold text-lg text-forest-900">
              <span>Total</span>
              <span>{{ formattedTotal }}</span>
            </div>

            <!-- Error -->
            <p v-if="error" class="text-red-600 text-sm bg-red-50 px-4 py-2 rounded-xl">
              {{ error }}
            </p>

            <!-- Checkout -->
            <button
              :disabled="isLoading"
              class="w-full btn-primary py-4 font-semibold rounded-2xl text-base disabled:opacity-60 disabled:cursor-not-allowed"
              @click="handleCheckout"
            >
              <span v-if="isLoading" class="flex items-center justify-center gap-2">
                <svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Redirecting…
              </span>
              <span v-else>Proceed to Checkout</span>
            </button>

            <div class="flex items-center justify-center gap-3 text-xs text-forest-400">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Secure checkout via Stripe
            </div>

            <NuxtLink to="/shop" class="block text-center text-sm text-forest-500 hover:text-forest-900 transition-colors">
              ← Continue Shopping
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>
