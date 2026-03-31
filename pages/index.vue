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
    <HeroSection />

    <!-- Off-white background sections -->
    <div class="bg-cream-100">
      <StorytellingSection />
      <CategorySection />
      <NewPlantsSection />
    </div>

    <IndoorCollectionSection />

    <div class="bg-cream-100">
      <QualitySection />
      <FaqSection />
    </div>
  </div>
</template>
