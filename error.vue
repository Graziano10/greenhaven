<script setup lang="ts">
const props = defineProps<{
  error: {
    statusCode: number
    message: string
  }
}>()

const handleError = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="bg-cream-100 min-h-screen flex items-center justify-center px-4">
    <div class="text-center max-w-lg">
      <p class="text-8xl font-black text-forest-200 mb-4">
        {{ error.statusCode }}
      </p>
      <h1 class="text-3xl font-bold text-forest-900 mb-3">
        {{ error.statusCode === 404 ? 'Page not found' : 'Something went wrong' }}
      </h1>
      <p class="text-forest-500 mb-8">
        {{ error.statusCode === 404
          ? "We couldn't find what you're looking for."
          : error.message }}
      </p>
      <button class="btn-primary px-8 py-4 text-base" @click="handleError">
        Back to Home
      </button>
    </div>
  </div>
</template>
