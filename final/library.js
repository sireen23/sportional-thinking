// Load header
fetch('header.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('header-placeholder').innerHTML = data;
    })
    .catch(error => console.error('Error loading header:', error));

// Pagination and exercise data variables
const cardsPerPage = 9;
let currentPage = 1;
let totalCards = 0;
let exercises = [];

// Fetch and display exercises
function displayExercises(page) {
    fetch('library/english.json')
        .then(response => response.json())
        .then(data => {
            exercises = [...data["1_joint"], ...data["2_joints"]];
            totalCards = exercises.length;
            renderPage(page);
        })
        .catch(error => console.error('Error fetching JSON:', error));
}

// Add event listeners to the filter checkboxes
document.querySelectorAll('.filter-group input[name="position"]').forEach(checkbox => {
    checkbox.addEventListener('change', applyFilters);
});

// Function to filter exercises based on selected filters
document.querySelectorAll('.filter-group input[name="joints"]').forEach(radio => {
    radio.addEventListener('change', applyFilters);
});

// Add event listeners for the organs filter
document.querySelectorAll('.filter-group input[name="organs"]').forEach(checkbox => {
    checkbox.addEventListener('change', applyFilters);
});

// Add event listeners for the movements filter
document.querySelectorAll('.filter-group input[name="movements"]').forEach(checkbox => {
    checkbox.addEventListener('change', applyFilters);
});

// Modify the applyFilters function to include the movements filter
function applyFilters() {
    // Get selected body positions
    const selectedPositions = Array.from(document.querySelectorAll('.filter-group input[name="position"]:checked'))
        .map(checkbox => checkbox.value);

    // Get selected number of joints
    const selectedJoints = document.querySelector('.filter-group input[name="joints"]:checked').value;

    // Get selected organs
    const selectedOrgans = Array.from(document.querySelectorAll('.filter-group input[name="organs"]:checked'))
        .map(checkbox => checkbox.value);

    // Get selected movements
    const selectedMovements = Array.from(document.querySelectorAll('.filter-group input[name="movements"]:checked'))
        .map(checkbox => checkbox.value);

    // If no filters are selected, show all exercises
    let filteredExercises = exercises;
    if (selectedPositions.length > 0) {
        filteredExercises = filteredExercises.filter(exercise => selectedPositions.includes(exercise.start_position));
    }

    // Apply the joints filter
    if (selectedJoints !== 'all') {
        filteredExercises = filteredExercises.filter(exercise => {
            const joints = exercise.joints || exercise.joint;
            return selectedJoints === '1-joint' ? joints === 1 : joints === 2;
        });
    }

    // Apply the organs filter
    if (selectedOrgans.length > 0) {
        filteredExercises = filteredExercises.filter(exercise => {
            // Check if it's a 1-joint or 2-joints exercise
            if (exercise.joints === 1 || exercise.joint === 1) {
                return selectedOrgans.includes(exercise.organ.toLowerCase());
            } else if (exercise.joints === 2 || exercise.joint === 2) {
                return exercise.organs.some(org => selectedOrgans.includes(org.toLowerCase()));
            }
            return false;
        });
    }

    // Apply the movements filter
    if (selectedMovements.length > 0) {
        filteredExercises = filteredExercises.filter(exercise => {
            // For 1-joint exercises, check if the movement matches any of the selected movements
            if (exercise.joints === 1 || exercise.joint === 1) {
                return selectedMovements.includes(exercise.movement.toLowerCase());
            } else if (exercise.joints === 2 || exercise.joint === 2) {
                // For 2-joint exercises, check if both movements match the selected movements
                return selectedMovements.includes(exercise.movements[0].toLowerCase()) &&
                       selectedMovements.includes(exercise.movements[1].toLowerCase());
            }
            return false;
        });
    }

    // Update the total number of cards and display the filtered exercises
    totalCards = filteredExercises.length;
    renderFilteredPage(filteredExercises, currentPage);
}




