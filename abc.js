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
        "page-title": { en: "🔠 Learn ABC (A to Z)", hi: "🔠 एबीसी (A–Z) सीखें", mr: "🔠 एबीसी (A–Z) शिका" },
        "page-subtitle": {
            en: "Tap any letter below to see its vocabulary picture and hear clear audio pronunciation",
            hi: "किसी भी अक्षर पर टैप करें—चित्र देखें और स्पष्ट उच्चारण सुनें",
            mr: "कोणत्याही अक्षरावर टॅप करा—चित्र पहा आणि स्पष्ट उच्चार ऐका"
        },
        "homeBtnNav": { en: "🏠 Home", hi: "🏠 होम", mr: "🏠 मुख्यपृष्ठ" },
        "learningHubNav": { en: "📚 Learning Hub", hi: "📚 लर्निंग हब", mr: "📚 लर्निंग हब" },
        "hubBtnNav": { en: "🎮 Activity Hub", hi: "🎮 एक्टिविटी हब", mr: "🎮 ॲक्टिव्हिटी हब" },
        "guidesBtnNav": { en: "📖 Parents Guides", hi: "📖 पेरेंट्स गाइड्स", mr: "📖 पालक मार्गदर्शक" },
        "parentCornerBtn": { en: "👨‍👩‍👧 Parents Corner", hi: "👨‍👩‍👧 पेरेंट्स कॉर्नर", mr: "👨‍👩‍👧 पालक कोपरा" },
        "backBtn": { en: "⬅ Back", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "bigSmallBtn": { en: "Aa Big & Small", hi: "Aa बड़े और छोटे", mr: "Aa मोठी व लहान" },
        "traceBtn": { en: "✏️ ABC Tracing", hi: "✏️ अक्षर ट्रेसिंग", mr: "✏️ अक्षर ट्रेसिंग" },
        "activitiesBtn": { en: "🎮 ABC Activities", hi: "🎮 एबीसी गतिविधियां", mr: "🎮 एबीसी खेळ" },
        "closePopupBtn": { en: "Close ✖", hi: "बंद करें ✖", mr: "बंद करा ✖" },
        "footerAbout": { en: "About Us", hi: "हमारे बारे में", mr: "आमच्याबद्दल" },
        "footerTerms": { en: "Terms & Conditions", hi: "नियम और शर्तें", mr: "अटी आणि शर्ती" },
        "footerPrivacy": { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण" },
        "footerRefund": { en: "Refund Policy", hi: "रिफंड नीति", mr: "परतावा धोरण" },
        "footerDisclaimer": { en: "Disclaimer", hi: "अस्वीकरण", mr: "अस्वीकरण" },
        "footerContact": { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा" }
    };

    const abcDict = {
        a: { en: "A for Apple", hi: "A - सेब", mr: "A - सफरचंद" },
        b: { en: "B for Ball", hi: "B - गेंद", mr: "B - चेंडू" },
        c: { en: "C for Cat", hi: "C - बिल्ली", mr: "C - मांजर" },
        d: { en: "D for Dog", hi: "D - कुत्ता", mr: "D - कुत्रा" },
        e: { en: "E for Elephant", hi: "E - हाथी", mr: "E - हत्ती" },
        f: { en: "F for Fish", hi: "F - मछली", mr: "F - मासा" },
        g: { en: "G for Grapes", hi: "G - अंगूर", mr: "G - द्राक्षे" },
        h: { en: "H for Horse", hi: "H - घोड़ा", mr: "H - घोडा" },
        i: { en: "I for Ice Cream", hi: "I - आइसक्रीम", mr: "I - आईस्क्रीम" },
        j: { en: "J for Jug", hi: "J - जग", mr: "J - जग" },
        k: { en: "K for Kite", hi: "K - पतंग", mr: "K - पतंग" },
        l: { en: "L for Lion", hi: "L - शेर", mr: "L - सिंह" },
        m: { en: "M for Monkey", hi: "M - बंदर", mr: "M - माकड" },
        n: { en: "N for Nest", hi: "N - घोंसला", mr: "N - घरटे" },
        o: { en: "O for Orange", hi: "O - संतरा", mr: "O - संत्री" },
        p: { en: "P for Parrot", hi: "P - तोता", mr: "P - पोपट" },
        q: { en: "Q for Queen", hi: "Q - रानी", mr: "Q - राणी" },
        r: { en: "R for Rabbit", hi: "R - खरगोश", mr: "R - ससा" },
        s: { en: "S for Sun", hi: "S - सूरज", mr: "S - सूर्य" },
        t: { en: "T for Tiger", hi: "T - बाघ", mr: "T - वाघ" },
        u: { en: "U for Umbrella", hi: "U - छाता", mr: "U - छत्री" },
        v: { en: "V for Van", hi: "V - वैन", mr: "V - व्हॅन" },
        w: { en: "W for Watch", hi: "W - घड़ी", mr: "W - घड्याळ" },
        x: { en: "X for X-ray", hi: "X - एक्स-रे", mr: "X - एक्स-रे" },
        y: { en: "Y for Yak", hi: "Y - याक", mr: "Y - याक" },
        z: { en: "Z for Zebra", hi: "Z - ज़ेबरा", mr: "Z - झेब्रा" }
    };

    const letters = Object.keys(abcDict);
    const PAGE_SIZE = 14;
    const totalPages = Math.ceil(letters.length / PAGE_SIZE);
    let currentPage = 0;
    let activePopupId = 0;
    let preloadSessionId = 0;

    // DOM Elements
    const grid = document.getElementById("abcGrid");
    const popup = document.getElementById("popup");
    const popupImgLetter = document.getElementById("popupImgLetter");
    const popupImgWord = document.getElementById("popupImgWord");
    const popupName = document.getElementById("popupName");
    const popupSubLangs = document.getElementById("popupSubLangs");
    const nextBtn = document.getElementById("nextBtn");
    const pageIndicator = document.getElementById("pageIndicator");
    const closePopupBtn = document.getElementById("closePopupBtn");
    const guidesBtnNav = document.getElementById("guidesBtnNav");
    const langButtons = document.querySelectorAll(".lang-btn");

    // =========================================================
    // SMART IMAGE DECODING CACHE (ZERO STALE FLASH + FAST POPUP)
    // =========================================================
    const imageCache = {}; // url -> { ready: boolean, img: Image, promise: Promise }
    const soundCache = {};
    let activeAudio = null;

    function getLetterSrc(name) {
        return `images/abc/letters/${name}.webp`;
    }

    function getWordSrc(name) {
        return `images/abc/words/${name}.webp`;
    }

    function preloadImage(url) {
        if (imageCache[url]) {
            return imageCache[url].promise;
        }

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

    // Silently preload only the visible page's word images in small batches
    function preloadPageWordImages(pageLetters) {
        const token = ++preloadSessionId;
        const schedule = window.requestIdleCallback || ((cb) => setTimeout(cb, 250));

        schedule(async () => {
            const BATCH_SIZE = 4;
            for (let i = 0; i < pageLetters.length; i += BATCH_SIZE) {
                if (token !== preloadSessionId) return;
                const batch = pageLetters.slice(i, i + BATCH_SIZE);
                await Promise.all(
                    batch.map((name) => Promise.all([preloadImage(getLetterSrc(name)), preloadImage(getWordSrc(name))]))
                );
            }
        });
    }

    // Pre-warm a single card on touchstart / hover for instant response
    function warmCardAssets(name) {
        preloadImage(getLetterSrc(name));
        preloadImage(getWordSrc(name));

        const key = `${currentLang}_${name}`;
        if (!soundCache[key]) {
            const audio = new Audio(`sounds/${currentLang}/abc/${name}.mp3`);
            audio.preload = "auto";
            soundCache[key] = audio;
        }
    }

    function setPopupImageClean(imgEl, url, altText, popupToken) {
        if (!imgEl) return;

        // Instant path: already decoded in RAM -> zero flash, zero delay
        if (imageCache[url] && imageCache[url].ready) {
            imgEl.classList.remove("is-loading");
            imgEl.alt = altText;
            imgEl.src = url;
            return;
        }

        // Fallback path (if user tapped before background preload finished):
        // Immediately wipe previous image so old character NEVER flashes
        imgEl.src = BLANK_IMG;
        imgEl.alt = altText;
        imgEl.classList.add("is-loading");

        preloadImage(url).then((ok) => {
            if (popupToken !== activePopupId) return;
            if (ok) {
                imgEl.src = url;
            }
            imgEl.classList.remove("is-loading");
        });
    }

    // =========================================================
    // AUDIO ENGINE
    // =========================================================
    function playLetterAudio(name) {
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
        const key = `${currentLang}_${name}`;
        if (!soundCache[key]) {
            const audio = new Audio(`sounds/${currentLang}/abc/${name}.mp3`);
            audio.onerror = () => {
                if (currentLang !== "en") {
                    const fallback = new Audio(`sounds/en/abc/${name}.mp3`);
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
    function updatePaginationUI() {
        const isSecond = currentPage === 1;
        if (pageIndicator) {
            if (currentLang === "hi") {
                pageIndicator.textContent = isSecond ? "पेज 2 / 2 (O–Z)" : "पेज 1 / 2 (A–N)";
            } else if (currentLang === "mr") {
                pageIndicator.textContent = isSecond ? "पान 2 / 2 (O–Z)" : "पान 1 / 2 (A–N)";
            } else {
                pageIndicator.textContent = isSecond ? "Page 2 of 2 (O–Z)" : "Page 1 of 2 (A–N)";
            }
        }
        if (nextBtn) {
            if (currentLang === "hi") {
                nextBtn.textContent = isSecond ? "⬅ A से N देखें" : "➡ O से Z देखें";
            } else if (currentLang === "mr") {
                nextBtn.textContent = isSecond ? "⬅ A ते N पहा" : "➡ O ते Z पहा";
            } else {
                nextBtn.textContent = isSecond ? "⬅ Back to Letters (A–N)" : "➡ Next Letters (O–Z)";
            }
        }
    }

    function loadPage() {
        if (!grid) return;
        grid.innerHTML = "";

        const start = currentPage * PAGE_SIZE;
        const end = start + PAGE_SIZE;
        const pageLetters = letters.slice(start, end);

        pageLetters.forEach((name) => {
            const card = document.createElement("div");
            card.className = "card";
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");
            card.setAttribute("aria-label", `Learn letter ${name.toUpperCase()} (${abcDict[name].en})`);

            card.innerHTML = `
                <img src="${getLetterSrc(name)}" alt="${name.toUpperCase()}" decoding="async">
                <p class="big-text bouncing">${name}</p>
            `;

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

        updatePaginationUI();
        preloadPageWordImages(pageLetters);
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
    function showLetter(name) {
        const entry = abcDict[name];
        if (!entry) return;

        const popupToken = ++activePopupId;

        if (popupName) popupName.textContent = entry[currentLang];

        if (popupSubLangs) {
            const others = [];
            if (currentLang !== "en") others.push(entry.en);
            if (currentLang !== "hi") others.push(`हिंदी: ${entry.hi}`);
            if (currentLang !== "mr") others.push(`मराठी: ${entry.mr}`);
            popupSubLangs.textContent = others.join(" • ");
        }

        // Swap images cleanly before revealing popup (never shows earlier letter)
        setPopupImageClean(popupImgLetter, getLetterSrc(name), `Letter ${name.toUpperCase()}`, popupToken);
        setPopupImageClean(popupImgWord, getWordSrc(name), entry.en, popupToken);

        if (popup) popup.classList.remove("hidden");
        playLetterAudio(name);

        if (typeof confetti === "function") {
            confetti({ particleCount: 95, spread: 95, origin: { y: 0.6 }, disableForReducedMotion: true });
        }
    }

    function closePopup() {
        activePopupId++;
        if (popup) popup.classList.add("hidden");

        // Immediately wipe popup images so next open starts 100% clean
        if (popupImgLetter) {
            popupImgLetter.src = BLANK_IMG;
            popupImgLetter.classList.remove("is-loading");
        }
        if (popupImgWord) {
            popupImgWord.src = BLANK_IMG;
            popupImgWord.classList.remove("is-loading");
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

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            currentPage = currentPage + 1 >= totalPages ? 0 : currentPage + 1;
            loadPage();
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

    applyLanguage(currentLang);
});
