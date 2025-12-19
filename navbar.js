// Shared navbar functionality for all pages
// Login/Logout Button Management
function updateLoginLogoutButton() {
    const loginLogoutLink = document.getElementById('loginLogoutLink');
    if (!loginLogoutLink) return;
    
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (isLoggedIn) {
        loginLogoutLink.textContent = 'Logout';
        loginLogoutLink.href = '#';
        // Remove existing event listeners by cloning
        const newLink = loginLogoutLink.cloneNode(true);
        loginLogoutLink.parentNode.replaceChild(newLink, loginLogoutLink);
        newLink.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('userType');
            window.location.href = 'index.html';
        });
    } else {
        loginLogoutLink.textContent = 'Login';
        loginLogoutLink.href = 'index.html';
    }
}

// Initialize navbar features
document.addEventListener('DOMContentLoaded', function() {
    updateLoginLogoutButton();
});

