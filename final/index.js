
// Translation Object
const translations = {
    en: {
        startPosition: "start position of the body",
        repeat: "repeat",
        addJoint: "add joint",
        organ: "organ",
        movement: "movement",
        triangleButton1: "standing",
        triangleButton2: "laying",
        triangleButton3: "standing on four",
        videoInfo: "data and information - working muscles, Number of repetitions for each muscle, Common mistakes",
        instructionText: "Please select the number of joints:",
        jointButtons: ["1 joint", "2 joints"],
        organButtons: ["knee", "elbow", "pelvis", "upper body part", "shoulder"],
        movementButtons: ["flexion", "extension"]
    },
    he: {
        startPosition: "מיקום התחלה של הגוף",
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
        organButtons: ["ברך", "מרפק","ירך", "חלק גוף עליון", "כתף"],
        movementButtons: ["כפיפה", "פשיטה"]
    },
    ar: {
        startPosition: "موضع بداية الجسم",
        repeat: "تكرار",
        addJoint: "إضافة مفصل",
        organ: "عضو",
        movement: "حركة",
        triangleButton1: "وقوف",
        triangleButton2: "استلقاء",
        triangleButton3: "وقوف على أربعة",
        videoInfo: "البيانات والمعلومات - العضلات العاملة، عدد التكرارات لكل عضلة، الأخطاء الشائعة",
        instructionText: "يرجى تحديد عدد المفاصل:",
        jointButtons: ["مفصل 1", "مفصلان 2"],
        organButtons: ["ركبة", "كوع", "حوض", "جزء علوي من الجسم", "كتف"],
        movementButtons: ["ثني", "تمديد"]
    }
};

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
function changeLanguage(language) {
    document.documentElement.lang = language;
    const elements = document.querySelectorAll('[data-key]');
    elements.forEach(element => {
        const key = element.getAttribute('data-key');
        element.textContent = translations[language][key];
    });
    resetOptions(); // Reset all options when language changes
}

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

    // Reset all selections
    positionButtons.forEach(button => {
        button.classList.add('hidden');
    });

    // Enable the first button and disable the rest
    greenButton.disabled = false;
    whiteButton.disabled = true;
    blueButton.disabled = true;
    pinkButton.disabled = true;
    yellowButton.disabled = true;

    // Clear the repeatDiv and jointBoxContainer if they exist
    const repeatDiv = document.querySelector('.repeat-div');
    if (repeatDiv) repeatDiv.remove();

    const jointBoxContainer = document.querySelector('.joint-box-container');
    if (jointBoxContainer) jointBoxContainer.remove();

    // Clear user choices
    userChoices = {
        position: null,
        repeat: null,
        joints: null,
        organs: [],
        movement: null
    };

    // Clear video and info
    videoDiv.innerHTML = 'video of what come out of the code';
    videoInfo.textContent = translations[document.documentElement.lang].videoInfo;

    playButton.disabled = true; // Disable play button
    enlargeButton.disabled = true; // Disable enlarge button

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

// Optional: Set default language on page load
document.addEventListener('DOMContentLoaded', () => {
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';
    document.documentElement.lang = savedLanguage;
    document.getElementById('language-select').value = savedLanguage;
    changeLanguage(savedLanguage);
});

