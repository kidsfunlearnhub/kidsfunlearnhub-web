"use strict";

document.addEventListener("DOMContentLoaded", () => {
    // 1. LANGUAGE STATE (Zero page reload on switch)
    let globalLang = "en";
    try {
        globalLang = localStorage.getItem("mySecretLanguage") || "en";
    } catch (e) {
        globalLang = "en";
    }

    let currentLang = globalLang;
    try {
        currentLang = sessionStorage.getItem("fruitsPageLang") || globalLang;
    } catch (e) {
        currentLang = globalLang;
    }
    if (!["en", "hi", "mr"].includes(currentLang)) currentLang = "en";

    const uiDictionary = {
        "page-title": { en: "🍓 Learn Fruits", hi: "🍓 फलों के नाम सीखें", mr: "🍓 फळांची नावे शिका" },
        "page-subtitle": {
            en: "Tap any fruit card to zoom in and hear its name in English, Hindi, or Marathi",
            hi: "किसी भी फल पर टैप करें—बड़ी तस्वीर देखें और सही उच्चारण सुनें",
            mr: "कोणत्याही फळावर टॅप करा—मोठे चित्र पहा आणि अचूक उच्चार ऐका"
        },
        "homeBtnNav": { en: "🏠 Home", hi: "🏠 होम", mr: "🏠 मुख्यपृष्ठ" },
        "learningHubNav": { en: "📚 Learning Hub", hi: "📚 लर्निंग हब", mr: "📚 लर्निंग हब" },
        "hubBtnNav": { en: "🎮 Activity Hub", hi: "🎮 एक्टिविटी हब", mr: "🎮 ॲक्टिव्हिटी हब" },
        "guidesBtnNav": { en: "📖 Parents Guides", hi: "📖 पेरेंट्स गाइड्स", mr: "📖 पालक मार्गदर्शक" },
        "parentCornerBtn": { en: "👨‍👩‍👧 Parents Corner", hi: "👨‍👩‍👧 पेरेंट्स कॉर्नर", mr: "👨‍👩‍👧 पालक कोपरा" },
        "backBtn": { en: "⬅ Back", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "activitiesBtn": { en: "🎮 Fruit Activities", hi: "🎮 फल गतिविधियां", mr: "🎮 फळ खेळ" },
        "findFruitBtn": { en: "🔍 Find The Fruit", hi: "🔍 फल खोजें", mr: "🔍 फळ शोधा" },
        "closeHint": { en: "Tap anywhere to close", hi: "बंद करने के लिए कहीं भी टैप करें", mr: "बंद करण्यासाठी कुठेही टॅप करा" },
        "footerAbout": { en: "About Us", hi: "हमारे बारे में", mr: "आमच्याबद्दल" },
        "footerTerms": { en: "Terms & Conditions", hi: "नियम और शर्तें", mr: "अटी आणि शर्ती" },
        "footerPrivacy": { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण" },
        "footerRefund": { en: "Refund Policy", hi: "रिफंड नीति", mr: "परतावा धोरण" },
        "footerDisclaimer": { en: "Disclaimer", hi: "अस्वीकरण", mr: "अस्वीकरण" },
        "footerContact": { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा" }
    };

    const fruitDict = {
        "mango": { en: "Mango", hi: "आम", mr: "आंबा" },
        "banana": { en: "Banana", hi: "केला", mr: "केळे" },
        "apple": { en: "Apple", hi: "सेब", mr: "सफरचंद" },
        "orange": { en: "Orange", hi: "संतरा", mr: "संत्री" },
        "grapes": { en: "Grapes", hi: "अंगूर", mr: "द्राक्षे" },
        "papaya": { en: "Papaya", hi: "पपीता", mr: "पपई" },
        "guava": { en: "Guava", hi: "अमरूद", mr: "पेरू" },
        "pineapple": { en: "Pineapple", hi: "अनानास", mr: "अननस" },
        "pomegranate": { en: "Pomegranate", hi: "अनार", mr: "डाळिंब" },
        "watermelon": { en: "Watermelon", hi: "तरबूज", mr: "कलिंगड" },
        "muskmelon": { en: "Muskmelon", hi: "खरबूजा", mr: "खरबूज" },
        "chikoo": { en: "Chikoo", hi: "चीकू", mr: "चिकू" },
        "custard apple": { en: "Custard Apple", hi: "सीताफल", mr: "सीताफळ" },
        "litchi": { en: "Litchi", hi: "लीची", mr: "लीची" },
        "jackfruit": { en: "Jackfruit", hi: "कटहल", mr: "फणस" },
        "pear": { en: "Pear", hi: "नाशपाती", mr: "पेअर" },
        "plum": { en: "Plum", hi: "आलूबुखारा", mr: "प्लम" },
        "peach": { en: "Peach", hi: "आड़ू", mr: "पीच" },
        "apricot": { en: "Apricot", hi: "खुबानी", mr: "जर्दाळू" },
        "kiwi": { en: "Kiwi", hi: "कीवी", mr: "कीवी" },
        "fig": { en: "Fig", hi: "अंजीर", mr: "अंजीर" },
        "dates": { en: "Dates", hi: "खजूर", mr: "खजूर" },
        "coconut": { en: "Coconut", hi: "नारियल", mr: "नारळ" },
        "jamun": { en: "Jamun", hi: "जामुन", mr: "जांभूळ" },
        "amla": { en: "Amla", hi: "आंवला", mr: "आवळा" },
        "star fruit": { en: "Star Fruit", hi: "कमरख", mr: "स्टार फ्रूट" },
        "dragon fruit": { en: "Dragon Fruit", hi: "ड्रैगन फ्रूट", mr: "ड्रॅगन फ्रूट" },
        "mulberry": { en: "Mulberry", hi: "शहतूत", mr: "तुती" },
        "wood apple": { en: "Wood Apple", hi: "बेल", mr: "कवठ" },
        "tamarind": { en: "Tamarind", hi: "इमली", mr: "चिंच" }
    };

    const fruits = Object.keys(fruitDict);
    const PAGE_SIZE = 15;
    const totalPages = Math.ceil(fruits.length / PAGE_SIZE);
    let currentPage = 0;

    // DOM Elements
    const grid = document.getElementById("fruitGrid");
    const popup = document.getElementById("popup");
    const popupImg = document.getElementById("popupImg");
    const popupName = document.getElementById("popupName");
    const popupSubLangs = document.getElementById("popupSubLangs");
    const closeBtn = document.getElementById("closeBtn");
    const nextBtn = document.getElementById("nextBtn");
    const pageIndicator = document.getElementById("pageIndicator");
    const langButtons = document.querySelectorAll(".lang-btn");
    const guidesBtnNav = document.getElementById("guidesBtnNav");

    // On-demand audio cache
    const soundCache = {};
    let activeAudio = null;

    function getImgSrc(name) {
        return `images/fruits/${encodeURIComponent(name)}.webp`;
    }

    function playFruitAudio(name) {
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
        const cacheKey = `${currentLang}_${name}`;
        if (!soundCache[cacheKey]) {
            soundCache[cacheKey] = new Audio(`sounds/${currentLang}/fruits/${encodeURIComponent(name)}.mp3`);
        }
        activeAudio = soundCache[cacheKey];
        activeAudio.currentTime = 0;
        activeAudio.play().catch(() => {});
    }

    function updatePaginationLabels() {
        const startNum = currentPage * PAGE_SIZE + 1;
        const endNum = Math.min((currentPage + 1) * PAGE_SIZE, fruits.length);

        if (pageIndicator) {
            if (currentLang === "hi") {
                pageIndicator.textContent = `पेज ${currentPage + 1} / ${totalPages} (${startNum}–${endNum})`;
            } else if (currentLang === "mr") {
                pageIndicator.textContent = `पान ${currentPage + 1} / ${totalPages} (${startNum}–${endNum})`;
            } else {
                pageIndicator.textContent = `Page ${currentPage + 1} of ${totalPages} (${startNum}–${endNum})`;
            }
        }

        if (nextBtn) {
            const isLast = currentPage >= totalPages - 1;
            if (currentLang === "hi") {
                nextBtn.textContent = isLast ? "⬅ पहले 15 फल देखें" : "➡ अगले 15 फल देखें";
            } else if (currentLang === "mr") {
                nextBtn.textContent = isLast ? "⬅ पहिली 15 फळे पहा" : "➡ पुढील 15 फळे पहा";
            } else {
                nextBtn.textContent = isLast ? "⬅ Back to First 15 Fruits" : "➡ Next 15 Fruits";
            }
        }
    }

    function loadPage(shouldScroll = false) {
        if (!grid) return;
        grid.innerHTML = "";

        const start = currentPage * PAGE_SIZE;
        const end = start + PAGE_SIZE;

        fruits.slice(start, end).forEach((name) => {
            const card = document.createElement("div");
            card.className = "card";
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");

            const translatedName = fruitDict[name][currentLang];
            card.setAttribute("aria-label", `${translatedName} flashcard`);

            card.innerHTML = `
                <img src="${getImgSrc(name)}" alt="${translatedName}" loading="lazy">
                <p>${translatedName}</p>
            `;

            card.addEventListener("click", () => showFruit(name));
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    showFruit(name);
                }
            });
            grid.appendChild(card);
        });

        updatePaginationLabels();

        if (shouldScroll) {
            window.scrollTo({ top: Math.max(0, grid.offsetTop - 60), behavior: "smooth" });
        }
    }

    function applyLanguage(lang) {
        currentLang = ["en", "hi", "mr"].includes(lang) ? lang : "en";
        try {
            sessionStorage.setItem("fruitsPageLang", currentLang);
        } catch (e) {
            // Ignore storage errors in private browsing
        }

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

        loadPage(false);
    }

    function showFruit(name) {
        const entry = fruitDict[name];
        if (!entry) return;

        if (popupImg) {
            popupImg.src = getImgSrc(name);
            popupImg.alt = entry[currentLang];
        }
        if (popupName) popupName.textContent = entry[currentLang];

        if (popupSubLangs) {
            const others = [];
            if (currentLang !== "en") others.push(`English: ${entry.en}`);
            if (currentLang !== "hi") others.push(`हिंदी: ${entry.hi}`);
            if (currentLang !== "mr") others.push(`मराठी: ${entry.mr}`);
            popupSubLangs.textContent = others.join(" • ");
        }

        if (popup) {
            popup.classList.remove("hidden");
        }

        playFruitAudio(name);

        if (typeof confetti === "function") {
            confetti({ particleCount: 90, spread: 90, origin: { y: 0.6 }, disableForReducedMotion: true });
        }
    }

    function closePopup() {
        if (popup) popup.classList.add("hidden");
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
    }

    // Event Bindings
    langButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (btn.dataset.lang !== currentLang) {
                applyLanguage(btn.dataset.lang);
            }
        });
    });

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            currentPage = currentPage + 1 >= totalPages ? 0 : currentPage + 1;
            loadPage(true);
        });
    }

    if (popup) popup.addEventListener("click", closePopup);
    if (closeBtn) {
        closeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            closePopup();
        });
    }

    const popupContent = document.querySelector(".popup-content");
    if (popupContent) {
        popupContent.addEventListener("click", (e) => {
            closePopup();
            e.stopPropagation();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && popup && !popup.classList.contains("hidden")) {
            closePopup();
        }
    });

    const cleanupSession = () => {
        try {
            sessionStorage.removeItem("fruitsPageLang");
        } catch (e) {}
    };
    document.getElementById("backBtn")?.addEventListener("click", cleanupSession);
    document.getElementById("homeBtnNav")?.addEventListener("click", cleanupSession);
    document.getElementById("learningHubNav")?.addEventListener("click", cleanupSession);
    document.getElementById("hubBtnNav")?.addEventListener("click", cleanupSession);

    // Initialize
    applyLanguage(currentLang);
});
