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
        "page-title": { en: "🖐️ Count Numbers 1 to 40", hi: "🖐️ गिनती सीखें (१–४०)", mr: "🖐️ मोजणी शिका (१–४०)" },
        "page-subtitle": {
            en: "Tap any number to watch colorful pictures appear one by one while counting aloud",
            hi: "किसी भी अंक पर टैप करें—चित्र एक-एक करके आएंगे और आवाज़ के साथ गिनती होगी",
            mr: "कोणत्याही अंकावर टॅप करा—चित्रे एक-एक करून येतील आणि आवाजासोबत मोजणी होईल"
        },
        "homeBtnNav": { en: "🏠 Home", hi: "🏠 होम", mr: "🏠 मुख्यपृष्ठ" },
        "learningHubNav": { en: "📚 Learning Hub", hi: "📚 लर्निंग हब", mr: "📚 लर्निंग हब" },
        "hubBtnNav": { en: "🎮 Activity Hub", hi: "🎮 एक्टिविटी हब", mr: "🎮 ॲक्टिव्हिटी हब" },
        "guidesBtnNav": { en: "📖 Parents Guides", hi: "📖 पेरेंट्स गाइड्स", mr: "📖 पालक मार्गदर्शक" },
        "parentCornerBtn": { en: "👨‍👩‍👧 Parents Corner", hi: "👨‍👩‍👧 पेरेंट्स कॉर्नर", mr: "👨‍👩‍👧 पालक कोपरा" },
        "btnNext": { en: "21 to 40 ➡️", hi: "२१ से ४० ➡️", mr: "२१ ते ४० ➡️" },
        "btnPrev": { en: "⬅️ 1 to 20", hi: "⬅️ १ से २०", mr: "⬅️ १ ते २०" },
        "closeHint": { en: "Tap here to close ✖", hi: "बंद करने के लिए टैप करें ✖", mr: "बंद करण्यासाठी टॅप करा ✖" },
        "backBtn": { en: "⬅ Back", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "learnBtn": { en: "🔢 Learn Numbers", hi: "🔢 नंबर सीखें", mr: "🔢 अंक शिका" },
        "traceBtn": { en: "✏️ Trace Numbers", hi: "✏️ अंक ट्रेसिंग", mr: "✏️ अंक ट्रेसिंग" },
        "activitiesBtn": { en: "🎮 Numbers Activities", hi: "🎮 नंबर गतिविधियां", mr: "🎮 अंक खेळ" },
        "footerAbout": { en: "About Us", hi: "हमारे बारे में", mr: "आमच्याबद्दल" },
        "footerTerms": { en: "Terms & Conditions", hi: "नियम और शर्तें", mr: "अटी आणि शर्ती" },
        "footerPrivacy": { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण" },
        "footerRefund": { en: "Refund Policy", hi: "रिफंड नीति", mr: "परतावा धोरण" },
        "footerDisclaimer": { en: "Disclaimer", hi: "अस्वीकरण", mr: "अस्वीकरण" },
        "footerContact": { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा" }
    };

    const numbersDict = {
        1: { en: "One", hi: "एक", mr: "एक" }, 2: { en: "Two", hi: "दो", mr: "दोन" },
        3: { en: "Three", hi: "तीन", mr: "तीन" }, 4: { en: "Four", hi: "चार", mr: "चार" },
        5: { en: "Five", hi: "पांच", mr: "पाच" }, 6: { en: "Six", hi: "छह", mr: "सहा" },
        7: { en: "Seven", hi: "सात", mr: "सात" }, 8: { en: "Eight", hi: "आठ", mr: "आठ" },
        9: { en: "Nine", hi: "नौ", mr: "नऊ" }, 10: { en: "Ten", hi: "दस", mr: "दहा" },
        11: { en: "Eleven", hi: "ग्यारह", mr: "अकरा" }, 12: { en: "Twelve", hi: "बारह", mr: "बारा" },
        13: { en: "Thirteen", hi: "तेरह", mr: "तेरा" }, 14: { en: "Fourteen", hi: "चौदह", mr: "चौदा" },
        15: { en: "Fifteen", hi: "पंद्रह", mr: "पंधरा" }, 16: { en: "Sixteen", hi: "सोलह", mr: "सोळा" },
        17: { en: "Seventeen", hi: "सत्रह", mr: "सतरा" }, 18: { en: "Eighteen", hi: "अठारह", mr: "अठरा" },
        19: { en: "Nineteen", hi: "उन्नीस", mr: "एकोणीस" }, 20: { en: "Twenty", hi: "बीस", mr: "वीस" },
        21: { en: "Twenty-one", hi: "इक्कीस", mr: "एकवीस" }, 22: { en: "Twenty-two", hi: "बाईस", mr: "बावीस" },
        23: { en: "Twenty-three", hi: "तेईस", mr: "तेवीस" }, 24: { en: "Twenty-four", hi: "चौबीस", mr: "चोवीस" },
        25: { en: "Twenty-five", hi: "पच्चीस", mr: "पंचवीस" }, 26: { en: "Twenty-six", hi: "छब्बीस", mr: "सव्वीस" },
        27: { en: "Twenty-seven", hi: "सत्ताईस", mr: "सत्तावीस" }, 28: { en: "Twenty-eight", hi: "अट्ठाईस", mr: "अठ्ठावीस" },
        29: { en: "Twenty-nine", hi: "उन्तीस", mr: "एकोणतीस" }, 30: { en: "Thirty", hi: "तीस", mr: "तीस" },
        31: { en: "Thirty-one", hi: "इकतीस", mr: "एकतीस" }, 32: { en: "Thirty-two", hi: "बत्तीस", mr: "बत्तीस" },
        33: { en: "Thirty-three", hi: "तैंतीस", mr: "तेहतीस" }, 34: { en: "Thirty-four", hi: "चौंतीस", mr: "चौतीस" },
        35: { en: "Thirty-five", hi: "पैंतीस", mr: "पस्तीस" }, 36: { en: "Thirty-six", hi: "छत्तीस", mr: "छत्तीस" },
        37: { en: "Thirty-seven", hi: "सैंतीस", mr: "सदतीस" }, 38: { en: "Thirty-eight", hi: "अड़तीस", mr: "अडतीस" },
        39: { en: "Thirty-nine", hi: "उनतालीस", mr: "एकोणचाळीस" }, 40: { en: "Forty", hi: "चालीस", mr: "चाळीस" }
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
        numberImages[i] = availableImages[(i - 1) % availableImages.length];
    }

    const grid = document.getElementById("numbersGrid");
    const overlay = document.getElementById("counterOverlay");
    const square = document.getElementById("counterSquare");
    const circle = document.getElementById("counterCircle");
    const counterValue = document.getElementById("counterValue");
    const imageContainer = document.getElementById("imageContainer");
    const popupName = document.getElementById("popupName");
    const btnPrev = document.getElementById("btnPrev");
    const btnNext = document.getElementById("btnNext");
    const closeHint = document.getElementById("closeHint");
    const traceBtn = document.getElementById("traceBtn");
    const guidesBtnNav = document.getElementById("guidesBtnNav");
    const langButtons = document.querySelectorAll(".lang-btn");

    const soundCache = {};
    let activeAudio = null;
    let countInterval = null;
    let currentPage = 0;
    const PAGE_SIZE = 20;

    function getLocalDigit(num) {
        if (currentLang === "hi" || currentLang === "mr") {
            const devanagariDigits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
            return String(num).split("").map((d) => devanagariDigits[d] || d).join("");
        }
        return String(num);
    }

    function playCountAudio(num) {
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

    function renderGrid() {
        if (!grid) return;
        grid.innerHTML = "";

        const startNum = currentPage * PAGE_SIZE + 1;
        const endNum = startNum + PAGE_SIZE - 1;

        for (let i = startNum; i <= endNum; i++) {
            const card = document.createElement("div");
            card.className = "card";
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");
            card.setAttribute("aria-label", `Count to ${i}`);
            card.textContent = getLocalDigit(i);

            card.addEventListener("click", () => startCounting(i));
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    startCounting(i);
                }
            });
            grid.appendChild(card);
        }

        if (btnPrev) btnPrev.style.display = currentPage === 0 ? "none" : "inline-block";
        if (btnNext) btnNext.style.display = currentPage === 1 ? "none" : "inline-block";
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

        renderGrid();
    }

    function randomGradient() {
        return `linear-gradient(135deg, hsl(${Math.random() * 360}, 85%, 55%), hsl(${Math.random() * 360}, 85%, 45%))`;
    }

    function startCounting(finalNumber) {
        clearInterval(countInterval);
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }

        let count = 0;
        counterValue.textContent = getLocalDigit(0);
        imageContainer.innerHTML = "";
        popupName.textContent = "";

        overlay.classList.remove("hidden");

        countInterval = setInterval(() => {
            count++;
            counterValue.textContent = getLocalDigit(count);
            playCountAudio(count);
            circle.style.background = randomGradient();

            const img = document.createElement("img");
            img.src = numberImages[finalNumber];
            img.alt = "";
            img.className = "countImg";
            imageContainer.appendChild(img);

            if (count === finalNumber) {
                clearInterval(countInterval);
                popupName.textContent = numbersDict[finalNumber][currentLang];
                if (typeof confetti === "function") {
                    confetti({ particleCount: 140, spread: 95, origin: { y: 0.6 }, disableForReducedMotion: true });
                }
            }
        }, 600);
    }

    function closeOverlay() {
        clearInterval(countInterval);
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
        overlay.classList.add("hidden");
        setTimeout(() => {
            imageContainer.innerHTML = "";
            popupName.textContent = "";
        }, 250);
    }

    langButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (btn.dataset.lang !== currentLang) applyLanguage(btn.dataset.lang);
        });
    });

    if (btnNext) {
        btnNext.addEventListener("click", () => {
            currentPage = 1;
            renderGrid();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    if (btnPrev) {
        btnPrev.addEventListener("click", () => {
            currentPage = 0;
            renderGrid();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    if (overlay) overlay.addEventListener("click", closeOverlay);
    if (square) square.addEventListener("click", (e) => e.stopPropagation());
    if (closeHint) {
        closeHint.addEventListener("click", (e) => {
            e.stopPropagation();
            closeOverlay();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && overlay && !overlay.classList.contains("hidden")) {
            closeOverlay();
        }
    });

    applyLanguage(currentLang);
});
