import Stripe from 'stripe'
import { z } from 'zod'

// ---------------------------------------------------------------------------
// Input validation schema — reject malformed / tampered requests early
// ---------------------------------------------------------------------------
const lineItemSchema = z.object({
  productId: z.string().min(1).max(64),
  name: z.string().min(1).max(256),
  // Price comes from the client for display, but in production you would
  // re-fetch prices from your database here to prevent price manipulation.
  price: z.number().positive().max(10_000),
  quantity: z.number().int().positive().max(99),
  image: z.string().url().optional(),
})

const checkoutBodySchema = z.object({
  items: z.array(lineItemSchema).min(1).max(50),
})

// ---------------------------------------------------------------------------
// Handler
// ---------------------------------------------------------------------------
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()

  // Ensure secret key is configured
  if (!config.stripeSecretKey) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Stripe is not configured on this server.',
    })
  }

  // Parse and validate body
  const rawBody = await readBody(event)
  const parseResult = checkoutBodySchema.safeParse(rawBody)

  if (!parseResult.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid request body: ' + parseResult.error.message,
    })
  }

  const { items } = parseResult.data

  // Initialise Stripe with the secret key (server-only)
  const stripe = new Stripe(config.stripeSecretKey, {
    apiVersion: '2023-10-16',
    typescript: true,
  })

  const siteUrl = config.public.siteUrl

  // Build Stripe line items
  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = items.map((item) => ({
    price_data: {
      currency: 'usd',
      product_data: {
        name: item.name,
        ...(item.image ? { images: [item.image] } : {}),
      },
      // Stripe expects amounts in smallest currency unit (cents)
      unit_amount: Math.round(item.price * 100),
    },
    quantity: item.quantity,
  }))

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: lineItems,
    success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/checkout/cancel`,
    // Collect shipping address
    shipping_address_collection: {
      allowed_countries: ['US', 'CA', 'GB', 'AU', 'DE', 'FR', 'IT', 'ES'],
    },
    // Enable automatic tax calculation (configure in Stripe Dashboard)
    // automatic_tax: { enabled: true },
    metadata: {
      source: 'greenhaven-web',
    },
  })

  return { url: session.url }
})
