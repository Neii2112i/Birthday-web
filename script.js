/* ==========================================================================
   HAPPY BIRTHDAY LAURIEN CORRIE SAHETAPY — MAIN JAVASCRIPT
   Engine: Lenis Smooth Scroll + GSAP + ScrollTrigger
   ========================================================================== */

/* ==========================================================================
   🛠️ BAGIAN KUSTOMISASI UTAMA (TINGGAL GANTI DI SINI)
   ========================================================================== */

// 1. KODE PIN RAHASIA (Default: 010126)
const SECRET_PIN = "112226";

// 2. TANGGAL ULANG TAHUN LAURIEN
const BIRTHDAY_DATE = "2 MEI 2010";

// 3. KALIMAT TYPEWRITER DI HERO SECTION
const TYPEWRITER_LINES = [
  "Selamat ulang tahun, my favorite person.",
  "Terima kasih sudah jadi tempat pulang paling tenang buat aku.",
  "Here's to growing older, laughing harder, and staying close 💕"
];

// 4. PESAN BUNGA PADA DIGITAL BOUQUET
const BOUQUET_MESSAGES = {
  rose: {
    badge: "🌹 Crimson Rose",
    title: "How You Love",
    body: "\"Untuk cara kamu sayang sama orang-orang di dekatmu. You never do things halfway, dan aku beruntung bisa ngerasain hangatnya itu setiap hari.\""
  },
  sakura: {
    badge: "🌸 Cherry Blossom (Sakura)",
    title: "The Little Things",
    body: "\"Untuk hal-hal kecil dari kamu yang sering nggak kamu sadari. Cara kamu dengerin aku cerita, cara kamu senyum waktu capek. It always stays with me.\""
  },
  tulip: {
    badge: "🌷 Pink Tulip",
    title: "Quiet Comfort",
    body: "\"Untuk rasa tenang setiap kali kita lagi bareng. Nggak perlu ke tempat mewah, duduk ngobrol lama sama kamu aja udah lebih dari cukup.\""
  },
  sunflower: {
    badge: "🌻 Golden Sunflower",
    title: "Your Warm Energy",
    body: "\"Untuk energi baik yang selalu kamu bawa. Even on tough days, kamu tetap berusaha jadi orang yang lembut. I'm always so proud of you, Laurien.\""
  },
  lily: {
    badge: "💮 White & Blush Lily",
    title: "Wishes For Your New Age",
    body: "\"Untuk doa-doa baik di umur barumu. Semoga hati kamu selalu dijaga, langkahmu dimudahkan, and may you always feel deeply loved.\""
  }
};

// 5. KONFIGURASI 6 FOTO POLAROID TETAP
// CARA PASANG FOTO:
// Taruh 6 foto Laurien di folder yang sama dengan index.html, lalu beri nama:
// foto1.jpg, foto2.jpg, foto3.jpg, foto4.jpg, foto5.jpg, foto6.jpg
const PHOTOS = [
  {
    src: "foto1.jpg",
    caption: "One of my favorite smiles 🌸"
  },
  {
    src: "foto2.jpg",
    caption: "Hari yang pengen aku ulang terus ✨"
  },
  {
    src: "foto3.jpg",
    caption: "Look at you, effortlessly pretty 💕"
  },
  {
    src: "foto4.jpg",
    caption: "Waktu rasanya cepat banget kalau lagi sama kamu"
  },
  {
    src: "foto5.jpg",
    caption: "My comfort person, selalu 🤍"
  },
  {
    src: "foto6.jpg",
    caption: "More days like this with you, please 🎂"
  }
];

// 6. KONFIGURASI PLAYLIST LAGU DEFAULT
// Lagu 1: Shape of My Heart - Backstreet Boys (lagu1.mp3)
// Lagu 2: Angel Baby - Troye Sivan (lagu2.mp3)
// Lagu 3: My Love - Westlife (lagu3.mp3)
const PLAYLIST_SONGS = [
  {
    title: "Shape of My Heart",
    artist: "Backstreet Boys",
    src: "lagu1.mp3",
    durationText: "3:50",
    // Melodi instrumental Shape of My Heart jika file MP3 belum dimasukkan
    melodyNotes: [349.23, 440.00, 523.25, 493.88, 440.00, 392.00, 349.23, 329.63, 293.66, 349.23, 440.00, 392.00]
  },
  {
    title: "Angel Baby",
    artist: "Troye Sivan",
    src: "lagu2.mp3",
    durationText: "3:40",
    // Melodi instrumental Angel Baby jika file MP3 belum dimasukkan
    melodyNotes: [392.00, 493.88, 587.33, 659.25, 587.33, 493.88, 440.00, 493.88, 392.00, 329.63, 392.00, 440.00]
  },
  {
    title: "My Love",
    artist: "Westlife",
    src: "lagu3.mp3",
    durationText: "3:53",
    // Melodi instrumental My Love jika file MP3 belum dimasukkan
    melodyNotes: [261.63, 329.63, 392.00, 523.25, 587.33, 523.25, 440.00, 392.00, 349.23, 392.00, 329.63, 261.63]
  }
];

// 7. DAFTAR CATATAN DI DALAM TOPLES (JAR OF NOTES)
const GRATITUDE_NOTES = [
  "Cara kamu dengerin aku cerita tanpa pernah bikin aku ngerasa dihakimi. You make me feel heard.",
  "Ketawa kamu kalau lagi nemu hal lucu. Jujur itu nular banget dan langsung bikin mood aku naik.",
  "Sabarnya kamu waktu ngadepin aku. Thank you for always choosing patience with me.",
  "Cara kamu peduli sama hal-hal kecil yang kadang orang lain lewatkan begitu aja.",
  "Gimana rasanya jalan di sebelah kamu. Mau ke mana aja, as long as it's with you, pasti seru.",
  "Kebaikan hati kamu yang nggak dibuat-buat. You have such a gentle soul, Laurien.",
  "Karena sama kamu, aku bisa jadi diriku sendiri tanpa harus pura-pura kuat terus.",
  "Cara kamu berusaha buat mimpi-mimpi kamu. Seeing you try your best always inspires me.",
  "Pelukan dan kata-kata tenang dari kamu setiap kali kepalaku lagi berisik.",
  "Simply because it's you, Laurien. Nggak butuh alasan rumit buat bersyukur punya kamu."
];

