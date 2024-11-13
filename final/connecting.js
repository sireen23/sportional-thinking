// Import Firebase Authentication and Firestore from firebase-config.js
import { auth, db } from './firebase-config.js';

// Sign-up form submission handler
const signUpForm = document.getElementById('sign-up-form');
signUpForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;

    try {
        // Create user with Firebase Authentication
        const userCredential = await auth.createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;
        console.log("User created:", user);

        // Add user data to Firestore
        await db.collection('users').doc(user.uid).set({
            name: name,
            email: email
        });

        console.log("User data added to Firestore.");
        alert("Account created successfully!");

    } catch (error) {
        console.error("Error signing up or writing to Firestore:", error);
        alert("Error: " + error.message);
    }
});

// Sign-in form submission handler
const signInForm = document.getElementById('sign-in-form');
signInForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('signin-email').value;
    const password = document.getElementById('signin-password').value;

    try {
        // Authenticate user with Firebase Authentication
        const userCredential = await auth.signInWithEmailAndPassword(email, password);
        const user = userCredential.user;
        console.log("User signed in:", user);

        // Fetch user details from Firestore
        const docRef = db.collection('users').doc(user.uid);
        const docSnap = await docRef.get();

        if (docSnap.exists()) {
            const userData = docSnap.data();
            console.log("User data:", userData);
            alert(`Welcome back, ${userData.name}!`);
        } else {
            alert("No user data found in Firestore.");
        }

    } catch (error) {
        console.error("Error signing in:", error);
        alert("Error: " + error.message);
    }
});
