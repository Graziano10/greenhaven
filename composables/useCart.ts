import type { Product } from '~/types'
import { useCartStore } from '~/stores/cart'

/**
 * Thin composable wrapper around the cart store.
 * Exposes reactive state and helpers for use in components.
 */
export function useCart() {
  const store = useCartStore()

  const { items, isOpen, itemCount, subtotal, isEmpty } = storeToRefs(store)

  function addToCart(product: Product, quantity = 1) {
    store.addItem(product, quantity)
    // Brief visual feedback — auto-open the cart drawer
    store.openCart()
  }

  function removeFromCart(productId: string) {
    store.removeItem(productId)
  }

  function updateQuantity(productId: string, quantity: number) {
    store.updateQuantity(productId, quantity)
  }

  function clearCart() {
    store.clearCart()
  }

  function isInCart(productId: string): boolean {
    return store.items.some((i) => i.product.id === productId)
  }

  function getItemQuantity(productId: string): number {
    return store.items.find((i) => i.product.id === productId)?.quantity ?? 0
  }

  const formattedSubtotal = computed(() =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(subtotal.value),
  )

  return {
    items,
    isOpen,
    itemCount,
    subtotal,
    isEmpty,
    formattedSubtotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    getItemQuantity,
    openCart: store.openCart,
    closeCart: store.closeCart,
    toggleCart: store.toggleCart,
  }
}
