// Translations map (example translations)
const translations = {
    en: {
        pelvis: "pelvis",
        shoulder: "shoulder",
        knee: "knee",
        elbow: "elbow",
        "upper body part": "upper body part",
        flexion: "flexion",
        extension: "extension",
        standing: "standing",
        "1": "1",
        laying: "laying",
        joints: "joints",
        information: "information",
        organsMovements: "organsMovements",
        startPosition: "startPosition",
        "standing on four": "standing on four",
        videoImage: "videImage",
        // information from xslx
        //standing
        "The organ's movement is not possible at this starting position": "The organ's movement is not possible at this starting position",
        "Its possible, but there are no exercises in this form": "Its possible, but there are no exercises in this form",
        "Its possible, but there are no exercises in this form, and this is only possible with one leg": "Its possible, but there are no exercises in this form, and this is only possible with one leg",
        "Target muslces: Hamstrings, Gluteus Maximus. Common mistakes: movement of the back": "Target muslces: Hamstrings, Gluteus Maximus. Common mistakes: movement of the back",
        "Target muslces: Coracobrachialis, Clavicular part of pectoralis major, Anterior Deltoid. Common mistakes: shoulder inretnal rotation.": "Target muslces: Coracobrachialis, Clavicular part of pectoralis major, Anterior Deltoid. Common mistakes: shoulder inretnal rotation.",
        "Elbow's movement is not possible at this starting position": "Elbow's movement is not possible at this starting position",
        "Knee's movement is not possible at this starting position": "Knee's movement is not possible at this starting position",
        "Knee's & Elbow's movements are not possible at this starting position": "Knee's & Elbow's movements are not possible at this starting position",
        "Usually performed while sitting. Target muscles: Latissimus dorsi, Rhomboids. Common mistakes: movement of the back": "Usually performed while sitting. Target muscles: Latissimus dorsi, Rhomboids. Common mistakes: movement of the back",
        "Target muscles: Quadriceps femoris and Gluteus maximus. Common mistakes: knee collapse, Back is not straight.": "Target muscles: Quadriceps femoris and Gluteus maximus. Common mistakes: knee collapse, Back is not straight.",
        "Target muscles: Biceps Brachii. Common mistakes: not using scapular stabilization, movement of the back": "Target muscles: Biceps Brachii. Common mistakes: not using scapular stabilization, movement of the back",
        "Target muscles: External and internal oblique, Rectus abdominis. Common mistakes: pulling forward the neck.": "Target muscles: External and internal oblique, Rectus abdominis. Common mistakes: pulling forward the neck.",
        "Target muscles: Rectus abdominis iliacus, psoas major transverse abdominis. Common mistakes: movement in the lumbar spine.": "Target muscles: Rectus abdominis iliacus, psoas major transverse abdominis. Common mistakes: movement in the lumbar spine.",
        "It's possible, but there are no exercises in this form": "It's possible, but there are no exercises in this form",
        "Upper body part's movement is not possible at this starting position": "Upper body part's movement is not possible at this starting position",
        "Pelvis's movement is not possible at this starting position": "Pelvis's movement is not possible at this starting position",
        "Elbow's & Pelvis's movement are not possible at this starting position": "Elbow's & Pelvis's movement are not possible at this starting position",
        "Shoulder's movement is not possible at this starting position": "Shoulder's movement is not possible at this starting position",
        "It is also possible with bent knees. Target muslces: Rectus abdominis, Iliacus,Psoas major.  Common mistakes: movement in the lumbar spine.": "It is also possible with bent knees. Target muslces: Rectus abdominis, Iliacus,Psoas major.  Common mistakes: movement in the lumbar spine.",
        "Upper body part's & pelvis movements are not possible at this starting position": "Upper body part's & pelvis movements are not possible at this starting position",
        "Its possible, but not in this model of the application": "Its possible, but not in this model of the application",
        "Upper body part's & shoulder's movement are not possible at this starting position": "Upper body part's & shoulder's movement are not possible at this starting position",
        "Pelvis's & shoulder's movements are not possible at this starting position": "Pelvis's & shoulder's movements are not possible at this starting position",
        "Target muslces: Rectus abdominis, external oblique, internal oblique. Common mistakes: collapse of pelvis": "Target muslces: Rectus abdominis, external oblique, internal oblique. Common mistakes: collapse of pelvis",
        "Its possible, but there are no exercises in this form, and this is only possible with one hand": "Its possible, but there are no exercises in this form, and this is only possible with one hand",
        "Elbow's & knee movement are not possible at this starting position": "Elbow's & knee movement are not possible at this starting position",
        "Elbow's & pelvis movement are not possible at this starting position": "Elbow's & pelvis movement are not possible at this starting position",
        "Target muslces: Pectoralis Major, Sternal Head. Common mistakes: adduction and abduction of the scapula, extending the back": "Target muslces: Pectoralis Major, Sternal Head. Common mistakes: adduction and abduction of the scapula, extending the back",
        "Its possible, but there are no exercises in this form, and this is only possible with one leg and one hand": "Its possible, but there are no exercises in this form, and this is only possible with one leg and one hand",
        "Its possible, but there are no exercises in this form": "Its possible, but there are no exercises in this form"
    },
    he: {
        pelvis: "ירך",
        shoulder: "כתף",
        knee: "ברך",
        elbow: "מרפק",
        "Its possible, but there are no exercises in this form": "זה אפשרי, אך אין תרגילים בצורה זו",
        "No suitable media available": "אין מדיה מתאימה זמינה",
        "1": "1",
        "upper body part": "חלק גוף עליון",
        flexion: "כפיפה",
        extension: "פשיטה",
        joints: "מפרקים",
        information: "מידע",
        standing: "עמידה",
        organsMovements: "תנועת שרירים",
        laying: "שכיבה",
        startPosition: "מנח גוף התחלתי",
        videoImage: "תמונה/סרטון",
        "standing on four": "עמידה על ארבע",
        // information from xslx
        //standing
        "The organ's movement is not possible at this starting position": "התנועה של האיבר לא אפשרית במנח גוף התחלתי זה",
        "Its possible, but there are no exercises in this form": "זה אפשרי, אבל אין תרגילים בצורה הזו",
        "Its possible, but there are no exercises in this form, and this is only possible with one leg": "זה אפשרי, אבל אין תרגילים בצורה הזו והתנועה אפשרית רק על רגל אחת",
        "Target muslces: Hamstrings, Gluteus Maximus. Common mistakes: movement of the back": "שריר עיקרי: שריר הישבן. טעויות נפוצות: תנועה של הגב",
        "Target muslces: Coracobrachialis, Clavicular part of pectoralis major, Anterior Deltoid. Common mistakes: shoulder inretnal rotation.": "שריר עיקרי: כתף קדמית. טעויות נפוצות: תנועה פנימית של הכתף.",
        "Elbow's movement is not possible at this starting position": "התנועה של המרפק לא אפשרית במנח גוף התחלתי זה",
        "Knee's movement is not possible at this starting position": "התנועה של הברך לא אפשרית במנח גוף התחלתי זה",
        "Knee's & Elbow's movements are not possible at this starting position": "התנועה של המרפק והברך לא אפשריים במנח גוף התחלתי זה",
        "Usually performed while sitting. Target muscles: Latissimus dorsi, Rhomboids. Common mistakes: movement of the back": "בדרך כלל מבצעים את התרגיל בישיבה. שריר עיקרי: טרפזים ומעויינים. טעויות נפוצות: תנועה של הגב",
        "Target muscles: Quadriceps femoris and Gluteus maximus. Common mistakes: knee collapse, Back is not straight.": "שריר עיקרי: ארבע ראשי ושריר הישבן. טעויות נפוצות: קריסה של הברך, גב לא ישר",
        "Target muscles: Biceps Brachii. Common mistakes: not using scapular stabilization, movement of the back": "שריר עיקרי: דו ראשי. טעויות נפוצות: חוסר יציבות של השכמה, תנועה של הגב",
        "Target muscles: External and internal oblique, Rectus abdominis. Common mistakes: pulling forward the neck.":
            "שריר עיקרי: שרירי בטן. טעויות נפוצות: הגנה קדימה של הצוואר",
        "Target muscles: Rectus abdominis iliacus, psoas major transverse abdominis. Common mistakes: movement in the lumbar spine.": "שריר עיקרי: שרירי בטן, מותן כסל. טעויות נפוצות: תנועה של הגב התחתון.",
        "It's possible, but there are no exercises in this form": "זה אפשרי, אבל אין תרגילים בצורה הזו",
        "Upper body part's movement is not possible at this starting position": "התנועה של החלק גוף העליון לא אפשרית במנח גוף התחלתי זה",
        "Pelvis's movement is not possible at this starting position": "התנועה של הירך לא אפשרית במנח גוף התחלתי זה",
        "Elbow's & Pelvis's movement are not possible at this starting position": "התנועה של המרפק והירך לא אפשריים במנח גוף התחלתי זה",
        "It is also possible with bent knees. Target muslces: Rectus abdominis, Iliacus,Psoas major.  Common mistakes: movement in the lumbar spine.": "אפשרי גם בכיפוף ברכיים. שריר עיקרי: שרירי בטן, מותן כסל. טעויות נפוצות: תנועה של הגב התחתון.",
        "Shoulder's movement is not possible at this starting position": "התנועה של הכתף לא אפשרית במנח גוף התחלתי זה",
        "Upper body part's & pelvis movements are not possible at this starting position": "התנועה של החלק גוף העליון והירך לא אפשריים במנח גוף התחלתי זה",
        "Its possible, but not in this model of the application": "זה אפשרי, אבל אין תרגילים בצורה הזו",
        "Upper body part's & shoulder's movement are not possible at this starting position": "התנועה של החלק גוף העליון והכתף לא אפשריים במנח גוף התחלתי זה",
        "Pelvis's & shoulder's movements are not possible at this starting position": "התנועה של הירך והכתף לא אפשריים במנח גוף התחלתי זה"
        , "Target muslces: Rectus abdominis, external oblique, internal oblique. Common mistakes: collapse of pelvis": "שריר עיקרי: שרירי הבטן. טעויות נפוצות:קריסה של האגן",
        "Its possible, but there are no exercises in this form, and this is only possible with one hand": "זה אפשרי, אבל אין תרגילים בצורה הזו והתנועה אפשרית רק על יד אחת",
        "Elbow's & knee movement are not possible at this starting position": "התנועה של המרפק והברך לא אפשריים במנח גוף התחלתי זה",
        "Elbow's & pelvis movement are not possible at this starting position": "התנועה של המרפק והירך לא אפשריים במנח גוף התחלתי זה",
        "Target muslces: Pectoralis Major, Sternal Head. Common mistakes: adduction and abduction of the scapula, extending the back": "שריר עיקרי: חזה. טעויות נפוצות: קירוב והרחק של השכמות, פשיטה בגב.",
        "Its possible, but there are no exercises in this form, and this is only possible with one leg and one hand": "זה אפשרי, אבל אין תרגילים בצורה הזו והתנועה אפשרית רק על יד אחת",
        "זה אפשרי, אך אין תרגילים בצורה זו": "Its possible, but there are no exercises in this form"

    },
    heToEn: {
        "ירך": "pelvis",
         "זה אפשרי, אך אין תרגילים בצורה זו":"Its possible, but there are no exercises in this form",

    "כתף": "shoulder",
        "ברך": "knee",
        "מרפק": "elbow",
        "חלק גוף עליון": "upper body part",
        "כפיפה": "flexion",
        "פשיטה": "extension",
        "מפרקים": "joints",
        "תמונה/סרטון": "videoImage",
        "1": "1",
        "אין מדיה מתאימה זמינה":"No suitable media available",
        "עמידה": "standing",
        "מידע": "information",
        "תנועת שרירים": "organsMovements",
        "שכיבה": "laying",
        "מנח גוף התחלתי": "startPosition",
        "עמידה על ארבע": "standing on four",
        "התנועה של האיבר לא אפשרית במנח גוף התחלתי זה": "The organ's movement is not possible at this starting position",
        "זה אפשרי, אבל אין תרגילים בצורה הזו": "Its possible, but there are no exercises in this form",
        "זה אפשרי, אבל אין תרגילים בצורה הזו והתנועה אפשרית רק על רגל אחת": "Its possible, but there are no exercises in this form, and this is only possible with one leg",
        "שריר עיקרי: שריר הישבן. טעויות נפוצות: תנועה של הגב": "Target muslces: Hamstrings, Gluteus Maximus. Common mistakes: movement of the back",
        "שריר עיקרי: כתף קדמית. טעויות נפוצות: תנועה פנימית של הכתף.": "Target muslces: Coracobrachialis, Clavicular part of pectoralis major, Anterior Deltoid. Common mistakes: shoulder inretnal rotation.",
        "התנועה של המרפק לא אפשרית במנח גוף התחלתי זה": "Elbow's movement is not possible at this starting position",
        "התנועה של הברך לא אפשרית במנח גוף התחלתי זה": "Knee's movement is not possible at this starting position",
        "התנועה של המרפק והברך לא אפשריים במנח גוף התחלתי זה": "Knee's & Elbow's movements are not possible at this starting position",
        "בדרך כלל מבצעים את התרגיל בישיבה. שריר עיקרי: טרפזים ומעויינים. טעויות נפוצות: תנועה של הגב": "Usually performed while sitting. Target muscles: Latissimus dorsi, Rhomboids. Common mistakes: movement of the back",
        "שריר עיקרי: ארבע ראשי ושריר הישבן. טעויות נפוצות: קריסה של הברך, גב לא ישר": "Target muscles: Quadriceps femoris and Gluteus maximus. Common mistakes: knee collapse, Back is not straight.",
        "שריר עיקרי: דו ראשי. טעויות נפוצות: חוסר יציבות של השכמה, תנועה של הגב": "Target muscles: Biceps Brachii. Common mistakes: not using scapular stabilization, movement of the back",
        "שריר עיקרי: שרירי בטן. טעויות נפוצות: הגנה קדימה של הצוואר": "Target muscles: External and internal oblique, Rectus abdominis. Common mistakes: pulling forward the neck.",
        "שריר עיקרי: שרירי בטן, מותן כסל. טעויות נפוצות: תנועה של הגב התחתון.": "Target muscles: Rectus abdominis iliacus, psoas major transverse abdominis. Common mistakes: movement in the lumbar spine.",
        "התנועה של החלק גוף העליון לא אפשרית במנח גוף התחלתי זה": "Upper body part's movement is not possible at this starting position",
        "התנועה של הירך לא אפשרית במנח גוף התחלתי זה": "Pelvis's movement is not possible at this starting position",
        "התנועה של המרפק והירך לא אפשריים במנח גוף התחלתי זה": "Elbow's & Pelvis's movement are not possible at this starting position",
        "אפשרי גם בכיפוף ברכיים. שריר עיקרי: שרירי בטן, מותן כסל. טעויות נפוצות: תנועה של הגב התחתון.": "It is also possible with bent knees. Target muslces: Rectus abdominis, Iliacus, Psoas major.  Common mistakes: movement in the lumbar spine.",
        "התנועה של הכתף לא אפשרית במנח גוף התחלתי זה": "Shoulder's movement is not possible at this starting position",
        "התנועה של החלק גוף העליון והירך לא אפשריים במנח גוף התחלתי זה": "Upper body part's & pelvis movements are not possible at this starting position",
        "זה אפשרי, אבל אין תרגילים בצורה הזו": "Its possible, but not in this model of the application",
        "התנועה של החלק גוף העליון והכתף לא אפשריים במנח גוף התחלתי זה": "Upper body part's & shoulder's movement are not possible at this starting position",
        "התנועה של הירך והכתף לא אפשריים במנח גוף התחלתי זה": "Pelvis's & shoulder's movements are not possible at this starting position",
        "שריר עיקרי: שרירי הבטן. טעויות נפוצות: קריסה של האגן": "Target muslces: Rectus abdominis, external oblique, internal oblique. Common mistakes: collapse of pelvis",
        "זה אפשרי, אבל אין תרגילים בצורה הזו והתנועה אפשרית רק על יד אחת": "Its possible, but there are no exercises in this form, and this is only possible with one hand",
        "התנועה של המרפק והברך לא אפשריים במנח גוף התחלתי זה": "Elbow's & knee movement are not possible at this starting position",
        "התנועה של המרפק והירך לא אפשריים במנח גוף התחלתי זה": "Elbow's & pelvis movement are not possible at this starting position",
        "שריר עיקרי: חזה. טעויות נפוצות: קירוב והרחק של השכמות, פשיטה בגב.": "Target muslces: Pectoralis Major, Sternal Head. Common mistakes: adduction and abduction of the scapula, extending the back",
        "זה אפשרי, אבל אין תרגילים בצורה הזו והתנועה אפשרית רק על יד אחת": "Its possible, but there are no exercises in this form, and this is only possible with one leg and one hand"
    }

};

