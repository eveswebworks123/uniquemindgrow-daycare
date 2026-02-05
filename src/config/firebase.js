import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence, getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Access Expo environment variables directly
const firebaseConfig = {
    apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
    measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase
if (!firebaseConfig.apiKey || firebaseConfig.apiKey === 'replace_with_your_api_key') {
    console.warn('Firebase API Key is missing! Please configure your .env file.');
}

// Singleton App initialization
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Singleton Auth initialization with React Native Persistence
let auth;
try {
    // Check if auth is already initialized
    auth = getAuth(app);
} catch (error) {
    // If not, initialize it with AsyncStorage persistence
    auth = initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage)
    });
}

export { auth };
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
