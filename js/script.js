const menuToggle =
document.querySelector(".menu-toggle");
const navLinks =
document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
const links =
document.querySelectorAll(".nav-links a");
links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});
const header =
document.querySelector("header");
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
header.style.background =
"rgba(10,61,98,.98)";
header.style.boxShadow = "0 10px 30pxrgba(0,0,0,.15)";
    } else {
header.style.background =
"rgba(10,61,98,.90)";
header.style.boxShadow = "none";
    }
});
const scrollTopBtn =
document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
scrollTopBtn.style.display = "block";
    } else {
scrollTopBtn.style.display = "none";
    }
});
scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});