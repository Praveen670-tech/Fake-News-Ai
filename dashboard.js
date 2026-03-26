// 🔥 Global Navigation Functions (Available to HTML onclick)
window.showSection = function (activeId) {
    console.log("NAVIGATING TO:", activeId);

    const sections = {
        'home-section': document.getElementById('home-section'),
        'analysis-section': document.getElementById('analysis-section'),
        'analytics-section': document.getElementById('analytics-section'),
        'learn-section': document.getElementById('learn-section'),
        'settings-section': document.getElementById('settings-section'),
        'admin-section': document.getElementById('admin-section')
    };

    // Update section visibility using classes
    Object.entries(sections).forEach(([id, section]) => {
        if (!section) return;
        
        if (id === activeId) {
            section.classList.add('active-section');
            section.classList.remove('hidden-section');
        } else {
            section.classList.remove('active-section');
            section.classList.add('hidden-section');
        }
    });

    // Update navbar active state
    document.querySelectorAll('.nav-link').forEach(link => {
        const onClick = link.getAttribute('onclick');
        if (onClick && onClick.includes(activeId)) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    window.scrollTo(0, 0);
};

window.goToDashboard = function () { window.showSection('home-section'); };
window.goToAnalysis = function () { window.showSection('analysis-section'); };
window.goToAnalytics = function () { window.showSection('analytics-section'); loadAnalytics(); };
window.goToLearn = function () { window.showSection('learn-section'); };
window.goToSettings = function () { window.showSection('settings-section'); loadSettings(); };
window.goToAdmin = function () { window.showSection('admin-section'); loadAdminSessions(); };

// Dashboard initialization
document.addEventListener('DOMContentLoaded', async () => {
    const user = checkAuthentication();
    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    // Update welcome message
    const userName = document.getElementById('userName');
    if (userName) userName.textContent = user.username || 'User';

    const adminNav = document.getElementById('adminNav');
    if (user.roles && user.roles.some(role => role.name === 'ROLE_ADMIN')) {
        if (adminNav) adminNav.style.display = 'block';
    }

    // Set up event listeners for elements that exist across sections
    document.getElementById('analyzeBtn')?.addEventListener('click', () => { console.log("Text Analyze Clicked"); handleAnalyzeClick(); });
    document.getElementById('analyzeImageBtn')?.addEventListener('click', () => { console.log("Image Analyze Clicked"); handleImageAnalyzeClick(); });
    document.getElementById('downloadPdfBtn')?.addEventListener('click', downloadAnalysisPdf);
    document.getElementById('saveSettingsBtn')?.addEventListener('click', saveSettings);

    // 🔥 Start at the Home Grid immediately to prevent flicker
    window.showSection('home-section');

    // Initial load of background data
    loadSettings();
    loadAnalytics();
});

const I18N = {
    ta: {
        "Dashboard": "கட்டுப்பலகை",
        "Admin": "நிர்வாகம்",
        "Logout": "வெளியேறு",
        "Welcome to Dashboard": "கட்டுப்பலகைக்கு வரவேற்கிறோம்",
        "Analyze News Article": "செய்தியை பகுப்பாய்வு செய்",
        "Submit an article to analyze for potential fake news": "போலி செய்தி கண்டறிய கட்டுரை சமர்ப்பிக்கவும்",
        "Analyze Now": "இப்போது பகுப்பாய்வு செய்",
        "View Analytics": "பகுப்பாய்வு வரலாறு",
        "Track your analysis history and view detailed reports": "உங்கள் பகுப்பாய்வு வரலாறை பாருங்கள்",
        "View Reports": "அறிக்கைகளைப் பார்",
        "Learn More": "மேலும் அறிக",
        "Learn": "கற்றுக்கொள்",
        "Settings": "அமைப்புகள்",
        "Manage your account preferences and settings": "கணக்கு முன்னுரிமைகள் மற்றும் அமைப்புகளை நிர்வகிக்கவும்",
        "Configure": "அமைக்கவும்",
        "AMD Diagnostics": "AMD ஆய்வுகள்",
        "Check hardware acceleration and AMD AI Stack status": "வன்பொருள் துரித நிலையைச் சரிபார்",
        "View Stats": "புள்ளிவிவரங்கள்",
        "How to Use": "பயன்படுத்துவது எப்படி",
        "Submit Content": "உள்ளடக்கம் சமர்ப்பிக்கவும்",
        "Paste the article text or provide a URL": "கட்டுரை உரையை ஒட்டவும் அல்லது URL கொடுக்கவும்",
        "AI Analysis": "AI பகுப்பாய்வு",
        "Our AI analyzes the content using advanced models": "எங்கள் AI மேம்பட்ட மாதிரிகள் மூலம் பகுப்பாய்வு செய்கிறது",
        "Get Results": "முடிவுகளைப் பெறுக",
        "Receive detailed analysis with confidence scores": "நம்பிக்கையளவு உடன் விரிவான பகுப்பாய்வு",
        "Take Action": "செயல் எடுக்கவும்",
        "Share results and educate others about misinformation": "முடிவுகளைப் பகிர்ந்து விழிப்புணர்வு ஏற்படுத்தவும்",
        "Analyze Text or Image With AI": "எழுத்து/படத்தை AI மூலம் பகுப்பாய்வு செய்",
        "Enter text to analyze": "பகுப்பாய்வு செய்ய உரை இடுக",
        "Or upload an image of the news": "செய்தியின் படத்தை பதிவேற்றவும்",
        "Analyze Text": "எழுத்தை பகுப்பாய்வு செய்",
        "Analyze Image": "படத்தை பகுப்பாய்வு செய்",
        "Download PDF": "PDF பதிவிறக்கவும்",
        "Your Analysis Analytics": "உங்கள் பகுப்பாய்வு வரலாறு",
        "Download History PDF": "வரலாறு PDF பதிவிறக்க",
        "All Predictions": "அனைத்து கணிப்புகள்",
        "Fake Only": "போலி மட்டும்",
        "Real Only": "உண்மை மட்டும்",
        "Date & Time": "தேதி & நேரம்",
        "Content Snippet": "உள்ளடக்கச் சுருக்கம்",
        "Prediction": "கணிப்பு",
        "Confidence": "நம்பிக்கை",
        "Settings & Account": "அமைப்புகள் & கணக்கு",
        "Account Details": "கணக்கு விவரங்கள்",
        "Username": "பயனர்பெயர்",
        "Email": "மின்னஞ்சல்",
        "Update Password": "கடவுச்சொல்லை மாற்று",
        "Theme & Preferences": "தீம் & முன்னுரிமைகள்",
        "Dark Mode": "டார்க் மோடு",
        "Preferred Language": "விருப்ப மொழி",
        "Save Preferences": "முன்னுரிமைகளை சேமிக்கவும்"
    },
    hi: {
        "Dashboard": "डैशबोर्ड",
        "Admin": "व्यवस्थापक",
        "Logout": "लॉगआउट",
        "Welcome to Dashboard": "डैशबोर्ड में आपका स्वागत है",
        "Analyze News Article": "समाचार का विश्लेषण करें",
        "Submit an article to analyze for potential fake news": "फेक न्यूज़ पहचान के लिए लेख भेजें",
        "Analyze Now": "अभी विश्लेषण करें",
        "View Analytics": "विश्लेषिकी देखें",
        "Track your analysis history and view detailed reports": "अपने विश्लेषण इतिहास और रिपोर्ट देखें",
        "View Reports": "रिपोर्ट देखें",
        "Learn More": "और जानें",
        "Learn": "सीखें",
        "Settings": "सेटिंग्स",
        "Manage your account preferences and settings": "खाते की प्राथमिकताएँ और सेटिंग्स प्रबंधित करें",
        "Configure": "कॉनफ़िगर करें",
        "AMD Diagnostics": "AMD निदान",
        "Check hardware acceleration and AMD AI Stack status": "हार्डवेयर त्वरक और AMD AI की स्थिति जांचें",
        "View Stats": "आँकड़े देखें",
        "How to Use": "उपयोग कैसे करें",
        "Submit Content": "सामग्री सबमिट करें",
        "Paste the article text or provide a URL": "लेख का पाठ चिपकाएँ या URL दें",
        "AI Analysis": "एआई विश्लेषण",
        "Our AI analyzes the content using advanced models": "हमारा एआई उन्नत मॉडलों से सामग्री का विश्लेषण करता है",
        "Get Results": "परिणाम प्राप्त करें",
        "Receive detailed analysis with confidence scores": "आत्मविश्वास स्कोर के साथ विस्तृत विश्लेषण प्राप्त करें",
        "Take Action": "कार्रवाई करें",
        "Share results and educate others about misinformation": "परिणाम साझा करें और जागरूकता बढ़ाएँ",
        "Analyze Text or Image With AI": "एआई से पाठ या छवि का विश्लेषण करें",
        "Enter text to analyze": "विश्लेषण हेतु पाठ दर्ज करें",
        "Or upload an image of the news": "समाचार की तस्वीर अपलोड करें",
        "Analyze Text": "पाठ का विश्लेषण करें",
        "Analyze Image": "छवि का विश्लेषण करें",
        "Download PDF": "पीडीएफ डाउनलोड करें",
        "Your Analysis Analytics": "आपका विश्लेषण इतिहास",
        "Download History PDF": "इतिहास पीडीएफ डाउनलोड",
        "All Predictions": "सभी भविष्यवाणियाँ",
        "Fake Only": "केवल फेक",
        "Real Only": "केवल वास्तविक",
        "Date & Time": "दिनांक और समय",
        "Content Snippet": "सामग्री अंश",
        "Prediction": "भविष्यवाणी",
        "Confidence": "विश्वास",
        "Settings & Account": "सेटिंग्स और खाता",
        "Account Details": "खाते का विवरण",
        "Username": "उपयोगकर्ता नाम",
        "Email": "ईमेल",
        "Update Password": "पासवर्ड अपडेट करें",
        "Theme & Preferences": "थीम और प्राथमिकताएँ",
        "Dark Mode": "डार्क मोड",
        "Preferred Language": "पसंदीदा भाषा",
        "Save Preferences": "प्राथमिकताएँ सहेजें"
    },
    te: {
        "Dashboard": "డ్యాష్‌బోర్డ్",
        "Admin": "అడ్మిన్",
        "Logout": "లాగ్ అవుట్",
        "Welcome to Dashboard": "డ్యాష్‌బోర్డ్‌కి స్వాగతం",
        "Analyze News Article": "వార్తలను విశ్లేషించు",
        "Submit an article to analyze for potential fake news": "ఫేక్ న్యూస్ గుర్తించడానికి ఆర్టికల్ పంపండి",
        "Analyze Now": "ఇప్పుడు విశ్లేషించు",
        "View Analytics": "విశ్లేషణలు చూడండి",
        "Track your analysis history and view detailed reports": "చరిత్ర మరియు రిపోర్టులు చూడండి",
        "View Reports": "రిపోర్టులు చూడండి",
        "Learn More": "మరింత తెలుసుకోండి",
        "Learn": "నేర్చుకోండి",
        "Settings": "సెట్టింగ్స్",
        "Manage your account preferences and settings": "అభిరుచులు మరియు సెట్టింగ్స్ నిర్వహించండి",
        "Configure": "కాన్ఫిగర్ చేయండి",
        "AMD Diagnostics": "AMD డయాగ్నిస్టిక్స్",
        "Check hardware acceleration and AMD AI Stack status": "హార్డ్‌వేర్ యాక్సిలరేషన్ స్థితి పరిశీలించండి",
        "View Stats": "గణాంకాలు చూడండి",
        "How to Use": "ఎలా ఉపయోగించాలి",
        "Submit Content": "కంటెంట్ సమర్పించండి",
        "Paste the article text or provide a URL": "ఆర్టికల్ టెక్స్ట్ పేస్ట్ చేయండి లేదా URL ఇవ్వండి",
        "AI Analysis": "AI విశ్లేషణ",
        "Our AI analyzes the content using advanced models": "మా AI అధునాతన మోడళ్లతో విశ్లేషిస్తుంది",
        "Get Results": "ఫలితాలు పొందండి",
        "Receive detailed analysis with confidence scores": "నమ్మకం స్కోర్లతో విశ్లేషణ పొందండి",
        "Take Action": "చర్య తీసుకోండి",
        "Share results and educate others about misinformation": "ఫలితాలను పంచి అవగాహన కల్పించండి",
        "Analyze Text or Image With AI": "AI తో టెక్స్ట్/ఇమేజ్ విశ్లేషించండి",
        "Enter text to analyze": "విశ్లేషించాల్సిన పాఠ్యాన్ని నమోదు చేయండి",
        "Or upload an image of the news": "వార్తల చిత్రం అప్లోడ్ చేయండి",
        "Analyze Text": "పాఠ్యాన్ని విశ్లేషించండి",
        "Analyze Image": "చిత్రాన్ని విశ్లేషించండి",
        "Download PDF": "PDF డౌన్‌లోడ్ చేయండి",
        "Your Analysis Analytics": "మీ విశ్లేషణ చరిత్ర",
        "Download History PDF": "చరిత్ర PDF డౌన్‌లోడ్",
        "All Predictions": "అన్ని అంచనాలు",
        "Fake Only": "ఫేక్ మాత్రమే",
        "Real Only": "నిజమైన మాత్రమే",
        "Date & Time": "తేదీ & సమయం",
        "Content Snippet": "కంటెంట్ స్నిపెట్",
        "Prediction": "అంచనా",
        "Confidence": "నమ్మకం",
        "Settings & Account": "సెట్టింగ్స్ & ఖాతా",
        "Account Details": "ఖాతా వివరాలు",
        "Username": "వినియోగదారు పేరు",
        "Email": "ఇమెయిల్",
        "Update Password": "పాస్‌వర్డ్ నవీకరించు",
        "Theme & Preferences": "థీమ్ & అభిరుచులు",
        "Dark Mode": "డార్క్ మోడ్",
        "Preferred Language": "ప్రాధాన్య భాష",
        "Save Preferences": "అభిరుచులు సేవ్ చేయండి"
    }
};

function translateNodes(dict) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    const targets = [];
    while (walker.nextNode()) {
        const node = walker.currentNode;
        const t = node.nodeValue.trim();
        if (dict[t]) targets.push({ node, src: t });
    }
    targets.forEach(({ node, src }) => { node.nodeValue = node.nodeValue.replace(src, dict[src]); });
    document.querySelectorAll('[placeholder]').forEach(el => {
        const p = el.getAttribute('placeholder');
        if (dict[p]) el.setAttribute('placeholder', dict[p]);
    });
    document.querySelectorAll('option').forEach(el => {
        const t = el.textContent.trim();
        if (dict[t]) el.textContent = dict[t];
    });
    document.title = dict[document.title] || document.title;
}

function applyLanguage(lang) {
    if (!lang || lang === 'auto' || lang === 'en') return;
    const dict = I18N[lang];
    if (!dict) return;
    translateNodes(dict);
}

function getSettings() {
    const s = JSON.parse(localStorage.getItem('fakeNewsSettings') || '{}');
    return {
        preferredLanguage: s.preferredLanguage || 'en',
        showConfidence: s.showConfidence !== false,
        showReason: s.showReason !== false
    };
}

function checkAuthentication() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (token && user) {
        try {
            const userData = JSON.parse(user);
            return userData;
        } catch (e) {
            console.error('Error parsing user data:', e);
            authService.logout();
            return null;
        }
    }
    return null;
}

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        authService.logout().then(() => {
            window.location.href = 'index.html';
        });
    }
}