// Render a specific page of exercises
function renderPage(page) {
    const container = document.getElementById('exercise-cards');
    container.innerHTML = '';

    const start = (page - 1) * cardsPerPage;
    const end = start + cardsPerPage;
    const exercisesForPage = exercises.slice(start, end);

    exercisesForPage.forEach(exercise => {
        createCard(container, exercise);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderPaginationControls();
}

// Render a specific page of filtered exercises
function renderFilteredPage(filteredExercises, page) {
    const container = document.getElementById('exercise-cards');
    container.innerHTML = '';

    const start = (page - 1) * cardsPerPage;
    const end = start + cardsPerPage;
    const exercisesForPage = filteredExercises.slice(start, end);

    exercisesForPage.forEach(exercise => {
        createCard(container, exercise);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderPaginationControls(filteredExercises);
}

// Create an exercise card
function createCard(container, exercise) {
    const card = document.createElement('div');
    card.classList.add('exercise-card');

    const topSection = document.createElement('div');
    topSection.classList.add('top-section');

    if (exercise.contenttype === 'video') {
        const video = document.createElement('video');
        video.src = `videos/${exercise.outcome}`;
        video.controls = true;
        topSection.appendChild(video);
    } else {
        const img = document.createElement('img');
        img.src = `images/${exercise.outcome}`;
        img.alt = exercise.movement;
        topSection.appendChild(img);
    }

    const bottomSection = document.createElement('div');
    bottomSection.classList.add('bottom-section');

    const position = document.createElement('p');
    position.innerHTML = `<span>Start position of the body:</span> ${exercise.start_position}`;
    bottomSection.appendChild(position);

    const joints = document.createElement('p');
    joints.innerHTML = `<span>Number of joints:</span> ${exercise.joints || exercise.joint} joint${exercise.joints > 1 ? 's' : ''}`;
    bottomSection.appendChild(joints);

    if (exercise.joints === 1 || exercise.joint === 1) {
        const organMovement = document.createElement('p');
        organMovement.innerHTML = `<span>Organ & Movement:</span> ${exercise.movement} of ${exercise.organ}`;
        bottomSection.appendChild(organMovement);
    } else {
        const organMovement1 = document.createElement('p');
        organMovement1.innerHTML = `<span>Organs & Movements:</span> ${exercise.movements[0]} of ${exercise.organs[0]}`;
        bottomSection.appendChild(organMovement1);

        const organMovement2 = document.createElement('p');
        organMovement2.textContent = `${exercise.movements[1]} of ${exercise.organs[1]}`;
        bottomSection.appendChild(organMovement2);
    }

    const info = document.createElement('p');
    info.innerHTML = `<span>Information:</span> ${exercise.info}`;
    bottomSection.appendChild(info);

    card.appendChild(topSection);
    card.appendChild(bottomSection);
    container.appendChild(card);
}

// Render pagination controls
function renderPaginationControls(filteredExercises = exercises) {
    const paginationControls = document.getElementById('pagination-controls');
    paginationControls.innerHTML = '';

    const totalPages = Math.ceil(filteredExercises.length / cardsPerPage);

    const prevButton = document.createElement('button');
    prevButton.textContent = '<<';
    prevButton.disabled = currentPage === 1;
    prevButton.onclick = () => {
        currentPage--;
        renderFilteredPage(filteredExercises, currentPage);
    };
    paginationControls.appendChild(prevButton);

    for (let i = 1; i <= totalPages; i++) {
        const pageButton = document.createElement('button');
        pageButton.textContent = i;
        pageButton.disabled = currentPage === i;
        pageButton.onclick = () => {
            currentPage = i;
            renderFilteredPage(filteredExercises, currentPage);
        };
        paginationControls.appendChild(pageButton);
    }

    const nextButton = document.createElement('button');
    nextButton.textContent = '>>';
    nextButton.disabled = currentPage === totalPages;
    nextButton.onclick = () => {
        currentPage++;
        renderFilteredPage(filteredExercises, currentPage);
    };
    paginationControls.appendChild(nextButton);
}

// Initial display of exercises
displayExercises(currentPage);
