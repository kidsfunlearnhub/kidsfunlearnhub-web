"use strict";

document.addEventListener("DOMContentLoaded", function () {
    const worksheetsGrid = document.getElementById("worksheetsGrid");
    const searchInput = document.getElementById("worksheetSearch");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const noResults = document.getElementById("noResults");

    const productModal = document.getElementById("productModal");
    const modalCarousel = document.getElementById("modalCarousel");
    const zoomModal = document.getElementById("zoomModal");
    const zoomImg = document.getElementById("zoomImg");

    let worksheetsData = [];
    let currentCategory = "all";
    let searchQuery = "";

    function escapeAttr(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/"/g, "&quot;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
    }

    // Load FREE worksheets catalog JSON
    fetch("worksheets_free_data.json?v=" + new Date().getTime())
        .then((res) => {
            if (!res.ok) throw new Error("Failed to load free worksheets");
            return res.json();
        })
        .then((data) => {
            worksheetsData = Array.isArray(data) ? data : [];
            renderWorksheets();
            handleAppDeepLinking();
        })
        .catch(() => {
            worksheetsGrid.innerHTML = `<p class="loading-msg">Unable to load free worksheets right now. Please refresh the page.</p>`;
        });

    function renderWorksheets() {
        worksheetsGrid.innerHTML = "";
        const filteredList = worksheetsData.filter((item) => {
            const cats = Array.isArray(item.categories) ? item.categories : [];
            const title = (item.title || "").toLowerCase();
            const subtitle = (item.subtitle || "").toLowerCase();
            const matchesCat = currentCategory === "all" || cats.includes(currentCategory);
            const matchesSearch = title.includes(searchQuery) || subtitle.includes(searchQuery);
            return matchesCat && matchesSearch;
        });

        if (filteredList.length === 0) {
            noResults.classList.remove("hidden");
            worksheetsGrid.style.display = "none";
        } else {
            noResults.classList.add("hidden");
            worksheetsGrid.style.display = "grid";

            filteredList.forEach((sheet) => {
                const card = document.createElement("div");
                card.className = "worksheet-card";
                card.id = sheet.file_id || "";

                const coverImg = sheet.images && sheet.images.length > 0 ? sheet.images[0] : "";
                const safeTitle = escapeAttr(sheet.title);

                card.innerHTML = `
                    <div class="lang-badge" style="background:#00b894;">FREE</div>
                    ${coverImg ? `<img src="${coverImg}" alt="${safeTitle} printable worksheet preview" loading="lazy" style="width:100%; height:180px; object-fit:contain; margin-bottom:15px; border-radius:10px;">` : `<div class="card-icon">🎁</div>`}
                    <h2>${sheet.title || ""}</h2>
                    <p class="card-subtitle">${sheet.subtitle || ""}</p>
                    <button type="button" class="buy-btn" style="pointer-events:none; background:#e0f7fa; color:#00b894;">Get For Free</button>
                `;

                card.addEventListener("click", () => openModal(sheet));
                worksheetsGrid.appendChild(card);
            });
        }
    }

    function openModal(sheet) {
        document.getElementById("modalTitle").innerText = sheet.title || "";
        document.getElementById("modalDesc").innerText = sheet.description || sheet.subtitle || "";
        document.getElementById("modalBuyBtn").href = sheet.buy_link || "#";

        modalCarousel.innerHTML = "";
        if (sheet.images && sheet.images.length > 0) {
            sheet.images.forEach((imgSrc, idx) => {
                const img = document.createElement("img");
                img.src = imgSrc;
                img.alt = `${sheet.title || "Worksheet"} preview page ${idx + 1}`;
                img.loading = "lazy";
                img.addEventListener("click", () => openZoom(imgSrc, img.alt));
                modalCarousel.appendChild(img);
            });
        } else {
            modalCarousel.innerHTML = `<div style="display:flex; justify-content:center; align-items:center; width:100%; height:100%; background:#f8f9fa; font-size:60px;">🎁</div>`;
        }

        productModal.classList.remove("hidden");
        document.body.style.overflow = "hidden";
        window.location.hash = "modal";
    }

    function openZoom(src, altText) {
        zoomImg.src = src;
        zoomImg.alt = altText || "Zoomed Worksheet Preview";
        zoomModal.classList.remove("hidden");
        window.location.hash = "zoom";
    }

    window.addEventListener("hashchange", function () {
        const currentHash = window.location.hash;
        if (currentHash === "#modal") {
            if (!zoomModal.classList.contains("hidden")) {
                zoomModal.classList.add("hidden");
            }
        } else if (currentHash === "" || (!currentHash.includes("modal") && !currentHash.includes("zoom"))) {
            if (!zoomModal.classList.contains("hidden")) {
                zoomModal.classList.add("hidden");
            }
            if (!productModal.classList.contains("hidden")) {
                productModal.classList.add("hidden");
                document.body.style.overflow = "";
            }
        }
    });

    document.getElementById("closeModal").addEventListener("click", () => window.history.back());
    document.getElementById("closeZoom").addEventListener("click", () => window.history.back());

    window.addEventListener("click", (e) => {
        if (e.target === productModal || e.target === zoomModal) {
            window.history.back();
        }
    });

    document.getElementById("nextSlide").addEventListener("click", () => {
        modalCarousel.scrollBy({ left: modalCarousel.clientWidth, behavior: "smooth" });
    });
    document.getElementById("prevSlide").addEventListener("click", () => {
        modalCarousel.scrollBy({ left: -modalCarousel.clientWidth, behavior: "smooth" });
    });

    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderWorksheets();
    });

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", function () {
            filterButtons.forEach((b) => b.classList.remove("active"));
            this.classList.add("active");
            currentCategory = this.dataset.category;
            renderWorksheets();
        });
    });

    function handleAppDeepLinking() {
        if (window.location.hash && !window.location.hash.includes("modal") && !window.location.hash.includes("zoom")) {
            const targetId = window.location.hash.substring(1);
            const targetCard = document.getElementById(targetId);
            if (targetCard) {
                targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
                targetCard.classList.add("highlight-card");
                setTimeout(() => targetCard.classList.remove("highlight-card"), 2000);

                const sheetData = worksheetsData.find((s) => s.file_id === targetId);
                if (sheetData) {
                    setTimeout(() => openModal(sheetData), 600);
                }
            }
        }
    }
});
