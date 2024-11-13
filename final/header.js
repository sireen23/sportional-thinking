function initializeLanguageSelector() {
    const languageDropdown = document.getElementById('languageDropdown');

    if (!languageDropdown) {
        console.error('Language dropdown not found!');
        return;
    }

    // Retrieve saved language or default to English
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';
    console.log('Initial language from localStorage:', savedLanguage);
    languageDropdown.value = savedLanguage;
    fetchTranslations(savedLanguage);

    languageDropdown.addEventListener('change', function () {
        console.log('Dropdown change event triggered');
        const selectedLanguage = languageDropdown.value;
        console.log('Language changed to:', selectedLanguage);
        localStorage.setItem('selectedLanguage', selectedLanguage);
        fetchTranslations(selectedLanguage);
    });

    console.log('Language change listener attached to dropdown');
}

async function fetchTranslations(language) {
    console.log(`Fetching translations for language: ${language}`);
    try {
        const response = await fetch(`translations/${language}.json`);
        if (!response.ok) {
            throw new Error(`Failed to fetch translations for ${language}`);
        }
        const translations = await response.json();
        console.log('Fetched translations:', translations);
        applyTranslations(translations);
    } catch (error) {
        console.error('Error fetching translations:', error);
    }
}

function applyTranslations(translations) {
    const pageKey = 'index'; // Adjust this key based on the specific page you are translating
    const pageTranslations = translations[pageKey];

    if (!pageTranslations) {
        console.warn(`No translations found for page: ${pageKey}`);
        return;
    }

    // Apply translations to elements with data-key attributes
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (pageTranslations[key]) {
            console.log(`Setting element ${key} content to: ${pageTranslations[key]}`);
            element.textContent = pageTranslations[key]; // Apply the translation
        }
    });
}

console.log('header.js loaded');
