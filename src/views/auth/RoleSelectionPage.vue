<template>
  <div class="role-selection-page bg-gray-900 min-h-screen text-white flex flex-col items-center justify-center p-6">
    <h1 class="text-3xl md:text-5xl font-bold mb-4 font-display bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent">
      Choose Your Path
    </h1>
    <p class="text-gray-400 mb-12 text-center max-w-md">
      Select your role to continue to the Office Vegas dashboard.
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
      <!-- Employee Card -->
      <button 
        @click="selectRole('employee')"
        :disabled="loading"
        class="group relative bg-gray-800 rounded-2xl p-8 hover:bg-gray-750 transition-all duration-300 border border-gray-700 hover:border-neon-blue flex flex-col items-center text-center overflow-hidden"
      >
        <div class="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        <div class="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center mb-6 text-4xl group-hover:scale-110 transition-transform duration-300">
          <svg v-if="loading" class="animate-spin h-10 w-10 text-neon-blue" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span v-else>👨‍💻</span>
        </div>
        
        <h2 class="text-2xl font-bold mb-2 group-hover:text-neon-blue transition-colors">Employee</h2>
        <p class="text-gray-400 text-sm">
          Complete tasks, earn coins, and compete on the leaderboard.
        </p>
      </button>

      <!-- Manager Card -->
      <button 
        @click="selectRole('manager')"
        :disabled="loading"
        class="group relative bg-gray-800 rounded-2xl p-8 hover:bg-gray-750 transition-all duration-300 border border-gray-700 hover:border-neon-purple flex flex-col items-center text-center overflow-hidden"
      >
        <div class="absolute inset-0 bg-gradient-to-br from-neon-purple/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        <div class="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center mb-6 text-4xl group-hover:scale-110 transition-transform duration-300">
          <svg v-if="loading" class="animate-spin h-10 w-10 text-neon-purple" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span v-else>👔</span>
        </div>
        
        <h2 class="text-2xl font-bold mb-2 group-hover:text-neon-purple transition-colors">Manager</h2>
        <p class="text-gray-400 text-sm">
          Create tasks, manage games, and reward your team.
        </p>
      </button>
    </div>

    <!-- Logout option -->
    <button 
      @click="userStore.logout()" 
      class="mt-12 text-gray-500 hover:text-white transition-colors text-sm flex items-center gap-2"
    >
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
      </svg>
      Sign out and return to login
    </button>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user'
import { storeToRefs } from 'pinia'

const userStore = useUserStore()
const { loading } = storeToRefs(userStore)

const selectRole = (role: 'employee' | 'manager') => {
  userStore.setRole(role)
}
</script>

<style scoped>
.font-display {
  font-family: 'Outfit', sans-serif;
}
</style>
