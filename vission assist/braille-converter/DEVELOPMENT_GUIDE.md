# Development & Deployment Guide

## Project Overview

Braille Converter is a progressive web application (PWA) that converts text, voice, and scanned documents to Braille. It runs entirely on the client-side with no server dependencies.

## Project Structure

```
braille-converter/
├── index.html                    # Home page
├── admin.html                    # Admin panel
├── QUICK_START.html              # Quick start guide
├── README.md                     # Main documentation
├── LOCAL_SERVER_SETUP.md         # Server setup guide
├── FAQ_TROUBLESHOOTING.md        # FAQ and troubleshooting
├── DEVELOPMENT_GUIDE.md          # This file
├── package.json                  # Node.js dependencies
│
├── css/
│   └── styles.css                # Main stylesheet
│
├── js/
│   ├── braille.js                # Braille conversion engine
│   ├── script.js                 # Home page functionality
│   ├── admin.js                  # Admin panel functionality
│   └── config.js                 # Configuration settings
│
└── assets/                       # Images and resources
```

## Development Setup

### Prerequisites
- Node.js (optional, for development server)
- Modern web browser (Chrome, Firefox, Safari, or Edge)
- Text editor (VS Code recommended)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/braille-converter.git
cd braille-converter

# Optional: Install dependencies for development
npm install

# Start local development server
npm start
# or
python -m http.server 8000
```

Then open: http://localhost:8000

## Code Architecture

### Core Modules

#### 1. **braille.js** - Braille Conversion Engine
Responsible for converting text to Braille.

```javascript
class BrailleConverter {
    convertToBlaille(text, language, grade)
    convertEnglishToBlaille(text, grade)
    convertHindiToBlaille(text)
    // ... utility methods
}
```

#### 2. **script.js** - Home Page Controller
Handles user interactions on the home page:
- Tab switching
- Text conversion
- Voice recognition
- File upload handling

#### 3. **admin.js** - Admin Controller
Manages admin panel functionality:
- Authentication
- Settings management
- Statistics tracking
- Custom mappings

#### 4. **config.js** - Configuration
Centralized configuration for:
- App settings
- Feature flags
- Storage keys
- Admin settings

## Key Features

### 1. Text to Braille Conversion

**Location**: `js/braille.js`

Currently supports:
- English (Grade 1, 2, 3)
- Hindi (Grade 1)

**Extending to new language**:
```javascript
this.spanishGrade1Map = {
    'a': '⠁',
    'b': '⠃',
    // ... rest of mappings
}

convertToBlaille(text, language, grade) {
    if (language === 'spanish') {
        return this.convertSpanishToBlaille(text);
    }
}
```

### 2. Voice Recognition

**Location**: `js/script.js` - `initSpeechRecognition()`

Uses the Web Speech API:
- Real-time transcription
- Multiple languages
- Confidence levels
- Timeout handling

### 3. Document Scanning (OCR)

**Current**: Simulation only

**For real implementation**, integrate Tesseract.js:

```bash
npm install tesseract.js
```

**Example integration**:
```javascript
const Tesseract = require('tesseract.js');

async function performOCR(imageElement) {
    const { data: { text } } = await Tesseract.recognize(
        imageElement.src,
        'eng+hin'
    );
    return text;
}
```

### 4. Admin Panel

**Features**:
- Secure login (session-based)
- Settings management
- Statistics tracking
- Custom mappings
- Configuration export/import

**Change default password** in `admin.js`:
```javascript
const ADMIN_PASSWORD = 'your_secure_password';
```

## API Reference

### BrailleConverter Class

#### Methods

```javascript
// Convert text to Braille
convertToBlaille(text, language = 'english', grade = 2)

// Save/Load Settings
saveSettings()
loadSettings()

// Statistics
incrementConversion(type)
getStatistics()
clearStatistics()
```

#### Properties

```javascript
converter.settings = {
    grade: 2,
    includePunctuation: true,
    showCapitals: true,
    language: 'english',
    confidence: 0.5,
    voiceTimeout: 10
}

converter.statistics = {
    totalConversions: 0,
    textConversions: 0,
    voiceConversions: 0,
    scanConversions: 0
}
```

## Extending the Application

### Adding a New Language

1. **Create character mapping** in `braille.js`:
```javascript
this.spanishGrade1Map = {
    'á': '⠁', 'é': '⠑', // ... etc
};
```

2. **Add conversion function**:
```javascript
convertSpanishToBlaille(text) {
    let result = '';
    for (let char of text) {
        if (char in this.spanishGrade1Map) {
            result += this.spanishGrade1Map[char];
        }
    }
    return result;
}
```

3. **Update UI** in `index.html`:
```html
<select id="textLanguage">
    <option value="english">English</option>
    <option value="hindi">Hindi</option>
    <option value="spanish">Spanish</option>
