document.addEventListener('DOMContentLoaded', () => {
    loadHeader().then(() => {
        setupLanguageSelector(); // Initialize the language selector after the header is loaded
        const savedLanguage = localStorage.getItem('language') || 'en';
        loadAndApplyTranslations(savedLanguage); // Apply translations using the saved language
        observeAuthState(); // Observe changes in the auth state for dynamic content
        // After adding content dynamically

    });
});

function observeAuthState() {
    const authStateElement = document.getElementById('auth-state');
    if (!authStateElement) return;

    // Create a MutationObserver to watch for changes in the auth-state element
    const observer = new MutationObserver(() => {
        const savedLanguage = localStorage.getItem('language') || 'en';
        loadAndApplyTranslations(savedLanguage); // Reapply translations when changes are detected
    });

    // Configure the observer to watch for child nodes and subtree changes
    observer.observe(authStateElement, { childList: true, subtree: true });
}

function loadHeader() {
    // Fetch the header HTML and insert it into the correct container
    return fetch('header.html')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Failed to fetch header: ${response.statusText}`);
            }
            return response.text();
        })
        .then(headerHTML => {
            const headerContainer = document.getElementById('header-placeholder');
            if (headerContainer) {
                headerContainer.innerHTML = headerHTML;
                setupLanguageSelector(); // Reinitialize the language selector after inserting header content
            } else {
                console.error('Error: Header container not found.');
            }
        })
        .catch(error => console.error('Error loading header:', error));
}

function setupLanguageSelector() {
    const languageSelector = document.getElementById('languageSelector');
    if (!languageSelector) {
        console.warn('Language selector not found.');
        return; // Exit if no language selector is found
    }

    // Load saved language preference or default to English
    const savedLanguage = localStorage.getItem('language') || 'en';
    languageSelector.value = savedLanguage;
    console.log(`Language selector initialized with value: ${savedLanguage}`); // Debugging log

    // Set up event listener for language change
    languageSelector.addEventListener('change', (event) => {
        const selectedLanguage = event.target.value;
        console.log(`Language changed to: ${selectedLanguage}`); // Debugging log
        localStorage.setItem('language', selectedLanguage);
        localStorage.setItem('selectedLanguage', selectedLanguage); // Add this line if needed
        // Reload the page to apply the changes
        location.reload();
    });
}


function loadAndApplyTranslations(language) {
    const mainContent = document.getElementById('main-content');
    const headerContainer = document.getElementById('headerContainer');
    const libraryContainer = document.querySelector('.library-container');
    const sidebar = document.querySelector('.sidebar');
    const contentSection = document.querySelector('.content');

    // Apply RTL/LTR direction changes
    const isRTL = language === 'he';
    if (mainContent) {
        mainContent.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
        mainContent.classList.toggle('rtl', isRTL);
    }
    if (headerContainer) {
        headerContainer.classList.toggle('rtl-header', isRTL);
    }
    if (libraryContainer) {
        libraryContainer.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
        libraryContainer.style.direction = isRTL ? 'rtl' : 'ltr';
        libraryContainer.classList.toggle('rtl', isRTL); // Add this line to control RTL styles through CSS
    }
    if (sidebar) {
        sidebar.style.direction = isRTL ? 'rtl' : 'ltr';
    }
    if (contentSection) {
        contentSection.style.direction = isRTL ? 'rtl' : 'ltr';
    }

    // Load translations from the JSON file
    fetch(`translations/${language}.json`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Failed to load translations for language: ${language}`);
            }
            return response.json();
        })
        .then(translations => {
            applyTranslations(translations);
        })
        .catch(error => console.error('Error loading translations:', error));
}


function applyTranslations(translations) {
    // Retrieve the page identifier from the `data-page-key` attribute on the body element
    const pageKey = document.body.getAttribute('data-page-key') || 'header';
    const pageTranslations = translations[pageKey] || {};
    const headerTranslations = translations.header || {};

    // Apply translations to elements with `data-key` attributes
    const elementsToTranslate = document.querySelectorAll('[data-key]');
    elementsToTranslate.forEach(el => {
        const key = el.getAttribute('data-key');
        const translation = pageTranslations[key] || headerTranslations[key];

        if (translation) {
            // Check if the element is an input or textarea to set the placeholder
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translation;
            } else {
                // For other elements, update the inner text
                el.textContent = translation;
            }
        }
    });

    // Update the languageSelector options if needed
    const languageSelector = document.getElementById('languageSelector');
    if (languageSelector) {
        const options = languageSelector.querySelectorAll('option');
        if (options.length >= 2) { // Ensure there are at least two options
            options[0].textContent = translations.header?.optionEnglish || 'English';
            options[1].textContent = translations.header?.optionHebrew || 'Hebrew';
        }
    }
}




