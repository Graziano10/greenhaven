<script setup lang="ts">
useSeoMeta({
  title: 'Contact Us — GreenHaven',
  description: 'Get in touch with our team. We\'re happy to help with plant care questions, orders, potting services and more.',
})

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const isLoading = ref(false)
const submitted = ref(false)
const error = ref<string | null>(null)

const subjects = [
  'Order inquiry',
  'Plant care advice',
  'Potting service',
  'Delivery question',
  'Return / refund',
  'Wholesale',
  'Other',
]

async function handleSubmit() {
  if (!form.name || !form.email || !form.message) {
    error.value = 'Please fill in all required fields.'
    return
  }
  error.value = null
  isLoading.value = true
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1000))
  isLoading.value = false
  submitted.value = true
}

const infoCards = [
  {
    icon: '📍',
    title: 'Visit us',
    lines: ['42 Greenhouse Lane', 'Portland, OR 97201', 'United States'],
    cta: { label: 'Get directions', href: '#map' },
  },
  {
    icon: '📞',
    title: 'Call us',
    lines: ['+1 (503) 555-0184', 'Mon – Fri, 9 am – 6 pm', 'Sat, 10 am – 4 pm'],
    cta: { label: 'Call now', href: 'tel:+15035550184' },
  },
  {
    icon: '✉️',
    title: 'Email us',
    lines: ['hello@greenhaven.com', 'We reply within 24 hours', ''],
    cta: { label: 'Send email', href: 'mailto:hello@greenhaven.com' },
  },
]

const hours = [
  { day: 'Monday – Friday', time: '9:00 am – 6:00 pm' },
  { day: 'Saturday', time: '10:00 am – 4:00 pm' },
  { day: 'Sunday', time: 'Closed' },
]
</script>

