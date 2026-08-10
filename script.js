

let menuBtn = document.getElementById("menuBtn");
let navLinks = document.querySelector(".nav-links");

if (menuBtn) {

    menuBtn.addEventListener("click", function () {

        navLinks.classList.toggle("show");

    });

}

let currentPage = window.location.pathname.split("/").pop();

if (currentPage === "") {
    currentPage = "index.html";
}

let navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {

    let linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    }

});


let testimonials = [
    {
        text: "Berry Blast is my favourite. The flavour is really refreshing and the can looks amazing.",
        name: "Rahul",
        role: "Student"
    },

    {
        text: "I really like Mango Storm. It has a nice tropical flavour and looks great.",
        name: "Priya",
        role: "Designer"
    },

    {
        text: "Blue Ice is perfect when I want something cool and refreshing.",
        name: "Aman",
        role: "College Student"
    },

    {
        text: "Watermelon Rush has a really fresh fruity taste. Definitely one of my favourites.",
        name: "Karan",
        role: "Gamer"
    }
];


let testimonialText = document.getElementById("testimonialText");
let testimonialName = document.getElementById("testimonialName");
let testimonialRole = document.getElementById("testimonialRole");

let nextBtn = document.getElementById("nextBtn");
let prevBtn = document.getElementById("prevBtn");

let testimonialIndex = 0;


function showTestimonial(index) {

    if (!testimonialText) {
        return;
    }

    testimonialText.textContent = '"' + testimonials[index].text + '"';

    testimonialName.textContent = testimonials[index].name;

    testimonialRole.textContent = testimonials[index].role;

}


if (nextBtn) {

    nextBtn.addEventListener("click", function () {

        testimonialIndex++;

        if (testimonialIndex >= testimonials.length) {
            testimonialIndex = 0;
        }

        showTestimonial(testimonialIndex);

    });

}


if (prevBtn) {

    prevBtn.addEventListener("click", function () {

        testimonialIndex--;

        if (testimonialIndex < 0) {
            testimonialIndex = testimonials.length - 1;
        }

        showTestimonial(testimonialIndex);

    });

}


if (testimonialText) {

    setInterval(function () {

        testimonialIndex++;

        if (testimonialIndex >= testimonials.length) {
            testimonialIndex = 0;
        }

        showTestimonial(testimonialIndex);

    }, 4000);

}



let newsletterForms = document.querySelectorAll("#newsletterForm");

newsletterForms.forEach(function (form) {

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        let email = form.querySelector("input").value;

        if (email !== "") {

            alert("Thank you for subscribing!");

            form.reset();

        }

    });

});


let contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let message = document.getElementById("message").value;


        if (name !== "" && email !== "" && message !== "") {

            alert("Thank you " + name + "! Your message has been sent.");

            contactForm.reset();

        }

    });

}



let faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {

    question.addEventListener("click", function () {

        let faqItem = question.parentElement;

        faqItem.classList.toggle("open");


        let symbol = question.querySelector("span");

        if (faqItem.classList.contains("open")) {

            symbol.textContent = "-";

        } else {

            symbol.textContent = "+";

        }

    });

});


let filterButtons = document.querySelectorAll(".filter-btn");
let flavourItems = document.querySelectorAll(".flavour-item");


filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        let filter = button.getAttribute("data-filter");


        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");


        flavourItems.forEach(function (item) {

            let category = item.getAttribute("data-category");

            if (filter === "all" || category === filter) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });

    });

});




let flavourSearch = document.getElementById("flavourSearch");

if (flavourSearch) {

    flavourSearch.addEventListener("input", function () {

        let searchValue = flavourSearch.value.toLowerCase();


        flavourItems.forEach(function (item) {

            let flavourName =
                item.querySelector("h2").textContent.toLowerCase();


            if (flavourName.includes(searchValue)) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });

    });

}

let galleryImages = [
    "images/berryhero.png",
    "images/mangoblast.png",
    "images/iceblast.png",
    "images/voltrush.png",
    "images/watermelan.png"
];


let galleryTitles = [
    "Berry Blast",
    "Mango Storm",
    "Blue Ice",
    "Watermelon Rush",
    "Lime Charge"
];


let galleryImage = document.getElementById("galleryImage");
let galleryTitle = document.getElementById("galleryTitle");
let galleryNumber = document.getElementById("galleryNumber");

let galleryNext = document.getElementById("galleryNext");
let galleryPrev = document.getElementById("galleryPrev");

let galleryDots = document.querySelectorAll(".gallery-dot");

let galleryIndex = 0;


/* Show Gallery Image */

function showGalleryImage(index) {

    if (!galleryImage) {
        return;
    }

    galleryImage.src = galleryImages[index];

    galleryImage.alt = galleryTitles[index];

    galleryTitle.textContent = galleryTitles[index];

    galleryNumber.textContent =
        (index + 1) + " / " + galleryImages.length;


    galleryDots.forEach(function (dot) {

        dot.classList.remove("active");

    });


    if (galleryDots[index]) {

        galleryDots[index].classList.add("active");

    }

}


if (galleryNext) {

    galleryNext.addEventListener("click", function () {

        galleryIndex++;

        if (galleryIndex >= galleryImages.length) {

            galleryIndex = 0;

        }

        showGalleryImage(galleryIndex);

    });

}

if (galleryPrev) {

    galleryPrev.addEventListener("click", function () {

        galleryIndex--;

        if (galleryIndex < 0) {

            galleryIndex = galleryImages.length - 1;

        }

        showGalleryImage(galleryIndex);

    });

}




galleryDots.forEach(function (dot) {

    dot.addEventListener("click", function () {

        galleryIndex =
            Number(dot.getAttribute("data-slide"));

        showGalleryImage(galleryIndex);

    });

});




if (galleryImage) {

    setInterval(function () {

        galleryIndex++;

        if (galleryIndex >= galleryImages.length) {

            galleryIndex = 0;

        }

        showGalleryImage(galleryIndex);

    }, 4000);

}


/* =========================
   POPUP FORM
========================= */

let openForm = document.getElementById("openForm");

let closeForm = document.getElementById("closeForm");

let formOverlay = document.getElementById("formOverlay");

let popupForm = document.getElementById("popupForm");


/* Open Form */

if (openForm) {

    openForm.addEventListener("click", function () {

        formOverlay.classList.add("show");

    });

}


/* Close Form */

if (closeForm) {

    closeForm.addEventListener("click", function () {

        formOverlay.classList.remove("show");

    });

}


/* Close when clicking outside */

if (formOverlay) {

    formOverlay.addEventListener("click", function (event) {

        if (event.target === formOverlay) {

            formOverlay.classList.remove("show");

        }

    });

}


/* Submit Form */

if (popupForm) {

    popupForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let name = document.getElementById("popupName").value;

        alert("Thank you " + name + "! We received your details.");

        popupForm.reset();

        formOverlay.classList.remove("show");

    });

}