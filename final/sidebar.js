import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { auth, db } from './firebase-config.js';

// Function to highlight the active sidebar item based on the current URL
function highlightActiveSidebarItem() {
    const currentPage = window.location.pathname.split('/').pop();
    const sidebarLinks = document.querySelectorAll('.sidebar .menu-item');
    sidebarLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Function to update the sidebar profile icon and username based on user data
async function updateSidebarProfile() {
    onAuthStateChanged(auth, async (user) => {
        if (user) {
            const userRef = doc(db, "users", user.uid);
            try {
                const userDoc = await getDoc(userRef);
                if (userDoc.exists()) {
                    const userData = userDoc.data();
                    const userName = userData.name || "User";
                    const profileImage = userData.profileImage;
                    const iconColor = userData.iconColor || "#D97B66"; // Default color if not set
                    const userInitial = userName.charAt(0).toUpperCase();

                    // Update username display in sidebar
                    document.getElementById("sidebar-username").textContent = userName;

                    // Select the profile icon container
                    const profileIconContainer = document.getElementById("sidebar-profile-icon");

                    // Display either the profile image or the initial icon with color
                    if (profileImage) {
                        // If there's a profile image, display it
                        profileIconContainer.innerHTML = `
                            <img src="${profileImage}" alt="Profile Picture" class="sidebar-profile-image">
                        `;
                        profileIconContainer.querySelector("img").style.cssText = `
                            width: 100%;
                            height: 100%;
                            border-radius: 50%;
                            object-fit: cover;
                            display: block;
                        `;
                    } else {
                        // Otherwise, display the initials with background color
                        profileIconContainer.innerHTML = `
                            <span class="sidebar-user-initial">${userInitial}</span>
                        `;
                        profileIconContainer.querySelector("span").style.cssText = `
                            width: 100%;
                            height: 100%;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            border-radius: 50%;
                            background-color: ${iconColor};
                            color: white;
                            font-size: 32px; /* Increased font size for larger container */
                            font-weight: bold;
                            text-align: center;
                        `;
                    }

                    // Apply additional styling to the container to ensure centering
                    profileIconContainer.style.cssText = `
                        width: 150px;
                        height: 150px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        border-radius: 50%;
                        overflow: hidden;
                        margin: 0 auto; /* Center the icon/image */
                    `;
                } else {
                    console.log("No user data found in Firestore.");
                }
            } catch (error) {
                console.error("Error fetching user data:", error);
            }
        } else {
            console.log("User is not logged in.");
        }
    });
}

// Ensure the sidebar is loaded before applying the highlight and profile icon update
document.addEventListener('DOMContentLoaded', function() {
    fetch('sidebar.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('sidebar-placeholder').innerHTML = data;
            highlightActiveSidebarItem();
            updateSidebarProfile(); // Update profile after loading sidebar
        })
        .catch(error => console.error('Error loading sidebar:', error));
});
