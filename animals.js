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
        currentLang = sessionStorage.getItem("animalsPageLang") || globalLang;
    } catch (e) {
        currentLang = globalLang;
    }
    if (!["en", "hi", "mr"].includes(currentLang)) currentLang = "en";

    const uiDictionary = {
        "page-title": { en: "🐾 Learn Animals", hi: "🐾 जानवरों के नाम सीखें", mr: "🐾 प्राण्यांची नावे शिका" },
        "page-subtitle": {
            en: "Tap any animal card to zoom in and hear its name in English, Hindi, or Marathi",
            hi: "किसी भी जानवर पर टैप करें—बड़ी तस्वीर देखें और सही उच्चारण सुनें",
            mr: "कोणत्याही प्राण्यावर टॅप करा—मोठे चित्र पहा आणि अचूक उच्चार ऐका"
        },
        "homeBtnNav": { en: "🏠 Home", hi: "🏠 होम", mr: "🏠 मुख्यपृष्ठ" },
        "learningHubNav": { en: "📚 Learning Hub", hi: "📚 लर्निंग हब", mr: "📚 लर्निंग हब" },
        "hubBtnNav": { en: "🎮 Activity Hub", hi: "🎮 एक्टिविटी हब", mr: "🎮 ॲक्टिव्हिटी हब" },
        "guidesBtnNav": { en: "📖 Parents Guides", hi: "📖 पेरेंट्स गाइड्स", mr: "📖 पालक मार्गदर्शक" },
        "parentCornerBtn": { en: "👨‍👩‍👧 Parents Corner", hi: "👨‍👩‍👧 पेरेंट्स कॉर्नर", mr: "👨‍👩‍👧 पालक कोपरा" },
        "backBtn": { en: "⬅ Back", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "activitiesBtn": { en: "🎮 Animal Activities", hi: "🎮 जानवर गतिविधियां", mr: "🎮 प्राणी खेळ" },
        "findAnimalBtn": { en: "🔍 Find The Animal", hi: "🔍 जानवर खोजें", mr: "🔍 प्राणी शोधा" },
        "closeHint": { en: "Tap anywhere to close", hi: "बंद करने के लिए कहीं भी टैप करें", mr: "बंद करण्यासाठी कुठेही टॅप करा" },
        "footerAbout": { en: "About Us", hi: "हमारे बारे में", mr: "आमच्याबद्दल" },
        "footerTerms": { en: "Terms & Conditions", hi: "नियम और शर्तें", mr: "अटी आणि शर्ती" },
        "footerPrivacy": { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण" },
        "footerRefund": { en: "Refund Policy", hi: "रिफंड नीति", mr: "परतावा धोरण" },
        "footerDisclaimer": { en: "Disclaimer", hi: "अस्वीकरण", mr: "अस्वीकरण" },
        "footerContact": { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा" }
    };

    const animalDict = {
        dog: { en: "Dog", hi: "कुत्ता", mr: "कुत्रा" },
        cat: { en: "Cat", hi: "बिल्ली", mr: "मांजर" },
        lion: { en: "Lion", hi: "शेर", mr: "सिंह" },
        tiger: { en: "Tiger", hi: "बाघ", mr: "वाघ" },
        elephant: { en: "Elephant", hi: "हाथी", mr: "हत्ती" },
        monkey: { en: "Monkey", hi: "बंदर", mr: "माकड" },
        cow: { en: "Cow", hi: "गाय", mr: "गाय" },
        horse: { en: "Horse", hi: "घोड़ा", mr: "घोडा" },
        goat: { en: "Goat", hi: "बकरी", mr: "शेळी" },
        bear: { en: "Bear", hi: "भालू", mr: "अस्वल" },
        zebra: { en: "Zebra", hi: "ज़ेबरा", mr: "झेब्रा" },
        giraffe: { en: "Giraffe", hi: "जिराफ़", mr: "जिराफ" },
        rabbit: { en: "Rabbit", hi: "खरगोश", mr: "ससा" },
        fox: { en: "Fox", hi: "लोमड़ी", mr: "कोल्हा" },
        deer: { en: "Deer", hi: "हिरण", mr: "हरीण" },
        camel: { en: "Camel", hi: "ऊंट", mr: "उंट" },
        wolf: { en: "Wolf", hi: "भेड़िया", mr: "लांडगा" },
        kangaroo: { en: "Kangaroo", hi: "कंगारू", mr: "कांगारू" },
        panda: { en: "Panda", hi: "पांडा", mr: "पांडा" },
        rhino: { en: "Rhino", hi: "गैंडा", mr: "गेंडा" },
        hippo: { en: "Hippo", hi: "दरियाई घोड़ा", mr: "पाणघोडा" },
        cheetah: { en: "Cheetah", hi: "चीता", mr: "चित्ता" },
        buffalo: { en: "Buffalo", hi: "भैंस", mr: "म्हैस" },
        donkey: { en: "Donkey", hi: "गधा", mr: "गाढव" },
        pig: { en: "Pig", hi: "सूअर", mr: "डुक्कर" },
        sheep: { en: "Sheep", hi: "भेड़", mr: "मेंढी" },
        yak: { en: "Yak", hi: "याक", mr: "याक" },
        otter: { en: "Otter", hi: "ऊदबिलाव", mr: "पाणमांजर" },
        squirrel: { en: "Squirrel", hi: "गिलहरी", mr: "खारूताई" },
        leopard: { en: "Leopard", hi: "तेंदुआ", mr: "बिबट्या" }
    };

    const animals = Object.keys(animalDict);
    const PAGE_SIZE = 15;
    const totalPages = Math.ceil(animals.length / PAGE_SIZE);
    let currentPage = 0;

    // DOM Elements
    const grid = document.getElementById("animalGrid");
    const popup = document.getElementById("popup");
    const popupImg = document.getElementById("popupImg");
    const popupName = document.getElementById("popupName");
    const popupSubLangs = document.getElementById("popupSubLangs");
    const closeBtn = document.getElementById("closeBtn");
    const nextBtn = document.getElementById("nextBtn");
    const pageIndicator = document.getElementById("pageIndicator");
    const langButtons = document.querySelectorAll(".lang-btn");
    const guidesBtnNav = document.getElementById("guidesBtnNav");

    // On-demand sound cache (avoids 30 upfront MP3 downloads)
    const soundCache = {};
    let activeAudio = null;

    function playAnimalAudio(name) {
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
        const cacheKey = `${currentLang}_${name}`;
        if (!soundCache[cacheKey]) {
            soundCache[cacheKey] = new Audio(`sounds/${currentLang}/animals/${name}.mp3`);
        }
        activeAudio = soundCache[cacheKey];
        activeAudio.currentTime = 0;
        activeAudio.play().catch(() => {});
    }

    function updatePaginationLabels() {
        const startNum = currentPage * PAGE_SIZE + 1;
        const endNum = Math.min((currentPage + 1) * PAGE_SIZE, animals.length);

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
                nextBtn.textContent = isLast ? "⬅ पहले 15 जानवर देखें" : "➡ अगले 15 जानवर देखें";
            } else if (currentLang === "mr") {
                nextBtn.textContent = isLast ? "⬅ पहिले 15 प्राणी पहा" : "➡ पुढील 15 प्राणी पहा";
            } else {
                nextBtn.textContent = isLast ? "⬅ Back to First 15 Animals" : "➡ Next 15 Animals";
            }
        }
    }

    function loadPage(shouldScroll = false) {
        if (!grid) return;
        grid.innerHTML = "";

        const start = currentPage * PAGE_SIZE;
        const end = start + PAGE_SIZE;

        animals.slice(start, end).forEach((name) => {
            const card = document.createElement("div");
            card.className = "card";
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");

            const translatedName = animalDict[name][currentLang];
            card.setAttribute("aria-label", `${translatedName} flashcard`);

            card.innerHTML = `
                <img src="images/animals/${name}.webp" alt="${translatedName}" loading="lazy">
                <p>${translatedName}</p>
            `;

            card.addEventListener("click", () => showAnimal(name));
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    showAnimal(name);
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
            sessionStorage.setItem("animalsPageLang", currentLang);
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

    function showAnimal(name) {
        const entry = animalDict[name];
        if (!entry) return;

        if (popupImg) {
            popupImg.src = `images/animals/${name}.webp`;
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

        playAnimalAudio(name);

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
            sessionStorage.removeItem("animalsPageLang");
        } catch (e) {}
    };
    document.getElementById("backBtn")?.addEventListener("click", cleanupSession);
    document.getElementById("homeBtnNav")?.addEventListener("click", cleanupSession);
    document.getElementById("learningHubNav")?.addEventListener("click", cleanupSession);
    document.getElementById("hubBtnNav")?.addEventListener("click", cleanupSession);

    // Initialize
    applyLanguage(currentLang);
});
