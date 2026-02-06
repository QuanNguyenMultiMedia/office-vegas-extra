<template>
  <div class="max-w-2xl mx-auto space-y-6">
    <h1 class="text-3xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
      Account Settings
    </h1>

    <!-- Profile Card -->
    <div class="card p-6 shadow-lg border border-slate-100 bg-white">
      <div class="flex items-center gap-4 mb-6">
        <div class="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center text-3xl">
          {{ userStore.currentUser?.role === 'manager' ? '👔' : '👨‍💻' }}
        </div>
        <div>
          <h2 class="text-xl font-bold text-slate-900">{{ userStore.currentUser?.name }}</h2>
          <p class="text-slate-500">{{ userStore.currentUser?.email || 'No email set' }}</p>
        </div>
      </div>

      <div class="border-t border-slate-100 pt-6 space-y-4">
        <div class="flex justify-between items-center p-4 bg-slate-50 rounded-xl">
          <div>
            <p class="text-sm font-medium text-slate-500">Current Role</p>
            <p class="text-lg font-bold text-indigo-600 capitalize">{{ userStore.currentUser?.role }}</p>
          </div>
        </div>
        
        <div class="flex flex-col gap-3">
            <h3 class="font-medium text-slate-900">Actions</h3>
            
            <button 
              @click="userStore.logout()"
              class="w-full flex items-center justify-between p-4 bg-red-50 border border-transparent rounded-xl hover:bg-red-100 transition-all text-red-600"
            >
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg bg-red-200 text-red-700 flex items-center justify-center">
                   <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </div>
                <div class="text-left">
                  <p class="font-medium">Log Out</p>
                </div>
              </div>
            </button>
        </div>
      </div>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user'
import { Button, Modal } from '@/components/ui'

const userStore = useUserStore()
</script>
