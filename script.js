// Mobile navigation, contact form and small page-wide enhancements.
document.addEventListener("DOMContentLoaded", () => {
    // Try to start the muted inline hero video on mobile and desktop.
    // If the browser blocks autoplay, the poster image remains as a fallback.
    const heroVideo = document.querySelector(".bg-video");
    if (heroVideo) {
        heroVideo.muted = true;
        heroVideo.playsInline = true;
        const playAttempt = heroVideo.play();
        if (playAttempt && typeof playAttempt.catch === "function") {
            playAttempt.catch(() => {
                heroVideo.classList.add("video-autoplay-blocked");
            });
        }
    }

    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("active");
            menuBtn.setAttribute("aria-expanded", String(isOpen));
            menuBtn.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
            menuBtn.textContent = isOpen ? "✕" : "☰";
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuBtn.setAttribute("aria-expanded", "false");
                menuBtn.setAttribute("aria-label", "Open navigation");
                menuBtn.textContent = "☰";
            });
        });
    }

    const year = document.querySelectorAll("#year");
    year.forEach((element) => {
        element.textContent = new Date().getFullYear();
    });

    // A static GitHub Pages site has no server to receive form submissions.
    // This uses the visitor's email application rather than pretending to store messages.
    const contactForm = document.querySelector("#contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!contactForm.reportValidity()) return;

            const formData = new FormData(contactForm);
            const fullName = `${formData.get("fname")} ${formData.get("lname")}`.trim();
            const subject = `Bamyan website enquiry from ${fullName}`;
            const body = [
                `Name: ${fullName}`,
                `Email: ${formData.get("email")}`,
                "",
                "Message:",
                formData.get("message")
            ].join("\n");

            const mailto = `mailto:nargesamiri233@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.location.href = mailto;
            const note = document.querySelector("#form-note");
            if (note) note.textContent = "Your email app should open with the message prepared. Please send it from there.";
        });
    }
});
