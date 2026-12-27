"use strict";

window.addEventListener("load", function () {
    // 1. LANGUAGE SETUP & TRANSLATIONS
    let uiLang = "hi";
    try {
        uiLang = localStorage.getItem("mySecretLanguage") || "hi";
    } catch (e) {
        uiLang = "hi";
    }
    if (!["en", "hi", "mr"].includes(uiLang)) uiLang = "hi";

    let audioLang = uiLang === "mr" ? "mr" : "hi";

    const uiDictionary = {
        "page-title": {
            en: "✏️ Devanagari Numbers Tracing (१–४०)",
            hi: "✏️ हिंदी नंबर ट्रेसिंग (१–४०)",
            mr: "✏️ मराठी अंक ट्रेसिंग (१–४०)"
        },
        "page-subtitle": {
            en: "Tap any Hindi or Marathi number below to watch the guided pencil trace every curve with audio",
            hi: "पेंसिल से देवनागरी अंक (१–४०) लिखने का सही क्रम और उच्चारण सुनने के लिए किसी भी अंक पर टैप करें",
            mr: "पेन्सिलने मराठी अंक (१–४०) गिरवण्याची योग्य दिशा आणि उच्चार ऐकण्यासाठी कोणत्याही अंकावर टॅप करा"
        },
        "homeBtnNav": { en: "🏠 Home", hi: "🏠 होम", mr: "🏠 मुख्यपृष्ठ" },
        "learningHubNav": { en: "📚 Learning Hub", hi: "📚 लर्निंग हब", mr: "📚 लर्निंग हब" },
        "hubBtnNav": { en: "🎮 Activity Hub", hi: "🎮 एक्टिविटी हब", mr: "🎮 ॲक्टिव्हिटी हब" },
        "englishTraceNav": { en: "✍️ English 1–40", hi: "✍️ इंग्लिश 1–40", mr: "✍️ इंग्रजी 1–40" },
        "parentCornerBtn": { en: "👨‍👩‍👧 Parents Corner", hi: "👨‍👩‍👧 पेरेंट्स कॉर्नर", mr: "👨‍👩‍👧 पालक कोपरा" },
        "btn-next": { en: "Show २१ to ४० ➡️", hi: "२१ से ४० दिखाएं ➡️", mr: "२१ ते ४० दाखवा ➡️" },
        "btn-prev": { en: "⬅️ Show १ to २०", hi: "⬅️ १ से २० दिखाएं", mr: "⬅️ १ ते २० दाखवा" },
        "backBtn": { en: "⬅ Back", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "learnBtn": { en: "🔢 Learn Numbers", hi: "🔢 नंबर सीखें", mr: "🔢 अंक शिका" },
        "countBtn": { en: "🖐️ Count १–४०", hi: "🖐️ गिनती १–४०", mr: "🖐️ मोजणी १–४०" },
        "activitiesBtn": { en: "🎮 Numbers Activities", hi: "🎮 नंबर गतिविधियां", mr: "🎮 अंक खेळ" },
        "footerAbout": { en: "About Us", hi: "हमारे बारे में", mr: "आमच्याबद्दल" },
        "footerTerms": { en: "Terms & Conditions", hi: "नियम और शर्तें", mr: "अटी आणि शर्ती" },
        "footerPrivacy": { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण" },
        "footerRefund": { en: "Refund Policy", hi: "रिफंड नीति", mr: "परतावा धोरण" },
        "footerDisclaimer": { en: "Disclaimer", hi: "अस्वीकरण", mr: "अस्वीकरण" },
        "footerContact": { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा" }
    };

    const devanagariDigitsMap = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
    function toDevanagari(num) {
        return String(num).split("").map((d) => devanagariDigitsMap[d] || d).join("");
    }

    // 2. DEVANAGARI BASE SVG PATHS (0–9 Preserved 100%)
    const devanagariBase = {
        "0": ["M127.55,40.48C152.62,52.03,162.77,83.47,150.22,110.70C137.67,137.93,107.18,150.63,82.10,139.08C57.03,127.52,46.88,96.08,59.43,68.85C71.98,41.63,102.48,28.92,127.55,40.48z"],
        "1": ["M102.91,90.91C9.09,63.64,100.00,-18.18,125.75,60.00Q118.18,90.91,73.63,112.43", "M81.82,109.09C103.08,136.36,141.78,145.45,120.26,181.82"],
        "2": ["M66.67,50.92C122.22,0.00,188.89,100.00,77.78,119.26", "M90.03,118.35C30.00,130.00,77.78,29.07,130.00,180.00"],
        "3": ["M63.64,45.45C118.18,0.00,166.60,72.73,81.82,84.34", "M90.24,82.80C145.45,73.14,163.64,145.45,81.82,136.36", "M90.91,136.36C45.45,143.56,81.82,52.54,113.26,177.62"],
        "4": ["M44.71,38.33C100.00,77.68,177.78,157.59,103.13,162.07", "M105.05,161.90C40.00,155.95,111.15,73.08,154.43,40.00"],
        "5": ["M66.67,27.78C35.63,66.67,85.71,171.43,132.68,100.00", "M130.00,104.00C166.67,41.67,50.99,47.37,158.33,183.33"],
        "6": ["M123.33,26.67C25.00,1.25,50.00,100.78,131.90,75.00", "M130.19,75.47C9.09,73.24,87.50,175.00,137.50,130.67", "M136.31,131.85C166.67,100.00,72.99,88.46,150.00,184.62"],
        "7": ["M40.92,32.68C55.56,188.89,157.14,214.29,160.42,104.64", "M160.43,111.07C157.14,-28.57,0.00,81.82,157.87,133.33"],
        "8": ["M130.92,32.91C0.00,115.82,77.78,211.11,145.45,145.45"],
        "9": ["M77.05,93.09C140.00,113.86,150.90,23.57,76.19,28.57", "M79.64,28.57C30.00,31.13,77.78,111.11,125.00,143.75", "M116.67,137.81Q143.75,156.25,115.20,174.39"]
    };

    function shiftPath(path, shiftX) {
        return path.replace(/([-\d.]+)[,\s]+([-\d.]+)/g, (match, x, y) => `${parseFloat(x) + shiftX} ${y}`);
    }

    const numberData = [];
    for (let i = 1; i <= 40; i++) {
        const strNum = i.toString();
        const finalPaths =
            strNum.length === 1
                ? devanagariBase[strNum].map((p) => shiftPath(p, 0))
                : [
                      ...devanagariBase[strNum[0]].map((p) => shiftPath(p, -50)),
                      ...devanagariBase[strNum[1]].map((p) => shiftPath(p, 50))
                  ];
        numberData.push({
            number: strNum,
            devLabel: toDevanagari(i),
            paths: finalPaths,
            audioFile: `${i}.mp3`
        });
    }

    // 3. DOM REFERENCES & AUDIO
    const gridContainer = document.getElementById("number-grid");
    const btnPrev = document.getElementById("btn-prev");
    const btnNext = document.getElementById("btn-next");
    const langButtons = document.querySelectorAll(".lang-btn");

    let currentAudio = null;
    const scribbleAudio = new Audio("sounds/scribble.mp3");
    scribbleAudio.loop = true;

    const pencilSVG = `
        <svg width="40" height="40" x="-5" y="-35" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M7.127 22.562l-7.127 1.438 1.438-7.128 5.689 5.69zm1.414-1.414l11.228-11.225-5.69-5.692-11.227 11.227 5.689 5.69zm9.768-21.148l-2.816 2.817 5.691 5.691 2.816-2.819-5.691-5.689z" fill="#FFC107" stroke="#333" stroke-width="1"/>
        </svg>
    `;

    function stopScribble() {
        scribbleAudio.pause();
        scribbleAudio.currentTime = 0;
    }

    function playNumberAudio(audioFile) {
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }
        currentAudio = new Audio(`sounds/${audioLang}/numbers/${audioFile}`);
        currentAudio.onerror = () => {
            if (audioLang !== "hi") {
                currentAudio = new Audio(`sounds/hi/numbers/${audioFile}`);
                currentAudio.play().catch(() => {});
            }
        };
        currentAudio.play().catch(() => {});
    }

    // 4. ANIMATION HELPERS
    function animateSingleStroke(path, pencilGroup, duration, cardElement) {
        return new Promise((resolve) => {
            const length = path.getTotalLength();
            let startTime = null;
            pencilGroup.style.display = "block";
            scribbleAudio.play().catch(() => {});

            function step(timestamp) {
                if (cardElement.dataset.animating !== "true") {
                    stopScribble();
                    return resolve(false);
                }
                if (!startTime) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / duration, 1);
                const ease = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
                path.style.strokeDashoffset = length - length * ease;

                const point = path.getPointAtLength(length * ease);
                pencilGroup.setAttribute("transform", `translate(${point.x}, ${point.y})`);

                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    stopScribble();
                    resolve(true);
                }
            }
            requestAnimationFrame(step);
        });
    }

    function closeCard(card) {
        card.classList.remove("active");
        card.dataset.animating = "false";
        stopScribble();
        const pencilGroup = card.querySelector(".pencil-group");
        if (pencilGroup) pencilGroup.style.display = "none";

        const lines = card.querySelectorAll(".tracing-line");
        if (card.dataset.finished === "true") {
            lines.forEach((line) => { line.style.strokeDashoffset = "0"; });
        } else {
            lines.forEach((line) => { line.style.strokeDashoffset = line.getTotalLength(); });
        }
    }

    async function openCard(cardElement, itemData) {
        cardElement.classList.add("active");
        cardElement.dataset.animating = "true";
        cardElement.dataset.finished = "false";

        playNumberAudio(itemData.audioFile);

        const lines = cardElement.querySelectorAll(".tracing-line");
        lines.forEach((line) => { line.style.strokeDashoffset = line.getTotalLength(); });
        const pencilGroup = cardElement.querySelector(".pencil-group");

        await new Promise((r) => setTimeout(r, 400));

        for (let i = 0; i < lines.length; i++) {
            if (cardElement.dataset.animating !== "true") return;
            const completed = await animateSingleStroke(lines[i], pencilGroup, 1000, cardElement);
            if (!completed) return;
            await new Promise((r) => setTimeout(r, 200));
        }

        if (cardElement.dataset.animating === "true") {
            cardElement.dataset.finished = "true";
            cardElement.dataset.animating = "false";
            pencilGroup.style.display = "none";
        }
    }

    // 5. LANGUAGE & GRID RENDERING
    function applyLanguage(lang) {
        uiLang = ["en", "hi", "mr"].includes(lang) ? lang : "hi";
        audioLang = uiLang === "mr" ? "mr" : "hi";

        try {
            localStorage.setItem("mySecretLanguage", uiLang);
        } catch (e) {}

        langButtons.forEach((btn) => {
            const isActive = btn.dataset.lang === uiLang;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });

        for (const id in uiDictionary) {
            const el = document.getElementById(id);
            if (el && uiDictionary[id][uiLang]) {
                el.textContent = uiDictionary[id][uiLang];
            }
        }
    }

    function renderGrid(startIndex, endIndex) {
        if (!gridContainer) return;
        gridContainer.innerHTML = "";
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }
        stopScribble();

        numberData.slice(startIndex, endIndex).forEach((item) => {
            const cardElement = document.createElement("div");
            cardElement.className = "card";
            cardElement.setAttribute("role", "button");
            cardElement.setAttribute("tabindex", "0");
            cardElement.setAttribute("aria-label", `Trace Devanagari number ${item.devLabel} (${item.number})`);
            cardElement.dataset.animating = "false";
            cardElement.dataset.finished = "false";

            const guidePaths = item.paths.map((p) => `<path class="guide-line" d="${p}"></path>`).join("");
            const tracingPaths = item.paths.map((p) => `<path class="tracing-line" d="${p}"></path>`).join("");

            cardElement.innerHTML = `
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    ${guidePaths}
                    ${tracingPaths}
                    <g class="pencil-group" style="display: none;">
                        ${pencilSVG}
                    </g>
                </svg>
            `;

            gridContainer.appendChild(cardElement);

            const lines = cardElement.querySelectorAll(".tracing-line");
            lines.forEach((line) => {
                const length = line.getTotalLength();
                line.style.strokeDasharray = length;
                line.style.strokeDashoffset = length;
            });

            const toggleCard = (e) => {
                e.stopPropagation();
                if (cardElement.classList.contains("active")) {
                    closeCard(cardElement);
                    return;
                }
                document.querySelectorAll(".card.active").forEach((c) => closeCard(c));
                openCard(cardElement, item);
            };

            cardElement.addEventListener("click", toggleCard);
            cardElement.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleCard(e);
                }
            });
        });
    }

    // Event Bindings
    langButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (btn.dataset.lang !== uiLang) applyLanguage(btn.dataset.lang);
        });
    });

    if (btnNext) {
        btnNext.addEventListener("click", () => {
            renderGrid(20, 40);
            btnNext.style.display = "none";
            if (btnPrev) btnPrev.style.display = "inline-block";
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    if (btnPrev) {
        btnPrev.addEventListener("click", () => {
            renderGrid(0, 20);
            btnPrev.style.display = "none";
            if (btnNext) btnNext.style.display = "inline-block";
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    document.addEventListener("click", () => {
        document.querySelectorAll(".card.active").forEach((c) => closeCard(c));
    });

    // Initialize
    applyLanguage(uiLang);
    renderGrid(0, 20);
});
