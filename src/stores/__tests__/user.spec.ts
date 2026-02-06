import { setActivePinia, createPinia } from 'pinia'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useUserStore } from '../user'

// Mock dependencies
vi.mock('@/lib/firebase-service', () => ({
    firebaseService: {
        subscribeToUsers: (cb: any) => cb([]),
        addTransaction: vi.fn(),
        updateUserCoins: vi.fn()
    }
}))

vi.mock('@/lib/services/auth.service', () => ({
    subscribeToAuth: (cb: any) => cb(null),
    signOutUser: vi.fn()
}))

vi.mock('@/composables/useToast', () => ({
    useToast: () => ({ addToast: vi.fn() })
}))

vi.mock('@/lib/sound-service', () => ({
    playSound: vi.fn()
}))

vi.mock('@/router', () => ({
    default: { push: vi.fn() }
}))

describe('User Store', () => {
    beforeEach(() => {
        setActivePinia(createPinia())
    })

    it('initializes with default values', () => {
        const store = useUserStore()
        expect(store.users).toEqual([])
        expect(store.currentUser).toBeNull()
    })

    it('can switch role', () => {
        const store = useUserStore()
        // Mock users
        const manager = { id: '2', role: 'manager', nickname: 'Boss', coins: 0 }
        const employee = { id: '1', role: 'employee', nickname: 'Dev', coins: 0 }
        store.users = [manager, employee] as any
        store.currentUser = employee as any

        store.switchRole('manager')
        expect(store.currentUser?.role).toBe('manager')
        expect(store.currentUser?.id).toBe('2')
    })
})
