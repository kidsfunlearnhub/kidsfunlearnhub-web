"use strict";

(function () {
    const BLANK_IMG = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
    const ROUNDS_PER_LEVEL = 5;
    const BG_POSITIONS = ["0% 0%", "100% 0%", "0% 100%", "100% 100%"];

    const COUNT_IMAGES = [
        "images/numberscount/sparrow.webp", "images/numberscount/tiger.webp", "images/numberscount/lion.webp",
        "images/numberscount/elephant.webp", "images/numberscount/dog.webp", "images/numberscount/ant.webp",
        "images/numberscount/butterfly.webp", "images/numberscount/t1.webp", "images/numberscount/capsicum.webp",
        "images/numberscount/cat.webp", "images/numberscount/17.webp", "images/numberscount/parrot.webp",
        "images/numberscount/pigeon.webp", "images/numberscount/cow.webp", "images/numberscount/guava.webp",
        "images/numberscount/housefly.webp", "images/numberscount/ladybug.webp", "images/numberscount/lotus.webp",
        "images/numberscount/monkey.webp", "images/numberscount/8.webp"
    ];

    const THEMES = [
        { runner: "🐒", target: "🍌" },
        { runner: "🐇", target: "🥕" },
        { runner: "🐸", target: "🏞️" },
        { runner: "🚗", target: "🏁" },
        { runner: "🚀", target: "⭐" }
    ];

    const UI_TEXT = {
        "score-label": { en: "Score:", hi: "स्कोर:", mr: "गुण:" },
        "backBtn": { en: "⬅ Back to Safari", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "nextRoundBtn": { en: "🔀 New Puzzle", hi: "🔀 नई पहेली", mr: "🔀 नवीन कोडे" },
        "correct": { en: "Great Job! 🎉", hi: "बहुत अच्छे! 🎉", mr: "खूप छान! 🎉" },
        "total-score": { en: "Total Score: ", hi: "कुल स्कोर: ", mr: "एकूण गुण: " },
        "jigsawInstruction": { en: "Complete the picture!", hi: "चित्र पूरा करें!", mr: "चित्र पूर्ण करा!" }
    };

    const TOPIC_ALIASES = {
        abc: "abc",
        alphabet: "abc",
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
        vehicles: {
            mode: "jigsaw",
            title: { en: "🚌 Vehicle Picture Puzzle!", hi: "🚌 वाहन चित्र पहेली!", mr: "🚌 वाहन चित्र कोडे!" },
            langs: ["en", "hi", "mr"],
            img: (k) => `images/vehicles/${k}.webp`,
            soundFolder: "vehicles"
        },
        animals: {
            mode: "jigsaw",
            title: { en: "🦁 Animal Picture Puzzle!", hi: "🦁 जानवर चित्र पहेली!", mr: "🦁 प्राणी चित्र कोडे!" },
            langs: ["en", "hi", "mr"],
            img: (k) => `images/animals/${k}.webp`,
            soundFolder: "animals"
        },
        fruits: {
            mode: "jigsaw",
            title: { en: "🍎 Fruit Picture Puzzle!", hi: "🍎 फल चित्र पहेली!", mr: "🍎 फळ चित्र कोडे!" },
            langs: ["en", "hi", "mr"],
            img: (k) => `images/fruits/${k}.webp`,
            soundFolder: "fruits"
        },
        vegetables: {
            mode: "jigsaw",
            title: { en: "🥦 Vegetable Picture Puzzle!", hi: "🥦 सब्ज़ी चित्र पहेली!", mr: "🥦 भाजी चित्र कोडे!" },
            langs: ["en", "hi", "mr"],
            img: (k) => `images/vegetables/${k}.webp`,
            soundFolder: "vegetables"
        },
        foods: {
            mode: "jigsaw",
            title: { en: "🍲 Food Picture Puzzle!", hi: "🍲 खाना चित्र पहेली!", mr: "🍲 अन्न चित्र कोडे!" },
            langs: ["en", "hi", "mr"],
            img: (k) => `images/foods/${k}.webp`,
            soundFolder: "foods"
        },
        birds: {
            mode: "jigsaw",
            title: { en: "🦜 Bird Picture Puzzle!", hi: "🦜 पक्षी चित्र पहेली!", mr: "🦜 पक्षी चित्र कोडे!" },
            langs: ["en", "hi", "mr"],
            img: (k) => `images/birds/${k}.webp`,
            soundFolder: "birds"
        },
        insects: {
            mode: "jigsaw",
            title: { en: "🦋 Insect Picture Puzzle!", hi: "🦋 कीट चित्र पहेली!", mr: "🦋 कीटक चित्र कोडे!" },
            langs: ["en", "hi", "mr"],
            img: (k) => `images/insects/${k}.webp`,
            soundFolder: "insects"
        },
        flowers: {
            mode: "jigsaw",
            title: { en: "🌸 Flower Picture Puzzle!", hi: "🌸 फूल चित्र पहेली!", mr: "🌸 फूल चित्र कोडे!" },
            langs: ["en", "hi", "mr"],
            img: (k) => `images/flowers/${k}.webp`,
            soundFolder: "flowers"
        },
        bodyparts: {
            mode: "jigsaw",
            title: { en: "👀 Body Parts Puzzle!", hi: "👀 शरीर अंग चित्र पहेली!", mr: "👀 शरीराचे अवयव कोडे!" },
            langs: ["en", "hi", "mr"],
            img: (k) => `images/bodyparts/${k}.webp`,
            soundFolder: "bodyparts"
        },
        colours: {
            mode: "jigsaw",
            title: { en: "🌈 Colour Picture Puzzle!", hi: "🌈 रंग चित्र पहेली!", mr: "🌈 रंग चित्र कोडे!" },
            langs: ["en", "hi", "mr"],
            img: (k) => `images/colours/${k}.webp`,
            soundFolder: "colours"
        },
        shapes: {
            mode: "jigsaw",
            title: { en: "🟢 Shape Picture Puzzle!", hi: "🟢 आकार चित्र पहेली!", mr: "🟢 आकार चित्र कोडे!" },
            langs: ["en", "hi", "mr"],
            img: (k) => `images/shapes/basic/${k}.webp`,
            soundFolder: "shapes"
        },
        abc: {
            mode: "pair",
            pairType: "abc",
            title: { en: "🔠 ABC Word Puzzle!", hi: "🔠 ABC Word Puzzle!", mr: "🔠 ABC Word Puzzle!" },
            instruction: { en: "Drag each picture to its matching letter!", hi: "Drag each picture to its matching letter!", mr: "Drag each picture to its matching letter!" },
            langs: ["en"],
            soundFolder: "abc"
        },
        abcbigsmall: {
            mode: "pair",
            pairType: "bigsmall",
            title: { en: "🔤 Big & Small ABC Puzzle!", hi: "🔤 बड़े और छोटे ABC पहेली!", mr: "🔤 मोठे व छोटे ABC कोडे!" },
            instruction: { en: "Drag each small letter to its BIG letter!", hi: "छोटे अक्षर को खींचकर बड़े अक्षर के पास रखें!", mr: "छोटे अक्षर ओढून मोठ्या अक्षरासमोर ठेवा!" },
            langs: ["en", "hi", "mr"],
            soundPath: (_lang, k) => `sounds/en/abc big-small/${k.toUpperCase()}${k.toLowerCase()}.mp3`
        },
        numbers: {
            mode: "pair",
            pairType: "numbers",
            title: { en: "🔢 Count & Match Puzzle (1–20)!", hi: "🔢 गिनती मिलान पहेली (1–20)!", mr: "🔢 मोजणी जुळवा कोडे (1–20)!" },
            instruction: { en: "Count the objects and drag to the matching number!", hi: "वस्तुएँ गिनें और खींचकर सही संख्या के पास रखें!", mr: "वस्तू मोजा आणि ओढून योग्य अंकासमोर ठेवा!" },
            langs: ["en", "hi", "mr"],
            soundFolder: "numbers"
        },
        varnmala: {
            mode: "pair",
            pairType: "varnmala",
            title: { en: "अ वर्णमाला मिलान पहेली!", hi: "अ हिंदी वर्णमाला पहेली!", mr: "अ मराठी मुळाक्षरे कोडे!" },
            instruction: { en: "चित्र को खींचकर सही अक्षर के पास रखें!", hi: "चित्र को खींचकर सही अक्षर के पास रखें!", mr: "चित्र ओढून योग्य अक्षरासमोर ठेवा!" },
            langs: ["hi", "mr"],
            soundFolder: "varnamala"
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
        const jigsawArea = document.getElementById("jigsaw-area");
        const puzzleBoard = document.getElementById("puzzle-board");
        const piecesTray = document.getElementById("pieces-tray");
        const pairArea = document.getElementById("pair-area");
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
        const feedbackImg = document.getElementById("feedback-img");
        const feedbackText = document.getElementById("feedback-text");
        const feedbackScore = document.getElementById("feedback-score");
        const langButtons = Array.from(document.querySelectorAll(".lang-btn"));

        // State
        let currentTopic = resolveTopicFromUrl();
        let currentLang = localStorage.getItem("mySecretLanguage") || "en";
        let score = 0;
        let roundsInCurrentLevel = 0;
        let themeIndex = 0;
        let stepInRound = 0;
        let currentTargetKey = "";
        let selectedPieceEl = null;
        let isRoundFinishing = false;

        // Drag state (Pair mode)
        let activeDrag = null;
        let suppressNextClick = false;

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
            const raw = (params.get("topic") || "vehicles").toLowerCase().trim();
            return TOPIC_ALIASES[raw] || "vehicles";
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

        function cleanupDrag() {
            if (!activeDrag) return;
            if (activeDrag.ghost && activeDrag.ghost.parentNode) {
                activeDrag.ghost.parentNode.removeChild(activeDrag.ghost);
            }
            if (activeDrag.sourceEl) {
                activeDrag.sourceEl.classList.remove("dragging-source");
            }
            document.querySelectorAll(".pair-target-row.drag-over").forEach((r) => r.classList.remove("drag-over"));
            activeDrag = null;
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

        function getStepsPerRound() {
            return TOPIC_CONFIG[currentTopic].mode === "jigsaw" ? 4 : 3;
        }

        function applyTheme() {
            const theme = THEMES[themeIndex % THEMES.length];
            runnerEmojiEl.innerText = theme.runner;
            targetIconEl.innerText = theme.target;
        }

        function initProgressTrack() {
            const totalSteps = ROUNDS_PER_LEVEL * getStepsPerRound();
            dotsContainer.innerHTML = "";
            for (let i = 0; i <= totalSteps; i++) {
                const dot = document.createElement("div");
                dot.className = "path-dot";
                dotsContainer.appendChild(dot);
            }
        }

        function updateProgressTrack(isJumping) {
            const stepsPerRound = getStepsPerRound();
            const totalSteps = ROUNDS_PER_LEVEL * stepsPerRound;
            const done = (roundsInCurrentLevel * stepsPerRound) + stepInRound;
            const pct = Math.min(100, (done / totalSteps) * 100);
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
            instructionEl.innerText = cfg.mode === "jigsaw"
                ? UI_TEXT["jigsawInstruction"][currentLang]
                : (cfg.instruction[currentLang] || cfg.instruction.en);
            backBtn.innerText = UI_TEXT["backBtn"][currentLang];
            nextRoundBtn.innerText = UI_TEXT["nextRoundBtn"][currentLang];
        }

        function shuffleArray(arr) {
            const copy = arr.slice();
            for (let i = copy.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [copy[i], copy[j]] = [copy[j], copy[i]];
            }
            return copy;
        }

        function hideFeedback() {
            feedbackOverlay.classList.add("hidden");
            feedbackOverlay.onclick = null;
            feedbackImg.classList.add("hidden");
            feedbackImg.src = BLANK_IMG;
        }

        function handlePromptClick() {
            const cfg = TOPIC_CONFIG[currentTopic];
            if (cfg.mode === "jigsaw" && currentTargetKey) {
                playAudio(getItemSoundUrl(currentTopic, currentTargetKey, currentLang));
                return;
            }
            if ("speechSynthesis" in window) {
                stopAllAudio();
                const text = cfg.instruction[currentLang] || cfg.instruction.en;
                const msg = new SpeechSynthesisUtterance(text);
                msg.lang = currentLang === "hi" ? "hi-IN" : currentLang === "mr" ? "mr-IN" : "en-IN";
                msg.rate = 0.88;
                msg.pitch = 1.15;
                window.speechSynthesis.speak(msg);
            }
        }

        // --- MODE 1: JIGSAW BUILDER ---
        function startJigsawRound() {
            jigsawArea.classList.remove("hidden");
            pairArea.classList.add("hidden");

            puzzleBoard.innerHTML = "";
            piecesTray.innerHTML = "";

            const dict = ALL_DATA[currentTopic] || {};
            const allKeys = Object.keys(dict);
            if (allKeys.length === 0) return;

            currentTargetKey = allKeys[Math.floor(Math.random() * allKeys.length)];
            const imgUrl = TOPIC_CONFIG[currentTopic].img(currentTargetKey);
            puzzleBoard.style.backgroundImage = `url('${imgUrl}')`;

            for (let i = 0; i < 4; i++) {
                const slot = document.createElement("div");
                slot.className = "board-slot";
                slot.dataset.index = String(i);
                slot.setAttribute("role", "button");
                slot.setAttribute("tabindex", "0");
                slot.setAttribute("aria-label", `Puzzle slot ${i + 1}`);
                const onSlot = () => handleJigsawSlotClick(slot);
                slot.addEventListener("click", onSlot);
                slot.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSlot();
                    }
                });
                puzzleBoard.appendChild(slot);
            }

            const indices = shuffleArray([0, 1, 2, 3]);
            indices.forEach((idx) => {
                const piece = document.createElement("div");
                piece.className = "puzzle-piece";
                piece.dataset.piece = String(idx);
                piece.style.backgroundImage = `url('${imgUrl}')`;
                piece.style.backgroundPosition = BG_POSITIONS[idx];
                piece.setAttribute("role", "button");
                piece.setAttribute("tabindex", "0");
                piece.setAttribute("aria-label", "Puzzle piece");

                const onPiece = () => handleJigsawPieceClick(piece);
                piece.addEventListener("click", onPiece);
                piece.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onPiece();
                    }
                });
                piecesTray.appendChild(piece);
            });
        }

        function handleJigsawPieceClick(piece) {
            if (isRoundFinishing || piece.classList.contains("placed")) return;
            if (selectedPieceEl === piece) {
                piece.classList.remove("selected");
                selectedPieceEl = null;
                return;
            }
            if (selectedPieceEl) selectedPieceEl.classList.remove("selected");
            selectedPieceEl = piece;
            piece.classList.add("selected");
        }

        function handleJigsawSlotClick(slot) {
            if (isRoundFinishing || slot.children.length > 0 || !selectedPieceEl) return;

            if (slot.dataset.index === selectedPieceEl.dataset.piece) {
                selectedPieceEl.classList.remove("selected");
                selectedPieceEl.classList.add("placed");
                slot.appendChild(selectedPieceEl);
                slot.style.border = "none";
                selectedPieceEl = null;

                score += 10;
                scoreEl.innerText = score;
                stepInRound++;
                updateProgressTrack(true);

                if (stepInRound === 4) {
                    isRoundFinishing = true;
                    const myRound = roundToken;
                    scheduleTimer(() => showJigsawComplete(myRound), 550);
                }
            } else {
                const wrongPiece = selectedPieceEl;
                wrongPiece.classList.add("shake");
                playAudio(`sounds/${currentLang}/try_again.mp3`);
                scheduleTimer(() => wrongPiece.classList.remove("shake"), 450);
            }
        }

        function showJigsawComplete(myRound) {
            if (myRound !== roundToken) return;

            feedbackScore.innerText = UI_TEXT["total-score"][currentLang] + score;
            feedbackScore.classList.remove("hidden");
            feedbackText.innerText = UI_TEXT["correct"][currentLang];
            feedbackText.className = "correct-text";
            feedbackImg.classList.add("hidden");
            feedbackOverlay.classList.remove("hidden");

            if (typeof confetti === "function") {
                confetti({ particleCount: 130, spread: 75, origin: { y: 0.6 }, zIndex: 9999 });
            }

            const triggerPhaseTwo = () => {
                if (myRound !== roundToken) return;
                feedbackText.innerText = getLabel(currentTopic, currentTargetKey, currentLang);
                feedbackImg.src = TOPIC_CONFIG[currentTopic].img(currentTargetKey);
                feedbackImg.classList.remove("hidden");

                let hasAdvanced = false;
                const advance = () => {
                    if (hasAdvanced || myRound !== roundToken) return;
                    hasAdvanced = true;
                    advanceLevelAndRound();
                };

                scheduleTimer(() => {
                    if (myRound === roundToken) feedbackOverlay.onclick = advance;
                }, 400);

                playAudio(getItemSoundUrl(currentTopic, currentTargetKey, currentLang), () => {
                    scheduleTimer(advance, 1400);
                });
            };

            playAudio(`sounds/${currentLang}/great_job.mp3`, triggerPhaseTwo);
        }

        // --- MODE 2: PAIR-MATCHING BUILDER (DRAG & DROP + TAP FALLBACK) ---
        function getCountImageSize(n) {
            if (n <= 4) return 34;
            if (n <= 9) return 26;
            if (n <= 15) return 21;
            return 18;
        }

        function renderPairTargetHtml(pairType, key) {
            if (pairType === "abc") {
                return `<img src="images/abc/letters/${key}.webp" alt="${key.toUpperCase()}" draggable="false">`;
            }
            if (pairType === "bigsmall") {
                return `<span class="grid-big">${key}</span>`;
            }
            if (pairType === "numbers") {
                const folder = currentLang === "en" ? "en" : "devanagari";
                return `<img src="images/numbers/digits/${folder}/${key}.webp" alt="${key}" draggable="false">`;
            }
            return `<img src="images/varnamala/letters/${key}.webp" alt="${getLabel("varnmala", key, currentLang)}" draggable="false">`;
        }

        function renderPairPieceHtml(pairType, key) {
            if (pairType === "abc") {
                return `<img class="piece-img" src="images/abc/words/${key}.webp" alt="${getLabel("abc", key, "en")}" draggable="false">`;
            }
            if (pairType === "bigsmall") {
                return `<span class="grid-small">${key.toLowerCase()}</span>`;
            }
            if (pairType === "numbers") {
                const count = parseInt(key, 10);
                const imgSrc = COUNT_IMAGES[(count - 1) % COUNT_IMAGES.length];
                const sz = getCountImageSize(count);
                let items = "";
                for (let i = 0; i < count; i++) {
                    items += `<img src="${imgSrc}" class="mini-count-img" style="width:${sz}px;height:${sz}px;" alt="Count object" draggable="false">`;
                }
                return `<div class="repeated-images-container">${items}</div>`;
            }
            return `<img class="piece-img" src="images/varnamala/words/${currentLang}/${key}.webp" alt="${getLabel("varnmala", key, currentLang)}" draggable="false">`;
        }

        function findDropTargetAt(clientX, clientY) {
            const rows = Array.from(leftColumn.querySelectorAll(".pair-target-row:not(.matched)"));
            const pad = 10; // Forgiving drop zone for toddlers
            for (const row of rows) {
                const rect = row.getBoundingClientRect();
                if (
                    clientX >= rect.left - pad &&
                    clientX <= rect.right + pad &&
                    clientY >= rect.top - pad &&
                    clientY <= rect.bottom + pad
                ) {
                    return row;
                }
            }
            return null;
        }

        function attemptPairMatch(pieceEl, targetRow) {
            if (!pieceEl || !targetRow || isRoundFinishing) return;
            if (pieceEl.classList.contains("used") || targetRow.classList.contains("matched")) return;

            const targetKey = targetRow.dataset.target;
            const pieceKey = pieceEl.dataset.match;

            if (targetKey === pieceKey) {
                const pocket = targetRow.querySelector(".drop-pocket");
                pocket.innerHTML = pieceEl.innerHTML;
                targetRow.classList.add("matched");
                pieceEl.classList.remove("selected");
                pieceEl.classList.add("used");
                if (selectedPieceEl === pieceEl) selectedPieceEl = null;

                score += 10;
                scoreEl.innerText = score;
                stepInRound++;
                updateProgressTrack(true);

                const myRound = roundToken;
                const matchSound = getItemSoundUrl(currentTopic, targetKey, currentLang);

                if (stepInRound === 3) {
                    isRoundFinishing = true;
                    playAudio(matchSound, () => {
                        if (myRound === roundToken) {
                            scheduleTimer(() => showPairComplete(myRound), 450);
                        }
                    });
                } else {
                    playAudio(matchSound);
                }
            } else {
                targetRow.classList.add("shake");
                playAudio(`sounds/${currentLang}/try_again.mp3`);
                scheduleTimer(() => targetRow.classList.remove("shake"), 450);
            }
        }

        function onPiecePointerDown(e, piece) {
            if (isRoundFinishing || piece.classList.contains("used")) return;
            if (e.button !== undefined && e.button !== 0) return;

            const rect = piece.getBoundingClientRect();
            activeDrag = {
                pointerId: e.pointerId,
                sourceEl: piece,
                startX: e.clientX,
                startY: e.clientY,
                offsetX: e.clientX - rect.left,
                offsetY: e.clientY - rect.top,
                width: rect.width,
                height: rect.height,
                started: false,
                ghost: null
            };
        }

        window.addEventListener("pointermove", (e) => {
            if (!activeDrag || e.pointerId !== activeDrag.pointerId) return;

            const dx = e.clientX - activeDrag.startX;
            const dy = e.clientY - activeDrag.startY;

            if (!activeDrag.started && Math.hypot(dx, dy) > 6) {
                activeDrag.started = true;
                if (selectedPieceEl) {
                    selectedPieceEl.classList.remove("selected");
                    selectedPieceEl = null;
                }

                const ghost = activeDrag.sourceEl.cloneNode(true);
                ghost.classList.remove("selected", "used");
                ghost.classList.add("drag-ghost");
                ghost.style.width = `${activeDrag.width}px`;
                ghost.style.height = `${activeDrag.height}px`;
                document.body.appendChild(ghost);
                activeDrag.ghost = ghost;
                activeDrag.sourceEl.classList.add("dragging-source");
            }

            if (activeDrag.started && activeDrag.ghost) {
                activeDrag.ghost.style.left = `${e.clientX - activeDrag.offsetX}px`;
                activeDrag.ghost.style.top = `${e.clientY - activeDrag.offsetY}px`;

                const hoveredRow = findDropTargetAt(e.clientX, e.clientY);
                leftColumn.querySelectorAll(".pair-target-row").forEach((row) => {
                    row.classList.toggle("drag-over", row === hoveredRow);
                });
            }
        });

        function finishPointerDrag(e) {
            if (!activeDrag || e.pointerId !== activeDrag.pointerId) return;

            const wasDragging = activeDrag.started;
            const sourceEl = activeDrag.sourceEl;
            cleanupDrag();

            if (wasDragging) {
                suppressNextClick = true;
                scheduleTimer(() => { suppressNextClick = false; }, 60);
                const dropTarget = findDropTargetAt(e.clientX, e.clientY);
                if (dropTarget) {
                    attemptPairMatch(sourceEl, dropTarget);
                }
            }
        }

        window.addEventListener("pointerup", finishPointerDrag);
        window.addEventListener("pointercancel", () => cleanupDrag());

        function startPairRound() {
            jigsawArea.classList.add("hidden");
            pairArea.classList.remove("hidden");

            leftColumn.innerHTML = "";
            rightColumn.innerHTML = "";

            const cfg = TOPIC_CONFIG[currentTopic];
            const dict = ALL_DATA[currentTopic] || {};
            let allKeys = Object.keys(dict);
            if (cfg.pairType === "numbers") {
                allKeys = allKeys.filter((k) => {
                    const n = parseInt(k, 10);
                    return n >= 1 && n <= 20;
                });
            }
            if (allKeys.length === 0) return;

            const leftKeys = shuffleArray(allKeys).slice(0, Math.min(3, allKeys.length));
            let rightKeys = shuffleArray(leftKeys);
            if (rightKeys.length > 1 && rightKeys.every((k, i) => k === leftKeys[i])) {
                [rightKeys[0], rightKeys[1]] = [rightKeys[1], rightKeys[0]];
            }

            leftKeys.forEach((key) => {
                const row = document.createElement("div");
                row.className = "pair-target-row";
                row.dataset.target = key;
                row.setAttribute("role", "button");
                row.setAttribute("tabindex", "0");
                row.setAttribute("aria-label", "Drop slot for " + getLabel(currentTopic, key, currentLang));
                row.innerHTML = `
                    <div class="target-clue-box">${renderPairTargetHtml(cfg.pairType, key)}</div>
                    <div class="drop-pocket">?</div>
                `;
                const onTarget = () => handlePairTargetClick(row);
                row.addEventListener("click", onTarget);
                row.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onTarget();
                    }
                });
                leftColumn.appendChild(row);
            });

            rightKeys.forEach((key) => {
                const piece = document.createElement("div");
                piece.className = "pair-piece-card";
                piece.dataset.match = key;
                piece.setAttribute("role", "button");
                piece.setAttribute("tabindex", "0");
                piece.setAttribute("aria-label", "Drag or tap matching piece");
                piece.innerHTML = renderPairPieceHtml(cfg.pairType, key);

                piece.addEventListener("pointerdown", (e) => onPiecePointerDown(e, piece));
                piece.addEventListener("click", () => {
                    if (suppressNextClick) return;
                    handlePairPieceClick(piece);
                });
                piece.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handlePairPieceClick(piece);
                    }
                });
                rightColumn.appendChild(piece);
            });
        }

        function handlePairPieceClick(piece) {
            if (isRoundFinishing || piece.classList.contains("used")) return;
            if (selectedPieceEl === piece) {
                piece.classList.remove("selected");
                selectedPieceEl = null;
                return;
            }
            if (selectedPieceEl) selectedPieceEl.classList.remove("selected");
            selectedPieceEl = piece;
            piece.classList.add("selected");
        }

        function handlePairTargetClick(targetRow) {
            if (isRoundFinishing || targetRow.classList.contains("matched")) return;

            if (!selectedPieceEl) {
                targetRow.classList.add("shake");
                scheduleTimer(() => targetRow.classList.remove("shake"), 450);
                return;
            }
            attemptPairMatch(selectedPieceEl, targetRow);
        }

        function showPairComplete(myRound) {
            if (myRound !== roundToken) return;

            feedbackImg.classList.add("hidden");
            feedbackText.innerText = UI_TEXT["correct"][currentLang];
            feedbackText.className = "correct-text";
            feedbackScore.innerText = UI_TEXT["total-score"][currentLang] + score;
            feedbackScore.classList.remove("hidden");
            feedbackOverlay.classList.remove("hidden");

            if (typeof confetti === "function") {
                confetti({ particleCount: 130, spread: 75, origin: { y: 0.6 }, zIndex: 9999 });
            }

            let hasAdvanced = false;
            const advance = () => {
                if (hasAdvanced || myRound !== roundToken) return;
                hasAdvanced = true;
                advanceLevelAndRound();
            };

            scheduleTimer(() => {
                if (myRound === roundToken) feedbackOverlay.onclick = advance;
            }, 400);

            playAudio(`sounds/${currentLang}/great_job.mp3`, () => {
                scheduleTimer(advance, 1200);
            });
        }

        function refreshPairImagesOnLangChange() {
            const cfg = TOPIC_CONFIG[currentTopic];
            if (cfg.mode !== "pair") return;

            if (cfg.pairType === "numbers") {
                leftColumn.querySelectorAll(".pair-target-row").forEach((row) => {
                    const key = row.dataset.target;
                    const clue = row.querySelector(".target-clue-box");
                    if (key && clue) clue.innerHTML = renderPairTargetHtml("numbers", key);
                });
            } else if (cfg.pairType === "varnmala") {
                rightColumn.querySelectorAll(".pair-piece-card").forEach((piece) => {
                    const key = piece.dataset.match;
                    if (key) piece.innerHTML = renderPairPieceHtml("varnmala", key);
                });
                leftColumn.querySelectorAll(".pair-target-row.matched").forEach((row) => {
                    const key = row.dataset.target;
                    const pocket = row.querySelector(".drop-pocket");
                    if (key && pocket) pocket.innerHTML = renderPairPieceHtml("varnmala", key);
                });
            }
        }

        function advanceLevelAndRound() {
            roundsInCurrentLevel++;
            if (roundsInCurrentLevel >= ROUNDS_PER_LEVEL) {
                roundsInCurrentLevel = 0;
                themeIndex = (themeIndex + 1) % THEMES.length;
                applyTheme();
            }
            startNewRound();
        }

        function startNewRound() {
            cleanupDrag();
            clearAllTimers();
            stopAllAudio();
            hideFeedback();

            roundToken++;
            isRoundFinishing = false;
            stepInRound = 0;
            selectedPieceEl = null;
            updateProgressTrack(false);

            if (TOPIC_CONFIG[currentTopic].mode === "jigsaw") {
                startJigsawRound();
            } else {
                startPairRound();
            }
        }

        function switchTopic(newTopic, updateUrl = true) {
            currentTopic = TOPIC_ALIASES[newTopic] || "vehicles";
            topicSelect.value = currentTopic;
            roundsInCurrentLevel = 0;
            stepInRound = 0;

            if (updateUrl && window.history && window.history.replaceState) {
                const url = new URL(window.location.href);
                url.searchParams.set("topic", currentTopic);
                window.history.replaceState({}, "", url.toString());
            }

            syncLanguageButtons();
            initProgressTrack();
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
                refreshPairImagesOnLangChange();
            });
        });

        promptBox.addEventListener("click", handlePromptClick);
        promptBox.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handlePromptClick();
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

        // Initialize Studio
        applyTheme();
        topicSelect.value = currentTopic;
        syncLanguageButtons();
        initProgressTrack();
        updateUiText();
        startNewRound();
    });
})();