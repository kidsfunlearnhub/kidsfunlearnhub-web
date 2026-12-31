"use strict";

(function () {
    const ROUNDS_PER_LEVEL = 5;
    const TARGETS_PER_ROUND = 4;
    const TOTAL_BUBBLES = 20;

    const DEVANAGARI_DIGITS = {
        "0": "०", "1": "१", "2": "२", "3": "३", "4": "४",
        "5": "५", "6": "६", "7": "७", "8": "८", "9": "९"
    };

    const COLOUR_HEX = {
        red: "#ef4444",
        blue: "#2563eb",
        yellow: "#facc15",
        green: "#22c55e",
        orange: "#f97316",
        purple: "#9333ea",
        black: "#111827",
        white: "#ffffff",
        grey: "#9ca3af",
        brown: "#8b4513",
        teal: "#0d9488",
        magenta: "#d946ef",
        lavender: "#c4b5fd",
        maroon: "#800000",
        turquoise: "#06b6d4"
    };

    const THEMES = [
        { runner: "🖍️", target: "🍎" },
        { runner: "🚗", target: "🎈" },
        { runner: "🚀", target: "⭐" },
        { runner: "🐒", target: "🍌" }
    ];

    const UI_TEXT = {
        "score-label": { en: "Score:", hi: "स्कोर:", mr: "गुण:" },
        "instruction": { en: "Tap all...", hi: "सभी को टैप करें...", mr: "सर्वांना टॅप करा..." },
        "backBtn": { en: "⬅ Back to Safari", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "nextRoundBtn": { en: "🔀 New Round", hi: "🔀 नया राउंड", mr: "🔀 नवीन फेरी" },
        "correct": { en: "Great Job! 🎉", hi: "बहुत अच्छे! 🎉", mr: "खूप छान! 🎉" },
        "total-score": { en: "Total Score: ", hi: "कुल स्कोर: ", mr: "एकूण गुण: " }
    };

    const TOPIC_ALIASES = {
        abc: "abc",
        capitalabc: "abc",
        smallabc: "smallabc",
        small: "smallabc",
        number: "numbers",
        numbers: "numbers",
        color: "colours",
        colors: "colours",
        colour: "colours",
        colours: "colours",
        shape: "shapes",
        shapes: "shapes",
        varnmala: "varnmala",
        varnamala: "varnmala"
    };

    const TOPIC_CONFIG = {
        numbers: {
            title: { en: "👆 Tap The Numbers!", hi: "👆 नंबर टैप करें!", mr: "👆 अंक टॅप करा!" },
            langs: ["en", "hi", "mr"],
            dataKey: "numbers",
            soundFolder: "numbers"
        },
        abc: {
            title: { en: "👆 Tap Capital ABC!", hi: "👆 Tap Capital ABC!", mr: "👆 Tap Capital ABC!" },
            langs: ["en"],
            dataKey: "abc",
            soundFolder: "abc"
        },
        smallabc: {
            title: { en: "👆 Tap Small abc!", hi: "👆 Tap Small abc!", mr: "👆 Tap Small abc!" },
            langs: ["en"],
            dataKey: "abc",
            soundFolder: "abc"
        },
        varnmala: {
            title: { en: "👆 वर्णमाला टैप करें!", hi: "👆 हिंदी वर्णमाला टैप करें!", mr: "👆 मराठी मुळाक्षरे टॅप करा!" },
            langs: ["hi", "mr"],
            dataKey: "varnmala",
            soundFolder: "varnamala"
        },
        colours: {
            title: { en: "👆 Tap The Colours!", hi: "👆 रंग टैप करें!", mr: "👆 रंग टॅप करा!" },
            langs: ["en", "hi", "mr"],
            dataKey: "colours",
            soundFolder: "colours"
        },
        shapes: {
            title: { en: "👆 Tap The Shapes!", hi: "👆 आकार टैप करें!", mr: "👆 आकार टॅप करा!" },
            langs: ["en", "hi", "mr"],
            dataKey: "shapes",
            soundFolder: "shapes"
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
        const foundCounterEl = document.getElementById("found-counter");
        const promptBox = document.getElementById("promptBox");
        const gameArea = document.getElementById("gameArea");
        const backBtn = document.getElementById("backBtn");
        const nextRoundBtn = document.getElementById("nextRoundBtn");
        const runnerEmojiEl = document.getElementById("runner-emoji");
        const targetIconEl = document.getElementById("target-icon");
        const runnerIconEl = document.getElementById("runner-icon");
        const progressLineEl = document.getElementById("progress-line");
        const dotsContainer = document.getElementById("dots-container");
        const feedbackOverlay = document.getElementById("feedback");
        const feedbackText = document.getElementById("feedback-text");
        const feedbackScore = document.getElementById("feedback-score");
        const langButtons = Array.from(document.querySelectorAll(".lang-btn"));

        // State
        let currentTopic = resolveTopicFromUrl();
        let currentLang = localStorage.getItem("mySecretLanguage") || "en";
        let score = 0;
        let roundsInCurrentLevel = 0;
        let themeIndex = 0;
        let targetKey = "";
        let targetsFound = 0;
        let isPlaying = false;

        // Cancellation tokens
        let activeAudio = null;
        let audioToken = 0;
        let roundToken = 0;
        let activeTimers = [];

        // Web Audio jump synth
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        let audioCtx = null;

        function playJumpSound() {
            try {
                if (!AudioCtx) return;
                if (!audioCtx) audioCtx = new AudioCtx();
                if (audioCtx.state === "suspended") audioCtx.resume();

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
            const raw = (params.get("topic") || "numbers").toLowerCase().trim();
            return TOPIC_ALIASES[raw] || "numbers";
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

        function playAudio(url, onDone, onErrorFallback) {
            const myToken = audioToken;
            const audio = new Audio(url);
            activeAudio = audio;
            let settled = false;

            const finish = (failed) => {
                if (settled || myToken !== audioToken) return;
                settled = true;
                if (failed && onErrorFallback) {
                    onErrorFallback();
                } else if (onDone) {
                    onDone();
                }
            };

            audio.onended = () => finish(false);
            audio.onerror = () => finish(true);
            const p = audio.play();
            if (p && typeof p.catch === "function") {
                p.catch(() => finish(true));
            }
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
            if (topic === "smallabc") return key.toLowerCase();
            if (topic === "numbers") {
                const digit = lang === "en" ? key : toDevanagariNum(key);
                const word = entry ? (entry[lang] || entry.en) : key;
                return `${digit} (${word})`;
            }
            if (topic === "varnmala") {
                return entry ? (entry[lang] || entry.hi || entry.mr || key) : key;
            }
            return entry ? (entry[lang] || entry.en || key) : key;
        }

        function getItemSoundUrl(topic, key, lang) {
            const cfg = TOPIC_CONFIG[topic];
            const folderLang = (topic === "abc" || topic === "smallabc") ? "en" : lang;
            return `sounds/${folderLang}/${cfg.soundFolder}/${key}.mp3`;
        }

        function playPromptAudio() {
            if (!targetKey) return;
            stopAllAudio();
            const myToken = audioToken;
            const itemUrl = getItemSoundUrl(currentTopic, targetKey, currentLang);

            if ("speechSynthesis" in window) {
                let itemPlayed = false;
                const playItemOnce = () => {
                    if (itemPlayed || myToken !== audioToken) return;
                    itemPlayed = true;
                    playAudio(itemUrl);
                };

                const msg = new SpeechSynthesisUtterance(UI_TEXT["instruction"][currentLang]);
                msg.lang = currentLang === "hi" ? "hi-IN" : currentLang === "mr" ? "mr-IN" : "en-IN";
                msg.rate = 0.92;
                msg.pitch = 1.1;
                msg.onend = playItemOnce;
                msg.onerror = playItemOnce;
                window.speechSynthesis.speak(msg);

                // Safety fallback agar browser speechSynthesis.onend delay kare
                scheduleTimer(playItemOnce, 1800);
            } else {
                playAudio(itemUrl);
            }
        }

        function getTopicKeys() {
            const cfg = TOPIC_CONFIG[currentTopic];
            const dict = ALL_DATA[cfg.dataKey] || {};
            let keys = Object.keys(dict);

            if (currentTopic === "numbers") {
                keys = keys.filter((k) => {
                    const n = parseInt(k, 10);
                    return n >= 1 && n <= 20;
                });
            } else if (currentTopic === "varnmala") {
                keys = keys.filter((k) => Boolean(dict[k] && dict[k][currentLang]));
            }
            return keys;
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
            instructionEl.innerText = UI_TEXT["instruction"][currentLang];
            backBtn.innerText = UI_TEXT["backBtn"][currentLang];
            nextRoundBtn.innerText = UI_TEXT["nextRoundBtn"][currentLang];

            if (targetKey) {
                targetNameEl.innerText = getPromptDisplay(currentTopic, targetKey, currentLang);
            }
        }

        function renderBubbleContent(bubble, key) {
            bubble.className = "letter-bubble";
            bubble.style.background = "";
            bubble.innerHTML = "";

            if (currentTopic === "abc") {
                bubble.innerText = key.toUpperCase();
            } else if (currentTopic === "smallabc") {
                bubble.innerText = key.toLowerCase();
            } else if (currentTopic === "numbers") {
                bubble.innerText = currentLang === "en" ? key : toDevanagariNum(key);
            } else if (currentTopic === "varnmala") {
                bubble.innerText = getVarnmalaChar(key, currentLang);
            } else if (currentTopic === "colours") {
                const hex = COLOUR_HEX[key] || "#cccccc";
                bubble.classList.add("color-bubble");
                if (key === "white" || key === "yellow" || key === "lavender") {
                    bubble.classList.add("light-color");
                }
                bubble.style.background = hex;
                bubble.setAttribute("aria-label", getPromptDisplay("colours", key, currentLang));
            } else if (currentTopic === "shapes") {
                bubble.classList.add("shape-bubble");
                const img = document.createElement("img");
                img.src = `images/shapes/basic/${key}.webp`;
                img.alt = getPromptDisplay("shapes", key, currentLang);
                bubble.appendChild(img);
            }
        }

        function refreshBubbleLabels() {
            if (currentTopic !== "numbers" && currentTopic !== "varnmala") return;
            gameArea.querySelectorAll(".letter-bubble").forEach((bubble) => {
                if (bubble.classList.contains("correct")) return;
                const key = bubble.dataset.key;
                if (!key) return;
                if (currentTopic === "numbers") {
                    bubble.innerText = currentLang === "en" ? key : toDevanagariNum(key);
                } else if (currentTopic === "varnmala") {
                    bubble.innerText = getVarnmalaChar(key, currentLang);
                }
            });
        }

        function shuffleArray(arr) {
            const copy = arr.slice();
            for (let i = copy.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [copy[i], copy[j]] = [copy[j], copy[i]];
            }
            return copy;
        }

        function startNewRound(autoPlay = true) {
            clearAllTimers();
            stopAllAudio();
            feedbackOverlay.classList.add("hidden");
            feedbackOverlay.onclick = null;

            roundToken++;
            const myRound = roundToken;
            isPlaying = true;
            targetsFound = 0;
            foundCounterEl.innerText = `0 / ${TARGETS_PER_ROUND}`;
            updateProgressTrack(false);

            gameArea.innerHTML = "";
            const allKeys = getTopicKeys();
            if (allKeys.length === 0) return;

            targetKey = allKeys[Math.floor(Math.random() * allKeys.length)];
            targetNameEl.innerText = getPromptDisplay(currentTopic, targetKey, currentLang);

            // 4 rows x 5 columns = 20 well-spaced slots
            const gridPositions = [];
            for (let r = 1; r <= 4; r++) {
                for (let c = 1; c <= 5; c++) {
                    gridPositions.push({ r, c });
                }
            }
            const shuffledPos = shuffleArray(gridPositions);

            const itemPool = [];
            for (let i = 0; i < TARGETS_PER_ROUND; i++) itemPool.push(targetKey);
            while (itemPool.length < TOTAL_BUBBLES) {
                const decoy = allKeys[Math.floor(Math.random() * allKeys.length)];
                if (decoy !== targetKey || allKeys.length === 1) {
                    itemPool.push(decoy);
                }
            }
            const shuffledItems = shuffleArray(itemPool);

            shuffledItems.forEach((itemKey, idx) => {
                const pos = shuffledPos[idx];
                const topPercent = (pos.r * 25) - 12.5 + (Math.random() * 5 - 2.5);
                const leftPercent = (pos.c * 20) - 10 + (Math.random() * 4 - 2);

                const bubble = document.createElement("div");
                bubble.dataset.key = itemKey;
                bubble.setAttribute("role", "button");
                bubble.setAttribute("tabindex", "0");
                renderBubbleContent(bubble, itemKey);

                bubble.style.top = `${topPercent}%`;
                bubble.style.left = `${leftPercent}%`;
                if (currentTopic !== "shapes" && currentTopic !== "colours") {
                    bubble.style.transform = `translate(-50%, -50%) rotate(${Math.random() * 24 - 12}deg)`;
                }

                const onTap = () => handleTap(bubble, itemKey);
                bubble.addEventListener("click", onTap);
                bubble.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onTap();
                    }
                });
                gameArea.appendChild(bubble);
            });

            if (autoPlay) {
                scheduleTimer(() => {
                    if (myRound === roundToken && isPlaying) playPromptAudio();
                }, 400);
            }
        }

        function handleTap(bubble, tappedKey) {
            if (!isPlaying || bubble.classList.contains("correct")) return;
            stopAllAudio();
            const myRound = roundToken;

            if (tappedKey === targetKey) {
                bubble.classList.add("correct");
                targetsFound++;
                foundCounterEl.innerText = `${targetsFound} / ${TARGETS_PER_ROUND}`;
                score += 5;
                scoreEl.innerText = score;

                const soundUrl = getItemSoundUrl(currentTopic, targetKey, currentLang);

                if (targetsFound === TARGETS_PER_ROUND) {
                    isPlaying = false;
                    roundsInCurrentLevel++;
                    updateProgressTrack(true);

                    playAudio(soundUrl, () => {
                        if (myRound === roundToken) {
                            scheduleTimer(() => showRoundComplete(myRound), 350);
                        }
                    });
                } else {
                    playAudio(soundUrl);
                }
            } else {
                bubble.classList.add("wrong");
                playAudio(`sounds/${currentLang}/try_again.mp3`);
                scheduleTimer(() => bubble.classList.remove("wrong"), 400);
            }
        }

        function showRoundComplete(myRound) {
            if (myRound !== roundToken) return;

            feedbackText.innerText = UI_TEXT["correct"][currentLang];
            feedbackScore.innerText = UI_TEXT["total-score"][currentLang] + score;
            feedbackOverlay.classList.remove("hidden");

            if (typeof confetti === "function") {
                confetti({ particleCount: 130, spread: 75, origin: { y: 0.6 }, zIndex: 9999 });
            }

            let hasAdvanced = false;
            const advance = () => {
                if (hasAdvanced || myRound !== roundToken) return;
                hasAdvanced = true;

                // Smooth in-memory theme rotation after 5 rounds (NO page reload!)
                if (roundsInCurrentLevel >= ROUNDS_PER_LEVEL) {
                    roundsInCurrentLevel = 0;
                    themeIndex = (themeIndex + 1) % THEMES.length;
                    applyTheme();
                }
                startNewRound(true);
            };

            scheduleTimer(() => {
                if (myRound === roundToken) feedbackOverlay.onclick = advance;
            }, 400);

            playAudio(`sounds/${currentLang}/great_job.mp3`, () => {
                scheduleTimer(advance, 1200);
            });
        }

        function switchTopic(newTopic, updateUrl = true) {
            currentTopic = TOPIC_ALIASES[newTopic] || "numbers";
            topicSelect.value = currentTopic;
            roundsInCurrentLevel = 0;

            if (updateUrl && window.history && window.history.replaceState) {
                const url = new URL(window.location.href);
                url.searchParams.set("topic", currentTopic);
                window.history.replaceState({}, "", url.toString());
            }

            syncLanguageButtons();
            updateUiText();
            startNewRound(true);
        }

        // Event Listeners
        topicSelect.addEventListener("change", (e) => {
            switchTopic(e.target.value, true);
        });

        langButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                const chosen = btn.dataset.lang;
                if (!TOPIC_CONFIG[currentTopic].langs.includes(chosen)) return;
                currentLang = chosen;
                localStorage.setItem("mySecretLanguage", currentLang);
                syncLanguageButtons();
                updateUiText();
                refreshBubbleLabels();
                playPromptAudio();
            });
        });

        promptBox.addEventListener("click", playPromptAudio);
        promptBox.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                playPromptAudio();
            }
        });

        nextRoundBtn.addEventListener("click", () => startNewRound(true));

        backBtn.addEventListener("click", (e) => {
            const savedReturn = sessionStorage.getItem("hubReturnUrl");
            if (savedReturn) {
                e.preventDefault();
                window.location.href = savedReturn;
            }
        });

        // Initialize Studio
        initProgressTrack();
        applyTheme();
        topicSelect.value = currentTopic;
        syncLanguageButtons();
        updateUiText();
        startNewRound(true);
    });
})();