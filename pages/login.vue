<script setup lang="ts">
useSeoMeta({
  title: 'Sign in — GreenHaven',
  description: 'Sign in to your GreenHaven account or create a new one.',
})

// Tab state
type Tab = 'login' | 'register'
const activeTab = ref<Tab>('login')

// ----- Login form -----
const login = reactive({ email: '', password: '', remember: false })
const loginLoading = ref(false)
const loginError = ref<string | null>(null)

async function handleLogin() {
  if (!login.email || !login.password) {
    loginError.value = 'Please fill in all fields.'
    return
  }
  loginError.value = null
  loginLoading.value = true
  await new Promise((r) => setTimeout(r, 900))
  loginLoading.value = false
  // Mock: show error for demo
  loginError.value = 'Invalid credentials. (This is a UI mockup — no backend connected.)'
}

// ----- Register form -----
const register = reactive({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
  agreeTerms: false,
})
const registerLoading = ref(false)
const registerError = ref<string | null>(null)
const registerSuccess = ref(false)

async function handleRegister() {
  if (!register.firstName || !register.email || !register.password) {
    registerError.value = 'Please fill in all required fields.'
    return
  }
  if (register.password !== register.confirmPassword) {
    registerError.value = 'Passwords do not match.'
    return
  }
  if (!register.agreeTerms) {
    registerError.value = 'You must agree to the terms to continue.'
    return
  }
  registerError.value = null
  registerLoading.value = true
  await new Promise((r) => setTimeout(r, 900))
  registerLoading.value = false
  registerSuccess.value = true
}

// Password visibility
const showLoginPw = ref(false)
const showRegisterPw = ref(false)
const showConfirmPw = ref(false)

const passwordStrength = computed(() => {
  const pw = register.password
  if (!pw) return 0
  let score = 0
  if (pw.length >= 8) score++
  if (/[A-Z]/.test(pw)) score++
  if (/[0-9]/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw)) score++
  return score
})

const strengthLabel = computed(() => {
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong']
  return labels[passwordStrength.value] ?? ''
})

const strengthColor = computed(() => {
  const colors = ['', 'bg-red-400', 'bg-amber-400', 'bg-sage-500', 'bg-forest-600']
  return colors[passwordStrength.value] ?? ''
})
</script>

