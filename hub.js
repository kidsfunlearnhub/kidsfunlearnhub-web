"use strict";

const hubDictionary = {
    "nav-parent": { en: "👨‍👩‍👧 Parents Corner", hi: "👨‍👩‍👧 पेरेंट्स कॉर्नर", mr: "👨‍👩‍👧 पालक कोपरा" },
    "main-title": { en: "🎉 Fun Learning for Kids 🎉", hi: "🎉 बच्चों के लिए मज़ेदार शिक्षा 🎉", mr: "🎉 मुलांसाठी मजेशीर शिक्षण 🎉" },
    "desc-abc": { en: "Learn Alphabets", hi: "अक्षर सीखें", mr: "मुळाक्षरे शिका" },
    "desc-abcbigsmall": { en: "Big & Small Letters", hi: "बड़े और छोटे अक्षर", mr: "मोठी व लहान अक्षरे" },
    "desc-abc-trace": { en: "Alphabet Tracing", hi: "अक्षर ट्रेसिंग", mr: "अक्षर ट्रेसिंग" },
    "bounce-varnmalatrace": { en: "अ आ इ Tracing", hi: "वर्णमाला ट्रेसिंग", mr: "मुळाक्षरे ट्रेसिंग" },
    "desc-varnmala": { en: "Learn Hindi & Marathi Varnamala", hi: "हिंदी वर्णमाला सीखें", mr: "मराठी मुळाक्षरे शिका" },
    "desc-varnmalatrace": { en: "Varnamala Tracing", hi: "वर्णमाला ट्रेसिंग अभ्यास", mr: "मुळाक्षरे ट्रेसिंग सराव" },
    "bounce-numbers": { en: "1 2 3", hi: "१ २ ३", mr: "१ २ ३" },
    "desc-numbers": { en: "Learn Numbers", hi: "नंबर सीखें", mr: "अंक शिका" },
    "bounce-count-numbers": { en: "Count 1 2 3", hi: "गिनती १ २ ३", mr: "मोजणे १ २ ३" },
    "desc-count-numbers": { en: "Learn Counting", hi: "गिनती सीखें", mr: "मोजणी शिका" },
    "desc-numbers-trace": { en: "Numbers Tracing", hi: "नंबर ट्रेसिंग", mr: "अंक ट्रेसिंग" },
    "bounce-devnagari-trace": { en: "१ २ ३ Tracing", hi: "१ २ ३ ट्रेसिंग", mr: "१ २ ३ ट्रेसिंग" },
    "desc-devnagaarinumberstrace": { en: "Hindi & Marathi Numbers Tracing", hi: "हिंदी अंक ट्रेसिंग", mr: "मराठी अंक ट्रेसिंग" },
    "name-shapes": { en: "Shapes", hi: "आकार", mr: "आकार" },
    "desc-shapes": { en: "Learn Shapes", hi: "आकार सीखें", mr: "आकार शिका" },
    "name-shapes-trace": { en: "Trace Shapes", hi: "आकार ट्रेसिंग", mr: "आकार ट्रेसिंग" },
    "desc-shapes-trace": { en: "Learn Shapes Tracing", hi: "आकार ट्रेसिंग सीखें", mr: "आकार ट्रेसिंग शिका" },
    "name-colors": { en: "Colors", hi: "रंग", mr: "रंग" },
    "desc-colors": { en: "Learn Colors", hi: "रंग सीखें", mr: "रंग शिका" },
    "name-body-parts": { en: "Body Parts", hi: "शरीर के अंग", mr: "शरीराचे अवयव" },
    "desc-body": { en: "Learn Body Parts", hi: "शरीर के अंग सीखें", mr: "शरीराचे अवयव शिका" },
    "desc-animals": { en: "Learn Animals", hi: "जानवरों के नाम सीखें", mr: "प्राण्यांची नावे शिका" },
    "desc-birds": { en: "Learn Birds", hi: "पक्षियों के नाम सीखें", mr: "पक्ष्यांची नावे शिका" },
    "desc-insects": { en: "Learn Insects", hi: "कीड़ों के नाम सीखें", mr: "कीटकांची नावे शिका" },
    "desc-fruits": { en: "Learn Fruits", hi: "फलों के नाम सीखें", mr: "फळांची नावे शिका" },
    "desc-veg": { en: "Learn Vegetables", hi: "सब्जियों के नाम सीखें", mr: "भाज्यांची नावे शिका" },
    "desc-foods": { en: "Learn Food", hi: "भोजन के नाम सीखें", mr: "अन्नाची नावे शिका" },
    "desc-flowers": { en: "Learn Flowers", hi: "फूलों के नाम सीखें", mr: "फुलांची नावे शिका" },
    "desc-vehicles": { en: "Learn Vehicles", hi: "वाहनों के नाम सीखें", mr: "वाहनांची नावे शिका" },
    "nav-prev": { en: "⬅ Previous", hi: "⬅ पिछला", mr: "⬅ मागील" },
    "nav-next": { en: "Next ➡", hi: "अगला ➡", mr: "पुढील ➡" },
    "nav-home": { en: "🏠 Home", hi: "🏠 होम", mr: "🏠 मुख्यपृष्ठ" },
    "nav-activity": { en: "🎮 Activity Hub", hi: "🎮 एक्टिविटी हब", mr: "🎮 ॲक्टिव्हिटी हब" },
    "nav-guides": { en: "📖 Parents Guides", hi: "📖 पेरेंट्स गाइड्स", mr: "📖 पालक मार्गदर्शक" },
    "nav-free": { en: "🎁 Free Worksheets", hi: "🎁 मुफ़्त वर्कशीट्स", mr: "🎁 मोफत वर्कशीट्स" },

    // Footer Translations
    "footerAbout": { en: "About Us", hi: "हमारे बारे में", mr: "आमच्याबद्दल" },
    "footerTerms": { en: "Terms & Conditions", hi: "नियम और शर्तें", mr: "अटी आणि शर्ती" },
    "footerPrivacy": { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण" },
    "footerRefund": { en: "Refund Policy", hi: "रिफंड नीति", mr: "परतावा धोरण" },
    "footerDisclaimer": { en: "Disclaimer", hi: "अस्वीकरण", mr: "अस्वीकरण" },
    "footerContact": { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा" },

    // Always-Visible Editorial Guide & FAQs
    "seoText": {
        en: `
            <h2>About The KidsFunLearnHub Learning Hub (Ages 2 – 6)</h2>
            <p>Welcome to the <strong>KidsFunLearnHub Learning Hub</strong>—a structured, distraction-free directory of interactive flashcards and stroke-by-stroke tracing tools built for Playgroup, Nursery, LKG, and UKG learners. Use the language switcher above to seamlessly switch between <strong>English, Hindi, and Marathi</strong>.</p>
            <p><strong>What Children Practice Here:</strong> English uppercase and lowercase letters (<a href="abc.html">ABC</a>, <a href="abcbigsmall.html">Aa Bb</a>, <a href="abctrace.html">ABC Tracing</a>), <a href="varnmala.html">Hindi Varnamala &amp; Marathi Mulakshare</a>, <a href="numberscount.html">counting 1–20</a>, <a href="shapestrace.html">shape tracing</a>, colors, body parts, animals, birds, fruits, vegetables, and everyday objects with clear native audio pronunciation.</p>
            <h3>How to Pair Digital Learning With Paper Practice</h3>
            <p>Short 10-minute sessions work best for toddlers and preschoolers. Let your child hear and trace 2 or 3 letters here first, then reinforce real pencil grip offline using our <a href="worksheetsfree.html">Free Printable A4 Worksheets</a> or <a href="worksheets.html">Color &amp; Eco Master Bundles</a>. For age-wise routines, explore our <a href="guides/">Parents Early Learning Guides</a>—including our <a href="guides/pre-writing-strokes-guide.html">Pre-Writing Strokes Guide</a> and <a href="guides/marathi-mulakshare-for-kids.html">Marathi Mulakshare Guide</a>.</p>
            <h3>Frequently Asked Questions (FAQs)</h3>
            <div class="hub-faq-list">
                <div class="hub-faq-item">
                    <h4>Can my child switch between English, Hindi, and Marathi anytime?</h4>
                    <p>Yes. Tap the <strong>English, हिंदी, or मराठी</strong> button at the top of this page to filter language-specific tracing modules (like English ABCs or Devanagari Varnamala) and update vocabulary audio across all flashcards.</p>
                </div>
                <div class="hub-faq-item">
                    <h4>Where can I find quizzes, puzzles, and shadow matching games?</h4>
                    <p>Once your child recognizes letters and pictures here, open our <a href="activityhub.html">Activity Safari Hub</a> for interactive Find-It audio quizzes, shadow matching, picture puzzles, and coloring activities.</p>
                </div>
            </div>
        `,
        hi: `
            <h2>KidsFunLearnHub लर्निंग हब के बारे में (उम्र 2 – 6 साल)</h2>
            <p><strong>KidsFunLearnHub लर्निंग हब</strong> में आपका स्वागत है—प्लेग्रुप, नर्सरी, LKG और UKG के बच्चों के लिए इंटरैक्टिव ऑडियो फ्लैशकार्ड्स और स्टेप-बाय-स्टेप ट्रेसिंग का सुरक्षित डैशबोर्ड। ऊपर दिए गए बटन से आप कभी भी <strong>English, हिंदी या मराठी</strong> चुन सकते हैं।</p>
            <p><strong>यहाँ बच्चे क्या सीखते हैं:</strong> <a href="varnmala.html">हिंदी वर्णमाला और मराठी मुळाक्षरे</a>, <a href="varnmalatrace.html">वर्णमाला ट्रेसिंग</a>, <a href="devnagaarinumberstrace.html">देवनागरी अंक ट्रेसिंग</a>, <a href="numberscount.html">गिनती 1–20</a>, आकार, रंग, शरीर के अंग, जानवर, पक्षी, फल, सब्ज़ियाँ और वाहन—सही भारतीय उच्चारण के साथ।</p>
            <h3>डिजिटल खेल को कागज़-पेंसिल के अभ्यास से कैसे जोड़ें</h3>
            <p>रोज़ 10 मिनट का छोटा अभ्यास बच्चों के लिए सबसे असरदार होता है। यहाँ 2–3 अक्षर सुनने और ट्रेस करने के बाद हमारे <a href="worksheetsfree.html">मुफ़्त प्रिंटेबल A4 वर्कशीट्स</a> या <a href="worksheets.html">कलर और इको मास्टर बंडल्स</a> पर अभ्यास करवाएं। घर के आसान रूटीन के लिए हमारे <a href="guides/hi/">हिंदी पेरेंट्स गाइड्स</a>—जैसे <a href="guides/hi/pre-writing-strokes-guide.html">प्री-राइटिंग स्ट्रोक्स गाइड</a>—ज़रूर पढ़ें।</p>
            <h3>अक्सर पूछे जाने वाले प्रश्न (FAQs)</h3>
            <div class="hub-faq-list">
                <div class="hub-faq-item">
                    <h4>क्या हम एक ही जगह से भाषा बदल सकते हैं?</h4>
                    <p>जी हाँ। पेज के ऊपर दिए गए <strong>English, हिंदी या मराठी</strong> बटन पर टैप करते ही भाषा के अनुसार ट्रेसिंग मॉड्यूल और फ्लैशकार्ड ऑडियो तुरंत अपडेट हो जाते हैं।</p>
                </div>
                <div class="hub-faq-item">
                    <h4>पहेलियाँ, शैडो मैचिंग और क्विज़ गेम्स कहाँ मिलेंगे?</h4>
                    <p>अक्षर और चित्र पहचानने के बाद अभ्यास के लिए हमारे <a href="activityhub.html">एक्टिविटी सफारी हब</a> पर जाएं जहाँ फाइंडिंग क्विज़, शैडो मैचिंग, पज़ल और कलरिंग गेम्स उपलब्ध हैं।</p>
                </div>
            </div>
        `,
        mr: `
            <h2>KidsFunLearnHub लर्निंग हबबद्दल (वय 2 – 6 वर्षे)</h2>
            <p><strong>KidsFunLearnHub लर्निंग हब</strong> मध्ये आपले स्वागत आहे—प्लेग्रुप, नर्सरी, ज्युनियर केजी आणि सिनियर केजी मुलांसाठी ऑडिओ फ्लॅशकार्ड्स व ट्रेसिंगचा सुरक्षित डॅशबोर्ड. वर दिलेल्या बटनावरून तुम्ही कधीही <strong>English, हिंदी किंवा मराठी</strong> भाषा निवडू शकता.</p>
            <p><strong>मुले येथे काय शिकतात:</strong> <a href="varnmala.html">मराठी मुळाक्षरे</a>, <a href="varnmalatrace.html">मुळाक्षरे ट्रेसिंग</a>, <a href="devnagaarinumberstrace.html">मराठी अंक ट्रेसिंग</a>, <a href="numberscount.html">मोजणी 1–20</a>, आकार, रंग, शरीराचे अवयव, प्राणी, पक्षी, फळे, भाज्या आणि वाहने—अस्सल मराठी उच्चारांसह.</p>
            <h3>डिजिटल सरावासोबत कागद-पेन्सिलचा सराव कसा जोडावा</h3>
            <p>दररोज 10 मिनिटांचा छोटा सराव लहान मुलांसाठी सर्वोत्तम ठरतो. येथे 2–3 अक्षरे ऐकून गिरवल्यानंतर आमच्या <a href="worksheetsfree.html">मोफत प्रिंटेबल A4 वर्कशीट्स</a> किंवा <a href="worksheets.html">कलर व इको मास्टर बंडल्स</a> वर सराव घ्या. घरगुती सरावासाठी आमचे <a href="guides/mr/">मराठी पालक मार्गदर्शक</a>—विशेषतः <a href="guides/mr/marathi-mulakshare-for-kids.html">मराठी मुळाक्षरे मार्गदर्शक</a>—नक्की वाचा.</p>
            <h3>नेहमी विचारले जाणारे प्रश्न (FAQs)</h3>
            <div class="hub-faq-list">
                <div class="hub-faq-item">
                    <h4>आपण येथूनच इंग्रजी, हिंदी आणि मराठी भाषा बदलू शकतो का?</h4>
                    <p>होय. वर दिलेल्या <strong>English, हिंदी किंवा मराठी</strong> बटनावर क्लिक करताच त्या भाषेनुसार ट्रेसिंग मॉड्यूल आणि फ्लॅशकार्ड्स लगेच अपडेट होतात.</p>
                </div>
                <div class="hub-faq-item">
                    <h4>कोडी, शॅडो मॅचिंग आणि अक्षर शोधा खेळ कुठे मिळतील?</h4>
                    <p>अक्षरे व चित्रे ओळखता येऊ लागल्यावर अधिक सरावासाठी आमच्या <a href="activityhub.html">ॲक्टिव्हिटी सफारी हब</a> ला भेट द्या.</p>
                </div>
            </div>
        `
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("cardContainer");
    if (!container) return;

    const allCards = Array.from(container.children);
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const pageInfo = document.getElementById("pageInfo");
    const langButtons = document.querySelectorAll(".hub-lang-btn");

    const cardsPerPage = window.innerWidth <= 700 ? 6 : 9;
    let currentLang = "en";
    try {
        currentLang = localStorage.getItem("mySecretLanguage") || "en";
    } catch (e) {
        currentLang = "en";
    }

    let activeCards = [];
    let currentPage = 0;
    let totalPages = 1;

    function showPage(page) {
        allCards.forEach((card) => {
            card.style.display = "none";
        });

        const start = page * cardsPerPage;
        const end = start + cardsPerPage;

        for (let i = start; i < end && i < activeCards.length; i++) {
            activeCards[i].style.display = "flex";
        }

        if (pageInfo) pageInfo.textContent = `Page ${page + 1} / ${totalPages}`;
        if (prevBtn) prevBtn.disabled = page === 0;
        if (nextBtn) nextBtn.disabled = page >= totalPages - 1;
    }

    function applyLanguage(lang) {
        currentLang = ["en", "hi", "mr"].includes(lang) ? lang : "en";
        try {
            localStorage.setItem("mySecretLanguage", currentLang);
        } catch (e) {
            // Ignore storage errors in private browsing
        }

        // Sync switcher button active states
        langButtons.forEach((btn) => {
            const isActive = btn.dataset.lang === currentLang;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });

        // Update Guides button destination to match selected language
        const navGuides = document.getElementById("nav-guides");
        if (navGuides) {
            navGuides.href = currentLang === "hi" ? "guides/hi/" : currentLang === "mr" ? "guides/mr/" : "guides/";
        }

        // Translate dictionary labels & editorial box
        for (const id in hubDictionary) {
            const el = document.getElementById(id);
            if (el && hubDictionary[id][currentLang]) {
                el.innerHTML = hubDictionary[id][currentLang];
            }
        }

        // Filter language-specific cards
        allCards.forEach((card) => {
            card.classList.remove("hidden-by-lang");

            const isEnglishOnly =
                card.classList.contains("abc") ||
                card.classList.contains("abcbigsmall") ||
                card.classList.contains("abctrace") ||
                card.classList.contains("numberstrace");

            const isSharedHiMr =
                card.classList.contains("varnmala") ||
                card.classList.contains("varnmalatrace") ||
                card.classList.contains("devnagaarinumberstrace");

            if (currentLang === "hi" || currentLang === "mr") {
                if (isEnglishOnly) card.classList.add("hidden-by-lang");
            } else {
                if (isSharedHiMr) card.classList.add("hidden-by-lang");
            }
        });

        activeCards = allCards.filter((card) => !card.classList.contains("hidden-by-lang"));
        totalPages = Math.max(1, Math.ceil(activeCards.length / cardsPerPage));
        currentPage = 0;
        showPage(currentPage);
    }

    // Bind Language Switcher Buttons
    langButtons.forEach((btn) => {
        btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });

    // Pagination Controls
    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            if (currentPage > 0) {
                currentPage--;
                showPage(currentPage);
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            if (currentPage < totalPages - 1) {
                currentPage++;
                showPage(currentPage);
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        });
    }

    // High-Contrast Vivid Card Gradients
    const vividGradients = [
        "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
        "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
        "linear-gradient(135deg, #ec4899 0%, #db2777 100%)",
        "linear-gradient(135deg, #10b981 0%, #059669 100%)",
        "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
        "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
        "linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)",
        "linear-gradient(135deg, #d946ef 0%, #a21caf 100%)",
        "linear-gradient(135deg, #14b8a6 0%, #0f766e 100%)"
    ];

    let availableGradients = [...vividGradients];
    allCards.forEach((card) => {
        if (availableGradients.length === 0) availableGradients = [...vividGradients];
        const randomIndex = Math.floor(Math.random() * availableGradients.length);
        card.style.background = availableGradients[randomIndex];
        availableGradients.splice(randomIndex, 1);
    });

    // Decorative Floating Bubbles (pauses when tab is hidden)
    const bubbleContainer = document.getElementById("bubble-container");
    if (bubbleContainer) {
        const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
        const numbers = Array.from({ length: 20 }, (_, i) => i + 1);
        const alphaColors = ["#ffcc80", "#ffab91", "#e6ee9c", "#b2dfdb", "#c5cae9"];
        const numberColors = ["#bbdefb", "#c8e6c9", "#ffcdd2", "#d1c4e9", "#ffe082"];

        const createBubble = (type, dataArray, colorArray, posProp) => {
            if (document.hidden) return;

            const bubble = document.createElement("div");
            bubble.className = `bubble ${type}`;
            bubble.innerText = dataArray[Math.floor(Math.random() * dataArray.length)];
            bubble.style.background = colorArray[Math.floor(Math.random() * colorArray.length)];
            bubble.style[posProp] = Math.random() * 14 + "%";
            bubble.style.animationDuration = 12 + Math.random() * 8 + "s";
            bubbleContainer.appendChild(bubble);

            setTimeout(() => {
                if (bubble.parentNode) bubble.remove();
            }, 20000);
        };

        setInterval(() => createBubble("alpha", alphabets, alphaColors, "left"), 2000);
        setInterval(() => createBubble("number", numbers, numberColors, "right"), 2400);
    }

    // Initialize Hub
    applyLanguage(currentLang);
});