/* ==========================================================================
   INITIALIZATION & LENIS + GSAP SCROLLTRIGGER SYNC
   ========================================================================== */
gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  smoothTouch: false
});

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

function lockScroll() {
  lenis.stop();
  document.body.classList.add("scroll-locked");
}

function unlockScroll() {
  document.body.classList.remove("scroll-locked");
  lenis.start();
}

lockScroll();

/* ==========================================================================
   DOM ELEMENTS
   ========================================================================== */
const dateDisplayEl = document.getElementById("birthday-date-display");
if (dateDisplayEl && BIRTHDAY_DATE) {
  dateDisplayEl.textContent = BIRTHDAY_DATE;
}

const loadingScreen = document.getElementById("loading-screen");
const passcodeScreen = document.getElementById("passcode-screen");
const giftScreen = document.getElementById("gift-screen");
const mainContent = document.getElementById("main-content");
const floatingMusicBtn = document.getElementById("floating-music-btn");

/* ==========================================================================
   GLOBAL FALLING FLOWER PETALS CANVAS
   ========================================================================== */
function initPetalsCanvas() {
  const canvas = document.getElementById("petals-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const petalColors = [
    "rgba(244, 143, 177, 0.52)",
    "rgba(255, 183, 197, 0.45)",
    "rgba(212, 140, 158, 0.42)",
    "rgba(243, 217, 153, 0.32)"
  ];

  const petalCount = window.innerWidth < 640 ? 22 : 36;
  const petals = Array.from({ length: petalCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: 5 + Math.random() * 8,
    speedY: 0.45 + Math.random() * 0.85,
    speedX: -0.35 + Math.random() * 0.7,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.02,
    swayAmp: 0.4 + Math.random() * 0.8,
    swayOffset: Math.random() * Math.PI * 2,
    color: petalColors[Math.floor(Math.random() * petalColors.length)]
  }));

  function renderPetals(tick) {
    ctx.clearRect(0, 0, width, height);
    petals.forEach((p) => {
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(tick * 0.0012 + p.swayOffset) * p.swayAmp;
      p.angle += p.spin;

      if (p.y > height + 20) {
        p.y = -20;
        p.x = Math.random() * width;
      }
      if (p.x > width + 20) p.x = -20;
      if (p.x < -20) p.x = width + 20;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.5, p.size * 0.8, p.size * 0.6, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.6, -p.size * 0.8, -p.size * 0.5, 0, -p.size);
      ctx.fill();
      ctx.restore();
    });
    requestAnimationFrame(renderPetals);
  }

  requestAnimationFrame(renderPetals);
}

/* ==========================================================================
   PHASE 1: LOADING SCREEN -> PASSCODE SCREEN
   ========================================================================== */
function runLoadingSequence() {
  const tl = gsap.timeline({
    onComplete: transitionToPasscodeScreen
  });

  gsap.set(".l-petal", { scale: 0.2, svgOrigin: "60 60", opacity: 0 });
  gsap.set(".flower-core", { scale: 0, svgOrigin: "60 60" });

  tl.to(".l-petal", {
    scale: 1,
    opacity: 1,
    duration: 0.9,
    stagger: 0.07,
    ease: "back.out(1.7)"
  })
    .to(
      ".flower-core",
      {
        scale: 1,
        duration: 0.5,
        ease: "elastic.out(1, 0.5)"
      },
      "-=0.5"
    )
    .to(
      ".loading-flower-svg",
      {
        rotation: 180,
        transformOrigin: "50% 50%",
        duration: 2.2,
        ease: "power2.inOut"
      },
      0
    )
    .to(
      ".loading-bar-fill",
      {
        width: "100%",
        duration: 2.1,
        ease: "power2.inOut"
      },
      0.1
    );
}

function transitionToPasscodeScreen() {
  const tl = gsap.timeline();

  gsap.set("#passcode-screen", { opacity: 0 });
  gsap.set(".passcode-card", { y: 28, scale: 0.94, opacity: 0 });

  tl.to("#loading-screen", {
    opacity: 0,
    duration: 0.65,
    ease: "power2.inOut",
    onComplete: () => {
      loadingScreen.classList.remove("active");
      passcodeScreen.classList.add("active");
    }
  })
    .to("#passcode-screen", {
      opacity: 1,
      duration: 0.45,
      ease: "power2.out"
    })
    .to(
      ".passcode-card",
      { y: 0, scale: 1, opacity: 1, duration: 0.65, ease: "back.out(1.4)" },
      "-=0.3"
    );
}

/* ==========================================================================
   PHASE 2: SECRET PASSCODE SCREEN
   ========================================================================== */
