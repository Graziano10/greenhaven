<script setup lang="ts">
const stats = [
  { value: '100+', label: 'Rare species', icon: '🌿' },
  { value: '5,000+', label: 'Happy customers', icon: '🧡' },
  { value: '4', label: 'Years of expertise', icon: '🌱' },
  { value: '98%', label: 'Satisfaction rate', icon: '⭐' },
]
</script>

<template>
  <section class="bg-forest-900 text-white py-16" aria-label="Our numbers">
    <div class="section-container">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="text-center group"
        >
          <div class="text-3xl mb-3">{{ stat.icon }}</div>
          <div class="text-4xl md:text-5xl font-black text-white mb-2 group-hover:text-forest-300 transition-colors duration-300">
            {{ stat.value }}
          </div>
          <p class="text-white/50 text-sm font-medium uppercase tracking-widest">
            {{ stat.label }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
