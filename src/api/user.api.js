import {
    doc,
    getDoc,
    setDoc,
    updateDoc,
    serverTimestamp,
} from 'firebase/firestore';

import { db } from './firebase';

export const userApi = {

    async getProfile(userId) {
        const userRef = doc(db, 'users', userId);
        const snapshot = await getDoc(userRef);

        return snapshot.exists()
            ? snapshot.data()
            : null;
    },

    async createProfile(userId, profileData) {
        const userRef = doc(db, 'users', userId);

        await setDoc(userRef, {
            ...profileData,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
        });
    },

    async updateProfile(userId, profileData) {
        const userRef = doc(db, 'users', userId);

        await updateDoc(userRef, {
            ...profileData,
            updatedAt: serverTimestamp(),
        });
    },

};