function initPasscodeScreen() {
  let enteredPin = "";
  let isChecking = false;

  const pinDots = Array.from(document.querySelectorAll(".pin-dot"));
  const errorMsgEl = document.getElementById("pin-error-msg");
  const keyButtons = document.querySelectorAll(".key-btn");

  function updatePinUI() {
    pinDots.forEach((dot, idx) => {
      dot.classList.toggle("filled", idx < enteredPin.length);
      dot.classList.remove("error");
    });
  }

  function handleDigit(digit) {
    if (isChecking || enteredPin.length >= 6) return;
    errorMsgEl.textContent = "";
    enteredPin += digit;
    updatePinUI();

    if (enteredPin.length === 6) {
      verifyPin();
    }
  }

  function handleDelete() {
    if (isChecking || enteredPin.length === 0) return;
    errorMsgEl.textContent = "";
    enteredPin = enteredPin.slice(0, -1);
    updatePinUI();
  }

  function verifyPin() {
    if (isChecking) return;
    if (enteredPin.length < 6) {
      errorMsgEl.textContent = "Masukin 6 digit kode rahasia kita ya 💕";
      shakePasscodeCard();
      return;
    }

    isChecking = true;

    if (enteredPin === SECRET_PIN) {
      errorMsgEl.style.color = "#a7f3d0";
      errorMsgEl.textContent = "Welcome, Laurien sayang ✨";
      setTimeout(() => {
        transitionToGiftScreen();
      }, 380);
    } else {
      errorMsgEl.style.color = "#fca5a5";
      errorMsgEl.textContent = "Kodenya belum pas, coba inget tanggal spesial kita 💕";
      pinDots.forEach((d) => d.classList.add("error"));
      shakePasscodeCard(() => {
        enteredPin = "";
        updatePinUI();
        isChecking = false;
      });
    }
  }

  function shakePasscodeCard(callback) {
    gsap.timeline({ onComplete: callback })
      .to(".passcode-card", { x: -12, duration: 0.07 })
      .to(".passcode-card", { x: 12, duration: 0.07 })
      .to(".passcode-card", { x: -9, duration: 0.07 })
      .to(".passcode-card", { x: 9, duration: 0.07 })
      .to(".passcode-card", { x: -5, duration: 0.06 })
      .to(".passcode-card", { x: 0, duration: 0.06 });
  }

  keyButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const digit = btn.dataset.key;
      const action = btn.dataset.action;
      if (digit !== undefined) handleDigit(digit);
      else if (action === "delete") handleDelete();
      else if (action === "enter") verifyPin();
    });
  });

  window.addEventListener("keydown", (e) => {
    if (!passcodeScreen.classList.contains("active")) return;
    if (/^[0-9]$/.test(e.key)) {
      handleDigit(e.key);
    } else if (e.key === "Backspace") {
      handleDelete();
    } else if (e.key === "Enter") {
      verifyPin();
    }
  });
}

/* ==========================================================================
   PHASE 3: INTERACTIVE GIFT BOX -> MAIN CONTENT
   ========================================================================== */
function transitionToGiftScreen() {
  const tl = gsap.timeline();

  gsap.set("#gift-screen", { opacity: 0 });
  gsap.set(".gift-box-wrapper", { scale: 0.7, y: 30, opacity: 0 });

  tl.to("#passcode-screen", {
    opacity: 0,
    scale: 0.96,
    duration: 0.55,
    ease: "power2.inOut",
    onComplete: () => {
      passcodeScreen.classList.remove("active");
      giftScreen.classList.add("active");
    }
  })
    .to("#gift-screen", {
      opacity: 1,
      duration: 0.45,
      ease: "power2.out"
    })
    .to(
      ".gift-box-wrapper",
      { scale: 1, y: 0, opacity: 1, duration: 0.75, ease: "back.out(1.6)" },
      "-=0.3"
    );

  gsap.to(".gift-box-svg", {
    y: -8,
    duration: 1.6,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
}

function initGiftBoxScreen() {
  const giftTrigger = document.getElementById("gift-box-trigger");
  const giftPrompt = document.getElementById("gift-prompt-text");
  const particlesContainer = document.getElementById("gift-particles");
  let isOpened = false;

  function openGiftBox() {
    if (isOpened) return;
    isOpened = true;

    startMusicOnEntrance();

    giftPrompt.textContent = "✨ Opening your gift... ✨";
    gsap.killTweensOf(".gift-box-svg");

    const symbols = ["🌸", "💖", "✨", "🌷", "💕", "🌹", "🎀"];
    for (let i = 0; i < 24; i++) {
      const span = document.createElement("span");
      span.className = "gift-burst-item";
      span.textContent = symbols[i % symbols.length];
      particlesContainer.appendChild(span);
    }

    const tl = gsap.timeline({
      onComplete: revealMainWebsite
    });

    tl.to(".gift-box-wrapper", { rotation: -7, duration: 0.08 })
      .to(".gift-box-wrapper", { rotation: 7, duration: 0.08 })
      .to(".gift-box-wrapper", { rotation: -9, duration: 0.08 })
      .to(".gift-box-wrapper", { rotation: 9, duration: 0.08 })
      .to(".gift-box-wrapper", { rotation: -5, duration: 0.08 })
      .to(".gift-box-wrapper", { rotation: 0, scale: 1.06, duration: 0.12 })
      .to(
        ".gift-lid",
        {
          y: -78,
          x: 18,
          rotation: 22,
          duration: 0.65,
          ease: "back.out(1.7)"
        },
        "open"
      )
      .to(
        ".gift-glow-burst",
        {
          opacity: 1,
          scale: 2.3,
          duration: 0.85,
          ease: "power2.out"
        },
        "open"
      )
      .fromTo(
        ".gift-burst-item",
        { x: 0, y: 0, scale: 0, opacity: 1 },
        {
          x: () => (Math.random() - 0.5) * 340,
          y: () => -60 - Math.random() * 220,
          rotation: () => (Math.random() - 0.5) * 180,
          scale: () => 0.8 + Math.random() * 0.9,
          opacity: 0,
          duration: 1.35,
          stagger: 0.015,
          ease: "power3.out"
        },
        "open+=0.08"
      )
      .to("#gift-screen", {
        opacity: 0,
        duration: 0.75,
        ease: "power2.inOut"
      }, "-=0.35");
  }

  giftTrigger.addEventListener("click", openGiftBox);
  giftTrigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openGiftBox();
    }
  });
}

/* ==========================================================================
   PHASE 4: REVEAL MAIN WEBSITE, HERO ANIMATION & SCROLLTRIGGERS
   ========================================================================== */
