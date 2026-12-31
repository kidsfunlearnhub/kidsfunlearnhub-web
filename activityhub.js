"use strict";

document.addEventListener("DOMContentLoaded", function () {
    // --- 1. DATA ARCHITECTURE (All 5 Categories & 54 Live Games) ---
    const mainCategories = [
        { id: "finding", name: "Finding", icon: "🔍", color: "color-orange", desc: "Listen & spot the right item!", targetVocab: "general" },
        { id: "shadow", name: "Shadow Matching", icon: "👥", color: "color-blue", desc: "Match each shape to its shadow!", targetVocab: "general" },
        { id: "joining", name: "Joining Image", icon: "🧩", color: "color-green", desc: "Put the puzzle pieces together!", targetVocab: "general" },
        { id: "tapping", name: "Tapping", icon: "👆", color: "color-pink", desc: "Tap & recognize playfully!", targetVocab: "tapping" },
        { id: "coloring", name: "Coloring", icon: "🎨", color: "color-purple", desc: "Pick a color and paint letters!", targetVocab: "coloring" }
    ];

    const generalSubCategories = [
        { id: "alphabets", name: "Alphabets", icon: "🔤" },
        { id: "small_alphabets", name: "Big & Small Alphabets", icon: "🔡" },
        { id: "hindi", name: "Hindi & Marathi Varnamala", icon: "अ" },
        { id: "numbers", name: "Numbers", icon: "🔢" },
        { id: "animals", name: "Animals", icon: "🦁" },
        { id: "birds", name: "Birds", icon: "🦚" },
        { id: "insects", name: "Insects", icon: "🦋" },
        { id: "fruits", name: "Fruits", icon: "🍎" },
        { id: "vegetables", name: "Vegetables", icon: "🥕" },
        { id: "foods", name: "Foods", icon: "🍔" },
        { id: "flowers", name: "Flowers", icon: "🌸" },
        { id: "vehicles", name: "Vehicles", icon: "🚗" },
        { id: "colours", name: "Colours", icon: "🎨" },
        { id: "bodyparts", name: "Body Parts", icon: "👀" },
        { id: "shapes", name: "Shapes", icon: "⭐" }
    ];

    const tappingSubCategories = [
        { id: "alphabets", name: "Alphabets", icon: "🔤" },
        { id: "small_alphabets", name: "Small Alphabets", icon: "🔡" },
        { id: "hindi", name: "Hindi & Marathi (अ आ इ)", icon: "अ" },
        { id: "numbers", name: "Numbers", icon: "🔢" },
        { id: "colours", name: "Colours", icon: "🎨" },
        { id: "shapes", name: "Shapes", icon: "⭐" }
    ];

    const coloringSubCategories = [
        { id: "alphabets", name: "Alphabets", icon: "🔤" },
        { id: "bigsmall_alphabets", name: "Big & Small Alphabets", icon: "🔡" },
        { id: "hindi", name: "Hindi & Marathi (अ आ इ)", icon: "अ" },
        { id: "numbers", name: "Numbers", icon: "🔢" }
    ];

    const learnPageUrls = {
        alphabets: "abc.html",
        small_alphabets: "abcbigsmall.html",
        bigsmall_alphabets: "abcbigsmall.html",
        numbers: "numbers.html",
        hindi: "varnmala.html",
        animals: "animals.html",
        birds: "birds.html",
        insects: "insects.html",
        fruits: "fruits.html",
        vegetables: "vegetables.html",
        foods: "foods.html",
        flowers: "flowers.html",
        vehicles: "vehicles.html",
        colours: "colors.html",
        bodyparts: "bodyparts.html",
        shapes: "shapes.html"
    };

    const liveUrls = {
        // Finding (15)
        finding_alphabets: "find-game.html?topic=abc",
        finding_small_alphabets: "find-game.html?topic=abcbigsmall",
        finding_hindi: "find-game.html?topic=varnmala",
        finding_numbers: "find-game.html?topic=numbers",
        finding_animals: "find-game.html?topic=animals",
        finding_birds: "find-game.html?topic=birds",
        finding_insects: "find-game.html?topic=insects",
        finding_fruits: "find-game.html?topic=fruits",
        finding_vegetables: "find-game.html?topic=vegetables",
        finding_foods: "find-game.html?topic=foods",
        finding_flowers: "find-game.html?topic=flowers",
        finding_vehicles: "find-game.html?topic=vehicles",
        finding_colours: "find-game.html?topic=colours",
        finding_bodyparts: "find-game.html?topic=bodyparts",
        finding_shapes: "find-game.html?topic=shapes",

        // Shadow Matching (14)
        shadow_alphabets: "shadow-match.html?topic=abc",
        shadow_small_alphabets: "shadow-match.html?topic=abcbigsmall",
        shadow_hindi: "shadow-match.html?topic=varnmala",
        shadow_numbers: "shadow-match.html?topic=numbers",
        shadow_animals: "shadow-match.html?topic=animals",
        shadow_birds: "shadow-match.html?topic=birds",
        shadow_insects: "shadow-match.html?topic=insects",
        shadow_fruits: "shadow-match.html?topic=fruits",
        shadow_vegetables: "shadow-match.html?topic=vegetables",
        shadow_foods: "shadow-match.html?topic=foods",
        shadow_flowers: "shadow-match.html?topic=flowers",
        shadow_vehicles: "shadow-match.html?topic=vehicles",
        shadow_bodyparts: "shadow-match.html?topic=bodyparts",
        shadow_shapes: "shadow-match.html?topic=shapes",

        // Joining Puzzles (15)
        joining_alphabets: "picture-puzzle.html?topic=abc",
        joining_small_alphabets: "picture-puzzle.html?topic=abcbigsmall",
        joining_hindi: "picture-puzzle.html?topic=varnmala",
        joining_numbers: "picture-puzzle.html?topic=numbers",
        joining_animals: "picture-puzzle.html?topic=animals",
        joining_birds: "picture-puzzle.html?topic=birds",
        joining_insects: "picture-puzzle.html?topic=insects",
        joining_fruits: "picture-puzzle.html?topic=fruits",
        joining_vegetables: "picture-puzzle.html?topic=vegetables",
        joining_foods: "picture-puzzle.html?topic=foods",
        joining_flowers: "picture-puzzle.html?topic=flowers",
        joining_vehicles: "picture-puzzle.html?topic=vehicles",
        joining_colours: "picture-puzzle.html?topic=colours",
        joining_bodyparts: "picture-puzzle.html?topic=bodyparts",
        joining_shapes: "picture-puzzle.html?topic=shapes",

        // Tapping (6)
        tapping_alphabets: "tap-game.html?topic=abc",
        tapping_small_alphabets: "tap-game.html?topic=smallabc",
        tapping_numbers: "tap-game.html?topic=numbers",
        tapping_hindi: "tap-game.html?topic=varnmala",
        tapping_colours: "tap-game.html?topic=colours",
        tapping_shapes: "tap-game.html?topic=shapes",

        // Coloring (4 + alias for small_alphabets topic view)
        coloring_alphabets: "color-game.html?topic=abc",
        coloring_bigsmall_alphabets: "color-game.html?topic=abcbigsmall",
        coloring_small_alphabets: "color-game.html?topic=abcbigsmall",
        coloring_hindi: "color-game.html?topic=varnmala",
        coloring_numbers: "color-game.html?topic=numbers"
    };

    // --- 2. DOM REFERENCES & STATE ---
    const gridElement = document.getElementById("activity-grid");
    const breadcrumbElement = document.getElementById("breadcrumb");
    const bottomActionsElement = document.querySelector(".bottom-actions");
    let hasPlayedIntroConfetti = false;

    function createGameCardLink(href, colorClass, icon, titleText) {
        const card = document.createElement("a");
        card.href = href;
        card.className = `activity-card ${colorClass}`;
        card.innerHTML = `
            <div class="card-icon" aria-hidden="true">${icon}</div>
            <h2>${titleText}</h2>
            <p>Play Now!</p>
            <div class="play-btn" aria-hidden="true">▶</div>
        `;
        card.addEventListener("click", () => {
            try {
                sessionStorage.setItem("hubReturnUrl", window.location.href);
            } catch (e) {
                // Ignore storage errors in private browsing
            }
        });
        return card;
    }

    function clearUrlParams() {
        if (window.history.replaceState) {
            const url = window.location.protocol + "//" + window.location.host + window.location.pathname;
            window.history.replaceState({ path: url }, "", url);
        }
    }

    // --- 3. RENDER FUNCTIONS ---
    function renderMainView() {
        gridElement.innerHTML = "";

        breadcrumbElement.innerHTML = `
            <a href="index.html" class="breadcrumb-item">🏠 Home</a>
            <span class="breadcrumb-separator">/</span>
            <span class="breadcrumb-current">Activity Hub</span>
        `;

        bottomActionsElement.innerHTML = `<a href="index.html" id="backBtn" class="back-home-btn" aria-label="Back to Home">🏠 Back to Home</a>`;

        mainCategories.forEach((cat) => {
            const card = document.createElement("button");
            card.type = "button";
            card.className = `activity-card ${cat.color}`;
            card.innerHTML = `
                <div class="card-icon" aria-hidden="true">${cat.icon}</div>
                <h2>${cat.name}</h2>
                <p>${cat.desc}</p>
                <div class="play-btn" aria-hidden="true">▶</div>
            `;
            card.addEventListener("click", () => {
                if (window.history.pushState) {
                    const newUrl = window.location.protocol + "//" + window.location.host + window.location.pathname + "?category=" + cat.id;
                    window.history.pushState({ path: newUrl }, "", newUrl);
                }
                renderSubView(cat.id, cat.name, cat.targetVocab, cat.color);
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
            gridElement.appendChild(card);
        });

        if (!hasPlayedIntroConfetti && typeof confetti === "function") {
            hasPlayedIntroConfetti = true;
            setTimeout(() => {
                confetti({
                    particleCount: 80,
                    spread: 85,
                    origin: { y: 0.25 },
                    colors: ["#ff9800", "#4caf50", "#2196f3", "#e91e63"],
                    disableForReducedMotion: true
                });
            }, 300);
        }
    }

    function renderSubView(categoryId, categoryName, vocabType, colorClass) {
        gridElement.innerHTML = "";

        breadcrumbElement.innerHTML = `
            <a href="index.html" class="breadcrumb-item">🏠 Home</a>
            <span class="breadcrumb-separator">/</span>
            <button type="button" class="breadcrumb-item" id="bread-hub">Activity Hub</button>
            <span class="breadcrumb-separator">/</span>
            <span class="breadcrumb-current">${categoryName}</span>
        `;

        document.getElementById("bread-hub").addEventListener("click", () => {
            clearUrlParams();
            renderMainView();
        });

        bottomActionsElement.innerHTML = `<button type="button" id="backBtn" class="back-home-btn" aria-label="Back to Categories">⬅ Back to Categories</button>`;
        document.getElementById("backBtn").addEventListener("click", () => {
            clearUrlParams();
            renderMainView();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });

        const listToRender =
            vocabType === "tapping"
                ? tappingSubCategories
                : vocabType === "coloring"
                ? coloringSubCategories
                : generalSubCategories;

        listToRender.forEach((sub) => {
            if (categoryId === "shadow" && sub.id === "colours") return;

            const urlKey = `${categoryId}_${sub.id}`;
            const targetUrl = liveUrls[urlKey];
            if (!targetUrl) return;

            gridElement.appendChild(createGameCardLink(targetUrl, colorClass, sub.icon, sub.name));
        });
    }

    function renderTopicView(topicId) {
        gridElement.innerHTML = "";

        const topicInfo =
            generalSubCategories.find((sub) => sub.id === topicId) ||
            tappingSubCategories.find((sub) => sub.id === topicId) ||
            coloringSubCategories.find((sub) => sub.id === topicId);

        if (!topicInfo) {
            renderMainView();
            return;
        }

        breadcrumbElement.innerHTML = `
            <a href="index.html" class="breadcrumb-item">🏠 Home</a>
            <span class="breadcrumb-separator">/</span>
            <button type="button" class="breadcrumb-item" id="bread-hub">Activity Hub</button>
            <span class="breadcrumb-separator">/</span>
            <span class="breadcrumb-current">${topicInfo.name} Activities</span>
        `;

        document.getElementById("bread-hub").addEventListener("click", () => {
            clearUrlParams();
            renderMainView();
        });

        bottomActionsElement.innerHTML = "";

        if (learnPageUrls[topicId]) {
            const backToLearnLink = document.createElement("a");
            backToLearnLink.href = learnPageUrls[topicId];
            backToLearnLink.className = "back-home-btn return-learn-btn";
            backToLearnLink.textContent = `📚 Back to Learn ${topicInfo.name}`;
            bottomActionsElement.appendChild(backToLearnLink);
        }

        const backToHubBtn = document.createElement("button");
        backToHubBtn.type = "button";
        backToHubBtn.className = "back-home-btn";
        backToHubBtn.textContent = "⬅ Back to Activity Hub";
        backToHubBtn.addEventListener("click", () => {
            clearUrlParams();
            renderMainView();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
        bottomActionsElement.appendChild(backToHubBtn);

        mainCategories.forEach((mainCat) => {
            if (mainCat.id === "shadow" && topicId === "colours") return;

            const urlKey = `${mainCat.id}_${topicId}`;
            const targetUrl = liveUrls[urlKey];
            if (!targetUrl) return;

            gridElement.appendChild(
                createGameCardLink(targetUrl, mainCat.color, mainCat.icon, `${mainCat.name} ${topicInfo.name}`)
            );
        });
    }

    // --- 4. INITIALIZATION & HISTORY SYNC ---
    function syncFromUrl() {
        const urlParams = new URLSearchParams(window.location.search);
        const topicFilter = urlParams.get("topic");
        const categoryFilter = urlParams.get("category");

        if (topicFilter) {
            renderTopicView(topicFilter);
        } else if (categoryFilter) {
            const targetCategory = mainCategories.find((c) => c.id === categoryFilter);
            if (targetCategory) {
                renderSubView(targetCategory.id, targetCategory.name, targetCategory.targetVocab, targetCategory.color);
            } else {
                renderMainView();
            }
        } else {
            renderMainView();
        }
    }

    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
});
