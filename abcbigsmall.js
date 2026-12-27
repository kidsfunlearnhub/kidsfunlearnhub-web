"use strict";

document.addEventListener("DOMContentLoaded", () => {
    let currentLang = "en";
    try {
        currentLang = localStorage.getItem("mySecretLanguage") || "en";
    } catch (e) {
        currentLang = "en";
    }
    if (!["en", "hi", "mr"].includes(currentLang)) currentLang = "en";

    const uiDictionary = {
        "page-title": { en: "🔠 Big & Small Letters (Aa–Zz)", hi: "🔠 बड़े और छोटे अक्षर (Aa–Zz)", mr: "🔠 मोठी आणि लहान अक्षरे (Aa–Zz)" },
        "page-subtitle": {
            en: 'Tap any letter buddy pair to hear "Big A, Small a" and spot uppercase vs. lowercase shapes',
            hi: "किसी भी अक्षर जोड़ी पर टैप करें—बड़े और छोटे अक्षर साथ में पहचानें और सुनें",
            mr: "कोणत्याही अक्षर जोडीवर टॅप करा—मोठे आणि लहान अक्षर एकत्र ओळखा व ऐका"
        },
        "homeBtnNav": { en: "🏠 Home", hi: "🏠 होम", mr: "🏠 मुख्यपृष्ठ" },
        "learningHubNav": { en: "📚 Learning Hub", hi: "📚 लर्निंग हब", mr: "📚 लर्निंग हब" },
        "hubBtnNav": { en: "🎮 Activity Hub", hi: "🎮 एक्टिविटी हब", mr: "🎮 ॲक्टिव्हिटी हब" },
        "guidesBtnNav": { en: "📖 Parents Guides", hi: "📖 पेरेंट्स गाइड्स", mr: "📖 पालक मार्गदर्शक" },
        "parentCornerBtn": { en: "👨‍👩‍👧 Parents Corner", hi: "👨‍👩‍👧 पेरेंट्स कॉर्नर", mr: "👨‍👩‍👧 पालक कोपरा" },
        "backBtn": { en: "⬅ Back", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "learnBtn": { en: "🔤 Learn ABC", hi: "🔤 एबीसी (ABC) सीखें", mr: "🔤 एबीसी (ABC) शिका" },
        "traceBtn": { en: "✏️ ABC Tracing", hi: "✏️ अक्षर ट्रेसिंग", mr: "✏️ अक्षर ट्रेसिंग" },
        "activitiesBtn": { en: "🎮 Big & Small Games", hi: "🎮 बड़े-छोटे अक्षर खेल", mr: "🎮 मोठी-लहान अक्षरे खेळ" },
        "close-hint": { en: "Tap anywhere to close ✖", hi: "बंद करने के लिए टैप करें ✖", mr: "बंद करण्यासाठी टॅप करा ✖" },
        "footerAbout": { en: "About Us", hi: "हमारे बारे में", mr: "आमच्याबद्दल" },
        "footerTerms": { en: "Terms & Conditions", hi: "नियम और शर्तें", mr: "अटी आणि शर्ती" },
        "footerPrivacy": { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण" },
        "footerRefund": { en: "Refund Policy", hi: "रिफंड नीति", mr: "परतावा धोरण" },
        "footerDisclaimer": { en: "Disclaimer", hi: "अस्वीकरण", mr: "अस्वीकरण" },
        "footerContact": { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा" }
    };

    const grid = document.getElementById("lettersGrid");
    const overlay = document.getElementById("abcOverlay");
    const popupCard = document.getElementById("abcPopupCard");
    const bigLetterDisplay = document.getElementById("bigLetter");
    const smallLetterDisplay = document.getElementById("smallLetter");
    const popupText = document.getElementById("popupText");
    const guidesBtnNav = document.getElementById("guidesBtnNav");
    const langButtons = document.querySelectorAll(".lang-btn");

    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    const soundCache = {};
    let activeAudio = null;

    function randomBrightColor() {
        const hue = Math.floor(Math.random() * 360);
        return `hsl(${hue}, 85%, 40%)`;
    }

    function applyRandomGradient(el) {
        el.style.background = `linear-gradient(135deg, ${randomBrightColor()}, ${randomBrightColor()})`;
        el.style.color = "#ffffff";
    }

    function applyFixedColor(el) {
        el.style.background = "#2e2a2a";
        el.style.color = "#ffffff";
        el.style.boxShadow = "0 0 25px rgba(233, 33, 169, 0.85)";
        setTimeout(() => {
            el.style.boxShadow = "0 8px 15px rgba(0, 0, 0, 0.14)";
        }, 400);
    }

    function playPairAudio(letter, smallLetter) {
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
        const key = `${currentLang}_${letter}`;
        if (!soundCache[key]) {
            const audio = new Audio(`sounds/${currentLang}/abc%20big-small/${letter}${smallLetter}.mp3`);
            audio.onerror = () => {
                if (currentLang !== "en") {
                    const fallback = new Audio(`sounds/en/abc%20big-small/${letter}${smallLetter}.mp3`);
                    soundCache[key] = fallback;
                    activeAudio = fallback;
                    fallback.play().catch(() => {});
                }
            };
            soundCache[key] = audio;
        }
        activeAudio = soundCache[key];
        activeAudio.currentTime = 0;
        activeAudio.play().catch(() => {});
    }

    function applyLanguage(lang) {
        currentLang = ["en", "hi", "mr"].includes(lang) ? lang : "en";
        try {
            localStorage.setItem("mySecretLanguage", currentLang);
        } catch (e) {}

        langButtons.forEach((btn) => {
            const isActive = btn.dataset.lang === currentLang;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });

        if (guidesBtnNav) {
            guidesBtnNav.href = currentLang === "hi" ? "guides/hi/" : currentLang === "mr" ? "guides/mr/" : "guides/";
        }

        for (const id in uiDictionary) {
            const el = document.getElementById(id);
            if (el && uiDictionary[id][currentLang]) {
                el.textContent = uiDictionary[id][currentLang];
            }
        }
    }

    function showPopup(letter) {
        const smallLetter = letter.toLowerCase();

        bigLetterDisplay.textContent = letter;
        smallLetterDisplay.textContent = smallLetter;

        if (currentLang === "hi") {
            popupText.textContent = `बड़ा ${letter}, छोटा ${smallLetter}`;
        } else if (currentLang === "mr") {
            popupText.textContent = `मोठा ${letter}, छोटा ${smallLetter}`;
        } else {
            popupText.textContent = `Big ${letter}, Small ${smallLetter}`;
        }

        smallLetterDisplay.style.animation = "none";
        void smallLetterDisplay.offsetHeight;
        smallLetterDisplay.style.animation = "buddyJump 0.55s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards";

        overlay.classList.remove("hidden");
        playPairAudio(letter, smallLetter);

        if (typeof confetti === "function") {
            confetti({ particleCount: 110, spread: 85, origin: { y: 0.6 }, disableForReducedMotion: true });
        }
    }

    function closeOverlay() {
        overlay.classList.add("hidden");
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
    }

    // Build A-Z Grid
    if (grid) {
        letters.forEach((letter) => {
            const card = document.createElement("div");
            card.className = "letter-card clickable";
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");
            card.setAttribute("aria-label", `Learn uppercase ${letter} and lowercase ${letter.toLowerCase()}`);
            card.innerHTML = `<span class="grid-big">${letter}</span>&nbsp;&nbsp;<span class="grid-small">${letter.toLowerCase()}</span>`;

            applyRandomGradient(card);

            const handleOpen = () => {
                applyFixedColor(card);
                showPopup(letter);
            };

            card.addEventListener("click", handleOpen);
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpen();
                }
            });

            grid.appendChild(card);
        });
    }

    // Event Bindings
    langButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (btn.dataset.lang !== currentLang) applyLanguage(btn.dataset.lang);
        });
    });

    if (overlay) overlay.addEventListener("click", closeOverlay);
    if (popupCard) {
        popupCard.addEventListener("click", (e) => {
            closeOverlay();
            e.stopPropagation();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && overlay && !overlay.classList.contains("hidden")) {
            closeOverlay();
        }
    });

    applyLanguage(currentLang);
});
