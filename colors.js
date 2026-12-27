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
        "page-title": { en: "🌈 Learn Colours", hi: "🌈 रंग सीखें", mr: "🌈 रंग शिका" },
        "page-subtitle": {
            en: "Tap any colour swatch to see a matching object and hear its name in English, Hindi, or Marathi",
            hi: "किसी भी रंग पर टैप करें—उस रंग की वस्तु देखें और सही उच्चारण सुनें",
            mr: "कोणत्याही रंगावर टॅप करा—त्या रंगाची वस्तू पहा आणि अचूक उच्चार ऐका"
        },
        "homeBtnNav": { en: "🏠 Home", hi: "🏠 होम", mr: "🏠 मुख्यपृष्ठ" },
        "learningHubNav": { en: "📚 Learning Hub", hi: "📚 लर्निंग हब", mr: "📚 लर्निंग हब" },
        "hubBtnNav": { en: "🎮 Activity Hub", hi: "🎮 एक्टिविटी हब", mr: "🎮 ॲक्टिव्हिटी हब" },
        "guidesBtnNav": { en: "📖 Parents Guides", hi: "📖 पेरेंट्स गाइड्स", mr: "📖 पालक मार्गदर्शक" },
        "parentCornerBtn": { en: "👨‍👩‍👧 Parents Corner", hi: "👨‍👩‍👧 पेरेंट्स कॉर्नर", mr: "👨‍👩‍👧 पालक कोपरा" },
        "backBtn": { en: "⬅ Back", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "shapesBtn": { en: "🟢 Learn Shapes", hi: "🟢 आकार सीखें", mr: "🟢 आकार शिका" },
        "activitiesBtn": { en: "🎮 Colour Activities", hi: "🎮 रंग गतिविधियां", mr: "🎮 रंगांचे खेळ" },
        "closeHint": { en: "Tap anywhere to close ✖", hi: "बंद करने के लिए कहीं भी टैप करें ✖", mr: "बंद करण्यासाठी कुठेही टॅप करा ✖" },
        "primary": { en: "Primary Colours", hi: "प्राथमिक रंग", mr: "प्राथमिक रंग" },
        "secondary": { en: "Secondary Colours", hi: "द्वितीयक रंग", mr: "दुय्यम रंग" },
        "neutral": { en: "Neutral Colours", hi: "तटस्थ रंग", mr: "तटस्थ रंग" },
        "advanced": { en: "Advanced Shades", hi: "उन्नत रंग", mr: "प्रगत छटा" },
        "footerAbout": { en: "About Us", hi: "हमारे बारे में", mr: "आमच्याबद्दल" },
        "footerTerms": { en: "Terms & Conditions", hi: "नियम और शर्तें", mr: "अटी आणि शर्ती" },
        "footerPrivacy": { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण" },
        "footerRefund": { en: "Refund Policy", hi: "रिफंड नीति", mr: "परतावा धोरण" },
        "footerDisclaimer": { en: "Disclaimer", hi: "अस्वीकरण", mr: "अस्वीकरण" },
        "footerContact": { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा" }
    };

    const colorData = {
        primary: [
            { id: "red", hex: "#e74c3c", obj: "red.webp", en: "Red", hi: "लाल", mr: "लाल" },
            { id: "blue", hex: "#3498db", obj: "blue.webp", en: "Blue", hi: "नीला", mr: "निळा" },
            { id: "yellow", hex: "#f1c40f", obj: "yellow.webp", en: "Yellow", hi: "पीला", mr: "पिवळा" }
        ],
        secondary: [
            { id: "green", hex: "#2ecc71", obj: "green.webp", en: "Green", hi: "हरा", mr: "हिरवा" },
            { id: "orange", hex: "#e67e22", obj: "orange.webp", en: "Orange", hi: "नारंगी", mr: "केशरी" },
            { id: "purple", hex: "#9b59b6", obj: "purple.webp", en: "Purple", hi: "बैंगनी", mr: "जांभळा" }
        ],
        neutral: [
            { id: "black", hex: "#000000", obj: "black.webp", en: "Black", hi: "काला", mr: "काळा" },
            { id: "white", hex: "#ffffff", obj: "white.webp", en: "White", hi: "सफ़ेद", mr: "पांढरा" },
            { id: "grey", hex: "#95a5a6", obj: "grey.webp", en: "Grey", hi: "स्लेटी", mr: "राखाडी" },
            { id: "brown", hex: "#8b4513", obj: "brown.webp", en: "Brown", hi: "भूरा", mr: "तपकिरी" }
        ],
        advanced: [
            { id: "teal", hex: "#008080", obj: "teal.webp", en: "Teal", hi: "टील", mr: "टील" },
            { id: "magenta", hex: "#ff00ff", obj: "magenta.webp", en: "Magenta", hi: "मैजेंटा", mr: "मॅजेंटा" },
            { id: "lavender", hex: "#e6e6fa", obj: "lavender.webp", en: "Lavender", hi: "लैवेंडर", mr: "लव्हेंडर" },
            { id: "maroon", hex: "#800000", obj: "maroon.webp", en: "Maroon", hi: "मैरून", mr: "मरून" },
            { id: "turquoise", hex: "#40e0d0", obj: "turquoise.webp", en: "Turquoise", hi: "फिरोज़ा", mr: "फिरोजी" }
        ]
    };

    const allColors = Object.values(colorData).flat();
    let activePopupId = 0;

    // DOM Elements
    const main = document.getElementById("mainContent");
    const popup = document.getElementById("popup");
    const popupContent = document.querySelector(".popup-content");
    const popupColorBox = document.getElementById("popupColorBox");
    const popupObjImg = document.getElementById("popupObjImg");
    const popupName = document.getElementById("popupName");
    const popupSubLangs = document.getElementById("popupSubLangs");
    const closeBtn = document.getElementById("closeBtn");
    const guidesBtnNav = document.getElementById("guidesBtnNav");
    const langButtons = document.querySelectorAll(".lang-btn");

    // =========================================================
    // SMART IMAGE DECODING CACHE (ZERO GHOSTING + FAST POPUP)
    // =========================================================
    const imageCache = {};
    const soundCache = {};
    let activeAudio = null;

    function getObjSrc(item) {
        return `images/colours/${item.obj}`;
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

    function preloadAllColorObjectsIdle() {
        const schedule = window.requestIdleCallback || ((cb) => setTimeout(cb, 250));
        schedule(async () => {
            const BATCH_SIZE = 4;
            for (let i = 0; i < allColors.length; i += BATCH_SIZE) {
                const batch = allColors.slice(i, i + BATCH_SIZE);
                await Promise.all(batch.map((item) => preloadImage(getObjSrc(item))));
            }
        });
    }

    function warmColorAssets(item) {
        preloadImage(getObjSrc(item));

        const key = `${currentLang}_${item.id}`;
        if (!soundCache[key]) {
            const audio = new Audio(`sounds/${currentLang}/colours/${item.id}.mp3`);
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
    function playColorAudio(item) {
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
        const key = `${currentLang}_${item.id}`;
        if (!soundCache[key]) {
            const audio = new Audio(`sounds/${currentLang}/colours/${item.id}.mp3`);
            audio.onerror = () => {
                if (currentLang !== "en") {
                    const fallback = new Audio(`sounds/en/colours/${item.id}.mp3`);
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
    // PAGE RENDERING & LIVE LANGUAGE SWITCH
    // =========================================================
    function renderPage() {
        if (!main) return;
        main.innerHTML = "";

        for (const section in colorData) {
            const title = document.createElement("h2");
            title.className = "section-title";
            title.textContent = uiDictionary[section][currentLang];
            main.appendChild(title);

            const grid = document.createElement("div");
            grid.className = "color-grid";
            grid.setAttribute("role", "list");

            colorData[section].forEach((item) => {
                const card = document.createElement("div");
                card.className = "card";
                card.setAttribute("role", "button");
                card.setAttribute("tabindex", "0");
                const label = item[currentLang];
                card.setAttribute("aria-label", `Learn colour ${label}`);

                card.innerHTML = `
                    <div class="swatch-circle" style="background:${item.hex};"></div>
                    <p>${label}</p>
                `;

                card.addEventListener("pointerenter", () => warmColorAssets(item), { passive: true });
                card.addEventListener("touchstart", () => warmColorAssets(item), { passive: true });
                card.addEventListener("click", () => showPopup(item));
                card.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        showPopup(item);
                    }
                });
                grid.appendChild(card);
            });
            main.appendChild(grid);
        }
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
            if (["primary", "secondary", "neutral", "advanced"].includes(id)) continue;
            const el = document.getElementById(id);
            if (el && uiDictionary[id][currentLang]) {
                el.textContent = uiDictionary[id][currentLang];
            }
        }

        renderPage();
    }

    // =========================================================
    // POPUP DISPLAY & CLEAN CLOSE
    // =========================================================
    function showPopup(item) {
        const popupToken = ++activePopupId;

        if (popupColorBox) popupColorBox.style.background = item.hex;
        if (popupName) popupName.textContent = item[currentLang];

        if (popupSubLangs) {
            const others = [];
            if (currentLang !== "en") others.push(`English: ${item.en}`);
            if (currentLang !== "hi") others.push(`हिंदी: ${item.hi}`);
            if (currentLang !== "mr") others.push(`मराठी: ${item.mr}`);
            popupSubLangs.textContent = others.join(" • ");
        }

        setPopupImageClean(popupObjImg, getObjSrc(item), `${item.en} object`, popupToken);

        if (popup) popup.classList.remove("hidden");
        playColorAudio(item);

        if (typeof confetti === "function") {
            confetti({ particleCount: 95, spread: 80, origin: { y: 0.6 }, disableForReducedMotion: true });
        }
    }

    function closePopup() {
        activePopupId++;
        if (popup) popup.classList.add("hidden");

        if (popupObjImg) {
            popupObjImg.src = BLANK_IMG;
            popupObjImg.classList.remove("is-loading");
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
    if (popupContent) {
        popupContent.addEventListener("click", (e) => {
            closePopup();
            e.stopPropagation();
        });
    }
    if (closeBtn) {
        closeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            closePopup();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && popup && !popup.classList.contains("hidden")) {
            closePopup();
        }
    });

    // Initialize
    applyLanguage(currentLang);
    preloadAllColorObjectsIdle();
});