import { auth, db } from './firebase-config.js';
import { collection, query, getDocs, orderBy } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';

// Define rowsPerPage and the current page state
const rowsPerPage = 8;
let currentPage = 1;
let exerciseHistoryData = []; // To hold fetched data for pagination

function translateText(key) {
    if (typeof key !== 'string') {
        console.warn('Non-string key received for translation:', key);
        return key.toString(); // Convert non-string values to string if necessary
    }
    

    const currentLanguage = localStorage.getItem('language') || 'en';

    // Use heToEn translations if translating from Hebrew to English
    if (currentLanguage === 'en' && translations.heToEn[key.trim()]) {
        return translations.heToEn[key.trim()];
    }

    // Trim and normalize key
    const trimmedKey = key.trim().normalize("NFC");
    const lowerKey = trimmedKey.toLowerCase();

    console.log('Translating:', trimmedKey, 'in language:', currentLanguage);

    const translationMap = translations[currentLanguage];
    const translated = translationMap && (translationMap[trimmedKey] || translationMap[lowerKey])
        ? translationMap[trimmedKey] || translationMap[lowerKey]
        : trimmedKey;

    if (translated === trimmedKey) {
        console.warn(`No translation found for: "${trimmedKey}" in language: ${currentLanguage}`);
    }

    console.log('Translation result:', translated);
    return translated;
}







