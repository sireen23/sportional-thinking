const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

// Check the URL for query parameters to determine which form to display
const urlParams = new URLSearchParams(window.location.search);
const formType = urlParams.get('form');

if (formType === 'register') {
    container.classList.add('active'); // Show sign-up form
} else {
    container.classList.remove('active'); // Default to login form
}

// Event listeners for manual toggling via buttons
registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});