function revealMainWebsite() {
  // 1. Kunci posisi awal elemen Hero & section ke opacity: 0 SEBELUM main-content dibuka
  //    supaya tulisan TIDAK berkedip/muncul duluan selama 1 frame!
  gsap.set(".hero-crown-ornament, .hero-eyebrow", { y: 22, opacity: 0 });
  gsap.set(".hero-word", { y: 42, opacity: 0, rotateX: -25 });
  gsap.set(".hero-date-badge, .scroll-indicator", { y: 20, opacity: 0 });
  gsap.set(".typewriter-wrap", { opacity: 0 });
  gsap.set(".gs-reveal", { y: 65, scale: 0.93, opacity: 0 });

  // 2. Baru buka main-content setelah semua elemen terkunci di opacity: 0
  giftScreen.classList.remove("active");
  mainContent.classList.remove("hidden");
  floatingMusicBtn.classList.remove("hidden");

  unlockScroll();
  lenis.scrollTo(0, { immediate: true });

  // 3. Jalankan animasi Hero & ScrollTrigger langsung tanpa jeda frame
  initScrollAnimations();
  ScrollTrigger.refresh();
  playHeroEntrance();
}

function playHeroEntrance() {
  const tl = gsap.timeline({
    delay: 0.12,
    onComplete: startTypewriterEffect
  });

  tl.to(".hero-crown-ornament, .hero-eyebrow", {
    y: 0,
    opacity: 1,
    duration: 0.65,
    stagger: 0.15,
    ease: "power3.out"
  })
    .to(
      ".hero-word",
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "back.out(1.5)"
      },
      "-=0.3"
    )
    .to(
      ".typewriter-wrap",
      {
        opacity: 1,
        duration: 0.4,
        ease: "power2.out"
      },
      "-=0.25"
    )
    .to(
      ".hero-date-badge, .scroll-indicator",
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.18,
        ease: "power2.out"
      },
      "-=0.2"
    );
}

function startTypewriterEffect() {
  const target = document.getElementById("typewriter-text");
  if (!target) return;

  let lineIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function step() {
    const currentLine = TYPEWRITER_LINES[lineIndex];
    if (!isDeleting) {
      charIndex++;
      target.textContent = currentLine.slice(0, charIndex);
      if (charIndex === currentLine.length) {
        isDeleting = true;
        setTimeout(step, 2600);
        return;
      }
      setTimeout(step, 46);
    } else {
      charIndex--;
      target.textContent = currentLine.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        lineIndex = (lineIndex + 1) % TYPEWRITER_LINES.length;
        setTimeout(step, 420);
        return;
      }
      setTimeout(step, 22);
    }
  }

  step();
}

/* ==========================================================================
   GSAP SCROLLTRIGGER SECTIONS & TIMELINE PROGRESS (OPTIMIZED FOR MOBILE & DESKTOP)
   ========================================================================== */
