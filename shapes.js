"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const BLANK_IMG = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

    let currentLang = "en";
    try {
        currentLang = localStorage.getItem("mySecretLanguage") || "en";
    } catch (e) {
        currentLang = "en";
    }
    if (!["en", "hi", "mr"].includes(currentLang)) currentLang = "en";

    const uiDictionary = {
        "page-title": { en: "🟢 Learn Shapes", hi: "🟢 आकार सीखें", mr: "🟢 आकार शिका" },
        "page-subtitle": {
            en: "Tap any 2D shape card to see its real-world object match and hear its name in English, Hindi, or Marathi",
            hi: "किसी भी आकार पर टैप करें—असली वस्तु का मिलान देखें और सही उच्चारण सुनें",
            mr: "कोणत्याही आकारावर टॅप करा—प्रत्यक्ष वस्तूची जोड पहा आणि अचूक उच्चार ऐका"
        },
        "homeBtnNav": { en: "🏠 Home", hi: "🏠 होम", mr: "🏠 मुख्यपृष्ठ" },
        "learningHubNav": { en: "📚 Learning Hub", hi: "📚 लर्निंग हब", mr: "📚 लर्निंग हब" },
        "hubBtnNav": { en: "🎮 Activity Hub", hi: "🎮 एक्टिविटी हब", mr: "🎮 ॲक्टिव्हिटी हब" },
        "guidesBtnNav": { en: "📖 Parents Guides", hi: "📖 पेरेंट्स गाइड्स", mr: "📖 पालक मार्गदर्शक" },
        "parentCornerBtn": { en: "👨‍👩‍👧 Parents Corner", hi: "👨‍👩‍👧 पेरेंट्स कॉर्नर", mr: "👨‍👩‍👧 पालक कोपरा" },
        "backBtn": { en: "⬅ Back", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "traceBtn": { en: "✏️ Practice Shape Tracing", hi: "✏️ आकार ट्रेसिंग का अभ्यास करें", mr: "✏️ आकार गिरवण्याचा सराव करा" },
        "activitiesBtn": { en: "🎮 Shapes Activities", hi: "🎮 आकार गतिविधियां", mr: "🎮 आकार खेळ" },
        "closeHint": { en: "Tap anywhere to close ✖", hi: "बंद करने के लिए कहीं भी टैप करें ✖", mr: "बंद करण्यासाठी कुठेही टॅप करा ✖" },
        "footerAbout": { en: "About Us", hi: "हमारे बारे में", mr: "आमच्याबद्दल" },
        "footerTerms": { en: "Terms & Conditions", hi: "नियम और शर्तें", mr: "अटी आणि शर्ती" },
        "footerPrivacy": { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण" },
        "footerRefund": { en: "Refund Policy", hi: "रिफंड नीति", mr: "परतावा धोरण" },
        "footerDisclaimer": { en: "Disclaimer", hi: "अस्वीकरण", mr: "अस्वीकरण" },
        "footerContact": { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा" }
    };

    const shapesDict = {
        circle: { en: "Circle", hi: "वृत्त (गोल)", mr: "वर्तुळ (गोल)" },
        square: { en: "Square", hi: "वर्ग (चौकोर)", mr: "चौरस (चौकोन)" },
        triangle: { en: "Triangle", hi: "त्रिकोण", mr: "त्रिकोण" },
        rectangle: { en: "Rectangle", hi: "आयत", mr: "आयत" },
        star: { en: "Star", hi: "तारा", mr: "चांदणी" },
        heart: { en: "Heart", hi: "दिल", mr: "हृदय" },
        oval: { en: "Oval", hi: "अंडाकार", mr: "लंबवर्तुळ" },
        diamond: { en: "Diamond", hi: "हीरा", mr: "समभुज चौकोन" },
        pentagon: { en: "Pentagon", hi: "पंचभुज", mr: "पंचकोन" },
        hexagon: { en: "Hexagon", hi: "षट्भुज", mr: "षटकोन" }
    };

    const shapesList = Object.keys(shapesDict);
    let activePopupId = 0;

    // DOM Elements
    const grid = document.getElementById("shapesGrid");
    const popup = document.getElementById("popup");
    const popupImgShape = document.getElementById("popupImgShape");
    const popupImgObject = document.getElementById("popupImgObject");
    const popupName = document.getElementById("popupName");
    const popupSubLangs = document.getElementById("popupSubLangs");
    const guidesBtnNav = document.getElementById("guidesBtnNav");
    const langButtons = document.querySelectorAll(".lang-btn");

    // =========================================================
    // SMART IMAGE DECODING CACHE (ZERO GHOSTING + FAST POPUP)
    // =========================================================
    const imageCache = {};
    const soundCache = {};
    let activeAudio = null;

    function getBasicSrc(name) {
        return `images/shapes/basic/${name}.webp`;
    }

    function getObjectSrc(name) {
        return `images/shapes/objects/${name}.webp`;
    }

    function preloadImage(url) {
        if (imageCache[url]) return imageCache[url].promise;

        const entry = { ready: false, img: new Image(), promise: null };
        entry.img.decoding = "async";

        entry.promise = new Promise((resolve) => {
            const markReady = () => {
                entry.ready = true;
                resolve(true);
            };
            const markFail = () => {
                delete imageCache[url];
                resolve(false);
            };

            entry.img.onload = () => {
                if (typeof entry.img.decode === "function") {
                    entry.img.decode().then(markReady).catch(markReady);
                } else {
                    markReady();
                }
            };
            entry.img.onerror = markFail;
            entry.img.src = url;

            if (entry.img.complete && entry.img.naturalWidth > 0) {
                if (typeof entry.img.decode === "function") {
                    entry.img.decode().then(markReady).catch(markReady);
                } else {
                    markReady();
                }
            }
        });

        imageCache[url] = entry;
        return entry.promise;
    }

    function preloadAllShapeObjectsIdle() {
        const schedule = window.requestIdleCallback || ((cb) => setTimeout(cb, 250));
        schedule(async () => {
            const BATCH_SIZE = 4;
            for (let i = 0; i < shapesList.length; i += BATCH_SIZE) {
                const batch = shapesList.slice(i, i + BATCH_SIZE);
                await Promise.all(
                    batch.map((name) => Promise.all([preloadImage(getBasicSrc(name)), preloadImage(getObjectSrc(name))]))
                );
            }
        });
    }

    function warmShapeAssets(name) {
        preloadImage(getBasicSrc(name));
        preloadImage(getObjectSrc(name));

        const key = `${currentLang}_${name}`;
        if (!soundCache[key]) {
            const audio = new Audio(`sounds/${currentLang}/shapes/${name}.mp3`);
            audio.preload = "auto";
            soundCache[key] = audio;
        }
    }

    function setPopupImageClean(imgEl, url, altText, popupToken) {
        if (!imgEl) return;

        if (imageCache[url] && imageCache[url].ready) {
            imgEl.classList.remove("is-loading");
            imgEl.alt = altText;
            imgEl.src = url;
            return;
        }

        imgEl.src = BLANK_IMG;
        imgEl.alt = altText;
        imgEl.classList.add("is-loading");

        preloadImage(url).then((ok) => {
            if (popupToken !== activePopupId) return;
            if (ok) imgEl.src = url;
            imgEl.classList.remove("is-loading");
        });
    }

    // =========================================================
    // AUDIO ENGINE
    // =========================================================
    function playShapeAudio(name) {
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
        const key = `${currentLang}_${name}`;
        if (!soundCache[key]) {
            const audio = new Audio(`sounds/${currentLang}/shapes/${name}.mp3`);
            audio.onerror = () => {
                if (currentLang !== "en") {
                    const fallback = new Audio(`sounds/en/shapes/${name}.mp3`);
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

    // =========================================================
    // GRID & LANGUAGE RENDERING
    // =========================================================
    function loadPage() {
        if (!grid) return;
        grid.innerHTML = "";

        shapesList.forEach((name) => {
            const card = document.createElement("div");
            card.className = "card";
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");
            const label = shapesDict[name][currentLang];
            card.setAttribute("aria-label", `Learn shape ${label}`);

            card.innerHTML = `
                <img src="${getBasicSrc(name)}" alt="${label}" decoding="async">
                <p>${label}</p>
            `;

            card.addEventListener("pointerenter", () => warmShapeAssets(name), { passive: true });
            card.addEventListener("touchstart", () => warmShapeAssets(name), { passive: true });
            card.addEventListener("click", () => showShape(name));
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    showShape(name);
                }
            });
            grid.appendChild(card);
        });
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

        loadPage();
    }

    // =========================================================
    // POPUP DISPLAY & CLEAN CLOSE
    // =========================================================
    function showShape(name) {
        const entry = shapesDict[name];
        if (!entry) return;

        const popupToken = ++activePopupId;

        if (popupName) popupName.textContent = entry[currentLang];

        if (popupSubLangs) {
            const others = [];
            if (currentLang !== "en") others.push(`English: ${entry.en}`);
            if (currentLang !== "hi") others.push(`हिंदी: ${entry.hi}`);
            if (currentLang !== "mr") others.push(`मराठी: ${entry.mr}`);
            popupSubLangs.textContent = others.join(" • ");
        }

        setPopupImageClean(popupImgShape, getBasicSrc(name), entry[currentLang], popupToken);
        setPopupImageClean(popupImgObject, getObjectSrc(name), `${entry.en} real-world object`, popupToken);

        if (popup) popup.classList.remove("hidden");
        playShapeAudio(name);

        if (typeof confetti === "function") {
            confetti({ particleCount: 95, spread: 95, origin: { y: 0.6 }, disableForReducedMotion: true });
        }
    }

    function closePopup() {
        activePopupId++;
        if (popup) popup.classList.add("hidden");

        if (popupImgShape) {
            popupImgShape.src = BLANK_IMG;
            popupImgShape.classList.remove("is-loading");
        }
        if (popupImgObject) {
            popupImgObject.src = BLANK_IMG;
            popupImgObject.classList.remove("is-loading");
        }
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
    }

    // Event Bindings
    langButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (btn.dataset.lang !== currentLang) applyLanguage(btn.dataset.lang);
        });
    });

    if (popup) popup.addEventListener("click", closePopup);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && popup && !popup.classList.contains("hidden")) {
            closePopup();
        }
    });

    // Initialize
    applyLanguage(currentLang);
    preloadAllShapeObjectsIdle();
});
