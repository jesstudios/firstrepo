// ==============================
// MOBILE MENU
// ==============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


// Close menu when a link is clicked

const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


// ==============================
// CURRENT YEAR
// ==============================

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// ==============================
// NAVBAR SCROLL EFFECT
// ==============================

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.background = "rgba(0, 0, 0, 0.98)";
    } else {
        navbar.style.background = "rgba(0, 0, 0, 0.92)";
    }

});