// Function to load the exercise history
function loadExerciseHistory() {
    const user = auth.currentUser;

    if (!user) {
        showErrorMessage('You need to be logged in to view your exercise history.');
        return;
    }

    const userId = user.uid;
    const historyTableBody = document.querySelector('#exercise-history-table tbody');

    // Query to get exercise history for the logged-in user
    const q = query(collection(db, 'users', userId, 'history'), orderBy('date', 'desc'));

    getDocs(q)
        .then((querySnapshot) => {
            if (querySnapshot.empty) {
                historyTableBody.innerHTML = '<tr><td colspan="5">No exercise history available.</td></tr>';
            } else {
                exerciseHistoryData = [];
                querySnapshot.forEach((doc) => {
                    const exercise = doc.data();
                    exercise.id = doc.id; // Store the document ID
                    exerciseHistoryData.push(exercise);
                });
                renderTable(); // Render the table with pagination
            }
        })
        .catch((error) => {
            console.error('Error retrieving history:', error);
            showErrorMessage('Error loading exercise history.');
        });
}

// Function to render the table with pagination
function renderTable() {
    const historyTableBody = document.querySelector('#exercise-history-table tbody');
    historyTableBody.innerHTML = ''; // Clear existing rows

    // Calculate the start and end indices for the current page
    const startIdx = (currentPage - 1) * rowsPerPage;
    const endIdx = startIdx + rowsPerPage;

    // Slice data for the current page and render rows
    const pageData = exerciseHistoryData.slice(startIdx, endIdx);
    pageData.forEach(exercise => addTableRow(exercise, exercise.id));

    updatePaginationControls(); // Update the pagination controls
}

