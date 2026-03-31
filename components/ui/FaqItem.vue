<script setup lang="ts">
const props = defineProps<{
  question: string
  answer: string
  defaultOpen?: boolean
}>()

const isOpen = ref(props.defaultOpen ?? false)
const contentRef = ref<HTMLElement | null>(null)
</script>

<template>
  <div class="border border-cream-200 rounded-2xl overflow-hidden transition-all duration-200 hover:border-forest-200">
    <button
      class="w-full flex items-center justify-between px-6 py-5 text-left gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-500 focus-visible:ring-inset"
      :aria-expanded="isOpen"
      @click="isOpen = !isOpen"
    >
      <span class="font-semibold text-forest-900">{{ question }}</span>
      <div
        class="w-8 h-8 flex-shrink-0 rounded-full border border-forest-200 flex items-center justify-center transition-all duration-300"
        :class="isOpen ? 'bg-forest-900 border-forest-900 rotate-180' : 'bg-white'"
      >
        <svg
          class="w-3.5 h-3.5 transition-colors"
          :class="isOpen ? 'text-white' : 'text-forest-600'"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2.5"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M17 7l-10 10" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M7 7h10v10" />
        </svg>
      </div>
    </button>

    <Transition
      name="accordion"
      @enter="(el) => { (el as HTMLElement).style.height = el.scrollHeight + 'px' }"
      @after-enter="(el) => { (el as HTMLElement).style.height = 'auto' }"
      @leave="(el) => { (el as HTMLElement).style.height = el.scrollHeight + 'px'; nextTick(() => { (el as HTMLElement).style.height = '0' }) }"
    >
      <div v-if="isOpen" class="overflow-hidden">
        <div class="px-6 pb-5 text-forest-600 leading-relaxed text-sm">
          {{ answer }}
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.accordion-enter-active,
.accordion-leave-active {
  transition: height 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.25s ease;
  overflow: hidden;
}
.accordion-enter-from,
.accordion-leave-to {
  height: 0 !important;
  opacity: 0;
}
</style>
