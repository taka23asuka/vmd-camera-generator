# VMD Camera Generator

[📖 日本語版 (Japanese)](./README.md) | [📖 中文版 (Chinese)](./README_zh.md)

A web application that analyzes audio beat and waveform energy to automatically generate camera motion (`.vmd`) for MikuMikuDance (MMD) directly in your browser.  
Optimized primarily for **vertical short-form videos (9:16 portrait)** and **dance music videos** with dynamic, cinematic camerawork.

🔗 **Web App:** [https://taka23asuka.github.io/vmd-camera-generator/](https://taka23asuka.github.io/vmd-camera-generator/)  
🔗 **Mirror (Vercel):** [https://vmd-camera-generator.vercel.app](https://vmd-camera-generator.vercel.app)

> 🔒 **100% Client-Side Processing (Privacy & Terms Compliant)**  
> Uploaded audio, dance motions (`.vmd`), and models (`.pmx / .pmd`) are **never uploaded to any external server**. All processing runs entirely inside your browser's local memory.

---

## 🌟 Key Features

### 1. Studio-Style All-in-One Workspace (Studio UI)
- **Fixed Header:** Always displays project title, version info, save/load, reset, and language switch (`JA | EN`).
- **Large 3D Preview Monitor:** Real-time Three.js cyber stick-figure preview on the left. Toggle between "Generated Camera View" and "Director's Camera View" with a single click.
- **Bottom Docked Timeline:** Fully featured media player (Play/Pause, Seek, 1-Frame Step, Time & Frame display) with a waveform visualizer and cut editing card deck.

### 2. Beat-Synced Dynamic Camerawork (10 Core Patterns)
Analyzes audio energy (chorus/climax vs. calm intro) and rhythm to dynamically select the best camera framing via weighted randomization:
- **Wide:** Full-body framing capturing the complete dance routine and floor effects.
- **Close-up:** Face-tracking eyecatcher (guaranteed on the first cut).
- **High-angle:** Dynamic, three-dimensional shot looking down from above.
- **Low-angle:** Dramatic upward perspective shooting from floor level.
- **Orbit:** Smooth circular sweeping shot rotating around the character's upper body.
- **Dolly:** Straight tracking shot moving toward or away from the face while maintaining center focus.
- **Dutch-angle:** Tilted diagonal shot adding speed, tension, and emotional impact.
- **Tilt-up:** Vertical sweep rising from the feet and footsteps up to the facial expression.
- **Snap-dolly:** Instant 0.1-second rapid zoom-in attack shot synced with heavy beats.
- **Slide:** Smooth tracking shot entering from off-screen and sliding past the dancer.
- **Footwork:** Close low-angle shot focusing on dance steps and shoe details.
- **Tilt-down:** Vertical sweep smoothly moving down from facial closeup to feet.

- **Camera Intensity (Scale) Slider:** Easily adjust camerawork amplitude from 30% (subtle/ballad) up to 200% (intense/EDM).

### 3. Timeline Editing & One-Click Jump (with Undo / Redo)
- **One-Click Jump:** Click any cut card or timeline marker to instantly jump the preview to that exact cut.
- **Cut Split (✂):** Split cuts into two at the current playback frame to insert a new angle.
- **Cut Merge & Delete (🗑):** Delete unwanted cuts and seamlessly merge them into the previous cut.
- **Pattern Manual Override & Lock (🔒):** Change patterns per cut using dropdowns. Lock your favorite cuts so they remain untouched even when rerolling/regenerating.
- **Undo / Redo:** Full history tracking supported via `Ctrl + Z` (Undo) and `Ctrl + Y` (Redo).

### 4. Front-Fixed Mode (For Motion Distribution & Preview)
- A dedicated mode that disables cut-switching and keeps the camera fixed in front of the model, smoothly tracking horizontal movement (combining "Center", "Mother", and "Groove" bones with fixed camera height).

### 5. Automatic Eye-Height Detection with MMD Models (.pmx / .pmd)
- Simply drop a `.pmx` or `.pmd` model file to automatically extract the eye height from the "Eyes" or "Head" bone coordinates.
- The 3D stick-figure in the preview automatically scales to the model's actual height, ensuring your camera framing matches the model perfectly.

---

## 🛠 Tech Stack & Architecture

- **Frontend:** React 18, TypeScript
- **Bundler / Build:** Vite
- **3D Graphics:** Three.js
- **Styling:** Tailwind CSS
- **Design Pattern:** Strategy Pattern (each camera pattern is fully encapsulated in `src/lib/strategies/`)
- **Audio Analysis:** Web Audio API (RMS Energy Analysis / Adaptive Peak Detection)
- **Binary Parsing:** DataView (Fast VMD Binary Parser & Serializer)
- **Internationalization (i18n):** `i18next`, `react-i18next`
- **Analytics:** Google Analytics 4 (GA4)

---

## 📜 License & Terms of Service

### 1. Source Code License
The source code of this repository is released under the [MIT License](./LICENSE).

### 2. Terms of Use for Generated Camera Motion (.vmd)
Camera motion files (`.vmd`) generated with this tool are subject to the following terms:

- **Commercial and Non-Commercial Use Allowed:**  
  Free to use for videos posted on YouTube, TikTok, bilibili, SNS, commercial PR, or monetized channels.
- **Modifications Allowed:**  
  You may freely modify and adjust the generated camera data inside MMD.
- **Redistribution & Bundling Allowed:**  
  You may bundle the camera motion with your dance motion distributions, or redistribute edited versions (credit required).
- **Credit Attribution is REQUIRED:**  
  When publishing videos or redistributing data that uses camera motions generated by this tool, you **must credit the tool name and creator** in the video description or credit roll:

  > **[Credit Example]**  
  > Camera: VMD Camera Generator by taka23  
  > カメラ：VMD Camera Generator (taka23)

### 3. Privacy & Client-Side Processing Guarantee
This application runs 100% locally in your web browser memory.
- Uploaded files (audio, VMD motions, PMX/PMD models) are **never sent to, stored on, or tracked by any external server**.

#### Disclaimer
The developer assumes no responsibility or liability for any damages or disputes (including copyright issues regarding uploaded audio or model data) arising from the use of this tool. Please abide by the respective terms of use for your assets.

---

## 🚀 Local Development Setup

```bash
# Install dependencies
npm install

# Start development server (localhost:5173)
npm run dev

# Production build
npm run build