async function handleImageAnalyzeClick() {
    const fileInput = document.getElementById('imageInput');
    const errorEl = document.getElementById('analysisError');
    const resultEl = document.getElementById('analysisResult');
    const button = document.getElementById('analyzeImageBtn');

    if (!fileInput || !errorEl || !resultEl || !button) {
        return;
    }

    errorEl.style.display = 'none';
    resultEl.style.display = 'none';

    if (!fileInput.files || fileInput.files.length === 0) {
        errorEl.textContent = 'Please select an image file to analyze';
        errorEl.style.display = 'block';
        return;
    }

    const file = fileInput.files[0];
    const formData = new FormData();
    formData.append('file', file);

    button.disabled = true;
    button.textContent = 'Processing Image...';

    try {
        console.log("Starting image analysis...");
        const data = await apiClient.post('/ai/analyze-image', formData);
        console.log("Analysis response received:", data);

        if (data && typeof data === 'object') {
            window.lastAnalysisResult = data;

            // 🔥 Save to analytics history
            saveToHistory({
                type: 'Image',
                text: data.extracted_text || 'Image Analysis',
                prediction: data.prediction,
                confidence: data.confidence,
                timestamp: new Date().toISOString()
            });

            const prediction = data.prediction || '';
            const settings = getSettings();
            const confidence = typeof data.confidence === 'number' && settings.showConfidence
                ? data.confidence
                : null;
            const reason = settings.showReason ? (data.reason || '') : '';
            const extracted = data.extracted_text || '';

            if (prediction === 'UNKNOWN' && !extracted) {
                alert("OCR could not read any text. Try a clearer image.");
            }

            let line = 'Image Prediction: ' + prediction;
            if (confidence !== null) {
                line += ' (confidence ' + confidence + ')';
            }

            let resultText = line + (reason ? ' | ' + reason : '');
            if (extracted) {
                resultText += '\n\nExtracted Text: ' + extracted;
            }

            // 🔥 AMD Showcase Logic
            if (data.amd_showcase && data.amd_showcase.is_amd_powered) {
                document.getElementById('amd-badge').style.display = 'inline-block';
                resultText += '\n\n⚡ AMD Hardware Detected: ' + data.amd_showcase.cpu;
                resultText += '\n🚀 Acceleration: ' + data.amd_showcase.acceleration;
            }

            resultEl.style.whiteSpace = 'pre-wrap';
            resultEl.textContent = resultText;
        } else {
            resultEl.textContent = 'Image analysis completed';
        }
        resultEl.style.display = 'block';
    } catch (e) {
        console.error("Image Analysis Error:", e);
        alert("Error: " + e.message);
        errorEl.textContent = e.message || 'Failed to analyze image';
        errorEl.style.display = 'block';
    } finally {
        button.disabled = false;
        button.textContent = 'Analyze Image';
    }
}

