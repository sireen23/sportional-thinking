document.addEventListener('DOMContentLoaded', function () {
    const recordButton = document.getElementById('recordButton');
    const videoDiv = document.querySelector('.video-div'); // Assuming 'video-div' is your div with the media element

    recordButton.addEventListener('click', function () {
        // Check if videoDiv contains an image or video element
        const mediaElement = videoDiv.querySelector('img, video');
        if (mediaElement) {
            const mediaSrc = mediaElement.src;

            // Check if the image is 'images/video.png'
            if (mediaSrc.includes('images/video.png')) {
                // Display a warning hover message above the button
                const warningMessage = document.createElement('div');
                warningMessage.textContent = 'Cannot record with this default image.';
                warningMessage.style.position = 'absolute';
                warningMessage.style.bottom = '70px';
                warningMessage.style.left = '50%';
                warningMessage.style.transform = 'translateX(-50%)';
                warningMessage.style.backgroundColor = 'yellow';
                warningMessage.style.padding = '10px';
                warningMessage.style.borderRadius = '5px';
                warningMessage.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.2)';
                warningMessage.style.zIndex = '1000';
                
                document.body.appendChild(warningMessage);

                // Remove the warning message after a few seconds
                setTimeout(() => {
                    document.body.removeChild(warningMessage);
                }, 3000);
            } else {
                // Open a new window with record.html
                const mediaHTML = encodeURIComponent(mediaElement.outerHTML);
                const newWindow = window.open(`record.html?media=${mediaHTML}`, '_blank');

                // Handle displaying media and camera in the new window
                newWindow.onload = function () {
                    const mediaContainer = newWindow.document.getElementById('mediaSide');
                    mediaContainer.innerHTML = decodeURIComponent(mediaHTML);

                    // Access user camera and display in the record screen
                    const userCamera = newWindow.document.querySelector('.record-screen');
                    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                        navigator.mediaDevices.getUserMedia({ video: true })
                            .then(stream => {
                                const video = document.createElement('video');
                                video.srcObject = stream;
                                video.autoplay = true;
                                video.style.width = '100%';
                                video.style.height = 'auto';
                                video.style.borderRadius = '10px';
                                userCamera.appendChild(video);
                            })
                            .catch(err => {
                                console.error('Error accessing the camera:', err);
                                const errorMsg = document.createElement('p');
                                errorMsg.textContent = 'Camera access denied.';
                                userCamera.appendChild(errorMsg);
                            });
                    } else {
                        const errorMsg = document.createElement('p');
                        errorMsg.textContent = 'Camera not supported on this device.';
                        userCamera.appendChild(errorMsg);
                    }
                };
            }
        } else {
            alert('No image or video available to compare.');
        }
    });

    // Tooltip functionality for buttons
    const tooltips = {
        resetButton: 'Reset the exercise selections.',
        newButton: 'Get information about how to create your own exercise.',
        recordButton: 'Start recording yourself and compare it to the original video.',
        playButton: 'Display exercise video.',
        enlargeButton: 'Enlarge the video/image display.',
        unlockButton: 'Unlock or enable the buttons to set your selections.'
    };

    const buttons = document.querySelectorAll('.buttons-container button');
    buttons.forEach(button => {
        // Create the tooltip element
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = tooltips[button.id] || 'No tooltip available';
        tooltip.style.position = 'absolute';
        tooltip.style.visibility = 'hidden';
        tooltip.style.backgroundColor = '#333';
        tooltip.style.color = '#fff';
        tooltip.style.padding = '5px 10px';
        tooltip.style.borderRadius = '5px';
        tooltip.style.fontSize = '12px';
        tooltip.style.whiteSpace = 'nowrap';
        tooltip.style.zIndex = '1000';
        tooltip.style.transform = 'translateY(-100%)';
        tooltip.style.marginBottom = '10px';
        tooltip.style.transition = 'opacity 0.3s ease';
        tooltip.style.opacity = '0';

        

        // Add tooltip to button container
        button.style.position = 'relative'; // Make sure parent is positioned
        button.appendChild(tooltip);

        // Show the tooltip on hover
        button.addEventListener('mouseenter', () => {
            tooltip.style.visibility = 'visible';
            tooltip.style.opacity = '1';
        });

        // Hide the tooltip when not hovering
        button.addEventListener('mouseleave', () => {
            tooltip.style.visibility = 'hidden';
            tooltip.style.opacity = '0';
        });
    });
});
