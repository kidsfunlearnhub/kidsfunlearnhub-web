"use strict";

document.addEventListener("DOMContentLoaded", () => {
    // Remember return route when navigating into worksheet pages
    const activeCards = document.querySelectorAll(".active-card");
    activeCards.forEach((card) => {
        card.addEventListener("click", () => {
            sessionStorage.setItem("hubReturnUrl", "parent.html");
        });
    });
});
