<script setup lang="ts">
import type { FaqItem } from '~/types'

const faqs: FaqItem[] = [
  {
    id: 'delivery',
    question: 'Ordering for Delivery?',
    answer:
      'We offer same-day delivery within a 20-mile radius of our greenhouse. Orders placed before noon ship the same day. All plants are carefully packaged to survive transit in custom-designed botanical boxes with biodegradable padding.',
  },
  {
    id: 'potting',
    question: 'Potting Services',
    answer:
      'We offer potting on in-store purchases or you are welcome to bring in your own plant and we can pot them for you. There is a fee depending on what supplies are used. Visit us or call us for more details.',
  },
  {
    id: 'shipping',
    question: 'Do we ship plants?',
    answer:
      'Yes! We ship plants to all 50 US states and selected international destinations. Plants are packed the morning of shipment, clearly labeled, and shipped priority to minimize transit time. We guarantee live arrival on all orders.',
  },
  {
    id: 'pickup',
    question: 'Ordering for Pick up?',
    answer:
      'Select "Store Pickup" at checkout and choose your preferred date and time window. Orders are typically ready within 2 hours. You'll receive a confirmation email with pickup instructions.',
  },
]
</script>

<template>
  <section class="bg-cream-100 py-16" aria-label="Frequently asked questions">
    <div class="section-container max-w-3xl">
      <div class="space-y-3">
        <FaqItem
          v-for="(faq, index) in faqs"
          :key="faq.id"
          :question="faq.question"
          :answer="faq.answer"
          :default-open="index === 1"
        />
      </div>
    </div>
  </section>
</template>
