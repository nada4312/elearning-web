// Login/Logout Button Management
function updateLoginLogoutButton() {
    const loginLogoutLink = document.getElementById('loginLogoutLink');
    if (!loginLogoutLink) return;
    
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (isLoggedIn) {
        loginLogoutLink.textContent = 'Logout';
        loginLogoutLink.href = '#';
        loginLogoutLink.addEventListener('click', function(e) {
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

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateLoginLogoutButton();
});

// Smooth scroll to cards section
const btn = document.querySelector(".btn");
if (btn) {
    btn.addEventListener("click", function (e) {
        e.preventDefault();
        const cardsSection = document.querySelector(".cards");
        if (cardsSection) {
            cardsSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}

// Navbar background change on scroll
window.addEventListener("scroll", () => {
    const nav = document.querySelector(".navbar");
    if (nav) {
        if (window.scrollY > 50) {
            nav.style.background = "rgba(0,0,0,0.8)";
            nav.style.transition = "0.3s";
        } else {
            nav.style.background = "rgba(0,0,0,0.5)";
        }
    }
});

// Fade-in animation for cards - make them visible immediately
const cards = document.querySelectorAll(".card");
cards.forEach(card => {
    card.style.opacity = "1";
    card.style.transform = "translateY(0)";
});

window.addEventListener("scroll", () => {
    cards.forEach(card => {
        const cardPos = card.getBoundingClientRect().top;
        if (cardPos < window.innerHeight - 100) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});
