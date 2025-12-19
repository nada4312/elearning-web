const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    // User data not found (alert removed)
}

document.getElementById("username").innerText = user.name;
document.getElementById("email").innerText = user.email;
document.getElementById("country").innerText = user.country;

const initials = user.name
    .split(" ")
    .map(word => word[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

document.getElementById("initials").innerText = initials;

let firstAccess = localStorage.getItem("firstAccess");
let lastAccess = new Date().toLocaleString();

if (!firstAccess) {
    firstAccess = new Date().toLocaleString();
    localStorage.setItem("firstAccess", firstAccess);
}

localStorage.setItem("lastAccess", lastAccess);

document.getElementById("firstAccess").innerText = firstAccess;
document.getElementById("lastAccess").innerText = lastAccess;
