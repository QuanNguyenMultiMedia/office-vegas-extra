import { setActivePinia, createPinia } from 'pinia'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useGameStore } from '../game'

// Mock dependencies
vi.mock('@/lib/firebase-service', () => ({
    firebaseService: {
        subscribeToCurrentGame: (cb: any) => cb(null),
        subscribeToTasks: (cb: any) => cb([]),
        subscribeToTransactions: (cb: any) => cb([]),
        addTask: vi.fn(),
        addGame: vi.fn(),
        updateGame: vi.fn(),
        endGame: vi.fn(),
        updateTaskStatus: vi.fn(),
        addTransaction: vi.fn(),
        updateGameCoins: vi.fn()
    }
}))

vi.mock('@/composables/useToast', () => ({
    useToast: () => ({ addToast: vi.fn() })
}))

vi.mock('@/lib/sound-service', () => ({
    playSound: vi.fn()
}))

vi.mock('../user', () => ({
    useUserStore: vi.fn(() => ({
        employees: [],
        addCoins: vi.fn()
    }))
}))

describe('Game Store', () => {
    beforeEach(() => {
        setActivePinia(createPinia())
    })

    it('initializes with default values', () => {
        const store = useGameStore()
        expect(store.tasks).toEqual([])
        expect(store.currentGame).toBeNull()
    })
})
