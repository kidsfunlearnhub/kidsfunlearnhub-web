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
        "page-title": { en: "👶 Learn Body Parts", hi: "👶 शरीर के अंग सीखें", mr: "👶 शरीराचे अवयव शिका" },
        "page-subtitle": {
            en: "Tap any glowing blue dot on the body to see a close-up picture and hear its name in English, Hindi, or Marathi",
            hi: "शरीर के किसी भी चमकते नीले बिंदु पर टैप करें—तस्वीर देखें और सही उच्चारण सुनें",
            mr: "शरीरावरील कोणत्याही निळ्या ठिपक्यावर टॅप करा—चित्र पहा आणि अचूक उच्चार ऐका"
        },
        "homeBtnNav": { en: "🏠 Home", hi: "🏠 होम", mr: "🏠 मुख्यपृष्ठ" },
        "learningHubNav": { en: "📚 Learning Hub", hi: "📚 लर्निंग हब", mr: "📚 लर्निंग हब" },
        "hubBtnNav": { en: "🎮 Activity Hub", hi: "🎮 एक्टिविटी हब", mr: "🎮 ॲक्टिव्हिटी हब" },
        "guidesBtnNav": { en: "📖 Parents Guides", hi: "📖 पेरेंट्स गाइड्स", mr: "📖 पालक मार्गदर्शक" },
        "parentCornerBtn": { en: "👨‍👩‍👧 Parents Corner", hi: "👨‍👩‍👧 पेरेंट्स कॉर्नर", mr: "👨‍👩‍👧 पालक कोपरा" },
        "backBtn": { en: "⬅ Back", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "colorsBtn": { en: "🌈 Learn Colours", hi: "🌈 रंग सीखें", mr: "🌈 रंग शिका" },
        "activitiesBtn": { en: "🎮 Body Activities", hi: "🎮 शरीर गतिविधियां", mr: "🎮 शरीराचे खेळ" },
        "closeHint": { en: "Tap anywhere to close ✖", hi: "बंद करने के लिए कहीं भी टैप करें ✖", mr: "बंद करण्यासाठी कुठेही टॅप करा ✖" },
        "footerAbout": { en: "About Us", hi: "हमारे बारे में", mr: "आमच्याबद्दल" },
        "footerTerms": { en: "Terms & Conditions", hi: "नियम और शर्तें", mr: "अटी आणि शर्ती" },
        "footerPrivacy": { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण" },
        "footerRefund": { en: "Refund Policy", hi: "रिफंड नीति", mr: "परतावा धोरण" },
        "footerDisclaimer": { en: "Disclaimer", hi: "अस्वीकरण", mr: "अस्वीकरण" },
        "footerContact": { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा" }
    };

    const bodyDictionary = {
        head: { en: "Head", hi: "सिर", mr: "डोके" },
        hair: { en: "Hair", hi: "बाल", mr: "केस" },
        eyes: { en: "Eyes", hi: "आंखें", mr: "डोळे" },
        cheek: { en: "Cheek", hi: "गाल", mr: "गाल" },
        nose: { en: "Nose", hi: "नाक", mr: "नाक" },
        mouth: { en: "Mouth", hi: "मुंह", mr: "तोंड" },
        ear: { en: "Ear", hi: "कान", mr: "कान" },
        neck: { en: "Neck", hi: "गर्दन", mr: "मान" },
        chest: { en: "Chest", hi: "छाती", mr: "छाती" },
        stomach: { en: "Stomach", hi: "पेट", mr: "पोट" },
        hand: { en: "Hand", hi: "हाथ", mr: "हात" },
        fingers: { en: "Fingers", hi: "उंगलियां", mr: "बोटे" },
        thigh: { en: "Thigh", hi: "जांघ", mr: "मांडी" },
        knee: { en: "Knee", hi: "घुटना", mr: "गुडघा" },
        leg: { en: "Leg", hi: "पैर", mr: "पाय" },
        foot: { en: "Foot", hi: "पैर का पंजा", mr: "पाऊल" }
    };

    // DOM References
    const hotspots = document.querySelectorAll(".hotspot");
    const popup = document.getElementById("popup");
    const popupContent = document.querySelector(".popup-content");
    const popupImg = document.getElementById("popupImg");
    const popupText = document.getElementById("popupText");
    const popupSubLangs = document.getElementById("popupSubLangs");
    const closeBtn = document.getElementById("closeBtn");
    const guidesBtnNav = document.getElementById("guidesBtnNav");
    const langButtons = document.querySelectorAll(".lang-btn");

    let activePopupId = 0;
    const imageCache = {};
    const soundCache = {};
    let activeAudio = null;

    // =========================================================
    // SMART IMAGE DECODING CACHE (ZERO GHOSTING + FAST POPUP)
    // =========================================================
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

    function preloadAllPartImagesIdle() {
        const uniqueUrls = [...new Set(Array.from(hotspots).map((h) => h.dataset.img).filter(Boolean))];
        const schedule = window.requestIdleCallback || ((cb) => setTimeout(cb, 250));

        schedule(async () => {
            const BATCH_SIZE = 4;
            for (let i = 0; i < uniqueUrls.length; i += BATCH_SIZE) {
                const batch = uniqueUrls.slice(i, i + BATCH_SIZE);
                await Promise.all(batch.map((url) => preloadImage(url)));
            }
        });
    }

    function warmHotspotAssets(key, imgUrl) {
        if (imgUrl) preloadImage(imgUrl);

        const audioKey = `${currentLang}_${key}`;
        if (!soundCache[audioKey]) {
            const audio = new Audio(`sounds/${currentLang}/bodyparts/${key}.mp3`);
            audio.preload = "auto";
            soundCache[audioKey] = audio;
        }
    }

    function setPopupImageClean(imgEl, url, altText, popupToken) {
        if (!imgEl || !url) return;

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
    // AUDIO & STAR CELEBRATION
    // =========================================================
    function playSound(partKey) {
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
        const audioKey = `${currentLang}_${partKey}`;
        if (!soundCache[audioKey]) {
            const audio = new Audio(`sounds/${currentLang}/bodyparts/${partKey}.mp3`);
            audio.onerror = () => {
                if (currentLang !== "en") {
                    const fallback = new Audio(`sounds/en/bodyparts/${partKey}.mp3`);
                    soundCache[audioKey] = fallback;
                    activeAudio = fallback;
                    fallback.play().catch(() => {});
                }
            };
            soundCache[audioKey] = audio;
        }
        activeAudio = soundCache[audioKey];
        activeAudio.currentTime = 0;
        activeAudio.play().catch(() => {});
    }

    function celebrate() {
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }
        const symbols = ["⭐", "🌟", "✨", "💫", "🎯"];
        for (let i = 0; i < 8; i++) {
            const star = document.createElement("div");
            star.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            star.style.position = "fixed";
            star.style.left = `${Math.random() * 80 + 10}vw`;
            star.style.top = `${Math.random() * 80 + 10}vh`;
            star.style.fontSize = `${Math.random() * 18 + 20}px`;
            star.style.pointerEvents = "none";
            star.style.zIndex = "10000";
            star.style.transition = "transform 0.9s ease-out, opacity 0.9s ease-out";

            document.body.appendChild(star);

            requestAnimationFrame(() => {
                star.style.transform = "translateY(-95px) scale(1.45)";
                star.style.opacity = "0";
            });

            setTimeout(() => star.remove(), 950);
        }
    }

    // =========================================================
    // LANGUAGE SWITCHING & POPUP LOGIC
    // =========================================================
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

        // Update hotspot aria-labels to active language
        hotspots.forEach((h) => {
            const entry = bodyDictionary[h.dataset.key];
            if (entry) {
                h.setAttribute("aria-label", entry[currentLang]);
            }
        });
    }

    function openBodyPart(key, imgUrl) {
        const entry = bodyDictionary[key];
        const label = entry ? entry[currentLang] : key;
        const popupToken = ++activePopupId;

        if (popupText) popupText.textContent = label;

        if (popupSubLangs && entry) {
            const others = [];
            if (currentLang !== "en") others.push(`English: ${entry.en}`);
            if (currentLang !== "hi") others.push(`हिंदी: ${entry.hi}`);
            if (currentLang !== "mr") others.push(`मराठी: ${entry.mr}`);
            popupSubLangs.textContent = others.join(" • ");
        }

        setPopupImageClean(popupImg, imgUrl, label, popupToken);

        if (popup) popup.classList.remove("hidden");
        playSound(key);
        celebrate();
    }

    function closePopup() {
        activePopupId++;
        if (popup) popup.classList.add("hidden");

        if (popupImg) {
            popupImg.src = BLANK_IMG;
            popupImg.classList.remove("is-loading");
        }
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
    }

    // Event Bindings
    hotspots.forEach((h) => {
        const key = h.dataset.key;
        const imgUrl = h.dataset.img;

        h.addEventListener("pointerenter", () => warmHotspotAssets(key, imgUrl), { passive: true });
        h.addEventListener("touchstart", () => warmHotspotAssets(key, imgUrl), { passive: true });
        h.addEventListener("click", () => openBodyPart(key, imgUrl));
    });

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
    preloadAllPartImagesIdle();
});
