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
        currentLang = sessionStorage.getItem("birdsPageLang") || globalLang;
    } catch (e) {
        currentLang = globalLang;
    }
    if (!["en", "hi", "mr"].includes(currentLang)) currentLang = "en";

    const uiDictionary = {
        "page-title": { en: "🦚 Learn Birds", hi: "🦚 पक्षियों के नाम सीखें", mr: "🦚 पक्ष्यांची नावे शिका" },
        "page-subtitle": {
            en: "Tap any bird card to zoom in and hear its name in English, Hindi, or Marathi",
            hi: "किसी भी पक्षी पर टैप करें—बड़ी तस्वीर देखें और सही उच्चारण सुनें",
            mr: "कोणत्याही पक्ष्यावर टॅप करा—मोठे चित्र पहा आणि अचूक उच्चार ऐका"
        },
        "homeBtnNav": { en: "🏠 Home", hi: "🏠 होम", mr: "🏠 मुख्यपृष्ठ" },
        "learningHubNav": { en: "📚 Learning Hub", hi: "📚 लर्निंग हब", mr: "📚 लर्निंग हब" },
        "hubBtnNav": { en: "🎮 Activity Hub", hi: "🎮 एक्टिविटी हब", mr: "🎮 ॲक्टिव्हिटी हब" },
        "guidesBtnNav": { en: "📖 Parents Guides", hi: "📖 पेरेंट्स गाइड्स", mr: "📖 पालक मार्गदर्शक" },
        "parentCornerBtn": { en: "👨‍👩‍👧 Parents Corner", hi: "👨‍👩‍👧 पेरेंट्स कॉर्नर", mr: "👨‍👩‍👧 पालक कोपरा" },
        "backBtn": { en: "⬅ Back", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "activitiesBtn": { en: "🎮 Bird Activities", hi: "🎮 पक्षी गतिविधियां", mr: "🎮 पक्षी खेळ" },
        "findBirdBtn": { en: "🔍 Find The Bird", hi: "🔍 पक्षी खोजें", mr: "🔍 पक्षी शोधा" },
        "closeHint": { en: "Tap anywhere to close", hi: "बंद करने के लिए कहीं भी टैप करें", mr: "बंद करण्यासाठी कुठेही टॅप करा" },
        "footerAbout": { en: "About Us", hi: "हमारे बारे में", mr: "आमच्याबद्दल" },
        "footerTerms": { en: "Terms & Conditions", hi: "नियम और शर्तें", mr: "अटी आणि शर्ती" },
        "footerPrivacy": { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण" },
        "footerRefund": { en: "Refund Policy", hi: "रिफंड नीति", mr: "परतावा धोरण" },
        "footerDisclaimer": { en: "Disclaimer", hi: "अस्वीकरण", mr: "अस्वीकरण" },
        "footerContact": { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा" }
    };

    const birdDict = {
        peacock: { en: "Peacock", hi: "मोर", mr: "मोर" },
        sparrow: { en: "Sparrow", hi: "गौरैया", mr: "चिमणी" },
        crow: { en: "Crow", hi: "कौवा", mr: "कावळा" },
        parrot: { en: "Parrot", hi: "तोता", mr: "पोपट" },
        pigeon: { en: "Pigeon", hi: "कबूतर", mr: "कबूतर" },
        myna: { en: "Myna", hi: "मैना", mr: "मैना" },
        kingfisher: { en: "Kingfisher", hi: "किंगफिशर", mr: "खंड्या" },
        bulbul: { en: "Bulbul", hi: "बुलबुल", mr: "बुलबुल" },
        koel: { en: "Koel", hi: "कोयल", mr: "कोकिळा" },
        eagle: { en: "Eagle", hi: "गरुड़", mr: "गरुड" },
        owl: { en: "Owl", hi: "उल्लू", mr: "घुबड" },
        vulture: { en: "Vulture", hi: "गिद्ध", mr: "गिधाड" },
        crane: { en: "Crane", hi: "सारस", mr: "क्रौंच" },
        heron: { en: "Heron", hi: "बगुला", mr: "बगळा" },
        stork: { en: "Stork", hi: "स्टॉर्क", mr: "करकोचा" },
        duck: { en: "Duck", hi: "बत्तख", mr: "बदक" },
        goose: { en: "Goose", hi: "हंस", mr: "हंस" },
        quail: { en: "Quail", hi: "बटेर", mr: "लावा" },
        lapwing: { en: "Lapwing", hi: "टिटहरी", mr: "टिटवी" },
        woodpecker: { en: "Woodpecker", hi: "कठफोड़वा", mr: "सुतारपक्षी" },
        sunbird: { en: "Sunbird", hi: "शकरखोरा", mr: "शिंजीर" },
        hornbill: { en: "Hornbill", hi: "धनेश", mr: "धनेश" },
        kite: { en: "Kite", hi: "चील", mr: "घार" },
        falcon: { en: "Falcon", hi: "बाज", mr: "ससाणा" },
        weaverbird: { en: "Weaverbird", hi: "बया", mr: "सुगरण" },
        drongo: { en: "Drongo", hi: "भुजंगा", mr: "कोतवाल" },
        barbet: { en: "Barbet", hi: "बसंत बौरी", mr: "तांबट" },
        roller: { en: "Roller", hi: "नीलकंठ", mr: "नीलकंठ" },
        flamingo: { en: "Flamingo", hi: "राजहंस", mr: "रोहित पक्षी" },
        ibis: { en: "Ibis", hi: "इबिस", mr: "शराटी" }
    };

    const birds = Object.keys(birdDict);
    const PAGE_SIZE = 15;
    const totalPages = Math.ceil(birds.length / PAGE_SIZE);
    let currentPage = 0;

    // DOM Elements
    const grid = document.getElementById("birdGrid");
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
        return `images/birds/${encodeURIComponent(name)}.webp`;
    }

    function playBirdAudio(name) {
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
        const cacheKey = `${currentLang}_${name}`;
        if (!soundCache[cacheKey]) {
            soundCache[cacheKey] = new Audio(`sounds/${currentLang}/birds/${encodeURIComponent(name)}.mp3`);
        }
        activeAudio = soundCache[cacheKey];
        activeAudio.currentTime = 0;
        activeAudio.play().catch(() => {});
    }

    function updatePaginationLabels() {
        const startNum = currentPage * PAGE_SIZE + 1;
        const endNum = Math.min((currentPage + 1) * PAGE_SIZE, birds.length);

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
                nextBtn.textContent = isLast ? "⬅ पहले 15 पक्षी देखें" : "➡ अगले 15 पक्षी देखें";
            } else if (currentLang === "mr") {
                nextBtn.textContent = isLast ? "⬅ पहिले 15 पक्षी पहा" : "➡ पुढील 15 पक्षी पहा";
            } else {
                nextBtn.textContent = isLast ? "⬅ Back to First 15 Birds" : "➡ Next 15 Birds";
            }
        }
    }

    function loadPage(shouldScroll = false) {
        if (!grid) return;
        grid.innerHTML = "";

        const start = currentPage * PAGE_SIZE;
        const end = start + PAGE_SIZE;

        birds.slice(start, end).forEach((name) => {
            const card = document.createElement("div");
            card.className = "card";
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");

            const translatedName = birdDict[name][currentLang];
            card.setAttribute("aria-label", `${translatedName} flashcard`);

            card.innerHTML = `
                <img src="${getImgSrc(name)}" alt="${translatedName}" loading="lazy">
                <p>${translatedName}</p>
            `;

            card.addEventListener("click", () => showBird(name));
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    showBird(name);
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
            sessionStorage.setItem("birdsPageLang", currentLang);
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

    function showBird(name) {
        const entry = birdDict[name];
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

        playBirdAudio(name);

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
            sessionStorage.removeItem("birdsPageLang");
        } catch (e) {}
    };
    document.getElementById("backBtn")?.addEventListener("click", cleanupSession);
    document.getElementById("homeBtnNav")?.addEventListener("click", cleanupSession);
    document.getElementById("learningHubNav")?.addEventListener("click", cleanupSession);
    document.getElementById("hubBtnNav")?.addEventListener("click", cleanupSession);

    // Initialize
    applyLanguage(currentLang);
});
