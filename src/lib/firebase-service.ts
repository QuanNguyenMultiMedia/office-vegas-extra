import {
    collection,
    doc,
    getDocs,
    getDoc,
    setDoc,
    addDoc,
    updateDoc,
    query,
    where,
    orderBy,
    onSnapshot,
    Timestamp,
    type DocumentData
} from 'firebase/firestore'
import { db } from './firebase'
import type { User, Task, Game, Transaction } from '@/types'

// Helper to convert Firestore dates to JS Dates
const convertDates = (data: DocumentData) => {
    const result = { ...data }
    for (const key in result) {
        if (result[key] instanceof Timestamp) {
            result[key] = result[key].toDate()
        }
    }
    return result
}

export const firebaseService = {
    // Users
    async getUsers() {
        const querySnapshot = await getDocs(collection(db, 'users'))
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User))
    },

    async updateUserCoins(userId: string, newCoins: number) {
        const userRef = doc(db, 'users', userId)
        await updateDoc(userRef, { coins: newCoins })
    },


    async updateUserRole(userId: string, role: string, profile: Partial<User>) {
        const userRef = doc(db, 'users', userId)
        // Ensure profile data is included if the doc doesn't validly exist or just update role
        // For new google users, the doc exists from auth service? No, auth service only checks getDoc.
        // Wait, auth service signInWithGoogle:
        // if userDoc exists -> returns profile.
        // if not -> returns partial profile.

        // If it's a new user, we might need to setDoc instead of updateDoc if it wasn't created yet?
        // In auth.service.ts signInWithGoogle, we just return the object, we don't save to DB if it's new.
        // So setRole needs to setDoc if needed or updateDoc.

        // Let's use setDoc with merge: true for safety, or just setDoc if we know we have full profile.
        // But `profile` arg has the full user object from store.

        await setDoc(userRef, { ...profile, role }, { merge: true })
    },

    // Tasks
    subscribeToTasks(callback: (tasks: Task[]) => void) {
        const q = query(collection(db, 'tasks'), orderBy('createdAt', 'desc'))
        return onSnapshot(q, (snapshot) => {
            const tasks = snapshot.docs.map(doc => {
                const data = convertDates(doc.data())
                return { id: doc.id, ...data } as Task
            })
            callback(tasks)
        })
    },

    async addTask(task: Omit<Task, 'id'>) {
        const docRef = await addDoc(collection(db, 'tasks'), {
            ...task,
            createdAt: Timestamp.fromDate(task.createdAt),
            reviewedAt: task.reviewedAt ? Timestamp.fromDate(task.reviewedAt) : null
        })
        return docRef.id
    },

    async updateTaskStatus(taskId: string, status: Task['status'], reward: number, reviewedAt: Date) {
        const taskRef = doc(db, 'tasks', taskId)
        await updateDoc(taskRef, {
            status,
            reward,
            reviewedAt: Timestamp.fromDate(reviewedAt)
        })
    },

    // Games
    subscribeToCurrentGame(callback: (game: Game | null) => void) {
        const q = query(collection(db, 'games'), where('status', '==', 'active'))
        return onSnapshot(q, (snapshot) => {
            if (snapshot.empty) {
                callback(null)
            } else {
                const firstDoc = snapshot.docs[0];
                if (firstDoc) {
                    const data = convertDates(firstDoc.data())
                    callback({ id: firstDoc.id, ...data } as Game)
                } else {
                    callback(null)
                }
            }
        })
    },

    async updateGameCoins(gameId: string, currentCoins: number) {
        const gameRef = doc(db, 'games', gameId)
        await updateDoc(gameRef, { currentCoins })
    },

    async addGame(game: Omit<Game, 'id'>) {
        const docRef = await addDoc(collection(db, 'games'), {
            ...game,
            startDate: Timestamp.fromDate(game.startDate),
            endDate: Timestamp.fromDate(game.endDate)
        })
        return docRef.id
    },

    async updateGame(gameId: string, updates: Partial<Game>) {
        const gameRef = doc(db, 'games', gameId)
        const data: any = { ...updates }
        if (updates.startDate) data.startDate = Timestamp.fromDate(updates.startDate)
        if (updates.endDate) data.endDate = Timestamp.fromDate(updates.endDate)

        await updateDoc(gameRef, data)
    },

    async endGame(gameId: string) {
        const gameRef = doc(db, 'games', gameId)
        await updateDoc(gameRef, { status: 'ended' })
    },

    // Transactions
    subscribeToTransactions(callback: (transactions: Transaction[]) => void) {
        const q = query(collection(db, 'transactions'), orderBy('timestamp', 'desc'))
        return onSnapshot(q, (snapshot) => {
            const transactions = snapshot.docs.map(doc => {
                const data = convertDates(doc.data())
                return { id: doc.id, ...data } as Transaction
            })
            callback(transactions)
        })
    },

    async addTransaction(transaction: Omit<Transaction, 'id'>) {
        await addDoc(collection(db, 'transactions'), {
            ...transaction,
            timestamp: Timestamp.fromDate(transaction.timestamp)
        })
    }
}