<template>
  <div class="bg-cream-100">
    <!-- Hero -->
    <div class="bg-forest-900 text-white">
      <div class="section-container py-20">
        <p class="text-forest-400 text-sm font-medium uppercase tracking-widest mb-3">Get in touch</p>
        <h1 class="text-5xl md:text-6xl font-black leading-tight mb-4">
          We'd love to<br>hear from you
        </h1>
        <p class="text-white/60 max-w-md leading-relaxed">
          Whether it's a question about your order, plant care advice, or a wholesale enquiry — our team is here to help.
        </p>
      </div>
    </div>

    <!-- Info cards -->
    <div class="section-container -mt-8 relative z-10">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div
          v-for="card in infoCards"
          :key="card.title"
          class="bg-white rounded-3xl p-7 shadow-soft border border-cream-200 flex flex-col gap-4"
        >
          <span class="text-3xl">{{ card.icon }}</span>
          <div>
            <h3 class="font-bold text-forest-900 text-lg mb-2">{{ card.title }}</h3>
            <div class="space-y-0.5">
              <p v-for="(line, i) in card.lines" :key="i" class="text-forest-600 text-sm">
                {{ line }}
              </p>
            </div>
          </div>
          <a
            :href="card.cta.href"
            class="mt-auto inline-flex items-center gap-2 text-forest-900 text-sm font-semibold hover:text-forest-600 transition-colors"
          >
            {{ card.cta.label }}
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 7l-10 10M17 7H7m10 0v10" />
            </svg>
          </a>
        </div>
      </div>
    </div>

    <!-- Main content: form + sidebar -->
    <div class="section-container py-16">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <!-- Contact form -->
        <div class="lg:col-span-2">
          <div class="bg-white rounded-3xl p-8 md:p-10 border border-cream-200 shadow-soft">
            <h2 class="text-2xl font-bold text-forest-900 mb-2">Send us a message</h2>
            <p class="text-forest-500 text-sm mb-8">We'll get back to you within one business day.</p>

            <!-- Success -->
            <Transition name="fade" mode="out-in">
              <div v-if="submitted" class="py-12 text-center">
                <div class="text-5xl mb-4">🌿</div>
                <h3 class="text-2xl font-bold text-forest-900 mb-2">Message sent!</h3>
                <p class="text-forest-500">
                  Thanks for reaching out. Our team will reply to <strong>{{ form.email }}</strong> within 24 hours.
                </p>
                <button
                  class="mt-8 btn-outline px-6 py-3 text-sm"
                  @click="submitted = false; Object.assign(form, { name: '', email: '', subject: '', message: '' })"
                >
                  Send another message
                </button>
              </div>

              <form v-else class="space-y-5" novalidate @submit.prevent="handleSubmit">
                <!-- Name + Email row -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label class="block text-sm font-medium text-forest-700 mb-1.5" for="contact-name">
                      Full name <span class="text-red-400">*</span>
                    </label>
                    <input
                      id="contact-name"
                      v-model="form.name"
                      type="text"
                      placeholder="Jane Smith"
                      required
                      autocomplete="name"
                      class="w-full px-4 py-3 rounded-2xl border border-cream-300 bg-cream-50 text-forest-900 placeholder-forest-300 text-sm focus:outline-none focus:ring-2 focus:ring-forest-400 focus:border-transparent transition-all"
                    >
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-forest-700 mb-1.5" for="contact-email">
                      Email address <span class="text-red-400">*</span>
                    </label>
                    <input
                      id="contact-email"
                      v-model="form.email"
                      type="email"
                      placeholder="jane@example.com"
                      required
                      autocomplete="email"
                      class="w-full px-4 py-3 rounded-2xl border border-cream-300 bg-cream-50 text-forest-900 placeholder-forest-300 text-sm focus:outline-none focus:ring-2 focus:ring-forest-400 focus:border-transparent transition-all"
                    >
                  </div>
                </div>

                <!-- Subject -->
                <div>
                  <label class="block text-sm font-medium text-forest-700 mb-1.5" for="contact-subject">
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    v-model="form.subject"
                    class="w-full px-4 py-3 rounded-2xl border border-cream-300 bg-cream-50 text-forest-900 text-sm focus:outline-none focus:ring-2 focus:ring-forest-400 focus:border-transparent transition-all appearance-none"
                  >
                    <option value="" disabled>Select a subject…</option>
                    <option v-for="s in subjects" :key="s" :value="s">{{ s }}</option>
                  </select>
                </div>

                <!-- Message -->
                <div>
                  <label class="block text-sm font-medium text-forest-700 mb-1.5" for="contact-message">
                    Message <span class="text-red-400">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    v-model="form.message"
                    rows="6"
                    placeholder="Tell us how we can help…"
                    required
                    class="w-full px-4 py-3 rounded-2xl border border-cream-300 bg-cream-50 text-forest-900 placeholder-forest-300 text-sm focus:outline-none focus:ring-2 focus:ring-forest-400 focus:border-transparent transition-all resize-none"
                  />
                  <p class="text-right text-xs text-forest-400 mt-1">{{ form.message.length }} / 1000</p>
                </div>

                <!-- Error -->
                <p v-if="error" class="text-red-600 text-sm bg-red-50 px-4 py-3 rounded-2xl">
                  {{ error }}
                </p>

                <!-- Submit -->
                <button
                  type="submit"
                  :disabled="isLoading"
                  class="w-full btn-primary py-4 font-semibold rounded-2xl text-base disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span v-if="isLoading" class="flex items-center justify-center gap-2">
                    <svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending…
                  </span>
                  <span v-else>Send message</span>
                </button>
              </form>
            </Transition>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="space-y-6">
          <!-- Opening hours -->
          <div class="bg-white rounded-3xl p-7 border border-cream-200 shadow-soft">
            <h3 class="font-bold text-forest-900 text-lg mb-5 flex items-center gap-2">
              <span>🕐</span> Opening hours
            </h3>
            <div class="space-y-3">
              <div
                v-for="h in hours"
                :key="h.day"
                class="flex justify-between text-sm border-b border-cream-100 pb-3 last:border-0 last:pb-0"
              >
                <span class="text-forest-600">{{ h.day }}</span>
                <span class="font-medium text-forest-900" :class="h.time === 'Closed' ? 'text-red-400' : ''">
                  {{ h.time }}
                </span>
              </div>
            </div>
          </div>

          <!-- FAQ quick links -->
          <div class="bg-forest-900 rounded-3xl p-7 text-white">
            <h3 class="font-bold text-lg mb-4">Quick answers</h3>
            <p class="text-white/50 text-sm mb-5">Browse our FAQ for instant answers to the most common questions.</p>
            <div class="space-y-2">
              <NuxtLink
                v-for="q in ['Delivery information', 'Returns & refunds', 'Plant care guides', 'Potting service']"
                :key="q"
                to="/#faq"
                class="flex items-center justify-between py-2.5 border-b border-white/10 text-sm text-white/70 hover:text-white transition-colors group"
              >
                <span>{{ q }}</span>
                <svg class="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </NuxtLink>
            </div>
          </div>

          <!-- Social -->
          <div class="bg-white rounded-3xl p-7 border border-cream-200">
            <h3 class="font-bold text-forest-900 text-lg mb-2">Follow us</h3>
            <p class="text-forest-500 text-sm mb-5">Daily plant inspo and behind-the-scenes from our greenhouse.</p>
            <div class="flex flex-wrap gap-2">
              <a
                v-for="s in ['Instagram', 'TikTok', 'Pinterest']"
                :key="s"
                href="#"
                class="px-4 py-2 rounded-full bg-cream-100 text-forest-700 text-xs font-medium hover:bg-forest-900 hover:text-white transition-all duration-200"
              >
                {{ s }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Map placeholder -->
    <div id="map" class="relative h-80 bg-forest-900 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1400&q=80"
        alt="Map location"
        class="w-full h-full object-cover opacity-30"
      >
      <div class="absolute inset-0 flex items-center justify-center">
        <div class="bg-white rounded-3xl px-8 py-5 shadow-botanical text-center">
          <p class="text-2xl mb-1">📍</p>
          <p class="font-bold text-forest-900">42 Greenhouse Lane</p>
          <p class="text-forest-500 text-sm">Portland, OR 97201</p>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-forest-700 hover:text-forest-900 transition-colors"
          >
            Open in Google Maps
            <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 7l-10 10M17 7H7m10 0v10" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from,
.fade-leave-to { opacity: 0; }
</style>