// Function to update pagination controls
function updatePaginationControls() {
    const paginationContainer = document.querySelector('.pagination');
    const totalPages = Math.ceil(exerciseHistoryData.length / rowsPerPage);

    // Clear existing pagination controls
    paginationContainer.innerHTML = '';

    // Add "previous" button
    const prevArrow = document.createElement('span');
    prevArrow.classList.add('arrow');
    prevArrow.innerHTML = '&laquo;';
    prevArrow.onclick = () => changePage('prev');
    paginationContainer.appendChild(prevArrow);

    // Create page number buttons dynamically
    for (let i = 1; i <= totalPages; i++) {
        const pageNumber = document.createElement('span');
        pageNumber.classList.add('page-number');
        if (i === currentPage) {
            pageNumber.classList.add('active');
        }
        pageNumber.textContent = i;
        pageNumber.addEventListener('click', () => {
            currentPage = i;
            renderTable(); // Render the new page
        });
        paginationContainer.appendChild(pageNumber);
    }

    // Add "next" button
    const nextArrow = document.createElement('span');
    nextArrow.classList.add('arrow');
    nextArrow.innerHTML = '&raquo;';
    nextArrow.onclick = () => changePage('next');
    paginationContainer.appendChild(nextArrow);
}

// Function to handle page changes
function changePage(direction) {
    const totalPages = Math.ceil(exerciseHistoryData.length / rowsPerPage);
    if (direction === 'prev' && currentPage > 1) {
        currentPage--;
    } else if (direction === 'next' && currentPage < totalPages) {
        currentPage++;
    }
    renderTable(); // Re-render the table with the new page
}

