<script setup lang="ts">
const logos = ['Urban Jungle Co.', 'Leaf & Loft', 'Verde Studio', 'Botanic Living', 'Plantcare Pro']
</script>

<template>
  <section class="bg-white border-y border-forest-100">
    <div class="section-container py-8">
      <p class="text-center text-xs tracking-[0.24em] uppercase text-forest-700/70 font-semibold mb-5">
        Trusted by interior studios, hotels and plant lovers
      </p>
      <div class="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
        <div
          v-for="logo in logos"
          :key="logo"
          class="rounded-2xl border border-forest-100 bg-cream-100 px-4 py-4 text-center text-sm font-semibold text-forest-800"
        >
          {{ logo }}
        </div>
      </div>
    </div>
  </section>
</template>
