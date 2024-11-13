// translations.js

// Load the header and initialize language selection
function loadHeaderAndInitialize() {
    fetch('header.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('header-placeholder').innerHTML = data;
            initializeLanguageHandling();
        })
        .catch(error => console.error('Error loading header:', error));
}

// Initialize language handling
function initializeLanguageHandling() {
    const languageDropdown = document.querySelector('#header-placeholder #languageDropdown');
    if (!languageDropdown) {
        console.error('Language dropdown not found!');
        return;
    }

    const initialLanguage = localStorage.getItem('selectedLanguage') || 'en';
    languageDropdown.value = initialLanguage;
    localStorage.setItem('selectedLanguage', initialLanguage);
    updateContentDirection(initialLanguage);

    // Fetch pageKey from the body tag
    const pageKey = document.body.dataset.pageKey;
    fetchAndApplyTranslations(pageKey, initialLanguage);

    languageDropdown.addEventListener('change', () => {
        const selectedLanguage = languageDropdown.value;
        localStorage.setItem('selectedLanguage', selectedLanguage);
        updateContentDirection(selectedLanguage);
        fetchAndApplyTranslations(pageKey, selectedLanguage);
    });
}

// Fetch and apply translations
async function fetchAndApplyTranslations(pageKey, language) {
    try {
        const response = await fetch(`translations/${language}.json`);
        if (!response.ok) throw new Error(`Failed to fetch translations for ${language}`);
        const translations = await response.json();
        const pageTranslations = translations[pageKey];
        if (!pageTranslations) {
            console.warn(`No translations found for page: ${pageKey}`);
            return;
        }

        document.querySelectorAll('[data-key]').forEach(element => {
            const key = element.getAttribute('data-key');
            const translation = pageTranslations[key];

            if (translation) {
                // Handle input placeholders
                if (element.tagName === 'INPUT' && element.hasAttribute('placeholder')) {
                    element.setAttribute('placeholder', translation);
                }
                // Handle string translations (text only)
                else if (typeof translation === 'string') {
                    element.textContent = translation;
                }
                // Handle object translations (text and icon)
                else if (typeof translation === 'object') {
                    // Update text content if applicable
                    if (translation.text) {
                        const textNode = Array.from(element.childNodes).find(
                            node => node.nodeType === Node.TEXT_NODE && node.nodeValue.trim() !== ''
                        );
                        if (textNode) {
                            textNode.nodeValue = translation.text; // Update existing text node
                        } else {
                            element.textContent = translation.text; // Fallback
                        }
                    }
                    // Update icon if applicable
                    if (translation.icon) {
                        const imgElement = element.querySelector('img.icon');
                        if (imgElement) {
                            imgElement.src = translation.icon;
                        } else {
                            console.warn(`No <img> element with class 'icon' found inside element with data-key='${key}'`);
                        }
                    }
                }
            }
        });
    } catch (error) {
        console.error('Error fetching translations:', error);
    }
}

// Update text direction based on language
function updateContentDirection(language) {
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        if (language === 'he') {
            mainContent.setAttribute('dir', 'rtl');
            mainContent.style.textAlign = 'right';
        } else {
            mainContent.setAttribute('dir', 'ltr');
            mainContent.style.textAlign = 'left';
        }
    }
}

// Call this function from each page to load header and initialize
loadHeaderAndInitialize();
