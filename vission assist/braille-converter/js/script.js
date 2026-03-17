// Main Script for Braille Converter Home Page

let recognition;
let isListening = false;

// Initialize Speech Recognition API
function initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert('Speech Recognition not supported in this browser!');
        return;
    }

    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = function () {
        isListening = true;
        document.getElementById('startBtn').style.display = 'none';
        document.getElementById('stopBtn').style.display = 'inline-block';
        updateVoiceStatus('Listening...', 'info');
    };

    recognition.onresult = function (event) {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;

            if (event.results[i].isFinal) {
                finalTranscript += transcript + ' ';
            } else {
                interimTranscript += transcript;
            }
        }

        const voiceText = document.getElementById('voiceText');
        voiceText.value += finalTranscript;
    };

    recognition.onerror = function (event) {
        updateVoiceStatus('Error: ' + event.error, 'error');
    };

    recognition.onend = function () {
        isListening = false;
        document.getElementById('startBtn').style.display = 'inline-block';
        document.getElementById('stopBtn').style.display = 'none';
        updateVoiceStatus('Listening stopped', 'success');
    };
}

// Switch between tabs
function switchTab(tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));

    // Deactivate all buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

// Convert text to Braille
function convertText() {
    const textInput = document.getElementById('textInput').value;
    const language = document.getElementById('textLanguage').value;
    const grade = converter.settings.grade;

    if (!textInput.trim()) {
        alert('Please enter some text!');
        return;
    }

    const braille = converter.convertToBlaille(textInput, language, grade);

    const resultSection = document.getElementById('textResult');
    const output = document.getElementById('brailleOutput');

    output.textContent = braille;
    resultSection.style.display = 'block';

    converter.incrementConversion('textConversions');

    // Save to history
    addToHistory(textInput, braille, language, 'text', grade);
}

// Handle file upload for scanning
function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        const img = document.getElementById('previewImage');
        img.src = e.target.result;

        const preview = document.getElementById('scanPreview');
        preview.style.display = 'block';

        // Simulate OCR - in real app, use Tesseract.js or similar
        simulateOCR(file);
    };
    reader.readAsDataURL(file);
}

// Convert scan text to Braille
function convertScanText() {
    const extractedText = document.getElementById('extractedText').value;
    const language = document.getElementById('scanLanguage').value;
    const grade = converter.settings.grade;

    if (!extractedText.trim()) {
        alert('Please upload and extract text first!');
        return;
    }

    const braille = converter.convertToBlaille(extractedText, language, grade);
    const resultSection = document.getElementById('scanResult');
    const output = document.getElementById('scanBrailleOutput');

    output.textContent = braille;
    resultSection.style.display = 'block';

    converter.incrementConversion('scanConversions');

    // Save to history
    addToHistory(extractedText, braille, language, 'scan', grade);
}

// Convert voice text to Braille
function convertVoiceText() {
    const voiceText = document.getElementById('voiceText').value;
    const language = document.getElementById('voiceLanguage').value === 'hi-IN' ? 'hindi' : 'english';
    const grade = converter.settings.grade;

    if (!voiceText.trim()) {
        alert('Please record some speech first!');
        return;
    }

    const braille = converter.convertToBlaille(voiceText, language, grade);
    const resultSection = document.getElementById('voiceResult');
    const output = document.getElementById('voiceBrailleOutput');

    output.textContent = braille;
    resultSection.style.display = 'block';

    converter.incrementConversion('voiceConversions');

    // Save to history
    addToHistory(voiceText, braille, language, 'voice', grade);
}
async function simulateOCR(file) {
    // Real OCR using Tesseract.js - extracts actual text from images
    const extractedTextArea = document.getElementById('extractedText');
    extractedTextArea.value = 'Extracting text... Please wait...';

    try {
        // Create Tesseract worker
        const worker = await Tesseract.createWorker();

        // Get the image element with the uploaded image
        const imgElement = document.getElementById('previewImage');

        // Perform OCR on the image element
        const result = await worker.recognize(imgElement);
        const extractedText = result.data.text;

        // Terminate the worker to free resources
        await worker.terminate();

        // Display extracted text
        if (extractedText && extractedText.trim()) {
            extractedTextArea.value = extractedText;
        } else {
            extractedTextArea.value = 'No text found in image. Please try another image with clearer text.';
        }
    } catch (error) {
        console.error('OCR Error:', error);
        extractedTextArea.value = 'Error extracting text: ' + error.message + '. Please try another image.';
    }
}

