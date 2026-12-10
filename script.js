// ===== Effet machine à écrire =====
const roles = [
  "Futur Data Engineer 📊",
  "Développeur Python & SQL 🐍",
  "Certifié Snowflake ❄️",
  "Ex-stagiaire SYLVERSYS 🌍",
  "Certifié CS50 Harvard 🏅",
  "Créateur de jeux Roblox 🎮"
];
const typedEl = document.getElementById("typed");
let roleIdx = 0, charIdx = 0, deleting = false;

function typeLoop() {
  const current = roles[roleIdx];
  typedEl.textContent = current.slice(0, charIdx);
  if (!deleting) {
    charIdx++;
    if (charIdx > current.length) { deleting = true; setTimeout(typeLoop, 1600); return; }
  } else {
    charIdx--;
    if (charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; }
  }
  setTimeout(typeLoop, deleting ? 40 : 85);
}
typeLoop();

// ===== Particules =====
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function initParticles() {
  const count = Math.min(70, Math.floor(window.innerWidth / 18));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.6,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35
  }));
}
initParticles();

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of particles) {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(148, 163, 184, 0.45)";
    ctx.fill();
  }
  // lignes entre particules proches
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i], b = particles[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 110) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(124, 58, 237, ${0.14 * (1 - d / 110)})`;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawParticles);
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  drawParticles();
}

// ===== Révélation au scroll =====
const observer = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("in-view");
      observer.unobserve(e.target);
    }
  }),
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal, .skill-col").forEach(el => observer.observe(el));

// ===== Compteurs animés =====
const statObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    statObserver.unobserve(e.target);
    const el = e.target;
    const target = +el.dataset.count;
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}, { threshold: 0.6 });
document.querySelectorAll(".stat-num").forEach(el => statObserver.observe(el));

// ===== Filtres projets =====
const filterBtns = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    projects.forEach(p => {
      p.classList.toggle("hidden", f !== "all" && p.dataset.cat !== f);
    });
  });
});

// ===== Navigation ======
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

// lien actif selon la section visible
const sections = document.querySelectorAll("section[id]");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.querySelectorAll("a").forEach(a =>
        a.classList.toggle("active", a.getAttribute("href") === `#${e.target.id}`)
      );
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => sectionObserver.observe(s));

// ===== Bouton retour en haut =====
const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => {
  backTop.classList.toggle("show", window.scrollY > 500);
});
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ===== Année du footer =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Visionneuse de certificats (lightbox) =====
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");

document.querySelectorAll(".cert-zoom").forEach(btn => {
  btn.addEventListener("click", () => {
    lightboxImg.src = btn.dataset.img;
    lightboxImg.alt = btn.getAttribute("aria-label") || "Certificat agrandi";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  });
});

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = "";
  document.body.style.overflow = "";
}
lightbox.addEventListener("click", e => {
  if (e.target !== lightboxImg) closeLightbox();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
});

// ===== Formulaire de contact (mailto pré-rempli) =====
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

function setNote(msg, isError) {
  if (!formNote) return;
  formNote.textContent = msg;
  formNote.classList.toggle("error", !!isError);
}

if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(contactForm);
    const val = k => (data.get(k) || "").toString().trim();
    const nom = val("nom"), email = val("email"), message = val("message");
    const sujet = val("sujet") || "Message depuis le portfolio";

    if (!nom || !email || !message) {
      setNote("Merci de renseigner votre nom, votre email et votre message.", true);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNote("Cette adresse email ne semble pas valide.", true);
      return;
    }

    const corps = `${message}

—
${nom} — ${email}`;
    window.location.href =
      "mailto:ndiayejonathan2@gmail.com?subject=" + encodeURIComponent(sujet) +
      "&body=" + encodeURIComponent(corps);
    setNote("Votre messagerie s'ouvre avec le message pré-rempli ✉️", false);
  });
}