// Function to show error message with an icon
function showErrorMessage(message) {
    const tableContainer = document.querySelector('.table-container');
    tableContainer.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px; color: red;">
            <span style="font-size: 24px;">⚠️</span>
            <p>${message}</p>
        </div>
    `;
}
// Function to show exercise details in the right sidebar
function showExerciseDetails(exercise) {
    const detailsSidebar = document.querySelector('.details-sidebar');

    // Get the current language from localStorage (fallback to 'en')
    const currentLanguage = localStorage.getItem('language') || 'en';

    // Add or remove the RTL class based on the language
    if (currentLanguage === 'he') {
        detailsSidebar.classList.add('details-rtl');
        detailsSidebar.classList.remove('details-ltr');
    } else {
        detailsSidebar.classList.add('details-ltr');
        detailsSidebar.classList.remove('details-rtl');
    }

    // Construct the details content (unchanged from previous implementation)
    const organs = Array.isArray(exercise.organs) ? exercise.organs : [exercise.organs];
    const movements = Array.isArray(exercise.movements) ? exercise.movements : [exercise.movements];
    // const currentLanguage = localStorage.getItem('language') || 'en'; // Retrieve the current language
    const connectorWord = currentLanguage === 'he' ? 'של' : 'of'; // Choose "של" for Hebrew, "of" for other languages

    const organsAndMovements = organs.map((organ, index) => {
        return `${translateText(movements[index]) || movements[index]} ${connectorWord} ${translateText(organ) || organ}`;
    }).join(', ');

    let mediaContent = '';
    if (exercise.contenttype === 'video') {
        mediaContent = `<video src="videos/${exercise.outcome}" controls style="width: 100%;height: 120px; border-radius: 10px;"></video>`;
    } else if (exercise.contenttype === 'image' || exercise.contenttype === 'picture') {
        mediaContent = `<img src="images/${exercise.outcome}" alt="Exercise Image" style="width: 100%; border-radius: 10px;">`;
    } else {
        mediaContent = `<p>${exercise.outcome}</p>`;
    }

    const detailsHtml = `
        <h2>Details</h2>
        <div class="details-content">
            <p><strong>${translateText('startPosition')}:</strong></p>
            <p>${translateText(exercise.start_position) || exercise.start_position || 'N/A'}</p>
            <hr>
            <p><strong>${translateText('joints')}:</strong></p>
            <p>${translateText(exercise.joints) || exercise.joints || 'N/A'}</p>
            <hr>
            <p><strong>${translateText('organsMovements')}:</strong></p>
            <p>${organsAndMovements || 'N/A'}</p>
            <hr>
            <p><strong>${translateText('information')}:</strong></p>
            <p>${translateText(exercise.info) || exercise.info || translateText('noAdditionalInfo')}</p>
            <hr>
            <p><strong>${translateText('videoImage')}:</strong></p>
            <div style="margin-top: 10px;">${mediaContent}</div>
        </div>
    `;

    setSidebarDirection();

    // Insert the details HTML into the sidebar
    detailsSidebar.innerHTML = detailsHtml;
}



// Function to add a row to the exercise history table
function addTableRow(exercise, docId) {
    const historyTableBody = document.querySelector('#exercise-history-table tbody');
    const row = document.createElement('tr');
    row.dataset.docId = docId;

    // Ensure organs and movements are treated as arrays
    const organs = Array.isArray(exercise.organs) ? exercise.organs : [exercise.organs];
    const movements = Array.isArray(exercise.movements) ? exercise.movements : [exercise.movements];

    // Translate content where applicable
    const translatedStartPosition = translateText(exercise.start_position) || exercise.start_position || 'N/A';
    const translatedJoints = translateText(exercise.joints) || exercise.joints || 'N/A';
    const translatedOrgans = organs.map(organ => translateText(organ) || organ).join(', ') || 'N/A';
    const translatedMovements = movements.map(movement => translateText(movement) || movement).join(', ') || 'N/A';
    const translatedDate = new Date(exercise.date).toLocaleDateString() || 'N/A';

    // Fill in the cells with the relevant exercise data
    row.innerHTML = `
        <td>${translatedStartPosition}</td>
        <td>${translatedJoints}</td>
        <td>${translatedOrgans}</td>
        <td>${translatedMovements}</td>
        <td>${translatedDate}</td>
    `;

    // Add event listener to show full details when the row is hovered
    row.addEventListener('mouseenter', () => showExerciseDetails(exercise));

    // Add click event listener to handle the selected state
    row.addEventListener('click', () => {
        document.querySelectorAll('#exercise-history-table tbody tr').forEach(r => r.classList.remove('selected'));
        row.classList.add('selected');
    });

    historyTableBody.appendChild(row);
}

function setSidebarDirection() {
    const detailsSidebar = document.querySelector('.details-sidebar');
    if (!detailsSidebar) return; // Ensure the element exists

    // Get the current language from localStorage (default to 'en')
    const currentLanguage = localStorage.getItem('language') || 'en';

    // Apply RTL or LTR classes based on the language
    if (currentLanguage === 'he') {
        detailsSidebar.classList.add('details-rtl');
        detailsSidebar.classList.remove('details-ltr');
    } else {
        detailsSidebar.classList.add('details-ltr');
        detailsSidebar.classList.remove('details-rtl');
    }
}




// Ensure the history loads only after the authentication state is confirmed
onAuthStateChanged(auth, (user) => {
    if (user) {
        // User is logged in, load their exercise history
        loadExerciseHistory();
    } else {
        // User is not logged in, show the appropriate message
        showErrorMessage('You need to be logged in to view your exercise history.');
    }
});
