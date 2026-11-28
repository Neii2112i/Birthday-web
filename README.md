# 🌸 Happy Birthday, Laurien Corrie Sahetapy

A romantic, mobile-first interactive birthday website crafted with love for **Laurien Corrie Sahetapy** by **Neii**.  
Built using pure HTML5, CSS3, and Vanilla JavaScript powered by **GSAP**, **ScrollTrigger**, and **Lenis Smooth Scroll**.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=240b14)
![GSAP](https://img.shields.io/badge/GSAP_3-88CE02?style=for-the-badge&logo=greensock&logoColor=white)

---

## ✨ Features & Interactive Flow

1. **🌸 Blooming Flower Loading Screen**  
   Custom SVG flower that blooms petal by petal with a smooth progress bar before entering the passcode gate.
2. **🔐 Secret Passcode Gate**  
   6-digit numeric PIN lock (`010126` by default) with an on-screen keypad, keyboard support, and shake feedback.
3. **🎁 Interactive Gift Box**  
   Tapping the gift box pops open the lid with a burst of flower particles, unlocks smooth scrolling, and starts the background music automatically.
4. **👑 Hero Section & Typewriter Message**  
   Staggered title animation with a looping typewriter love note and a floating flower-petals canvas in the background.
5. **💐 Digital Bouquet (`My First Gift`)**  
   5 clickable SVG flowers (*Rose, Sakura, Tulip, Sunflower, White Lily*) in a glass vase—each revealing a personal note when tapped.
6. **💌 A Letter For You**  
   Warm cream stationery letter card with floral corner ornaments and a highlighted `P.S.` box.
7. **📸 Our Photo Memories (6 Polaroid Gallery)**  
   6 tilted Polaroid photo cards with masking tape accents, scroll-triggered pop-in animations, and a full-screen lightbox viewer.
8. **✨ Our Journey Timeline**  
   Vertical story timeline with a glowing progress line that fills dynamically as you scroll.
9. **🎶 Special Playlist & Spinning Vinyl Player**  
   Interactive vinyl record & tonearm with 3 special songs (*Shape of My Heart*, *Angel Baby*, *My Love*), floating quick-mute button, and an automatic Web Audio API music-box fallback if MP3 files aren't placed yet.
10. **🫙 Jar of Notes (`Reasons I'm Grateful to Know You`)**  
    Tap or click **"Shake the Jar"** to shake the glass jar and draw a random note.
11. **🎂 Make a Wish & Shooting Stars Finale**  
    Interactive birthday cake modal where blowing out the 3 candles triggers rising candle smoke, floating wish sparks, and a starry night background with shooting stars (*bintang jatuh*).

---

## 📁 Project Structure

```text
├── index.html      # Main HTML structure & custom SVG illustrations
├── style.css       # Deep maroon/burgundy glassmorphism theme & responsive layout
├── script.js       # GSAP + ScrollTrigger animations, audio player & interactions
├── foto1.jpg       # Polaroid photo 1
├── foto2.jpg       # Polaroid photo 2
├── foto3.jpg       # Polaroid photo 3
├── foto4.jpg       # Polaroid photo 4
├── foto5.jpg       # Polaroid photo 5
├── foto6.jpg       # Polaroid photo 6
├── lagu1.mp3       # Song 1: Shape of My Heart - Backstreet Boys
├── lagu2.mp3       # Song 2: Angel Baby - Troye Sivan
└── lagu3.mp3       # Song 3: My Love - Westlife
```

> **Note:** If `foto1.jpg`–`foto6.jpg` or `lagu1.mp3`–`lagu3.mp3` are not yet added to the folder, the website automatically provides romantic SVG photo placeholders and an instrumental music-box melody fallback so nothing ever breaks.

---

## 🛠️ How to Customize

Open **`script.js`** and edit the configuration block at the very top of the file (lines `10–128`):

- **Secret Passcode PIN:**
  ```javascript
  const SECRET_PIN = "112226";
  ```
- **Birthday Date Badge:**
  ```javascript
  const BIRTHDAY_DATE = "02 Mei 2027";
  ```
- **Polaroid Photos & Captions:**  
  Place `foto1.jpg` through `foto6.jpg` in the root folder alongside `index.html`, and edit their captions in `PHOTOS`.
- **Playlist Songs:**  
  Place `lagu1.mp3`, `lagu2.mp3`, and `lagu3.mp3` in the root folder, or update titles and artists in `PLAYLIST_SONGS`.

---

## 🚀 Deployment (GitHub Pages)

1. Push all files (`index.html`, `style.css`, `script.js`, `foto1.jpg`–`foto6.jpg`, and `lagu1.mp3`–`lagu3.mp3`) to your GitHub repository.
2. Go to **Settings** → **Pages** in your repository.
3. Under **Build and deployment**, select **Deploy from a branch** → choose **`main`** (folder `/ (root)`) and click **Save**.
4. Wait ~1 minute and your birthday website will be live at:
   ```text
   https://github.com/Neii2112i/Birthday-web>/
   ```
