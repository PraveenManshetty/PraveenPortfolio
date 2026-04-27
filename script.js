/* ============================================================
   PORTFOLIO JAVASCRIPT
   - Typing effect
   - Scroll animations (reveal / skill bars)
   - Navbar scroll state
   - Dark / Light theme toggle
   - Mobile menu
   - Contact form (client-side demo)
   - Back-to-top button
   - Smooth anchor scrolling
   - Footer year
============================================================ */

"use strict";

/* ----------------------------------------------------------
   1. TYPING EFFECT
---------------------------------------------------------- */
const typingWords = [
  "Full Stack Apps",
  "AI-Powered Systems",
  "RESTful APIs",
  "Computer Vision Tools",
  "Clean, Scalable Code",
];

let wordIndex   = 0;
let charIndex   = 0;
let isDeleting  = false;
const typingEl  = document.getElementById("typingText");
const SPEED_TYPE  = 80;   // ms per character
const SPEED_DEL   = 40;
const PAUSE_WORD  = 1800; // ms before deleting

function typeWriter() {
  const currentWord = typingWords[wordIndex];

  if (isDeleting) {
    typingEl.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingEl.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? SPEED_DEL : SPEED_TYPE;

  if (!isDeleting && charIndex === currentWord.length) {
    // Pause then start deleting
    delay = PAUSE_WORD;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % typingWords.length;
    delay = 400;
  }

  setTimeout(typeWriter, delay);
}

// Start typing after hero fade-in
setTimeout(typeWriter, 1000);


/* ----------------------------------------------------------
   2. NAVBAR — scroll state
---------------------------------------------------------- */
const navbar = document.getElementById("navbar");

function handleNavScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}
window.addEventListener("scroll", handleNavScroll, { passive: true });


/* ----------------------------------------------------------
   3. DARK / LIGHT THEME TOGGLE
---------------------------------------------------------- */
const themeToggle = document.getElementById("themeToggle");
const themeIcon   = document.getElementById("themeIcon");
const html        = document.documentElement;

// Read saved preference
const savedTheme = localStorage.getItem("pm-theme") || "dark";
html.setAttribute("data-theme", savedTheme);
updateIcon(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = html.getAttribute("data-theme");
  const next    = current === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("pm-theme", next);
  updateIcon(next);
});

function updateIcon(theme) {
  themeIcon.className = theme === "dark" ? "ph ph-moon" : "ph ph-sun";
}


/* ----------------------------------------------------------
   4. MOBILE MENU
---------------------------------------------------------- */
const hamburger    = document.getElementById("hamburger");
const mobileMenu   = document.getElementById("mobileMenu");
const mobileClose  = document.getElementById("mobileClose");
const mobileOverlay= document.getElementById("mobileOverlay");
const mobileLinks  = document.querySelectorAll(".mobile-link");

function openMenu() {
  mobileMenu.classList.add("open");
  mobileOverlay.classList.add("active");
  hamburger.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeMenu() {
  mobileMenu.classList.remove("open");
  mobileOverlay.classList.remove("active");
  hamburger.classList.remove("active");
  document.body.style.overflow = "";
}

hamburger.addEventListener("click", openMenu);
mobileClose.addEventListener("click", closeMenu);
mobileOverlay.addEventListener("click", closeMenu);
mobileLinks.forEach(link => link.addEventListener("click", closeMenu));


/* ----------------------------------------------------------
   5. SCROLL REVEAL
   Uses IntersectionObserver for efficiency
---------------------------------------------------------- */
const revealEls = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target); // only animate once
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
);

revealEls.forEach(el => revealObserver.observe(el));


/* ----------------------------------------------------------
   6. SKILL BAR ANIMATION
   Trigger when skill bars enter viewport
---------------------------------------------------------- */
const skillFills = document.querySelectorAll(".skill-fill");

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill  = entry.target;
        const width = fill.dataset.width;
        // Small delay so user sees the fill animate
        setTimeout(() => { fill.style.width = width + "%"; }, 200);
        skillObserver.unobserve(fill);
      }
    });
  },
  { threshold: 0.5 }
);

skillFills.forEach(fill => skillObserver.observe(fill));


/* ----------------------------------------------------------
   7. BACK TO TOP BUTTON
---------------------------------------------------------- */
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backTop.classList.add("show");
  } else {
    backTop.classList.remove("show");
  }
}, { passive: true });

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


/* ----------------------------------------------------------
   8. SMOOTH ANCHOR SCROLLING (for all internal links)
---------------------------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      e.preventDefault();
      const navH = navbar.offsetHeight;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH - 16;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});


/* ----------------------------------------------------------
   9. CONTACT FORM (demo — replace with your backend/EmailJS)
---------------------------------------------------------- */
const contactForm = document.getElementById("contactForm");
const btnText     = document.getElementById("btnText");
const formStatus  = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name    = document.getElementById("name").value.trim();
  const email   = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Basic validation
  if (!name || !email || !message) {
    formStatus.textContent = "⚠️ Please fill in all fields.";
    formStatus.style.color = "#ff6b6b";
    return;
  }

  if (!isValidEmail(email)) {
    formStatus.textContent = "⚠️ Please enter a valid email address.";
    formStatus.style.color = "#ff6b6b";
    return;
  }

  // Simulate sending (replace this with fetch() to your backend or EmailJS)
  btnText.textContent = "Sending…";
  formStatus.textContent = "";

  setTimeout(() => {
    btnText.textContent = "Send Message";
    formStatus.textContent = "✅ Message sent! I'll get back to you soon.";
    formStatus.style.color = "var(--accent)";
    contactForm.reset();
  }, 1400);
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


/* ----------------------------------------------------------
   10. FOOTER YEAR
---------------------------------------------------------- */
document.getElementById("year").textContent = new Date().getFullYear();


/* ----------------------------------------------------------
   11. ACTIVE NAV LINK on scroll (highlight current section)
---------------------------------------------------------- */
const sections   = document.querySelectorAll("section[id]");
const navLinkEls = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinkEls.forEach(link => {
          link.classList.toggle("active-nav", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { threshold: 0.35 }
);

sections.forEach(sec => sectionObserver.observe(sec));

// Inject active-nav style dynamically (small, no extra file)
const activeNavStyle = document.createElement("style");
activeNavStyle.textContent = `
  .nav-links a.active-nav {
    color: var(--text) !important;
  }
  .nav-links a.active-nav::after {
    width: 100% !important;
  }
`;
document.head.appendChild(activeNavStyle);
