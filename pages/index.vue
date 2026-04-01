<script setup lang="ts">
useSeoMeta({
  title: 'GreenHaven — Premium Houseplants & Botanicals',
  description:
    'Your online houseplant destination. Wide range of houseplants and accessories shipped directly from our greenhouse to yours.',
  ogTitle: 'GreenHaven — Premium Houseplants & Botanicals',
  ogDescription: 'Premium houseplants delivered to your door.',
})
</script>

<template>
  <div>
    <!-- 1. Full-bleed dark hero -->
    <HeroSection />

    <!-- 2. Off-white: storytelling + category grid + new arrivals -->
    <div class="bg-cream-100">
      <StorytellingSection />
      <CategorySection />
      <NewPlantsSection />
    </div>

    <!-- 3. Stats bar — dark -->
    <StatsSection />

    <!-- 4. Indoor collection (white bg) -->
    <IndoorCollectionSection />

    <!-- 5. Why us — bento grid -->
    <WhyUsSection />

    <!-- 6. Bestsellers — dark bg -->
    <BestSellersSection />

    <!-- 7. Testimonials — white -->
    <TestimonialsSection />

    <!-- 8. Quality / video + FAQ -->
    <div class="bg-cream-100">
      <QualitySection />
      <FaqSection />
    </div>

    <!-- 9. Plant tips / blog teaser -->
    <PlantTipsSection />

    <!-- 10. Newsletter CTA -->
    <NewsletterSection />
  </div>
</template>