async function handleAnalyzeClick() {
    const inputEl = document.getElementById('analysisInput');
    const errorEl = document.getElementById('analysisError');
    const resultEl = document.getElementById('analysisResult');
    const button = document.getElementById('analyzeBtn');

    if (!inputEl || !errorEl || !resultEl || !button) {
        return;
    }

    errorEl.style.display = 'none';
    resultEl.style.display = 'none';

    const text = inputEl.value.trim();
    if (!text) {
        errorEl.textContent = 'Please enter some text to analyze';
        errorEl.style.display = 'block';
        return;
    }

    button.disabled = true;
    button.textContent = 'Analyzing...';

    try {
        const data = await apiClient.post('/ai/analyze', { text });
        if (data && typeof data === 'object') {
            window.lastAnalysisResult = data;

            // 🔥 Save to analytics history
            saveToHistory({
                type: 'Text',
                text: text,
                prediction: data.prediction,
                confidence: data.confidence,
                timestamp: new Date().toISOString()
            });

            const prediction = data.prediction || '';
            const settings = getSettings();
            const confidence = typeof data.confidence === 'number' && settings.showConfidence
                ? data.confidence
                : null;
            const reason = settings.showReason ? (data.reason || '') : '';

            let line = 'Prediction: ' + prediction;
            if (confidence !== null) {
                line += ' (confidence ' + confidence + ')';
            }

            let resText = line + (reason ? ' | ' + reason : '');

            // 🔥 AMD Showcase Logic
            if (data.amd_showcase && data.amd_showcase.is_amd_powered) {
                document.getElementById('amd-badge').style.display = 'inline-block';
                resText += '\n\n⚡ AMD Hardware Detected: ' + data.amd_showcase.cpu;
                resText += '\n🚀 Acceleration: ' + data.amd_showcase.acceleration;
            }

            resultEl.style.whiteSpace = 'pre-wrap';
            resultEl.textContent = resText;
        } else {
            resultEl.textContent = 'Analysis completed';
        }
        resultEl.style.display = 'block';
    } catch (e) {
        errorEl.textContent = e.message || 'Failed to analyze text';
        errorEl.style.display = 'block';
    } finally {
        button.disabled = false;
        button.textContent = 'Analyze Text';
    }
}

