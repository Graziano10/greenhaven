<script setup lang="ts">
// Global layout — header, router view, cart drawer, footer
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <AppHeader />
    <CartDrawer />
    <main class="flex-1">
      <NuxtPage />
    </main>
    <AppFooter />
  </div>
</template>
