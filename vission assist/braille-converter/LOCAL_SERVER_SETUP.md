# Local Server Setup Guide

This guide explains how to run the Braille Converter application on a local web server.

## Option 1: Using Python (Recommended for simplicity)

### Python 3.x
```bash
cd braille-converter
python -m http.server 8000
```

Then open: http://localhost:8000

### Python 2.x
```bash
cd braille-converter
python -m SimpleHTTPServer 8000
```

Then open: http://localhost:8000

## Option 2: Using Node.js with http-server

### Install http-server
```bash
npm install -g http-server
```

### Run the server
```bash
cd braille-converter
http-server -p 8000
```

Then open: http://localhost:8000

## Option 3: Using Node.js with Express

### Create a simple server file (optional)

Create a file named `server.js`:

```javascript
const express = require('express');
const path = require('path');
const app = express();

// Serve static files from the current directory
app.use(express.static(__dirname));

// Handle root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
```

### Install and run
```bash
npm init -y
npm install express
node server.js
```

## Option 4: Using Live Server (VS Code Extension)

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Your default browser will open automatically

## Option 5: Direct Browser Access

**No server needed!** Simply:
1. Open the file manager
2. Navigate to the `braille-converter` folder
3. Double-click `index.html`
4. Your browser will open the application

_Note: Some features like voice recognition may have restrictions when opening from `file://` protocol on some browsers._

## Troubleshooting

### "CORS" Error
- Use a local server (not file:// protocol)
- See options above

### Voice Recognition Not Working
- Ensure you're using HTTPS or localhost
- Some browsers may require HTTPS for security reasons
- Check browser console for specific errors

### File Upload Not Working
- Use a local server
- Check browser permissions for file access

## Recommended for Development

```bash
# Using Python (simplest)
python -m http.server 8000

# Using Node.js (more control)
npx http-server -p 8000
```

## For Production Deployment

Consider using:
- **Netlify**: Free hosting, drag-and-drop deployment
- **Vercel**: Optimized for static sites
- **GitHub Pages**: Free hosting via GitHub
- **Firebase Hosting**: Google's hosting platform
- **AWS S3 + CloudFront**: Scalable solution

### Example Netlify Deployment
```bash
npm install -g netlify-cli
netlify deploy --prod --dir .
```

---

Once the server is running, open your browser and navigate to the address shown (usually http://localhost:8000).
