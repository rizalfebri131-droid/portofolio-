/* =========================================================
   NAVIGATION MENU
========================================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";
});


/* =========================================================
   CLOSE MOBILE MENU WHEN LINK IS CLICKED
========================================================= */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {

    const scrollPosition = window.scrollY + 150;

    sections.forEach((section) => {

        const sectionTop = section.offsetTop;

        const sectionHeight = section.offsetHeight;

        const sectionId = section.getAttribute("id");

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {

            navLinks.forEach((link) => {
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(
                `.nav-link[href="#${sectionId}"]`
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }

        }

    });

});


/* =========================================================
   DARK / LIGHT MODE
========================================================= */

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeToggle.textContent = "☀️";

} else {

    themeToggle.textContent = "🌙";

}


themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    const isDarkMode =
        document.body.classList.contains("dark-mode");

    if (isDarkMode) {

        themeToggle.textContent = "☀️";

        localStorage.setItem("theme", "dark");

    } else {

        themeToggle.textContent = "🌙";

        localStorage.setItem("theme", "light");

    }

});


/* =========================================================
   SKILLS TABS
========================================================= */

const skillTabs = document.querySelectorAll(".skill-tab");
const skillPanels = document.querySelectorAll(".skill-panel");


skillTabs.forEach((tab) => {

    tab.addEventListener("click", () => {

        const selectedTab = tab.dataset.tab;


        /* Remove active state */

        skillTabs.forEach((item) => {

            item.classList.remove("active");

            item.setAttribute("aria-selected", "false");

        });


        /* Activate selected tab */

        tab.classList.add("active");

        tab.setAttribute("aria-selected", "true");


        /* Hide all panels */

        skillPanels.forEach((panel) => {

            panel.hidden = true;

            panel.classList.remove("active");

        });


        /* Show selected panel */

        const selectedPanel =
            document.getElementById(selectedTab);

        if (selectedPanel) {

            selectedPanel.hidden = false;

            selectedPanel.classList.add("active");

        }

    });

});


/* =========================================================
   CONTACT FORM
========================================================= */

const contactForm = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");


/* =========================================================
   EMAIL VALIDATION
========================================================= */

function isValidEmail(email) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

}


/* =========================================================
   FORM SUBMISSION
========================================================= */

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();


    /* Reset errors */

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";


    const name =
        nameInput.value.trim();

    const email =
        emailInput.value.trim();

    const message =
        messageInput.value.trim();


    let isValid = true;


    /* =====================================================
       NAME VALIDATION
    ===================================================== */

    if (name === "") {

        nameError.textContent =
            "Nama wajib diisi.";

        isValid = false;

    } else if (name.length < 2) {

        nameError.textContent =
            "Nama minimal 2 karakter.";

        isValid = false;

    }


    /* =====================================================
       EMAIL VALIDATION
    ===================================================== */

    if (email === "") {

        emailError.textContent =
            "Email wajib diisi.";

        isValid = false;

    } else if (!isValidEmail(email)) {

        emailError.textContent =
            "Masukkan alamat email yang valid.";

        isValid = false;

    }


    /* =====================================================
       MESSAGE VALIDATION
    ===================================================== */

    if (message === "") {

        messageError.textContent =
            "Pesan wajib diisi.";

        isValid = false;

    } else if (message.length < 10) {

        messageError.textContent =
            "Pesan minimal 10 karakter.";

        isValid = false;

    }


    /* =====================================================
       STOP IF INVALID
    ===================================================== */

    if (!isValid) {
        return;
    }


    /* =====================================================
       GMAIL / EMAIL REDIRECT
    ===================================================== */

    const receiver =
        "rizalfebri131@gmail.com";


    const subject =
        `Pesan dari website - ${name}`;


    const body =
`Halo Rizal,

Nama: ${name}
Email: ${email}

Pesan:
${message}

Pesan ini dikirim melalui website portfolio Rizal.`;


    const mailtoURL =
        `mailto:${receiver}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;


    window.location.href = mailtoURL;

});


/* =========================================================
   IMAGE FALLBACK
========================================================= */

const profileImages =
    document.querySelectorAll(".profile-photo, .about-photo img");


profileImages.forEach((image) => {

    image.addEventListener("error", () => {

        image.style.display = "none";

        image.parentElement.classList.add("image-placeholder");

        image.parentElement.innerHTML = `
            <span>
                Foto Profil
            </span>
        `;

    });

});


/* =========================================================
   INITIALIZATION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    console.log(
        "Website portfolio berhasil dimuat."
    );

});