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
        currentLang = sessionStorage.getItem("insectsPageLang") || globalLang;
    } catch (e) {
        currentLang = globalLang;
    }
    if (!["en", "hi", "mr"].includes(currentLang)) currentLang = "en";

    const uiDictionary = {
        "page-title": { en: "🦋 Learn Insects", hi: "🦋 कीड़ों के नाम सीखें", mr: "🦋 कीटकांची नावे शिका" },
        "page-subtitle": {
            en: "Tap any insect card to zoom in and hear its name in English, Hindi, or Marathi",
            hi: "किसी भी कीड़े पर टैप करें—बड़ी तस्वीर देखें और सही उच्चारण सुनें",
            mr: "कोणत्याही कीटकावर टॅप करा—मोठे चित्र पहा आणि अचूक उच्चार ऐका"
        },
        "homeBtnNav": { en: "🏠 Home", hi: "🏠 होम", mr: "🏠 मुख्यपृष्ठ" },
        "learningHubNav": { en: "📚 Learning Hub", hi: "📚 लर्निंग हब", mr: "📚 लर्निंग हब" },
        "hubBtnNav": { en: "🎮 Activity Hub", hi: "🎮 एक्टिविटी हब", mr: "🎮 ॲक्टिव्हिटी हब" },
        "guidesBtnNav": { en: "📖 Parents Guides", hi: "📖 पेरेंट्स गाइड्स", mr: "📖 पालक मार्गदर्शक" },
        "parentCornerBtn": { en: "👨‍👩‍👧 Parents Corner", hi: "👨‍👩‍👧 पेरेंट्स कॉर्नर", mr: "👨‍👩‍👧 पालक कोपरा" },
        "backBtn": { en: "⬅ Back", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "activitiesBtn": { en: "🎮 Insect Activities", hi: "🎮 कीट गतिविधियां", mr: "🎮 कीटक खेळ" },
        "findInsectBtn": { en: "🔍 Find The Insect", hi: "🔍 कीड़ा खोजें", mr: "🔍 कीटक शोधा" },
        "closeHint": { en: "Tap anywhere to close", hi: "बंद करने के लिए कहीं भी टैप करें", mr: "बंद करण्यासाठी कुठेही टॅप करा" },
        "footerAbout": { en: "About Us", hi: "हमारे बारे में", mr: "आमच्याबद्दल" },
        "footerTerms": { en: "Terms & Conditions", hi: "नियम और शर्तें", mr: "अटी आणि शर्ती" },
        "footerPrivacy": { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण" },
        "footerRefund": { en: "Refund Policy", hi: "रिफंड नीति", mr: "परतावा धोरण" },
        "footerDisclaimer": { en: "Disclaimer", hi: "अस्वीकरण", mr: "अस्वीकरण" },
        "footerContact": { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा" }
    };

    const insectDict = {
        "ant": { en: "Ant", hi: "चींटी", mr: "मुंगी" },
        "bee": { en: "Bee", hi: "मधुमक्खी", mr: "मधमाशी" },
        "butterfly": { en: "Butterfly", hi: "तितली", mr: "फुलपाखरू" },
        "mosquito": { en: "Mosquito", hi: "मच्छर", mr: "डास" },
        "housefly": { en: "Housefly", hi: "मक्खी", mr: "माशी" },
        "dragonfly": { en: "Dragonfly", hi: "ड्रैगनफ्लाई", mr: "चतुर" },
        "grasshopper": { en: "Grasshopper", hi: "टिड्डा", mr: "नाकतोडा" },
        "cricket": { en: "Cricket", hi: "झींगुर", mr: "रातकिडा" },
        "ladybug": { en: "Ladybug", hi: "लेडीबग", mr: "सोनकिडा" },
        "termite": { en: "Termite", hi: "दीमक", mr: "वाळवी" },
        "beetle": { en: "Beetle", hi: "भृंग", mr: "भुंगा" },
        "moth": { en: "Moth", hi: "पतंगा", mr: "पतंग" },
        "firefly": { en: "Firefly", hi: "जुगनू", mr: "काजवा" },
        "wasp": { en: "Wasp", hi: "ततैया", mr: "गांधीलमाशी" },
        "hornet": { en: "Hornet", hi: "हॉर्नेट", mr: "मोठी गांधीलमाशी" },
        "weevil": { en: "Weevil", hi: "घुन", mr: "सोंड्या कीटक" },
        "aphid": { en: "Aphid", hi: "माहू", mr: "मावा" },
        "caterpillar": { en: "Caterpillar", hi: "इल्ली", mr: "सुरवंट" },
        "leafhopper": { en: "Leafhopper", hi: "फुदका", mr: "तुडतुडे" },
        "planthopper": { en: "Planthopper", hi: "प्लांटहॉपर", mr: "प्लांटहॉपर" },
        "mantis": { en: "Mantis", hi: "मैंटिस", mr: "मँटिस" },
        "stick insect": { en: "Stick Insect", hi: "लकड़ी कीड़ा", mr: "काडीकिडा" },
        "water strider": { en: "Water Strider", hi: "वाटर स्ट्राइडर", mr: "पाणकिडा" },
        "dung beetle": { en: "Dung Beetle", hi: "गोबरैला", mr: "शेणकिडा" },
        "carpenter ant": { en: "Carpenter Ant", hi: "बढ़ई चींटी", mr: "सुतार मुंगी" },
        "red ant": { en: "Red Ant", hi: "लाल चींटी", mr: "लाल मुंगी" },
        "silkworm": { en: "Silkworm", hi: "रेशम का कीड़ा", mr: "रेशीम कीटक" },
        "lacewing": { en: "Lacewing", hi: "लेसविंग", mr: "लेसविंग" },
        "bumblebee": { en: "Bumblebee", hi: "भौंरा", mr: "बंबलबी" },
        "fruit fly": { en: "Fruit Fly", hi: "फल मक्खी", mr: "फळमाशी" }
    };

    const insects = Object.keys(insectDict);
    const PAGE_SIZE = 15;
    const totalPages = Math.ceil(insects.length / PAGE_SIZE);
    let currentPage = 0;

    // DOM Elements
    const grid = document.getElementById("insectGrid");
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
        return `images/insects/${encodeURIComponent(name)}.webp`;
    }

    function playInsectAudio(name) {
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
        const cacheKey = `${currentLang}_${name}`;
        if (!soundCache[cacheKey]) {
            soundCache[cacheKey] = new Audio(`sounds/${currentLang}/insects/${encodeURIComponent(name)}.mp3`);
        }
        activeAudio = soundCache[cacheKey];
        activeAudio.currentTime = 0;
        activeAudio.play().catch(() => {});
    }

    function updatePaginationLabels() {
        const startNum = currentPage * PAGE_SIZE + 1;
        const endNum = Math.min((currentPage + 1) * PAGE_SIZE, insects.length);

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
                nextBtn.textContent = isLast ? "⬅ पहले 15 कीड़े देखें" : "➡ अगले 15 कीड़े देखें";
            } else if (currentLang === "mr") {
                nextBtn.textContent = isLast ? "⬅ पहिले 15 कीटक पहा" : "➡ पुढील 15 कीटक पहा";
            } else {
                nextBtn.textContent = isLast ? "⬅ Back to First 15 Insects" : "➡ Next 15 Insects";
            }
        }
    }

    function loadPage(shouldScroll = false) {
        if (!grid) return;
        grid.innerHTML = "";

        const start = currentPage * PAGE_SIZE;
        const end = start + PAGE_SIZE;

        insects.slice(start, end).forEach((name) => {
            const card = document.createElement("div");
            card.className = "card";
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");

            const translatedName = insectDict[name][currentLang];
            card.setAttribute("aria-label", `${translatedName} flashcard`);

            card.innerHTML = `
                <img src="${getImgSrc(name)}" alt="${translatedName}" loading="lazy">
                <p>${translatedName}</p>
            `;

            card.addEventListener("click", () => showInsect(name));
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    showInsect(name);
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
            sessionStorage.setItem("insectsPageLang", currentLang);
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

    function showInsect(name) {
        const entry = insectDict[name];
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

        playInsectAudio(name);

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
            sessionStorage.removeItem("insectsPageLang");
        } catch (e) {}
    };
    document.getElementById("backBtn")?.addEventListener("click", cleanupSession);
    document.getElementById("homeBtnNav")?.addEventListener("click", cleanupSession);
    document.getElementById("learningHubNav")?.addEventListener("click", cleanupSession);
    document.getElementById("hubBtnNav")?.addEventListener("click", cleanupSession);

    // Initialize
    applyLanguage(currentLang);
});
