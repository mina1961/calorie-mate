import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendPasswordResetEmail,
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

    resetPassword(email) {
        return sendPasswordResetEmail(auth, email);
    },

    logout() {
        return signOut(auth);
    },
};