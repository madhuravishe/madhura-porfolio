// Smooth appearance effect

window.addEventListener("load", () => {

    document.querySelector(".hero-content")
    .style.opacity = "1";

});

// Button hover animation

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {
        button.style.transform = "scale(1.05)";
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "scale(1)";
    });

});