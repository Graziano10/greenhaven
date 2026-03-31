import type { CartItem } from '~/types'

/**
 * Composable for Stripe Checkout integration.
 * Creates a server-side session and redirects the browser to Stripe-hosted checkout.
 *
 * SECURITY: The secret key is ONLY used server-side in /server/api/checkout.post.ts.
 * The publishable key is safe to expose to the browser.
 */
export function useStripe() {
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  async function redirectToCheckout(items: CartItem[]): Promise<void> {
    isLoading.value = true
    error.value = null

    try {
      // Validate input before sending to server
      if (!items.length) {
        throw new Error('Cart is empty')
      }

      const lineItems = items.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        image: item.product.image,
      }))

      const response = await $fetch<{ url: string }>('/api/checkout', {
        method: 'POST',
        body: { items: lineItems },
        // $fetch throws on non-2xx, so we're safe from silent failures
      })

      if (!response.url) {
        throw new Error('Invalid checkout session response')
      }

      // Redirect to Stripe Checkout
      window.location.href = response.url
    }
    catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Checkout failed. Please try again.'
      error.value = message
      console.error('[Stripe] Checkout error:', message)
    }
    finally {
      isLoading.value = false
    }
  }

  return {
    isLoading: readonly(isLoading),
    error: readonly(error),
    redirectToCheckout,
  }
}