// ... existing helper functions (checkAuthentication, handleLogout, handleImageAnalyzeClick, handleAnalyzeClick, saveToHistory, loadAnalytics, filterAnalytics, toggleTheme, loadSettings, saveSettings, exportAnalyticsPdf, downloadAnalysisPdf)

// 🔥 AMD Diagnostics Modal Logic
// Prevent repeated automatic openings of the AMD diagnostics modal
window._amdDiagnosticsShown = window._amdDiagnosticsShown || false;
window.showAmdDiagnostics = async function () {
    if (window._amdDiagnosticsShown) return; // already shown once
    window._amdDiagnosticsShown = true;

    const modal = document.getElementById('amdModal');
    const details = document.getElementById('amd-details');
    if (modal) modal.classList.add('active');
    if (details) details.innerHTML = "Scanning AMD hardware stack...";

    try {
        const data = await apiClient.post('/ai/predict', { text: "hardware_check" });
        if (data && data.amd_showcase && details) {
            const stats = data.amd_showcase;
            details.innerHTML = `
                <div><strong>CPU:</strong> ${stats.cpu}</div>
                <div><strong>GPU:</strong> ${stats.gpu}</div>
                <div><strong>Acceleration:</strong> <span style="color: #ed1c24">${stats.acceleration}</span></div>
                <div style="margin-top: 10px; color: green;">✅ AMD AI Stack is Active and Optimized</div>
            `;
            if (stats.is_amd_powered) {
                const badge = document.getElementById('amd-badge');
                if (badge) badge.style.display = 'inline-block';
            }
        }
    } catch (e) {
        if (details) details.innerHTML = "Error scanning hardware. Ensure Python AI service is running.";
    }
};

