import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
} from 'firebase/auth';

import { auth } from './firebase';

export const authApi = {
    register(email, password) {
        return createUserWithEmailAndPassword(
            auth, email, password
        );
    },

    login(email, password) {
        return signInWithEmailAndPassword(
            auth, email, password
        );
    },

    logout() {
        return signOut(auth);
    },
};