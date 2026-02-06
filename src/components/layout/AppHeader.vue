<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { CoinDisplay } from '@/components/ui'
import type { User } from '@/types'
import { useRouter } from 'vue-router'
import { useUserStore, useThemeStore, themes } from '@/stores'

interface Props {
  user: User
}

defineProps<Props>()


const router = useRouter()
const userStore = useUserStore()


const themeStore = useThemeStore()
const showThemeDropdown = ref(false)
const themeDropdownRef = ref<HTMLElement | null>(null)

const toggleThemeDropdown = () => {
  showThemeDropdown.value = !showThemeDropdown.value
}

const selectTheme = (themeName: typeof themeStore.currentTheme) => {
  themeStore.setTheme(themeName)
  showThemeDropdown.value = false
}

// Close dropdown when clicking outside
const handleClickOutside = (event: MouseEvent) => {
  if (themeDropdownRef.value && !themeDropdownRef.value.contains(event.target as Node)) {
    showThemeDropdown.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<template>
  <header class="fixed top-0 left-0 right-0 z-40 glass-dark h-16">
    <div class="max-w-5xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between">
      <router-link to="/" class="flex items-center gap-2 text-xl font-bold">
        <span>🎰</span>
        <span class="text-gradient">OfficeVegas</span>
      </router-link>

      <div class="flex items-center gap-3 sm:gap-6">
        <CoinDisplay :amount="user.coins" size="md" />

        <!-- Theme Selector -->
        <div ref="themeDropdownRef" class="relative">
          <button
            class="flex items-center gap-1 px-2 py-1.5 rounded-lg card hover:brightness-110 transition-all"
            @click.stop="toggleThemeDropdown"
          >
            <span class="text-lg">{{ themeStore.getCurrentTheme()?.icon }}</span>
            <svg class="w-3 h-3 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <div
            v-if="showThemeDropdown"
            class="absolute right-0 top-full mt-2 py-2 w-40 card shadow-xl z-50"
          >
            <button
              v-for="theme in themes"
              :key="theme.name"
              class="w-full px-4 py-2 text-left text-sm flex items-center gap-2 hover:bg-elevated transition-colors"
              :class="themeStore.currentTheme === theme.name ? 'text-base bg-elevated' : 'text-muted'"
              @click="selectTheme(theme.name)"
            >
              <span>{{ theme.icon }}</span>
              <span>{{ theme.label }}</span>
              <span v-if="themeStore.currentTheme === theme.name" class="ml-auto text-primary">✓</span>
            </button>
          </div>
        </div>

        <div class="flex items-center gap-2 sm:gap-3">
          <div class="text-right hidden sm:block">
            <div class="text-sm font-medium text-base">{{ user.nickname }}</div>
            <div class="text-xs text-muted capitalize">{{ user.role }}</div>
          </div>

          <!-- Settings -->
          <router-link 
            to="/settings"
            class="p-2 rounded-lg hover:bg-slate-100 text-muted hover:text-slate-900 transition-colors"
            title="Settings"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </router-link>

        </div>
      </div>
    </div>
  </header>
</template>
