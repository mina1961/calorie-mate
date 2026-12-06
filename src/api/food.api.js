import {
    collection,
    addDoc,
    serverTimestamp,
    getDocs,
    getDoc,
    query,
    where,
    doc,
    updateDoc,
    deleteDoc,
} from 'firebase/firestore';

import { db } from './firebase';

export const foodApi = {

    async createFoodEntry(userId, foodData) {
        const foodEntriesRef = collection(
            db,
            'users',
            userId,
            'foodEntries'
        );

        const docRef = await addDoc(foodEntriesRef, {
            ...foodData,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
        });

        return docRef.id;
    },
    async getFoodEntries(userId, date) {
        const foodEntriesRef = collection(
            db,
            'users',
            userId,
            'foodEntries'
        );

        const q = query(
            foodEntriesRef,
            where('date', '==', date)
        );

        const snapshot = await getDocs(q);

        return snapshot.docs.map((doc) => ({
            ...doc.data(),
            id: doc.id,
        }));
    },
    async getFoodEntry(userId, entryId) {
        const foodEntryRef = doc(
            db,
            'users',
            userId,
            'foodEntries',
            entryId
        );

        const snapshot = await getDoc(foodEntryRef);

        if (!snapshot.exists()) {
            return null;
        }

        return {
            ...snapshot.data(),
            id: snapshot.id,
        };
    },
    async updateFoodEntry(userId, entryId, foodData) {
        const foodEntryRef = doc(
            db,
            'users',
            userId,
            'foodEntries',
            entryId
        );

        await updateDoc(foodEntryRef, {
            ...foodData,
            updatedAt: serverTimestamp(),
        });
    },
    async deleteFoodEntry(userId, entryId) {
        const foodEntryRef = doc(
            db,
            'users',
            userId,
            'foodEntries',
            entryId
        );

        await deleteDoc(foodEntryRef);
    },

};