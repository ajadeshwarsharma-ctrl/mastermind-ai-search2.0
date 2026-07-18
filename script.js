// खूबसूरत रंगीन वॉलपेपर्स की लिस्ट
const wallpapers = [
    "https://unsplash.com", // Art
    "https://unsplash.com", // Neon
    "https://unsplash.com", // Nature
    "https://unsplash.com"  // Anime
];

let currentWallpaperIndex = 0;
const changeViewBtn = document.getElementById('changeViewBtn');
const bodyTheme = document.getElementById('bodyTheme');

// 1. वॉलपेपर बदलने का कोड
changeViewBtn.addEventListener('click', function() {
    currentWallpaperIndex = (currentWallpaperIndex + 1) % wallpapers.length;
    bodyTheme.style.backgroundImage = `url('${wallpapers[currentWallpaperIndex]}')`;
});

// 2. लाइव सर्च डेटाबेस (गूगल जैसे असली लिंक्स और विवरणों के साथ)
const localDatabase = [
    { keywords: ["csc", "csc portal", "digital seva"], title: "CSC Digital Seva Portal - Login", url: "https://csc.gov.in", desc: "भारत सरकार का आधिकारिक डिजिटल सेवा पोर्टल। कॉमन सर्विस सेंटर लॉगिन और सरकारी योजनाएं।" },
    { keywords: ["aadhaar", "uidai", "aadhar card"], title: "UIDAI Official Aadhaar Portal", url: "https://uidai.gov.in", desc: "भारतीय विशिष्ट पहचान प्राधिकरण। नया आधार कार्ड डाउनलोड करें, स्टेटस जांचें और अपडेट करें।" },
    { keywords: ["samagra", "samagra id", "sssm"], title: "Samagra Portal - Madhya Pradesh", url: "https://samagra.gov.in", desc: "समग्र सामाजिक सुरक्षा मिशन मध्य प्रदेश। परिवार आईडी, प्रोफाइल और नागरिक सेवाएं।" },
    { keywords: ["google", "search"], title: "Google India", url: "https://www.google.com", desc: "दुनिया भर की जानकारियों, वीडियो, इमेज और मैप्स को खोजने का सबसे बड़ा जरिया।" },
    { keywords: ["youtube", "video"], title: "YouTube - Watch Videos Online", url: "https://youtube.com", desc: "मनोरंजन, संगीत, समाचार और शैक्षिक वीडियो मुफ्त में ऑनलाइन देखने का सबसे लोकप्रिय मंच।" }
];

const searchInput = document.getElementById('searchInput');
const suggestionsBox = document.getElementById('suggestionsBox');
const liveResultsContainer = document.getElementById('liveResultsContainer');
const resultsList = document.getElementById('resultsList');
const mainContainer = document.getElementById('mainContainer');
const mainTitle = document.getElementById('mainTitle');
const mainSubtitle = document.getElementById('mainSubtitle');
const quickLinksArea = document.getElementById('quickLinksArea');

// 3. लाइव टाइप करते समय सुझाव दिखाना
searchInput.addEventListener('input', function() {
    const query = this.value.toLowerCase().trim();
    suggestionsBox.innerHTML = '';
    
    if (query.length === 0) {
        suggestionsBox.style.display = 'none';
        return;
    }

    const filtered = localDatabase.filter(item => 
        item.keywords.some(keyword => keyword.includes(query))
    );

    if (filtered.length > 0) {
        filtered.forEach(item => {
            const div = document.createElement('div');
            div.className = 'suggestion-item';
            div.textContent = item.title;
            
            div.onclick = function() {
                searchInput.value = item.title;
                suggestionsBox.style.display = 'none';
                fetchAndDisplayResults(item.title);
            };
            suggestionsBox.appendChild(div);
        });
        suggestionsBox.style.display = 'block';
    } else {
        suggestionsBox.style.display = 'none';
    }
});

// 4. एंटर की दबाने पर इसी पेज पर रिजल्ट्स जनरेट करना
searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const query = this.value.trim();
        suggestionsBox.style.display = 'none';
        if (query.length > 0) {
            fetchAndDisplayResults(query);
        }
    }
});

// 5. गूगल स्टाइल रिस्पॉन्स को इसी पेज पर रेंडर करने का फंक्शन
function fetchAndDisplayResults(query) {
    resultsList.innerHTML = '';
    const lowerQuery = query.toLowerCase();
    
    // लोकल मैच चेक करना
    const localMatch = localDatabase.filter(item => 
        item.keywords.some(k => k.includes(lowerQuery)) || item.title.toLowerCase().includes(lowerQuery)
    );

    // लेआउट को सुंदर ढंग से व्यवस्थित करने के लिए ऊपर खिसकाएं
    mainContainer.classList.add('shifted');
    mainTitle.style.fontSize = '2.5rem';
    mainSubtitle.style.fontSize = '1.8rem';
    mainSubtitle.style.marginBottom = '15px';
    quickLinksArea.style.marginTop = '20px';

    if (localMatch.length > 0) {
        // अगर हमारे डेटाबेस में रिजल्ट मिलता है
        localMatch.forEach(item => {
            createResultHTML(item.title, item.url, item.desc);
        });
    } else {
        // अगर मैच नहीं मिलता, तो लाइव वेब के अनुसार गूगल लिंक्स का जनरेशन
        createResultHTML(`Google Search पर "${query}" के परिणाम देखें`, `https://google.com{encodeURIComponent(query)}`, `वेब पर इंटरनेट पर सीधे "${query}" से संबंधित अन्य वेबसाइट्स की सूची और विस्तृत जानकारी प्राप्त करने के लिए इस लिंक पर जाएं।`);
        createResultHTML(`Wikipedia पर "${query}" के बारे में पढ़ें`, `https://wikipedia.org{encodeURIComponent(query)}`, `मुक्त ज्ञानकोश विकिपीडिया से "${query}" से जुड़े इतिहास, तथ्य और महत्वपूर्ण दस्तावेज।`);
        createResultHTML(`YouTube पर "${query}" के वीडियो ढूंढें`, `https://youtube.com/results?search_query=${encodeURIComponent(query)}`, `वीडियो ट्यूटोरियल, समाचार और लाइव अपडेट्स सीधे यूट्यूब प्लेटफॉर्म पर देखें।`);
    }

    liveResultsContainer.style.display = 'block';
}

// HTML एलिमेंट्स बनाने का हेल्पर फंक्शन
function createResultHTML(title, url, desc) {
    const div = document.createElement('div');
    div.className = 'web-result-item';
    div.innerHTML = `
        <a href="${url}" target="_blank">${title}</a>
        <span class="result-url">${url}</span>
        <p>${desc}</p>
    `;
    resultsList.appendChild(div);
}

// रिजल्ट बॉक्स बंद करने का फंक्शन
function closeResults() {
    liveResultsContainer.style.display = 'none';
    mainContainer.classList.remove('shifted');
    mainTitle.style.fontSize = '5rem';
    mainSubtitle.style.fontSize = '3.5rem';
    mainSubtitle.style.marginBottom = '35px';
    quickLinksArea.style.marginTop = '45px';
    searchInput.value = '';
}

// बाहर क्लिक होने पर सुझाव छुपाएं
document.addEventListener('click', function(e) {
    if (e.target !== searchInput) {
        suggestionsBox.style.display = 'none';
    }
});