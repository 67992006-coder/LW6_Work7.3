# AI Avatar Dance Workout

**Work 7 · AI (Avatar dance workout)**  
**Student:** EE06 Pancheewa Maikun  
**Course:** LW6

---

## Project Overview

This project is a real-time **AI Avatar Dance Workout** web application.  
It uses the webcam + MediaPipe Pose to detect body movements and maps them to a cute tabby cat avatar that dances along with the user.

### Features (ตามโจทย์)

| Requirement              | Implementation                          |
|--------------------------|-----------------------------------------|
| 1. Avatar (Cartoon / Human-like) | Realistic-style tabby cat avatar (photo-based) |
| 2. Camera                | Webcam access via MediaPipe Camera Utils |
| 3. Motion detection      | MediaPipe Pose (33 landmarks)           |
| 4. Timer                 | Live workout timer (mm:ss)              |
| 5. Real time + Video clip| Real-time pose mapping + MediaRecorder  |

### Additional
- Side-by-side view: Camera (with skeleton) + Avatar
- Avatar scales, bounces and tilts according to user pose
- Record the avatar dance as `.webm` video clip
- Responsive design (works on desktop & mobile)

---

## How to Run

See **[INSTALL.md](INSTALL.md)** for detailed installation steps.

**Quick start (recommended):**

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/avatar-dance-workout.git
cd avatar-dance-workout

# Use any static server (example with Python)
python -m http.server 8080
```

Then open: [http://localhost:8080](http://localhost:8080)

> **Important:** Camera requires HTTPS or `localhost`. Do not open the HTML file directly (`file://`).

---

## Tech Stack

- HTML5 + CSS3 + Vanilla JavaScript
- [MediaPipe Pose](https://google.github.io/mediapipe/solutions/pose.html) (via CDN)
- MediaRecorder API (for video clip)
- Canvas API (drawing pose + avatar)

---

## Project Structure

```
avatar-dance-workout/
├── index.html          # Main page
├── css/
│   └── style.css       # Styles
├── js/
│   └── app.js          # Main logic (Pose + Avatar + Timer + Record)
├── assets/
│   └── avatar-cat.jpg  # Cat avatar image
├── README.md
└── INSTALL.md
```

---

## How it Works

1. User clicks **Start Camera** → browser asks for camera permission
2. MediaPipe Pose detects body landmarks in real-time
3. Skeleton is drawn on the camera feed
4. The cat avatar is positioned, scaled and slightly animated based on the detected pose
5. Timer counts workout time
6. User can **Start Recording** → records the avatar canvas → Download as video clip

---

## Screenshots / Demo

(Add your screenshots here after testing)

---

## Author

**EE06 Pancheewa Maikun**  
Work 7 - AI Avatar Dance Workout  
December 2026
