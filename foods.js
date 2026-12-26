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
        currentLang = sessionStorage.getItem("foodsPageLang") || globalLang;
    } catch (e) {
        currentLang = globalLang;
    }
    if (!["en", "hi", "mr"].includes(currentLang)) currentLang = "en";

    const uiDictionary = {
        "page-title": { en: "🍛 Learn Foods", hi: "🍛 भोजन के नाम सीखें", mr: "🍛 पदार्थांची नावे शिका" },
        "page-subtitle": {
            en: "Tap any food card to zoom in and hear its name in English, Hindi, or Marathi",
            hi: "किसी भी भोजन पर टैप करें—बड़ी तस्वीर देखें और सही उच्चारण सुनें",
            mr: "कोणत्याही पदार्थावर टॅप करा—मोठे चित्र पहा आणि अचूक उच्चार ऐका"
        },
        "homeBtnNav": { en: "🏠 Home", hi: "🏠 होम", mr: "🏠 मुख्यपृष्ठ" },
        "learningHubNav": { en: "📚 Learning Hub", hi: "📚 लर्निंग हब", mr: "📚 लर्निंग हब" },
        "hubBtnNav": { en: "🎮 Activity Hub", hi: "🎮 एक्टिविटी हब", mr: "🎮 ॲक्टिव्हिटी हब" },
        "guidesBtnNav": { en: "📖 Parents Guides", hi: "📖 पेरेंट्स गाइड्स", mr: "📖 पालक मार्गदर्शक" },
        "parentCornerBtn": { en: "👨‍👩‍👧 Parents Corner", hi: "👨‍👩‍👧 पेरेंट्स कॉर्नर", mr: "👨‍👩‍👧 पालक कोपरा" },
        "backBtn": { en: "⬅ Back", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "activitiesBtn": { en: "🎮 Food Activities", hi: "🎮 भोजन गतिविधियां", mr: "🎮 अन्न खेळ" },
        "findFoodBtn": { en: "🔍 Find The Food", hi: "🔍 भोजन खोजें", mr: "🔍 पदार्थ शोधा" },
        "closeHint": { en: "Tap anywhere to close", hi: "बंद करने के लिए कहीं भी टैप करें", mr: "बंद करण्यासाठी कुठेही टॅप करा" },
        "footerAbout": { en: "About Us", hi: "हमारे बारे में", mr: "आमच्याबद्दल" },
        "footerTerms": { en: "Terms & Conditions", hi: "नियम और शर्तें", mr: "अटी आणि शर्ती" },
        "footerPrivacy": { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण" },
        "footerRefund": { en: "Refund Policy", hi: "रिफंड नीति", mr: "परतावा धोरण" },
        "footerDisclaimer": { en: "Disclaimer", hi: "अस्वीकरण", mr: "अस्वीकरण" },
        "footerContact": { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा" }
    };

    const foodDict = {
        idli: { en: "Idli", hi: "इडली", mr: "इडली" },
        dosa: { en: "Dosa", hi: "डोसा", mr: "डोसा" },
        vada: { en: "Vada", hi: "वड़ा", mr: "वडा" },
        sambar: { en: "Sambar", hi: "सांभर", mr: "सांबार" },
        poha: { en: "Poha", hi: "पोहा", mr: "पोहे" },
        upma: { en: "Upma", hi: "उपमा", mr: "उपमा" },
        paratha: { en: "Paratha", hi: "पराठा", mr: "पराठा" },
        puri: { en: "Puri", hi: "पूरी", mr: "पुरी" },
        chapati: { en: "Chapati", hi: "चपाती", mr: "चपाती" },
        dal: { en: "Dal", hi: "दाल", mr: "डाळ" },
        khichdi: { en: "Khichdi", hi: "खिचड़ी", mr: "खिचडी" },
        biryani: { en: "Biryani", hi: "बिरयानी", mr: "बिर्याणी" },
        pulao: { en: "Pulao", hi: "पुलाव", mr: "पुलाव" },
        paneer: { en: "Paneer", hi: "पनीर", mr: "पनीर" },
        rajma: { en: "Rajma", hi: "राजमा", mr: "राजमा" },
        chole: { en: "Chole", hi: "छोले", mr: "छोले" },
        bhindi: { en: "Bhindi", hi: "भिंडी", mr: "भेंडी" },
        aloo_gobi: { en: "Aloo Gobi", hi: "आलू गोभी", mr: "आलू गोबी" },
        pav_bhaji: { en: "Pav Bhaji", hi: "पाव भाजी", mr: "पाव भाजी" },
        vada_pav: { en: "Vada Pav", hi: "वड़ा पाव", mr: "वडा पाव" },
        dhokla: { en: "Dhokla", hi: "ढोकला", mr: "ढोकळा" },
        thepla: { en: "Thepla", hi: "थेपला", mr: "थेपला" },
        kachori: { en: "Kachori", hi: "कचौड़ी", mr: "कचोरी" },
        samosa: { en: "Samosa", hi: "समोसा", mr: "समोसा" },
        jalebi: { en: "Jalebi", hi: "जलेबी", mr: "जिलबी" },
        gulab_jamun: { en: "Gulab Jamun", hi: "गुलाब जामुन", mr: "गुलाब जामुन" },
        rasgulla: { en: "Rasgulla", hi: "रसगुल्ला", mr: "रसगुल्ला" },
        kheer: { en: "Kheer", hi: "खीर", mr: "खीर" },
        halwa: { en: "Halwa", hi: "हलवा", mr: "हलवा" },
        laddu: { en: "Laddu", hi: "लड्डू", mr: "लाडू" }
    };

    const foods = Object.keys(foodDict);
    const PAGE_SIZE = 15;
    const totalPages = Math.ceil(foods.length / PAGE_SIZE);
    let currentPage = 0;

    // DOM Elements
    const grid = document.getElementById("foodGrid");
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
        return `images/foods/${encodeURIComponent(name)}.webp`;
    }

    function playFoodAudio(name) {
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
        const cacheKey = `${currentLang}_${name}`;
        if (!soundCache[cacheKey]) {
            soundCache[cacheKey] = new Audio(`sounds/${currentLang}/foods/${encodeURIComponent(name)}.mp3`);
        }
        activeAudio = soundCache[cacheKey];
        activeAudio.currentTime = 0;
        activeAudio.play().catch(() => {});
    }

    function updatePaginationLabels() {
        const startNum = currentPage * PAGE_SIZE + 1;
        const endNum = Math.min((currentPage + 1) * PAGE_SIZE, foods.length);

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
                nextBtn.textContent = isLast ? "⬅ पहले 15 व्यंजन देखें" : "➡ अगले 15 व्यंजन देखें";
            } else if (currentLang === "mr") {
                nextBtn.textContent = isLast ? "⬅ पहिले 15 पदार्थ पहा" : "➡ पुढील 15 पदार्थ पहा";
            } else {
                nextBtn.textContent = isLast ? "⬅ Back to First 15 Foods" : "➡ Next 15 Foods";
            }
        }
    }

    function loadPage(shouldScroll = false) {
        if (!grid) return;
        grid.innerHTML = "";

        const start = currentPage * PAGE_SIZE;
        const end = start + PAGE_SIZE;

        foods.slice(start, end).forEach((name) => {
            const card = document.createElement("div");
            card.className = "card";
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");

            const translatedName = foodDict[name][currentLang];
            card.setAttribute("aria-label", `${translatedName} flashcard`);

            card.innerHTML = `
                <img src="${getImgSrc(name)}" alt="${translatedName}" loading="lazy">
                <p>${translatedName}</p>
            `;

            card.addEventListener("click", () => showFood(name));
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    showFood(name);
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
            sessionStorage.setItem("foodsPageLang", currentLang);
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

    function showFood(name) {
        const entry = foodDict[name];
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

        playFoodAudio(name);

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
            sessionStorage.removeItem("foodsPageLang");
        } catch (e) {}
    };
    document.getElementById("backBtn")?.addEventListener("click", cleanupSession);
    document.getElementById("homeBtnNav")?.addEventListener("click", cleanupSession);
    document.getElementById("learningHubNav")?.addEventListener("click", cleanupSession);
    document.getElementById("hubBtnNav")?.addEventListener("click", cleanupSession);

    // Initialize
    applyLanguage(currentLang);
});
