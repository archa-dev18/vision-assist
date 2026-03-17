# FAQ & Troubleshooting Guide

## Frequently Asked Questions

### General Questions

**Q: Do I need an internet connection to use this?**
A: No! The Braille Converter works entirely offline. However, for better experience with voice input, you may benefit from having internet for speech recognition services in some browsers.

**Q: Is my data safe?**
A: Yes! All your data is stored locally in your browser's localStorage. Nothing is sent to any server. Your privacy is protected.

**Q: Can I share the tool with others?**
A: Yes! You can share the entire folder with others. They can open it directly without any installation.

**Q: What's the password for the admin panel?**
A: Default password is `admin123`. You should change this in the `admin.js` file if you're planning to deploy publicly.

### Features

**Q: Why doesn't voice input work in Firefox?**
A: The Web Speech API (used for voice recognition) is not supported by Firefox in its standard form. Firefox users can still use text and scan features, or use Chrome/Edge/Safari for voice input.

**Q: Can I add custom Braille mappings?**
A: Yes! Go to the Admin Panel → Custom Mappings to add your own character-to-Braille conversions.

**Q: What languages are supported?**
A: Currently English and Hindi. You can add more languages by modifying the `braille.js` file.

**Q: What are the different Braille grades?**
A: 
- **Grade 1**: Letter-by-letter translation
- **Grade 2**: Includes common contractions (e.g., "the" becomes a single character)
- **Grade 3**: Advanced contractions (for experienced readers)

### Usage Issues

**Q: The voice input button is not working**
A: Try these solutions:
1. Make sure you allow microphone access when prompted
2. Check if your browser is Chrome, Edge, or Safari
3. Try refreshing the page
4. Check the browser console (F12) for errors

**Q: I can't upload image files**
A: Make sure you:
1. Are running the app through a server (not directly from file://)
2. Have selected a valid image file
3. Check file size (limit is ~5MB)

**Q: The Braille output looks strange**
A: This can happen if:
1. Your browser doesn't support Unicode Braille characters
2. Your font doesn't include Braille symbols (try using a different font)
3. The text might contain unsupported characters

**Q: Settings are not being saved**
A: Check if:
1. Your browser allows localStorage
2. You're not using private/incognito mode
3. You clicked "Save" in admin settings

### Performance

**Q: The app is running slowly**
A: Try:
1. Closing other browser tabs
2. Clearing browser cache
3. Using a different browser
4. Restarting your browser

**Q: Why is voice input slow to respond?**
A: This can be due to:
1. Microphone processing delay
2. Browser processing speed
3. System resources
4. Language complexity

## Troubleshooting Guide

### Problem: "Speech Recognition not supported"

**Solution:**
```
- Use Chrome, Edge, or Safari browsers
- Ensure JavaScript is enabled
- Allow microphone permissions when prompted
- Check console (F12) for detailed errors
```

### Problem: Some characters don't convert to Braille

**Solution:**
- Check if the character is in the mapping table in `braille.js`
- Add custom mappings in the Admin Panel
- Some symbols may not have standard Braille equivalents

### Problem: Can't login to Admin Panel

**Solution:**
1. Default password is `admin123`
2. Check if localStorage is enabled
3. Clear browser cookies and cache
4. Try a different browser

### Problem: Settings keep resetting

**Solution:**
1. Make sure you're not in incognito/private mode
2. Check if your browser allows localStorage
3. Look for browser extensions that clear data
4. Try a different browser

### Problem: File upload shows no preview

**Solution:**
1. Ensure you're using a server (not file:// protocol)
2. Check if the image format is supported
3. Try a different image file
4. Check browser console for errors

### Problem: Braille output won't copy

**Solution:**
1. Try the fallback copy button
2. Manually select and copy the text
3. Check browser console for errors
4. Try a different browser

## Browser Console Errors

### How to Access Browser Console
- **Chrome/Edge**: Press `F12` or `Ctrl+Shift+I`
- **Safari**: Enable Developer Menu first, then `Cmd+Option+I`
- **Firefox**: Press `F12`

### Common Error Messages

**"SpeechRecognition is not defined"**
- Your browser doesn't support Web Speech API
- Use Chrome, Edge, or Safari

**"NotAllowedError: Permission denied"**
- Microphone access is blocked
- Allow microphone access in browser settings

**"QuotaExceededError"**
- localStorage is full
- Clear browser data or use a different browser

**"TypeError: Cannot read property 'value' of null"**
- JavaScript error (refresh page)
- Check if all files are loaded correctly

## Performance Tips

1. **Optimize for speed:**
   - Close unnecessary browser tabs
   - Disable browser extensions
   - Use a modern browser (Chrome/Edge)

2. **Improve voice recognition:**
   - Use a good quality microphone
   - Reduce background noise
   - Speak clearly and naturally
   - Set appropriate timeout in admin settings

3. **Better OCR results:**
   - Use clear, high-contrast images
   - Ensure text is at least 12pt size
   - Upload images in supported formats (JPG, PNG)

## Advanced Configuration

### Changing Admin Password
Edit `admin.js` (line with `ADMIN_PASSWORD`):
```javascript
const ADMIN_PASSWORD = 'your_new_password';
```

### Adjusting Braille Grade Default
Edit `braille.js` in the `BrailleConverter` constructor:
```javascript
this.settings = {
    grade: 2, // Change this number (1, 2, or 3)
    // ...
}
```

### Adding New Language
1. Add character mappings in `braille.js`
2. Update language selectors in HTML files
3. Update admin panel language options

### Increasing File Upload Size
Edit `script.js`:
```javascript
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
```

## Getting Help

1. **Check the README.md** - Comprehensive documentation
2. **Review the Quick Start** - Open `QUICK_START.html`
3. **Check browser console** - F12 for error messages
4. **Try a different browser** - Some features vary by browser
5. **Clear browser data** - Sometimes fixes permissions issues

## Reporting Issues

When reporting issues, please include:
1. Browser name and version
2. Operating system
3. Steps to reproduce the problem
4. Any error messages from console (F12)
5. Screenshot if applicable

## Feature Requests

Would you like to see a feature? Please consider:
1. Check if it's listed under "Planned Enhancements" in README
2. It should enhance accessibility
3. It should work in offline mode
4. Privacy should be protected

---

## Quick Links

- [README.md](README.md) - Full documentation
- [QUICK_START.html](QUICK_START.html) - Getting started guide
- [LOCAL_SERVER_SETUP.md](LOCAL_SERVER_SETUP.md) - Server setup instructions

---

**Last Updated**: March 17, 2026  
**Version**: 1.0
