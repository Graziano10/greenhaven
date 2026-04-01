<script setup lang="ts">
import { useCart } from '~/composables/useCart'
import { useStripe } from '~/composables/useStripe'

const {
  items,
  isOpen,
  itemCount,
  formattedSubtotal,
  isEmpty,
  removeFromCart,
  updateQuantity,
  closeCart,
} = useCart()

const { isLoading, error, redirectToCheckout } = useStripe()

const cartStore = useCartStore()

async function handleCheckout() {
  await redirectToCheckout(cartStore.items)
}

// Trap focus when drawer is open
const drawerRef = ref<HTMLElement | null>(null)
</script>

<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <Transition name="fade">
      <div
        v-if="isOpen"
        class="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
        aria-hidden="true"
        @click="closeCart"
      />
    </Transition>

    <!-- Drawer -->
    <Transition name="slide-right">
      <aside
        v-if="isOpen"
        ref="drawerRef"
        class="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 flex flex-col shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <!-- Header -->
        <div class="flex items-center justify-between p-6 border-b border-cream-200">
          <div class="flex items-center gap-3">
            <h2 class="text-xl font-bold text-forest-900">
              Cart
            </h2>
            <span
              v-if="itemCount > 0"
              class="bg-forest-900 text-white text-xs font-bold px-2 py-0.5 rounded-full"
            >
              {{ itemCount }}
            </span>
          </div>
          <button
            class="w-9 h-9 flex items-center justify-center rounded-full hover:bg-cream-100 transition-colors"
            aria-label="Close cart"
            @click="closeCart"
          >
            <svg class="w-5 h-5 text-forest-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Empty state -->
        <div v-if="isEmpty" class="flex-1 flex flex-col items-center justify-center gap-4 p-8 text-center">
          <div class="w-20 h-20 bg-cream-100 rounded-full flex items-center justify-center">
            <svg class="w-10 h-10 text-forest-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <div>
            <p class="text-lg font-semibold text-forest-900">
              Your cart is empty
            </p>
            <p class="text-sm text-forest-500 mt-1">
              Add some plants to get started
            </p>
          </div>
          <NuxtLink
            to="/shop"
            class="btn-primary px-6 py-3 text-sm"
            @click="closeCart"
          >
            Browse Plants
          </NuxtLink>
        </div>

        <!-- Items list -->
        <div v-else class="flex-1 overflow-y-auto p-6 space-y-4">
          <TransitionGroup name="cart-item" tag="div" class="space-y-4">
            <div
              v-for="item in items"
              :key="item.product.id"
              class="flex gap-4 p-4 bg-cream-50 rounded-2xl"
            >
              <!-- Image -->
              <NuxtLink :to="`/product/${item.product.slug}`" @click="closeCart">
                <img
                  :src="item.product.image"
                  :alt="item.product.name"
                  class="w-20 h-20 object-cover rounded-xl flex-shrink-0"
                  loading="lazy"
                >
              </NuxtLink>

              <!-- Details -->
              <div class="flex-1 min-w-0">
                <NuxtLink
                  :to="`/product/${item.product.slug}`"
                  class="font-semibold text-forest-900 text-sm hover:text-forest-600 transition-colors line-clamp-2"
                  @click="closeCart"
                >
                  {{ item.product.name }}
                </NuxtLink>
                <p class="text-forest-600 font-bold mt-1">
                  ${{ item.product.price.toFixed(2) }}
                </p>

                <!-- Quantity controls -->
                <div class="flex items-center gap-2 mt-2">
                  <button
                    class="w-7 h-7 rounded-full border border-forest-200 flex items-center justify-center hover:bg-forest-900 hover:text-white hover:border-forest-900 transition-all text-forest-700"
                    :aria-label="`Decrease quantity of ${item.product.name}`"
                    @click="updateQuantity(item.product.id, item.quantity - 1)"
                  >
                    <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M20 12H4" />
                    </svg>
                  </button>
                  <span class="text-sm font-medium w-5 text-center">{{ item.quantity }}</span>
                  <button
                    class="w-7 h-7 rounded-full border border-forest-200 flex items-center justify-center hover:bg-forest-900 hover:text-white hover:border-forest-900 transition-all text-forest-700"
                    :aria-label="`Increase quantity of ${item.product.name}`"
                    @click="updateQuantity(item.product.id, item.quantity + 1)"
                  >
                    <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>

              <!-- Remove -->
              <button
                class="self-start w-7 h-7 flex items-center justify-center rounded-full hover:bg-red-50 hover:text-red-500 text-forest-400 transition-colors"
                :aria-label="`Remove ${item.product.name} from cart`"
                @click="removeFromCart(item.product.id)"
              >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </TransitionGroup>
        </div>

        <!-- Footer with total and checkout -->
        <div v-if="!isEmpty" class="border-t border-cream-200 p-6 space-y-4">
          <!-- Error message -->
          <p v-if="error" class="text-red-600 text-sm bg-red-50 px-4 py-2 rounded-xl">
            {{ error }}
          </p>

          <!-- Subtotal -->
          <div class="flex items-center justify-between text-sm">
            <span class="text-forest-600">Subtotal</span>
            <span class="font-bold text-forest-900 text-lg">{{ formattedSubtotal }}</span>
          </div>
          <p class="text-xs text-forest-400">
            Shipping & taxes calculated at checkout
          </p>

          <!-- Checkout button -->
          <button
            :disabled="isLoading"
            class="w-full btn-primary py-4 text-base font-semibold rounded-2xl disabled:opacity-60 disabled:cursor-not-allowed"
            @click="handleCheckout"
          >
            <span v-if="isLoading" class="flex items-center gap-2">
              <svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Processing…
            </span>
            <span v-else>Checkout with Stripe</span>
          </button>

          <NuxtLink
            to="/cart"
            class="block text-center text-sm text-forest-600 hover:text-forest-900 transition-colors py-2"
            @click="closeCart"
          >
            View full cart
          </NuxtLink>
        </div>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}
.slide-right-enter-from,
.slide-right-leave-to {
  transform: translateX(100%);
}

.cart-item-enter-active,
.cart-item-leave-active {
  transition: all 0.3s ease;
}
.cart-item-enter-from,
.cart-item-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
