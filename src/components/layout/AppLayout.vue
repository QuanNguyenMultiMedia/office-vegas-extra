<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import AppHeader from './AppHeader.vue'
import TabBar from './TabBar.vue'
import type { User } from '@/types'

interface Props {
  user: User
}

const props = defineProps<Props>()


const router = useRouter()
const route = useRoute()

const showTabBar = computed(() => route.path !== '/')

</script>

<template>
  <div class="min-h-screen bg-base text-base">
    <AppHeader :user="user" />

    <!-- Tab Bar (not shown on home page) -->
    <div v-if="showTabBar" class="pt-16">
      <TabBar />
    </div>

    <!-- Main Content -->
    <main :class="['px-4 sm:px-6 py-6 pb-24 md:pb-8', showTabBar ? '' : 'pt-16']">
      <div class="max-w-5xl mx-auto">
        <slot />
      </div>
    </main>
  </div>
</template>
