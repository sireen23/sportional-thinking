const translations = {
    en: {
        selectMuscleTitle: "Please select your muscle(s)",
        alreadySelected: "You've already selected this muscle. Please choose another.",
        maxMuscleSelection: "You can only select {count} muscle(s).",
        addJointsFirst: "Please add joints first.",
        startPosition: "start position of the body",
        instructionText: "Please select the number of joints",
        repeatPrompt: "Please enter a number:",
        shoulder: "shoulder",
        knee: "knee",
        pelvis: "pelvis",
        "upper-body": "upper body part",
        elbow: "elbow",
        repeat: "repeat",
        addJoint: "add joint",
        organ: "organ",
        movement: "movement",
        triangleButton1: "standing",
        triangleButton2: "laying",
        triangleButton3: "standing on four",
        videoInfo: "Data and information - working muscles, number of repetitions for each muscle, common mistakes",
        instructionText: "Please select the number of joints:",
        jointButtons: ["1 joint", "2 joints"],
        organButtons: ["knee", "elbow", "pelvis", "upper body part", "shoulder"],
        movementButtons: ["flexion", "extension"],
        step: "Step",
        chooseMovement: "Choose movement for",
        addJointsFirst: "Please add joints first.",
        upperBodyPart: "upper body part",
        "upper body part": "upper body part",
        "The choices are inappropriate or no matching media found.": "The choices are inappropriate or no matching media found."

    },
    he: {
        selectMuscleTitle: "אנא בחר את השריר(ים) שלך",
        alreadySelected: "כבר בחרת את השריר הזה. בחר שריר אחר.",
        maxMuscleSelection: "ניתן לבחור רק {count} שרירים.",
        addJointsFirst: "אנא הוסף מפרקים תחילה.",
        instructionText: "אנא בחר את מספר המפרקים",
        repeatPrompt: "אנא הזן מספר חזרות",
        startPosition: "בחר מנח גוף התחלתי",
        repeat: "חזרות",
        addJoint: "הוסף מפרק",
        organ: "איבר",
        movement: "תנועה",
        triangleButton1: "עמידה",
        triangleButton2: "שכיבה",
        triangleButton3: "עמידה על ארבע",
        videoInfo: "נתונים ומידע - שרירים עובדים, מספר חזרות לכל שריר, טעויות נפוצות",
        instructionText: "אנא בחר את מספר המפרקים:",
        jointButtons: ["מפרק 1", "מפרקים 2"],
        organButtons: ["ברך", "מרפק", "ירך", "חלק גוף עליון", "כתף"],
        movementButtons: ["כפיפה", "פשיטה"],
        shoulder: "כתף",
        knee: "ברך",
        pelvis: "ירך",
        "upper-body": "חלק גוף עליון",
        elbow: "מרפק",
        step: "שלב",
        chooseMovement: "בחר תנועה עבור",
        addJointsFirst: "אנא הוסף מפרקים תחילה.",
        upperBodyPart: "חלק גוף עליון",
        "upper body part": "חלק גוף עליון",
        "The choices are inappropriate or no matching media found.": "האפשרויות אינן מתאימות או שלא נמצאה מדיה תואמת."

    }
};

function getTranslation(key) {
    const language = document.documentElement.lang || 'en'; // Default to English
    return translations[language][key] || key; // Return the key itself if no translation found
}

function normalizeKey(key) {
    return key.replace(/\s+/g, '-'); // Replace spaces with hyphens
}



function showOverlay() {
    const overlay = document.createElement('div');
    overlay.classList.add('popup-overlay');
    overlay.style.position = 'fixed';
    overlay.style.top = 0;
    overlay.style.left = 0;
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.5)'; // Semi-transparent background
    overlay.style.zIndex = '999'; // Ensure the overlay is below the popup
    document.body.appendChild(overlay);
}

function hideOverlay() {
    const overlay = document.querySelector('.popup-overlay');
    if (overlay) {
        overlay.remove();
    }
}


// Function to Change Language
// function changeLanguage(language) {
//     document.documentElement.lang = language;
//     const elements = document.querySelectorAll('[data-key]');
//     elements.forEach(element => {
//         const key = element.getAttribute('data-key');
//         element.textContent = translations[language][key];
//     });
//     resetOptions(); // Reset all options when language changes
// }

// Function to reset all options
function resetOptions() {
    // Reset all selections
    const positionButtons = document.querySelectorAll('.triangle-button');
    const greenButton = document.getElementById('startPosition');
    const whiteButton = document.getElementById('repeat');
    const blueButton = document.getElementById('addJoint');
    const pinkButton = document.getElementById('organ');
    const yellowButton = document.getElementById('movement');
    const playButton = document.querySelector('.play-button');
    const enlargeButton = document.querySelector('.enlarge-button');
    const videoDiv = document.querySelector('.video-div');
    const videoInfo = document.querySelector('.video-info');

    // Hide all position buttons
    positionButtons.forEach(button => {
        button.classList.add('hidden');
    });

    // Enable the first button and disable the rest
    greenButton.disabled = false;
    whiteButton.disabled = true;
    blueButton.disabled = true;
    pinkButton.disabled = true;
    yellowButton.disabled = true;

    // Clear the green rectangular if it exists
    const greenDiv = document.querySelector('.rectangular-wrapper .green-rectangular');
    if (greenDiv) greenDiv.remove();

    // Clear the repeatDiv and jointBoxContainer if they exist
    const repeatDiv = document.querySelector('.repeat-div');
    if (repeatDiv) repeatDiv.remove();

    const jointBoxContainer = document.querySelector('.joint-box-container');
    if (jointBoxContainer) jointBoxContainer.remove();

    // Clear the SVG element if it exists
    const svgElement = document.querySelector('.code-screen object'); // Adjust selector if needed
    if (svgElement) svgElement.remove();

    // Clear user choices
    userChoices = {
        position: null,
        repeat: null,
        joints: null,
        organs: [],
        movement: null
    };

    // Update video-div with icon and background color
    videoDiv.innerHTML = '<img src="images/video.png" alt="Video Icon" class="video-icon">';
    videoDiv.style.backgroundColor = '#6F6F6F';

    // Determine the current language from localStorage
    const currentLanguage = localStorage.getItem('language') || 'en';

    // Set video info text based on language
    const videoInfoText = currentLanguage === 'he'
        ? 'נתונים ומידע - שרירים פעילים, מספר חזרות לכל שריר, טעויות נפוצות'
        : 'Data and information - working muscles, number of repetitions for each muscle, common mistakes';

    // Update video-info with icon and text
    videoInfo.innerHTML = `
    <img src="images/information.png" alt="Info Icon" class="info-icon">
    <p>${videoInfoText}</p>
`;


    // Disable buttons
    playButton.disabled = true;
    enlargeButton.disabled = true;

    console.log('User choices reset:', userChoices);
}




