import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { doc, getDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { auth, db } from './firebase-config.js';

function injectStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .custom-profile-icon-container {
            display: flex;
            align-items: center;
            cursor: pointer;
            position: relative;
            
        }

        .header-profile-image {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            object-fit: cover;
            cursor: pointer;
            border: 2px solid black; /* Adds a black border of 2px */

        }

        .custom-user-initial {
            background-color: #4A90E2;
            color: #fff;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            font-weight: bold;
            display: flex;
            justify-content: center;
            align-items: center;
            text-align: center;
            cursor: pointer;
            border: 2px solid black; /* Adds a black border of 2px */

        }

        .custom-dropdown-menu {
            position: absolute;
            top: calc(100% + 8px);
            right: 0;
            background: #fff;
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
            border-radius: 8px;
            overflow: hidden;
            z-index: 10;
            width: 250px;
            display: none;
        }

        .custom-user-info {
            display: flex;
            align-items: center;
            padding: 15px;
            background-color: #f5f5f5;
            border-bottom: 1px solid #e0e0e0;
        }

        .custom-user-initial-big,
        .custom-user-profile-image-big {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 20px;
            font-weight: bold;
            margin-right: 10px;
        }

        .custom-user-profile-image-big {
            object-fit: cover;
        }

        .custom-menu-options, .custom-logout-option {
            padding: 10px;
        }

        .custom-menu-options a, .custom-logout-option a {
            text-decoration: none;
            color: #000;
            padding: 8px 0;
            display: block;
            transition: background 0.3s ease;
        }

        .custom-menu-options a:hover, .custom-logout-option a:hover {
            background-color: #f0f0f0;
        }
        html[lang="he"] .custom-dropdown-menu {
            right: auto;
            left: 0; /* Ensures the dropdown aligns to the left edge of the icon when the direction is RTL */
        }

    `;
    document.head.appendChild(style);
}

// Update the header profile image or icon 
function updateHeaderProfile(profileImage, iconColor, userName) {
    const authStateElement = document.getElementById('auth-state');
    const userInitial = userName.charAt(0).toUpperCase();

    if (profileImage) {
        authStateElement.innerHTML = `
            <div class="custom-profile-icon-container" id="custom-profile-icon">
                <img src="${profileImage}" class="header-profile-image" alt="Profile Image">
                ${getDropdownMenuHTML(userName, auth.currentUser.email, userInitial, iconColor, profileImage)}
            </div>
        `;
    } else if (iconColor) {
        authStateElement.innerHTML = `
            <div class="custom-profile-icon-container" id="custom-profile-icon">
                <span class="custom-user-initial" style="background-color: ${iconColor};">${userInitial}</span>
                ${getDropdownMenuHTML(userName, auth.currentUser.email, userInitial, iconColor)}
            </div>
        `;
    }

    setupDropdownMenu(); // Re-attach dropdown toggle
    setupLogoutHandler(); // Re-attach logout handler
}

async function handleAuthState() {
    console.log("Running handleAuthState...");
    injectStyles();

    onAuthStateChanged(auth, async (user) => {
        const authStateElement = document.getElementById('auth-state');

        if (user) {
            console.log("User is logged in:", user.email);

            const userRef = doc(db, "users", user.uid);

            // Set up a real-time listener for profile changes
            onSnapshot(userRef, (doc) => {
                if (doc.exists()) {
                    const userData = doc.data();
                    const userName = userData.name || 'User';
                    const profileImage = userData.profileImage;
                    const iconColor = userData.iconColor;

                    // Update header with latest profile info
                    updateHeaderProfile(profileImage, iconColor, userName);
                }
            });
        } else {
            console.log("No user is logged in");

            authStateElement.innerHTML = `
                <a href="connecting.html?form=login" class="login-btn">Log In</a>
                <a href="connecting.html?form=register" class="sign-up-btn">Sign Up</a>
            `;
        }
    });
}

// Generates the HTML for the dropdown menu
function getDropdownMenuHTML(userName, email, userInitial = "U", iconColor = "#4A90E2", profileImage = null) {
    const profileContent = profileImage
        ? `<img src="${profileImage}" class="custom-user-profile-image-big" alt="Profile Image">`
        : `<div class="custom-user-initial-big" style="background-color: ${iconColor};">${userInitial}</div>`;

    return `
        <div class="custom-dropdown-menu" id="custom-dropdown-menu">
            <div class="custom-user-info">
                ${profileContent}
                <div class="user-name-email">
                    <span class="user-name">${userName}</span>
                    <span class="user-email">${email}</span>
                </div>
            </div>
            <div class="custom-menu-options">
                <a href="profile.html">Edit Profile</a>
                <a href="history.html">Exercises History</a>
            </div>
            <hr>
            <div class="custom-logout-option">
                <a href="#" id="custom-logout">Log Out</a>
            </div>
        </div>
    `;
}

// Setup dropdown menu toggle
function setupDropdownMenu() {
    const profileIcon = document.getElementById('custom-profile-icon');
    const dropdownMenu = document.getElementById('custom-dropdown-menu');

    profileIcon.addEventListener('click', (event) => {
        event.stopPropagation();
        dropdownMenu.style.display = dropdownMenu.style.display === 'none' ? 'block' : 'none';

        // Adjust dropdown position to stay within viewport
        const rect = profileIcon.getBoundingClientRect();
        const dropdownRect = dropdownMenu.getBoundingClientRect();
        const isRTL = document.documentElement.dir === 'rtl';

        if (isRTL) {
            // Position for RTL
            dropdownMenu.style.left = 'auto';
            dropdownMenu.style.right = '0'; // Align to the right edge of the parent
        } else {
            // Adjust for LTR (default)
            if (dropdownRect.right > window.innerWidth) {
                dropdownMenu.style.right = '0';
                dropdownMenu.style.left = 'auto';
            } else {
                dropdownMenu.style.right = 'auto';
                dropdownMenu.style.left = '0';
            }
        }
    });

    document.addEventListener('click', (event) => {
        if (!profileIcon.contains(event.target)) {
            dropdownMenu.style.display = 'none';
        }
    });
}


// Setup logout handler
function setupLogoutHandler() {
    document.getElementById('custom-logout').addEventListener('click', () => {
        signOut(auth).then(() => {
            console.log("User signed out.");
            window.location.reload();
        }).catch((error) => {
            console.error("Error signing out:", error);
        });
    });
}

document.addEventListener("DOMContentLoaded", function () {
    console.log("Document is loaded. Fetching header...");
    fetch('header.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('header-placeholder').innerHTML = data;
            handleAuthState();
        })
        .catch(error => console.error('Error loading header:', error));
});