// Voice Input Functions
function startListening() {
    if (!recognition) {
        initSpeechRecognition();
    }

    const language = document.getElementById('voiceLanguage').value;
    recognition.lang = language;

    document.getElementById('voiceText').value = '';
    recognition.start();
}

function stopListening() {
    recognition.stop();

    // Auto-convert voice text to Braille
    setTimeout(() => {
        const voiceText = document.getElementById('voiceText').value;
        if (voiceText.trim()) {
            const language = document.getElementById('voiceLanguage').value === 'hi-IN' ? 'hindi' : 'english';
            const braille = converter.convertToBlaille(voiceText, language, converter.settings.grade);

            const resultSection = document.getElementById('voiceResult');
            const output = document.getElementById('voiceBrailleOutput');

            output.textContent = braille;
            resultSection.style.display = 'block';

            converter.incrementConversion('voiceConversions');
        }
    }, 500);
}

function clearVoiceInput() {
    document.getElementById('voiceText').value = '';
    document.getElementById('voiceStatus').textContent = '';
    document.getElementById('voiceResult').style.display = 'none';
}

// Update voice status message
function updateVoiceStatus(message, type = 'info') {
    const status = document.getElementById('voiceStatus');
    status.textContent = message;
    status.className = 'status-message ' + type;
}

// Copy to clipboard
function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    const text = element.textContent;

    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            alert('Copied to clipboard!');
        }).catch(() => {
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

// Fallback copy method
function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    alert('Copied to clipboard!');
}

// Download Braille as text file
function downloadBraille() {
    let brailleText = '';
    let filename = '';

    // Check which tab is active
    const activeTab = document.querySelector('.tab-content.active').id;

    if (activeTab === 'text') {
        brailleText = document.getElementById('brailleOutput').textContent;
        filename = 'braille_text.txt';
    } else if (activeTab === 'scan') {
        brailleText = document.getElementById('scanBrailleOutput').textContent;
        filename = 'braille_scan.txt';
    } else if (activeTab === 'voice') {
        brailleText = document.getElementById('voiceBrailleOutput').textContent;
        filename = 'braille_voice.txt';
    }

    if (!brailleText) {
        alert('No Braille text to download!');
        return;
    }

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(brailleText));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

// ===== HISTORY MANAGEMENT =====
let allHistory = [];

function loadHistory() {
    const saved = localStorage.getItem('visionassist_history');
    allHistory = saved ? JSON.parse(saved) : [];
}

function saveHistory() {
    localStorage.setItem('visionassist_history', JSON.stringify(allHistory));
}

function addToHistory(input, output, language, inputType, grade) {
    const entry = {
        id: Date.now(),
        input: input,
        output: output,
        language: language,
        inputType: inputType,
        grade: grade,
        timestamp: new Date().toLocaleString(),
        time: Date.now()
    };
    allHistory.unshift(entry);
    if (allHistory.length > 100) allHistory.pop(); // Keep only last 100
    saveHistory();
    console.log('✅ Added to history:', entry); // Debug log
}

// ===== END HISTORY MANAGEMENT =====

// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
    initSpeechRecognition();
    loadHistory(); // Load history on page init

    // Set initial grade from settings
    const gradeDisplay = document.getElementById('textLanguage');
    if (gradeDisplay) {
        // Load any saved preferences
    }
});
