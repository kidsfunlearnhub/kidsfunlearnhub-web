"use strict";

// Exposed globally so crawlable <a href="hub.html" onclick="setHubLanguage('en')"> links save language smoothly
window.setHubLanguage = function (languageCode) {
    try {
        localStorage.setItem("mySecretLanguage", languageCode);
    } catch (e) {
        // Ignore storage errors in restricted private browsing modes
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // 1. Floating Bubbles Logic (Decorative, pauses when tab is inactive)
    const container = document.getElementById("bubble-container");
    if (container) {
        const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
        const numbers = Array.from({ length: 20 }, (_, i) => i + 1);

        const alphaColors = ["#ffcc80", "#ffab91", "#e6ee9c", "#b2dfdb", "#c5cae9"];
        const numberColors = ["#bbdefb", "#c8e6c9", "#ffcdd2", "#d1c4e9", "#ffe082"];

        const createBubble = (type, dataArray, colorArray, positionProperty) => {
            if (document.hidden) return;

            const bubble = document.createElement("div");
            bubble.className = `bubble ${type}`;

            const item = dataArray[Math.floor(Math.random() * dataArray.length)];
            bubble.innerText = item;
            bubble.style.background = colorArray[Math.floor(Math.random() * colorArray.length)];
            bubble.style[positionProperty] = Math.random() * 14 + "%";
            bubble.style.animationDuration = 12 + Math.random() * 8 + "s";

            container.appendChild(bubble);

            setTimeout(() => {
                if (bubble.parentNode) bubble.remove();
            }, 20000);
        };

        setInterval(() => createBubble("alpha", alphabets, alphaColors, "left"), 2000);
        setInterval(() => createBubble("number", numbers, numberColors, "right"), 2400);
    }

    // 2. High-Contrast Vivid Gradients for all 6 Homepage Cards
    const vividGradients = [
        "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)", // Vibrant Red
        "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)", // Deep Purple
        "linear-gradient(135deg, #ec4899 0%, #db2777 100%)", // Rich Pink
        "linear-gradient(135deg, #10b981 0%, #059669 100%)", // Emerald Green
        "linear-gradient(135deg, #f97316 0%, #ea580c 100%)", // Warm Orange
        "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)"  // Royal Blue
    ];

    const cards = document.querySelectorAll(".card");
    let availableGradients = [...vividGradients];

    cards.forEach((card) => {
        if (availableGradients.length === 0) {
            availableGradients = [...vividGradients];
        }
        const randomIndex = Math.floor(Math.random() * availableGradients.length);
        card.style.background = availableGradients[randomIndex];
        availableGradients.splice(randomIndex, 1);
    });
});
