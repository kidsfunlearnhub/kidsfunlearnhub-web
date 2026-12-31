"use strict";

(function () {
    const BLANK_IMG = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
    const ROUNDS_PER_LEVEL = 5;

    const THEMES = [
        { runner: "🐒", target: "🍌" },
        { runner: "🐇", target: "🥕" },
        { runner: "🐸", target: "🏞️" },
        { runner: "🚀", target: "⭐" },
        { runner: "🐢", target: "🌊" }
    ];

    const UI_TEXT = {
        "score-label": { en: "Score:", hi: "स्कोर:", mr: "गुण:" },
        "instruction": { en: "Where is...", hi: "कहाँ है...", mr: "कुठे आहे..." },
        "backBtn": { en: "⬅ Back to Safari", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "nextRoundBtn": { en: "🔀 New Question", hi: "🔀 नया सवाल", mr: "🔀 नवीन प्रश्न" },
        "correct": { en: "Great Job! 🎉", hi: "बहुत अच्छे! 🎉", mr: "खूप छान! 🎉" },
        "wrong": { en: "Try Again! ❌", hi: "फिर से कोशिश करें! ❌", mr: "पुन्हा प्रयत्न करा! ❌" },
        "total-score": { en: "Total Score: ", hi: "कुल स्कोर: ", mr: "एकूण गुण: " }
    };

    const TOPIC_ALIASES = {
        abc: "abc",
        alphabet: "abc",
        alphabets: "abc",
        abcbigsmall: "abcbigsmall",
        bigsmall: "abcbigsmall",
        animal: "animals",
        animals: "animals",
        bird: "birds",
        birds: "birds",
        bodypart: "bodyparts",
        bodyparts: "bodyparts",
        color: "colours",
        colors: "colours",
        colour: "colours",
        colours: "colours",
        flower: "flowers",
        flowers: "flowers",
        food: "foods",
        foods: "foods",
        fruit: "fruits",
        fruits: "fruits",
        insect: "insects",
        insects: "insects",
        number: "numbers",
        numbers: "numbers",
        shape: "shapes",
        shapes: "shapes",
        varnmala: "varnmala",
        varnamala: "varnmala",
        vegetable: "vegetables",
        vegetables: "vegetables",
        vehicle: "vehicles",
        vehicles: "vehicles"
    };

    const TOPIC_CONFIG = {
        animals: {
            title: { en: "🐾 Find The Animal!", hi: "🐾 जानवर खोजें!", mr: "🐾 प्राणी शोधा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/animals/${k}.webp`,
            rewardImg: (k) => `images/animals/${k}.webp`,
            soundFolder: "animals"
        },
        abc: {
            title: { en: "🔠 Find The Letter!", hi: "🔠 Find The Letter!", mr: "🔠 Find The Letter!" },
            langs: ["en"],
            type: "image",
            cardImg: (k) => `images/abc/letters/${k}.webp`,
            rewardImg: (k) => `images/abc/words/${k}.webp`,
            rewardFallbackImg: (k) => `images/abc/letters/${k}.webp`,
            soundFolder: "abc"
        },
        abcbigsmall: {
            title: { en: "🔤 Big & Small ABC!", hi: "🔤 बड़े और छोटे ABC!", mr: "🔤 मोठे व छोटे ABC!" },
            langs: ["en", "hi", "mr"],
            type: "bigsmall",
            soundPath: (_lang, k) => `sounds/en/abc big-small/${k}${k.toLowerCase()}.mp3`
        },
        varnmala: {
            title: { en: "अ वर्णमाला खोजें!", hi: "अ हिंदी वर्णमाला खोजें!", mr: "अ मराठी मुळाक्षरे शोधा!" },
            langs: ["hi", "mr"],
            type: "image",
            cardImg: (k) => `images/varnamala/letters/${k}.webp`,
            rewardImg: (k, lang) => `images/varnamala/words/${lang}/${k}.webp`,
            rewardFallbackImg: (k) => `images/varnamala/letters/${k}.webp`,
            soundFolder: "varnamala"
        },
        numbers: {
            title: { en: "🔢 Find The Number!", hi: "🔢 नंबर खोजें!", mr: "🔢 क्रमांक शोधा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k, lang) => `images/numbers/digits/${lang === "en" ? "en" : "devanagari"}/${k}.webp`,
            rewardImg: (k) => `images/numbers/objects/${k}.webp`,
            rewardFallbackImg: (k, lang) => `images/numbers/digits/${lang === "en" ? "en" : "devanagari"}/${k}.webp`,
            soundFolder: "numbers"
        },
        colours: {
            title: { en: "🌈 Find The Colour!", hi: "🌈 रंग खोजें!", mr: "🌈 रंग शोधा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/colours/${k}.webp`,
            rewardImg: (k) => `images/colours/${k}.webp`,
            soundFolder: "colours"
        },
        shapes: {
            title: { en: "🟢 Find The Shape!", hi: "🟢 आकार खोजें!", mr: "🟢 आकार शोधा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/shapes/basic/${k}.webp`,
            rewardImg: (k) => `images/shapes/basic/${k}.webp`,
            soundFolder: "shapes"
        },
        fruits: {
            title: { en: "🍎 Find The Fruit!", hi: "🍎 फल खोजें!", mr: "🍎 फळ शोधा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/fruits/${k}.webp`,
            rewardImg: (k) => `images/fruits/${k}.webp`,
            soundFolder: "fruits"
        },
        vegetables: {
            title: { en: "🥦 Find The Vegetable!", hi: "🥦 सब्ज़ी खोजें!", mr: "🥦 भाजी शोधा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/vegetables/${k}.webp`,
            rewardImg: (k) => `images/vegetables/${k}.webp`,
            soundFolder: "vegetables"
        },
        foods: {
            title: { en: "🍲 Find The Food!", hi: "🍲 खाना खोजें!", mr: "🍲 अन्न शोधा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/foods/${k}.webp`,
            rewardImg: (k) => `images/foods/${k}.webp`,
            soundFolder: "foods"
        },
        birds: {
            title: { en: "🦜 Find The Bird!", hi: "🦜 पक्षी खोजें!", mr: "🦜 पक्षी शोधा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/birds/${k}.webp`,
            rewardImg: (k) => `images/birds/${k}.webp`,
            soundFolder: "birds"
        },
        insects: {
            title: { en: "🦋 Find The Insect!", hi: "🦋 कीड़ा खोजें!", mr: "🦋 कीटक शोधा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/insects/${k}.webp`,
            rewardImg: (k) => `images/insects/${k}.webp`,
            soundFolder: "insects"
        },
        flowers: {
            title: { en: "🌸 Find The Flower!", hi: "🌸 फूल खोजें!", mr: "🌸 फूल शोधा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/flowers/${k}.webp`,
            rewardImg: (k) => `images/flowers/${k}.webp`,
            soundFolder: "flowers"
        },
        bodyparts: {
            title: { en: "👀 Find The Body Part!", hi: "👀 शरीर का अंग खोजें!", mr: "👀 शरीराचा अवयव शोधा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/bodyparts/${k}.webp`,
            rewardImg: (k) => `images/bodyparts/${k}.webp`,
            soundFolder: "bodyparts"
        },
        vehicles: {
            title: { en: "🚌 Find The Vehicle!", hi: "🚌 वाहन खोजें!", mr: "🚌 वाहन शोधा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/vehicles/${k}.webp`,
            rewardImg: (k) => `images/vehicles/${k}.webp`,
            soundFolder: "vehicles"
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
        const gameGrid = document.getElementById("gameGrid");
        const promptBox = document.getElementById("promptBox");
        const backBtn = document.getElementById("backBtn");
        const nextRoundBtn = document.getElementById("nextRoundBtn");
        const runnerEmojiEl = document.getElementById("runner-emoji");
        const targetIconEl = document.getElementById("target-icon");
        const runnerIconEl = document.getElementById("runner-icon");
        const progressLineEl = document.getElementById("progress-line");
        const dotsContainer = document.getElementById("dots-container");
        const feedbackOverlay = document.getElementById("feedback");
        const feedbackImg = document.getElementById("feedback-img");
        const feedbackLetter = document.getElementById("feedback-letter");
        const feedbackText = document.getElementById("feedback-text");
        const feedbackScore = document.getElementById("feedback-score");
        const langButtons = Array.from(document.querySelectorAll(".lang-btn"));

        // State
        let currentTopic = resolveTopicFromUrl();
        let currentLang = localStorage.getItem("mySecretLanguage") || "en";
        let score = 0;
        let roundsInCurrentLevel = 0;
        let themeIndex = 0;
        let currentOptions = [];
        let targetKey = "";
        let isPlaying = false;

        // Clean audio & timer cancellation tokens (prevents overlap or ghost popups)
        let activeAudio = null;
        let audioToken = 0;
        let roundToken = 0;
        let activeTimers = [];

        // Web Audio API jump sound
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
                gain.gain.setValueAtTime(0.28, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start();
                osc.stop(audioCtx.currentTime + 0.15);
            } catch (_) {}
        }

        function resolveTopicFromUrl() {
            const params = new URLSearchParams(window.location.search);
            const raw = (params.get("topic") || "animals").toLowerCase().trim();
            return TOPIC_ALIASES[raw] || "animals";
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
        }

        function playSequence(urls, onDone) {
            stopAllAudio();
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

        function getLabel(topic, key, lang) {
            const dict = ALL_DATA[topic] || {};
            const entry = dict[key];
            if (!entry) return key;
            return entry[lang] || entry.en || entry.hi || entry.mr || key;
        }

        function getItemSoundUrl(topic, key, lang) {
            const cfg = TOPIC_CONFIG[topic];
            if (cfg.soundPath) return cfg.soundPath(lang, key);
            return `sounds/${lang}/${cfg.soundFolder}/${key}.mp3`;
        }

        function playPromptAudio() {
            if (!targetKey) return;
            const itemUrl = getItemSoundUrl(currentTopic, targetKey, currentLang);
            let urls;

            if (currentLang === "en") {
                urls = ["sounds/en/where_is_the.mp3", itemUrl];
            } else if (currentLang === "hi") {
                urls = [itemUrl, "sounds/hi/kahan_hai.mp3"];
            } else {
                urls = [itemUrl, "sounds/mr/kuthe_aahe.mp3"];
            }
            playSequence(urls);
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

        function updateProgressTrack(isJumping, step) {
            const pct = Math.min(100, (step / ROUNDS_PER_LEVEL) * 100);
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
                const isAllowed = allowed.includes(lang);
                btn.classList.toggle("hidden", !isAllowed);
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
                targetNameEl.innerText = getLabel(currentTopic, targetKey, currentLang);
            }
        }

        function renderGrid() {
            const cfg = TOPIC_CONFIG[currentTopic];
            gameGrid.innerHTML = "";

            currentOptions.forEach((itemKey) => {
                const card = document.createElement("div");
                card.className = cfg.type === "bigsmall" ? "card text-card" : "card";
                card.setAttribute("role", "button");
                card.setAttribute("tabindex", "0");
                const altLabel = getLabel(currentTopic, itemKey, currentLang);
                card.setAttribute("aria-label", "Select " + altLabel);

                if (cfg.type === "bigsmall") {
                    card.innerHTML = `
                        <span class="grid-big">${itemKey}</span>
                        <span class="grid-small">${itemKey.toLowerCase()}</span>
                    `;
                } else {
                    const img = document.createElement("img");
                    img.src = cfg.cardImg(itemKey, currentLang);
                    img.alt = altLabel;
                    img.loading = "eager";
                    card.appendChild(img);
                }

                const choose = () => handleGuess(itemKey, card);
                card.addEventListener("click", choose);
                card.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        choose();
                    }
                });

                gameGrid.appendChild(card);
            });
        }

        function hideFeedback() {
            feedbackOverlay.classList.add("hidden");
            feedbackOverlay.onclick = null;
            feedbackImg.classList.add("hidden");
            feedbackImg.onerror = null;
            feedbackImg.src = BLANK_IMG;
            feedbackLetter.classList.add("hidden");
            feedbackLetter.innerHTML = "";
        }

        function startNewRound(autoPlayAudio = true) {
            clearAllTimers();
            stopAllAudio();
            hideFeedback();

            roundToken++;
            const myRound = roundToken;
            isPlaying = true;
            updateProgressTrack(false, roundsInCurrentLevel);

            const dict = ALL_DATA[currentTopic] || {};
            const allKeys = Object.keys(dict);
            if (allKeys.length === 0) return;

            // Fisher-Yates shuffle for true randomness
            const pool = allKeys.slice();
            for (let i = pool.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [pool[i], pool[j]] = [pool[j], pool[i]];
            }

            currentOptions = pool.slice(0, Math.min(4, pool.length));
            targetKey = currentOptions[Math.floor(Math.random() * currentOptions.length)];
            targetNameEl.innerText = getLabel(currentTopic, targetKey, currentLang);

            renderGrid();

            if (autoPlayAudio) {
                scheduleTimer(() => {
                    if (myRound === roundToken && isPlaying) {
                        playPromptAudio();
                    }
                }, 400);
            }
        }

        function handleGuess(guessedKey, cardElement) {
            if (!isPlaying) return;
            const myRound = roundToken;

            if (guessedKey === targetKey) {
                isPlaying = false;
                stopAllAudio();

                score += 10;
                scoreEl.innerText = score;
                updateProgressTrack(true, roundsInCurrentLevel + 1);

                scheduleTimer(() => {
                    if (myRound !== roundToken) return;

                    feedbackScore.innerText = UI_TEXT["total-score"][currentLang] + score;
                    feedbackScore.classList.remove("hidden");
                    feedbackText.innerText = UI_TEXT["correct"][currentLang];
                    feedbackText.className = "correct-text";
                    feedbackImg.classList.add("hidden");
                    feedbackLetter.classList.add("hidden");
                    feedbackOverlay.classList.remove("hidden");

                    if (typeof confetti === "function") {
                        confetti({ particleCount: 120, spread: 75, origin: { y: 0.6 }, zIndex: 9999 });
                    }

                    const showPhaseTwo = () => {
                        if (myRound !== roundToken) return;
                        const cfg = TOPIC_CONFIG[currentTopic];
                        feedbackText.innerText = getLabel(currentTopic, targetKey, currentLang);

                        if (cfg.type === "bigsmall") {
                            feedbackLetter.innerHTML = `<span class="grid-big">${targetKey}</span><span class="grid-small">${targetKey.toLowerCase()}</span>`;
                            feedbackLetter.classList.remove("hidden");
                        } else {
                            feedbackImg.onerror = () => {
                                feedbackImg.onerror = null;
                                if (cfg.rewardFallbackImg) {
                                    feedbackImg.src = cfg.rewardFallbackImg(targetKey, currentLang);
                                } else {
                                    feedbackImg.classList.add("hidden");
                                }
                            };
                            feedbackImg.src = cfg.rewardImg(targetKey, currentLang);
                            feedbackImg.classList.remove("hidden");
                        }

                        let hasAdvanced = false;
                        const advance = () => {
                            if (hasAdvanced || myRound !== roundToken) return;
                            hasAdvanced = true;
                            roundsInCurrentLevel++;

                            // Smooth in-memory theme rotation after every 5 rounds (NO page reload!)
                            if (roundsInCurrentLevel >= ROUNDS_PER_LEVEL) {
                                roundsInCurrentLevel = 0;
                                themeIndex = (themeIndex + 1) % THEMES.length;
                                applyTheme();
                            }
                            startNewRound(true);
                        };

                        scheduleTimer(() => {
                            if (myRound === roundToken) {
                                feedbackOverlay.onclick = advance;
                            }
                        }, 400);

                        const rewardAudio = getItemSoundUrl(currentTopic, targetKey, currentLang);
                        playSequence([rewardAudio], () => {
                            scheduleTimer(advance, 1400);
                        });
                    };

                    playSequence([`sounds/${currentLang}/great_job.mp3`], showPhaseTwo);
                }, 700);
            } else {
                cardElement.classList.add("shake");
                feedbackText.innerText = UI_TEXT["wrong"][currentLang];
                feedbackText.className = "wrong-text";
                feedbackImg.classList.add("hidden");
                feedbackLetter.classList.add("hidden");
                feedbackScore.classList.add("hidden");
                feedbackOverlay.classList.remove("hidden");

                playSequence([`sounds/${currentLang}/try_again.mp3`]);

                scheduleTimer(() => {
                    if (myRound !== roundToken) return;
                    feedbackOverlay.classList.add("hidden");
                    cardElement.classList.remove("shake");
                }, 1100);
            }
        }

        function switchTopic(newTopic, updateUrl = true) {
            currentTopic = TOPIC_ALIASES[newTopic] || "animals";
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

        // Event listeners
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

                // Re-render cards for Numbers so digits swap between English and Devanagari
                if (currentTopic === "numbers" && isPlaying) {
                    renderGrid();
                }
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