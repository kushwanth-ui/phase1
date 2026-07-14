console.log("Automatic Water Dispenser Website Loaded Successfully");

// Footer Year
const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML =
        `© ${new Date().getFullYear()} Automatic Water Dispenser Project`;
}

// Smooth Scroll
document.documentElement.style.scrollBehavior = "smooth";