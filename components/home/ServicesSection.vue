<script setup lang="ts">
const services = [
  {
    title: 'Plant Styling Consultation',
    description: 'Get a curated plant plan for home, office, or hospitality spaces with our design team.',
    cta: 'Book a consultation',
  },
  {
    title: 'Corporate Greenery Programs',
    description: 'Monthly delivery and maintenance support for healthier, greener workplaces.',
    cta: 'Explore programs',
  },
  {
    title: 'Plant Care Membership',
    description: 'Priority support, seasonal reminders, and tailored care plans for your collection.',
    cta: 'See membership',
  },
]
</script>

<template>
  <section class="bg-white">
    <div class="section-container py-20">
      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-10">
        <div>
          <p class="text-xs tracking-[0.2em] uppercase text-forest-700/70 font-semibold mb-3">Professional Services</p>
          <h2 class="text-3xl md:text-4xl font-black text-forest-950">Beyond shopping: full-service plant care.</h2>
        </div>
        <NuxtLink to="/contact" class="btn-outline px-5 py-2.5 w-fit">Talk to our experts</NuxtLink>
      </div>

      <div class="grid md:grid-cols-3 gap-5">
        <article
          v-for="service in services"
          :key="service.title"
          class="rounded-3xl border border-forest-100 bg-gradient-to-b from-white to-cream-100 p-7"
        >
          <h3 class="text-xl font-bold text-forest-900 mb-3">{{ service.title }}</h3>
          <p class="text-forest-700 mb-6">{{ service.description }}</p>
          <button class="inline-flex items-center gap-2 text-sm font-semibold text-forest-900 hover:text-forest-700 transition-colors">
            {{ service.cta }}
            <span aria-hidden="true">→</span>
          </button>
        </article>
      </div>
    </div>
  </section>
</template>
