// ARYA MULYANTO — PORTOFOLIO

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

// Loading screen
window.addEventListener("load", () => {
  setTimeout(() => {
    $("#loader")?.classList.add("done");
  }, 650);
});

// Tahun otomatis
$("#year").textContent = new Date().getFullYear();

// Menu HP
const menuToggle = $("#menuToggle");
const nav = $("#nav");

menuToggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuToggle.classList.toggle("open", opened);
  menuToggle.setAttribute("aria-expanded", String(opened));
});

$$(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Animasi mengetik
const words = [
  "Web Developer.",
  "Creative Learner.",
  "Future Programmer."
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const current = words[wordIndex];
  $("#typing").textContent = current.slice(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeEffect, 95);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 45);
  } else {
    deleting = !deleting;

    if (!deleting) {
      wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, deleting ? 1300 : 350);
  }
}

typeEffect();

// Animasi scroll reveal
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.13 });

$$(".reveal").forEach(el => revealObserver.observe(el));

// Animasi skill
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      $$("span", entry.target).forEach(bar => {
        bar.style.width = bar.dataset.width || "0";
      });

      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

$$(".skill-track").forEach(el => skillObserver.observe(el));

// Dark mode dan light mode
const themeToggle = $("#themeToggle");

if (localStorage.getItem("arya-theme") === "light") {
  document.body.classList.add("light");
}

function updateThemeIcon() {
  themeToggle.textContent =
    document.body.classList.contains("light") ? "☾" : "☼";
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");

  localStorage.setItem(
    "arya-theme",
    document.body.classList.contains("light") ? "light" : "dark"
  );

  updateThemeIcon();
});

// Progress scroll
const progress = $("#scrollProgress");
const backTop = $("#backTop");
const sections = $$("main section[id]");

function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;

  progress.style.width =
    `${max > 0 ? (scrollY / max) * 100 : 0}%`;

  backTop.classList.toggle("show", scrollY > 500);

  let current = "beranda";

  sections.forEach(section => {
    if (scrollY >= section.offsetTop - 180) {
      current = section.id;
    }
  });

  $$(".nav-link").forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`
    );
  });
}

window.addEventListener("scroll", onScroll, {
  passive: true
});

onScroll();

// Tombol kembali ke atas
backTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// Cursor glow
const glow = $("#cursorGlow");

window.addEventListener("pointermove", event => {
  if (event.pointerType === "mouse") {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }
}, { passive: true });

// Animasi tilt kartu proyek
$$("[data-tilt]").forEach(card => {
  card.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || innerWidth < 900) return;

    const rect = card.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    card.style.transform =
      `rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

// Background partikel bergerak
const canvas = $("#particles");
const ctx = canvas.getContext("2d");

let particles = [];
let width = 0;
let height = 0;

function resizeCanvas() {
  const ratio = Math.min(devicePixelRatio || 1, 2);

  width = innerWidth;
  height = innerHeight;

  canvas.width = width * ratio;
  canvas.height = height * ratio;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.min(65, Math.floor(width / 18));

  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.28,
    vy: (Math.random() - 0.5) * 0.28,
    r: Math.random() * 1.6 + 0.5
  }));
}

function animateParticles() {
  ctx.clearRect(0, 0, width, height);

  const light = document.body.classList.contains("light");

  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > width) p.vx *= -1;
    if (p.y < 0 || p.y > height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);

    ctx.fillStyle = light
      ? "rgba(115,90,190,.25)"
      : "rgba(174,155,255,.48)";

    ctx.fill();

    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j];
      const dx = p.x - q.x;
      const dy = p.y - q.y;
      const distance = Math.hypot(dx, dy);

      if (distance < 105) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);

        ctx.strokeStyle = light
          ? `rgba(115,90,190,${.12 * (1-distance/105)})`
          : `rgba(155,123,255,${.17 * (1-distance/105)})`;

        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
    }
  });

  requestAnimationFrame(animateParticles);
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  animateParticles();
}