// Existing code for button functionalities
document.addEventListener('DOMContentLoaded', function() {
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

    // Show triangle buttons when green option-box is clicked
    greenButton.addEventListener('click', function() {
        positionButtons.forEach(button => {
            button.classList.remove('hidden');
        });
        enableNextButton(greenButton); // Keep current button enabled
    });

    let selectedButton = null;
    let repeatDiv = null;
    let jointBoxContainer = null;
    let jointBoxes = [];
    let jointNumber = 0;

    // Handle triangle button click
    positionButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Hide all triangle buttons
            positionButtons.forEach(btn => {
                btn.classList.add('hidden');
            });

            // Show only the clicked button
            button.classList.remove('hidden');
            selectedButton = button;
            userChoices.position = button.querySelector('.button-label').textContent;
            enableNextButton(whiteButton); // Enable the repeat button
            checkSelections(); // Check selections after updating the state
        });
    });

    // Handle white option-box button click
    whiteButton.addEventListener('click', function() {
        if (selectedButton) {
            const repeatNumber = prompt('Please enter a number:');
            if (repeatNumber !== null && repeatNumber.trim() !== '') {
                userChoices.repeat = repeatNumber.trim();
                if (repeatDiv) {
                    repeatDiv.remove();
                }
                repeatDiv = document.createElement('div');
                repeatDiv.textContent = `Repeat: ${userChoices.repeat}`;
                repeatDiv.classList.add('repeat-div');
                repeatDiv.style.backgroundColor = '#f0f0f0';
                repeatDiv.style.padding = '10px';
                repeatDiv.style.borderRadius = '5px';
                repeatDiv.style.width = '300px';
                repeatDiv.style.fontSize = '18px';
                repeatDiv.style.textAlign = 'center';
                selectedButton.parentNode.appendChild(repeatDiv);
                enableNextButton(blueButton); // Enable the add joint button
                checkSelections(); // Check selections after updating the state
            }
        } else {
            alert('Please select a position first.');
        }
    });


    blueButton.addEventListener('click', function() {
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
    
            // Add title
            const title = document.createElement('h3');
            title.textContent = 'Please select the number of joints';
            jointWindow.appendChild(title);
    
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
                button.addEventListener('click', function() {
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
    
                    jointBoxContainer.style.width = '300px';
                    jointBoxContainer.style.display = 'flex';
                    jointBoxContainer.style.gap = '6px';
                    jointBoxContainer.style.flexDirection = jointNumber === 1 ? 'column' : 'row';
    
                    repeatDiv.parentNode.appendChild(jointBoxContainer);
                    enableNextButton(pinkButton); // Enable the organ button
                    checkSelections(); // Check selections after updating the state
                });
            });
        } else {
            alert('Please add repetition first.');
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
        // Set width based on joint number
        if (jointNumber === 1) {
            jointBox.style.width = '300px';
        }
        return jointBox;
    }

    pinkButton.addEventListener('click', function() {
        if (jointBoxes.length > 0) {
            showOverlay(); // Show overlay when popup opens
    
            const organWindow = document.createElement('div');
            organWindow.classList.add('organ-window');
            organWindow.style.position = 'fixed';
            organWindow.style.top = '50%';
            organWindow.style.left = '50%';
            organWindow.style.transform = 'translate(-50%, -50%)';
            organWindow.style.backgroundColor = '#fff';
            organWindow.style.padding = '30px';
            organWindow.style.border = '1px solid #ccc';
            organWindow.style.borderRadius = '10px';
            organWindow.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            organWindow.style.zIndex = '1000';
            organWindow.style.textAlign = 'center';
    
            // Add title
            const title = document.createElement('h3');
            title.textContent = 'Please select an organ';
            organWindow.appendChild(title);
    
            // Grid container for buttons
            const buttonContainer = document.createElement('div');
            buttonContainer.style.display = 'grid';
            buttonContainer.style.gridTemplateColumns = 'repeat(3, 1fr)';  // 3 buttons per row
            buttonContainer.style.gridGap = '10px';
            organWindow.appendChild(buttonContainer);
    
            const organButtons = translations[document.documentElement.lang].organButtons.map(organ => {
                const button = document.createElement('button');
                button.textContent = organ;
                button.classList.add('organ-button', 'pink');
    
                // Smaller button size
                button.style.padding = '15px 25px';  // Reduce padding for smaller buttons
                button.style.fontSize = '12px';      // Smaller font size
                button.style.width = '100%';         // Full width of the grid cell
                button.style.height = '40px';        // Adjust button height for smaller size
                button.style.border = 'none';
                button.style.borderRadius = '5px';
                button.style.cursor = 'pointer';
                button.style.backgroundColor = 'pink';
                button.style.color = 'white';
                return button;
            });
    
            organButtons.forEach(button => buttonContainer.appendChild(button));
            document.body.appendChild(organWindow);
    
            let selectedOrgans = [];
    
            organButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Ensure button is disabled after being clicked
                    if (!button.disabled && selectedOrgans.length < jointNumber) {
                        selectedOrgans.push(button.textContent); // Add selected organ to the list
                        userChoices.organs.push(button.textContent);
    
                        // Disable the button immediately after it is clicked
                        button.disabled = true;
                        button.style.backgroundColor = '#D8D8D8'; // Optional: Change the color to indicate it's disabled
                        button.style.cursor = 'not-allowed'; // Optional: Change cursor style to indicate disabled state
    
                        // Once the required number of organs is selected, close the pop-up
                        if (selectedOrgans.length === jointNumber) {
                            organWindow.remove();
                            hideOverlay(); // Hide overlay when interaction is complete
                            jointBoxes.forEach((jointBox, index) => {
                                const organDiv = document.createElement('div');
                                organDiv.textContent = selectedOrgans[index];
                                organDiv.classList.add('organ-div', 'pink');
                                organDiv.style.width = '85%';
                                organDiv.style.backgroundColor = '#FFB6C1';
                                organDiv.style.padding = '10px';
                                organDiv.style.borderRadius = '5px';
                                organDiv.style.textAlign = 'center';
                                organDiv.style.position = 'absolute';
                                organDiv.style.top = '10px';
                                organDiv.style.left = '50%';
                                organDiv.style.transform = 'translate(-50%, 0)';
                                organDiv.style.border = '1px solid black';
                                organDiv.style.height = '35px';
    
                                jointBox.appendChild(organDiv);
                            });
                            enableNextButton(yellowButton); // Enable the movement button
                            checkSelections(); // Check selections after updating the state
                        }
                    }
                });
            });
        } else {
            alert('Please add joints first.');
        }
    });
    
    


  yellowButton.addEventListener('click', function() {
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

            // Add title
            const title = document.createElement('h3');
            title.textContent = `Step ${currentJointIndex + 1} of ${jointNumber}: Choose movement for ${userChoices.organs[currentJointIndex]}`;
            movementWindow.appendChild(title);

            // Add progress bar (initialize empty)
            const progressBar = document.createElement('progress');
            progressBar.value = currentJointIndex; // Initial value (empty)
            progressBar.max = jointNumber;         // Max value based on joint count
            progressBar.style.width = '100%';
            progressBar.style.marginBottom = '20px';
            movementWindow.appendChild(progressBar);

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
                button.addEventListener('click', function() {
                    const selectedMovement = button.textContent;
                    userChoices.movement = userChoices.movement || [];
                    userChoices.movement.push(selectedMovement);
                    button.disabled = true;

                    const movementDiv = document.createElement('div');
                    movementDiv.textContent = selectedMovement;
                    movementDiv.classList.add('movement-div', 'yellow');
                    movementDiv.style.width = '85%';
                    movementDiv.style.height = '35px';
                    movementDiv.style.backgroundColor = '#FFD700';
                    movementDiv.style.padding = '10px';
                    movementDiv.style.borderRadius = '5px';
                    movementDiv.style.textAlign = 'center';
                    movementDiv.style.position = 'absolute';
                    movementDiv.style.top = '90px';
                    movementDiv.style.left = '50%';
                    movementDiv.style.transform = 'translate(-50%, 0)';
                    movementDiv.style.border = '1px solid black';

                    jointBoxes[currentJointIndex].appendChild(movementDiv);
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
        alert('Please add joints first.');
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

            if (match) {
                // Clear any previous content
                videoDiv.innerHTML = '';

                if (match.outcome === "Not possible") {
                    videoDiv.innerHTML = '<p>The choices are inappropriate</p>';
                } else {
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

                    if (match.contenttype === "picture" || match.contenttype === "image") {
                        const img = document.createElement('img');
                        const imgPath = `images/${match.outcome}`;
                        img.src = imgPath;
                        img.style.width = '98%';
                        img.style.height = '100%';
                        img.style.borderRadius = '15px'; // Add rounded corners
                        videoDiv.appendChild(img);
                    } else {
                        const video = document.createElement('video');
                        const videoPath = `videos/${match.outcome}`;
                        video.src = videoPath;
                        video.controls = true;
                        video.style.width = '98%';
                        video.style.height = '100%';
                        video.style.borderRadius = '15px'; // Add rounded corners

                        // Append the video and the logo to the videoDiv
                        videoDiv.appendChild(video);
                        videoDiv.appendChild(logo);
                    }
                    videoDiv.style.backgroundColor = 'black';
                }

                // Display the information regardless of the outcome
                videoInfo.textContent = match.info;
            } else {
                alert('No matching exercise found for the selected options.');
            }

            // Check if video is displayed to enable enlarge button
            checkVideoDisplayed();
        })
        .catch(error => {
            console.error('Error loading the JSON file:', error);
            alert(`Error loading the exercise data: ${error.message}`);
        });
});


    // Handle enlarge button click
enlargeButton.addEventListener('click', function() {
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
        closeButton.addEventListener('click', function() {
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
    resetButton.addEventListener('click', function() {
        resetOptions();
        videoDiv.style.backgroundColor=' rgb(240, 237, 237);';

    });

    // Language select functionality
    const languageSelect = document.getElementById('language-select');
    languageSelect.addEventListener('change', (event) => {
        const selectedLanguage = event.target.value;
        localStorage.setItem('selectedLanguage', selectedLanguage);
        changeLanguage(selectedLanguage);
    });
});
