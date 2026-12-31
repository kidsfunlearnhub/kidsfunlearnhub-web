"use strict";

(function () {
    const ROUNDS_PER_LEVEL = 5;
    const MATCHES_PER_ROUND = 3;
    const TOTAL_MATCHES_PER_LEVEL = ROUNDS_PER_LEVEL * MATCHES_PER_ROUND;

    const THEMES = [
        { runner: "🦁", target: "🌿" },
        { runner: "🐒", target: "🍌" },
        { runner: "🐇", target: "🥕" },
        { runner: "🐘", target: "🌴" },
        { runner: "🚀", target: "⭐" }
    ];

    const UI_TEXT = {
        "score-label": { en: "Score:", hi: "स्कोर:", mr: "गुण:" },
        "backBtn": { en: "⬅ Back to Safari", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "nextRoundBtn": { en: "🔀 New Puzzle", hi: "🔀 नई पहेली", mr: "🔀 नवीन कोडे" },
        "correct": { en: "Great Job! 🎉", hi: "बहुत अच्छे! 🎉", mr: "खूप छान! 🎉" },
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
            title: { en: "🦁 Animal Shadow Match!", hi: "🦁 जानवर परछाई मिलान!", mr: "🦁 प्राणी सावली जुळवा!" },
            instruction: { en: "Match the animals to their shadows!", hi: "जानवरों को उनकी परछाई से मिलाएँ!", mr: "प्राण्यांना त्यांच्या सावलीशी जुळवा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/animals/${k}.webp`,
            soundFolder: "animals"
        },
        abc: {
            title: { en: "🔠 ABC Shadow Match!", hi: "🔠 ABC Shadow Match!", mr: "🔠 ABC Shadow Match!" },
            instruction: { en: "Match the letters to their shadows!", hi: "Match the letters to their shadows!", mr: "Match the letters to their shadows!" },
            langs: ["en"],
            type: "image",
            cardImg: (k) => `images/abc/letters/${k}.webp`,
            soundFolder: "abc"
        },
        abcbigsmall: {
            title: { en: "🔤 Big & Small ABC Shadow!", hi: "🔤 बड़े और छोटे ABC परछाई!", mr: "🔤 मोठे व छोटे ABC सावली!" },
            instruction: { en: "Match the ABC pairs to their shadows!", hi: "अक्षरों को उनकी परछाई से मिलाएँ!", mr: "अक्षरांना त्यांच्या सावलीशी जुळवा!" },
            langs: ["en", "hi", "mr"],
            type: "bigsmall",
            soundPath: (_lang, k) => `sounds/en/abc big-small/${k}${k.toLowerCase()}.mp3`
        },
        varnmala: {
            title: { en: "अ वर्णमाला परछाई मिलान!", hi: "अ हिंदी वर्णमाला परछाई मिलान!", mr: "अ मराठी मुळाक्षरे सावली जुळवा!" },
            instruction: { en: "अक्षरों को उनकी परछाई से मिलाएँ!", hi: "अक्षरों को उनकी परछाई से मिलाएँ!", mr: "अक्षरांना त्यांच्या सावलीशी जुळवा!" },
            langs: ["hi", "mr"],
            type: "image",
            cardImg: (k) => `images/varnamala/letters/${k}.webp`,
            soundFolder: "varnamala"
        },
        numbers: {
            title: { en: "🔢 Number Shadow Match!", hi: "🔢 संख्या परछाई मिलान!", mr: "🔢 अंक सावली जुळवा!" },
            instruction: { en: "Match the numbers to their shadows!", hi: "संख्याओं को उनकी परछाई से मिलाएँ!", mr: "अंकांना त्यांच्या सावलीशी जुळवा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k, lang) => `images/numbers/digits/${lang === "en" ? "en" : "devanagari"}/${k}.webp`,
            soundFolder: "numbers"
        },
        shapes: {
            title: { en: "🟢 Shape Shadow Match!", hi: "🟢 आकार परछाई मिलान!", mr: "🟢 आकार सावली जुळवा!" },
            instruction: { en: "Match the shapes to their shadows!", hi: "आकारों को उनकी परछाई से मिलाएँ!", mr: "आकारांना त्यांच्या सावलीशी जुळवा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/shapes/basic/${k}.webp`,
            soundFolder: "shapes"
        },
        fruits: {
            title: { en: "🍎 Fruit Shadow Match!", hi: "🍎 फल परछाई मिलान!", mr: "🍎 फळे सावली जुळवा!" },
            instruction: { en: "Match the fruits to their shadows!", hi: "फलों को उनकी परछाई से मिलाएँ!", mr: "फळांना त्यांच्या सावलीशी जुळवा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/fruits/${k}.webp`,
            soundFolder: "fruits"
        },
        vegetables: {
            title: { en: "🥦 Vegetable Shadow Match!", hi: "🥦 सब्ज़ी परछाई मिलान!", mr: "🥦 भाजी सावली जुळवा!" },
            instruction: { en: "Match the vegetables to their shadows!", hi: "सब्ज़ियों को उनकी परछाई से मिलाएँ!", mr: "भाज्यांना त्यांच्या सावलीशी जुळवा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/vegetables/${k}.webp`,
            soundFolder: "vegetables"
        },
        foods: {
            title: { en: "🍲 Food Shadow Match!", hi: "🍲 खाना परछाई मिलान!", mr: "🍲 अन्न सावली जुळवा!" },
            instruction: { en: "Match the foods to their shadows!", hi: "खाने को उसकी परछाई से मिलाएँ!", mr: "अन्नाला त्याच्या सावलीशी जुळवा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/foods/${k}.webp`,
            soundFolder: "foods"
        },
        birds: {
            title: { en: "🦜 Bird Shadow Match!", hi: "🦜 पक्षी परछाई मिलान!", mr: "🦜 पक्षी सावली जुळवा!" },
            instruction: { en: "Match the birds to their shadows!", hi: "पक्षियों को उनकी परछाई से मिलाएँ!", mr: "पक्ष्यांना त्यांच्या सावलीशी जुळवा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/birds/${k}.webp`,
            soundFolder: "birds"
        },
        insects: {
            title: { en: "🦋 Insect Shadow Match!", hi: "🦋 कीट परछाई मिलान!", mr: "🦋 कीटक सावली जुळवा!" },
            instruction: { en: "Match the insects to their shadows!", hi: "कीड़ों को उनकी परछाई से मिलाएँ!", mr: "कीटकांना त्यांच्या सावलीशी जुळवा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/insects/${k}.webp`,
            soundFolder: "insects"
        },
        flowers: {
            title: { en: "🌸 Flower Shadow Match!", hi: "🌸 फूल परछाई मिलान!", mr: "🌸 फूल सावली जुळवा!" },
            instruction: { en: "Match the flowers to their shadows!", hi: "फूलों को उनकी परछाई से मिलाएँ!", mr: "फुलांना त्यांच्या सावलीशी जुळवा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/flowers/${k}.webp`,
            soundFolder: "flowers"
        },
        bodyparts: {
            title: { en: "👀 Body Parts Shadow Match!", hi: "👀 शरीर अंग परछाई मिलान!", mr: "👀 शरीराचे अवयव सावली जुळवा!" },
            instruction: { en: "Match the body parts to their shadows!", hi: "शरीर के अंगों को उनकी परछाई से मिलाएँ!", mr: "शरीराच्या अवयवांना त्यांच्या सावलीशी जुळवा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/bodyparts/${k}.webp`,
            soundFolder: "bodyparts"
        },
        vehicles: {
            title: { en: "🚌 Vehicle Shadow Match!", hi: "🚌 वाहन परछाई मिलान!", mr: "🚌 वाहन सावली जुळवा!" },
            instruction: { en: "Match the vehicles to their shadows!", hi: "वाहनों को उनकी परछाई से मिलाएँ!", mr: "वाहनांना त्यांच्या सावलीशी जुळवा!" },
            langs: ["en", "hi", "mr"],
            type: "image",
            cardImg: (k) => `images/vehicles/${k}.webp`,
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
        const promptBox = document.getElementById("promptBox");
        const matchContainer = document.getElementById("match-container");
        const svgCanvas = document.getElementById("line-canvas");
        const leftColumn = document.getElementById("left-column");
        const rightColumn = document.getElementById("right-column");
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
        let matchesFound = 0;
        let selectedLeftCard = null;
        let currentMatchedPairs = [];
        let isRoundFinishing = false;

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
            if ("speechSynthesis" in window) {
                window.speechSynthesis.cancel();
            }
        }

        function playAudio(url, onDone) {
            stopAllAudio();
            const myToken = audioToken;
            const audio = new Audio(url);
            activeAudio = audio;
            let settled = false;

            const finish = () => {
                if (settled || myToken !== audioToken) return;
                settled = true;
                if (onDone) onDone();
            };

            audio.onended = finish;
            audio.onerror = finish;
            const p = audio.play();
            if (p && typeof p.catch === "function") {
                p.catch(finish);
            }
        }

        function speakInstruction() {
            if (!("speechSynthesis" in window)) return;
            stopAllAudio();
            const text = TOPIC_CONFIG[currentTopic].instruction[currentLang] || TOPIC_CONFIG[currentTopic].instruction.en;
            const msg = new SpeechSynthesisUtterance(text);
            msg.lang = currentLang === "hi" ? "hi-IN" : currentLang === "mr" ? "mr-IN" : "en-IN";
            msg.rate = 0.88;
            msg.pitch = 1.15;
            window.speechSynthesis.speak(msg);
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

        function applyTheme() {
            const theme = THEMES[themeIndex % THEMES.length];
            runnerEmojiEl.innerText = theme.runner;
            targetIconEl.innerText = theme.target;
        }

        function initProgressTrack() {
            dotsContainer.innerHTML = "";
            for (let i = 0; i <= TOTAL_MATCHES_PER_LEVEL; i++) {
                const dot = document.createElement("div");
                dot.className = "path-dot";
                dotsContainer.appendChild(dot);
            }
        }

        function updateProgressTrack(isJumping) {
            const totalDone = (roundsInCurrentLevel * MATCHES_PER_ROUND) + matchesFound;
            const pct = Math.min(100, (totalDone / TOTAL_MATCHES_PER_LEVEL) * 100);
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
            instructionEl.innerText = cfg.instruction[currentLang] || cfg.instruction.en;
            backBtn.innerText = UI_TEXT["backBtn"][currentLang];
            nextRoundBtn.innerText = UI_TEXT["nextRoundBtn"][currentLang];
            feedbackText.innerText = UI_TEXT["correct"][currentLang];
        }

        function shuffleArray(arr) {
            const copy = arr.slice();
            for (let i = copy.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [copy[i], copy[j]] = [copy[j], copy[i]];
            }
            return copy;
        }

        function populateCardContent(card, key, isShadow) {
            const cfg = TOPIC_CONFIG[currentTopic];
            const label = getLabel(currentTopic, key, currentLang);
            card.innerHTML = "";

            if (cfg.type === "bigsmall") {
                card.classList.add("text-card");
                if (isShadow) card.classList.add("shadow-text");
                card.innerHTML = `
                    <span class="grid-big">${key}</span>
                    <span class="grid-small">${key.toLowerCase()}</span>
                `;
            } else {
                const img = document.createElement("img");
                img.src = cfg.cardImg(key, currentLang);
                img.alt = isShadow ? `${label} Silhouette` : label;
                if (isShadow) img.className = "shadow-img";
                img.loading = "eager";
                card.appendChild(img);
            }
        }

        function refreshNumberImages() {
            if (currentTopic !== "numbers") return;
            const cfg = TOPIC_CONFIG.numbers;
            document.querySelectorAll(".match-card").forEach((card) => {
                const key = card.dataset.key;
                const img = card.querySelector("img");
                if (key && img) {
                    img.src = cfg.cardImg(key, currentLang);
                }
            });
        }

        function drawLine(el1, el2, animate = true) {
            const containerRect = matchContainer.getBoundingClientRect();
            const rect1 = el1.getBoundingClientRect();
            const rect2 = el2.getBoundingClientRect();

            const startX = rect1.right - containerRect.left;
            const startY = rect1.top + (rect1.height / 2) - containerRect.top;
            const endX = rect2.left - containerRect.left;
            const endY = rect2.top + (rect2.height / 2) - containerRect.top;

            const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line.setAttribute("x1", startX);
            line.setAttribute("y1", startY);
            line.setAttribute("x2", endX);
            line.setAttribute("y2", endY);
            line.setAttribute("stroke", "#4caf50");
            line.setAttribute("stroke-width", "6");
            line.setAttribute("stroke-linecap", "round");

            if (animate) {
                line.style.strokeDasharray = "1000";
                line.style.strokeDashoffset = "1000";
                line.style.transition = "stroke-dashoffset 0.45s ease-out";
                svgCanvas.appendChild(line);
                requestAnimationFrame(() => {
                    line.style.strokeDashoffset = "0";
                });
            } else {
                svgCanvas.appendChild(line);
            }
        }

        function redrawLines() {
            svgCanvas.innerHTML = "";
            currentMatchedPairs.forEach((pair) => drawLine(pair.left, pair.right, false));
        }

        function startNewRound() {
            clearAllTimers();
            stopAllAudio();
            feedbackOverlay.classList.add("hidden");
            feedbackOverlay.onclick = null;

            roundToken++;
            isRoundFinishing = false;
            matchesFound = 0;
            selectedLeftCard = null;
            currentMatchedPairs = [];
            svgCanvas.innerHTML = "";
            leftColumn.innerHTML = "";
            rightColumn.innerHTML = "";
            updateProgressTrack(false);

            const dict = ALL_DATA[currentTopic] || {};
            const allKeys = Object.keys(dict);
            if (allKeys.length === 0) return;

            const leftOptions = shuffleArray(allKeys).slice(0, Math.min(MATCHES_PER_ROUND, allKeys.length));
            let rightOptions = shuffleArray(leftOptions);

            // Ensure silhouettes are not aligned straight across identically
            if (rightOptions.length > 1 && rightOptions.every((k, i) => k === leftOptions[i])) {
                [rightOptions[0], rightOptions[1]] = [rightOptions[1], rightOptions[0]];
            }

            leftOptions.forEach((itemKey) => {
                const card = document.createElement("div");
                card.className = "match-card left-card";
                card.dataset.key = itemKey;
                card.setAttribute("role", "button");
                card.setAttribute("tabindex", "0");
                card.setAttribute("aria-label", "Select " + getLabel(currentTopic, itemKey, currentLang));
                populateCardContent(card, itemKey, false);

                const onPick = () => handleLeftClick(card);
                card.addEventListener("click", onPick);
                card.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onPick();
                    }
                });
                leftColumn.appendChild(card);
            });

            rightOptions.forEach((itemKey) => {
                const card = document.createElement("div");
                card.className = "match-card shadow-card";
                card.dataset.key = itemKey;
                card.setAttribute("role", "button");
                card.setAttribute("tabindex", "0");
                card.setAttribute("aria-label", "Match with " + getLabel(currentTopic, itemKey, currentLang) + " shadow");
                populateCardContent(card, itemKey, true);

                const onMatch = () => handleRightClick(card);
                card.addEventListener("click", onMatch);
                card.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onMatch();
                    }
                });
                rightColumn.appendChild(card);
            });
        }

        function handleLeftClick(card) {
            if (isRoundFinishing || card.classList.contains("matched")) return;
            if (selectedLeftCard === card) {
                card.classList.remove("selected");
                selectedLeftCard = null;
                return;
            }
            if (selectedLeftCard) {
                selectedLeftCard.classList.remove("selected");
            }
            selectedLeftCard = card;
            card.classList.add("selected");
        }

        function handleRightClick(shadowCard) {
            if (isRoundFinishing || shadowCard.classList.contains("matched")) return;

            if (!selectedLeftCard) {
                shadowCard.classList.add("shake");
                scheduleTimer(() => shadowCard.classList.remove("shake"), 450);
                return;
            }

            const leftKey = selectedLeftCard.dataset.key;
            const rightKey = shadowCard.dataset.key;

            if (leftKey === rightKey) {
                drawLine(selectedLeftCard, shadowCard, true);
                currentMatchedPairs.push({ left: selectedLeftCard, right: shadowCard });

                selectedLeftCard.classList.remove("selected");
                selectedLeftCard.classList.add("matched");
                shadowCard.classList.add("matched");
                selectedLeftCard = null;

                score += 10;
                scoreEl.innerText = score;
                matchesFound++;
                updateProgressTrack(true);

                const myRound = roundToken;
                const matchSound = getItemSoundUrl(currentTopic, leftKey, currentLang);

                if (matchesFound === MATCHES_PER_ROUND) {
                    isRoundFinishing = true;
                    playAudio(matchSound, () => {
                        if (myRound === roundToken) {
                            scheduleTimer(() => showRoundComplete(myRound), 450);
                        }
                    });
                } else {
                    playAudio(matchSound);
                }
            } else {
                shadowCard.classList.add("shake");
                playAudio(`sounds/${currentLang}/try_again.mp3`);
                scheduleTimer(() => shadowCard.classList.remove("shake"), 450);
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
                roundsInCurrentLevel++;

                // Smooth in-memory theme rotation after 5 rounds (NO page reload!)
                if (roundsInCurrentLevel >= ROUNDS_PER_LEVEL) {
                    roundsInCurrentLevel = 0;
                    themeIndex = (themeIndex + 1) % THEMES.length;
                    applyTheme();
                }
                startNewRound();
            };

            scheduleTimer(() => {
                if (myRound === roundToken) {
                    feedbackOverlay.onclick = advance;
                }
            }, 400);

            playAudio(`sounds/${currentLang}/great_job.mp3`, () => {
                scheduleTimer(advance, 1200);
            });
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
            startNewRound();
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
                refreshNumberImages();
            });
        });

        promptBox.addEventListener("click", speakInstruction);
        promptBox.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                speakInstruction();
            }
        });

        nextRoundBtn.addEventListener("click", startNewRound);

        backBtn.addEventListener("click", (e) => {
            const savedReturn = sessionStorage.getItem("hubReturnUrl");
            if (savedReturn) {
                e.preventDefault();
                window.location.href = savedReturn;
            }
        });

        window.addEventListener("resize", redrawLines);

        // Initialize Studio
        initProgressTrack();
        applyTheme();
        topicSelect.value = currentTopic;
        syncLanguageButtons();
        updateUiText();
        startNewRound();
    });
})();