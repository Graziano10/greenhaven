import { defineStore } from 'pinia'
import type { CartItem, Product } from '~/types'

/**
 * Cart store — state is persisted in localStorage via VueUse useLocalStorage.
 * The store is isomorphic: on SSR the storage falls back to memory.
 */
export const useCartStore = defineStore('cart', () => {
  // Persist cart items across page loads
  const persistedItems = useLocalStorage<CartItem[]>('gh-cart-items', [])

  const items = ref<CartItem[]>(persistedItems.value)
  const isOpen = ref(false)

  // Keep localStorage in sync
  watch(items, (val) => {
    persistedItems.value = val
  }, { deep: true })

  // ---------------------------------------------------------------------------
  // Computed
  // ---------------------------------------------------------------------------
  const itemCount = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0),
  )

  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
  )

  const isEmpty = computed(() => items.value.length === 0)

  // ---------------------------------------------------------------------------
  // Actions
  // ---------------------------------------------------------------------------
  function addItem(product: Product, quantity = 1) {
    const existing = items.value.find((i) => i.product.id === product.id)
    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, product.stock)
    }
    else {
      items.value.push({ product, quantity: Math.min(quantity, product.stock) })
    }
  }

  function removeItem(productId: string) {
    const index = items.value.findIndex((i) => i.product.id === productId)
    if (index !== -1) {
      items.value.splice(index, 1)
    }
  }

  function updateQuantity(productId: string, quantity: number) {
    const item = items.value.find((i) => i.product.id === productId)
    if (!item) return
    if (quantity <= 0) {
      removeItem(productId)
    }
    else {
      item.quantity = Math.min(quantity, item.product.stock)
    }
  }

  function clearCart() {
    items.value = []
  }

  function openCart() {
    isOpen.value = true
  }

  function closeCart() {
    isOpen.value = false
  }

  function toggleCart() {
    isOpen.value = !isOpen.value
  }

  return {
    items,
    isOpen,
    itemCount,
    subtotal,
    isEmpty,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    openCart,
    closeCart,
    toggleCart,
  }
})