<template>
  <div class="bg-cream-100 min-h-screen flex items-center justify-center px-4 py-16">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <div class="text-center mb-8">
        <NuxtLink to="/" class="inline-flex items-center gap-2">
          <div class="w-10 h-10 bg-forest-900 rounded-full flex items-center justify-center">
            <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 0c0 4.97 2.015 9 4.5 9S21 12 21 12M12 3v18" />
            </svg>
          </div>
          <span class="text-xl font-black text-forest-900">GreenHaven</span>
        </NuxtLink>
      </div>

      <!-- Card -->
      <div class="bg-white rounded-3xl shadow-card border border-cream-200 overflow-hidden">
        <!-- Tab switcher -->
        <div class="flex border-b border-cream-200">
          <button
            class="flex-1 py-4 text-sm font-semibold transition-all duration-200 focus:outline-none"
            :class="activeTab === 'login'
              ? 'text-forest-900 border-b-2 border-forest-900 -mb-px'
              : 'text-forest-400 hover:text-forest-700'"
            @click="activeTab = 'login'"
          >
            Sign in
          </button>
          <button
            class="flex-1 py-4 text-sm font-semibold transition-all duration-200 focus:outline-none"
            :class="activeTab === 'register'
              ? 'text-forest-900 border-b-2 border-forest-900 -mb-px'
              : 'text-forest-400 hover:text-forest-700'"
            @click="activeTab = 'register'"
          >
            Create account
          </button>
        </div>

        <div class="p-8">
          <!-- Social login buttons -->
          <div class="space-y-3 mb-6">
            <button
              type="button"
              class="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-2xl border border-cream-300 bg-white text-forest-800 text-sm font-medium hover:bg-cream-50 hover:border-forest-300 transition-all active:scale-[0.98]"
            >
              <!-- Google icon -->
              <svg class="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Continue with Google
            </button>
          </div>

          <!-- Divider -->
          <div class="relative flex items-center gap-4 mb-6">
            <div class="flex-1 h-px bg-cream-200" />
            <span class="text-xs text-forest-400 flex-shrink-0">or continue with email</span>
            <div class="flex-1 h-px bg-cream-200" />
          </div>

          <!-- ─── LOGIN FORM ─── -->
          <Transition name="tab" mode="out-in">
            <form v-if="activeTab === 'login'" key="login" class="space-y-4" novalidate @submit.prevent="handleLogin">
              <div>
                <label class="block text-sm font-medium text-forest-700 mb-1.5" for="login-email">
                  Email address
                </label>
                <input
                  id="login-email"
                  v-model="login.email"
                  type="email"
                  placeholder="you@example.com"
                  autocomplete="email"
                  required
                  class="w-full px-4 py-3 rounded-2xl border border-cream-300 bg-cream-50 text-forest-900 placeholder-forest-300 text-sm focus:outline-none focus:ring-2 focus:ring-forest-400 focus:border-transparent transition-all"
                >
              </div>

              <div>
                <div class="flex items-center justify-between mb-1.5">
                  <label class="text-sm font-medium text-forest-700" for="login-password">Password</label>
                  <NuxtLink to="/forgot-password" class="text-xs text-forest-500 hover:text-forest-900 transition-colors">
                    Forgot password?
                  </NuxtLink>
                </div>
                <div class="relative">
                  <input
                    id="login-password"
                    v-model="login.password"
                    :type="showLoginPw ? 'text' : 'password'"
                    placeholder="••••••••"
                    autocomplete="current-password"
                    required
                    class="w-full px-4 py-3 rounded-2xl border border-cream-300 bg-cream-50 text-forest-900 placeholder-forest-300 text-sm focus:outline-none focus:ring-2 focus:ring-forest-400 focus:border-transparent transition-all pr-11"
                  >
                  <button
                    type="button"
                    class="absolute right-3 top-1/2 -translate-y-1/2 text-forest-400 hover:text-forest-700 transition-colors"
                    :aria-label="showLoginPw ? 'Hide password' : 'Show password'"
                    @click="showLoginPw = !showLoginPw"
                  >
                    <svg v-if="!showLoginPw" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <svg v-else class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  </button>
                </div>
              </div>

              <!-- Remember me -->
              <label class="flex items-center gap-3 cursor-pointer">
                <input
                  v-model="login.remember"
                  type="checkbox"
                  class="w-4 h-4 rounded border-cream-300 text-forest-900 focus:ring-forest-400 accent-forest-900"
                >
                <span class="text-sm text-forest-600">Remember me for 30 days</span>
              </label>

              <!-- Error -->
              <p v-if="loginError" class="text-red-600 text-sm bg-red-50 px-4 py-3 rounded-2xl">
                {{ loginError }}
              </p>

              <button
                type="submit"
                :disabled="loginLoading"
                class="w-full btn-primary py-3.5 font-semibold rounded-2xl text-sm disabled:opacity-60 disabled:cursor-not-allowed mt-2"
              >
                <span v-if="loginLoading" class="flex items-center justify-center gap-2">
                  <svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Signing in…
                </span>
                <span v-else>Sign in</span>
              </button>
            </form>

            <!-- ─── REGISTER FORM ─── -->
            <div v-else key="register">
              <Transition name="fade" mode="out-in">
                <!-- Success state -->
                <div v-if="registerSuccess" class="py-8 text-center">
                  <div class="text-5xl mb-4">🌱</div>
                  <h3 class="text-2xl font-bold text-forest-900 mb-2">Welcome aboard!</h3>
                  <p class="text-forest-500 text-sm mb-6">
                    Your account is ready. Check your inbox to verify your email.
                  </p>
                  <NuxtLink to="/" class="btn-primary px-8 py-3 text-sm">
                    Start shopping
                  </NuxtLink>
                </div>

                <form v-else class="space-y-4" novalidate @submit.prevent="handleRegister">
                  <!-- Name row -->
                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-forest-700 mb-1.5" for="reg-fname">
                        First name <span class="text-red-400">*</span>
                      </label>
                      <input
                        id="reg-fname"
                        v-model="register.firstName"
                        type="text"
                        placeholder="Jane"
                        autocomplete="given-name"
                        required
                        class="w-full px-4 py-3 rounded-2xl border border-cream-300 bg-cream-50 text-forest-900 placeholder-forest-300 text-sm focus:outline-none focus:ring-2 focus:ring-forest-400 focus:border-transparent transition-all"
                      >
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-forest-700 mb-1.5" for="reg-lname">
                        Last name
                      </label>
                      <input
                        id="reg-lname"
                        v-model="register.lastName"
                        type="text"
                        placeholder="Smith"
                        autocomplete="family-name"
                        class="w-full px-4 py-3 rounded-2xl border border-cream-300 bg-cream-50 text-forest-900 placeholder-forest-300 text-sm focus:outline-none focus:ring-2 focus:ring-forest-400 focus:border-transparent transition-all"
                      >
                    </div>
                  </div>

                  <!-- Email -->
                  <div>
                    <label class="block text-sm font-medium text-forest-700 mb-1.5" for="reg-email">
                      Email address <span class="text-red-400">*</span>
                    </label>
                    <input
                      id="reg-email"
                      v-model="register.email"
                      type="email"
                      placeholder="you@example.com"
                      autocomplete="email"
                      required
                      class="w-full px-4 py-3 rounded-2xl border border-cream-300 bg-cream-50 text-forest-900 placeholder-forest-300 text-sm focus:outline-none focus:ring-2 focus:ring-forest-400 focus:border-transparent transition-all"
                    >
                  </div>

                  <!-- Password -->
                  <div>
                    <label class="block text-sm font-medium text-forest-700 mb-1.5" for="reg-password">
                      Password <span class="text-red-400">*</span>
                    </label>
                    <div class="relative">
                      <input
                        id="reg-password"
                        v-model="register.password"
                        :type="showRegisterPw ? 'text' : 'password'"
                        placeholder="Min 8 characters"
                        autocomplete="new-password"
                        required
                        class="w-full px-4 py-3 rounded-2xl border border-cream-300 bg-cream-50 text-forest-900 placeholder-forest-300 text-sm focus:outline-none focus:ring-2 focus:ring-forest-400 focus:border-transparent transition-all pr-11"
                      >
                      <button
                        type="button"
                        class="absolute right-3 top-1/2 -translate-y-1/2 text-forest-400 hover:text-forest-700 transition-colors"
                        @click="showRegisterPw = !showRegisterPw"
                      >
                        <svg v-if="!showRegisterPw" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        <svg v-else class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                        </svg>
                      </button>
                    </div>

                    <!-- Strength meter -->
                    <div v-if="register.password" class="mt-2">
                      <div class="flex gap-1 mb-1">
                        <div
                          v-for="i in 4"
                          :key="i"
                          class="h-1 flex-1 rounded-full transition-all duration-300"
                          :class="i <= passwordStrength ? strengthColor : 'bg-cream-200'"
                        />
                      </div>
                      <p class="text-xs text-forest-400">
                        Strength: <span class="font-medium text-forest-700">{{ strengthLabel }}</span>
                      </p>
                    </div>
                  </div>

                  <!-- Confirm password -->
                  <div>
                    <label class="block text-sm font-medium text-forest-700 mb-1.5" for="reg-confirm">
                      Confirm password <span class="text-red-400">*</span>
                    </label>
                    <div class="relative">
                      <input
                        id="reg-confirm"
                        v-model="register.confirmPassword"
                        :type="showConfirmPw ? 'text' : 'password'"
                        placeholder="Repeat password"
                        autocomplete="new-password"
                        required
                        class="w-full px-4 py-3 rounded-2xl border border-cream-300 bg-cream-50 text-forest-900 placeholder-forest-300 text-sm focus:outline-none focus:ring-2 focus:ring-forest-400 focus:border-transparent transition-all pr-11"
                        :class="register.confirmPassword && register.confirmPassword !== register.password ? 'border-red-300 bg-red-50' : ''"
                      >
                      <button
                        type="button"
                        class="absolute right-3 top-1/2 -translate-y-1/2 text-forest-400 hover:text-forest-700 transition-colors"
                        @click="showConfirmPw = !showConfirmPw"
                      >
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                    </div>
                    <p
                      v-if="register.confirmPassword && register.confirmPassword !== register.password"
                      class="text-xs text-red-500 mt-1"
                    >
                      Passwords don't match
                    </p>
                  </div>

                  <!-- Terms -->
                  <label class="flex items-start gap-3 cursor-pointer">
                    <input
                      v-model="register.agreeTerms"
                      type="checkbox"
                      class="mt-0.5 w-4 h-4 rounded border-cream-300 accent-forest-900"
                    >
                    <span class="text-sm text-forest-600 leading-relaxed">
                      I agree to the
                      <NuxtLink to="/terms" class="text-forest-900 font-semibold underline hover:no-underline">Terms of Service</NuxtLink>
                      and
                      <NuxtLink to="/privacy" class="text-forest-900 font-semibold underline hover:no-underline">Privacy Policy</NuxtLink>
                    </span>
                  </label>

                  <!-- Error -->
                  <p v-if="registerError" class="text-red-600 text-sm bg-red-50 px-4 py-3 rounded-2xl">
                    {{ registerError }}
                  </p>

                  <button
                    type="submit"
                    :disabled="registerLoading"
                    class="w-full btn-primary py-3.5 font-semibold rounded-2xl text-sm disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                  >
                    <span v-if="registerLoading" class="flex items-center justify-center gap-2">
                      <svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Creating account…
                    </span>
                    <span v-else>Create my account</span>
                  </button>
                </form>
              </Transition>
            </div>
          </Transition>
        </div>
      </div>

      <!-- Back to home -->
      <p class="text-center mt-6 text-sm text-forest-500">
        <NuxtLink to="/" class="hover:text-forest-900 transition-colors inline-flex items-center gap-1">
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to GreenHaven
        </NuxtLink>
      </p>
    </div>
  </div>
</template>

<style scoped>
.tab-enter-active,
.tab-leave-active {
  transition: all 0.25s ease;
}
.tab-enter-from {
  opacity: 0;
  transform: translateX(16px);
}
.tab-leave-to {
  opacity: 0;
  transform: translateX(-16px);
}
.fade-enter-active,
.fade-leave-active { transition: opacity 0.25s ease; }
.fade-enter-from,
.fade-leave-to { opacity: 0; }
</style>
