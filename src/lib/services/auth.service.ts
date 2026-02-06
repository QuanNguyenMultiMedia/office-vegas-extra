import { db, auth } from '../firebase';
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    updateProfile,
    signOut,
    onAuthStateChanged,
    GoogleAuthProvider,
    signInWithPopup,
    type User as FirebaseUser
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import type { User } from '@/types';

export const signIn = async ({ email, password }: any) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
    if (!userDoc.exists()) {
        throw new Error('User profile not found');
    }
    return { profile: { id: userDoc.id, ...userDoc.data() } as User };
};

export const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    const userDoc = await getDoc(doc(db, 'users', user.uid));

    // Return existing profile if exists
    if (userDoc.exists()) {
        return { profile: { id: userDoc.id, ...userDoc.data() } as User, isNewString: false };
    }

    // Return partial profile for new user (no role yet)
    return {
        profile: {
            id: user.uid,
            name: user.displayName || 'Unknown',
            nickname: user.displayName || 'Unknown',
            coins: 0,
            // role is missing here, handled in onboarding
        } as Partial<User>,
        isNewUser: true
    };
};

export const signUp = async ({ email, password, name, nickname, role }: any) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await updateProfile(user, { displayName: nickname });

    const profile: User = {
        id: user.uid,
        name,
        nickname,
        role,
        coins: 0,
    };

    await setDoc(doc(db, 'users', user.uid), profile);
    return { profile };
};

export const signOutUser = async () => {
    await signOut(auth);
};

export const waitForAuth = () => {
    return new Promise<FirebaseUser | null>((resolve) => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            unsubscribe()
            resolve(user)
        })
    })
}