function initScrollAnimations() {
  // 1. Reveal Header & Card tiap Section (jelas terlihat di layar HP saat di-scroll)
  const revealEls = document.querySelectorAll(".gs-reveal");
  revealEls.forEach((el) => {
    gsap.fromTo(
      el,
      { y: 65, scale: 0.93, opacity: 0 },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  // 2. Animasi Bunga di Digital Bouquet mekar satu-satu saat masuk layar HP
  gsap.fromTo(
    ".bouquet-flower .flower-graphic",
    { scale: 0, opacity: 0, svgOrigin: "0 0" },
    {
      scale: 1,
      opacity: 1,
      duration: 0.7,
      stagger: 0.12,
      ease: "back.out(1.8)",
      scrollTrigger: {
        trigger: "#bouquet-svg",
        start: "top 78%",
        toggleActions: "play none none reverse"
      }
    }
  );

  // 3. Paragraf Surat muncul berurutan saat dibaca di HP
  gsap.fromTo(
    ".cream-letter-paper .letter-content > *",
    { y: 35, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.16,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".cream-letter-paper",
        start: "top 76%",
        toggleActions: "play none none reverse"
      }
    }
  );

  // 4. Galeri 6 Foto Polaroid: Pop-up, miring kiri-kanan, & fade-in jelas di layar HP
  const polaroidCards = document.querySelectorAll(".polaroid-card");
  polaroidCards.forEach((card, index) => {
    const targetRotation = index % 2 === 0 ? -2.5 : 2.5;
    const startX = index % 2 === 0 ? -35 : 35;

    gsap.fromTo(
      card,
      {
        y: 85,
        x: startX,
        scale: 0.84,
        rotation: targetRotation * 3.2,
        opacity: 0
      },
      {
        y: 0,
        x: 0,
        scale: 1,
        rotation: targetRotation,
        opacity: 1,
        duration: 0.95,
        ease: "back.out(1.45)",
        scrollTrigger: {
          trigger: card,
          start: "top 82%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  // 5. Garis Timeline menyala mengikuti scroll (pas di tengah mata layar HP)
  gsap.fromTo(
    "#timeline-line-progress",
    { height: "0%" },
    {
      height: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: ".timeline-wrapper",
        start: "top 65%",
        end: "bottom 65%",
        scrub: 0.5
      }
    }
  );

  // 6. Kartu Momen Timeline muncul satu per satu dengan jelas
  const timelineItems = document.querySelectorAll(".timeline-item");
  timelineItems.forEach((item, idx) => {
    const card = item.querySelector(".timeline-card");
    const dot = item.querySelector(".timeline-dot");

    gsap.fromTo(
      dot,
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.55,
        ease: "back.out(2.2)",
        scrollTrigger: {
          trigger: item,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );

    gsap.fromTo(
      card,
      { y: 50, x: idx % 2 === 0 ? -30 : 30, scale: 0.92, opacity: 0 },
      {
        y: 0,
        x: 0,
        scale: 1,
        opacity: 1,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });
}

/* ==========================================================================
   5. DIGITAL BOUQUET INTERACTIVITY
   ========================================================================== */
function initDigitalBouquet() {
  const flowerNodes = document.querySelectorAll(".bouquet-flower");
  const flowerPills = document.querySelectorAll(".flower-pill");
  const badgeEl = document.getElementById("flower-msg-badge");
  const titleEl = document.getElementById("flower-msg-title");
  const bodyEl = document.getElementById("flower-msg-body");
  const cardEl = document.getElementById("flower-message-card");

  let activeFlowerKey = "rose";

  function selectFlower(flowerKey) {
    const data = BOUQUET_MESSAGES[flowerKey];
    if (!data) return;
    activeFlowerKey = flowerKey;

    flowerNodes.forEach((node) => {
      const isMatch = node.dataset.flower === flowerKey;
      node.classList.toggle("active", isMatch);
      if (isMatch) {
        const graphic = node.querySelector(".flower-graphic");
        gsap.fromTo(
          graphic,
          { scale: 1, svgOrigin: "0 0" },
          { scale: 1.24, svgOrigin: "0 0", duration: 0.28, yoyo: true, repeat: 1, ease: "back.out(2)" }
        );
      }
    });

    flowerPills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.flower === flowerKey);
    });

    gsap.to(cardEl, {
      opacity: 0,
      y: 10,
      duration: 0.18,
      onComplete: () => {
        badgeEl.textContent = data.badge;
        titleEl.textContent = data.title;
        bodyEl.textContent = data.body;
        gsap.to(cardEl, { opacity: 1, y: 0, duration: 0.32, ease: "power2.out" });
      }
    });
  }

  flowerNodes.forEach((node) => {
    const key = node.dataset.flower;
    node.addEventListener("click", () => selectFlower(key));
    node.addEventListener("mouseenter", () => {
      if (window.innerWidth >= 768 && activeFlowerKey !== key) {
        selectFlower(key);
      }
    });
    node.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectFlower(key);
      }
    });
  });

  flowerPills.forEach((pill) => {
    pill.addEventListener("click", () => selectFlower(pill.dataset.flower));
  });
}

/* ==========================================================================
   7. OUR PHOTO MEMORIES (6 FIXED POLAROID PHOTOS + FALLBACK PREVIEW)
   ========================================================================== */
function createFallbackPhotoSVG(number) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 630" width="600" height="630">
    <defs>
      <linearGradient id="g${number}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#3d1524"/>
        <stop offset="100%" stop-color="#240b14"/>
      </linearGradient>
    </defs>
    <rect width="600" height="630" fill="url(#g${number})"/>
    <circle cx="300" cy="245" r="88" fill="none" stroke="rgba(243,217,153,0.35)" stroke-width="2" stroke-dasharray="6 6"/>
    <path d="M300 220 C282 195, 245 205, 245 238 C245 268, 300 302, 300 302 C300 302, 355 268, 355 238 C355 205, 318 195, 300 220 Z" fill="#f48fb1" opacity="0.85"/>
    <text x="300" y="405" text-anchor="middle" fill="#fdf6f0" font-family="Georgia, serif" font-size="28" font-style="italic">Laurien's Photo #${number}</text>
    <text x="300" y="445" text-anchor="middle" fill="#f3d999" font-family="sans-serif" font-size="16" letter-spacing="2">SIMPAN SEBAGAI foto${number}.jpg</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function renderPolaroidGallery() {
  const grid = document.getElementById("polaroid-grid");
  if (!grid) return;
  grid.innerHTML = "";

  PHOTOS.slice(0, 6).forEach((photo, index) => {
    const card = document.createElement("article");
    card.className = "polaroid-card";
    const fallbackSrc = createFallbackPhotoSVG(index + 1);

    card.innerHTML = `
      <div class="polaroid-tape" aria-hidden="true"></div>
      <div class="polaroid-img-wrap">
        <img src="${photo.src}" alt="${escapeHtml(photo.caption)}" loading="lazy" />
      </div>
      <p class="polaroid-caption">${escapeHtml(photo.caption)}</p>
    `;

    const imgEl = card.querySelector("img");
    imgEl.addEventListener("error", () => {
      if (imgEl.src !== fallbackSrc) {
        imgEl.src = fallbackSrc;
      }
    });

    card.addEventListener("click", () => {
      openLightbox(imgEl.src, photo.caption);
    });

    grid.appendChild(card);
  });
}

/* ==========================================================================
   LIGHTBOX MODAL FOR POLAROID PHOTOS
   ========================================================================== */
const lightboxModal = document.getElementById("lightbox-modal");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCloseBtn = document.getElementById("lightbox-close-btn");
const lightboxBackdrop = document.getElementById("lightbox-backdrop");

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxCaption.textContent = caption;
  lightboxModal.classList.remove("hidden");
  lockScroll();

  gsap.fromTo("#lightbox-backdrop", { opacity: 0 }, { opacity: 1, duration: 0.3 });
  gsap.fromTo(
    "#lightbox-content",
    { scale: 0.82, opacity: 0, y: 20 },
    { scale: 1, opacity: 1, y: 0, duration: 0.42, ease: "back.out(1.5)" }
  );
}

function closeLightbox() {
  if (lightboxModal.classList.contains("hidden")) return;
  gsap.to("#lightbox-content", {
    scale: 0.88,
    opacity: 0,
    duration: 0.25,
    ease: "power2.in",
    onComplete: () => {
      lightboxModal.classList.add("hidden");
      lightboxImg.src = "";
      unlockScroll();
    }
  });
}

lightboxCloseBtn.addEventListener("click", closeLightbox);
lightboxBackdrop.addEventListener("click", closeLightbox);

/* ==========================================================================
   9. SPECIAL PLAYLIST & SMART AUDIO ENGINE
   ========================================================================== */
let currentTrackIndex = 0;
let isMusicPlaying = false;
let usingSynthFallback = false;

const audioElement = new Audio();
audioElement.preload = "auto";

let audioCtx = null;
let synthTimer = null;
let synthProgressTimer = null;
let synthNoteStep = 0;
let synthElapsedSeconds = 0;
const SYNTH_DURATION_SECONDS = 220;

function playMusicBoxNote(freq) {
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.085, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.4);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 1.45);
  } catch {
    // Ignore audio context restrictions
  }
}

