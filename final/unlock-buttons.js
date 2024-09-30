document.addEventListener('DOMContentLoaded', function () {
    const unlockButton = document.getElementById('unlockButton');
    const greenButton = document.getElementById('startPosition');
    const whiteButton = document.getElementById('repeat');
    const blueButton = document.getElementById('addJoint');
    const pinkButton = document.getElementById('organ');
    const yellowButton = document.getElementById('movement');
    const buttons = [greenButton, whiteButton, blueButton, pinkButton, yellowButton]; // List of all buttons

    let lastClickedButton = null;
    let nextButton = null;
    let isUnlocked = false; // Initial state is locked

    // Helper function to enable/disable buttons
    function toggleButtons(enable) {
        buttons.forEach(button => {
            if (enable) {
                button.disabled = false;
            } else {
                button.disabled = true;
            }
        });

        if (!enable) {
            if (nextButton) {
                // Enable only the next button in the sequence
                nextButton.disabled = false;
            } else {
                // If the yellowButton was clicked last, leave it enabled
                if (lastClickedButton === yellowButton) {
                    yellowButton.disabled = false;
                } else {
                    // If no interaction yet, enable the greenButton (start position)
                    greenButton.disabled = false;
                }
            }
        }
    }

    // Helper function to check if unlock button is in show state and update to hide state
    function checkAndHideUnlockButton() {
        if (isUnlocked) {
            isUnlocked = false; // Set to locked state
            unlockButton.querySelector('img').src = 'images/hide.png'; // Change icon to hide state
        }
    }

    // Handle unlock button click
    unlockButton.addEventListener('click', function () {
        isUnlocked = !isUnlocked; // Toggle state

        if (isUnlocked) {
            // Enable all buttons
            toggleButtons(true);

            // Change the icon to indicate that the buttons are unlocked (show state)
            unlockButton.querySelector('img').src = 'images/show.png'; // Change this to the "eye open" icon path
        } else {
            // Disable all buttons except the next one in sequence
            toggleButtons(false);

            // Change the icon back to indicate that the buttons are locked (hide state)
            unlockButton.querySelector('img').src = 'images/hide.png'; // Change this to the "eye closed" icon path
        }
    });

    // Track the last clicked button and set the next button to enable
    buttons.forEach((button, index) => {
        button.addEventListener('click', function () {
            lastClickedButton = button;

            // Check if unlock button is in show state, and change it back to hide state
            checkAndHideUnlockButton();

            // Set the next button in the sequence to be enabled
            if (index < buttons.length - 1) {
                nextButton = buttons[index + 1];
            } else {
                nextButton = null; // No more buttons to enable after the last one
            }

            // Disable other buttons according to the sequence, but keep yellowButton enabled if it's last
            toggleButtons(false);
        });
    });

    // Initial state: Only greenButton is enabled
    greenButton.disabled = false;
    buttons.slice(1).forEach(button => button.disabled = true); // Disable all except greenButton
});
