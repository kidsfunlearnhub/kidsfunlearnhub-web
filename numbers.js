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
        "page-title": { en: "🔢 Learn Numbers (1–40)", hi: "🔢 नंबर सीखें (१–४०)", mr: "🔢 अंक शिका (१–४०)" },
        "page-subtitle": {
            en: "Tap any number card to see matching objects and hear its name in English, Hindi, or Marathi",
            hi: "किसी भी अंक पर टैप करें—उतनी ही वस्तुएं गिनें और सही उच्चारण सुनें",
            mr: "कोणत्याही अंकावर टॅप करा—तेवढ्याच वस्तू पहा आणि अचूक उच्चार ऐका"
        },
        "homeBtnNav": { en: "🏠 Home", hi: "🏠 होम", mr: "🏠 मुख्यपृष्ठ" },
        "learningHubNav": { en: "📚 Learning Hub", hi: "📚 लर्निंग हब", mr: "📚 लर्निंग हब" },
        "hubBtnNav": { en: "🎮 Activity Hub", hi: "🎮 एक्टिविटी हब", mr: "🎮 ॲक्टिव्हिटी हब" },
        "guidesBtnNav": { en: "📖 Parents Guides", hi: "📖 पेरेंट्स गाइड्स", mr: "📖 पालक मार्गदर्शक" },
        "parentCornerBtn": { en: "👨‍👩‍👧 Parents Corner", hi: "👨‍👩‍👧 पेरेंट्स कॉर्नर", mr: "👨‍👩‍👧 पालक कोपरा" },
        "backBtn": { en: "⬅ Back", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "countBtn": { en: "🖐️ Count 1–40", hi: "🖐️ गिनती १–४०", mr: "🖐️ मोजणी १–४०" },
        "traceBtn": { en: "✏️ Number Tracing", hi: "✏️ अंक ट्रेसिंग", mr: "✏️ अंक ट्रेसिंग" },
        "activitiesBtn": { en: "🎮 Numbers Activities", hi: "🎮 नंबर गतिविधियां", mr: "🎮 अंक खेळ" },
        "closePopupBtn": { en: "Close ✖", hi: "बंद करें ✖", mr: "बंद करा ✖" },
        "footerAbout": { en: "About Us", hi: "हमारे बारे में", mr: "आमच्याबद्दल" },
        "footerTerms": { en: "Terms & Conditions", hi: "नियम और शर्तें", mr: "अटी आणि शर्ती" },
        "footerPrivacy": { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण" },
        "footerRefund": { en: "Refund Policy", hi: "रिफंड नीति", mr: "परतावा धोरण" },
        "footerDisclaimer": { en: "Disclaimer", hi: "अस्वीकरण", mr: "अस्वीकरण" },
        "footerContact": { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा" }
    };

    const numbersDict = {
        "1": { en: "One", hi: "एक", mr: "एक" }, "2": { en: "Two", hi: "दो", mr: "दोन" },
        "3": { en: "Three", hi: "तीन", mr: "तीन" }, "4": { en: "Four", hi: "चार", mr: "चार" },
        "5": { en: "Five", hi: "पांच", mr: "पाच" }, "6": { en: "Six", hi: "छह", mr: "सहा" },
        "7": { en: "Seven", hi: "सात", mr: "सात" }, "8": { en: "Eight", hi: "आठ", mr: "आठ" },
        "9": { en: "Nine", hi: "नौ", mr: "नऊ" }, "10": { en: "Ten", hi: "दस", mr: "दहा" },
        "11": { en: "Eleven", hi: "ग्यारह", mr: "अकरा" }, "12": { en: "Twelve", hi: "बारह", mr: "बारा" },
        "13": { en: "Thirteen", hi: "तेरह", mr: "तेरा" }, "14": { en: "Fourteen", hi: "चौदह", mr: "चौदा" },
        "15": { en: "Fifteen", hi: "पंद्रह", mr: "पंधरा" }, "16": { en: "Sixteen", hi: "सोलह", mr: "सोळा" },
        "17": { en: "Seventeen", hi: "सत्रह", mr: "सतरा" }, "18": { en: "Eighteen", hi: "अठारह", mr: "अठरा" },
        "19": { en: "Nineteen", hi: "उन्नीस", mr: "एकोणीस" }, "20": { en: "Twenty", hi: "बीस", mr: "वीस" },
        "21": { en: "Twenty-one", hi: "इक्कीस", mr: "एकवीस" }, "22": { en: "Twenty-two", hi: "बाईस", mr: "बावीस" },
        "23": { en: "Twenty-three", hi: "तेईस", mr: "तेवीस" }, "24": { en: "Twenty-four", hi: "चौबीस", mr: "चोवीस" },
        "25": { en: "Twenty-five", hi: "पच्चीस", mr: "पंचवीस" }, "26": { en: "Twenty-six", hi: "छब्बीस", mr: "सव्वीस" },
        "27": { en: "Twenty-seven", hi: "सत्ताईस", mr: "सत्तावीस" }, "28": { en: "Twenty-eight", hi: "अट्ठाईस", mr: "अठ्ठावीस" },
        "29": { en: "Twenty-nine", hi: "उन्तीस", mr: "एकोणतीस" }, "30": { en: "Thirty", hi: "तीस", mr: "तीस" },
        "31": { en: "Thirty-one", hi: "इकतीस", mr: "एकतीस" }, "32": { en: "Thirty-two", hi: "बत्तीस", mr: "बत्तीस" },
        "33": { en: "Thirty-three", hi: "तैंतीस", mr: "तेहतीस" }, "34": { en: "Thirty-four", hi: "चौंतीस", mr: "चौतीस" },
        "35": { en: "Thirty-five", hi: "पैंतीस", mr: "पस्तीस" }, "36": { en: "Thirty-six", hi: "छत्तीस", mr: "छत्तीस" },
        "37": { en: "Thirty-seven", hi: "सैंतीस", mr: "सदतीस" }, "38": { en: "Thirty-eight", hi: "अड़तीस", mr: "अडतीस" },
        "39": { en: "Thirty-nine", hi: "उनतालीस", mr: "एकोणचाळीस" }, "40": { en: "Forty", hi: "चालीस", mr: "चाळीस" }
    };

    const availableImages = [
        "images/numberscount/sparrow.webp", "images/numberscount/tiger.webp", "images/numberscount/lion.webp",
        "images/numberscount/elephant.webp", "images/numberscount/dog.webp", "images/numberscount/ant.webp",
        "images/numberscount/butterfly.webp", "images/numberscount/t1.webp", "images/numberscount/capsicum.webp",
        "images/numberscount/cat.webp", "images/numberscount/17.webp", "images/numberscount/parrot.webp",
        "images/numberscount/pigeon.webp", "images/numberscount/cow.webp", "images/numberscount/guava.webp",
        "images/numberscount/housefly.webp", "images/numberscount/ladybug.webp", "images/numberscount/lotus.webp",
        "images/numberscount/monkey.webp", "images/numberscount/8.webp", "images/numberscount/onion.webp",
        "images/numberscount/panda.webp", "images/numberscount/potato.webp", "images/numberscount/rabbit.webp",
        "images/numberscount/rose.webp", "images/numberscount/beetroot.webp", "images/numberscount/okra.webp",
        "images/numberscount/9.webp", "images/numberscount/10.webp", "images/numberscount/13.webp",
        "images/numberscount/14.webp", "images/numberscount/18.webp", "images/numberscount/22.webp",
        "images/numberscount/23.webp", "images/numberscount/24.webp", "images/numberscount/star.webp",
        "images/numberscount/sunflower.webp", "images/numberscount/th2.webp", "images/numberscount/zinnia.webp"
    ];

    const numberImages = {};
    for (let i = 1; i <= 40; i++) {
        numberImages[String(i)] = availableImages[(i - 1) % availableImages.length];
    }

    const numbers = Object.keys(numbersDict);
    const PAGE_SIZE = 20;
    const totalPages = Math.ceil(numbers.length / PAGE_SIZE);
    let currentPage = 0;
    let activePopupId = 0;
    let preloadSessionId = 0;

    // DOM References
    const grid = document.getElementById("numberGrid");
    const popup = document.getElementById("popup");
    const popupImgDigit = document.getElementById("popupImgDigit");
    const popupRepeatedObjects = document.getElementById("popupRepeatedObjects");
    const popupName = document.getElementById("popupName");
    const popupSubLangs = document.getElementById("popupSubLangs");
    const nextBtn = document.getElementById("nextBtn");
    const pageIndicator = document.getElementById("pageIndicator");
    const closePopupBtn = document.getElementById("closePopupBtn");
    const traceBtn = document.getElementById("traceBtn");
    const guidesBtnNav = document.getElementById("guidesBtnNav");
    const langButtons = document.querySelectorAll(".lang-btn");

    // =========================================================
    // SMART IMAGE DECODING CACHE (ZERO BLANK BOX + FAST POPUP)
    // =========================================================
    const imageCache = {}; // url -> { ready: boolean, img: Image, promise: Promise }
    const soundCache = {};
    let activeAudio = null;

    function getDigitSrc(num) {
        const folder = currentLang === "hi" || currentLang === "mr" ? "devanagari" : "en";
        return `images/numbers/digits/${folder}/${num}.webp`;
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

    // Silently preload visible page's 20 object + digit images in small batches
    function preloadPageAssets(pageNums) {
        const token = ++preloadSessionId;
        const schedule = window.requestIdleCallback || ((cb) => setTimeout(cb, 250));

        schedule(async () => {
            const BATCH_SIZE = 4;
            for (let i = 0; i < pageNums.length; i += BATCH_SIZE) {
                if (token !== preloadSessionId) return;
                const batch = pageNums.slice(i, i + BATCH_SIZE);
                await Promise.all(
                    batch.map((num) => Promise.all([preloadImage(getDigitSrc(num)), preloadImage(numberImages[num])]))
                );
            }
        });
    }

    // Pre-warm single card on touchstart / hover for instant popup response
    function warmCardAssets(num) {
        preloadImage(getDigitSrc(num));
        preloadImage(numberImages[num]);

        const key = `${currentLang}_${num}`;
        if (!soundCache[key]) {
            const audio = new Audio(`sounds/${currentLang}/numbers/${num}.mp3`);
            audio.preload = "auto";
            soundCache[key] = audio;
        }
    }

    function setPopupDigitClean(imgEl, url, altText, popupToken) {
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

    function buildObjectsFragment(url, limit, dynamicSize) {
        const frag = document.createDocumentFragment();
        for (let i = 0; i < limit; i++) {
            const img = document.createElement("img");
            img.src = url;
            img.alt = "";
            img.className = "mini-count-img";
            img.style.width = `${dynamicSize}px`;
            img.style.height = `${dynamicSize}px`;
            frag.appendChild(img);
        }
        return frag;
    }

    function renderPopupObjectsClean(containerEl, url, limit, dynamicSize, popupToken) {
        if (!containerEl) return;

        // Instant path: image already decoded in RAM -> zero delay, single paint
        if (imageCache[url] && imageCache[url].ready) {
            containerEl.classList.remove("is-loading");
            containerEl.innerHTML = "";
            containerEl.appendChild(buildObjectsFragment(url, limit, dynamicSize));
            return;
        }

        // Slow network fallback: clear old objects & show shimmer until decoded
        containerEl.innerHTML = "";
        containerEl.classList.add("is-loading");

        preloadImage(url).then((ok) => {
            if (popupToken !== activePopupId) return;
            containerEl.classList.remove("is-loading");
            if (ok) {
                containerEl.innerHTML = "";
                containerEl.appendChild(buildObjectsFragment(url, limit, dynamicSize));
            }
        });
    }

    // =========================================================
    // AUDIO ENGINE
    // =========================================================
    function playNumberAudio(num) {
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
        const key = `${currentLang}_${num}`;
        if (!soundCache[key]) {
            soundCache[key] = new Audio(`sounds/${currentLang}/numbers/${num}.mp3`);
        }
        activeAudio = soundCache[key];
        activeAudio.currentTime = 0;
        activeAudio.play().catch(() => {});
    }

    // =========================================================
    // GRID & LANGUAGE RENDERING
    // =========================================================
    function updatePaginationUI() {
        const isSecondPage = currentPage === 1;
        if (pageIndicator) {
            if (currentLang === "hi") {
                pageIndicator.textContent = isSecondPage ? "पेज 2 / 2 (२१–४०)" : "पेज 1 / 2 (१–२०)";
            } else if (currentLang === "mr") {
                pageIndicator.textContent = isSecondPage ? "पान 2 / 2 (२१–४०)" : "पान 1 / 2 (१–२०)";
            } else {
                pageIndicator.textContent = isSecondPage ? "Page 2 of 2 (21–40)" : "Page 1 of 2 (1–20)";
            }
        }
        if (nextBtn) {
            if (currentLang === "hi") {
                nextBtn.textContent = isSecondPage ? "⬅ १ से २० देखें" : "➡ २१ से ४० देखें";
            } else if (currentLang === "mr") {
                nextBtn.textContent = isSecondPage ? "⬅ १ ते २० पहा" : "➡ २१ ते ४० पहा";
            } else {
                nextBtn.textContent = isSecondPage ? "⬅ Back to Numbers (1–20)" : "➡ Next Numbers (21–40)";
            }
        }
    }

    function loadPage() {
        if (!grid) return;
        grid.innerHTML = "";

        const start = currentPage * PAGE_SIZE;
        const end = start + PAGE_SIZE;
        const pageNums = numbers.slice(start, end);

        pageNums.forEach((num) => {
            const card = document.createElement("div");
            card.className = "card";
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");
            const label = numbersDict[num][currentLang];
            card.setAttribute("aria-label", `Learn number ${num} (${label})`);

            card.innerHTML = `
                <img src="${getDigitSrc(num)}" alt="${num}" decoding="async">
                <p class="card-word">${label}</p>
            `;

            card.addEventListener("pointerenter", () => warmCardAssets(num), { passive: true });
            card.addEventListener("touchstart", () => warmCardAssets(num), { passive: true });
            card.addEventListener("click", () => showNumber(num));
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    showNumber(num);
                }
            });
            grid.appendChild(card);
        });

        updatePaginationUI();
        preloadPageAssets(pageNums);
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

        if (traceBtn) {
            traceBtn.href = currentLang === "hi" || currentLang === "mr" ? "devnagaarinumberstrace.html" : "numberstrace.html";
        }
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
    function showNumber(num) {
        num = String(num);
        const entry = numbersDict[num];
        if (!entry) return;

        const popupToken = ++activePopupId;
        const limit = parseInt(num, 10);
        const isMobile = window.innerWidth <= 500;
        let dynamicSize = 100;

        if (limit <= 4) dynamicSize = isMobile ? 78 : 96;
        else if (limit <= 9) dynamicSize = isMobile ? 58 : 68;
        else if (limit <= 16) dynamicSize = isMobile ? 44 : 54;
        else if (limit <= 25) dynamicSize = isMobile ? 34 : 44;
        else dynamicSize = isMobile ? 28 : 36;

        if (popupName) popupName.textContent = entry[currentLang];

        if (popupSubLangs) {
            const others = [];
            if (currentLang !== "en") others.push(`English: ${entry.en}`);
            if (currentLang !== "hi") others.push(`हिंदी: ${entry.hi}`);
            if (currentLang !== "mr") others.push(`मराठी: ${entry.mr}`);
            popupSubLangs.textContent = others.join(" • ");
        }

        // Clean swap before showing popup (zero ghost image, zero blank box hang)
        setPopupDigitClean(popupImgDigit, getDigitSrc(num), `Number ${num}`, popupToken);
        renderPopupObjectsClean(popupRepeatedObjects, numberImages[num], limit, dynamicSize, popupToken);

        if (popup) popup.classList.remove("hidden");
        playNumberAudio(num);

        if (typeof confetti === "function") {
            confetti({ particleCount: 95, spread: 95, origin: { y: 0.6 }, disableForReducedMotion: true });
        }
    }

    function closePopup() {
        activePopupId++;
        if (popup) popup.classList.add("hidden");

        if (popupImgDigit) {
            popupImgDigit.src = BLANK_IMG;
            popupImgDigit.classList.remove("is-loading");
        }
        if (popupRepeatedObjects) {
            popupRepeatedObjects.innerHTML = "";
            popupRepeatedObjects.classList.remove("is-loading");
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
