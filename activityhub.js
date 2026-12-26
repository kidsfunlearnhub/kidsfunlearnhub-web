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
        finding_alphabets: "findabc.html",
        finding_small_alphabets: "findabcbigsmall.html",
        finding_hindi: "findvarnmala.html",
        finding_numbers: "findnumber.html",
        finding_animals: "findanimal.html",
        finding_birds: "findbird.html",
        finding_insects: "findinsect.html",
        finding_fruits: "findfruit.html",
        finding_vegetables: "findvegetable.html",
        finding_foods: "findfood.html",
        finding_flowers: "findflower.html",
        finding_vehicles: "findvehicle.html",
        finding_colours: "findcolour.html",
        finding_bodyparts: "findbodyparts.html",
        finding_shapes: "findshape.html",

        // Shadow Matching (14)
        shadow_alphabets: "shadowabc.html",
        shadow_small_alphabets: "shadowabcbigsmall.html",
        shadow_hindi: "shadowvarnmala.html",
        shadow_numbers: "shadownumber.html",
        shadow_animals: "shadowanimal.html",
        shadow_birds: "shadowbird.html",
        shadow_insects: "shadowinsect.html",
        shadow_fruits: "shadowfruit.html",
        shadow_vegetables: "shadowvegetable.html",
        shadow_foods: "shadowfood.html",
        shadow_flowers: "shadowflower.html",
        shadow_vehicles: "shadowvehicle.html",
        shadow_bodyparts: "shadowbodyparts.html",
        shadow_shapes: "shadowshape.html",

        // Joining Puzzles (15)
        joining_alphabets: "puzzleabc.html",
        joining_small_alphabets: "puzzleabcbigsmall.html",
        joining_hindi: "puzzlevarnmala.html",
        joining_numbers: "puzzlenumber.html",
        joining_animals: "puzzleanimal.html",
        joining_birds: "puzzlebird.html",
        joining_insects: "puzzleinsect.html",
        joining_fruits: "puzzlefruit.html",
        joining_vegetables: "puzzlevegetable.html",
        joining_foods: "puzzlefood.html",
        joining_flowers: "puzzleflower.html",
        joining_vehicles: "puzzlevehicle.html",
        joining_colours: "puzzlecolour.html",
        joining_bodyparts: "puzzlebodyparts.html",
        joining_shapes: "puzzleshape.html",

        // Tapping (6)
        tapping_alphabets: "tapabc.html",
        tapping_small_alphabets: "tapsmallabc.html",
        tapping_numbers: "tapnumbers.html",
        tapping_hindi: "tapvarnmala.html",
        tapping_colours: "tapcolors.html",
        tapping_shapes: "tapshapes.html",

        // Coloring (4 + alias for small_alphabets topic view)
        coloring_alphabets: "colorabc.html",
        coloring_bigsmall_alphabets: "colorbigsmallabc.html",
        coloring_small_alphabets: "colorbigsmallabc.html",
        coloring_hindi: "colorvarnmala.html",
        coloring_numbers: "colornumber.html"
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
