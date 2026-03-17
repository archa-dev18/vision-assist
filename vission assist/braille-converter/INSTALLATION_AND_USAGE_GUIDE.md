# Complete Installation & Usage Guide

## Table of Contents
1. [System Requirements](#system-requirements)
2. [Installation Methods](#installation-methods)
3. [Getting Started](#getting-started)
4. [Using Each Feature](#using-each-feature)
5. [Admin Panel Guide](#admin-panel-guide)
6. [Advanced Usage](#advanced-usage)

---

## System Requirements

### Minimum Requirements
- **OS**: Windows, macOS, Linux
- **Browser**: Chrome, Firefox, Safari, or Edge (modern versions)
- **RAM**: 512MB
- **Storage**: 50MB for project files
- **Internet**: Not required (offline capable)
- **Microphone**: Required only for voice input

### Recommended Setup
- **OS**: Windows 10+, macOS 10.15+, Ubuntu 20.04+
- **Browser**: Chrome 90+ or Edge 90+
- **RAM**: 2GB+
- **Storage**: 100MB+ available
- **Microphone**: USB microphone for better voice recognition

### Browser Support Details
```
Chrome/Edge     : Full support, all features work
Safari          : Full support except some voice features
Firefox         : Text and scan work, voice not supported
Mobile browsers : Responsive design, limited voice support
```

---

## Installation Methods

### Method 1: Direct File Access (Simplest)
**No installation needed!**

1. **Extract the project**
   - Download the `braille-converter` folder
   - Extract to your desired location (Desktop, Documents, etc.)

2. **Open the application**
   - Navigate to the folder
   - Double-click `index.html`
   - Your browser will open automatically

3. **Done!** Start using the app

**Pros**: 
- No setup required
- Works immediately
- No server needed

**Cons**:
- Some browser restrictions on file:// protocol
- Voice recognition may not work

---

### Method 2: Local HTTP Server (Recommended)

#### Using Python (Built-in on most systems)

**Windows:**
```powershell
# Navigate to project folder
cd "path\to\braille-converter"

# Python 3.x
python -m http.server 8000

# OR Python 2.x
python -m SimpleHTTPServer 8000

# Then open: http://localhost:8000
```

**macOS/Linux:**
```bash
cd /path/to/braille-converter

# Python 3.x
python3 -m http.server 8000

# OR Python 2.x
python -m SimpleHTTPServer 8000

# Then open: http://localhost:8000
```

#### Using Node.js

**Install Node.js** (if not already installed):
- Visit: https://nodejs.org
- Download and install LTS version

**Then run:**
```bash
# Navigate to project
cd braille-converter

# Option A: Using npx (no installation)
npx http-server -p 8000

# Option B: Install globally
npm install -g http-server
http-server -p 8000
```

#### Using Live Server (VS Code)

1. **Install Live Server extension** in VS Code
2. **Right-click on index.html**
3. **Select "Open with Live Server"**
4. Browser opens automatically

---

### Method 3: Online Deployment

#### Deploy to Netlify (Easiest)

1. **Create Netlify account**
   - Visit: https://netlify.com
   - Sign up (free)

2. **Drag and drop deployment**
   - Go to: https://app.netlify.com/drop
   - Drag the `braille-converter` folder
   - Done! Get a shareable link

3. **Custom domain**
   - Upgrade account to add custom domain

#### Deploy to GitHub Pages

1. **Create GitHub repository**
   - Sign up at https://github.com
   - Create new repository

2. **Upload files**
   ```bash
   git clone your-repo-url
   cd braille-converter
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

3. **Enable GitHub Pages**
   - Go to Settings → Pages
   - Source: main branch
   - Save

4. **Access at**: `username.github.io/braille-converter`

---

## Getting Started

### First Time Setup

1. **Open the application**
   - Click `QUICK_START.html` for orientation
   - Or go directly to `index.html`

2. **Understand the interface**
   - Navigation bar at top (Home | Admin)
   - Three input tabs (Text | Voice | Scan)
   - Output section below each tab

3. **Try a simple conversion**
   - Click "Text Input" tab
   - Type: "Hello"
   - Click "Convert to Braille"
   - See the Braille output

4. **Explore features**
   - Try each input method
   - Try different languages
   - Try different Braille grades

---

## Using Each Feature

### Feature 1: Text to Braille Conversion

#### Steps:
1. **Open home page** (`index.html`)
2. **Click "📝 Text Input" tab** (already selected by default)
3. **Enter text** in the text area
   ```
   Example: "Welcome to Braille Converter"
   ```
4. **Select language**
   - English (default)
   - Hindi

5. **Click "Convert to Braille"**
6. **View results** in the Braille output section

#### Options after conversion:
- **Copy**: Click "📋 Copy" to copy to clipboard
- **Download**: Click "⬇️ Download" to save as .txt file
- **Print**: Use browser's print function (Ctrl+P)

#### Tips:
- You can paste text from other applications
- Works with any Unicode characters
- Maximum text length: depends on browser memory

#### Example conversions:
```
Input:  "Hello"
Output: ⠓⠑⠇⠇⠕ (Grade 1)
        ⠓⠑⠇⠇⠕ (Grade 2 - same as Grade 1 has no contractions)

Input:  "The quick brown fox"
Output: ⠮ ⠟⠥⠎⠉⠅ ⠃⠗⠕⠺⠝ ⠋⠕⠭ (Grade 2 - uses "The" contraction)
```

---

### Feature 2: Voice to Braille Conversion

#### Prerequisites:
- **Browser**: Chrome, Edge, or Safari (Firefox doesn't support)
- **Microphone**: Connected and working
- **Permissions**: Allow microphone access when prompted

#### Steps:
1. **Click "🎤 Voice Input" tab**
2. **Select language**
   - English (en-US)
   - Hindi (hi-IN)

3. **Click "🎤 Start Listening"**
   - Button changes to red "Stop" button
   - Status shows "Listening..."
   - Indicator appears

4. **Speak clearly**
   - Wait for beep
   - Speak your text
   - Natural pace is fine
   - Background noise is okay (minimal)

5. **Click "⏹️ Stop Listening"**
   - Recognition processes your speech
   - Text appears in "Recognized Speech" area
   - Braille output appears automatically

6. **Review and use**
   - Copy result to clipboard
   - Download as file
   - Clear and try again

#### Voice Input Tips:
- **Clarity**: Speak clearly and steadily
- **Pace**: Normal speaking speed works best
- **Microphone**: Quality microphone gives better results
- **Background**: Quiet environment is optimal
- **Confidence**: Adjust in admin panel
- **Language**: Switch before starting to listen
- **Accents**: System learns your accent over time

#### Troubleshooting Voice:
```
Issue: "Speech Recognition not supported"
Solution: Use Chrome/Edge instead of Firefox

Issue: Microphone not recognized
Solution: Check OS permissions → Allow mic access

Issue: Poor recognition quality
Solution: Use better quality microphone, reduce background noise

Issue: Timeout error
Solution: Speak faster or increase timeout in admin settings
```

#### Example:
```
Spoken: "Hello, how are you?"
Recognized: "hello how are you"
Output: ⠓⠑⠇⠇⠕ ⠓⠕⠺ ⠜ ⠽⠕⠥
```

---

### Feature 3: Document Scanning/Upload

#### Steps:
1. **Click "📸 Scan/Upload" tab**
2. **Click "Choose File" button**
3. **Select image** from your computer
   - Formats: JPG, PNG, GIF, BMP
   - Max size: 5MB
   - Clear, high-contrast images work best

4. **Preview appears**
   - Image is displayed
   - Text extraction starts

5. **Review extracted text**
   - Text appears in "Extracted Text" area
   - May need manual correction
   - Can edit before conversion

6. **Automatic conversion**
   - Braille appears automatically
   - Or click convert button

7. **Use results**
   - Copy results
   - Download
   - Print

#### Image Requirements:
- **Resolution**: 150+ DPI recommended
- **Contrast**: High contrast (dark text on light)
- **Text size**: Minimum 12pt font
- **Angle**: Straight, not tilted
- **Distortion**: No severe distortion

#### Current Limitation:
- OCR simulation (shows placeholder text)
- **To enable real OCR**: Install Tesseract.js (see Development Guide)

#### Example Images:
```
✓ Good: Clear scanned document, black text, white background
✓ Good: Typed document, uniform font
✗ Bad: Handwritten text, unclear
✗ Bad: Tilted photo, low contrast
✗ Bad: Very small font
```

---

## Admin Panel Guide

### Accessing Admin Panel

#### Steps:
1. **Click "Admin" link** in navigation bar
2. **Enter password**
   - Default: `admin123`
   - Click "Login"

3. **Access admin dashboard**
   - Settings panel appears
   - Manage everything

4. **Logout when done**
   - Click "🚪 Logout"
   - Returns to login screen

### Admin Features

#### 1. Change Braille Grade
```
Location: Admin → Braille Translation Settings
Options: Grade 1, Grade 2, Grade 3
Default: Grade 2

Grade 1: Full expansion (letter per letter)
Grade 2: With common contractions
Grade 3: Maximum compression
```

#### 2. Toggle Punctuation
```
Checkbox: "Include Punctuation"
Effects: How punctuation marks convert to Braille
Examples:
  With:    "Hello!" → ⠓⠑⠇⠇⠕⠮
  Without: "Hello!" → ⠓⠑⠇⠇⠕
```

#### 3. Toggle Capital Indicators
```
Checkbox: "Show Capital Indicators"
Effects: Marks capital letters in Braille
Examples:
  With:    "HELLO" → ⠠⠠⠓⠉⠋⠇⠇⠓⠘
  Without: "HELLO" → ⠓⠑⠇⠇⠕
```

#### 4. Set Voice Recognition Threshold
```
Slider: Confidence Threshold (0.0 - 1.0)
Default: 0.5

Lower (0.1 - 0.3): Accept more results, less accurate
Medium (0.4 - 0.6): Balanced
Higher (0.7 - 1.0): Only very confident results
```

#### 5. Set Voice Timeout
```
Input: Voice Timeout (seconds)
Range: 5 - 60 seconds
Default: 10 seconds

Effect: How long the system listens before timing out
Lower: Force quick input
Higher: Allow longer speeches
```

#### 6. Manage Languages
```
Enable languages:
☑ English
☑ Hindi

Disabled languages don't appear in dropdowns
```

#### 7. Custom Mappings
```
Steps:
1. Click "Edit Custom Mappings"
2. Table shows existing mappings
3. Click "+ Add Mapping" for new entry
4. Enter character and Braille
5. Click "Save Mappings"

Example:
Character: Ç
Braille: ⠉⠘
```

#### 8. View Statistics
```
Displays:
┌─────────────────────────────────┐
│ Total Conversions: 150          │
│ Text Conversions: 80            │
│ Voice Conversions: 50           │
│ Scan Conversions: 20            │
└─────────────────────────────────┘

Actions:
- Export to file
- Clear all stats
- Refresh view
```

---

## Advanced Usage

### Using Custom Keyboard Combinations
- Text input: Paste with Ctrl+V
- Copy result: Ctrl+C or button
- Download: Check downloads folder

### Batch Conversions (Manual)
1. Open multiple browser tabs
2. Each tab converts independently
3. Results don't interfere

### Integration with Other Apps

#### Copy to Microsoft Word:
1. Convert text to Braille
2. Click "Copy"
3. Open Word
4. Paste (Ctrl+V)

#### Save to cloud:
1. Download as .txt
2. Upload to Google Drive, OneDrive, etc.

#### Share with others:
1. Download result
2. Email or share file
3. Others open in any text editor

### Creating Braille Documents

#### Method 1: Online editor
1. Convert all text sections separately
2. Copy each to a text editor
3. Arrange as needed
4. Save as document

#### Method 2: Direct print
1. Convert text
2. Print directly (Ctrl+P)
3. Print to Braille-capable printer

### Print Settings
```
Orientation: Portrait or Landscape
Paper: Use Braille paper for best results
Font: Ensure Braille Unicode characters display
Quality: High quality for clarity
```

---

## Settings Storage

### Where Are Settings Saved?
- **Location**: Browser's localStorage
- **Accessible from**: Same device, same browser
- **Cleared when**: Browser cache cleared
- **Backed up**: No automatic backup

### Backup Your Settings
1. **In Admin panel**, click "Export Settings"
2. **File saves** as JSON
3. **To restore**: Use "Import Settings" button

### Sync Settings Between Devices
```
Currently: Not automatic
Future: Cloud sync (planned for v2.0)
```

---

## Tips & Tricks

### Speed Up Conversion
- Use Grade 2 (faster than Grade 3)
- Enable contractions (shorter output)
- Disable punctuation (if not needed)

### Better Voice Recognition
- Use a professional USB microphone
- Clean your microphone regularly
- No background music/TV
- Speak at natural pace
- Clear microphone cache between sessions

### Organize Documents
- Name downloaded files clearly
- Use dates in filenames
- Create folder structure
- Keep original + Braille versions

### Print Best Quality
- Use premium paper
- Use high-quality printer
- Select "Best" quality setting
- Use Braille-specific paper if available

---

## Keyboard Shortcuts (Available Now)

```
Functionality           Shortcut
─────────────────────────────────
Copy to clipboard       Click button or Ctrl+C
Download file           Click button
Print                   Ctrl+P
Paste text             Ctrl+V / Cmd+V
```

---

## Getting Help

### Included Documentation
- **QUICK_START.html** - Quick overview
- **README.md** - Comprehensive guide
- **FAQ_TROUBLESHOOTING.md** - Common issues
- **FEATURES_DOCUMENTATION.md** - Feature details
- **DEVELOPMENT_GUIDE.md** - For developers

### Online Resources
- GitHub repository (for updates)
- Stack Overflow (for technical help)
- Browser developer console (for errors)

### Common Issues Resolution

```
Issue: App won't load
Fix: 
  1. Refresh page (F5)
  2. Clear cache (Ctrl+Shift+Delete)
  3. Try different browser

Issue: Settings lost
Fix:
  1. Don't use private mode
  2. Check browser localStorage settings
  3. Export settings regularly

Issue: Voice input incomplete
Fix:
  1. Increase timeout in admin
  2. Pause between sentences
  3. Reduce background noise
```

---

## Security & Privacy

### Your Data Safety
✅ No data leaves your browser
✅ No account needed
✅ No tracking
✅ No advertisements
✅ No cookies (unless set manually)

### If You Forget Admin Password
- Default is always: `admin123`
- To change: Edit `admin.js` file
- No recovery possible (browser-side only)

### Session Management
- Sessions last 30 minutes by default
- Logout when done for security
- Private browsing doesn't store data
- Clear cache to remove all local data

---

**Last Updated**: March 17, 2026  
**Version**: 1.0  
**For Support**: Check documentation files included
