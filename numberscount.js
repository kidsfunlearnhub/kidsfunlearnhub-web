"use strict";

document.addEventListener("DOMContentLoaded", () => {
    // =========================================================
    // EASY SPEED SETTINGS (Apne hisaab se kabhi bhi tune karein)
    // =========================================================
    const COUNT_SPEED = {
        playbackRate: 1.05,  // 1.0 = normal, 1.08–1.15 = aur tez
        gapMs: 60,           // Har number ke baad ka chhota pause (ms)
        minStepMs: 420,      // Ek number ka minimum total time (ms)
        trimThreshold: 0.012 // MP3 ke aage-peeche ki silence trim karne ke liye
    };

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

    // DOM References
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

    let currentPage = 0;
    const PAGE_SIZE = 20;
    let activeSessionId = 0;

    // =========================================================
    // RELIABLE MOBILE AUDIO ENGINE (Web Audio + Silence Trim)
    // =========================================================
    const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
    const useWebAudio = Boolean(AudioCtxClass) && window.location.protocol !== "file:";
    let audioCtx = null;
    let activeSource = null;

    const bufferCache = {};     // "en_1" -> AudioBuffer | null (404)
    const inflightLoads = {};   // "en_1" -> Promise<AudioBuffer | null>
    const fallbackAudio = new Audio();
    fallbackAudio.preload = "auto";

    function getAudioUrl(lang, num) {
        return `sounds/${lang}/numbers/${num}.mp3`;
    }

    function unlockAudio() {
        if (useWebAudio) {
            try {
                if (!audioCtx) {
                    audioCtx = new AudioCtxClass();
                }
                if (audioCtx.state === "suspended") {
                    audioCtx.resume().catch(() => {});
                }
                const silentBuffer = audioCtx.createBuffer(1, 1, 22050);
                const silentSource = audioCtx.createBufferSource();
                silentSource.buffer = silentBuffer;
                silentSource.connect(audioCtx.destination);
                silentSource.start(0);
            } catch (e) {}
        }
    }

    function trimSilence(ctx, buffer, threshold) {
        try {
            const channels = buffer.numberOfChannels;
            const length = buffer.length;
            const sampleRate = buffer.sampleRate;
            let start = length;
            let end = 0;

            for (let c = 0; c < channels; c++) {
                const data = buffer.getChannelData(c);
                for (let i = 0; i < length; i++) {
                    if (Math.abs(data[i]) > threshold) {
                        if (i < start) start = i;
                        break;
                    }
                }
                for (let i = length - 1; i >= 0; i--) {
                    if (Math.abs(data[i]) > threshold) {
                        if (i > end) end = i;
                        break;
                    }
                }
            }

            if (start >= end) return buffer;

            // Keep 15ms start & 35ms end padding so speech stays crisp and natural
            const padStart = Math.floor(sampleRate * 0.015);
            const padEnd = Math.floor(sampleRate * 0.035);
            const trimStart = Math.max(0, start - padStart);
            const trimEnd = Math.min(length, end + padEnd);
            const newLength = trimEnd - trimStart;

            if (newLength <= 0 || newLength >= length - Math.floor(sampleRate * 0.04)) {
                return buffer;
            }

            const trimmed = ctx.createBuffer(channels, newLength, sampleRate);
            for (let c = 0; c < channels; c++) {
                trimmed.getChannelData(c).set(buffer.getChannelData(c).subarray(trimStart, trimEnd));
            }
            return trimmed;
        } catch (e) {
            return buffer;
        }
    }

    function stopActiveAudio() {
        if (activeSource) {
            try {
                activeSource.onended = null;
                activeSource.stop();
                activeSource.disconnect();
            } catch (e) {}
            activeSource = null;
        }
        try {
            fallbackAudio.onended = null;
            fallbackAudio.onerror = null;
            fallbackAudio.pause();
            fallbackAudio.currentTime = 0;
        } catch (e) {}
    }

    function loadAudioBuffer(lang, num) {
        const key = `${lang}_${num}`;
        if (key in bufferCache) {
            return Promise.resolve(bufferCache[key]);
        }
        if (inflightLoads[key]) {
            return inflightLoads[key];
        }

        const url = getAudioUrl(lang, num);
        const promise = (async () => {
            try {
                const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
                const timeoutId = controller ? setTimeout(() => controller.abort(), 3500) : null;

                const response = await fetch(url, controller ? { signal: controller.signal } : undefined);
                if (timeoutId) clearTimeout(timeoutId);

                if (!response.ok) {
                    console.warn("Counting audio missing (404):", url);
                    bufferCache[key] = null;
                    return null;
                }

                const arrayBuffer = await response.arrayBuffer();
                if (!audioCtx) return null;

                const decoded = await new Promise((resolve, reject) => {
                    const p = audioCtx.decodeAudioData(arrayBuffer, resolve, reject);
                    if (p && typeof p.then === "function") {
                        p.then(resolve).catch(reject);
                    }
                });

                const cleanBuffer = trimSilence(audioCtx, decoded, COUNT_SPEED.trimThreshold);
                bufferCache[key] = cleanBuffer;
                return cleanBuffer;
            } catch (err) {
                return null;
            } finally {
                delete inflightLoads[key];
            }
        })();

        inflightLoads[key] = promise;
        return promise;
    }

    function prefetchRange(lang, startNum, endNum) {
        if (!useWebAudio || !audioCtx) return;
        for (let n = startNum; n <= endNum; n++) {
            loadAudioBuffer(lang, n);
        }
    }

    function playBufferAndWait(buffer, sessionId) {
        return new Promise((resolve) => {
            if (sessionId !== activeSessionId || !audioCtx || !buffer) {
                return resolve();
            }

            stopActiveAudio();

            const source = audioCtx.createBufferSource();
            source.buffer = buffer;
            source.playbackRate.value = COUNT_SPEED.playbackRate;
            source.connect(audioCtx.destination);
            activeSource = source;

            const durationMs = Math.round((buffer.duration / COUNT_SPEED.playbackRate) * 1000);
            let settled = false;
            const finish = () => {
                if (settled) return;
                settled = true;
                clearTimeout(safetyTimer);
                if (activeSource === source) activeSource = null;
                resolve();
            };

            const safetyTimer = setTimeout(finish, Math.max(durationMs + 350, 750));
            source.onended = finish;

            try {
                source.start(0);
            } catch (e) {
                finish();
            }
        });
    }

    function playFallbackAndWait(url, sessionId) {
        return new Promise((resolve) => {
            if (sessionId !== activeSessionId) return resolve();

            stopActiveAudio();

            let settled = false;
            const finish = () => {
                if (settled) return;
                settled = true;
                clearTimeout(safetyTimer);
                fallbackAudio.onended = null;
                fallbackAudio.onerror = null;
                resolve();
            };

            const safetyTimer = setTimeout(finish, 2200);
            fallbackAudio.onended = finish;
            fallbackAudio.onerror = () => {
                console.warn("Fallback audio error:", url);
                finish();
            };

            try {
                fallbackAudio.src = url;
                fallbackAudio.playbackRate = COUNT_SPEED.playbackRate;
                fallbackAudio.currentTime = 0;
                const playPromise = fallbackAudio.play();
                if (playPromise && typeof playPromise.catch === "function") {
                    playPromise.catch(() => {
                        clearTimeout(safetyTimer);
                        setTimeout(finish, 400);
                    });
                }
            } catch (e) {
                clearTimeout(safetyTimer);
                setTimeout(finish, 400);
            }
        });
    }

    function waitMs(ms, sessionId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(sessionId === activeSessionId);
            }, ms);
        });
    }

    // =========================================================
    // UI HELPERS & GRID RENDERING
    // =========================================================
    function getLocalDigit(num) {
        if (currentLang === "hi" || currentLang === "mr") {
            const devanagariDigits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
            return String(num).split("").map((d) => devanagariDigits[d] || d).join("");
        }
        return String(num);
    }

    function randomGradient() {
        return `linear-gradient(135deg, hsl(${Math.random() * 360}, 85%, 55%), hsl(${Math.random() * 360}, 85%, 45%))`;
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
        activeSessionId++;
        stopActiveAudio();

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

    // =========================================================
    // SEQUENTIAL COUNTING LOOP (CRISP, FAST & ZERO DROPS)
    // =========================================================
    async function startCounting(finalNumber) {
        unlockAudio();
        stopActiveAudio();

        const sessionId = ++activeSessionId;
        const lang = currentLang;
        const imgSrc = numberImages[finalNumber];

        const preloadImg = new Image();
        preloadImg.src = imgSrc;

        counterValue.textContent = getLocalDigit(0);
        imageContainer.innerHTML = "";
        popupName.textContent = "";
        overlay.classList.remove("hidden");

        // Prefetch first 8 numbers immediately for faster start
        prefetchRange(lang, 1, Math.min(finalNumber, 8));

        for (let count = 1; count <= finalNumber; count++) {
            if (sessionId !== activeSessionId) return;

            // Keep 6 upcoming numbers prefetched ahead
            prefetchRange(lang, count + 1, Math.min(finalNumber, count + 6));

            let buffer = null;
            if (useWebAudio) {
                buffer = await loadAudioBuffer(lang, count);
                if (sessionId !== activeSessionId) return;
                if (audioCtx && audioCtx.state === "suspended") {
                    await audioCtx.resume().catch(() => {});
                }
            }

            counterValue.textContent = getLocalDigit(count);
            circle.style.background = randomGradient();

            const img = document.createElement("img");
            img.src = imgSrc;
            img.alt = "";
            img.className = "countImg";
            imageContainer.appendChild(img);

            if (square && square.scrollHeight > square.clientHeight) {
                square.scrollTop = square.scrollHeight;
            }

            const stepStart = performance.now();

            if (useWebAudio && buffer) {
                await playBufferAndWait(buffer, sessionId);
            } else if (!useWebAudio) {
                await playFallbackAndWait(getAudioUrl(lang, count), sessionId);
            } else {
                const key = `${lang}_${count}`;
                if (bufferCache[key] !== null) {
                    await playFallbackAndWait(getAudioUrl(lang, count), sessionId);
                } else {
                    await waitMs(380, sessionId);
                }
            }

            if (sessionId !== activeSessionId) return;

            const elapsed = performance.now() - stepStart;
            const remainingGap = Math.max(COUNT_SPEED.gapMs, COUNT_SPEED.minStepMs - elapsed);
            if (count < finalNumber) {
                await waitMs(remainingGap, sessionId);
            }
        }

        if (sessionId !== activeSessionId) return;

        popupName.textContent = numbersDict[finalNumber][lang];
        if (typeof confetti === "function") {
            confetti({ particleCount: 140, spread: 95, origin: { y: 0.6 }, disableForReducedMotion: true });
        }
    }

    function closeOverlay() {
        activeSessionId++;
        stopActiveAudio();
        overlay.classList.add("hidden");
        setTimeout(() => {
            if (overlay.classList.contains("hidden")) {
                imageContainer.innerHTML = "";
                popupName.textContent = "";
            }
        }, 220);
    }

    // Event Bindings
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