function startSynthFallback() {
  stopSynthFallback();
  usingSynthFallback = true;
  const track = PLAYLIST_SONGS[currentTrackIndex];
  const notes = track.melodyNotes || [261.63, 329.63, 392.0, 523.25];

  if (isMusicPlaying) {
    playMusicBoxNote(notes[0]);
    synthNoteStep = 1;
  }

  synthTimer = setInterval(() => {
    if (!isMusicPlaying) return;
    const freq = notes[synthNoteStep % notes.length];
    playMusicBoxNote(freq);
    synthNoteStep++;
  }, 600);

  synthProgressTimer = setInterval(() => {
    if (!isMusicPlaying) return;
    synthElapsedSeconds += 0.25;
    if (synthElapsedSeconds >= SYNTH_DURATION_SECONDS) {
      synthElapsedSeconds = 0;
      changeTrack((currentTrackIndex + 1) % PLAYLIST_SONGS.length, true);
      return;
    }
    updateProgressUI(synthElapsedSeconds, SYNTH_DURATION_SECONDS);
  }, 250);
}

function stopSynthFallback() {
  if (synthTimer) clearInterval(synthTimer);
  if (synthProgressTimer) clearInterval(synthProgressTimer);
  synthTimer = null;
  synthProgressTimer = null;
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function updateProgressUI(current, total) {
  const fill = document.getElementById("player-progress-fill");
  const curEl = document.getElementById("player-current-time");
  const durEl = document.getElementById("player-duration");

  const pct = total > 0 ? Math.min(100, (current / total) * 100) : 0;
  if (fill) fill.style.width = `${pct}%`;
  if (curEl) curEl.textContent = formatTime(current);
  if (durEl && total > 0) durEl.textContent = formatTime(total);
}

function updatePlayerVisualState() {
  const vinylDisc = document.getElementById("vinyl-disc");
  const tonearm = document.getElementById("vinyl-tonearm");
  const iconPlay = document.getElementById("icon-play");
  const iconPause = document.getElementById("icon-pause");
  const badge = document.getElementById("now-playing-badge");

  vinylDisc.classList.toggle("is-spinning", isMusicPlaying);
  tonearm.classList.toggle("active", isMusicPlaying);
  floatingMusicBtn.classList.toggle("is-playing", isMusicPlaying);

  iconPlay.classList.toggle("hidden", isMusicPlaying);
  iconPause.classList.toggle("hidden", !isMusicPlaying);
  badge.textContent = isMusicPlaying ? "NOW PLAYING 🎶" : "PAUSED";
}

function renderPlaylistTracks() {
  const container = document.getElementById("playlist-tracks");
  if (!container) return;
  container.innerHTML = "";

  PLAYLIST_SONGS.forEach((song, idx) => {
    const item = document.createElement("div");
    item.className = `track-item ${idx === currentTrackIndex ? "active" : ""}`;
    item.setAttribute("role", "listitem");
    item.innerHTML = `
      <div class="track-left">
        <span class="track-num">0${idx + 1}</span>
        <div>
          <p class="track-info-title">${escapeHtml(song.title)}</p>
          <p class="track-info-artist">${escapeHtml(song.artist)}</p>
        </div>
      </div>
      <div class="track-right">
        <span class="track-duration">${song.durationText}</span>
      </div>
    `;

    item.addEventListener("click", () => {
      changeTrack(idx, true);
    });

    container.appendChild(item);
  });
}

function loadTrackMetadata(index) {
  const song = PLAYLIST_SONGS[index];
  if (!song) return;

  document.getElementById("player-song-title").textContent = song.title;
  document.getElementById("player-song-artist").textContent = song.artist;
  document.getElementById("player-duration").textContent = song.durationText;
  document.getElementById("player-current-time").textContent = "0:00";
  document.getElementById("player-progress-fill").style.width = "0%";

  synthElapsedSeconds = 0;
  synthNoteStep = 0;
  usingSynthFallback = false;

  renderPlaylistTracks();
}

function playCurrentTrack() {
  const song = PLAYLIST_SONGS[currentTrackIndex];
  if (!song) return;

  stopSynthFallback();
  isMusicPlaying = true;
  updatePlayerVisualState();

  try {
    if (audioElement.getAttribute("data-loaded-src") !== song.src) {
      audioElement.src = song.src;
      audioElement.setAttribute("data-loaded-src", song.src);
      audioElement.load();
    }

    const playPromise = audioElement.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        startSynthFallback();
      });
    }
  } catch {
    startSynthFallback();
  }
}

function pauseCurrentTrack() {
  isMusicPlaying = false;
  updatePlayerVisualState();
  try {
    audioElement.pause();
  } catch {
    // ignore
  }
  stopSynthFallback();
}

function togglePlayPause() {
  if (isMusicPlaying) {
    pauseCurrentTrack();
  } else {
    playCurrentTrack();
  }
}

function changeTrack(newIndex, autoPlay = true) {
  stopSynthFallback();
  try {
    audioElement.pause();
    audioElement.currentTime = 0;
    audioElement.removeAttribute("data-loaded-src");
  } catch {
    // ignore
  }

  currentTrackIndex = (newIndex + PLAYLIST_SONGS.length) % PLAYLIST_SONGS.length;
  loadTrackMetadata(currentTrackIndex);

  if (autoPlay) {
    playCurrentTrack();
  } else {
    isMusicPlaying = false;
    updatePlayerVisualState();
  }
}

function startMusicOnEntrance() {
  changeTrack(0, true);
}