</select>
```

### Adding OCR Support

Install Tesseract.js:
```bash
npm install tesseract.js
```

Update `script.js`:
```javascript
const Tesseract = require('tesseract.js');

async function handleFileUpload(event) {
    const file = event.target.files[0];
    const worker = await Tesseract.createWorker();
    const { data: { text } } = await worker.recognize(file);
    // Convert to Braille
}
```

### Adding Real-time Sync

Integrate with a backend:
```javascript
// Upload conversions to server
async function syncConversions() {
    const stats = converter.getStatistics();
    await fetch('/api/sync', {
        method: 'POST',
        body: JSON.stringify(stats)
    });
}
```

## Performance Optimization

### 1. Code Splitting
```javascript
// Load admin functionality only on admin page
if (document.body.contains(document.getElementById('adminDashboard'))) {
    import('./admin.js');
}
```

### 2. Caching
```javascript
// Cache Braille mappings
const mappingCache = new Map();

function getMappingCached(char) {
    if (!mappingCache.has(char)) {
        mappingCache.set(char, convertChar(char));
    }
    return mappingCache.get(char);
}
```

### 3. Web Workers
For CPU-intensive operations:
```javascript
// worker.js
self.onmessage = function(e) {
    const result = convertToBlaille(e.data);
    self.postMessage(result);
}

// main.js
const worker = new Worker('worker.js');
worker.postMessage(text);
worker.onmessage = function(e) {
    displayBraille(e.data);
}
```

## Testing

### Unit Tests with Jest

```bash
npm install --save-dev jest
```

Create `braille.test.js`:
```javascript
const { BrailleConverter } = require('./js/braille.js');

test('converts "hello" to braille', () => {
    const converter = new BrailleConverter();
    const result = converter.convertToBlaille('hello', 'english', 1);
    expect(result).toBeDefined();
});
```

## Deployment

### Option 1: Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Option 2: GitHub Pages
1. Push to GitHub repository
2. Enable GitHub Pages in settings
3. Choose `main` branch as source

### Option 3: Vercel
```bash
npm install -g vercel
vercel --prod
```

### Option 4: Firebase Hosting
```bash
npm install -g firebase-tools
firebase deploy
```

## Security Considerations

### 1. Admin Authentication
- Currently session-based (not production-ready)
- For production, implement JWT-based authentication

### 2. Input Validation
```javascript
function sanitizeInput(input) {
    return DOMPurify.sanitize(input);
}
```

### 3. HTTPS
- Always use HTTPS for production
- Enable secure cookies

### 4. Content Security Policy
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; script-src 'self' 'unsafe-inline'">
```

## Browser Compatibility

### Supported Features by Browser

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Text Input | ✅ | ✅ | ✅ | ✅ |
| Voice | ✅ | ❌ | ⚠️ | ✅ |
| File Upload | ✅ | ✅ | ✅ | ✅ |
| localStorage | ✅ | ✅ | ✅ | ✅ |
| Service Worker | ✅ | ✅ | ✅ | ✅ |

## Planned Enhancements

### Phase 2
- [ ] Tesseract.js integration for real OCR
- [ ] Support for 5+ more languages
- [ ] Braille to text conversion
- [ ] Text-to-speech for Braille

### Phase 3
- [ ] User accounts & cloud sync
- [ ] Mobile app (React Native)
- [ ] Offline support (PWA)
- [ ] API for third-party integration

### Phase 4
- [ ] Machine learning for better recognition
- [ ] Real-time collaboration
- [ ] Braille printer integration
- [ ] Advanced statistics & analytics

## Troubleshooting Development

### Issue: Changes not reflecting
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R)
- Close and reopen browser

### Issue: localStorage not working
- Check if running on localhost or HTTPS
- Verify localStorage is enabled
- Try private/incognito mode

### Issue: Voice recognition not working
- Check browser console for errors
- Ensure microphone permissions are granted
- Try Chrome/Edge instead of Firefox

## Contributing

Want to contribute?

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - See LICENSE file for details

## Support

- GitHub Issues: Report bugs and request features
- Discussions: Ask questions and share ideas
- Email: your-email@example.com

---

**Last Updated**: March 17, 2026  
**Version**: 1.0  
**Maintainer**: Your Name
