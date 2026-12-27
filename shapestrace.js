"use strict";

window.addEventListener("load", function () {
    let currentLang = "en";
    try {
        currentLang = localStorage.getItem("mySecretLanguage") || "en";
    } catch (e) {
        currentLang = "en";
    }
    if (!["en", "hi", "mr"].includes(currentLang)) currentLang = "en";

    const uiDictionary = {
        "page-title": { en: "✏️ Shape Tracing", hi: "✏️ आकार ट्रेसिंग", mr: "✏️ आकार ट्रेसिंग" },
        "page-subtitle": {
            en: "Tap any shape below to watch the guided pencil trace its edges and curves with audio",
            hi: "पेंसिल से आकार बनाने की सही दिशा देखने और उच्चारण सुनने के लिए किसी भी आकार पर टैप करें",
            mr: "पेन्सिलने आकार काढण्याची योग्य दिशा पाहण्यासाठी आणि उच्चार ऐकण्यासाठी कोणत्याही आकारावर टॅप करा"
        },
        "homeBtnNav": { en: "🏠 Home", hi: "🏠 होम", mr: "🏠 मुख्यपृष्ठ" },
        "learningHubNav": { en: "📚 Learning Hub", hi: "📚 लर्निंग हब", mr: "📚 लर्निंग हब" },
        "hubBtnNav": { en: "🎮 Activity Hub", hi: "🎮 एक्टिविटी हब", mr: "🎮 ॲक्टिव्हिटी हब" },
        "guidesBtnNav": { en: "📖 Parents Guides", hi: "📖 पेरेंट्स गाइड्स", mr: "📖 पालक मार्गदर्शक" },
        "parentCornerBtn": { en: "👨‍👩‍👧 Parents Corner", hi: "👨‍👩‍👧 पेरेंट्स कॉर्नर", mr: "👨‍👩‍👧 पालक कोपरा" },
        "backBtn": { en: "⬅ Back", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "learnBtn": { en: "🟢 Learn Shapes", hi: "🟢 आकार सीखें", mr: "🟢 आकार शिका" },
        "abcTraceBtn": { en: "✏️ ABC Tracing", hi: "✏️ ABC ट्रेसिंग", mr: "✏️ ABC ट्रेसिंग" },
        "activitiesBtn": { en: "🎮 Shapes Activities", hi: "🎮 आकार गतिविधियां", mr: "🎮 आकार खेळ" },
        "footerAbout": { en: "About Us", hi: "हमारे बारे में", mr: "आमच्याबद्दल" },
        "footerTerms": { en: "Terms & Conditions", hi: "नियम और शर्तें", mr: "अटी आणि शर्ती" },
        "footerPrivacy": { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण" },
        "footerRefund": { en: "Refund Policy", hi: "रिफंड नीति", mr: "परतावा धोरण" },
        "footerDisclaimer": { en: "Disclaimer", hi: "अस्वीकरण", mr: "अस्वीकरण" },
        "footerContact": { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा" }
    };

    // 10 SHAPE SVG PATHS (Preserved 100% + Trilingual Labels)
    const shapeData = [
        {
            name: "circle",
            labels: { en: "Circle", hi: "वृत्त (गोल)", mr: "वर्तुळ (गोल)" },
            paths: ["M 100 40 A 60 60 0 1 1 100 160 A 60 60 0 1 1 100 40"],
            audioFile: "circle.mp3"
        },
        {
            name: "square",
            labels: { en: "Square", hi: "वर्ग (चौकोर)", mr: "चौरस (चौकोन)" },
            paths: ["M 50 50 L 150 50 L 150 150 L 50 150 L 50 50"],
            audioFile: "square.mp3"
        },
        {
            name: "triangle",
            labels: { en: "Triangle", hi: "त्रिकोण", mr: "त्रिकोण" },
            paths: ["M 100 40 L 160 150 L 40 150 L 100 40"],
            audioFile: "triangle.mp3"
        },
        {
            name: "rectangle",
            labels: { en: "Rectangle", hi: "आयत", mr: "आयत" },
            paths: ["M 30 60 L 170 60 L 170 140 L 30 140 L 30 60"],
            audioFile: "rectangle.mp3"
        },
        {
            name: "star",
            labels: { en: "Star", hi: "तारा", mr: "चांदणी" },
            paths: ["M 100 30 L 120 80 L 175 80 L 130 115 L 145 170 L 100 135 L 55 170 L 70 115 L 25 80 L 80 80 L 100 30"],
            audioFile: "star.mp3"
        },
        {
            name: "heart",
            labels: { en: "Heart", hi: "दिल", mr: "हृदय" },
            paths: ["M 100 60 C 100 60 80 30 50 30 C 20 30 20 80 20 80 C 20 110 100 170 100 170 C 100 170 180 110 180 80 C 180 80 180 30 150 30 C 120 30 100 60 100 60"],
            audioFile: "heart.mp3"
        },
        {
            name: "oval",
            labels: { en: "Oval", hi: "अंडाकार", mr: "लंबवर्तुळ" },
            paths: ["M 100 50 A 70 50 0 1 1 100 150 A 70 50 0 1 1 100 50"],
            audioFile: "oval.mp3"
        },
        {
            name: "diamond",
            labels: { en: "Diamond", hi: "हीरा", mr: "समभुज चौकोन" },
            paths: ["M 100 40 L 160 100 L 100 160 L 40 100 L 100 40"],
            audioFile: "diamond.mp3"
        },
        {
            name: "pentagon",
            labels: { en: "Pentagon", hi: "पंचभुज", mr: "पंचकोन" },
            paths: ["M 100 40 L 160 85 L 135 160 L 65 160 L 40 85 L 100 40"],
            audioFile: "pentagon.mp3"
        },
        {
            name: "hexagon",
            labels: { en: "Hexagon", hi: "षट्भुज", mr: "षटकोन" },
            paths: ["M 100 40 L 150 70 L 150 130 L 100 160 L 50 130 L 50 70 L 100 40"],
            audioFile: "hexagon.mp3"
        }
    ];

    const gridContainer = document.getElementById("shapes-grid");
    const guidesBtnNav = document.getElementById("guidesBtnNav");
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

    function playShapeAudio(audioFile) {
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }
        currentAudio = new Audio(`sounds/${currentLang}/shapes/${audioFile}`);
        currentAudio.onerror = () => {
            if (currentLang !== "en") {
                currentAudio = new Audio(`sounds/en/shapes/${audioFile}`);
                currentAudio.play().catch(() => {});
            }
        };
        currentAudio.play().catch(() => {});
    }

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

        playShapeAudio(itemData.audioFile);

        const lines = cardElement.querySelectorAll(".tracing-line");
        lines.forEach((line) => { line.style.strokeDashoffset = line.getTotalLength(); });
        const pencilGroup = cardElement.querySelector(".pencil-group");

        await new Promise((r) => setTimeout(r, 400));

        for (let i = 0; i < lines.length; i++) {
            if (cardElement.dataset.animating !== "true") return;
            const completed = await animateSingleStroke(lines[i], pencilGroup, 2000, cardElement);
            if (!completed) return;
            await new Promise((r) => setTimeout(r, 200));
        }

        if (cardElement.dataset.animating === "true") {
            cardElement.dataset.finished = "true";
            cardElement.dataset.animating = "false";
            pencilGroup.style.display = "none";
        }
    }

    // Build Grid Once
    const cardRefs = [];
    if (gridContainer) {
        shapeData.forEach((item) => {
            const cardElement = document.createElement("div");
            cardElement.className = "card";
            cardElement.setAttribute("role", "button");
            cardElement.setAttribute("tabindex", "0");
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
                <span class="shape-label">${item.labels[currentLang]}</span>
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

            cardRefs.push({ el: cardElement, item });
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

        // Update shape labels in-place without resetting traced SVGs
        cardRefs.forEach(({ el, item }) => {
            const labelText = item.labels[currentLang];
            el.setAttribute("aria-label", `Trace ${labelText}`);
            const labelSpan = el.querySelector(".shape-label");
            if (labelSpan) labelSpan.textContent = labelText;
        });
    }

    langButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (btn.dataset.lang !== currentLang) applyLanguage(btn.dataset.lang);
        });
    });

    document.addEventListener("click", () => {
        document.querySelectorAll(".card.active").forEach((c) => closeCard(c));
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            document.querySelectorAll(".card.active").forEach((c) => closeCard(c));
        }
    });

    applyLanguage(currentLang);
});