function initMusicPlayer() {
  loadTrackMetadata(0);

  document.getElementById("play-pause-btn").addEventListener("click", togglePlayPause);
  floatingMusicBtn.addEventListener("click", togglePlayPause);

  document.getElementById("prev-song-btn").addEventListener("click", () => {
    changeTrack(currentTrackIndex - 1, true);
  });

  document.getElementById("next-song-btn").addEventListener("click", () => {
    changeTrack(currentTrackIndex + 1, true);
  });

  audioElement.addEventListener("loadedmetadata", () => {
    if (audioElement.duration && Number.isFinite(audioElement.duration)) {
      const formatted = formatTime(audioElement.duration);
      PLAYLIST_SONGS[currentTrackIndex].durationText = formatted;
      document.getElementById("player-duration").textContent = formatted;
      renderPlaylistTracks();
    }
  });

  audioElement.addEventListener("timeupdate", () => {
    if (!usingSynthFallback && audioElement.duration) {
      updateProgressUI(audioElement.currentTime, audioElement.duration);
    }
  });

  audioElement.addEventListener("ended", () => {
    changeTrack(currentTrackIndex + 1, true);
  });

  audioElement.addEventListener("error", () => {
    if (isMusicPlaying && !usingSynthFallback) {
      startSynthFallback();
    }
  });

  const progressBar = document.getElementById("player-progress-bar");
  progressBar.addEventListener("click", (e) => {
    const rect = progressBar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    if (usingSynthFallback) {
      synthElapsedSeconds = ratio * SYNTH_DURATION_SECONDS;
      updateProgressUI(synthElapsedSeconds, SYNTH_DURATION_SECONDS);
    } else if (audioElement.duration) {
      audioElement.currentTime = ratio * audioElement.duration;
    }
  });
}

/* ==========================================================================
   10. JAR OF NOTES (REASONS I'M GRATEFUL TO KNOW YOU)
   ========================================================================== */
function initJarOfNotes() {
  const jarWrap = document.getElementById("jar-visual-wrap");
  const shakeBtn = document.getElementById("shake-jar-btn");
  const noteCard = document.getElementById("jar-note-card");
  const noteNumEl = document.getElementById("jar-note-number");
  const noteTextEl = document.getElementById("jar-note-text");

  let lastNoteIndex = 0;
  let isShaking = false;

  function shakeJar() {
    if (isShaking) return;
    isShaking = true;

    let nextIndex = Math.floor(Math.random() * GRATITUDE_NOTES.length);
    if (nextIndex === lastNoteIndex && GRATITUDE_NOTES.length > 1) {
      nextIndex = (nextIndex + 1) % GRATITUDE_NOTES.length;
    }
    lastNoteIndex = nextIndex;

    const tl = gsap.timeline({
      onComplete: () => {
        isShaking = false;
      }
    });

    tl.to(jarWrap, { rotation: -9, duration: 0.07 })
      .to(jarWrap, { rotation: 9, duration: 0.07 })
      .to(jarWrap, { rotation: -11, y: -6, duration: 0.07 })
      .to(jarWrap, { rotation: 11, y: 0, duration: 0.07 })
      .to(jarWrap, { rotation: -6, duration: 0.07 })
      .to(jarWrap, { rotation: 0, duration: 0.08 })
      .fromTo(
        ".jar-notes-group rect",
        { y: 0 },
        {
          y: () => -10 - Math.random() * 14,
          rotation: () => (Math.random() - 0.5) * 30,
          duration: 0.22,
          yoyo: true,
          repeat: 1,
          stagger: 0.02
        },
        0
      )
      .to(
        noteCard,
        {
          scale: 0.94,
          opacity: 0,
          y: 12,
          duration: 0.2,
          onComplete: () => {
            noteNumEl.textContent = `Note #${nextIndex + 1} of ${GRATITUDE_NOTES.length}`;
            noteTextEl.textContent = `"${GRATITUDE_NOTES[nextIndex]}"`;
          }
        },
        "-=0.15"
      )
      .to(noteCard, {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: "back.out(1.6)"
      });
  }

  shakeBtn.addEventListener("click", shakeJar);
  jarWrap.addEventListener("click", shakeJar);
  jarWrap.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      shakeJar();
    }
  });
}

/* ==========================================================================
   11. BIRTHDAY CAKE POP-UP MODAL, SHOOTING STARS & CONFETTI CELEBRATION
   ========================================================================== */
const cakeModal = document.getElementById("cake-modal");
const openCakeBtn = document.getElementById("open-cake-modal-btn");
const closeCakeBtn = document.getElementById("cake-close-btn");
const cakeBackdrop = document.getElementById("cake-backdrop");
const blowCandlesBtn = document.getElementById("blow-candles-btn");
const candleFlames = document.getElementById("candle-flames");
const cakeWishSubtext = document.getElementById("cake-wish-subtext");
const confettiContainer = document.getElementById("cake-confetti-container");
const starrySkyContainer = document.getElementById("cake-starry-sky");

let shootingStarInterval = null;

function clearStarrySky() {
  if (shootingStarInterval) {
    clearInterval(shootingStarInterval);
    shootingStarInterval = null;
  }
  if (starrySkyContainer) {
    starrySkyContainer.innerHTML = "";
  }
  if (cakeBackdrop) {
    cakeBackdrop.classList.remove("night-wish-active");
  }
  gsap.set(".smoke-wisp, .wish-spark", { clearProps: "all" });
}

function playCandleSmokeAndSparks() {
  // 1. Kepulan asap tipis naik dari ke-3 sumbu lilin
  gsap.fromTo(
    ".smoke-wisp",
    { opacity: 0.85, y: 0, scaleX: 0.8, scaleY: 0.6, transformOrigin: "center bottom" },
    {
      opacity: 0,
      y: -28,
      scaleX: 1.35,
      scaleY: 1.25,
      duration: 1.8,
      stagger: 0.12,
      ease: "power1.out"
    }
  );

  // 2. Titik cahaya doa (wish sparks) terbang dari lilin ke langit
  gsap.fromTo(
    ".wish-spark",
    { opacity: 1, y: 0, scale: 0.8 },
    {
      opacity: 0,
      y: -95,
      x: (i) => (i - 1) * 22,
      scale: 1.9,
      duration: 1.45,
      stagger: 0.1,
      ease: "power2.out"
    }
  );
}

