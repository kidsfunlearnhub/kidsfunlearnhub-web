"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const BLANK_IMG = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

    let uiLang = "hi";
    try {
        uiLang = localStorage.getItem("mySecretLanguage") || "hi";
    } catch (e) {
        uiLang = "hi";
    }
    if (!["en", "hi", "mr"].includes(uiLang)) uiLang = "hi";

    // Content & audio follow Hindi when English UI is selected, or Marathi when Marathi is selected
    let contentLang = uiLang === "mr" ? "mr" : "hi";
    let currentMode = "swar";
    let activePopupId = 0;
    let preloadSessionId = 0;

    const uiDictionary = {
        "page-title": {
            en: "अ Learn Varnamala",
            hi: "अ हिंदी वर्णमाला सीखें",
            mr: "अ मराठी मुळाक्षरे शिका"
        },
        "page-subtitle": {
            en: "Tap any Swar or Vyanjan card to see its picture word and hear clear Hindi or Marathi pronunciation",
            hi: "किसी भी स्वर या व्यंजन पर टैप करें—चित्र शब्द देखें और सही उच्चारण सुनें",
            mr: "कोणत्याही स्वर किंवा व्यंजनावर टॅप करा—चित्र शब्द पहा आणि अचूक उच्चार ऐका"
        },
        "homeBtnNav": { en: "🏠 Home", hi: "🏠 होम", mr: "🏠 मुख्यपृष्ठ" },
        "learningHubNav": { en: "📚 Learning Hub", hi: "📚 लर्निंग हब", mr: "📚 लर्निंग हब" },
        "hubBtnNav": { en: "🎮 Activity Hub", hi: "🎮 एक्टिविटी हब", mr: "🎮 ॲक्टिव्हिटी हब" },
        "guidesBtnNav": { en: "📖 Parents Guides", hi: "📖 पेरेंट्स गाइड्स", mr: "📖 पालक मार्गदर्शक" },
        "parentCornerBtn": { en: "👨‍👩‍👧 Parents Corner", hi: "👨‍👩‍👧 पेरेंट्स कॉर्नर", mr: "👨‍👩‍👧 पालक कोपरा" },
        "tabSwar": { en: "स्वर (Swar – 13)", hi: "स्वर (अ – अः)", mr: "स्वर (अ – अः)" },
        "tabVyanjan": { en: "व्यंजन (Vyanjan – 36)", hi: "व्यंजन (क – ज्ञ)", mr: "व्यंजने (क – ज्ञ)" },
        "btn-vyanjan": { en: "➡ Show Vyanjan (क – ज्ञ)", hi: "➡ व्यंजन देखें (क – ज्ञ)", mr: "➡ व्यंजने पहा (क – ज्ञ)" },
        "btn-swar": { en: "⬅ Show Swar (अ – अः)", hi: "⬅ स्वर देखें (अ – अः)", mr: "⬅ स्वर पहा (अ – अः)" },
        "backBtn": { en: "⬅ Back", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "traceBtn": { en: "✏️ Varnamala Tracing", hi: "✏️ वर्णमाला ट्रेसिंग", mr: "✏️ मुळाक्षरे ट्रेसिंग" },
        "activitiesBtn": { en: "🎮 Varnamala Activities", hi: "🎮 वर्णमाला गतिविधियां", mr: "🎮 मुळाक्षरे खेळ" },
        "closePopupBtn": { en: "Close ✖", hi: "बंद करें ✖", mr: "बंद करा ✖" },
        "footerAbout": { en: "About Us", hi: "हमारे बारे में", mr: "आमच्याबद्दल" },
        "footerTerms": { en: "Terms & Conditions", hi: "नियम और शर्तें", mr: "अटी आणि शर्ती" },
        "footerPrivacy": { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण" },
        "footerRefund": { en: "Refund Policy", hi: "रिफंड नीति", mr: "परतावा धोरण" },
        "footerDisclaimer": { en: "Disclaimer", hi: "अस्वीकरण", mr: "अस्वीकरण" },
        "footerContact": { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा" }
    };

    // 13 SWAR (Vowels) — All original asset keys preserved
    const swarDict = {
        a: { hi: "अ - अनार", mr: "अ - अननस" },
        aa: { hi: "आ - आम", mr: "आ - आई" },
        i: { hi: "इ - इमली", mr: "इ - इमारत" },
        ee: { hi: "ई - ईख", mr: "ई - इडलिंबू" },
        u: { hi: "उ - उल्लू", mr: "उ - उखळ" },
        oo: { hi: "ऊ - ऊन", mr: "ऊ - ऊस" },
        ri: { hi: "ऋ - ऋषि", mr: "ऋ - ऋषी" },
        e: { hi: "ए - एड़ी", mr: "ए - एक" },
        ai: { hi: "ऐ - ऐनक", mr: "ऐ - ऐरण" },
        o: { hi: "ओ - ओखली", mr: "ओ - ओझेवाला" },
        au: { hi: "औ - औरत", mr: "औ - औषध" },
        ang: { hi: "अं - अंगूर", mr: "अं - अंजीर" },
        aha: { hi: "अः - प्रातः", mr: "अः - स्वतः" }
    };

    // 36 VYANJAN (Consonants) — All original asset keys preserved
    const vyanjanDict = {
        k: { hi: "क - कबूतर", mr: "क - कमळ" },
        kh: { hi: "ख - खरगोश", mr: "ख - खडू" },
        g: { hi: "ग - गमला", mr: "ग - गणपती" },
        gh: { hi: "घ - घर", mr: "घ - घर" },
        dn: { hi: "ङ", mr: "ङ" },
        ch: { hi: "च - चम्मच", mr: "च - चमचा" },
        chh: { hi: "छ - छतरी", mr: "छ - छत्री" },
        j: { hi: "ज - जग", mr: "ज - जहाज" },
        jh: { hi: "झ - झंडा", mr: "झ - झेंडा" },
        trh: { hi: "ञ", mr: "ञ" },
        t1: { hi: "ट - टमाटर", mr: "ट - टरबूज" },
        th1: { hi: "ठ - ठठेरा", mr: "ठ - ठसा" },
        d1: { hi: "ड - डमरू", mr: "ड - डबा" },
        dh1: { hi: "ढ - ढक्कन", mr: "ढ - ढग" },
        n1: { hi: "ण - बाण", mr: "ण - बाण" },
        t2: { hi: "त - तरबूज", mr: "त - तलवार" },
        th2: { hi: "थ - थर्मस", mr: "थ - थवा" },
        d2: { hi: "द - दवात", mr: "द - दप्तर" },
        dh2: { hi: "ध - धनुष", mr: "ध - धनुष्य" },
        n2: { hi: "न - नल", mr: "न - नळ" },
        p: { hi: "प - पतंग", mr: "प - पतंग" },
        ph: { hi: "फ - फल", mr: "फ - फणस" },
        b: { hi: "ब - बस", mr: "ब - बदक" },
        bh: { hi: "भ - भालू", mr: "भ - भटजी" },
        m: { hi: "म - मछली", mr: "म - मगर" },
        y: { hi: "य - यज्ञ", mr: "य - यज्ञ" },
        r: { hi: "र - रथ", mr: "र - रथ" },
        l: { hi: "ल - लट्टू", mr: "ल - लसूण" },
        v: { hi: "व - वन", mr: "व - वजन" },
        sh: { hi: "श - शलगम", mr: "श - शहामृग" },
        shh: { hi: "ष - षट्कोण", mr: "ष - षटकोन" },
        s: { hi: "स - सेब", mr: "स - ससा" },
        h: { hi: "ह - हाथी", mr: "ह - हत्ती" },
        ksh: { hi: "क्ष - क्षत्रिय", mr: "क्ष - क्षत्रिय" },
        tr: { hi: "त्र - त्रिशूल", mr: "त्र - त्रिशूळ" },
        gy: { hi: "ज्ञ - ज्ञानी", mr: "ज्ञ - ज्ञानी" }
    };

    const allLettersDict = { ...swarDict, ...vyanjanDict };

    // DOM Elements
    const grid = document.getElementById("varnamalaGrid");
    const popup = document.getElementById("popup");
    const popupImgLetter = document.getElementById("popupImgLetter");
    const popupImgWord = document.getElementById("popupImgWord");
    const popupPlusSign = document.getElementById("popupPlusSign");
    const popupName = document.getElementById("popupName");
    const popupSubLangs = document.getElementById("popupSubLangs");
    const toggleBtn = document.getElementById("toggleBtn");
    const closePopupBtn = document.getElementById("closePopupBtn");
    const guidesBtnNav = document.getElementById("guidesBtnNav");
    const langButtons = document.querySelectorAll(".lang-btn");
    const modeButtons = document.querySelectorAll(".mode-btn");

    // =========================================================
    // SMART IMAGE DECODING CACHE (ZERO GHOSTING + FAST POPUP)
    // =========================================================
    const imageCache = {}; // url -> { ready: boolean, failed: boolean, img: Image, promise: Promise }
    const soundCache = {};
    let activeAudio = null;

    function getLetterSrc(name) {
        return `images/varnamala/letters/${name}.webp`;
    }

    function getWordSrc(name, lang = contentLang) {
        return `images/varnamala/words/${lang}/${name}.webp`;
    }

    function preloadImage(url) {
        if (imageCache[url]) {
            return imageCache[url].promise;
        }

        const entry = { ready: false, failed: false, img: new Image(), promise: null };
        entry.img.decoding = "async";

        entry.promise = new Promise((resolve) => {
            const markReady = () => {
                entry.ready = true;
                resolve(true);
            };
            const markFail = () => {
                entry.failed = true;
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

    // Silently preload only the visible mode's word images in small batches
    function preloadModeAssets(keys, lang) {
        const token = ++preloadSessionId;
        const schedule = window.requestIdleCallback || ((cb) => setTimeout(cb, 250));

        schedule(async () => {
            const BATCH_SIZE = 4;
            for (let i = 0; i < keys.length; i += BATCH_SIZE) {
                if (token !== preloadSessionId) return;
                const batch = keys.slice(i, i + BATCH_SIZE);
                await Promise.all(
                    batch.map((name) => Promise.all([preloadImage(getLetterSrc(name)), preloadImage(getWordSrc(name, lang))]))
                );
            }
        });
    }

    // Pre-warm single card on touchstart / hover for instant response
    function warmCardAssets(name) {
        preloadImage(getLetterSrc(name));
        preloadImage(getWordSrc(name, contentLang));

        const key = `${contentLang}_${name}`;
        if (!soundCache[key]) {
            const audio = new Audio(`sounds/${contentLang}/varnamala/${name}.mp3`);
            audio.preload = "auto";
            soundCache[key] = audio;
        }
    }

    function setPopupImageClean(imgEl, url, altText, popupToken, isWordImg = false) {
        if (!imgEl) return;

        const cached = imageCache[url];

        // If a word image doesn't exist (e.g., standalone ङ / ञ), hide the right slot cleanly
        if (isWordImg && cached && cached.failed) {
            imgEl.style.display = "none";
            if (popupPlusSign) popupPlusSign.style.display = "none";
            return;
        }

        if (isWordImg) {
            imgEl.style.display = "";
            if (popupPlusSign) popupPlusSign.style.display = "";
        }

        if (cached && cached.ready) {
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
            imgEl.classList.remove("is-loading");
            if (ok) {
                imgEl.src = url;
            } else if (isWordImg) {
                imgEl.style.display = "none";
                if (popupPlusSign) popupPlusSign.style.display = "none";
            }
        });
    }

    // =========================================================
    // AUDIO ENGINE
    // =========================================================
    function playVarnamalaAudio(name) {
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
        const key = `${contentLang}_${name}`;
        if (!soundCache[key]) {
            const audio = new Audio(`sounds/${contentLang}/varnamala/${name}.mp3`);
            audio.onerror = () => {
                if (contentLang !== "hi") {
                    const fallback = new Audio(`sounds/hi/varnamala/${name}.mp3`);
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
    // GRID, MODE & LANGUAGE RENDERING
    // =========================================================
    function updateToggleButton() {
        if (!toggleBtn) return;
        toggleBtn.textContent =
            currentMode === "swar" ? uiDictionary["btn-vyanjan"][uiLang] : uiDictionary["btn-swar"][uiLang];
    }

    function loadGrid() {
        if (!grid) return;
        grid.innerHTML = "";

        grid.classList.toggle("swar-layout", currentMode === "swar");
        grid.classList.toggle("vyanjan-layout", currentMode === "vyanjan");

        modeButtons.forEach((btn) => {
            const isActive = btn.dataset.mode === currentMode;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });

        const activeDict = currentMode === "swar" ? swarDict : vyanjanDict;
        const keys = Object.keys(activeDict);

        keys.forEach((name) => {
            const card = document.createElement("div");
            card.className = "card";
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");
            const label = activeDict[name][contentLang];
            card.setAttribute("aria-label", label);

            card.innerHTML = `<img src="${getLetterSrc(name)}" alt="${label}" decoding="async">`;

            card.addEventListener("pointerenter", () => warmCardAssets(name), { passive: true });
            card.addEventListener("touchstart", () => warmCardAssets(name), { passive: true });
            card.addEventListener("click", () => showLetter(name));
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    showLetter(name);
                }
            });
            grid.appendChild(card);
        });

        updateToggleButton();
        preloadModeAssets(keys, contentLang);
    }

    function applyLanguage(lang) {
        uiLang = ["en", "hi", "mr"].includes(lang) ? lang : "hi";
        contentLang = uiLang === "mr" ? "mr" : "hi";

        try {
            localStorage.setItem("mySecretLanguage", uiLang);
        } catch (e) {}

        langButtons.forEach((btn) => {
            const isActive = btn.dataset.lang === uiLang;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });

        if (guidesBtnNav) {
            guidesBtnNav.href = uiLang === "hi" ? "guides/hi/" : uiLang === "mr" ? "guides/mr/" : "guides/";
        }

        for (const id in uiDictionary) {
            const el = document.getElementById(id);
            if (el && uiDictionary[id][uiLang]) {
                el.textContent = uiDictionary[id][uiLang];
            }
        }

        loadGrid();
    }

    // =========================================================
    // POPUP DISPLAY & CLEAN CLOSE
    // =========================================================
    function showLetter(name) {
        const entry = allLettersDict[name];
        if (!entry) return;

        const popupToken = ++activePopupId;
        const primaryLabel = entry[contentLang];

        if (popupName) popupName.textContent = primaryLabel;

        if (popupSubLangs) {
            const altLang = contentLang === "hi" ? "mr" : "hi";
            const altPrefix = altLang === "mr" ? "मराठी" : "हिंदी";
            popupSubLangs.textContent = entry[altLang] !== primaryLabel ? `${altPrefix}: ${entry[altLang]}` : "";
        }

        setPopupImageClean(popupImgLetter, getLetterSrc(name), primaryLabel, popupToken, false);
        setPopupImageClean(popupImgWord, getWordSrc(name, contentLang), primaryLabel, popupToken, true);

        if (popup) popup.classList.remove("hidden");
        playVarnamalaAudio(name);

        if (typeof confetti === "function") {
            confetti({ particleCount: 95, spread: 95, origin: { y: 0.6 }, disableForReducedMotion: true });
        }
    }

    function closePopup() {
        activePopupId++;
        if (popup) popup.classList.add("hidden");

        if (popupImgLetter) {
            popupImgLetter.src = BLANK_IMG;
            popupImgLetter.classList.remove("is-loading");
        }
        if (popupImgWord) {
            popupImgWord.src = BLANK_IMG;
            popupImgWord.classList.remove("is-loading");
            popupImgWord.style.display = "";
        }
        if (popupPlusSign) popupPlusSign.style.display = "";

        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
    }

    // Event Bindings
    langButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (btn.dataset.lang !== uiLang) applyLanguage(btn.dataset.lang);
        });
    });

    modeButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const nextMode = btn.dataset.mode;
            if (nextMode && nextMode !== currentMode) {
                currentMode = nextMode;
                loadGrid();
            }
        });
    });

    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            currentMode = currentMode === "swar" ? "vyanjan" : "swar";
            loadGrid();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    if (popup) popup.addEventListener("click", closePopup);
    if (closePopupBtn) {
        closePopupBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            closePopup();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && popup && !popup.classList.contains("hidden")) {
            closePopup();
        }
    });

    applyLanguage(uiLang);
});
