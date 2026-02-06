<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { AppLayout } from '@/components/layout'
import Toast from '@/components/ui/Toast.vue' // Added import for Toast
import { useUserStore, useGameStore } from '@/stores'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const gameStore = useGameStore()

onMounted(async () => {
  await userStore.fetchUsers()
  gameStore.init()
})

const currentUser = computed(() => userStore.currentUser)

const handleSwitchRole = (role: 'employee' | 'manager') => {
  userStore.switchRole(role)
  router.push(`/${role}`)
}
</script>

<template>
  <Toast />
  <AppLayout
    v-if="currentUser && route.meta.requiresAuth !== false"
    :user="currentUser"
    @switch-role="handleSwitchRole"
  >
    <RouterView />
  </AppLayout>
  <RouterView v-else />
</template>
