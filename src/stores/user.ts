import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '@/types'
import { firebaseService } from '@/lib/firebase-service'
import { signOutUser, waitForAuth, signInWithGoogle } from '@/lib/services/auth.service'
import router from '@/router'
import { useToast } from '@/composables/useToast'
import { playSound } from '@/lib/sound-service'

export const useUserStore = defineStore('user', () => {
  // State
  const { addToast } = useToast()
  const users = ref<User[]>([])
  const currentUser = ref<User | null>(null)
  const loading = ref(true)

  // Actions
  const fetchUsers = async () => {
    loading.value = true
    try {
      users.value = await firebaseService.getUsers()
      if (!currentUser.value && users.value.length > 0) {
        // Only fallback if we don't have a specific user (which initAuth should have set)
        // Actually, initAuth sets currentUser based on Auth ID matching a user doc.
        // fetchUsers is for the list, not the current session user directly.
      }
    } finally {
      loading.value = false
    }
  }

  const initAuth = async () => {
    try {
      const firebaseUser = await waitForAuth()
      if (firebaseUser) {
        // User is logged in, fetch their profile
        // We need to fetch all users first to find the matching one, or just get single doc
        // For now, let's fetch all users then match
        users.value = await firebaseService.getUsers()
        const userProfile = users.value.find(u => u.id === firebaseUser.uid)
        if (userProfile) {
          currentUser.value = userProfile
        }
      }
    } catch (e) {
      console.error('Auth init failed', e)
    } finally {
      loading.value = false
    }
  }

  // Getters
  const employees = computed(() =>
    users.value.filter(u => u.role === 'employee')
  )

  const leaderboard = computed(() =>
    [...employees.value].sort((a, b) => b.coins - a.coins)
  )

  const isManager = computed(() =>
    currentUser.value?.role === 'manager'
  )

  // Actions
  const setCurrentUser = (user: User) => {
    currentUser.value = user
  }

  const changeAccountType = async (newRole: 'employee' | 'manager') => {
    if (!currentUser.value) return

    loading.value = true
    try {
      // Update in Firestore
      await firebaseService.updateUserRole(currentUser.value.id, newRole, currentUser.value)

      // Alert and Logout - user must log in again to see new UI
      addToast(`Role updated to ${newRole}. Please log in again.`, 'success')
      await logout()
    } catch (e) {
      console.error('Failed to change role', e)
      addToast('Failed to update account type', 'error')
    } finally {
      loading.value = false
    }
  }

  const addCoins = async (userId: string, amount: number) => {
    const user = users.value.find(u => u.id === userId)
    if (user) {
      user.coins += amount
      await firebaseService.updateUserCoins(userId, user.coins)
    }
  }

  const logout = async () => {
    await signOutUser()
    currentUser.value = null
    users.value = []
    playSound('click')
    addToast('Logged out successfully', 'info')
    router.push('/login')
  }

  const loginWithGoogle = async () => {
    loading.value = true
    try {
      const { profile, isNewUser } = await signInWithGoogle()

      if (isNewUser) {
        // Temporary set current user without role for onboarding
        currentUser.value = profile as User
        router.push('/onboarding')
      } else {
        currentUser.value = profile as User
        if (currentUser.value.role === 'manager') {
          router.push('/manager')
        } else {
          router.push('/employee')
        }
      }
      addToast('Logged in with Google', 'success')
    } catch (e: any) {
      console.error(e)
      let message = 'Google Login Failed'
      if (e.code === 'auth/popup-closed-by-user') {
        message = 'Sign-in cancelled'
      } else if (e.code === 'auth/popup-blocked') {
        message = 'Sign-in popup blocked. Please allow popups.'
      } else if (e.code === 'auth/network-request-failed') {
        message = 'Network error. Please check your connection.'
      }
      addToast(message, 'error')
    } finally {
      loading.value = false
    }
  }

  const setRole = async (role: 'employee' | 'manager') => {
    if (!currentUser.value) return

    loading.value = true
    try {
      // Update local state
      currentUser.value.role = role

      // Update Firestore
      await firebaseService.updateUserRole(currentUser.value.id, role, currentUser.value)

      // Redirect
      if (role === 'manager') {
        router.push('/manager')
      } else {
        router.push('/employee')
      }
      addToast(`Welcome, ${role}!`, 'success')
      playSound('levelup') // Correction: ensure sound name matches service
    } catch (e) {
      console.error(e)
      addToast('Failed to set role', 'error')
    } finally {
      loading.value = false
    }
  }

  return {
    // State
    users,
    currentUser,
    loading,
    // Getters
    employees,
    leaderboard,
    isManager,
    // Actions
    setCurrentUser,
    changeAccountType,
    loginWithGoogle,
    setRole,
    addCoins,
    fetchUsers,
    logout,
    initAuth
  }

})
