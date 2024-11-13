import { auth, db } from './firebase-config.js';
import { doc, getDoc, updateDoc } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js';
import { updatePassword, reauthenticateWithCredential, EmailAuthProvider } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';

let originalUserData = {};
let currentUser = null; // Store the current user

auth.onAuthStateChanged(async (user) => {
    if (user) {
        console.log('User is logged in:', user.email);
        currentUser = user;

        const userRef = doc(db, 'users', user.uid);

        try {
            const userDoc = await getDoc(userRef);
            if (userDoc.exists()) {
                const userData = userDoc.data();
                console.log('Fetched user data:', userData);

                originalUserData = { ...userData };
                fillProfileFields(userData);

                document.getElementById('save-changes-btn').addEventListener('click', async () => {
                    await saveProfileChanges(userRef, currentUser);
                });

                document.getElementById('cancel-btn').addEventListener('click', () => {
                    fillProfileFields(originalUserData);
                    console.log('Profile fields restored to original data.');
                });
            } else {
                console.error('User document does not exist.');
            }
        } catch (error) {
            console.error('Error fetching user data:', error);
        }
    } else {
        console.error('User is not logged in.');
    }
});

// Function to fill the profile fields with user data
function fillProfileFields(userData) {
    // Set basic fields
    document.getElementById('profile-name').value = userData.name || '';
    document.getElementById('profile-email').value = userData.email || '';
    document.getElementById('profile-phone').value = userData.phone || '';

    // Handle Age Range Dropdown
    const ageRangeSelect = document.getElementById('profile-age-range');
    console.log('Setting age range to:', userData.ageRange);
    ageRangeSelect.value = userData.ageRange || '';
    console.log('Age range selected value:', ageRangeSelect.value);

    // Handle Gender Dropdown
    const genderSelect = document.getElementById('profile-gender');
    console.log('Setting gender to:', userData.gender);
    genderSelect.value = userData.gender || '';
    console.log('Gender select value after setting:', genderSelect.value);

    // Additional debugging to check if value was correctly set
    if (genderSelect.value !== userData.gender) {
        console.warn(`Failed to set gender dropdown value to ${userData.gender}. Possible mismatch in value.`);
        console.log('Available options in gender select:', Array.from(genderSelect.options).map(option => option.value));
    }

    // Handle Profile Image Display
    const profileImage = document.getElementById('profile-image');
    const initials = document.getElementById('initials');
    const userIcon = document.getElementById('user-icon');

    if (userData.profileImage && userData.profileImage !== 'null') {
        profileImage.src = userData.profileImage;
        profileImage.style.display = 'block';
        initials.style.display = 'none';
    } else {
        initials.textContent = userData.name ? userData.name.charAt(0).toUpperCase() : 'A';
        initials.style.display = 'block';
        profileImage.style.display = 'none';
        userIcon.style.backgroundColor = userData.iconColor || '#D3D3D3';
    }
}


// Function to save profile changes
async function saveProfileChanges(userRef, user) {
    const updatedName = document.getElementById('profile-name').value;
    const updatedPhone = document.getElementById('profile-phone').value;
    const updatedAgeRange = document.getElementById('profile-age-range').value;
    const updatedGender = document.getElementById('profile-gender').value;
    const newPassword = document.getElementById('profile-password').value;

    const updatedData = {};
    if (updatedName !== originalUserData.name) updatedData.name = updatedName;
    if (updatedPhone !== originalUserData.phone) updatedData.phone = updatedPhone;
    if (updatedAgeRange !== originalUserData.ageRange) updatedData.ageRange = updatedAgeRange;
    if (updatedGender !== originalUserData.gender) updatedData.gender = updatedGender;

    try {
        if (Object.keys(updatedData).length > 0) {
            await updateDoc(userRef, updatedData);
            console.log('Profile updated successfully:', updatedData);
            alert('Profile updated successfully!');
            originalUserData = { ...originalUserData, ...updatedData };
        }

        if (newPassword) {
            await updateUserPassword(user, newPassword);
            document.getElementById('profile-password').value = '';
        }
    } catch (error) {
        console.error('Error updating profile:', error);
        alert('Failed to update profile. Please try again.');
    }
}

