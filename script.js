// 1. Mobile Hamburger Menu
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("active");
    });

    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function () {
            navMenu.classList.remove("active");
        });
    });
}

// 2. FAQ Accordion
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const questionBtn = item.querySelector(".faq-question");
    const iconEl = item.querySelector(".faq-icon");

    if (questionBtn) {
        questionBtn.addEventListener("click", function () {
            const isOpen = item.classList.contains("open");

            faqItems.forEach(otherItem => {
                otherItem.classList.remove("open");
                const otherIcon = otherItem.querySelector(".faq-icon");
                if (otherIcon) otherIcon.textContent = "+";
            });

            if (!isOpen) {
                item.classList.add("open");
                if (iconEl) iconEl.textContent = "−";
            }
        });
    }
});

// 3. Contact Form -> WhatsApp
const contactForm = document.getElementById("contactForm");
const responseEl = document.getElementById("response");

// Ku beddel lambarkan lambarkaaga WhatsApp-ka ee saxda ah (tusaale: 252638065997)
const whatsappNumber = "252638065997";

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nameInput = document.getElementById("name");
        const telInput = document.getElementById("tel");
        const messageInput = document.getElementById("message");

        const userName = nameInput ? nameInput.value.trim() : "";
        const userTel = telInput ? telInput.value.trim() : "";
        const userMessage = messageInput ? messageInput.value.trim() : "";

        const text =
            "Salaan Tiger Tech,\n" +
            "Magacayga: " + userName + "\n" +
            "Telefoon: " + userTel + "\n" +
            "Fariin: " + userMessage;

        const whatsappUrl = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(text);

        if (responseEl) {
            responseEl.textContent = "Mahadsanid, " + (userName || "saaxiib") + "! Waxaa kuu furmaya WhatsApp...";
        }

        window.open(whatsappUrl, "_blank");
        contactForm.reset();
    });
}