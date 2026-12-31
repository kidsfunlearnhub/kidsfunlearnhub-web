"use strict";

(function () {
    const BLANK_IMG = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
    const ROUNDS_PER_LEVEL = 5;
    const FILL_COMPLETE_RATIO = 0.86;

    const COLOR_SWATCHES = [
        "#ef4444", "#f97316", "#facc15", "#22c55e",
        "#06b6d4", "#2563eb", "#9333ea", "#ec4899"
    ];

    const COUNT_IMAGES = [
        "images/numberscount/sparrow.webp", "images/numberscount/tiger.webp", "images/numberscount/lion.webp",
        "images/numberscount/elephant.webp", "images/numberscount/dog.webp", "images/numberscount/ant.webp",
        "images/numberscount/butterfly.webp", "images/numberscount/t1.webp", "images/numberscount/capsicum.webp",
        "images/numberscount/cat.webp", "images/numberscount/17.webp", "images/numberscount/parrot.webp",
        "images/numberscount/pigeon.webp", "images/numberscount/cow.webp", "images/numberscount/guava.webp",
        "images/numberscount/housefly.webp", "images/numberscount/ladybug.webp", "images/numberscount/lotus.webp",
        "images/numberscount/monkey.webp", "images/numberscount/8.webp"
    ];

    const DEVANAGARI_DIGITS = {
        "0": "०", "1": "१", "2": "२", "3": "३", "4": "४",
        "5": "५", "6": "६", "7": "७", "8": "८", "9": "९"
    };

    const THEMES = [
        { runner: "🖍️", target: "🌈" },
        { runner: "🎨", target: "⭐" },
        { runner: "🦋", target: "🌸" },
        { runner: "🚀", target: "🌟" }
    ];

    const UI_TEXT = {
        "score-label": { en: "Score:", hi: "स्कोर:", mr: "गुण:" },
        "backBtn": { en: "⬅ Back to Safari", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "clearBtn": { en: "🧹 Clear", hi: "🧹 साफ़ करें", mr: "🧹 पुसा" },
        "nextRoundBtn": { en: "⏭ Next", hi: "⏭ अगला", mr: "⏭ पुढील" },
        "correct": { en: "Great Job! 🎉", hi: "बहुत अच्छे! 🎉", mr: "खूप छान! 🎉" },
        "total-score": { en: "Total Score: ", hi: "कुल स्कोर: ", mr: "एकूण गुण: " }
    };

    const TOPIC_ALIASES = {
        abc: "abc",
        alphabet: "abc",
        abcbigsmall: "abcbigsmall",
        bigsmallabc: "abcbigsmall",
        bigsmall: "abcbigsmall",
        number: "numbers",
        numbers: "numbers",
        varnmala: "varnmala",
        varnamala: "varnmala"
    };

    const TOPIC_CONFIG = {
        abc: {
            title: { en: "🎨 Colour The Letter!", hi: "🎨 Colour The Letter!", mr: "🎨 Colour The Letter!" },
            instruction: { en: "Colour the letter", hi: "Colour the letter", mr: "Colour the letter" },
            langs: ["en"],
            dataKey: "abc"
        },
        abcbigsmall: {
            title: { en: "🎨 Colour Big & Small ABC!", hi: "🎨 बड़े और छोटे ABC रंगें!", mr: "🎨 मोठे व छोटे ABC रंगवा!" },
            instruction: { en: "Colour the letters", hi: "अक्षरों में रंग भरें", mr: "अक्षरांमध्ये रंग भरा" },
            langs: ["en", "hi", "mr"],
            dataKey: "abcbigsmall"
        },
        numbers: {
            title: { en: "🎨 Colour The Number!", hi: "🎨 संख्या में रंग भरें!", mr: "🎨 अंकात रंग भरा!" },
            instruction: { en: "Colour the number", hi: "संख्या में रंग भरें", mr: "अंकात रंग भरा" },
            langs: ["en", "hi", "mr"],
            dataKey: "numbers"
        },
        varnmala: {
            title: { en: "🎨 वर्णमाला में रंग भरें!", hi: "🎨 हिंदी वर्णमाला रंगें!", mr: "🎨 मराठी मुळाक्षरे रंगवा!" },
            instruction: { en: "अक्षर में रंग भरें", hi: "अक्षर में रंग भरें", mr: "अक्षरात रंग भरा" },
            langs: ["hi", "mr"],
            dataKey: "varnmala"
        }
    };

    window.addEventListener("DOMContentLoaded", function () {
        const ALL_DATA = window.FIND_GAME_DATA || {};

        // DOM references
        const topicSelect = document.getElementById("topicSelect");
        const gameTitle = document.getElementById("game-title");
        const scoreLabel = document.getElementById("score-label");
        const scoreEl = document.getElementById("score");
        const instructionEl = document.getElementById("instruction");
        const targetNameEl = document.getElementById("target-name");
        const fillBadgeEl = document.getElementById("fill-badge");
        const promptBox = document.getElementById("promptBox");
        const canvasWrapper = document.getElementById("canvasWrapper");
        const canvasOutline = document.getElementById("canvasOutline");
        const ctxOutline = canvasOutline.getContext("2d", { willReadFrequently: true });
        const canvasMask = document.getElementById("canvasMask");
        const ctxMask = canvasMask.getContext("2d", { willReadFrequently: true });
        const floatingPencil = document.getElementById("floatingPencil");
        const pencilSVG = document.getElementById("pencilSVG");
        const paletteContainer = document.getElementById("colorPalette");
        const backBtn = document.getElementById("backBtn");
        const clearBtn = document.getElementById("clearBtn");
        const nextRoundBtn = document.getElementById("nextRoundBtn");
        const runnerEmojiEl = document.getElementById("runner-emoji");
        const targetIconEl = document.getElementById("target-icon");
        const runnerIconEl = document.getElementById("runner-icon");
        const progressLineEl = document.getElementById("progress-line");
        const dotsContainer = document.getElementById("dots-container");
        const feedbackOverlay = document.getElementById("feedback");
        const feedbackImg = document.getElementById("feedback-img");
        const feedbackCountGrid = document.getElementById("feedback-count-grid");
        const feedbackText = document.getElementById("feedback-text");
        const feedbackScore = document.getElementById("feedback-score");
        const langButtons = Array.from(document.querySelectorAll(".lang-btn"));

        // State
        let currentTopic = resolveTopicFromUrl();
        let currentLang = localStorage.getItem("mySecretLanguage") || "en";
        let score = 0;
        let roundsInCurrentLevel = 0;
        let themeIndex = 0;
        let itemOrder = [];
        let currentIndex = 0;
        let targetKey = "";
        let currentColor = COLOR_SWATCHES[0];

        // Drawing state
        let isDrawing = false;
        let activePointerId = null;
        let lastPoint = null;
        let totalTargetPixels = 0;
        let isFinished = false;
        let strokeTick = 0;

        // Cancellation tokens & utterance ref (prevents Chrome/Edge GC cutoff)
        let activeAudio = null;
        let activeUtterance = null;
        let audioToken = 0;
        let roundToken = 0;
        let activeTimers = [];

        // Web Audio jump synth (unlocked only on real user gesture)
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        let audioCtx = null;

        function unlockAudioContext() {
            try {
                if (!AudioCtx) return;
                if (!audioCtx) audioCtx = new AudioCtx();
                if (audioCtx.state === "suspended") audioCtx.resume();
            } catch (_) {}
        }

        function playJumpSound() {
            try {
                if (!audioCtx || audioCtx.state !== "running") return;
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(600, audioCtx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.15);
                gain.gain.setValueAtTime(0.26, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start();
                osc.stop(audioCtx.currentTime + 0.15);
            } catch (_) {}
        }

        function resolveTopicFromUrl() {
            const params = new URLSearchParams(window.location.search);
            const raw = (params.get("topic") || "abc").toLowerCase().trim();
            return TOPIC_ALIASES[raw] || "abc";
        }

        function scheduleTimer(fn, delay) {
            const id = setTimeout(fn, delay);
            activeTimers.push(id);
            return id;
        }

        function clearAllTimers() {
            activeTimers.forEach((id) => clearTimeout(id));
            activeTimers = [];
        }

        function stopAllAudio() {
            audioToken++;
            activeUtterance = null;
            if (activeAudio) {
                activeAudio.onended = null;
                activeAudio.onerror = null;
                activeAudio.pause();
                activeAudio.currentTime = 0;
                activeAudio = null;
            }
            if ("speechSynthesis" in window) {
                window.speechSynthesis.cancel();
            }
        }

        function playSequence(urls, onDone, reuseCurrentToken = false) {
            if (!reuseCurrentToken) {
                stopAllAudio();
            }
            const myToken = audioToken;

            function playNext(idx) {
                if (myToken !== audioToken) return;
                if (idx >= urls.length) {
                    if (onDone) onDone();
                    return;
                }
                const audio = new Audio(urls[idx]);
                activeAudio = audio;
                let settled = false;

                const finish = () => {
                    if (settled || myToken !== audioToken) return;
                    settled = true;
                    playNext(idx + 1);
                };

                audio.onended = finish;
                audio.onerror = finish;
                const p = audio.play();
                if (p && typeof p.catch === "function") {
                    p.catch(finish);
                }
            }

            playNext(0);
        }

        function toDevanagariNum(str) {
            return String(str).replace(/[0-9]/g, (d) => DEVANAGARI_DIGITS[d] || d);
        }

        function getVarnmalaChar(key, lang) {
            const dict = ALL_DATA.varnmala || {};
            const entry = dict[key];
            if (!entry) return key;
            const text = entry[lang] || entry.hi || entry.mr || key;
            return text.split(/\s*[-–]\s*/)[0].trim();
        }

        function getPromptDisplay(topic, key, lang) {
            const cfg = TOPIC_CONFIG[topic];
            const dict = ALL_DATA[cfg.dataKey] || {};
            const entry = dict[key];

            if (topic === "abc") return key.toUpperCase();
            if (topic === "abcbigsmall") return `${key.toUpperCase()} ${key.toLowerCase()}`;
            if (topic === "numbers") {
                const digit = lang === "en" ? key : toDevanagariNum(key);
                const word = entry ? (entry[lang] || entry.en) : key;
                return `${digit} (${word})`;
            }
            return entry ? (entry[lang] || entry.hi || entry.mr || key) : key;
        }

        function getRewardLabel(topic, key, lang) {
            const cfg = TOPIC_CONFIG[topic];
            const dict = ALL_DATA[cfg.dataKey] || {};
            const entry = dict[key];
            if (topic === "abc") return entry ? entry.en : key.toUpperCase();
            if (topic === "abcbigsmall") {
                const lower = key.toLowerCase();
                const abcEntry = (ALL_DATA.abc || {})[lower];
                return abcEntry ? abcEntry.en : `${key.toUpperCase()} ${lower}`;
            }
            return getPromptDisplay(topic, key, lang);
        }

        function getItemSoundUrls(topic, key, lang) {
            if (topic === "abc") {
                return [`sounds/en/abc/${key.toLowerCase()}.mp3`];
            }
            if (topic === "abcbigsmall") {
                const up = key.toUpperCase();
                const lo = key.toLowerCase();
                return [`sounds/en/abc big-small/${up}${lo}.mp3`];
            }
            if (topic === "numbers") {
                return [`sounds/${lang}/numbers/${key}.mp3`];
            }
            return [`sounds/${lang}/varnamala/${key}.mp3`];
        }

        function getRewardSoundUrls(topic, key, lang) {
            if (topic === "abcbigsmall") {
                const up = key.toUpperCase();
                const lo = key.toLowerCase();
                return [
                    `sounds/en/abc big-small/${up}${lo}.mp3`,
                    `sounds/en/abc/${lo}.mp3`
                ];
            }
            return getItemSoundUrls(topic, key, lang);
        }

        function getRewardImageUrl(topic, key, lang) {
            if (topic === "abc" || topic === "abcbigsmall") {
                return `images/abc/words/${key.toLowerCase()}.webp`;
            }
            if (topic === "varnmala") {
                return `images/varnamala/words/${lang}/${key}.webp`;
            }
            return "";
        }

        function renderNumberRewardGrid(key) {
            const count = Math.max(1, parseInt(key, 10) || 1);
            const imgSrc = COUNT_IMAGES[(count - 1) % COUNT_IMAGES.length];
            const sz = count <= 10 ? 44 : count <= 20 ? 34 : count <= 30 ? 28 : 24;
            let html = "";
            for (let i = 0; i < count; i++) {
                html += `<img src="${imgSrc}" class="reward-mini-img" style="width:${sz}px;height:${sz}px;" alt="Counting object">`;
            }
            feedbackCountGrid.innerHTML = html;
            feedbackCountGrid.classList.remove("hidden");
        }

        function playPromptAudio() {
            if (!targetKey) return;
            stopAllAudio();
            const myToken = audioToken;
            const urls = getItemSoundUrls(currentTopic, targetKey, currentLang);

            if ("speechSynthesis" in window) {
                let played = false;
                let speechStarted = false;

                const playItem = () => {
                    if (played || myToken !== audioToken) return;
                    played = true;
                    activeUtterance = null;
                    playSequence(urls, null, true);
                };

                const msg = new SpeechSynthesisUtterance(TOPIC_CONFIG[currentTopic].instruction[currentLang]);
                activeUtterance = msg;
                msg.lang = currentLang === "hi" ? "hi-IN" : currentLang === "mr" ? "mr-IN" : "en-IN";
                msg.rate = 0.92;
                msg.pitch = 1.1;
                msg.onstart = () => { speechStarted = true; };
                msg.onend = playItem;
                msg.onerror = playItem;
                window.speechSynthesis.speak(msg);

                // Only fallback if TTS never started at all (never cut off active speech!)
                scheduleTimer(() => {
                    if (!speechStarted && !window.speechSynthesis.speaking) {
                        playItem();
                    }
                }, 1500);
            } else {
                playSequence(urls);
            }
        }

        function buildTopicOrder() {
            const cfg = TOPIC_CONFIG[currentTopic];
            const dict = ALL_DATA[cfg.dataKey] || {};
            let keys = Object.keys(dict);
            if (currentTopic === "varnmala") {
                keys = keys.filter((k) => Boolean(dict[k] && dict[k][currentLang]));
            }
            for (let i = keys.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [keys[i], keys[j]] = [keys[j], keys[i]];
            }
            itemOrder = keys;
            currentIndex = 0;
        }

        function applyTheme() {
            const theme = THEMES[themeIndex % THEMES.length];
            runnerEmojiEl.innerText = theme.runner;
            targetIconEl.innerText = theme.target;
        }

        function initProgressTrack() {
            dotsContainer.innerHTML = "";
            for (let i = 0; i <= ROUNDS_PER_LEVEL; i++) {
                const dot = document.createElement("div");
                dot.className = "path-dot";
                dotsContainer.appendChild(dot);
            }
        }

        function updateProgressTrack(isJumping) {
            const pct = Math.min(100, (roundsInCurrentLevel / ROUNDS_PER_LEVEL) * 100);
            runnerIconEl.style.left = pct + "%";
            progressLineEl.style.width = pct + "%";

            if (isJumping) {
                playJumpSound();
                runnerIconEl.classList.remove("jump-animation");
                void runnerIconEl.offsetWidth;
                runnerIconEl.classList.add("jump-animation");
            }
        }

        function syncLanguageButtons() {
            const allowed = TOPIC_CONFIG[currentTopic].langs;
            if (!allowed.includes(currentLang)) {
                currentLang = allowed[0];
            }
            langButtons.forEach((btn) => {
                const lang = btn.dataset.lang;
                btn.classList.toggle("hidden", !allowed.includes(lang));
                btn.classList.toggle("active", lang === currentLang);
            });
        }

        function updateUiText() {
            const cfg = TOPIC_CONFIG[currentTopic];
            const titleStr = cfg.title[currentLang] || cfg.title.en;
            gameTitle.innerText = titleStr;
            document.title = `${titleStr.replace(/^[^\w\u0900-\u097F]+/, "")} | KidsFunLearnHub`;

            scoreLabel.innerText = UI_TEXT["score-label"][currentLang];
            instructionEl.innerText = (cfg.instruction[currentLang] || cfg.instruction.en) + "...";
            backBtn.innerText = UI_TEXT["backBtn"][currentLang];
            clearBtn.innerText = UI_TEXT["clearBtn"][currentLang];
            nextRoundBtn.innerText = UI_TEXT["nextRoundBtn"][currentLang];

            if (targetKey) {
                targetNameEl.innerText = getPromptDisplay(currentTopic, targetKey, currentLang);
            }
        }

        function buildPalette() {
            paletteContainer.innerHTML = "";
            const shuffled = COLOR_SWATCHES.slice().sort(() => 0.5 - Math.random());
            currentColor = shuffled[0];
            pencilSVG.setAttribute("fill", currentColor);

            shuffled.forEach((hex, idx) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = idx === 0 ? "color-swatch active" : "color-swatch";
                btn.style.backgroundColor = hex;
                btn.setAttribute("aria-label", `Choose colour ${hex}`);
                btn.addEventListener("click", () => {
                    unlockAudioContext();
                    currentColor = hex;
                    pencilSVG.setAttribute("fill", hex);
                    paletteContainer.querySelectorAll(".color-swatch").forEach((s) => s.classList.remove("active"));
                    btn.classList.add("active");
                });
                paletteContainer.appendChild(btn);
            });
        }

        // --- CANVAS RENDERING & MASKING ENGINE ---
        function drawGlyph(ctx, cw, ch, offsetX, offsetY) {
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            if (currentTopic === "abc") {
                const fontSize = Math.round(cw * 0.72);
                ctx.font = `900 ${fontSize}px 'Arial Rounded MT Bold', 'Comic Sans MS', Arial, sans-serif`;
                ctx.fillText(targetKey.toUpperCase(), (cw / 2) + offsetX, (ch / 2) + (fontSize * 0.04) + offsetY);
            } else if (currentTopic === "abcbigsmall") {
                const bigSize = Math.round(cw * 0.46);
                const smallSize = Math.round(cw * 0.40);
                ctx.font = `900 ${bigSize}px 'Arial Rounded MT Bold', 'Comic Sans MS', Arial, sans-serif`;
                ctx.fillText(targetKey.toUpperCase(), (cw * 0.34) + offsetX, (ch / 2) + (bigSize * 0.04) + offsetY);
                ctx.font = `900 ${smallSize}px 'Arial Rounded MT Bold', 'Comic Sans MS', Arial, sans-serif`;
                ctx.fillText(targetKey.toLowerCase(), (cw * 0.69) + offsetX, (ch / 2) + (smallSize * 0.05) + offsetY);
            } else if (currentTopic === "numbers") {
                const displayNum = currentLang === "en" ? targetKey : toDevanagariNum(targetKey);
                const fontSize = Math.round(cw * (displayNum.length > 1 ? 0.54 : 0.70));
                const family = currentLang === "en"
                    ? "'Arial Rounded MT Bold', 'Comic Sans MS', Arial, sans-serif"
                    : "'Noto Sans Devanagari', 'Nirmala UI', 'Mangal', sans-serif";
                ctx.font = `900 ${fontSize}px ${family}`;
                ctx.fillText(displayNum, (cw / 2) + offsetX, (ch / 2) + (fontSize * 0.04) + offsetY);
            } else {
                const glyph = getVarnmalaChar(targetKey, currentLang);
                const fontSize = Math.round(cw * (glyph.length > 1 ? 0.50 : 0.58));
                ctx.font = `900 ${fontSize}px 'Noto Sans Devanagari', 'Nirmala UI', 'Mangal', sans-serif`;
                ctx.fillText(glyph, (cw / 2) + offsetX, (ch / 2) + (fontSize * 0.03) + offsetY);
            }
        }

        function renderCanvas() {
            if (!targetKey) return;
            const rect = canvasWrapper.getBoundingClientRect();
            const size = Math.max(240, Math.round(rect.width));
            canvasOutline.width = size;
            canvasOutline.height = size;
            canvasMask.width = size;
            canvasMask.height = size;

            ctxOutline.globalCompositeOperation = "source-over";
            ctxOutline.clearRect(0, 0, size, size);
            ctxOutline.fillStyle = "#334155";
            const thickness = Math.max(5, size * 0.026);
            for (let i = 0; i < 32; i++) {
                const angle = (i / 32) * Math.PI * 2;
                drawGlyph(ctxOutline, size, size, Math.cos(angle) * thickness, Math.sin(angle) * thickness);
            }

            ctxMask.globalCompositeOperation = "source-over";
            ctxMask.clearRect(0, 0, size, size);
            ctxMask.fillStyle = "#ffffff";
            drawGlyph(ctxMask, size, size, 0, 0);

            const data = ctxMask.getImageData(0, 0, size, size).data;
            let count = 0;
            for (let i = 3; i < data.length; i += 16) {
                if (data[i] > 200) count++;
            }
            totalTargetPixels = Math.max(1, count);

            ctxMask.globalCompositeOperation = "source-atop";
            ctxMask.lineCap = "round";
            ctxMask.lineJoin = "round";
            ctxMask.lineWidth = Math.max(22, size * 0.095);

            fillBadgeEl.innerText = "0%";
            isFinished = false;
        }

        function checkFillProgress() {
            if (isFinished || totalTargetPixels <= 0) return;
            const size = canvasMask.width;
            const data = ctxMask.getImageData(0, 0, size, size).data;
            let colored = 0;

            for (let i = 0; i < data.length; i += 16) {
                if (data[i + 3] > 200) {
                    const r = data[i];
                    const g = data[i + 1];
                    const b = data[i + 2];
                    if (r < 245 || g < 245 || b < 245) {
                        colored++;
                    }
                }
            }

            const ratio = colored / totalTargetPixels;
            const displayPct = Math.min(100, Math.round((ratio / FILL_COMPLETE_RATIO) * 100));
            fillBadgeEl.innerText = `${displayPct}%`;

            if (ratio >= FILL_COMPLETE_RATIO) {
                finishColoring();
            }
        }

        function finishColoring() {
            if (isFinished) return;
            isFinished = true;
            isDrawing = false;
            activePointerId = null;
            floatingPencil.classList.add("hidden");
            fillBadgeEl.innerText = "100%";

            const size = canvasMask.width;
            ctxMask.globalCompositeOperation = "source-atop";
            ctxMask.fillStyle = currentColor;
            ctxMask.fillRect(0, 0, size, size);

            score += 10;
            scoreEl.innerText = score;
            roundsInCurrentLevel++;
            updateProgressTrack(true);

            const myRound = roundToken;
            scheduleTimer(() => showCelebration(myRound), 450);
        }

        function hideFeedback() {
            feedbackOverlay.classList.add("hidden");
            feedbackOverlay.onclick = null;
            feedbackImg.classList.add("hidden");
            feedbackImg.onerror = null;
            feedbackImg.src = BLANK_IMG;
            if (feedbackCountGrid) {
                feedbackCountGrid.classList.add("hidden");
                feedbackCountGrid.innerHTML = "";
            }
        }

        function showCelebration(myRound) {
            if (myRound !== roundToken) return;

            hideFeedback();
            feedbackText.innerText = UI_TEXT["correct"][currentLang];
            feedbackScore.innerText = UI_TEXT["total-score"][currentLang] + score;
            feedbackOverlay.classList.remove("hidden");

            if (typeof confetti === "function") {
                confetti({ particleCount: 130, spread: 75, origin: { y: 0.6 }, zIndex: 9999 });
            }

            const showPhaseTwo = () => {
                if (myRound !== roundToken) return;
                feedbackText.innerText = getRewardLabel(currentTopic, targetKey, currentLang);

                if (currentTopic === "numbers" && feedbackCountGrid) {
                    renderNumberRewardGrid(targetKey);
                } else {
                    const imgUrl = getRewardImageUrl(currentTopic, targetKey, currentLang);
                    if (imgUrl) {
                        feedbackImg.onerror = () => {
                            feedbackImg.onerror = null;
                            feedbackImg.classList.add("hidden");
                        };
                        feedbackImg.src = imgUrl;
                        feedbackImg.classList.remove("hidden");
                    }
                }

                let hasAdvanced = false;
                const advance = () => {
                    if (hasAdvanced || myRound !== roundToken) return;
                    hasAdvanced = true;

                    if (roundsInCurrentLevel >= ROUNDS_PER_LEVEL) {
                        roundsInCurrentLevel = 0;
                        themeIndex = (themeIndex + 1) % THEMES.length;
                        applyTheme();
                    }
                    currentIndex++;
                    if (currentIndex >= itemOrder.length) buildTopicOrder();
                    startNewRound(true);
                };

                scheduleTimer(() => {
                    if (myRound === roundToken) feedbackOverlay.onclick = advance;
                }, 400);

                playSequence(getRewardSoundUrls(currentTopic, targetKey, currentLang), () => {
                    scheduleTimer(advance, 1300);
                });
            };

            playSequence([`sounds/${currentLang}/great_job.mp3`], showPhaseTwo);
        }

        function getCanvasPoint(e) {
            const rect = canvasMask.getBoundingClientRect();
            const scaleX = canvasMask.width / rect.width;
            const scaleY = canvasMask.height / rect.height;
            return {
                x: (e.clientX - rect.left) * scaleX,
                y: (e.clientY - rect.top) * scaleY,
                cssX: e.clientX - rect.left,
                cssY: e.clientY - rect.top
            };
        }

        function paintStroke(pt) {
            ctxMask.globalCompositeOperation = "source-atop";
            ctxMask.strokeStyle = currentColor;
            ctxMask.fillStyle = currentColor;

            if (lastPoint) {
                ctxMask.beginPath();
                ctxMask.moveTo(lastPoint.x, lastPoint.y);
                ctxMask.lineTo(pt.x, pt.y);
                ctxMask.stroke();
            } else {
                ctxMask.beginPath();
                ctxMask.arc(pt.x, pt.y, ctxMask.lineWidth / 2, 0, Math.PI * 2);
                ctxMask.fill();
            }
            lastPoint = pt;

            floatingPencil.style.left = `${pt.cssX}px`;
            floatingPencil.style.top = `${pt.cssY}px`;
            floatingPencil.classList.remove("hidden");

            strokeTick++;
            if (strokeTick % 6 === 0) {
                checkFillProgress();
            }
        }

        canvasMask.addEventListener("pointerdown", (e) => {
            unlockAudioContext();
            if (isFinished) return;
            if (e.button !== undefined && e.button !== 0) return;
            e.preventDefault();
            canvasMask.setPointerCapture(e.pointerId);
            isDrawing = true;
            activePointerId = e.pointerId;
            lastPoint = null;
            strokeTick = 0;
            paintStroke(getCanvasPoint(e));
        });

        canvasMask.addEventListener("pointermove", (e) => {
            if (!isDrawing || e.pointerId !== activePointerId || isFinished) return;
            e.preventDefault();
            paintStroke(getCanvasPoint(e));
        });

        function stopDrawing(e) {
            if (!isDrawing || (e.pointerId !== undefined && e.pointerId !== activePointerId)) return;
            isDrawing = false;
            activePointerId = null;
            lastPoint = null;
            floatingPencil.classList.add("hidden");
            checkFillProgress();
        }

        canvasMask.addEventListener("pointerup", stopDrawing);
        canvasMask.addEventListener("pointercancel", stopDrawing);

        function startNewRound(autoPlay = true) {
            clearAllTimers();
            stopAllAudio();
            hideFeedback();

            roundToken++;
            const myRound = roundToken;
            isDrawing = false;
            activePointerId = null;
            floatingPencil.classList.add("hidden");

            if (itemOrder.length === 0) buildTopicOrder();
            targetKey = itemOrder[currentIndex % itemOrder.length];

            updateProgressTrack(false);
            updateUiText();
            buildPalette();
            renderCanvas();

            if (autoPlay) {
                scheduleTimer(() => {
                    if (myRound === roundToken && !isFinished) playPromptAudio();
                }, 400);
            }
        }

        function switchTopic(newTopic, updateUrl = true) {
            currentTopic = TOPIC_ALIASES[newTopic] || "abc";
            topicSelect.value = currentTopic;
            roundsInCurrentLevel = 0;

            if (updateUrl && window.history && window.history.replaceState) {
                const url = new URL(window.location.href);
                url.searchParams.set("topic", currentTopic);
                window.history.replaceState({}, "", url.toString());
            }

            syncLanguageButtons();
            buildTopicOrder();
            startNewRound(true);
        }

        // Event Listeners
        topicSelect.addEventListener("change", (e) => {
            unlockAudioContext();
            switchTopic(e.target.value, true);
        });

        langButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                unlockAudioContext();
                const chosen = btn.dataset.lang;
                if (!TOPIC_CONFIG[currentTopic].langs.includes(chosen)) return;
                currentLang = chosen;
                localStorage.setItem("mySecretLanguage", currentLang);
                syncLanguageButtons();
                updateUiText();
                renderCanvas();
                playPromptAudio();
            });
        });

        promptBox.addEventListener("click", () => {
            unlockAudioContext();
            playPromptAudio();
        });
        promptBox.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                unlockAudioContext();
                playPromptAudio();
            }
        });

        clearBtn.addEventListener("click", () => {
            unlockAudioContext();
            if (!isFinished) renderCanvas();
        });

        nextRoundBtn.addEventListener("click", () => {
            unlockAudioContext();
            currentIndex++;
            if (currentIndex >= itemOrder.length) buildTopicOrder();
            startNewRound(true);
        });

        backBtn.addEventListener("click", (e) => {
            const savedReturn = sessionStorage.getItem("hubReturnUrl");
            if (savedReturn) {
                e.preventDefault();
                window.location.href = savedReturn;
            }
        });

        let resizeDebounce = null;
        window.addEventListener("resize", () => {
            clearTimeout(resizeDebounce);
            resizeDebounce = setTimeout(() => {
                if (!isFinished) renderCanvas();
            }, 200);
        });

        // Initialize Studio
        initProgressTrack();
        applyTheme();
        topicSelect.value = currentTopic;
        syncLanguageButtons();
        buildTopicOrder();
        startNewRound(true);
    });
})();