// Handle image upload and icon color selection
document.addEventListener('DOMContentLoaded', () => {
    const storage = getStorage();
    const uploadImageBtn = document.getElementById('upload-image-btn');
    const chooseColorBtn = document.getElementById('choose-color-btn');
    const imageInput = document.getElementById('image-input');
    const colorInput = document.getElementById('color-input');
    const profileImage = document.getElementById('profile-image');
    const initials = document.getElementById('initials');
    const userIcon = document.getElementById('user-icon');

    uploadImageBtn.addEventListener('click', () => imageInput.click());

    imageInput.addEventListener('change', async (event) => {
        const file = event.target.files[0];
        if (file && currentUser) {
            const fileRef = ref(storage, `profileImages/${currentUser.uid}.jpg`);

            try {
                await uploadBytes(fileRef, file);
                console.log('Image successfully uploaded to Firebase Storage.');

                const downloadURL = await getDownloadURL(fileRef);
                if (downloadURL) {
                    await updateDoc(doc(db, 'users', currentUser.uid), {
                        profileImage: downloadURL,
                        iconColor: null  // Clear icon color when image is chosen
                    });
                    console.log('Image URL saved to Firestore:', downloadURL);

                    // Update the profile image display in the UI
                    profileImage.src = downloadURL;
                    profileImage.style.display = 'block';
                    initials.style.display = 'none';

                    // Update originalUserData for local consistency
                    originalUserData.profileImage = downloadURL;
                    originalUserData.iconColor = null;
                }
            } catch (error) {
                console.error('Error uploading image:', error);
                alert('Failed to upload image. Please try again.');
            }
        } else {
            console.error('No file selected or user not authenticated');
        }
    });

    chooseColorBtn.addEventListener('click', () => colorInput.click());

    colorInput.style.position = 'absolute';
    colorInput.style.left = '50%';
    colorInput.style.top = '50%';
    colorInput.style.transform = 'translate(-50%, -50%)';

    colorInput.addEventListener('input', async () => {
        const selectedColor = colorInput.value;
        userIcon.style.backgroundColor = selectedColor;
        profileImage.style.display = 'none';
        initials.style.display = 'block';

        if (currentUser) {
            try {
                await updateDoc(doc(db, 'users', currentUser.uid), {
                    iconColor: selectedColor,
                    profileImage: null  // Clear image when color icon is chosen
                });

                const fileRef = ref(storage, `profileImages/${currentUser.uid}.jpg`);
                await deleteObject(fileRef);
                console.log('Removed existing image from Firebase Storage');

                originalUserData.iconColor = selectedColor;
                originalUserData.profileImage = null;
            } catch (error) {
                console.error('Error setting icon color or deleting image:', error);
                alert('Failed to set icon color. Please try again.');
            }
        }
    });
});

async function updateUserPassword(user, newPassword) {
    try {
        await updatePassword(user, newPassword);
        console.log('Password updated successfully.');
        alert('Password updated successfully!');
    } catch (error) {
        console.error('Error updating password:', error);

        if (error.code === 'auth/requires-recent-login') {
            reauthenticateUser(user).then(async () => {
                try {
                    await updatePassword(user, newPassword);
                    console.log('Password updated successfully after reauthentication.');
                    alert('Password updated successfully after reauthentication!');
                    document.getElementById('profile-password').value = '';
                } catch (error) {
                    console.error('Error updating password after reauthentication:', error);
                    alert('Failed to update password after reauthentication. Please try again.');
                }
            }).catch((reauthError) => {
                console.error('Reauthentication failed:', reauthError);
                alert('Reauthentication required. Please log in again.');
            });
        } else {
            alert('Failed to update password. Please try again.');
        }
    }
}

async function reauthenticateUser(user) {
    const password = prompt('Please enter your current password to confirm the change:');
    if (!password) throw new Error('Password not provided for reauthentication.');

    const credential = EmailAuthProvider.credential(user.email, password);
    await reauthenticateWithCredential(user, credential);
    console.log('User reauthenticated successfully.');
}


// This function handles uploading the image and saving the URL in Firestore
async function handleImageUpload(file) {
    const storage = getStorage();
    const fileRef = ref(storage, `profileImages/${currentUser.uid}.jpg`);

    try {
        await uploadBytes(fileRef, file);
        const downloadURL = await getDownloadURL(fileRef);

        // Update Firestore to store the profile image URL and clear the icon color
        await updateDoc(doc(db, 'users', currentUser.uid), {
            profileImage: downloadURL,
            iconColor: null
        });

        console.log('Image URL saved to Firestore:', downloadURL);
        updateHeaderProfile(downloadURL, null); // Update header with the new image
    } catch (error) {
        console.error('Error uploading image:', error);
        alert('Failed to upload image. Please try again.');
    }
}

// This function handles setting the icon color in Firestore
async function handleIconColorSelection(color) {
    const fileRef = ref(storage, `profileImages/${currentUser.uid}.jpg`);

    try {
        await deleteObject(fileRef);  // Delete any existing image

        // Update Firestore to store the icon color and clear the profile image
        await updateDoc(doc(db, 'users', currentUser.uid), {
            profileImage: null,
            iconColor: color
        });

        console.log('Icon color saved to Firestore:', color);
        updateHeaderProfile(null, color); // Update header with the new icon color
    } catch (error) {
        console.error('Error setting icon color or deleting image:', error);
        alert('Failed to set icon color. Please try again.');
    }
}

// Function to update the header profile image or icon
function updateHeaderProfile(profileImage, iconColor) {
    const authStateElement = document.getElementById('auth-state');
    if (profileImage) {
        authStateElement.innerHTML = `<img src="${profileImage}" class="header-profile-image" alt="Profile Image">`;
    } else if (iconColor) {
        const userInitial = currentUser.displayName.charAt(0).toUpperCase();
        authStateElement.innerHTML = `
            <div class="header-user-initial" style="background-color: ${iconColor};">${userInitial}</div>
        `;
    }
}
