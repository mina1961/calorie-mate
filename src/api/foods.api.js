import { db } from './firebase';

import {
    collection,
    getDocs,
    doc,
    getDoc,
    query,
    orderBy,
} from 'firebase/firestore';

export const foodsApi = {

    async getFoods() {
        const foodsRef = collection(db, 'foods');

        const foodsQuery = query(
            foodsRef,
            orderBy('name', 'asc')
        );

        const snapshot = await getDocs(foodsQuery);

        return snapshot.docs.map((document) => ({
            ...document.data(),
            id: document.id,
        }));
    },

    async getFood(foodId) {
        const foodRef = doc(db, 'foods', foodId);

        const snapshot = await getDoc(foodRef);

        if (!snapshot.exists()) {
            return null;
        }

        return {
            ...snapshot.data(),
            id: snapshot.id,
        };
    },
};