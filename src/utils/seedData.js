import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, collection, addDoc, getDocs, Timestamp } from 'firebase/firestore';
import { auth, db } from '../config/firebase';

export const seedDatabase = async () => {
    try {
        console.log("Starting Seed Process...");

        // 1. Create Owner/Admin Account
        const adminEmail = "Taranpreet-Kaur@uniquemindgrow.ca";
        const adminPassword = "TrnP!Kaur$2026";

        let adminUser;
        try {
            // Try to create
            const userCredential = await createUserWithEmailAndPassword(auth, adminEmail, adminPassword);
            adminUser = userCredential.user;
            console.log("Admin account created.");
        } catch (error) {
            if (error.code === 'auth/email-already-in-use') {
                // If exists, sign in to get uid
                const userCredential = await signInWithEmailAndPassword(auth, adminEmail, adminPassword);
                adminUser = userCredential.user;
                console.log("Admin account already exists, logging in to update data.");
            } else {
                throw error;
            }
        }

        if (adminUser) {
            await setDoc(doc(db, 'users', adminUser.uid), {
                email: adminEmail,
                name: "Taranpreet Kaur",
                role: 'admin',
                createdAt: new Date().toISOString()
            });
        }

        // 2. Create Staff Account
        const staffEmail = "staff@uniquemindgrow.ca";
        const staffPassword = "password";
        // Note: In a real app we wouldn't hardcode passwords like this for creation if auth is already handled, 
        // but for a seed script we assume we are setting up the env. 
        // We often can't programmatically create multiple auth users without logging out.
        // So for simplicity, we will just insert the DATA for staff/children assuming they might sign up later 
        // OR we just create data that doesn't strictly depend on Auth UID for display purposes (like children).

        // Actually, to display "No activities found", we need DATA.
        // Let's add some Children
        const childrenRef = collection(db, 'children');
        const child1 = await addDoc(childrenRef, {
            fullName: "Arav Singh",
            age: "4",
            parentName: "Vikram Singh",
            parentEmail: "parent@uniquemindgrow.ca",
            assignedStaffId: "staff_placeholder",
            specialNeeds: "Mild ASD",
            createdAt: new Date().toISOString()
        });

        const child2 = await addDoc(childrenRef, {
            fullName: "Priya Sharma",
            age: "5",
            parentName: "Anjali Sharma",
            parentEmail: "anjali@test.com",
            assignedStaffId: "staff_placeholder",
            specialNeeds: "None",
            createdAt: new Date().toISOString()
        });

        // 3. Add Activity Logs
        const activitiesRef = collection(db, 'activities');
        await addDoc(activitiesRef, {
            childId: child1.id,
            childName: "Arav Singh",
            type: "Meal",
            description: "Ate all his lunch (Dal & Rice).",
            timestamp: Timestamp.now(),
            staffName: "Staff Member"
        });

        await addDoc(activitiesRef, {
            childId: child1.id,
            childName: "Arav Singh",
            type: "Nap",
            description: "Slept for 1 hour.",
            timestamp: Timestamp.now(),
            staffName: "Staff Member"
        });

        await addDoc(activitiesRef, {
            childId: child2.id,
            childName: "Priya Sharma",
            type: "Learning",
            description: "Practiced fine motor skills with blocks.",
            timestamp: Timestamp.now(),
            staffName: "Staff Member"
        });

        // 4. Add Notices
        const noticesRef = collection(db, 'notices');
        await addDoc(noticesRef, {
            title: "Holiday Announcement",
            message: "Daycare will be closed on Monday for Thanksgiving.",
            date: new Date().toISOString(),
            postedBy: "Taranpreet Kaur"
        });

        await addDoc(noticesRef, {
            title: "Flu Season Reminder",
            message: "Please ensure your child is vaccinated.",
            date: new Date().toISOString(),
            postedBy: "Admin"
        });

        return { success: true, message: `Setup Complete! Admin Login: ${adminEmail}` };

    } catch (error) {
        console.error("Seed Error:", error);
        return { success: false, message: error.message };
    }
};
