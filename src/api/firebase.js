// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import {
    initializeAuth,
    getReactNativePersistence
} from 'firebase/auth';

import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: 'AIzaSyBgOO4kt5DHUUNrOMHvIdQr5UMUKcaW3O8',
    authDomain: 'calorie-mate-7fe28.firebaseapp.com',
    projectId: 'calorie-mate-7fe28',
    storageBucket: 'calorie-mate-7fe28.firebasestorage.app',
    messagingSenderId: '701517239045',
    appId: '1:701517239045:web:0112e3eb7d6348f65c1d6c'
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);