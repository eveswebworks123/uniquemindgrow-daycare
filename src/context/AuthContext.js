import React, { createContext, useState, useContext, useEffect } from 'react';
import { auth, db, storage } from '../config/firebase';
import {
    ref,
    uploadBytes,
    getDownloadURL
} from 'firebase/storage';
import {
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    createUserWithEmailAndPassword
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Listen for auth state changes
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                // Fetch user role and additional data from Firestore
                try {
                    const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
                    if (userDoc.exists()) {
                        setUser({ ...firebaseUser, ...userDoc.data() });
                    } else {
                        // Fallback if no firestore doc exists yet (e.g. just signed up)
                        setUser(firebaseUser);
                    }
                } catch (err) {
                    console.error("Error fetching user data:", err);
                    setUser(firebaseUser);
                }
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const login = async (email, password) => {
        setError(null);
        try {
            await signInWithEmailAndPassword(auth, email, password);
            return { success: true };
        } catch (err) {
            let msg = err.message;
            if (err.code === 'auth/invalid-email') msg = 'Invalid email address.';
            if (err.code === 'auth/user-not-found') msg = 'User not found.';
            if (err.code === 'auth/wrong-password') msg = 'Incorrect password.';
            if (err.code === 'auth/invalid-credential') msg = 'Invalid credentials.';
            if (err.code === 'auth/email-already-in-use') msg = 'Email already in use.';
            if (err.code === 'auth/weak-password') msg = 'Password should be at least 6 characters.';
            if (err.code === 'auth/invalid-api-key') msg = 'Invalid API Key. Check .env file.';
            setError(msg);
            return { success: false, msg };
        }
    };

    const register = async (email, password, role = 'parent', name = '') => {
        setError(null);
        try {
            const cred = await createUserWithEmailAndPassword(auth, email, password);
            // Create user doc
            await setDoc(doc(db, 'users', cred.user.uid), {
                email,
                role,
                name,
                createdAt: new Date().toISOString()
            });
            return { success: true };
        } catch (err) {
            let msg = err.message;
            if (err.code === 'auth/invalid-email') msg = 'Invalid email address.';
            if (err.code === 'auth/email-already-in-use') msg = 'Email already in use.';
            if (err.code === 'auth/weak-password') msg = 'Password should be at least 6 characters.';
            if (err.code === 'auth/invalid-api-key') msg = 'Invalid API Key. Check .env file.';
            setError(msg);
            return { success: false, msg };
        }
    };

    const logout = async () => {
        try {
            await signOut(auth);
        } catch (err) {
            console.error(err);
        }
    };

    const uploadImage = async (uri) => {
        try {
            const response = await fetch(uri);
            const blob = await response.blob();
            const filename = `profile_images/${user.uid}_${Date.now()}.jpg`;
            const storageRef = ref(storage, filename);

            await uploadBytes(storageRef, blob);
            const downloadURL = await getDownloadURL(storageRef);
            return downloadURL;
        } catch (err) {
            console.error("Upload Error: ", err);
            throw err;
        }
    };

    const updateProfileImage = async (url) => {
        try {
            await setDoc(doc(db, 'users', user.uid), { photoUrl: url }, { merge: true });
            // Update local state
            setUser(prev => ({ ...prev, photoUrl: url }));
        } catch (err) {
            console.error("Update Profile Error: ", err);
            throw err;
        }
    };

    const value = React.useMemo(() => ({
        user,
        loading,
        login,
        register,
        logout,
        uploadImage,
        updateProfileImage,
        error
    }), [user, loading, error]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
