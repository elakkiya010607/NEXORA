
// Get Started Button
const getStartedBtn = document.querySelector(".hero button");

getStartedBtn.addEventListener("click", function () {
    document.querySelector("#about").scrollIntoView({
        behavior: "smooth"
    });
});


// Navigation Smooth Scroll
const navLinks = document.querySelectorAll(".menu a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const section = document.querySelector(
            link.getAttribute("href")
        );

        section.scrollIntoView({
            behavior: "smooth"
        });
    });
});


// Contact Form
const contactForm = document.querySelector("#contact form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.querySelector("#name").value;
        const email = document.querySelector("#email").value;
        const message = document.querySelector("#message").value;

        if (name === "" || email === "" || message === "") {
            alert("Please fill all the fields!");
        } else {
            alert("Thank you, " + name + "! Your message is ready.");

            contactForm.reset();
        }
    });
}
