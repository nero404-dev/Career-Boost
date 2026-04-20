// script.js
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

//  js loading - loads the whole code 
window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    const content = document.getElementById("content");

    const sources = new Set();

    // 1. All <img> tags
    document.querySelectorAll("img").forEach(img => {
        if (img.src) sources.add(img.src);
    });

    // 2. All elements with inline background-image
    document.querySelectorAll("*").forEach(el => {
        const style = getComputedStyle(el);
        const bg = style.backgroundImage;
        if (bg && bg !== "none") {
            const matches = bg.match(/url\((['"])?(.*?)\1\)/g);
            if (matches) {
                matches.forEach(m => {
                    const url = m.replace(/^url\((['"])?(.*?)\1\)$/, "$2");
                    sources.add(url);
                });
            }
        }
    });

    // 3. All data-bg attributes (like in your sidenav)
    document.querySelectorAll("[data-bg]").forEach(el => {
        const bg = el.getAttribute("data-bg");
        if (bg) {
            const url = bg.replace(/^url\((['"])?(.*?)\1\)$/, "$2");
            sources.add(url);
        }
    });

    // Turn into array
    const images = Array.from(sources);
    let loaded = 0;

    if (images.length === 0) {
        // no images? just hide loader immediately
        preloader.style.opacity = "0";
        setTimeout(() => {
            preloader.style.display = "none";
            content.style.display = "block";
            content.style.opacity = "1";
        }, 600);
        return;
    }

    // Preload them all
    images.forEach(src => {
        const img = new Image();
        img.onload = img.onerror = () => {
            loaded++;
            if (loaded === images.length) {
                preloader.style.opacity = "0";
                setTimeout(() => {
                    preloader.style.display = "none";
                    content.style.display = "block";
                    content.style.opacity = "1";
                }, 600);
            }
        };
        img.src = src;
    });
});

//  js - only remove hash after nav clicks 
document.querySelectorAll('a[data-target]').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const targetId = link.getAttribute('data-target');
        const target = document.getElementById(targetId);

        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

//  js resp nav 
function openNav() {
    document.getElementById("mySidenav").style.width = "100%";
}

function closeNav() {
    document.getElementById("mySidenav").style.width = "0";
}

//  js side nav - animation 
const sidenav = document.getElementById('mySidenav');
const links = sidenav.querySelectorAll('a[data-bg]');
// ✅ Get default background-image from CSS
const defaultBg = getComputedStyle(sidenav).backgroundImage;

links.forEach(link => {
    link.addEventListener('mouseenter', () => {
        const bg = link.getAttribute('data-bg');
        sidenav.style.backgroundImage = bg;
    });
    link.addEventListener('mouseleave', () => {
        sidenav.style.backgroundImage = defaultBg;
    });
});

//  js - nav active state 
// Select all links that have data-target
const allLinks = document.querySelectorAll("a[data-target]");

allLinks.forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();

        const target = link.getAttribute("data-target");

        // Remove active class from all links
        allLinks.forEach(l => l.classList.remove("active"));

        // Add active class to all links that match the clicked target
        allLinks.forEach(l => {
            if (l.getAttribute("data-target") === target) {
                l.classList.add("active");
            }
        });
    });
});

// function checkAccess() {
//     const now = new Date();
//     const currentTime = now.getHours() * 60 + now.getMinutes();

//     const start = 21 * 60; // 9:00 PM in minutes
//     const end = 6 * 60;   // 6:00 AM in minutes

//     let isDark;

//     if (start < end) {
//         // interval does NOT cross midnight
//         isDark = currentTime >= start && currentTime < end;
//     } else {
//         // interval crosses midnight
//         isDark = currentTime >= start || currentTime < end;
//     }

//     document.body.classList.toggle('dark-mode', isDark);
// }

// window.addEventListener("DOMContentLoaded", () => {
//     checkAccess();
//     setInterval(checkAccess, 1000); // 1s
// });

const form = document.getElementById('bookingForm');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Get values
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;

    // Your WhatsApp number (IMPORTANT: use country code, no +, no spaces)
    const whatsappNumber = "96181085686"; // <-- replace with your number

    // Build message
    const message = `Hello, I'd like to book an appointment: \n\nFull Name: \n${firstName} ${lastName}\n——————\n\nPhone Number: \n${phone}\n——————\n\nEmail Address: \n${email || ' - N/A - '}\n\n————————————————\nPlease confirm availability. Thank you! \n`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);

    // Redirect to WhatsApp
    const url = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    window.open(url, '_blank');

    // Optional: reset form
    form.reset();
});

// function checkScreenSize() {
//     if (window.innerWidth <= 432 --> 900) {
//       alert("Open on Desktop for better experience view!");
//     }
// }
  
// // Run on load
// checkScreenSize();

// function checkScreenSize() {
//     if (window.innerWidth <= 900) {
//         document.body.classList.add("mobile-landscape");
//     } else {
//         document.body.classList.remove("mobile-landscape");
//     }
// }

function checkScreenSize() {
    const isMobile = window.innerWidth <= 900;
    const isLandscape = window.innerWidth > window.innerHeight;

    if (isMobile && isLandscape) {
        document.body.classList.add("mobile-landscape");
    } else {
        document.body.classList.remove("mobile-landscape");
    }
}

// Run on load
checkScreenSize();

// Run on resize (important for rotation)
window.addEventListener("resize", checkScreenSize);

// theme-mode js

const themeCheckbox = document.getElementById('input');

themeCheckbox.addEventListener('change', () => {
  document.body.classList.toggle('dark-mode', input.checked);
});