// State object to store user choices
let userChoices = {
    position: null,
    repeat: null,
    joints: null,
    organs: [],
    movement: null
};


// Import Firebase modules from your config
import { auth, db } from './firebase-config.js';
import { doc, collection, addDoc } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';


// Function to save exercise data to Firebase Firestore
async function saveExerciseToFirestore(exerciseData) {
    const user = auth.currentUser;

    if (!user) {
        console.log('User is not logged in. History will not be saved.');
        return;
    }

    const userId = user.uid;
    const exerciseEntry = {
        ...exerciseData,
        date: new Date().toISOString() // Save the date of the exercise
    };

    try {
        const userRef = doc(db, 'users', userId);
        await addDoc(collection(userRef, 'history'), exerciseEntry);
        console.log('Exercise saved to history successfully!');
    } catch (error) {
        console.error('Error saving exercise to history:', error);
    }
}



// Existing code for button functionalities
document.addEventListener('DOMContentLoaded', function () {
    const greenButton = document.getElementById('startPosition');
    const whiteButton = document.getElementById('repeat');
    const blueButton = document.getElementById('addJoint');
    const pinkButton = document.getElementById('organ');
    const yellowButton = document.getElementById('movement');
    const resetButton = document.getElementById('resetButton'); // Reset button
    const playButton = document.querySelector('.play-button'); // Play button
    const enlargeButton = document.querySelector('.enlarge-button'); // Enlarge button
    const positionButtons = document.querySelectorAll('.triangle-button');
    const buttons = [greenButton, whiteButton, blueButton, pinkButton, yellowButton];
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';
    document.documentElement.lang = savedLanguage;
    console.log("the language is :", savedLanguage);


    // Initially hide buttons and disable all option buttons except the first one
    positionButtons.forEach(button => {
        button.classList.add('hidden');
    });
    whiteButton.disabled = true;
    blueButton.disabled = true;
    pinkButton.disabled = true;
    yellowButton.disabled = true;
    playButton.disabled = true; // Initially disable the play button
    enlargeButton.disabled = true; // Initially disable the enlarge button

    // Helper function to enable the next button and disable all others
    function enableNextButton(nextButton) {
        buttons.forEach(button => {
            button.disabled = true;
        });
        nextButton.disabled = false;
    }

    // Helper function to check if all selections are made
    function checkSelections() {
        if (userChoices.position && userChoices.repeat && userChoices.joints !== null && userChoices.organs.length > 0 && userChoices.movement) {
            playButton.disabled = false;
        } else {
            playButton.disabled = true;
        }
    }


    // Define variables that need to be accessible across button functions
    let selectedButton = null;
    let repeatDiv = null;
    let jointBoxContainer = null;
    let jointBoxes = [];
    let jointNumber = 0;


    // Adjust styles for .code-screen to use flexbox layout
    const codeScreen = document.querySelector('.code-screen');
    codeScreen.style.display = 'flex'; // Use flexbox layout
    codeScreen.style.flexDirection = 'row'; // Arrange child elements horizontally
    codeScreen.style.alignItems = 'flex-start'; // Align items at the start
    codeScreen.style.gap = '10px';

    // Create a wrapper div 'x' for the rectangulars
    const rectangularWrapper = document.createElement('div');
    rectangularWrapper.classList.add('rectangular-wrapper');
    rectangularWrapper.style.display = 'flex'; // Use flexbox layout
    rectangularWrapper.style.flexDirection = 'column'; // Arrange child elements vertically
    rectangularWrapper.style.width = '60%'; // Set width for the rectangulars wrapper
    rectangularWrapper.style.marginRight = '10px'; // Add margin for spacing if needed
    rectangularWrapper.style.height = '90%';

    // Append the wrapper to the .code-screen div
    codeScreen.appendChild(rectangularWrapper);



    // Event listener for greenButton
    greenButton.addEventListener('click', function () {
        showOverlay(); // Display overlay to focus on the popup

        // Get the current selected language (default to 'en' if not set)
        const selectedLanguage = document.documentElement.lang || 'en';

        // Retrieve the translated title for the pop-up
        const titleText = translations[selectedLanguage]?.startPosition || 'Select start position of the body';

        // Create the popup for selecting body position
        const positionWindow = document.createElement('div');
        positionWindow.classList.add('position-window');
        positionWindow.style.position = 'fixed';
        positionWindow.style.top = '50%';
        positionWindow.style.left = '50%';
        positionWindow.style.transform = 'translate(-50%, -50%)';
        positionWindow.style.backgroundColor = '#f0f0f0';
        positionWindow.style.padding = '30px';
        positionWindow.style.border = '1px solid #ccc';
        positionWindow.style.borderRadius = '20px';
        positionWindow.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        positionWindow.style.zIndex = '1000';
        positionWindow.style.textAlign = 'center';
        positionWindow.style.width = '600px';

        // Add translated title
        const title = document.createElement('h3');
        title.textContent = titleText;
        title.style.marginBottom = '40px';
        positionWindow.appendChild(title);

        // Grid container for buttons
        const buttonContainer = document.createElement('div');
        buttonContainer.style.display = 'grid';
        buttonContainer.style.gridTemplateColumns = '1fr 1fr';
        buttonContainer.style.gridTemplateRows = 'auto auto';
        buttonContainer.style.gridGap = '20px';
        buttonContainer.style.placeItems = 'center';
        positionWindow.appendChild(buttonContainer);

        // Define position options with corresponding images and translations
        const positions = [
            { key: 'triangleButton1', icon: 'images/standing.png' },
            { key: 'triangleButton2', icon: 'images/laying.png' },
            { key: 'triangleButton3', icon: 'images/on_four.png' }
        ];

        // Create buttons with icons and translated text for each position
        positions.forEach(({ key, icon }) => {
            const button = document.createElement('button');
            button.classList.add('position-button');
            button.style.width = '220px';  // Fixed button width
            button.style.height = '80px';  // Fixed button height
            button.style.position = 'relative';
            button.style.display = 'flex';
            button.style.alignItems = 'center';
            button.style.justifyContent = 'center';
            button.style.border = 'none';
            button.style.borderRadius = '15px';
            button.style.backgroundColor = '#90EE90';
            button.style.color = 'white';
            button.style.fontSize = '18px';
            button.style.cursor = 'pointer';
            button.style.overflow = 'visible';

            // Create image element for icon
            const iconImg = document.createElement('img');
            iconImg.src = icon;
            iconImg.alt = translations[selectedLanguage]?.[key] || key; // Use translated text for alt attribute
            iconImg.style.width = '130px'; // Set icon size to 130px
            iconImg.style.position = 'relative';

            // Create text for the button using translated text
            const textSpan = document.createElement('span');
            textSpan.textContent = translations[selectedLanguage]?.[key] || key;

            // Append icon and text to button
            button.appendChild(iconImg);
            button.appendChild(textSpan);

            // Append button to the container
            buttonContainer.appendChild(button);

            // Handle click on each position button
            button.addEventListener('click', function () {
                selectedButton = button; // Update selectedButton
                console.log('Selected Button Updated:', selectedButton); // Debug log to check if selectedButton is updated
                userChoices.position = translations[selectedLanguage]?.[key] || key; // Save the translated value
                console.log('Updated User Choices:', userChoices); // Debug log to confirm userChoices update

                // Check if a rectangular element already exists in the .rectangular-wrapper
                const rectangularWrapper = document.querySelector('.rectangular-wrapper');
                let existingRect = rectangularWrapper.querySelector('.green-rectangular');

                if (existingRect) {
                    // Update the existing rectangular display
                    console.log('Updating existing rectangular element');
                    existingRect.querySelector('img').src = icon;
                    existingRect.querySelector('img').alt = translations[selectedLanguage]?.[key] || key;
                    existingRect.querySelector('span').textContent = translations[selectedLanguage]?.[key] || key;
                } else {
                    // Create a new rectangular display if none exists
                    console.log('Creating new rectangular element');
                    existingRect = document.createElement('div');
                    existingRect.classList.add('green-rectangular');
                    existingRect.style.display = 'flex';
                    existingRect.style.alignItems = 'center';
                    existingRect.style.width = '100%'; // Full width of parent wrapper
                    existingRect.style.height = '65px';
                    existingRect.style.fontSize = '20px';
                    existingRect.style.backgroundColor = '#90EE90'; // Green color
                    existingRect.style.borderRadius = '10px';
                    existingRect.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
                    existingRect.style.marginBottom = '40px';
                    existingRect.style.padding = '0';
                    existingRect.style.marginTop = '40px';

                    // Add icon to rectangular
                    const rectIcon = document.createElement('img');
                    rectIcon.src = icon;
                    rectIcon.alt = translations[selectedLanguage]?.[key] || key;
                    rectIcon.style.width = '130px';
                    rectIcon.style.marginRight = '20px';

                    // Add text to rectangular
                    const rectText = document.createElement('span');
                    rectText.textContent = translations[selectedLanguage]?.[key] || key;

                    // Append icon and text to the rectangular div
                    existingRect.appendChild(rectIcon);
                    existingRect.appendChild(rectText);

                    // Append the rectangular element to the rectangularWrapper div
                    rectangularWrapper.appendChild(existingRect);
                }

                // Close the position selection popup
                positionWindow.remove();
                hideOverlay();

                // Enable only the blueButton
                whiteButton.disabled = false;
                greenButton.disabled = true; // Disable greenButton to prevent re-selection
                console.log('greenButton disabled, blueButton enabled');
                checkSelections();
            });
        });

        // Add the popup to the body
        document.body.appendChild(positionWindow);
    });





    // Handle whiteButton click to capture repeat number and display it
    whiteButton.addEventListener('click', function () {
        if (selectedButton) {  // Ensure a position has been selected
            // Use translation for the prompt message
            const promptMessage = translations[document.documentElement.lang]?.repeatPrompt || 'Please enter a number:';
            const repeatNumber = prompt(promptMessage);

            if (repeatNumber !== null && repeatNumber.trim() !== '') {
                userChoices.repeat = repeatNumber.trim();

                // Create or update repeatDiv to display repeat count
                if (repeatDiv) repeatDiv.remove();
                repeatDiv = document.createElement('div');
                repeatDiv.textContent = `${getTranslation('repeat')}: ${userChoices.repeat}`;
                repeatDiv.classList.add('repeat-div');

                // Apply the specific design styles for the white rectangular
                repeatDiv.style.backgroundColor = '#f0f0f0';
                repeatDiv.style.width = '100%'; // Set width to 100% of parent wrapper
                repeatDiv.style.height = '65px'; // Match height with green rectangle
                repeatDiv.style.fontSize = '20px'; // Set font size to 20px
                repeatDiv.style.textAlign = 'center';
                repeatDiv.style.display = 'flex'; // Center text vertically and horizontally
                repeatDiv.style.alignItems = 'center';
                repeatDiv.style.justifyContent = 'center';
                repeatDiv.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.4)'; // Consistent shadow effect
                repeatDiv.style.borderRadius = '10px';
                repeatDiv.style.marginBottom = '-20px'; // Add spacing between rectangles if needed
                repeatDiv.style.position = 'relative';
                repeatDiv.style.zIndex = '2'; // Set higher z-index if needed to overlay blue rectangle

                // Display the repeatDiv in the rectangularWrapper
                const rectangularWrapper = document.querySelector('.rectangular-wrapper');
                rectangularWrapper.appendChild(repeatDiv);

                // Update button states
                whiteButton.disabled = true; // Disable whiteButton
                blueButton.disabled = false; // Enable blueButton
                checkSelections(); // Check selections after updating the state
            }
        } else {
            // Use translation for the alert message
            const alertMessage = translations[document.documentElement.lang]?.selectPositionFirst || 'Please select a position first.';
            alert(alertMessage);
        }
    });



    // Helper function to show overlay
    function showOverlay() {
        const overlay = document.createElement('div');
        overlay.classList.add('overlay');
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100vw';
        overlay.style.height = '100vh';
        overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
        overlay.style.zIndex = '999';
        document.body.appendChild(overlay);
    }

    // Helper function to hide overlay
    function hideOverlay() {
        const overlay = document.querySelector('.overlay');
        if (overlay) overlay.remove();
    }


    blueButton.addEventListener('click', function () {
        if (repeatDiv) {
            showOverlay(); // Show overlay when popup opens

            // Create the pop-up window
            const jointWindow = document.createElement('div');
            jointWindow.classList.add('joint-window');
            jointWindow.style.position = 'fixed';
            jointWindow.style.top = '50%';
            jointWindow.style.left = '50%';
            jointWindow.style.transform = 'translate(-50%, -50%)';
            jointWindow.style.backgroundColor = '#fff';
            jointWindow.style.padding = '30px';
            jointWindow.style.border = '1px solid #ccc';
            jointWindow.style.borderRadius = '10px';
            jointWindow.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            jointWindow.style.zIndex = '1000';
            jointWindow.style.textAlign = 'center';

            // Add title with translation
            const titleText = translations[document.documentElement.lang]?.instructionText || 'Please select the number of joints';
            const title = document.createElement('h3');
            title.textContent = titleText;
            jointWindow.appendChild(title);

            // Create joint buttons using translations
            const jointButtons = translations[document.documentElement.lang].jointButtons.map(joint => {
                const button = document.createElement('button');
                button.textContent = joint;
                button.classList.add('joint-button', 'blue');
                button.style.margin = '10px';
                button.style.padding = '15px 25px';
                button.style.border = 'none';
                button.style.borderRadius = '5px';
                button.style.cursor = 'pointer';
                button.style.fontSize = '16px';
                button.style.backgroundColor = '#ADD8E6';
                button.style.color = 'white';
                return button;
            });

            jointButtons.forEach(button => jointWindow.appendChild(button));
            document.body.appendChild(jointWindow);

            jointButtons.forEach(button => {
                button.addEventListener('click', function () {
                    jointNumber = button.textContent.includes('1') ? 1 : 2;
                    userChoices.joints = jointNumber;
                    jointWindow.remove();
                    hideOverlay(); // Hide overlay when interaction is complete

                    if (jointBoxContainer) {
                        jointBoxContainer.remove();
                    }

                    jointBoxContainer = document.createElement('div');
                    jointBoxContainer.classList.add('joint-box-container');

                    jointBoxes = []; // Reset joint boxes array
                    for (let i = 0; i < jointNumber; i++) {
                        const jointBox = createJointBox();
                        jointBoxes.push(jointBox);
                        jointBoxContainer.appendChild(jointBox);
                    }

                    jointBoxContainer.style.width = '100%';
                    jointBoxContainer.style.display = 'flex';
                    jointBoxContainer.style.gap = '6px';
                    jointBoxContainer.style.height = '100%';
                    jointBoxContainer.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.4)'; // Add shadow effect
                    jointBoxContainer.style.marginTop = '-20px';  // Ensure it sits directly below without additional margin
                    jointBoxContainer.style.position = 'relative';
                    jointBoxContainer.style.zIndex = '1';  // Set a lower z-index
                    jointBoxContainer.style.borderRadius = '10px';
                    jointBoxContainer.style.flexDirection = jointNumber === 1 ? 'column' : 'row';

                    repeatDiv.parentNode.appendChild(jointBoxContainer);
                    enableNextButton(pinkButton); // Enable the organ button
                    checkSelections(); // Check selections after updating the state
                });
            });
        } else {
            // Use translation for the alert message
            const alertMessage = translations[document.documentElement.lang]?.addRepetitionFirst || 'Please add repetition first.';
            alert(alertMessage);
        }
    });

    function createJointBox() {
        const jointBox = document.createElement('div');
        jointBox.classList.add('joint-box');
        jointBox.style.flex = '1'; // Allow joint boxes to take equal space
        jointBox.style.height = '150px'; // Set height for the joint box
        jointBox.style.minHeight = '150px'; // Ensure minimum height
        jointBox.style.backgroundColor = '#ADD8E6';
        jointBox.style.position = 'relative';
        jointBox.style.display = 'flex';
        jointBox.style.flexDirection = 'column';
        jointBox.style.alignItems = 'center';
        jointBox.style.justifyContent = 'flex-start'; // Align items at the top

        // Remove any border and add a shadow
        jointBox.style.border = 'none'; // Remove black border if present
        jointBox.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)'; // Add subtle shadow

        // Set width based on joint number
        if (jointNumber === 1) {
            jointBox.style.width = '100%';
        } else {
            jointBox.style.height = '100%';
            jointBox.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.4)';
        }

        return jointBox;
    }



    // Define muscle group names to align SVG class names with JSON names
    const muscleGroups = {
        "shoulder": "shoulder",
        "knee": "knee",
        "pelvis": "pelvis",
        "upper-body": "upper body part", // Maps SVG class "upper-body" to JSON name "upper body part"
        "elbow": "elbow"
    };

    // Hover and click functionality for each muscle in SVG
    function setupSvgInteractions(svgElement) {
        Object.keys(muscleGroups).forEach(group => {
            const elements = svgElement.querySelectorAll(`.${group}`);
            elements.forEach(el => {
                el.dataset.originalColor = window.getComputedStyle(el).fill;

                // Hover effect
                el.addEventListener("mouseenter", () => {
                    elements.forEach(elem => elem.style.fill = "red");

                    // Special handling for "upper-body" to display "upper body part"
                    if (group === "upper-body") {
                        title.textContent = "upper body part";
                    } else {
                        title.textContent = muscleGroups[group] || "Unknown Muscle";
                    }
                });

                el.addEventListener("mouseleave", () => {
                    elements.forEach(elem => elem.style.fill = el.dataset.originalColor);
                    title.textContent = "Hover over a muscle to see its name";
                });

                // Click effect
                el.addEventListener("click", () => {
                    elements.forEach(elem => elem.style.fill = "red");
                    selectedMuscles.add(group); // Save user selection in a Set to avoid duplicates

                    // Update title for selection based on the group
                    if (group === "upper-body") {
                        title.textContent = "Upper Body Part Selected";
                    } else {
                        title.textContent = `${muscleGroups[group]} Selected`;
                    }

                    checkSelectionCompletion(); // Custom function to handle selection check
                });
            });
        });
    }

    // Add this function to normalize muscle names for consistency
    function normalizeMuscleName(muscleName) {
        // Handle known discrepancies
        if (muscleName === 'upper body part') {
            return 'upper-body'; // Convert to match SVG class naming convention
        }
        // Convert spaces to hyphens for any other cases if necessary
        return muscleName.toLowerCase().replace(/\s+/g, '-');
    }

    // Event listener for pinkButton
    // Event listener for pinkButton
    pinkButton.addEventListener('click', function () {
        if (jointBoxes.length > 0) {
            showOverlay();

            // Create the window for displaying the SVG (try.svg)
            const organWindow = document.createElement('div');
            organWindow.classList.add('organ-window');
            organWindow.style.position = 'fixed';
            organWindow.style.top = '50%';
            organWindow.style.left = '50%';
            organWindow.style.transform = 'translate(-50%, -50%)';
            organWindow.style.backgroundColor = '#F0F0F0';
            organWindow.style.border = '1px solid #ccc';
            organWindow.style.borderRadius = '10px';
            organWindow.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            organWindow.style.zIndex = '1000';
            organWindow.style.textAlign = 'center';
            organWindow.style.width = '40%';
            organWindow.style.height = '90%';

            // Title for selection with translation
            const titleText = translations[document.documentElement.lang]?.selectMuscleTitle || 'Please select your muscle(s)';
            const title = document.createElement('h3');
            title.textContent = titleText;
            organWindow.appendChild(title);

            // List of valid muscle classes
            const validMuscles = ['shoulder', 'upper-body', 'knee', 'pelvis', 'elbow'];

            // Fetch and load the SVG into the organ window (try.svg)
            fetch('try.svg')
                .then(response => response.text())
                .then(svgData => {
                    const svgContainer = document.createElement('div');
                    svgContainer.innerHTML = svgData;
                    svgContainer.style.display = 'flex';
                    svgContainer.style.justifyContent = 'center';
                    svgContainer.style.alignItems = 'center';
                    svgContainer.style.width = '100%';
                    svgContainer.style.height = '90%';
                    organWindow.appendChild(svgContainer);

                    document.body.appendChild(organWindow);

                    let selectedMuscles = [];

                    // Add event listeners only to valid muscle groups in the SVG (try.svg)
                    svgContainer.querySelectorAll('path').forEach(path => {
                        const muscleClass = path.classList[0]; // Muscle class from SVG
                        const muscleName = muscleGroups[muscleClass]; // Map SVG class to JSON name

                        // Only add event listeners if the muscle class is valid
                        if (validMuscles.includes(muscleClass)) {
                            // Hover effect
                            path.addEventListener('mouseenter', () => {
                                svgContainer.querySelectorAll(`.${muscleClass}`).forEach(el => el.style.fill = 'red');
                                title.textContent = translations[document.documentElement.lang]?.[muscleName] || muscleName || 'Unknown Muscle';
                            });

                            path.addEventListener('mouseleave', () => {
                                if (!selectedMuscles.includes(muscleName)) {
                                    svgContainer.querySelectorAll(`.${muscleClass}`).forEach(el => el.style.fill = '#F1F1F1');
                                }
                                title.textContent = titleText;
                            });

                            // Selection effect
                            path.addEventListener('click', () => {
                                // Clear previous selections if jointNumber is 1 (single selection mode)
                                if (jointNumber === 1) {
                                    selectedMuscles = [];
                                    userChoices.organs = [];
                                    svgContainer.querySelectorAll('path').forEach(el => el.style.fill = '#F1F1F1');
                                }

                                if (!selectedMuscles.includes(muscleName)) {
                                    selectedMuscles.push(muscleName);

                                    // Update userChoices with translated muscle name
                                    const translatedMuscle = translations[document.documentElement.lang]?.[muscleName] || muscleName;
                                    userChoices.organs = [...selectedMuscles.map(muscle => translations[document.documentElement.lang]?.[muscle] || muscle)];
                                    console.log(`Updated User Choices:`, userChoices.organs);

                                    svgContainer.querySelectorAll(`.${muscleClass}`).forEach(el => el.style.fill = 'blue');

                                    // If required muscles are selected, close the pop-up
                                    if (selectedMuscles.length === jointNumber) {
                                        organWindow.remove();
                                        hideOverlay();

                                        // Display selected muscles in jointBoxes
                                        jointBoxes.forEach((jointBox, index) => {
                                            const organDiv = document.createElement('div');
                                            const displayMuscle = translations[document.documentElement.lang]?.[selectedMuscles[index]] || selectedMuscles[index];
                                            organDiv.textContent = displayMuscle;
                                            organDiv.classList.add('organ-div', 'pink');

                                            // Styling for the organDiv
                                            organDiv.style.width = '80%';
                                            organDiv.style.backgroundColor = '#FFB6C1'; // Pink background color
                                            organDiv.style.padding = '10px';
                                            organDiv.style.borderRadius = '10px'; // Rounded corners
                                            organDiv.style.textAlign = 'center';
                                            organDiv.style.position = 'absolute';
                                            organDiv.style.top = '60px';
                                            organDiv.style.left = '50%';
                                            organDiv.style.transform = 'translate(-50%, 0)';
                                            organDiv.style.height = '40px';
                                            organDiv.style.fontSize = '20px'; // Set font size to 20px

                                            // Remove black border and add shadow
                                            organDiv.style.border = 'none'; // Remove border
                                            organDiv.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)'; // Add shadow for depth

                                            // Clear previous children before appending the new one
                                            jointBox.innerHTML = '';
                                            jointBox.appendChild(organDiv);
                                        });

                                        // Handle SVG creation or replacement in the code screen
                                        const codeScreen = document.querySelector('.code-screen');
                                        let existingSvgElement = codeScreen.querySelector('object[data="result.svg"]');

                                        if (existingSvgElement) {
                                            // Remove the existing SVG element
                                            existingSvgElement.remove();
                                        }

                                        // Create a new SVG element
                                        const newSvgElement = document.createElement('object');
                                        newSvgElement.data = 'result.svg'; // Reference to the new SVG file
                                        newSvgElement.type = 'image/svg+xml';
                                        newSvgElement.style.width = '40%'; // Set width for the SVG
                                        newSvgElement.style.height = '80%'; // Set height for the SVG
                                        newSvgElement.style.flexShrink = '0'; // Prevent shrinking
                                        newSvgElement.style.margin = '0'; // Remove margin

                                        codeScreen.appendChild(newSvgElement);

                                        // Wait for the SVG to load, then color selected muscles
                                        newSvgElement.addEventListener('load', function () {
                                            const svgDoc = newSvgElement.contentDocument;
                                            if (svgDoc) {
                                                selectedMuscles.forEach((muscle, index) => {
                                                    const normalizedMuscleClass = normalizeMuscleName(muscle);
                                                    const color = index === 0 ? 'red' : 'blue'; // Color first muscle red, second blue
                                                    svgDoc.querySelectorAll(`.${normalizedMuscleClass}`)
                                                        .forEach(el => el.style.fill = color);
                                                });
                                            }
                                        });

                                        enableNextButton(yellowButton);
                                        checkSelections();
                                    }
                                } else {
                                    const alreadySelectedMessage = translations[document.documentElement.lang]?.alreadySelected || "You've already selected this muscle. Please choose another.";
                                    alert(alreadySelectedMessage);
                                }
                            });
                        }
                    });
                })
                .catch(error => {
                    console.error('Error loading SVG:', error);
                });
        } else {
            const addJointsMessage = translations[document.documentElement.lang]?.addJointsFirst || 'Please add joints first.';
            alert(addJointsMessage);
        }
    });









    // Event listener for yellowButton
    yellowButton.addEventListener('click', function () {
        if (jointBoxes.length > 0) {
            let currentJointIndex = 0;

            function showMovementPopup() {
                showOverlay(); // Show overlay when popup opens

                const movementWindow = document.createElement('div');
                movementWindow.classList.add('movement-window');
                movementWindow.style.position = 'fixed';
                movementWindow.style.top = '50%';
                movementWindow.style.left = '50%';
                movementWindow.style.transform = 'translate(-50%, -50%)';
                movementWindow.style.backgroundColor = '#fff';
                movementWindow.style.padding = '30px';
                movementWindow.style.border = '1px solid #ccc';
                movementWindow.style.borderRadius = '10px';
                movementWindow.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
                movementWindow.style.zIndex = '1000';
                movementWindow.style.textAlign = 'center';

                // Add title with translation
                const stepText = translations[document.documentElement.lang]?.step || 'Step';
                const chooseMovementText = translations[document.documentElement.lang]?.chooseMovement || 'Choose movement for';
                const title = document.createElement('h3');
                title.textContent = `${stepText} ${currentJointIndex + 1} of ${jointNumber}: ${chooseMovementText} ${translations[document.documentElement.lang]?.[userChoices.organs[currentJointIndex]] || userChoices.organs[currentJointIndex]}`;
                movementWindow.appendChild(title);

                // Add progress bar (initialize empty)
                const progressBar = document.createElement('progress');
                progressBar.value = currentJointIndex; // Initial value (empty)
                progressBar.max = jointNumber;         // Max value based on joint count
                progressBar.style.width = '100%';
                progressBar.style.marginBottom = '20px';
                movementWindow.appendChild(progressBar);

                // Create movement buttons with translation
                const movementButtons = translations[document.documentElement.lang].movementButtons.map(movement => {
                    const button = document.createElement('button');
                    button.textContent = movement;
                    button.classList.add('movement-button', 'yellow');
                    button.style.margin = '10px';
                    button.style.padding = '15px 25px';
                    button.style.border = 'none';
                    button.style.borderRadius = '5px';
                    button.style.cursor = 'pointer';
                    button.style.fontSize = '16px';
                    button.style.backgroundColor = '#FFD700';
                    button.style.color = 'black';
                    return button;
                });

                movementButtons.forEach(button => movementWindow.appendChild(button));
                document.body.appendChild(movementWindow);

                movementButtons.forEach(button => {
                    button.addEventListener('click', function () {
                        const selectedMovement = button.textContent;
                        userChoices.movement = userChoices.movement || [];
                        userChoices.movement[currentJointIndex] = selectedMovement; // Update the current selection
                        console.log('Updated User Choices (Movement):', userChoices); // Debug log

                        // Check if a yellow rectangular already exists in the jointBoxes for the current index
                        let existingYellowRect = jointBoxes[currentJointIndex].querySelector('.movement-div.yellow');

                        if (existingYellowRect) {
                            // Update existing yellow rectangular
                            console.log('Updating existing yellow rectangular in jointBoxes');
                            existingYellowRect.textContent = selectedMovement; // Update text content
                        } else {
                            // Create a new yellow rectangular if none exists
                            console.log('Creating new yellow rectangular in jointBoxes');
                            const newYellowRect = document.createElement('div');
                            newYellowRect.classList.add('movement-div', 'yellow');
                            newYellowRect.style.width = '80%';
                            newYellowRect.style.height = '40px';
                            newYellowRect.style.backgroundColor = '#FFD700'; // Yellow color
                            newYellowRect.style.padding = '10px';
                            newYellowRect.style.borderRadius = '10px';
                            newYellowRect.style.textAlign = 'center';
                            newYellowRect.style.position = 'absolute';
                            newYellowRect.style.top = '145px';
                            newYellowRect.style.left = '50%';
                            newYellowRect.style.transform = 'translate(-50%, 0)';
                            newYellowRect.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)'; // Add shadow for depth
                            newYellowRect.style.fontSize = '20px';
                            newYellowRect.textContent = selectedMovement;

                            // Append new yellow rectangular to the current jointBox
                            jointBoxes[currentJointIndex].appendChild(newYellowRect);
                        }

                        // Close the movement window and proceed with the next joint (if applicable)
                        movementWindow.remove();
                        hideOverlay(); // Hide overlay when interaction is complete

                        // Update progress bar
                        currentJointIndex++;
                        progressBar.value = currentJointIndex; // Update progress after each selection

                        if (currentJointIndex < jointNumber) {
                            showMovementPopup(); // Show the popup again for the next joint
                        } else {
                            checkSelections(); // Check selections after updating the state
                        }
                    });
                });
            }

            showMovementPopup(); // Initial call to show the popup
        } else {
            // Alert with translation
            const addJointsMessage = translations[document.documentElement.lang]?.addJointsFirst || 'Please add joints first.';
            alert(addJointsMessage);
        }
    });





    // Function to check if a video is displayed and enable the enlarge button
    function checkVideoDisplayed() {
        const video = document.querySelector('.video-div video');
        if (video) {
            enlargeButton.disabled = false;
        } else {
            enlargeButton.disabled = true;
        }
    }


    // Handle play button click
    playButton.addEventListener('click', function () {
        const videoDiv = document.querySelector('.video-div');
        const videoInfo = document.querySelector('.video-info');
        const language = document.documentElement.lang; // Get current language

        // Check joint selection and load the corresponding JSON file
        let jsonFile = '';
        if (userChoices.joints === 1) {
            jsonFile = `${language}/1JointSelections.json`;
        } else if (userChoices.joints === 2) {
            jsonFile = `${language}/2JointsSelections.json`;
        } else {
            alert('Please select the number of joints.');
            return;
        }

        console.log('JSON file path:', jsonFile); // Debug: Log the JSON file path

        // Fetch the corresponding JSON file based on joint selection
        fetch(jsonFile)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Network response was not ok: ${response.statusText}`);
                }
                return response.json();
            })
            .then(data => {
                console.log('Fetched data:', data); // Log fetched data for debugging
                console.log('User choices:', userChoices); // Log user choices for debugging

                // Find the matching selection in the JSON data
                let match = null;

                if (userChoices.joints === 1) {
                    match = data.find(selection =>
                        selection.start_position === userChoices.position &&
                        selection.joint === userChoices.joints &&
                        selection.organ === userChoices.organs[0] &&
                        selection.movement === userChoices.movement[0]
                    );
                } else if (userChoices.joints === 2) {
                    match = data.find(selection => {
                        const directMatch =
                            selection.start_position === userChoices.position &&
                            selection.joints === userChoices.joints &&
                            selection.organs[0] === userChoices.organs[0] &&
                            selection.organs[1] === userChoices.organs[1] &&
                            selection.movements[0] === userChoices.movement[0] &&
                            selection.movements[1] === userChoices.movement[1];

                        const reverseMatch =
                            selection.start_position === userChoices.position &&
                            selection.joints === userChoices.joints &&
                            selection.organs[0] === userChoices.organs[1] &&
                            selection.organs[1] === userChoices.organs[0] &&
                            selection.movements[0] === userChoices.movement[1] &&
                            selection.movements[1] === userChoices.movement[0];

                        return directMatch || reverseMatch;
                    });
                }

                console.log('Matching selection:', match); // Log the matching selection

                // Prepare the data to save using userChoices and information from the matched JSON data
                const exerciseData = {
                    start_position: userChoices.position,
                    repeat: userChoices.repeat,
                    joints: userChoices.joints,
                    organs: userChoices.joints === 1 ? userChoices.organs[0] : userChoices.organs, // Save a single organ or an array
                    movements: userChoices.joints === 1 ? userChoices.movement[0] : userChoices.movement, // Save a single movement or an array
                    contenttype: match && match.contenttype ? match.contenttype : 'none', // Ensure a valid value, default to 'none'
                    outcome: match ? (match.outcome === "Not possible" ? "No suitable media available" : match.outcome) : 'No match found',
                    info: match ? match.info : 'No additional information available'
                };

                console.log('Data to be saved:', exerciseData); // Debug: Log the data being saved

                // Display the information and media, if any
                videoDiv.innerHTML = ''; // Clear existing content

                if (match && match.outcome !== "Not possible") {
                    // Create the logo element
                    const logo = document.createElement('img');
                    logo.src = 'images/videos_logo.png'; // Replace with your logo image path

                    // Add CSS styles directly in JavaScript
                    logo.style.position = 'absolute';
                    logo.style.top = '10px'; // Adjust as needed
                    logo.style.left = '10px'; // Adjust as needed
                    logo.style.width = '50px'; // Adjust size as needed
                    logo.style.height = 'auto'; // Maintain aspect ratio
                    logo.style.zIndex = '10'; // Ensure the logo is on top of the video

                    // Ensure videoDiv is relative to position logo correctly
                    videoDiv.style.position = 'relative';

                    if (exerciseData.contenttype === "picture" || exerciseData.contenttype === "image") {
                        const img = document.createElement('img');
                        const imgPath = `images/${exerciseData.outcome}`;
                        img.src = imgPath;
                        img.style.width = '100%'; // Fit within videoDiv
                        img.style.height = '100%'; // Fit within videoDiv
                        img.style.borderRadius = '15px'; // Add rounded corners
                        videoDiv.appendChild(img);
                        videoDiv.style.backgroundColor = 'white'; // Set background color to white
                    } else if (exerciseData.contenttype === "video") {
                        const video = document.createElement('video');
                        const videoPath = `videos/${exerciseData.outcome}`;
                        video.src = videoPath;
                        video.controls = true;
                        video.style.width = '100%'; // Fit within videoDiv
                        video.style.height = '100%'; // Fit within videoDiv
                        video.style.objectFit = 'contain'; // Ensure the video is contained within the bounds
                        video.style.borderRadius = '15px'; // Add rounded corners

                        // Set videoDiv styles to ensure proper containment
                        videoDiv.style.overflow = 'hidden'; // Prevent overflow
                        videoDiv.style.display = 'flex'; // Optional: Align content
                        videoDiv.style.justifyContent = 'center'; // Optional: Center content horizontally
                        videoDiv.style.alignItems = 'center'; // Optional: Center content vertically

                        // Append the video and the logo to the videoDiv
                        videoDiv.appendChild(video);
                        videoDiv.appendChild(logo);
                        videoDiv.style.backgroundColor = 'black'; // Set background color to black
                    }
                    else {
                        videoDiv.innerHTML = '<p>No video or image available for this exercise.</p>';
                        videoDiv.style.backgroundColor = 'black'; // Default background color
                    }
                } else {
                    videoDiv.innerHTML = '<p>The choices are inappropriate or no matching media found.</p>';
                    videoDiv.style.backgroundColor = 'black'; // Default background color
                }

                // Update only the text part of videoInfo, keeping the icon intact
                const textElement = videoInfo.querySelector('p');
                if (textElement) {
                    textElement.textContent = exerciseData.info;
                }

                // Call function to save exercise data to Firebase, even if no match or media available
                saveExerciseToFirestore(exerciseData);

                // Check if video is displayed to enable enlarge button
                checkVideoDisplayed();
            })
            .catch(error => {
                console.error('Error loading the JSON file:', error);
                alert(`Error loading the exercise data: ${error.message}`);
            });
    });


    // Handle enlarge button click
    enlargeButton.addEventListener('click', function () {
        const videoPopup = document.createElement('div');
        videoPopup.classList.add('video-popup');

        const video = document.querySelector('.video-div video');

        if (video) {
            video.pause(); // Pause the small video

            const clonedVideo = video.cloneNode(true);
            clonedVideo.style.width = '90%'; // Set the width you want for the popup
            clonedVideo.style.height = '90%'; // Set the height you want for the popup
            clonedVideo.style.maxWidth = '800px'; // Ensure it doesn't exceed container size
            clonedVideo.style.maxHeight = '600px'; // Ensure it doesn't exceed container size
            clonedVideo.style.display = 'block';
            clonedVideo.style.margin = '0 auto'; // Center the video
            clonedVideo.play(); // Play the enlarged video
            videoPopup.appendChild(clonedVideo);

            // Create the logo element
            const logo = document.createElement('img');
            logo.src = 'images/videos_logo.png'; // Replace with the path to your logo image
            logo.style.position = 'absolute';
            logo.style.top = '10px'; // Adjust as needed
            logo.style.left = '10px'; // Adjust as needed
            logo.style.width = '100px'; // Adjust size as needed (increased size)
            logo.style.height = 'auto';
            logo.style.zIndex = '10'; // Ensure it's on top of the video

            videoPopup.appendChild(logo);

            const closeButton = document.createElement('button');
            closeButton.textContent = 'Close';
            closeButton.classList.add('close-button');
            closeButton.addEventListener('click', function () {
                videoPopup.style.display = 'none';
                clonedVideo.pause(); // Pause the enlarged video
            });
            videoPopup.appendChild(closeButton);

            // Center the video popup in the screen
            videoPopup.style.position = 'fixed';
            videoPopup.style.top = '50%';
            videoPopup.style.left = '50%';
            videoPopup.style.transform = 'translate(-50%, -50%)';
            videoPopup.style.backgroundColor = '#333'; // Optional: Add background color
            videoPopup.style.padding = '20px'; // Optional: Add padding
            videoPopup.style.boxShadow = '0 0 15px rgba(0, 0, 0, 0.5)'; // Optional: Add shadow

            document.body.appendChild(videoPopup);
            videoPopup.style.display = 'block';
        }
    });

    // Reset button functionality
    resetButton.addEventListener("click", function () {
        // Get the videoDiv element
        const videoDiv = document.getElementById("videoDiv");

        // Check if videoDiv exists before applying any style changes
        if (videoDiv) {
            videoDiv.style.backgroundColor = "rgb(240, 237, 237)";
        }

        // Call the resetOptions function, or perform other reset actions
        resetOptions();
    });


    // // Language select functionality
    // const languageSelect = document.getElementById('language-select');
    // languageSelect.addEventListener('change', (event) => {
    //     const selectedLanguage = event.target.value;
    //     localStorage.setItem('selectedLanguage', selectedLanguage);
    //     changeLanguage(selectedLanguage);
    // });
});


