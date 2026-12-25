"use strict";

// 1. INSTANTLY apply the saved cursor using root-relative paths
(function applyGlobalCursor() {
    const savedCursorName = localStorage.getItem("kidsCursorName") || "dinosaur.webp";

    if (savedCursorName === "auto") {
        document.documentElement.style.setProperty("--main-cursor", "auto");
        document.documentElement.style.setProperty("--pointer-cursor", "pointer");
    } else {
        document.documentElement.style.setProperty("--main-cursor", `url("/images/cursors/${savedCursorName}") 16 16, auto`);
        document.documentElement.style.setProperty("--pointer-cursor", `url("/images/cursors/dinosaur_fire.webp") 16 16, pointer`);
    }
})();

document.addEventListener("DOMContentLoaded", () => {
    // 2. Handle cursor dropdown if present on the page
    const select = document.getElementById("cursorSelect");
    if (select) {
        const savedCursorName = localStorage.getItem("kidsCursorName") || "dinosaur.webp";
        select.value = savedCursorName;

        select.addEventListener("change", (e) => {
            const newCursor = e.target.value;
            localStorage.setItem("kidsCursorName", newCursor);

            if (newCursor === "auto") {
                document.documentElement.style.setProperty("--main-cursor", "auto");
                document.documentElement.style.setProperty("--pointer-cursor", "pointer");
            } else {
                document.documentElement.style.setProperty("--main-cursor", `url("/images/cursors/${newCursor}") 16 16, auto`);
                document.documentElement.style.setProperty("--pointer-cursor", `url("/images/cursors/dinosaur_fire.webp") 16 16, pointer`);
            }
        });
    }

    // 3. Ensure consistent legal footer links across all pages loading global.js
    const legalLinksHTML = `
        <a href="/aboutus.html">About Us</a> |
        <a href="/termsandconditions.html">Terms &amp; Conditions</a> |
        <a href="/privacy.html">Privacy Policy</a> |
        <a href="/refundpolicy.html">Refund Policy</a> |
        <a href="/disclaimer.html">Disclaimer</a> |
        <a href="/contactus.html">Contact Us</a>
    `;

    const existingFooter = document.querySelector("footer");
    if (existingFooter) {
        const hasPrivacyLink = existingFooter.querySelector('a[href*="privacy"]');
        if (!hasPrivacyLink) {
            const nav = document.createElement("nav");
            nav.className = "global-legal-nav";
            nav.setAttribute("aria-label", "Footer Navigation");
            nav.innerHTML = legalLinksHTML;
            existingFooter.insertBefore(nav, existingFooter.firstChild);
        }
    } else {
        const footer = document.createElement("footer");
        footer.className = "global-legal-footer";
        footer.innerHTML = `
            <nav class="global-legal-nav" aria-label="Footer Navigation">
                ${legalLinksHTML}
            </nav>
            <p class="copyright">&copy; 2026 KidsFunLearnHub. All rights reserved.</p>
        `;
        document.body.appendChild(footer);
    }
});
