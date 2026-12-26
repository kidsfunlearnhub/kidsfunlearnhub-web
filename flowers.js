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
        currentLang = sessionStorage.getItem("flowersPageLang") || globalLang;
    } catch (e) {
        currentLang = globalLang;
    }
    if (!["en", "hi", "mr"].includes(currentLang)) currentLang = "en";

    const uiDictionary = {
        "page-title": { en: "🌹 Learn Flowers", hi: "🌹 फूलों के नाम सीखें", mr: "🌹 फुलांची नावे शिका" },
        "page-subtitle": {
            en: "Tap any flower card to zoom in and hear its name in English, Hindi, or Marathi",
            hi: "किसी भी फूल पर टैप करें—बड़ी तस्वीर देखें और सही उच्चारण सुनें",
            mr: "कोणत्याही फुलावर टॅप करा—मोठे चित्र पहा आणि अचूक उच्चार ऐका"
        },
        "homeBtnNav": { en: "🏠 Home", hi: "🏠 होम", mr: "🏠 मुख्यपृष्ठ" },
        "learningHubNav": { en: "📚 Learning Hub", hi: "📚 लर्निंग हब", mr: "📚 लर्निंग हब" },
        "hubBtnNav": { en: "🎮 Activity Hub", hi: "🎮 एक्टिविटी हब", mr: "🎮 ॲक्टिव्हिटी हब" },
        "guidesBtnNav": { en: "📖 Parents Guides", hi: "📖 पेरेंट्स गाइड्स", mr: "📖 पालक मार्गदर्शक" },
        "parentCornerBtn": { en: "👨‍👩‍👧 Parents Corner", hi: "👨‍👩‍👧 पेरेंट्स कॉर्नर", mr: "👨‍👩‍👧 पालक कोपरा" },
        "backBtn": { en: "⬅ Back", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "activitiesBtn": { en: "🎮 Flower Activities", hi: "🎮 फूल गतिविधियां", mr: "🎮 फुले खेळ" },
        "findFlowerBtn": { en: "🔍 Find The Flower", hi: "🔍 फूल खोजें", mr: "🔍 फूल शोधा" },
        "closeHint": { en: "Tap anywhere to close", hi: "बंद करने के लिए कहीं भी टैप करें", mr: "बंद करण्यासाठी कुठेही टॅप करा" },
        "footerAbout": { en: "About Us", hi: "हमारे बारे में", mr: "आमच्याबद्दल" },
        "footerTerms": { en: "Terms & Conditions", hi: "नियम और शर्तें", mr: "अटी आणि शर्ती" },
        "footerPrivacy": { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण" },
        "footerRefund": { en: "Refund Policy", hi: "रिफंड नीति", mr: "परतावा धोरण" },
        "footerDisclaimer": { en: "Disclaimer", hi: "अस्वीकरण", mr: "अस्वीकरण" },
        "footerContact": { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा" }
    };

    const flowerDict = {
        rose: { en: "Rose", hi: "गुलाब", mr: "गुलाब" },
        tulip: { en: "Tulip", hi: "ट्यूलिप", mr: "ट्यूलिप" },
        sunflower: { en: "Sunflower", hi: "सूरजमुखी", mr: "सूर्यफूल" },
        lotus: { en: "Lotus", hi: "कमल", mr: "कमळ" },
        daisy: { en: "Daisy", hi: "गुलबहार", mr: "डेझी" },
        lily: { en: "Lily", hi: "कुमुदिनी", mr: "लिली" },
        orchid: { en: "Orchid", hi: "ऑर्किड", mr: "ऑर्किड" },
        marigold: { en: "Marigold", hi: "गेंदा", mr: "झेंडू" },
        jasmine: { en: "Jasmine", hi: "चमेली", mr: "मोगरा" },
        hibiscus: { en: "Hibiscus", hi: "गुड़हल", mr: "जास्वंद" },
        lavender: { en: "Lavender", hi: "लैवेंडर", mr: "लॅव्हेंडर" },
        peony: { en: "Peony", hi: "पियोनी", mr: "पिओनी" },
        daffodil: { en: "Daffodil", hi: "डैफोडिल", mr: "डॅफोडिल" },
        cherryblossom: { en: "Cherry Blossom", hi: "चेरी ब्लॉसम", mr: "चेरी ब्लॉसम" },
        poppy: { en: "Poppy", hi: "खसखस", mr: "खसखस फूल" },
        magnolia: { en: "Magnolia", hi: "चंपा", mr: "मॅग्नोलिया" },
        bluebell: { en: "Bluebell", hi: "ब्लूबेल", mr: "ब्लूबेल" },
        gardenia: { en: "Gardenia", hi: "गार्डेनिया", mr: "गार्डेनिया" },
        carnation: { en: "Carnation", hi: "कार्नेशन", mr: "कार्नेशन" },
        iris: { en: "Iris", hi: "आइरिस", mr: "आयरिस" },
        zinnia: { en: "Zinnia", hi: "ज़िनिया", mr: "झिनिया" },
        begonia: { en: "Begonia", hi: "बेगोनिया", mr: "बेगोनिया" },
        camellia: { en: "Camellia", hi: "कैमेलिया", mr: "कॅमेलिया" },
        petunia: { en: "Petunia", hi: "पेटूनिया", mr: "पिटुनिया" },
        azalea: { en: "Azalea", hi: "अज़ेलिया", mr: "अझेलिया" },
        geranium: { en: "Geranium", hi: "जेरेनियम", mr: "जेरेनियम" },
        snapdragon: { en: "Snapdragon", hi: "स्नैपड्रैगन", mr: "स्नॅपड्रॅगन" },
        cosmos: { en: "Cosmos", hi: "कॉसमॉस", mr: "कॉसमॉस" },
        anemone: { en: "Anemone", hi: "एनीमोन", mr: "अॅनिमोन" },
        buttercup: { en: "Buttercup", hi: "बटरकप", mr: "बटरकप" }
    };

    const flowers = Object.keys(flowerDict);
    const PAGE_SIZE = 15;
    const totalPages = Math.ceil(flowers.length / PAGE_SIZE);
    let currentPage = 0;

    // DOM Elements
    const grid = document.getElementById("flowerGrid");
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
        return `images/flowers/${encodeURIComponent(name)}.webp`;
    }

    function playFlowerAudio(name) {
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
        const cacheKey = `${currentLang}_${name}`;
        if (!soundCache[cacheKey]) {
            soundCache[cacheKey] = new Audio(`sounds/${currentLang}/flowers/${encodeURIComponent(name)}.mp3`);
        }
        activeAudio = soundCache[cacheKey];
        activeAudio.currentTime = 0;
        activeAudio.play().catch(() => {});
    }

    function updatePaginationLabels() {
        const startNum = currentPage * PAGE_SIZE + 1;
        const endNum = Math.min((currentPage + 1) * PAGE_SIZE, flowers.length);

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
                nextBtn.textContent = isLast ? "⬅ पहले 15 फूल देखें" : "➡ अगले 15 फूल देखें";
            } else if (currentLang === "mr") {
                nextBtn.textContent = isLast ? "⬅ पहिली 15 फुले पहा" : "➡ पुढील 15 फुले पहा";
            } else {
                nextBtn.textContent = isLast ? "⬅ Back to First 15 Flowers" : "➡ Next 15 Flowers";
            }
        }
    }

    function loadPage(shouldScroll = false) {
        if (!grid) return;
        grid.innerHTML = "";

        const start = currentPage * PAGE_SIZE;
        const end = start + PAGE_SIZE;

        flowers.slice(start, end).forEach((name) => {
            const card = document.createElement("div");
            card.className = "card";
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");

            const translatedName = flowerDict[name][currentLang];
            card.setAttribute("aria-label", `${translatedName} flashcard`);

            card.innerHTML = `
                <img src="${getImgSrc(name)}" alt="${translatedName}" loading="lazy">
                <p>${translatedName}</p>
            `;

            card.addEventListener("click", () => showFlower(name));
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    showFlower(name);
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
            sessionStorage.setItem("flowersPageLang", currentLang);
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

    function showFlower(name) {
        const entry = flowerDict[name];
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

        playFlowerAudio(name);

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
            sessionStorage.removeItem("flowersPageLang");
        } catch (e) {}
    };
    document.getElementById("backBtn")?.addEventListener("click", cleanupSession);
    document.getElementById("homeBtnNav")?.addEventListener("click", cleanupSession);
    document.getElementById("learningHubNav")?.addEventListener("click", cleanupSession);
    document.getElementById("hubBtnNav")?.addEventListener("click", cleanupSession);

    // Initialize
    applyLanguage(currentLang);
});
