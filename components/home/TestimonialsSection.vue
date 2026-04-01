<script setup lang="ts">
const testimonials = [
  {
    id: 1,
    name: 'Sophia Müller',
    role: 'Interior designer',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80',
    rating: 5,
    text: 'Every single plant arrived perfectly packaged. The Monstera I ordered was even bigger than I expected — it transformed my living room immediately. GreenHaven is my go-to shop for all things botanical.',
    plant: 'Monstera Deliciosa',
  },
  {
    id: 2,
    name: 'Marco Rossi',
    role: 'Plant enthusiast',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80',
    rating: 5,
    text: 'I was skeptical about ordering plants online, but GreenHaven completely changed my mind. The care guides are spot-on and the potting service saved me so much time. Absolutely outstanding.',
    plant: 'Fiddle-Leaf Fig',
  },
  {
    id: 3,
    name: 'Amara Johnson',
    role: 'Pet owner & plant mom',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80',
    rating: 5,
    text: 'As a cat owner finding pet-safe plants is always stressful. GreenHaven\'s pet-friendly filter made shopping a breeze. My Peperomia collection is thriving and my cats are totally safe.',
    plant: 'Peperomia Collection',
  },
]

const activeIndex = ref(0)

function prev() {
  activeIndex.value = (activeIndex.value - 1 + testimonials.length) % testimonials.length
}
function next() {
  activeIndex.value = (activeIndex.value + 1) % testimonials.length
}
</script>

<template>
  <section class="bg-white py-20" aria-label="Customer testimonials">
    <div class="section-container">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
        <div>
          <p class="text-forest-500 text-sm font-medium uppercase tracking-widest mb-2">What clients say</p>
          <h2 class="text-4xl md:text-5xl font-black text-forest-900">
            Loved by plant<br>parents worldwide
          </h2>
        </div>
        <!-- Nav arrows -->
        <div class="flex gap-3">
          <button
            class="w-12 h-12 rounded-full border border-forest-200 flex items-center justify-center text-forest-700 hover:bg-forest-900 hover:text-white hover:border-forest-900 transition-all duration-200 active:scale-90"
            aria-label="Previous testimonial"
            @click="prev"
          >
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            class="w-12 h-12 rounded-full border border-forest-200 flex items-center justify-center text-forest-700 hover:bg-forest-900 hover:text-white hover:border-forest-900 transition-all duration-200 active:scale-90"
            aria-label="Next testimonial"
            @click="next"
          >
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Cards grid — show all on desktop, one at a time on mobile -->
      <div class="hidden md:grid grid-cols-3 gap-6">
        <div
          v-for="(t, i) in testimonials"
          :key="t.id"
          class="relative bg-cream-50 rounded-3xl p-7 border border-cream-200 flex flex-col gap-5 hover:shadow-card transition-shadow duration-300"
        >
          <!-- Quote mark -->
          <div class="absolute top-5 right-6 text-6xl text-forest-100 font-serif leading-none select-none">"</div>

          <!-- Stars -->
          <div class="flex gap-1">
            <svg v-for="s in t.rating" :key="s" class="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>

          <p class="text-forest-700 leading-relaxed text-sm flex-1 relative z-10">
            "{{ t.text }}"
          </p>

          <!-- Author -->
          <div class="flex items-center gap-3 pt-2 border-t border-cream-200">
            <img
              :src="t.avatar"
              :alt="t.name"
              class="w-10 h-10 rounded-full object-cover flex-shrink-0"
              loading="lazy"
            >
            <div>
              <p class="font-semibold text-forest-900 text-sm">{{ t.name }}</p>
              <p class="text-forest-400 text-xs">{{ t.role }} · {{ t.plant }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Mobile: single card with transition -->
      <div class="md:hidden">
        <Transition name="slide-fade" mode="out-in">
          <div
            :key="activeIndex"
            class="bg-cream-50 rounded-3xl p-7 border border-cream-200 flex flex-col gap-5"
          >
            <div class="flex gap-1">
              <svg v-for="s in testimonials[activeIndex].rating" :key="s" class="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>
            <p class="text-forest-700 leading-relaxed text-sm">
              "{{ testimonials[activeIndex].text }}"
            </p>
            <div class="flex items-center gap-3 pt-2 border-t border-cream-200">
              <img :src="testimonials[activeIndex].avatar" :alt="testimonials[activeIndex].name" class="w-10 h-10 rounded-full object-cover" loading="lazy">
              <div>
                <p class="font-semibold text-forest-900 text-sm">{{ testimonials[activeIndex].name }}</p>
                <p class="text-forest-400 text-xs">{{ testimonials[activeIndex].role }}</p>
              </div>
            </div>
          </div>
        </Transition>

        <!-- Dots -->
        <div class="flex justify-center gap-2 mt-6">
          <button
            v-for="(_, i) in testimonials"
            :key="i"
            class="h-2 rounded-full transition-all duration-300"
            :class="i === activeIndex ? 'w-8 bg-forest-900' : 'w-2 bg-forest-200'"
            :aria-label="`Go to testimonial ${i + 1}`"
            @click="activeIndex = i"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
}
.slide-fade-enter-from {
  opacity: 0;
  transform: translateX(20px);
}
.slide-fade-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>
