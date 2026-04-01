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

    <!-- 2. Trust + storytelling + catalog -->
    <TrustLogosSection />

    <div class="bg-cream-100">
      <StorytellingSection />
      <CategorySection />
      <NewPlantsSection />
    </div>

    <!-- 3. Credibility + collections -->
    <StatsSection />
    <IndoorCollectionSection />
    <WhyUsSection />

    <!-- 4. Commercial section -->
    <ServicesSection />

    <!-- 5. Conversion + trust -->
    <BestSellersSection />
    <TestimonialsSection />

    <div class="bg-cream-100">
      <QualitySection />
      <FaqSection />
    </div>

    <PlantTipsSection />
    <NewsletterSection />
  </div>
</template>
