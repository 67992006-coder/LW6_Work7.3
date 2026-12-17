# Installation Guide

## AI Avatar Dance Workout

**Work 7 · EE06 Pancheewa Maikun**

---

## Requirements

- Modern browser (Chrome / Edge / Firefox recommended)
- Webcam
- Internet connection (for MediaPipe CDN on first load)
- Python 3 **or** Node.js **or** any static file server (for local testing)

> Camera access only works on `localhost` or HTTPS.

---

## Method 1: Quick Start with Python (Recommended)

1. Clone or download this repository

```bash
git clone https://github.com/YOUR_USERNAME/avatar-dance-workout.git
cd avatar-dance-workout
```

2. Start a local server

```bash
# Python 3
python -m http.server 8080
```

3. Open browser and go to:

```
http://localhost:8080
```

4. Click **Start Camera** and allow camera permission.

---

## Method 2: Using Node.js (http-server)

```bash
# Install http-server globally (once)
npm install -g http-server

# Run
cd avatar-dance-workout
http-server -p 8080
```

Then open `http://localhost:8080`

---

## Method 3: VS Code Live Server

1. Open the folder in VS Code
2. Install extension **Live Server**
3. Right-click `index.html` → **Open with Live Server**

---

## Method 4: Deploy Online (Optional)

You can deploy free on:

- [GitHub Pages](https://pages.github.com/)
- [Netlify](https://www.netlify.com/)
- [Vercel](https://vercel.com/)

After deploy, open the HTTPS link and it will work with camera.

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Camera not opening | Make sure you are on `localhost` or HTTPS. Allow camera permission in browser. |
| Black screen | Check if another app is using the camera. Refresh the page. |
| Pose not detected | Stand fully in frame, good lighting, face the camera. |
| Recording not working | Use Chrome/Edge. Some browsers limit MediaRecorder. |
| CORS / CDN error | Check internet connection (MediaPipe loads from jsDelivr). |

---

## Browser Support

- ✅ Chrome / Edge (best)
- ✅ Firefox
- ⚠️ Safari (may have MediaRecorder limitations)

---

## Notes for Submission

- This project includes:
  - `README.md`
  - `INSTALL.md`
  - Working source code
  - Avatar image (`assets/avatar-cat.jpg`)

Replace `YOUR_USERNAME` in the clone command with your actual GitHub username before submitting the link.
