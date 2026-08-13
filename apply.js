// ==============================
// MOBILE MENU
// ==============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    const links = document.querySelectorAll(".nav-links a");

    links.forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}


// ==============================
// CURRENT YEAR
// ==============================

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// ==============================
// NAVBAR SCROLL
// ==============================

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if (navbar) {

        if (window.scrollY > 50) {
            navbar.style.background = "rgba(0, 0, 0, 0.98)";
        } else {
            navbar.style.background = "rgba(0, 0, 0, 0.92)";
        }

    }

});


// ==============================
// APPLICATION FORM
// ==============================

const applicationForm =
    document.getElementById("applicationForm");

const successPopup =
    document.getElementById("successPopup");

const closePopup =
    document.getElementById("closePopup");

const popupOk =
    document.getElementById("popupOk");


if (applicationForm) {

    applicationForm.addEventListener("submit", function(event) {

        /*
         * We allow FormSubmit to receive the form,
         * but show our own success popup first.
         */

        event.preventDefault();

        const form = this;

        const submitButton =
            form.querySelector(".submit-btn");

        submitButton.textContent = "Submitting...";
        submitButton.disabled = true;


        /*
         * Send form data to FormSubmit
         */

        fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: {
                "Accept": "application/json"
            }
        })

        .then(response => {

            if (!response.ok) {
                throw new Error("Submission failed");
            }

            successPopup.classList.add("active");

            form.reset();

            submitButton.textContent =
                "Submit Application";

            submitButton.disabled = false;

        })

        .catch(error => {

            console.error(error);

            alert(
                "Sorry, your application could not be submitted. Please try again."
            );

            submitButton.textContent =
                "Submit Application";

            submitButton.disabled = false;

        });

    });

}


// ==============================
// CLOSE SUCCESS POPUP
// ==============================

function closeSuccessPopup() {

    if (successPopup) {
        successPopup.classList.remove("active");
    }

}


if (closePopup) {
    closePopup.addEventListener(
        "click",
        closeSuccessPopup
    );
}


if (popupOk) {
    popupOk.addEventListener(
        "click",
        closeSuccessPopup
    );
}


// Close when clicking outside the popup

if (successPopup) {

    successPopup.addEventListener("click", function(event) {

        if (event.target === successPopup) {
            closeSuccessPopup();
        }

    });

}