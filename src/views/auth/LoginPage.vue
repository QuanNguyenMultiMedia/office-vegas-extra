<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Button, Modal } from '@/components/ui'
import { useUserStore } from '@/stores'
import * as authService from '@/lib/services/auth.service'

const router = useRouter()
const userStore = useUserStore()

const email = ref('')
const password = ref('')
const error = ref('')
const showErrorModal = ref(false)
const loading = ref(false)

const handleLogin = async () => {
  if (!email.value || !password.value) {
    error.value = 'Vui lòng nhập email và mật khẩu'
    return
  }

  loading.value = true
  error.value = ''

  try {
    const { profile } = await authService.signIn({
      email: email.value,
      password: password.value,
    })

    userStore.setCurrentUser(profile)

    // Navigate based on role
    if (profile.role === 'manager') {
      router.push('/manager')
    } else {
      router.push('/employee')
    }
    } catch (e: any) {
    console.error('Login error:', e)
    
    // Check for specific Firebase auth error codes
    const invalidCredentialCodes = [
      'auth/user-not-found', 
      'auth/wrong-password', 
      'auth/invalid-credential', 
      'auth/invalid-email'
    ]

    if (invalidCredentialCodes.includes(e.code) || e.message === 'User profile not found') {
      error.value = 'Incorrect email or password'
      showErrorModal.value = true
    } else if (e.code === 'auth/too-many-requests') {
       error.value = 'Too many failed attempts. Please try again later.'
    } else {
      error.value = 'Login failed. Please try again.'
    }
  } finally {
    loading.value = false
  }
}

const handleGoogleLogin = async () => {
  await userStore.loginWithGoogle()
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
    <div class="card shadow-2xl w-full max-w-md p-8">
      <!-- Logo -->
      <div class="text-center mb-8">
        <h1 class="text-4xl font-bold text-base">
          <span class="text-3xl">🎰</span> OfficeVegas
        </h1>
        <p class="text-muted mt-2">Đăng nhập để tiếp tục</p>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleLogin" class="space-y-5">
        <!-- Email -->
        <div>
          <label class="block text-sm font-medium text-base mb-1">Email</label>
          <input
            v-model="email"
            type="email"
            placeholder="email@company.com"
            class="w-full px-4 py-3 border border-theme rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            :disabled="loading"
          />
        </div>

        <!-- Password -->
        <div>
          <label class="block text-sm font-medium text-base mb-1">Mật khẩu</label>
          <input
            v-model="password"
            type="password"
            placeholder="••••••••"
            class="w-full px-4 py-3 border border-theme rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            :disabled="loading"
          />
        </div>

        <!-- Error (Non-modal errors like too many requests) -->
        <div v-if="error && !showErrorModal" class="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
          {{ error }}
        </div>

        <!-- Submit -->
        <Button
          type="submit"
          variant="primary"
          size="lg"
          class="w-full"
          :disabled="loading"
        >
          <span v-if="loading" class="flex items-center justify-center gap-2">
            <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none" />
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Đang đăng nhập...
          </span>
          <span v-else class="flex items-center justify-center gap-2">
            🚀 Đăng nhập
          </span>
        </Button>

        <div class="relative my-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-300"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-white text-gray-500">Or continue with</span>
          </div>
        </div>

        <button
          type="button"
          @click="handleGoogleLogin"
          :disabled="loading"
          class="w-full bg-white text-gray-900 border border-gray-300 py-3 px-4 rounded-xl font-bold hover:bg-gray-50 transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <img v-if="!loading" src="https://www.svgrepo.com/show/475656/google-color.svg" class="w-5 h-5" alt="Google" />
          <svg v-else class="animate-spin h-5 w-5 text-gray-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span v-if="loading">Connecting to Google...</span>
          <span v-else>Sign in with Google</span>
        </button>
      </form>

      <!-- Register link -->
      <div class="mt-6 text-center">
        <span class="text-muted">Chưa có tài khoản? </span>
        <router-link to="/register" class="text-indigo-600 hover:text-indigo-700 font-medium">
          Đăng ký
        </router-link>
      </div>
    </div>

    <!-- Error Modal -->
    <Modal 
      :isOpen="showErrorModal" 
      title="Access Denied" 
      @close="showErrorModal = false"
    >
      <div class="text-center">
        <div class="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 class="text-xl font-bold text-slate-900 mb-2">Wrong Credentials</h3>
        <p class="text-slate-500 mb-6">
          The email or password you entered is incorrect. Please check your details and try again.
        </p>
        <Button variant="primary" size="lg" class="w-full" @click="showErrorModal = false">
          Try Again
        </Button>
      </div>
    </Modal>
  </div>
</template>
