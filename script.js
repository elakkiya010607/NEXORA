


// NAVIGATION SMOOTH SCROLL

const navLinks = document.querySelectorAll(".menu a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const section = document.querySelector(
            link.getAttribute("href")
        );

        if (section) {
            section.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// CONTACT FORM

const contactForm = document.querySelector("#contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.querySelector("#name").value;
        const email = document.querySelector("#email").value;
        const message = document.querySelector("#message").value;

        if (
            name.trim() === "" ||
            email.trim() === "" ||
            message.trim() === ""
        ) {

            alert("Please fill all the fields!");

        } else {

            alert(
                "Thank you, " + name +
                "! Your message is ready."
            );

            contactForm.reset();

        }

    });

}
