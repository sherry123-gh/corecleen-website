// Scroll To Top Button
const scrollBtn = document.querySelector(".scrollBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
});

scrollBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// Simple CTA Interaction
const quoteBtn = document.getElementById("quoteBtn");
const requestBtn = document.getElementById("requestBtn");

quoteBtn.addEventListener("click", () => {
    alert("Quote request received");
});

requestBtn.addEventListener("click", () => {
    alert("Cleaning request received");
});