function spawnTwinklingStars(count = 28) {
  if (!starrySkyContainer) return;
  for (let i = 0; i < count; i++) {
    const star = document.createElement("span");
    star.className = "twinkle-star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 85}%`;
    star.style.animationDelay = `${Math.random() * 2}s`;
    starrySkyContainer.appendChild(star);
  }
}

function launchSingleShootingStar() {
  if (!starrySkyContainer || cakeModal.classList.contains("hidden")) return;

  const star = document.createElement("div");
  star.className = "shooting-star";

  // Muncul dari area kanan-atas menuju kiri-bawah secara diagonal di background layer
  const startX = 25 + Math.random() * 75;
  const startY = Math.random() * 48;
  const angle = -32 - Math.random() * 12;
  const travelDistance = 260 + Math.random() * 220;

  star.style.left = `${startX}%`;
  star.style.top = `${startY}%`;
  star.style.width = `${85 + Math.random() * 65}px`;
  starrySkyContainer.appendChild(star);

  const rad = (angle * Math.PI) / 180;
  const moveX = -Math.cos(rad) * travelDistance;
  const moveY = -Math.sin(rad) * travelDistance;

  gsap.fromTo(
    star,
    {
      x: 0,
      y: 0,
      rotation: angle,
      scaleX: 0.3,
      opacity: 0
    },
    {
      x: moveX,
      y: moveY,
      rotation: angle,
      scaleX: 1,
      opacity: 1,
      duration: 0.95 + Math.random() * 0.45,
      ease: "power2.out",
      onComplete: () => {
        gsap.to(star, {
          opacity: 0,
          duration: 0.25,
          onComplete: () => star.remove()
        });
      }
    }
  );
}

function startShootingStarsShower() {
  cakeBackdrop.classList.add("night-wish-active");
  spawnTwinklingStars(30);

  // Gelombang pertama bintang jatuh (7 bintang jatuh beruntun)
  for (let i = 0; i < 7; i++) {
    setTimeout(() => {
      launchSingleShootingStar();
    }, 250 + i * 420);
  }

  // Bintang jatuh susulan selama pop-up masih dibuka
  shootingStarInterval = setInterval(() => {
    launchSingleShootingStar();
  }, 1100);
}

function spawnCakeConfetti(count = 30) {
  const icons = ["🌸", "✨", "💖", "🌷", "🎀", "💕", "💫"];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.textContent = icons[i % icons.length];
    piece.style.left = `${Math.random() * 100}%`;
    confettiContainer.appendChild(piece);

    gsap.fromTo(
      piece,
      {
        y: -30,
        x: 0,
        opacity: 1,
        scale: 0.7 + Math.random() * 0.7,
        rotation: 0
      },
      {
        y: window.innerHeight + 60,
        x: (Math.random() - 0.5) * 180,
        rotation: (Math.random() - 0.5) * 360,
        opacity: 0.2,
        duration: 2.4 + Math.random() * 2.2,
        delay: Math.random() * 0.8,
        ease: "power1.out",
        onComplete: () => piece.remove()
      }
    );
  }
}

function openCakeModal() {
  clearStarrySky();
  cakeModal.classList.remove("hidden");
  candleFlames.classList.remove("blown-out");
  blowCandlesBtn.textContent = "🌬️ Tiup Lilinnya";
  blowCandlesBtn.disabled = false;
  cakeWishSubtext.textContent =
    "Tarik napas sebentar, sebutin doa paling baik buat diri kamu tahun ini, terus tiup lilinnya ya ✨";

  lockScroll();
  spawnCakeConfetti(24);

  gsap.fromTo("#cake-backdrop", { opacity: 0 }, { opacity: 1, duration: 0.35 });
  gsap.fromTo(
    "#cake-modal-card",
    { scale: 0.8, opacity: 0, y: 30 },
    { scale: 1, opacity: 1, y: 0, duration: 0.55, ease: "back.out(1.6)" }
  );
}

function closeCakeModal() {
  if (cakeModal.classList.contains("hidden")) return;
  clearStarrySky();
  gsap.to("#cake-modal-card", {
    scale: 0.86,
    opacity: 0,
    duration: 0.25,
    ease: "power2.in",
    onComplete: () => {
      cakeModal.classList.add("hidden");
      confettiContainer.innerHTML = "";
      unlockScroll();
    }
  });
}

openCakeBtn.addEventListener("click", openCakeModal);
closeCakeBtn.addEventListener("click", closeCakeModal);
cakeBackdrop.addEventListener("click", closeCakeModal);

blowCandlesBtn.addEventListener("click", () => {
  // 1. Padamkan api lilin
  candleFlames.classList.add("blown-out");
  blowCandlesBtn.textContent = "🌠 Make a Wish Under the Stars";
  blowCandlesBtn.disabled = true;

  // 2. Jalankan efek asap lilin + cahaya doa terbang + hujan bintang jatuh di background layer
  playCandleSmokeAndSparks();
  startShootingStarsShower();
  spawnCakeConfetti(28);

  // 3. Ganti teks ucapan dengan transisi halus
  gsap.to(cakeWishSubtext, {
    opacity: 0,
    y: 8,
    duration: 0.25,
    onComplete: () => {
      cakeWishSubtext.textContent =
        "Lihat bintang jatuhnya? Semoga setiap keinginan baik yang barusan kamu bisikkan di dalam hati, satu per satu cepat terkabul. Selamat ulang tahun, Laurien sayang 💕";
      gsap.to(cakeWishSubtext, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out"
      });
    }
  });
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox();
    closeCakeModal();
  }
});

/* ==========================================================================
   UTILITY & BOOTSTRAP
   ========================================================================== */
function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

document.addEventListener("DOMContentLoaded", () => {
  initPetalsCanvas();
  initPasscodeScreen();
  initGiftBoxScreen();
  initDigitalBouquet();
  renderPolaroidGallery();
  initMusicPlayer();
  initJarOfNotes();
  runLoadingSequence();
});