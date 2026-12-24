"use strict";

window.addEventListener("load", function () {
    // --- THEME ROTATION SETUP (Smooth in-memory rotation, NO page reload) ---
    const themes = [
        { runner: "🖍️", target: "🍎" },
        { runner: "🚗", target: "🎈" },
        { runner: "🚀", target: "⭐" }
    ];

    let themeIndex = parseInt(sessionStorage.getItem("findAbcThemeIndex"), 10) || 0;
    const ROUNDS_PER_STAGE = 5;

    function applyTheme(index) {
        const theme = themes[index % themes.length];
        document.getElementById("runner-emoji").innerText = theme.runner;
        document.getElementById("target-icon").innerText = theme.target;
    }

    applyTheme(themeIndex);

    // 1. STATE & LOCALIZATION SETUP
    let currentLang = "en";
    let score = parseInt(sessionStorage.getItem("findAbcScore"), 10) || 0;
    let targetLetterKey = "";
    let isPlaying = false;
    let isAudioPlaying = false;
    let roundsPlayedThisStage = 0;

    // --- SOUND SYNTHESIZER ---
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    let audioCtx = null;

    function playJumpSound() {
        if (!AudioContextClass) return;
        if (!audioCtx) audioCtx = new AudioContextClass();
        if (audioCtx.state === "suspended") audioCtx.resume();

        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(600, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.15);

        gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.15);
    }

    const uiDict = {
        "game-title": { en: "🔠 Find The Alphabet!" },
        "score-label": { en: "Score:" },
        "instruction": { en: "Where is..." },
        "backBtn": { en: "⬅ Back" },
        "correct": { en: "Great Job! 🎉" },
        "wrong": { en: "Try Again! ❌" },
        "total-score": { en: "Total Score: " },
        "page-title": { en: "Find The Alphabet Game (A to Z) | KidsFunLearnHub" }
    };

    const abcDict = {
        a: { en: "A for Apple" },
        b: { en: "B for Ball" },
        c: { en: "C for Cat" },
        d: { en: "D for Dog" },
        e: { en: "E for Elephant" },
        f: { en: "F for Fish" },
        g: { en: "G for Grapes" },
        h: { en: "H for Horse" },
        i: { en: "I for Ice Cream" },
        j: { en: "J for Jug" },
        k: { en: "K for Kite" },
        l: { en: "L for Lion" },
        m: { en: "M for Monkey" },
        n: { en: "N for Nest" },
        o: { en: "O for Orange" },
        p: { en: "P for Parrot" },
        q: { en: "Q for Queen" },
        r: { en: "R for Rabbit" },
        s: { en: "S for Sun" },
        t: { en: "T for Tiger" },
        u: { en: "U for Umbrella" },
        v: { en: "V for Van" },
        w: { en: "W for Watch" },
        x: { en: "X for X-ray" },
        y: { en: "Y for Yak" },
        z: { en: "Z for Zebra" }
    };

    const allLetters = Object.keys(abcDict);
    document.getElementById("score").innerText = score;

    // --- GENERATE DOTS ---
    function initProgressTrack() {
        const dotsContainer = document.getElementById("dots-container");
        dotsContainer.innerHTML = "";

        for (let i = 0; i <= ROUNDS_PER_STAGE; i++) {
            const dot = document.createElement("div");
            dot.className = "path-dot";
            dotsContainer.appendChild(dot);
        }
    }

    // --- MOVE CHARACTER & DRAW LINE ---
    function updateProgressTrack(isJumping = false, step = 0) {
        const runner = document.getElementById("runner-icon");
        const progressLine = document.getElementById("progress-line");

        let percentage = (step / ROUNDS_PER_STAGE) * 100;
        if (percentage > 100) percentage = 100;

        runner.style.left = percentage + "%";
        progressLine.style.width = percentage + "%";

        if (isJumping) {
            playJumpSound();
            runner.classList.remove("jump-animation");
            void runner.offsetWidth;
            runner.classList.add("jump-animation");
        }
    }

    // 2. SEQUENTIAL AUDIO PLAYBACK (With safe error unlock)
    function playCustomAudio() {
        if (isAudioPlaying || !targetLetterKey) return;
        isAudioPlaying = true;

        const part1 = new Audio("sounds/en/where_is_the.mp3");
        const part2 = new Audio(`sounds/en/abc/${targetLetterKey}.mp3`);

        const unlock = () => { isAudioPlaying = false; };

        part1.onerror = unlock;
        part2.onerror = unlock;
        part2.onended = unlock;

        part1.onended = () => {
            part2.play().catch(unlock);
        };

        part1.play().catch(unlock);
    }

    const promptBox = document.getElementById("promptBox");
    promptBox.addEventListener("click", playCustomAudio);
    promptBox.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            playCustomAudio();
        }
    });

    // 3. CORE GAME LOGIC
    function startNewRound() {
        isPlaying = true;
        updateProgressTrack(false, roundsPlayedThisStage);

        const grid = document.getElementById("gameGrid");
        grid.innerHTML = "";

        const shuffled = [...allLetters].sort(() => 0.5 - Math.random());
        const currentOptions = shuffled.slice(0, 4);

        targetLetterKey = currentOptions[Math.floor(Math.random() * currentOptions.length)];
        document.getElementById("target-letter-name").innerText = abcDict[targetLetterKey][currentLang];

        setTimeout(playCustomAudio, 450);

        currentOptions.forEach((letterKey) => {
            const card = document.createElement("div");
            card.className = "card";
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");
            card.setAttribute("aria-label", "Select " + abcDict[letterKey].en);
            card.innerHTML = `<img src="images/abc/letters/${letterKey}.webp" alt="${abcDict[letterKey].en}">`;

            const triggerGuess = () => handleGuess(letterKey, card);
            card.addEventListener("click", triggerGuess);
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    triggerGuess();
                }
            });

            grid.appendChild(card);
        });
    }

    // 4. HANDLING THE GUESS & REWARD SEQUENCE
    function handleGuess(guessedKey, cardElement) {
        if (!isPlaying) return;

        const feedback = document.getElementById("feedback");
        const feedbackText = document.getElementById("feedback-text");
        const feedbackImg = document.getElementById("feedback-img");
        const feedbackScore = document.getElementById("feedback-score");

        if (guessedKey === targetLetterKey) {
            isPlaying = false;
            score += 10;
            sessionStorage.setItem("findAbcScore", score);
            document.getElementById("score").innerText = score;

            updateProgressTrack(true, roundsPlayedThisStage + 1);

            setTimeout(() => {
                feedbackScore.innerText = uiDict["total-score"][currentLang] + score;
                feedbackScore.classList.remove("hidden");

                feedbackText.innerText = uiDict.correct[currentLang];
                feedbackText.className = "correct-text";
                feedbackImg.classList.add("hidden");
                feedback.classList.remove("hidden");
                feedback.onclick = null;

                if (typeof confetti === "function") {
                    confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 }, zIndex: 9999 });
                }

                const greatJobAudio = new Audio(`sounds/${currentLang}/great_job.mp3`);

                const triggerPhaseTwo = () => {
                    feedbackText.innerText = abcDict[targetLetterKey][currentLang];

                    // Safe fallback if word illustration is missing for any letter
                    feedbackImg.onerror = () => {
                        feedbackImg.onerror = null;
                        feedbackImg.src = `images/abc/letters/${targetLetterKey}.webp`;
                    };
                    feedbackImg.src = `images/abc/words/${targetLetterKey}.webp`;
                    feedbackImg.classList.remove("hidden");

                    const letterAudio = new Audio(`sounds/${currentLang}/abc/${targetLetterKey}.mp3`);
                    let hasAdvanced = false;
                    let autoTimer;

                    const advanceToNext = () => {
                        if (hasAdvanced) return;
                        hasAdvanced = true;
                        clearTimeout(autoTimer);
                        letterAudio.pause();
                        feedback.onclick = null;
                        feedback.classList.add("hidden");

                        roundsPlayedThisStage++;

                        // Smoothly rotate theme without reloading the page
                        if (roundsPlayedThisStage >= ROUNDS_PER_STAGE) {
                            roundsPlayedThisStage = 0;
                            themeIndex = (themeIndex + 1) % themes.length;
                            sessionStorage.setItem("findAbcThemeIndex", themeIndex);
                            applyTheme(themeIndex);
                        }

                        startNewRound();
                    };

                    setTimeout(() => {
                        feedback.onclick = advanceToNext;
                    }, 450);

                    letterAudio.play().then(() => {
                        letterAudio.onended = () => {
                            autoTimer = setTimeout(advanceToNext, 1500);
                        };
                    }).catch(() => {
                        autoTimer = setTimeout(advanceToNext, 1800);
                    });
                };

                greatJobAudio.play().then(() => {
                    greatJobAudio.onended = triggerPhaseTwo;
                }).catch(() => {
                    setTimeout(triggerPhaseTwo, 1400);
                });
            }, 750);

        } else {
            cardElement.classList.add("shake");
            feedbackText.innerText = uiDict.wrong[currentLang];
            feedbackText.className = "wrong-text";
            feedbackImg.classList.add("hidden");
            feedbackScore.classList.add("hidden");
            feedback.classList.remove("hidden");
            feedback.onclick = null;

            const tryAgainAudio = new Audio(`sounds/${currentLang}/try_again.mp3`);
            tryAgainAudio.play().catch(() => {});

            setTimeout(() => {
                feedback.classList.add("hidden");
                cardElement.classList.remove("shake");
            }, 1200);
        }
    }

    // 5. BACK BUTTON ACTION
    document.getElementById("backBtn").addEventListener("click", () => {
        sessionStorage.removeItem("findAbcScore");
        sessionStorage.removeItem("findAbcThemeIndex");
        const returnUrl = sessionStorage.getItem("hubReturnUrl") || "activityhub.html";
        window.location.href = returnUrl;
    });

    // Initialize
    initProgressTrack();
    startNewRound();
});
