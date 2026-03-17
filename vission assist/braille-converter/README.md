# 🔤 Braille Converter - Web Application

A comprehensive web-based Braille conversion tool that supports multiple input methods: text, voice (speech recognition), and document scanning with OCR.

## Features

### 🏠 Home Page
- **Text Input**: Convert typed text to Braille
- **Voice Input**: Convert spoken English or Hindi to Braille using Web Speech API
- **Scan/Upload**: Upload images and extract text, then convert to Braille
- Support for English and Hindi languages
- Multiple Braille grades (Grade 1, 2, 3)
- Copy to clipboard functionality
- Download Braille output as text file

### 👨‍💼 Admin Panel
- **Admin Login**: Secure access with password protection
- **Braille Settings**: 
  - Select Braille grade (1, 2, or 3)
  - Toggle punctuation and capital indicators
- **Language Management**: Enable/disable supported languages
- **Voice Recognition Settings**: Adjust confidence levels and timeouts
- **OCR Settings**: Configure OCR language preferences
- **Custom Mappings**: Create and edit custom character-to-Braille mappings
- **Statistics**: Track conversions by type (text, voice, scan)
- **Export/Import**: Download statistics and configuration

## Project Structure

```
braille-converter/
├── index.html          # Home page
├── admin.html          # Admin panel
├── css/
│   └── styles.css      # Main stylesheet
├── js/
│   ├── braille.js      # Braille conversion engine
│   ├── script.js       # Home page functionality
│   └── admin.js        # Admin panel functionality
├── assets/             # Images and resources (optional)
└── README.md           # This file
```

## Getting Started

### Prerequisites
- Modern web browser with support for:
  - Web Speech API (for voice input)
  - localStorage (for settings and statistics)
  - FileReader API (for image uploads)

### Installation

1. Clone or download the project
2. Open `index.html` in your web browser
3. No server setup required - runs entirely on the client!

### Usage

#### Text Conversion
1. Navigate to the "Home" page
2. Click on the "📝 Text Input" tab
3. Enter text in English or Hindi
4. Select the language
5. Click "Convert to Braille"
6. View, copy, or download the Braille output

#### Voice Conversion
1. Click on the "🎤 Voice Input" tab
2. Select the language (English or Hindi)
3. Click "🎤 Start Listening"
4. Speak clearly into your microphone
5. Click "⏹️ Stop Listening" to finish
6. The Braille output will appear automatically

#### Scan/Upload Documents
1. Click on the "📸 Scan/Upload" tab
2. Click "Choose File" to select an image
3. The text will be extracted (OCR)
4. Converted to Braille automatically
5. Copy or download the result

### Admin Panel

**Login**: Click "Admin" in the navigation menu
- **Default Password**: `admin123` (Change this in production!)

**Features**:
- Adjust Braille conversion settings
- Create custom character mappings
- Monitor conversion statistics
- Enable/disable languages
- Configure voice recognition parameters

## Braille Support

### Supported Languages
- English (with Grade 1, 2, 3 support)
- Hindi (with Grade 1 support)

### Braille Grades
- **Grade 1**: Letter-by-letter translation
- **Grade 2**: Includes common contractions
- **Grade 3**: Advanced contractions (available for selection)

## Technical Details

### Braille Conversion
- Uses Unicode Braille characters (U+2800 to U+28FF)
- Grade 2 includes 50+ common English contractions
- Supports both uppercase and lowercase with capital indicators

### Voice Recognition
- Uses the Web Speech API
- Supports multiple languages
- Real-time transcript display
- Confidence threshold configuration

### Storage
- Settings stored in localStorage
- Statistics tracked locally
- Custom mappings saved persistently

## Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Text Input | ✅ | ✅ | ✅ | ✅ |
| Voice Input | ✅ | ❌ | ⚠️ | ✅ |
| File Upload | ✅ | ✅ | ✅ | ✅ |
| localStorage | ✅ | ✅ | ✅ | ✅ |

## Limitations & Future Enhancements

### Current Limitations
- Voice input may not work in all browsers (Firefox doesn't support Web Speech API)
- OCR simulation - real OCR would require Tesseract.js or server-side processing
- Limited to client-side processing
- No cloud sync capability

### Planned Enhancements
- Integrate Tesseract.js for actual OCR capability
- Add back button for text-to-speech (hear Braille read aloud)
- Support for more languages (Spanish, French, German)
- Offline support with Service Workers
- User accounts and cloud sync
- Mobile app version
- Braille printer integration

## Security Notes

⚠️ **Important**: 
- The admin password is hardcoded in the client-side code
- For production, implement proper backend authentication
- Never store sensitive data in localStorage without encryption
- Validate and sanitize all user inputs

## API Reference

### BrailleConverter Class

```javascript
// Create instance
const converter = new BrailleConverter();

// Convert text
converter.convertToBlaille(text, language, grade);

// Settings
converter.settings.grade = 2;
converter.settings.includePunctuation = true;
converter.saveSettings();

// Statistics
converter.incrementConversion('textConversions');
const stats = converter.getStatistics();
converter.clearStatistics();
```

## Credits

- Braille Unicode characters: Unicode Consortium
- Voice API: Web Speech API (W3C)
- Icons and design inspiration: Material Design

## License

MIT License - Feel free to use and modify for your projects!

## Support & Feedback

For issues, suggestions, or feedback, please create an issue or contact the development team.

---

**Version**: 1.0  
**Last Updated**: March 17, 2026  
Made with ❤️ for accessibility
