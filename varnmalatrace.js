"use strict";

window.addEventListener("load", function () {
    // 1. LANGUAGE DICTIONARY & SETUP
    let uiLang = "en";
    try {
        uiLang = localStorage.getItem("mySecretLanguage") || "en";
    } catch (e) {
        uiLang = "en";
    }
    if (!["en", "hi", "mr"].includes(uiLang)) uiLang = "en";

    let contentLang = uiLang === "mr" ? "mr" : "hi";

    const uiDictionary = {
        "page-title": {
            en: "✏️ Varnamala Tracing",
            hi: "✏️ हिंदी वर्णमाला ट्रेसिंग",
            mr: "✏️ मराठी मुळाक्षरे ट्रेसिंग"
        },
        "page-subtitle": {
            en: "Tap any Devanagari letter below to watch stroke-by-stroke pencil tracing with audio",
            hi: "पेंसिल से स्ट्रोक-बाय-स्ट्रोक लिखना और उच्चारण सुनने के लिए किसी भी अक्षर पर टैप करें",
            mr: "पेन्सिलने अक्षर गिरवण्याची दिशा आणि उच्चार ऐकण्यासाठी कोणत्याही अक्षरावर टॅप करा"
        },
        "homeBtnNav": { en: "🏠 Home", hi: "🏠 होम", mr: "🏠 मुख्यपृष्ठ" },
        "learningHubNav": { en: "📚 Learning Hub", hi: "📚 लर्निंग हब", mr: "📚 लर्निंग हब" },
        "hubBtnNav": { en: "🎮 Activity Hub", hi: "🎮 एक्टिविटी हब", mr: "🎮 ॲक्टिव्हिटी हब" },
        "guideBtnNav": { en: "📖 Mulakshare Guide", hi: "📖 मुळाक्षरे गाइड", mr: "📖 मुळाक्षरे मार्गदर्शक" },
        "parentCornerBtn": { en: "👨‍👩‍👧 Parents Corner", hi: "👨‍👩‍👧 पेरेंट्स कॉर्नर", mr: "👨‍👩‍👧 पालक कोपरा" },
        "swarTabBtn": { en: "स्वर (Swar • 13)", hi: "स्वर (अ–अः • 13)", mr: "स्वर (अ–अः • 13)" },
        "vyanjanTabBtn": { en: "व्यंजन (Vyanjan • 36)", hi: "व्यंजन (क–ज्ञ • 36)", mr: "व्यंजने (क–ज्ञ • 36)" },
        "btn-vyanjan": { en: "➡ Show Vyanjan (क–ज्ञ)", hi: "➡ व्यंजन देखें (क–ज्ञ)", mr: "➡ व्यंजने पहा (क–ज्ञ)" },
        "btn-swar": { en: "⬅ Show Swar (अ–अः)", hi: "⬅ स्वर देखें (अ–अः)", mr: "⬅ स्वर पहा (अ–अः)" },
        "backBtn": { en: "⬅ Back", hi: "⬅ पीछे", mr: "⬅ मागे" },
        "learnBtn": { en: "🔤 Learn Varnamala", hi: "🔤 वर्णमाला सीखें", mr: "🔤 मुळाक्षरे शिका" },
        "activitiesBtn": { en: "🎮 Varnamala Activities", hi: "🎮 वर्णमाला गतिविधियां", mr: "🎮 मुळाक्षरे खेळ" },
        "footerAbout": { en: "About Us", hi: "हमारे बारे में", mr: "आमच्याबद्दल" },
        "footerTerms": { en: "Terms & Conditions", hi: "नियम और शर्तें", mr: "अटी आणि शर्ती" },
        "footerPrivacy": { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण" },
        "footerRefund": { en: "Refund Policy", hi: "रिफंड नीति", mr: "परतावा धोरण" },
        "footerDisclaimer": { en: "Disclaimer", hi: "अस्वीकरण", mr: "अस्वीकरण" },
        "footerContact": { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा" },
        "seoText": {
            en: `
                <h2>About Interactive Hindi &amp; Marathi Varnamala Tracing (Ages 3 – 6)</h2>
                <p>Our <strong>Varnamala Tracing Zone</strong> helps Nursery, LKG, and UKG learners master Devanagari letter formation without frustration. Switch between all <strong>13 Swar (अ to अः)</strong> and <strong>36 Vyanjan (क to ज्ञ)</strong>, tap any tile to zoom in, hear native Hindi or Marathi pronunciation, and watch the guided pencil trace every curve and standing line in the proper order.</p>
                <h3>Why Devanagari Stroke Order &amp; Shirorekha Timing Matter</h3>
                <p>Unlike English letters, Devanagari script combines curved hooks, vertical stems (<em>khadi pai</em>), and the top sleeping line (<em>Shirorekha</em>). Watching each letter build step-by-step teaches preschoolers to form the main letter body first and draw the <strong>Shirorekha last from left to right</strong>—building clean spacing and preventing cramped handwriting.</p>
                <p>Start with easy curve families like <strong>उ, ऊ, अ, आ</strong> before moving to complex shapes. For a complete 4-stage teaching sequence and tricks for confusing pairs like <strong>ब–व</strong> and <strong>घ–ध</strong>, read our <a href="guides/marathi-mulakshare-for-kids.html">Marathi Mulakshare Teaching Guide</a> and <a href="guides/pre-writing-strokes-guide.html">Pre-Writing Strokes Guide</a>.</p>
                <h3>Pair Screen Tracing With Printable A4 Practice</h3>
                <p>After watching 2 or 3 letters here for 5 minutes, transition to real pencil grip with our <a href="worksheetsfree.html">Free Hindi &amp; Marathi Swar–Vyanjan PDF</a> or complete <a href="worksheets.html">Color &amp; Eco Varnamala Bundles</a>. To reinforce recognition through play, explore <a href="varnmala.html">Varnamala Audio Flashcards</a>, <a href="find-game.html?topic=varnmala">Find the Letter</a>, and <a href="color-game.html?topic=varnmala">Color Varnamala</a>.</p>
                <h3>Frequently Asked Questions (FAQs)</h3>
                <div class="trace-faq-list">
                    <div class="trace-faq-item">
                        <h4>Can I switch between Hindi and Marathi pronunciation on this page?</h4>
                        <p>Yes. Tap the <strong>हिंदी</strong> or <strong>मराठी</strong> button near the top of the page to update the audio voice and interface labels instantly.</p>
                    </div>
                    <div class="trace-faq-item">
                        <h4>Should my child learn Swar or Vyanjan first?</h4>
                        <p>Start with <strong>Swar (vowels)</strong>—especially <strong>उ, ऊ, अ, आ, ओ</strong>—because they repeat the same basic double-curve stroke. Once those feel comfortable, move on to Vyanjan in small groups of 2–3 letters per week.</p>
                    </div>
                </div>
            `,
            hi: `
                <h2>हिंदी और मराठी वर्णमाला ट्रेसिंग के बारे में (उम्र 3 – 6 साल)</h2>
                <p>हमारा <strong>वर्णमाला ट्रेसिंग ज़ोन</strong> नर्सरी, LKG और UKG के बच्चों को बिना तनाव देवनागरी अक्षर लिखना सिखाता है। ऊपर दिए गए बटन से <strong>13 स्वर (अ से अः)</strong> और <strong>36 व्यंजन (क से ज्ञ)</strong> के बीच स्विच करें और किसी भी अक्षर पर टैप करके सही उच्चारण के साथ पेंसिल एनीमेशन देखें।</p>
                <h3>देवनागरी स्ट्रोक क्रम और शिरोरेखा क्यों ज़रूरी है?</h3>
                <p>देवनागरी अक्षरों में घुमावदार कर्व्स, खड़ी पाई और ऊपर की <em>शिरोरेखा</em> का सही क्रम बहुत मायने रखता है। यहाँ बच्चा पहले पूरा अक्षर बनाना और सबसे अंत में बाएं से दाएं <strong>शिरोरेखा खींचना</strong> सीखता है। आसान क्रम और टिप्स के लिए हमारी <a href="guides/hi/pre-writing-strokes-guide.html">प्री-राइटिंग स्ट्रोक्स गाइड</a> और <a href="guides/hi/marathi-mulakshare-for-kids.html">मुळाक्षरे गाइड</a> ज़रूर पढ़ें।</p>
                <h3>कागज़-पेंसिल पर अभ्यास के साथ जोड़ें</h3>
                <p>रोज़ 5 मिनट यहाँ 2–3 अक्षर देखने के बाद हमारे <a href="worksheetsfree.html">मुफ़्त हिंदी-मराठी स्वर-व्यंजन PDF</a> या <a href="worksheets.html">वर्णमाला मास्टर बंडल</a> पर अभ्यास करवाएं, और <a href="varnmala.html">वर्णमाला फ्लैशकार्ड्स</a> व <a href="find-game.html?topic=varnmala">अक्षर खोजें गेम</a> से रिवीज़न करें।</p>
                <h3>अक्सर पूछे जाने वाले प्रश्न (FAQs)</h3>
                <div class="trace-faq-list">
                    <div class="trace-faq-item">
                        <h4>क्या यहाँ हिंदी और मराठी दोनों आवाज़ों में अभ्यास किया जा सकता है?</h4>
                        <p>जी हाँ, पेज के ऊपर <strong>हिंदी</strong> या <strong>मराठी</strong> बटन चुनते ही ऑडियो उच्चारण और लेबल्स तुरंत बदल जाते हैं।</p>
                    </div>
                    <div class="trace-faq-item">
                        <h4>पहले स्वर सिखाएं या व्यंजन?</h4>
                        <p>शुरुआत <strong>स्वर (उ, ऊ, अ, आ, ओ)</strong> से करना सबसे आसान रहता है क्योंकि इनमें एक ही घुमाव बार-बार आता है। इसके बाद हर हफ्ते 2–3 व्यंजन सिखाएं।</p>
                    </div>
                </div>
            `,
            mr: `
                <h2>मराठी मुळाक्षरे आणि हिंदी वर्णमाला ट्रेसिंगबद्दल (वय 3 – 6 वर्षे)</h2>
                <p>आमचे <strong>मुळाक्षरे ट्रेसिंग झोन</strong> नर्सरी, ज्युनियर केजी आणि सिनियर केजी मुलांना सोप्या पद्धतीने देवनागरी लेखन शिकवते. वरच्या बटनावरून <strong>13 स्वर (अ ते अः)</strong> आणि <strong>36 व्यंजने (क ते ज्ञ)</strong> निवडा आणि कोणत्याही अक्षरावर टॅप करून मराठी उच्चारांसह अचूक वळणाची दिशा पहा.</p>
                <h3>देवनागरी वळणांचा क्रम आणि शिरोरेषेचे महत्त्व</h3>
                <p>देवनागरी लिपीत अक्षराचे वळण, उभा काना आणि वरची <em>शिरोरेषा</em> योग्य क्रमाने काढणे आवश्यक असते. येथील ॲनिमेशनमुळे मूल आधी संपूर्ण अक्षर काढायला आणि शेवटी डावीकडून उजवीकडे <strong>शिरोरेषा ओढायला</strong> शिकते. सविस्तर 4-टप्प्यांच्या क्रमासाठी आमचे <a href="guides/mr/marathi-mulakshare-for-kids.html">मराठी मुळाक्षरे मार्गदर्शक</a> आणि <a href="guides/mr/pre-writing-strokes-guide.html">प्री-रायटिंग स्ट्रोक्स मार्गदर्शक</a> नक्की वाचा.</p>
                <h3>कागद-पेन्सिलच्या सरावासोबत जोडा</h3>
                <p>येथे रोज 5 मिनिटे 2–3 अक्षरे पाहिल्यानंतर आमच्या <a href="worksheetsfree.html">मोफत मराठी-हिंदी स्वर-व्यंजन PDF</a> किंवा <a href="worksheets.html">संपूर्ण मुळाक्षरे बंडल</a> वर प्रत्यक्ष सराव घ्या, आणि <a href="varnmala.html">मुळाक्षरे फ्लॅशकार्ड्स</a> व <a href="find-game.html?topic=varnmala">अक्षर शोधा खेळ</a> खेळा.</p>
                <h3>नेहमी विचारले जाणारे प्रश्न (FAQs)</h3>
                <div class="trace-faq-list">
                    <div class="trace-faq-item">
                        <h4>येथूनच मराठी आणि हिंदी उच्चार बदलता येतात का?</h4>
                        <p>होय. वर दिलेल्या <strong>मराठी</strong> किंवा <strong>हिंदी</strong> बटनावर टॅप करताच अक्षरांचे उच्चार आणि माहिती लगेच बदलते.</p>
                    </div>
                    <div class="trace-faq-item">
                        <h4>सुरुवातीला स्वर शिकवावेत की व्यंजने?</h4>
                        <p>आधी <strong>स्वर (उ, ऊ, अ, आ, ओ)</strong> पासून सुरुवात करा कारण त्यांचा आकार सारखाच असतो. त्यानंतर आठवड्याला 2–3 व्यंजने घेत सराव करा.</p>
                    </div>
                </div>
            `
        }
    };

    // 2. TRACING DICTIONARIES (All 13 Swar & 36 Vyanjan SVG Paths Preserved)
    const swarTraceDict = [
        { letter: "a", label: "अ", paths: ["M 60 50 C 110 30, 110 90, 70 100", "M 70 100 C 130 100, 130 170, 60 160", "M 105 130 L 140 130", "M 140 40 L 140 170", "M 120 40 L 160 40"] },
        { letter: "aa", label: "आ", paths: ["M 60 50 C 110 30, 110 90, 70 100", "M 70 100 C 130 100, 130 170, 60 160", "M 105 130 L 140 130", "M 140 40 L 140 170", "M 170 40 L 170 170", "M 120 40 L 190 40"] },
        { letter: "i", label: "इ", paths: ["M 100 40 L 100 70", "M 100 70 C 60 70, 60 110, 100 110", "M 100 110 C 140 110, 140 140, 100 140", "M 100 140 C 80 140, 70 150, 70 170", "M 70 40 L 140 40"] },
        { letter: "ee", label: "ई", paths: ["M112.64,68.63L112.24,100.00", "M112.43,96.03C44.00,80.00,75.00,139.73,112.50,120.38", "M110.61,121.21C131.25,108.45,147.09,166.14,78.35,154.65", "M79.76,154.76C53.85,144.44,84.28,125.13,120.64,175.70", "M57.44,69.05L139.91,69.05", "M131.25,29.84C103.86,18.12,92.14,47.16,114.17,68.75"] },
        { letter: "u", label: "उ", paths: ["M 70 50 C 130 30, 130 90, 80 100", "M 80 100 C 150 100, 150 170, 70 160", "M 50 40 L 140 40"] },
        { letter: "oo", label: "ऊ", paths: ["M 70 50 C 130 30, 130 90, 80 100", "M 80 100 C 150 100, 150 170, 70 160", "M 115 125 C 150 120, 160 150, 160 170", "M 50 40 L 140 40"] },
        { letter: "ri", label: "ऋ", paths: ["M 100 40 L 100 170", "M 50 80 L 100 120", "M 50 150 L 100 120", "M 100 100 C 130 80, 140 100, 120 120 C 100 140, 150 140, 150 170", "M 80 40 L 130 40"] },
        { letter: "e", label: "ए", paths: ["M 80 40 L 80 100 L 130 160", "M 150 40 L 150 90 L 120 120", "M 60 40 L 170 40"] },
        { letter: "ai", label: "ऐ", paths: ["M67.20,67.93L67.24,167.64", "M67.95,168.59C86.69,199.68,133.14,200.00,134.63,153.58", "M139.18,67.43C140.64,100.00,140.00,130.00,107.08,124.43", "M36.23,66.77L164.04,66.77", "M73.11,16.67C100.00,7.56,131.58,26.32,138.08,66.67"] },
        { letter: "o", label: "ओ", paths: ["M 60 50 C 110 30, 110 90, 70 100", "M 70 100 C 130 100, 130 170, 60 160", "M 105 130 L 140 130", "M 140 40 L 140 170", "M 170 40 L 170 170", "M 150 10 L 170 40", "M 120 40 L 190 40"] },
        { letter: "au", label: "औ", paths: ["M 60 50 C 110 30, 110 90, 70 100", "M 70 100 C 130 100, 130 170, 60 160", "M 105 130 L 140 130", "M 140 40 L 140 170", "M 170 40 L 170 170", "M 130 10 L 160 40", "M 160 10 L 180 40", "M 120 40 L 190 40"] },
        { letter: "ang", label: "अं", paths: ["M 60 50 C 110 30, 110 90, 70 100", "M 70 100 C 130 100, 130 170, 60 160", "M 105 130 L 140 130", "M 140 40 L 140 170", "M 140 20 L 140 25", "M 120 40 L 160 40"] },
        { letter: "aha", label: "अः", paths: ["M 60 50 C 110 30, 110 90, 70 100", "M 70 100 C 130 100, 130 170, 60 160", "M 105 130 L 140 130", "M 140 40 L 140 170", "M 170 80 L 170 85", "M 170 130 L 170 135", "M 120 40 L 160 40"] }
    ];

    const vyanjanTraceDict = [
        { letter: "k", label: "क", paths: ["M 100 42 L 100 174", "M 100 104 C 84 70, 40 72, 40 108 C 40 144, 80 146, 100 104", "M 100 104 C 120 68, 164 72, 164 110 C 164 134, 150 146, 134 146", "M 32 42 L 172 42"] },
        { letter: "kh", label: "ख", paths: ["M60.00,40.00C100.00,73.60,72.60,120.00,30.18,100.00Q80.00,200.00,160.00,140.00", "M160.00,80.00C80.00,20.00,80.00,180.00,160.00,120.00", "M160.00,40.00L160.00,160.00", "M10.00,40.00L185.38,40.00"] },
        { letter: "g", label: "ग", paths: ["M72.59,30.36L70.70,140.00C40.00,137.92,20.00,100.00,60.00,80.00", "M150.00,25.89L149.27,183.62", "M21.27,25.89L183.29,25.89"] },
        { letter: "gh", label: "घ", paths: ["M53.06,20.00C40.00,40.00,42.70,100.00,102.43,85.75C0.00,100.00,80.00,220.00,140.00,140.00", "M150.00,20.00L148.62,188.65", "M10.00,20.00L184.46,20.00"] },
        { letter: "ng", label: "ङ", paths: ["M 100 40 L 100 70", "M 100 70 C 60 70, 60 110, 100 110", "M 100 110 C 140 110, 140 160, 100 160", "M 150 100 L 150 105", "M 70 40 L 140 40"] },
        { letter: "ch", label: "च", paths: ["M 60 100 L 110 100", "M 110 100 C 110 140, 150 140, 150 100", "M 150 40 L 150 170", "M 50 40 L 170 40"] },
        { letter: "chh", label: "छ", paths: ["M80.00,74.13C20.00,40.30,0.00,138.63,80.00,117.36C-20.00,180.00,168.90,220.00,167.57,100.00C180.00,55.66,80.00,40.00,120.00,100.00Q140.00,120.00,160.00,109.05", "M130.03,33.63L130.19,61.11", "M13.78,33.59L190.00,33.77"] },
        { letter: "j", label: "ज", paths: ["M 70 110 C 70 150, 110 150, 110 110", "M 110 110 L 150 110", "M 150 40 L 150 170", "M 60 40 L 170 40"] },
        { letter: "jh", label: "झ", paths: ["M 90 40 L 90 70", "M 90 70 C 50 70, 50 110, 90 110", "M 90 110 C 130 110, 130 140, 90 140", "M 90 140 C 70 140, 60 150, 60 170", "M 100 110 L 150 110", "M 150 40 L 150 170", "M 60 40 L 170 40"] },
        { letter: "ny", label: "ञ", paths: ["M60.00,80.00C180.00,60.00,120.00,220.00,31.72,100.00", "M127.96,110.00L157.29,110.08", "M157.53,38.52L158.33,175.00", "M8.83,37.50L188.04,37.50"] },
        { letter: "t1", label: "ट", paths: ["M130.00,26.41L129.37,80.00C20.00,40.00,20.00,220.00,153.88,165.36", "M27.55,26.06L177.78,25.62"] },
        { letter: "th1", label: "ठ", paths: ["M 100 40 L 100 80", "M 100 80 C 150 80, 150 160, 100 160 C 50 160, 50 80, 100 80", "M 70 40 L 140 40"] },
        { letter: "d1", label: "ड", paths: ["M 100 40 L 100 70", "M 100 70 C 60 70, 60 110, 100 110", "M 100 110 C 140 110, 140 160, 100 160", "M 70 40 L 140 40"] },
        { letter: "dh1", label: "ढ", paths: ["M130.00,29.57L129.65,78.57", "M130.06,72.47C22.22,55.56,22.22,188.89,129.34,175.53C188.89,136.12,111.11,77.78,105.03,146.67Q100.00,166.67,111.11,174.60", "M20.57,28.57L176.88,28.57"] },
        { letter: "n1", label: "ण", paths: ["M 60 40 L 60 100 C 60 140, 100 140, 100 100 L 100 40", "M 140 40 L 140 170", "M 40 40 L 160 40"] },
        { letter: "t2", label: "त", paths: ["M 140 40 L 140 170", "M 140 100 L 90 100 C 60 100, 60 130, 60 170", "M 50 40 L 160 40"] },
        { letter: "th2", label: "थ", paths: ["M50.00,80.00C0.00,1.85,111.35,10.00,96.83,70.00Q90.00,100.00,44.68,100.00C36.36,130.00,100.00,190.00,140.00,110.00", "M141.36,36.90L140.00,188.09", "M123.23,35.88L176.83,36.26"] },
        { letter: "d2", label: "द", paths: ["M125.00,25.00L125.00,75.00", "M125.00,62.50C0.00,57.21,66.67,200.00,137.67,133.33", "M122.22,144.44C177.78,121.36,119.53,66.67,115.69,122.22Q115.44,155.56,146.43,177.78", "M30.21,25.05L170.00,26.50"] },
        { letter: "dh2", label: "ध", paths: ["M91.17,62.16C80.00,-40.00,-40.00,80.00,91.71,92.12", "M84.75,92.12C25.00,116.67,51.38,200.00,138.40,141.67", "M139.46,33.33L138.23,191.67", "M125.29,33.33L175.88,33.33"] },
        { letter: "n2", label: "न", paths: ["M72.17,92.71C100.00,200.00,-20.00,60.00,72.17,92.71z", "M66.19,91.97L138.73,91.97", "M139.59,33.33L139.27,180.32", "M15.24,33.33L177.12,33.33"] },
        { letter: "p", label: "प", paths: ["M 70 40 L 70 110 C 70 140, 140 140, 140 110", "M 140 40 L 140 170", "M 50 40 L 160 40"] },
        { letter: "ph", label: "फ", paths: ["M 70 40 L 70 100 C 70 130, 110 130, 110 100", "M 110 40 L 110 170", "M 110 100 C 140 100, 150 130, 150 160", "M 50 40 L 160 40"] },
        { letter: "b", label: "ब", paths: ["M 140 40 L 140 170", "M 100 100 C 60 100, 60 140, 100 140 C 140 140, 140 100, 100 100", "M 80 110 L 120 130", "M 50 40 L 160 40"] },
        { letter: "bh", label: "भ", paths: ["M40.00,80.00C-28.31,40.00,80.00,-20.00,73.05,60.00L73.13,146.45C0.00,100.00,33.00,100.00,146.63,109.44", "M148.95,31.69L147.99,180.00", "M127.72,31.03L180.04,31.03"] },
        { letter: "m", label: "म", paths: ["M70.00,36.81L69.94,141.67C44.98,141.67,21.05,98.49,70.21,110.53L144.00,110.53", "M144.07,37.50L143.56,179.04", "M21.43,36.57L178.57,36.56"] },
        { letter: "y", label: "य", paths: ["M62.62,30.00C90.00,50.00,90.00,90.00,49.75,100.00C58.33,158.33,108.33,158.33,144.38,116.67", "M145.48,28.17L145.69,187.50", "M20.24,28.74L181.23,28.74"] },
        { letter: "r", label: "र", paths: ["M104.82,27.30C144.44,55.56,130.80,115.79,77.78,111.11", "M64.13,88.89Q88.89,144.44,133.33,177.78", "M35.52,27.89L165.54,27.89"] },
        { letter: "l", label: "ल", paths: ["M107.10,111.27C100.00,-8.86,-40.00,120.00,100.00,172.00", "M107.51,100.52C88.89,66.67,133.33,55.56,148.02,77.78", "M149.70,37.89L149.28,173.30", "M20.33,37.98L182.46,37.98"] },
        { letter: "v", label: "व", paths: ["M 140 40 L 140 170", "M 100 100 C 60 100, 60 140, 100 140 C 140 140, 140 100, 100 100", "M 50 40 L 160 40"] },
        { letter: "sh", label: "श", paths: ["M80.00,92.79C9.09,63.64,112.01,9.09,109.09,81.82", "M109.09,72.73C111.62,100.00,90.91,127.27,54.55,127.27", "M63.64,127.27C0.00,136.36,45.45,54.55,115.00,165.00", "M153.46,44.44L153.18,166.67", "M17.73,44.14L181.32,44.14"] },
        { letter: "shh", label: "ष", paths: ["M 70 40 L 70 110 C 70 140, 140 140, 140 110", "M 140 40 L 140 170", "M 80 50 L 130 110", "M 50 40 L 160 40"] },
        { letter: "s", label: "स", paths: ["M 60 60 C 100 30, 100 90, 70 110 L 70 160", "M 70 110 L 140 110", "M 140 40 L 140 170", "M 50 40 L 160 40"] },
        { letter: "h", label: "ह", paths: ["M131.87,32.15L131.64,59.86C0.00,42.86,75.00,114.91,117.11,99.19C150.00,108.33,141.67,141.67,116.67,141.67", "M77.46,93.43C28.57,128.30,100.00,189.54,119.67,179.71", "M34.66,32.24L167.79,32.24"] },
        { letter: "ksh", label: "क्ष", paths: ["M50.00,33.33C83.33,0.00,136.07,61.97,37.50,100.00C0.00,166.67,116.59,174.93,105.74,112.50C66.67,83.33,67.76,149.75,116.67,183.33", "M72.23,22.84C0.00,40.00,60.00,94.33,144.74,71.43", "M145.04,28.57L144.21,157.14", "M131.07,28.57L179.97,28.57"] },
        { letter: "tr", label: "त्र", paths: ["M 140 40 L 140 170", "M 140 100 L 70 70", "M 140 100 L 70 140", "M 50 40 L 160 40"] },
        { letter: "gy", label: "ज्ञ", paths: ["M140.00,60.00L58.61,60.00C140.00,100.00,100.00,140.00,51.87,131.09C36.16,60.00,100.00,140.00,102.11,180.00", "M141.93,27.74L141.56,154.16", "M31.81,27.24L169.64,27.24"] }
    ];

    // 3. DOM REFERENCES & AUDIO
    const gridContainer = document.getElementById("varnamala-grid");
    const toggleBtn = document.getElementById("toggleBtn");
    const langButtons = document.querySelectorAll(".lang-btn");
    const modeButtons = document.querySelectorAll(".mode-btn");
    const guideBtnNav = document.getElementById("guideBtnNav");

    let currentMode = "swar";
    let currentAudio = null;
    const scribbleAudio = new Audio("sounds/scribble.mp3");
    scribbleAudio.loop = true;

    const pencilSVG = `
        <svg width="40" height="40" x="-5" y="-35" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M7.127 22.562l-7.127 1.438 1.438-7.128 5.689 5.69zm1.414-1.414l11.228-11.225-5.69-5.692-11.227 11.227 5.689 5.69zm9.768-21.148l-2.816 2.817 5.691 5.691 2.816-2.819-5.691-5.689z" fill="#FFC107" stroke="#333" stroke-width="1"/>
        </svg>
    `;

    function stopScribble() {
        scribbleAudio.pause();
        scribbleAudio.currentTime = 0;
    }

    function playLetterAudio(letterKey) {
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }
        const primaryUrl = `sounds/${contentLang}/varnamala/${letterKey}.mp3`;
        const fallbackUrl = `sounds/hi/varnamala/${letterKey}.mp3`;

        currentAudio = new Audio(primaryUrl);
        currentAudio.onerror = () => {
            if (contentLang !== "hi") {
                currentAudio = new Audio(fallbackUrl);
                currentAudio.play().catch(() => {});
            }
        };
        currentAudio.play().catch(() => {});
    }

    // 4. ANIMATION HELPERS
    function animateSingleStroke(path, pencilGroup, duration, cardElement) {
        return new Promise((resolve) => {
            const length = path.getTotalLength();
            let startTime = null;

            pencilGroup.style.display = "block";
            scribbleAudio.play().catch(() => {});

            function step(timestamp) {
                if (cardElement.dataset.animating !== "true") {
                    stopScribble();
                    return resolve(false);
                }

                if (!startTime) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / duration, 1);
                const ease = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;

                path.style.strokeDashoffset = length - length * ease;

                const point = path.getPointAtLength(length * ease);
                pencilGroup.setAttribute("transform", `translate(${point.x}, ${point.y})`);

                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    stopScribble();
                    resolve(true);
                }
            }
            requestAnimationFrame(step);
        });
    }

    function closeCard(card) {
        card.classList.remove("active");
        card.dataset.animating = "false";
        stopScribble();
        const pencilGroup = card.querySelector(".pencil-group");
        if (pencilGroup) pencilGroup.style.display = "none";

        const lines = card.querySelectorAll(".tracing-line");
        if (card.dataset.finished === "true") {
            lines.forEach((line) => { line.style.strokeDashoffset = "0"; });
        } else {
            lines.forEach((line) => { line.style.strokeDashoffset = line.getTotalLength(); });
        }
    }

    async function openCard(cardElement, itemData) {
        cardElement.classList.add("active");
        cardElement.dataset.animating = "true";
        cardElement.dataset.finished = "false";

        playLetterAudio(itemData.letter);

        const lines = cardElement.querySelectorAll(".tracing-line");
        lines.forEach((line) => { line.style.strokeDashoffset = line.getTotalLength(); });

        const pencilGroup = cardElement.querySelector(".pencil-group");
        await new Promise((r) => setTimeout(r, 400));

        for (let i = 0; i < lines.length; i++) {
            if (cardElement.dataset.animating !== "true") return;
            const completed = await animateSingleStroke(lines[i], pencilGroup, 1200, cardElement);
            if (!completed) return;
            await new Promise((r) => setTimeout(r, 300));
        }

        if (cardElement.dataset.animating === "true") {
            cardElement.dataset.finished = "true";
            cardElement.dataset.animating = "false";
            pencilGroup.style.display = "none";
        }
    }

    // 5. LANGUAGE & MODE RENDERERS
    function syncToggleLabels() {
        modeButtons.forEach((btn) => {
            const isActive = btn.dataset.mode === currentMode;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });

        if (toggleBtn) {
            toggleBtn.innerHTML =
                currentMode === "swar" ? uiDictionary["btn-vyanjan"][uiLang] : uiDictionary["btn-swar"][uiLang];
        }
    }

    function applyLanguage(lang) {
        uiLang = ["en", "hi", "mr"].includes(lang) ? lang : "en";
        contentLang = uiLang === "mr" ? "mr" : "hi";

        try {
            localStorage.setItem("mySecretLanguage", uiLang);
        } catch (e) {
            // Ignore storage errors in private browsing
        }

        langButtons.forEach((btn) => {
            const isActive = btn.dataset.lang === uiLang;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });

        if (guideBtnNav) {
            guideBtnNav.href =
                uiLang === "hi"
                    ? "guides/hi/marathi-mulakshare-for-kids.html"
                    : uiLang === "mr"
                    ? "guides/mr/marathi-mulakshare-for-kids.html"
                    : "guides/marathi-mulakshare-for-kids.html";
        }

        for (const id in uiDictionary) {
            const el = document.getElementById(id);
            if (el && uiDictionary[id][uiLang]) {
                el.innerHTML = uiDictionary[id][uiLang];
            }
        }

        syncToggleLabels();
    }

    function renderGrid() {
        if (!gridContainer) return;
        gridContainer.innerHTML = "";
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }
        stopScribble();

        if (currentMode === "swar") {
            gridContainer.classList.add("swar-layout");
            gridContainer.classList.remove("vyanjan-layout");
        } else {
            gridContainer.classList.add("vyanjan-layout");
            gridContainer.classList.remove("swar-layout");
        }

        const activeData = currentMode === "swar" ? swarTraceDict : vyanjanTraceDict;

        activeData.forEach((item) => {
            const cardElement = document.createElement("div");
            cardElement.className = "card";
            cardElement.setAttribute("role", "button");
            cardElement.setAttribute("tabindex", "0");
            cardElement.setAttribute("aria-label", `Trace letter ${item.label}`);
            cardElement.dataset.animating = "false";
            cardElement.dataset.finished = "false";

            const guidePaths = item.paths.map((p) => `<path class="guide-line" d="${p}"></path>`).join("");
            const tracingPaths = item.paths.map((p) => `<path class="tracing-line" d="${p}"></path>`).join("");

            cardElement.innerHTML = `
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    ${guidePaths}
                    ${tracingPaths}
                    <g class="pencil-group" style="display: none;">
                        ${pencilSVG}
                    </g>
                </svg>
            `;

            gridContainer.appendChild(cardElement);

            const lines = cardElement.querySelectorAll(".tracing-line");
            lines.forEach((line) => {
                const length = line.getTotalLength();
                line.style.strokeDasharray = length;
                line.style.strokeDashoffset = length;
            });

            const toggleCard = (e) => {
                e.stopPropagation();
                if (cardElement.classList.contains("active")) {
                    closeCard(cardElement);
                    return;
                }
                document.querySelectorAll(".card.active").forEach((c) => closeCard(c));
                openCard(cardElement, item);
            };

            cardElement.addEventListener("click", toggleCard);
            cardElement.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleCard(e);
                }
            });
        });

        syncToggleLabels();
    }

    // 6. EVENT BINDINGS
    langButtons.forEach((btn) => {
        btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });

    modeButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (currentMode !== btn.dataset.mode) {
                currentMode = btn.dataset.mode;
                renderGrid();
            }
        });
    });

    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            currentMode = currentMode === "swar" ? "vyanjan" : "swar";
            renderGrid();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    document.addEventListener("click", () => {
        document.querySelectorAll(".card.active").forEach((c) => closeCard(c));
    });

    // Initialize
    applyLanguage(uiLang);
    renderGrid();
});
