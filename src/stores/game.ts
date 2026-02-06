import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Game, Task, Transaction } from '@/types'
import { useUserStore } from './user'
import { firebaseService } from '@/lib/firebase-service'
import { useToast } from '@/composables/useToast'
import { playSound } from '@/lib/sound-service'

export const useGameStore = defineStore('game', () => {
  const userStore = useUserStore()
  const { addToast } = useToast()

  // State
  const currentGame = ref<Game | null>(null)
  const tasks = ref<Task[]>([])
  const transactions = ref<Transaction[]>([])

  // Init listeners
  const init = () => {
    firebaseService.subscribeToCurrentGame((game) => {
      currentGame.value = game
    })
    firebaseService.subscribeToTasks((newTasks) => {
      tasks.value = newTasks
    })
    firebaseService.subscribeToTransactions((newTransactions) => {
      transactions.value = newTransactions
    })
  }

  // Getters
  const pendingTasks = computed(() =>
    tasks.value.filter(t => t.status === 'pending')
  )

  const approvedTasks = computed(() =>
    tasks.value.filter(t => t.status === 'approved')
  )

  const teamProgress = computed(() => {
    if (!currentGame.value) return 0
    return Math.min(100, (currentGame.value.currentCoins / currentGame.value.targetCoins) * 100)
  })

  const isGameActive = computed(() => {
    if (!currentGame.value) return false
    return currentGame.value.status === 'active' && new Date(currentGame.value.endDate) > new Date()
  })

  const daysRemaining = computed(() => {
    if (!currentGame.value) return 0
    const now = new Date()
    const end = new Date(currentGame.value.endDate)
    const diff = end.getTime() - now.getTime()
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
  })

  const getTasksByUser = (userId: string) => {
    return tasks.value.filter(t => t.userId === userId)
  }

  const getApprovedTasksCount = (userId: string) => {
    return tasks.value.filter(t => t.userId === userId && t.status === 'approved').length
  }

  const teamContributions = computed(() => {
    const totalCoins = currentGame.value?.currentCoins || 0
    return userStore.employees
      .map(emp => ({
        id: emp.id,
        name: emp.nickname,
        coins: emp.coins,
        percentage: totalCoins > 0 ? Math.round((emp.coins / totalCoins) * 100) : 0,
      }))
      .sort((a, b) => b.coins - a.coins)
  })

  // Actions
  const submitTask = async (taskData: Omit<Task, 'id' | 'createdAt' | 'status' | 'reward' | 'reviewedAt'>) => {
    const newTask: Omit<Task, 'id'> = {
      ...taskData,
      status: 'pending',
      reward: 0,
      createdAt: new Date(),
      reviewedAt: null,
    }
    await firebaseService.addTask(newTask)
    playSound('click')
    addToast('Task submitted! Waiting for approval.', 'success')
  }

  const approveTask = async (taskId: string, reward: number) => {
    const task = tasks.value.find(t => t.id === taskId)
    if (!task) return

    const reviewedAt = new Date()
    await firebaseService.updateTaskStatus(taskId, 'approved', reward, reviewedAt)

    // Add coins to user
    await userStore.addCoins(task.userId, reward)

    // Add transaction
    await firebaseService.addTransaction({
      userId: task.userId,
      amount: reward,
      type: 'task_reward',
      description: `Task approved: ${task.title}`,
      timestamp: new Date(),
    })

    // Update game coins
    await updateGameCoins()

    playSound('success')
    addToast(`Task approved! +${reward} coins`, 'success')
  }

  const rejectTask = async (taskId: string) => {
    const reviewedAt = new Date()
    await firebaseService.updateTaskStatus(taskId, 'rejected', 0, reviewedAt)
    playSound('error')
    addToast('Task rejected', 'info')
  }

  const createGame = async (gameData: Omit<Game, 'id' | 'currentCoins' | 'status'>) => {
    const newGame: Omit<Game, 'id'> = {
      ...gameData,
      currentCoins: 0,
      status: 'active'
    }
    await firebaseService.addGame(newGame)
    playSound('levelup')
    addToast('New game created!', 'success')
  }

  const updateGame = async (updates: Partial<Omit<Game, 'id' | 'currentCoins' | 'status'>>) => {
    if (!currentGame.value || !currentGame.value.id) return
    await firebaseService.updateGame(currentGame.value.id, updates)
    addToast('Game updated', 'success')
  }

  const endGame = async () => {
    if (!currentGame.value || !currentGame.value.id) return
    await firebaseService.endGame(currentGame.value.id)
    playSound('click')
    addToast('Game ended', 'info')
  }

  const updateGameCoins = async () => {
    if (!currentGame.value || !currentGame.value.id) return

    const totalCoins = userStore.employees.reduce((sum, emp) => sum + emp.coins, 0)
    await firebaseService.updateGameCoins(currentGame.value.id, totalCoins)
  }

  // Initialize game coins
  updateGameCoins()

  return {
    // State
    currentGame,
    tasks,
    transactions,
    // Getters
    pendingTasks,
    approvedTasks,
    teamProgress,
    isGameActive,
    daysRemaining,
    getTasksByUser,
    getApprovedTasksCount,
    teamContributions,
    // Actions
    submitTask,
    approveTask,
    rejectTask,
    createGame,
    updateGame,
    endGame,
    updateGameCoins,
    init,
  }
})
