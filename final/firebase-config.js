import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { 
    getAuth, 
    setPersistence, 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword, 
    browserLocalPersistence 
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

const firebaseConfig = {
    apiKey: "AIzaSyBcV2X-xjbDNJvmIHmx1sYvz7R8v3I7SQU",
    authDomain: "sportional-thinking-f5139.firebaseapp.com",
    projectId: "sportional-thinking-f5139",
    storageBucket: "sportional-thinking-f5139.appspot.com",
    messagingSenderId: "339799449412",
    appId: "1:339799449412:web:ce953be1b284181bdc0111"
};

console.log("Initializing Firebase...");
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

setPersistence(auth, browserLocalPersistence)
    .then(() => {
        console.log('Persistence is set to LOCAL');
    })
    .catch((error) => {
        console.error('Error setting persistence:', error);
    });

document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM fully loaded");

    const submitSignup = document.getElementById('submit_signup');
    if (submitSignup) {
        submitSignup.addEventListener("click", function (event) {
            event.preventDefault();

            const email = document.getElementById('signup_email').value;
            const password = document.getElementById('signup_password').value;
            const name = document.getElementById('signup_name').value;
            const phone = document.getElementById('signup_phone').value;
            const gender = document.getElementById('signup_gender').value;
            const ageRange = document.getElementById('signup_age_range').value;

            // Validate input fields
            if (!name || !email || !password || !phone || !gender || !ageRange) {
                alert("All fields are required. Please fill in all fields.");
                return;
            }
            if (isNaN(phone)) {
                alert("Phone number must be numeric.");
                return;
            }

            createUserWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {
                    const user = userCredential.user;
                    const defaultIconColor = "#127568";

                    setDoc(doc(db, "users", user.uid), {
                        name: name,
                        email: email,
                        phone: phone,
                        gender: gender,
                        ageRange: ageRange,
                        uid: user.uid,
                        iconColor: defaultIconColor, // Set default icon color
                        profileImage: "" // Default profile image (empty string or null)
                    }).then(() => {
                        alert(`User information saved successfully. Welcome, ${name}!`);
                        // Switch to sign-in form after successful sign-up
                        const container = document.getElementById('container');
                        if (container) {
                            container.classList.remove("active");
                        }
                    }).catch((error) => {
                        alert("Error saving user data: " + error.message);
                    });
                }).catch((error) => {
                    alert("Error creating user: " + error.message);
                });
        });
    }

    const submitSignin = document.getElementById('submit_signin');
    if (submitSignin) {
        submitSignin.addEventListener("click", function (event) {
            event.preventDefault();

            const email = document.getElementById('signin_email').value;
            const password = document.getElementById('signin_password').value;

            signInWithEmailAndPassword(auth, email, password)
                .then(async (userCredential) => {
                    const user = userCredential.user;

                    // Fetch the user's name from Firestore
                    const userRef = doc(db, "users", user.uid);
                    const userDoc = await getDoc(userRef);
                    if (userDoc.exists()) {
                        const userData = userDoc.data();
                        const userName = userData.name || "User";
                        alert(`Welcome back, ${userName}!`);
                    } else {
                        alert("Welcome back!");
                    }

                    // Redirect to workouts.html after successful sign-in
                    window.location.href = 'workouts.html';
                })
                .catch((error) => {
                    alert("Error signing in: " + error.message);
                });
        });
    }
});

export { auth, db };
