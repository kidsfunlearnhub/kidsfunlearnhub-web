"use strict";

document.addEventListener("DOMContentLoaded", () => {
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

    const soundCache = {};
    let activeAudio = null;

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

        letters.slice(start, end).forEach((name) => {
            const card = document.createElement("div");
            card.className = "card";
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");
            card.setAttribute("aria-label", `Learn letter ${name.toUpperCase()} (${abcDict[name].en})`);

            card.innerHTML = `
                <img src="images/abc/letters/${name}.webp" alt="${name.toUpperCase()}" loading="lazy">
                <p class="big-text bouncing">${name}</p>
            `;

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

    function showLetter(name) {
        const entry = abcDict[name];
        if (!entry) return;

        if (popupImgLetter) {
            popupImgLetter.src = `images/abc/letters/${name}.webp`;
            popupImgLetter.alt = `Letter ${name.toUpperCase()}`;
        }
        if (popupImgWord) {
            popupImgWord.src = `images/abc/words/${name}.webp`;
            popupImgWord.alt = entry.en;
        }
        if (popupName) popupName.textContent = entry[currentLang];

        if (popupSubLangs) {
            const others = [];
            if (currentLang !== "en") others.push(entry.en);
            if (currentLang !== "hi") others.push(`हिंदी: ${entry.hi}`);
            if (currentLang !== "mr") others.push(`मराठी: ${entry.mr}`);
            popupSubLangs.textContent = others.join(" • ");
        }

        if (popup) popup.classList.remove("hidden");
        playLetterAudio(name);

        if (typeof confetti === "function") {
            confetti({ particleCount: 95, spread: 95, origin: { y: 0.6 }, disableForReducedMotion: true });
        }
    }

    function closePopup() {
        if (popup) popup.classList.add("hidden");
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
    }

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
