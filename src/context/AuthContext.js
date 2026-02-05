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
    createUserWithEmailAndPassword,
    sendPasswordResetEmail
} from 'firebase/auth';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let unsubscribeProfile = null;

        // Listen for auth state changes
        const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
            // Clean up previous profile listener if it exists
            if (unsubscribeProfile) {
                unsubscribeProfile();
                unsubscribeProfile = null;
            }

            if (firebaseUser) {
                setLoading(true);
                setError(null);

                // Fetch user role and additional data from Firestore with real-time sync
                // This allows using local cache immediately if offline
                unsubscribeProfile = onSnapshot(doc(db, 'users', firebaseUser.uid),
                    (userDoc) => {
                        if (userDoc.exists()) {
                            setUser({ ...firebaseUser, ...userDoc.data() });
                        } else {
                            setUser(firebaseUser);
                        }
                        setLoading(false);
                    },
                    (err) => {
                        console.error("Error syncing user data:", err);
                        // If it's a permission error, it's likely the rules or document missing
                        // But we still have the firebaseUser (Auth)
                        setError("Profile sync issue: " + err.message);
                        setUser(firebaseUser);
                        setLoading(false);
                    }
                );
            } else {
                setUser(null);
                setLoading(false);
            }
        });

        return () => {
            unsubscribeAuth();
            if (unsubscribeProfile) unsubscribeProfile();
        };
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

    const register = async (email, password, name = '') => {
        setError(null);
        try {
            const cred = await createUserWithEmailAndPassword(auth, email, password);
            // Create user doc - Role is hardcoded to 'parent' for security
            await setDoc(doc(db, 'users', cred.user.uid), {
                email,
                role: 'parent',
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

    const forgotPassword = async (email) => {
        setError(null);
        try {
            await sendPasswordResetEmail(auth, email);
            return { success: true };
        } catch (err) {
            setError(err.message);
            return { success: false, msg: err.message };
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
        forgotPassword,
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