window.closeAmdModal = function () {
    const modal = document.getElementById('amdModal');
    if (modal) modal.classList.remove('active');
    // allow the modal to be shown again later if user explicitly requests
    window._amdDiagnosticsShown = false;
};

// Close modal when clicking outside
window.addEventListener('click', function (event) {
    const modal = document.getElementById('amdModal');
    if (event.target == modal) {
        modal.classList.remove('active');
    }
});

async function loadAdminSessions() {
    const tableBody = document.getElementById('adminTableBody');
    if (!tableBody) return;

    tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center;">Loading sessions...</td></tr>';

    try {
        const sessions = await adminService.getAllSessions();
        if (sessions && Array.isArray(sessions)) {
            tableBody.innerHTML = '';
            if (sessions.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No sessions found</td></tr>';
                return;
            }

            sessions.sort((a, b) => {
                const aTime = a.loginTime ? new Date(a.loginTime).getTime() : 0;
                const bTime = b.loginTime ? new Date(b.loginTime).getTime() : 0;
                return bTime - aTime;
            });

            sessions.forEach(session => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${session.username || 'N/A'}</td>
                    <td>${session.email || 'N/A'}</td>
                    <td>${session.role || 'N/A'}</td>
                    <td>${session.loginTime ? new Date(session.loginTime).toLocaleString() : 'N/A'}</td>
                    <td>${session.logoutTime ? new Date(session.logoutTime).toLocaleString() : 'Active'}</td>
                `;
                tableBody.appendChild(tr);
            });
        }
    } catch (e) {
        console.error('Error loading sessions:', e);
        tableBody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: red;">Error: ${e.message}</td></tr>`;
    }
}

function exportAdminPdf() {
    const table = document.getElementById('adminTable');
    if (!table) return;

    const jsPdfNamespace = window.jspdf || window.jsPDF || null;
    const jsPDF = jsPdfNamespace && jsPdfNamespace.jsPDF ? jsPdfNamespace.jsPDF : jsPdfNamespace;

    if (!jsPDF) {
        // Fallback to browser print
        const tableHtml = table.outerHTML;
        const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Fake News AI - Admin Report</title>
<style>
body { font-family: Arial, sans-serif; padding: 24px; }
h1 { font-size: 20px; margin-bottom: 16px; }
table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 10px; }
th, td { border: 1px solid #ccc; padding: 8px; text-align: left; word-break: break-all; }
th { background: #6c5ce7; color: white; }
</style>
</head>
<body>
  <h1>Fake News AI - User Sessions Report</h1>
  <p><strong>Generated:</strong> ${new Date().toLocaleString()}</p>
  ${tableHtml}
  <script>
    window.onload = function() { window.print(); };
  </script>
</body>
</html>`;
        const reportWindow = window.open('', '_blank');
        if (reportWindow) {
            reportWindow.document.open();
            reportWindow.document.write(html);
            reportWindow.document.close();
        }
        return;
    }

    const doc = new jsPDF('landscape'); // Landscape for better table fit
    let y = 15;

    doc.setFontSize(18);
    doc.text('Fake News AI - User Sessions Report', 15, y);
    y += 10;

    doc.setFontSize(10);
    doc.text('Generated: ' + new Date().toLocaleString(), 15, y);
    y += 10;

    // Manual table generation for simplicity (or use autoTable if available, but let's stick to basic for now)
    const rows = document.querySelectorAll('#adminTableBody tr');
    const headers = ['User', 'Email', 'Role', 'Login', 'Logout'];

    // Draw Headers
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    let x = 15;
    const colWidths = [40, 60, 30, 45, 45];

    headers.forEach((h, i) => {
        doc.text(h, x, y);
        x += colWidths[i];
    });

    y += 5;
    doc.line(15, y, 235, y);
    y += 7;

    doc.setFont('helvetica', 'normal');
    rows.forEach(row => {
        if (y > 180) { // Page break
            doc.addPage('landscape');
            y = 15;
        }

        const cells = row.querySelectorAll('td');
        if (cells.length < 5) return;

        let curX = 15;
        cells.forEach((cell, i) => {
            let text = cell.textContent.trim();
            const lines = doc.splitTextToSize(text, colWidths[i] - 5);
            doc.text(lines, curX, y);
            curX += colWidths[i];
        });

        y += 10;
    });

    doc.save('admin-sessions-report.pdf');
}

function downloadAnalysisPdf() {
    const inputEl = document.getElementById('analysisInput');
    const errorEl = document.getElementById('analysisError');

    if (!inputEl) {
        return;
    }

    const analysis = window.lastAnalysisResult;
    if (!analysis) {
        if (errorEl) {
            errorEl.textContent = 'Please analyze some text before downloading PDF';
            errorEl.style.display = 'block';
        }
        return;
    }

    const jsPdfNamespace = window.jspdf || window.jsPDF || null;
    const jsPDF = jsPdfNamespace && jsPdfNamespace.jsPDF ? jsPdfNamespace.jsPDF : jsPdfNamespace;

    if (!jsPDF) {
        const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Fake News AI - Analysis Report</title>
<style>
body { font-family: Arial, sans-serif; padding: 24px; }
h1 { font-size: 20px; margin-bottom: 8px; }
h2 { font-size: 16px; margin-top: 18px; margin-bottom: 6px; }
p { margin: 4px 0; line-height: 1.5; }
pre { white-space: pre-wrap; word-wrap: break-word; padding: 8px; border: 1px solid #ccc; border-radius: 4px; }
</style>
</head>
<body>
  <h1>Fake News AI - Analysis Report</h1>
  <p><strong>Generated:</strong> ${new Date().toLocaleString()}</p>
  <p><strong>Prediction:</strong> ${analysis.prediction || ''}</p>
  <p><strong>Score:</strong> ${analysis.score !== undefined ? analysis.score : 'N/A'}</p>
  <p><strong>Confidence:</strong> ${analysis.confidence !== undefined ? analysis.confidence : 'N/A'}</p>
  <h2>Reason</h2>
  <p>${analysis.reason || ''}</p>
  <h2>Original Text</h2>
  <pre>${(analysis.text || inputEl.value || '').replace(/</g, '&lt;')}</pre>
  <script>
    window.onload = function() { window.print(); };
  </script>
</body>
</html>`;
        const reportWindow = window.open('', '_blank');
        if (reportWindow) {
            reportWindow.document.open();
            reportWindow.document.write(html);
            reportWindow.document.close();
        } else if (errorEl) {
            errorEl.textContent = 'Unable to open report window. Please allow popups and try again.';
            errorEl.style.display = 'block';
        }
        return;
    }

    const doc = new jsPDF();
    let y = 10;

    doc.setFontSize(16);
    doc.text('Fake News AI - Analysis Report', 10, y);
    y += 10;

    doc.setFontSize(10);
    doc.text('Generated: ' + new Date().toLocaleString(), 10, y);
    y += 8;

    doc.setFontSize(12);
    doc.text('Prediction: ' + (analysis.prediction || ''), 10, y);
    y += 7;

    const scoreText = 'Score: ' + (analysis.score !== undefined ? analysis.score : 'N/A');
    const confidenceText = 'Confidence: ' + (analysis.confidence !== undefined ? analysis.confidence : 'N/A');
    doc.text(scoreText + '   ' + confidenceText, 10, y);
    y += 7;

    doc.text('Reason:', 10, y);
    y += 6;
    const reason = analysis.reason || '';
    const reasonLines = doc.splitTextToSize(reason, 190);
    doc.text(reasonLines, 10, y);
    y += reasonLines.length * 6 + 4;

    doc.text('Original Text:', 10, y);
    y += 6;
    const originalText = analysis.text || inputEl.value || '';
    const textLines = doc.splitTextToSize(originalText, 190);
    doc.text(textLines, 10, y);

    doc.save('fake-news-analysis.pdf');
}

// 🔥 Analytics History Management
function saveToHistory(item) {
    let history = JSON.parse(localStorage.getItem('analysisHistory') || '[]');
    history.unshift(item); // Add to beginning
    if (history.length > 50) history.pop(); // Keep last 50
    localStorage.setItem('analysisHistory', JSON.stringify(history));
}

function loadAnalytics() {
    const tableBody = document.getElementById('analyticsTableBody');
    if (!tableBody) return;

    const history = JSON.parse(localStorage.getItem('analysisHistory') || '[]');
    const filter = document.getElementById('predictionFilter')?.value || 'all';

    tableBody.innerHTML = '';

    const filteredHistory = history.filter(item => {
        if (filter === 'all') return true;
        return item.prediction === filter;
    });

    if (filteredHistory.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="4" style="text-align: center;">No history found.</td></tr>';
        return;
    }

    filteredHistory.forEach(item => {
        const tr = document.createElement('tr');
        const snippet = item.text.length > 50 ? item.text.substring(0, 50) + '...' : item.text;
        tr.innerHTML = `
            <td>${new Date(item.timestamp).toLocaleString()}</td>
            <td>${snippet}</td>
            <td><span class="badge ${item.prediction === 'FAKE' ? 'badge-danger' : 'badge-success'}">${item.prediction}</span></td>
            <td>${(item.confidence * 100).toFixed(1)}%</td>
        `;
        tableBody.appendChild(tr);
    });
}

function filterAnalytics() {
    loadAnalytics();
}

// 🔥 Settings & Theme Management
function toggleTheme() {
    const isDark = document.getElementById('darkModeToggle').checked;
    document.body.classList.toggle('dark-mode', isDark);
    localStorage.setItem('darkMode', isDark);
}

function loadSettings() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const settingsUsername = document.getElementById('settingsUsername');
    const settingsEmail = document.getElementById('settingsEmail');
    const darkModeToggle = document.getElementById('darkModeToggle');
    const preferredLanguage = document.getElementById('preferredLanguage');

    if (settingsUsername) settingsUsername.value = user.username || '';
    if (settingsEmail) settingsEmail.value = user.email || '';

    const isDark = localStorage.getItem('darkMode') === 'true';
    if (darkModeToggle) darkModeToggle.checked = isDark;
    if (isDark) document.body.classList.add('dark-mode');

    const settings = JSON.parse(localStorage.getItem('fakeNewsSettings') || '{}');
    if (preferredLanguage) {
        preferredLanguage.value = settings.preferredLanguage || 'en';
        applyLanguage(preferredLanguage.value);
        preferredLanguage.addEventListener('change', e => {
            const s = JSON.parse(localStorage.getItem('fakeNewsSettings') || '{}');
            s.preferredLanguage = e.target.value || 'en';
            localStorage.setItem('fakeNewsSettings', JSON.stringify(s));
            applyLanguage(s.preferredLanguage);
        });
    }
}

function saveSettings() {
    const preferredLanguage = document.getElementById('preferredLanguage');
    const settings = {
        preferredLanguage: preferredLanguage ? preferredLanguage.value : 'en'
    };
    localStorage.setItem('fakeNewsSettings', JSON.stringify(settings));
    applyLanguage(settings.preferredLanguage);

    const msg = document.getElementById('settingsMessage');
    if (msg) {
        msg.textContent = 'Settings saved successfully!';
        msg.style.display = 'block';
        setTimeout(() => msg.style.display = 'none', 3000);
    }
}

function exportAnalyticsPdf() {
    const history = JSON.parse(localStorage.getItem('analysisHistory') || '[]');
    if (history.length === 0) {
        alert("No history to export.");
        return;
    }

    const jsPdfNamespace = window.jspdf || window.jsPDF || null;
    const jsPDF = jsPdfNamespace && jsPdfNamespace.jsPDF ? jsPdfNamespace.jsPDF : jsPdfNamespace;

    if (!jsPDF) {
        window.print();
        return;
    }

    const doc = new jsPDF();
    doc.text('CampusShield AI - Analysis History', 10, 10);

    let y = 20;
    history.forEach((item, i) => {
        if (y > 270) {
            doc.addPage();
            y = 20;
        }
        const text = `${i + 1}. [${item.prediction}] ${item.text.substring(0, 60)}... (${new Date(item.timestamp).toLocaleDateString()})`;
        doc.text(text, 10, y);
        y += 10;
    });

    doc.save('analysis-history.pdf');
}
