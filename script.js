// ===== Products (dummy text & placeholder photos — replace with real ones) =====
const products = [
  { name: "Freshly Ground Millet Idli Dosai Batter", emoji: "🥣", cats: "batter breakfast", tag: "Fresh Daily", price: "12.90", unit: "/ 1 kg", c1: "#fff6dc", c2: "#e0b45a", desc: "Lorem ipsum dolor sit amet, stone-ground every morning for soft idlis and crispy dosais." },
  { name: "Frozen Ragi Millet Chappathi", emoji: "🫓", cats: "frozen breakfast", tag: "Frozen", price: "9.50", unit: "/ 10 pcs", c1: "#f3d7b6", c2: "#9c5b2e", desc: "Consectetur adipiscing elit. Heat on a tawa and serve in under two minutes." },
  { name: "Frozen Millet Idlis", emoji: "⚪", cats: "frozen breakfast", tag: "Frozen", price: "8.90", unit: "/ 12 pcs", c1: "#fffaf0", c2: "#d8c39a", desc: "Sed do eiusmod tempor incididunt. Steam-ready, soft and fluffy idlis." },
  { name: "Sugar Free Millet Muesli", emoji: "🌾", cats: "muesli breakfast sugarfree", tag: "Sugar Free", gold: true, price: "15.90", unit: "/ 400 g", c1: "#f7ecc8", c2: "#b89640", desc: "Ut labore et dolore magna aliqua. Crunchy, wholesome and naturally sweet-free." },
  { name: "Millet Honey Muesli", emoji: "🍯", cats: "muesli breakfast", tag: "Bestseller", price: "16.90", unit: "/ 400 g", c1: "#fde9a6", c2: "#d39a1c", desc: "Ut enim ad minim veniam. Toasted millet clusters with golden honey." },
  { name: "Millet Chocolate Muesli", emoji: "🍫", cats: "muesli breakfast treats", tag: "Kids' Favourite", price: "17.90", unit: "/ 400 g", c1: "#e8c9a8", c2: "#6b3a1e", desc: "Quis nostrud exercitation. Rich cocoa crunch made with millets." },
  { name: "Millet Rava Uppuma Mix", emoji: "🍲", cats: "breakfast", tag: "Ready in 5 min", gold: true, price: "7.90", unit: "/ 500 g", c1: "#fff2c4", c2: "#d2a43c", desc: "Duis aute irure dolor. Just add hot water and tempering for a quick uppuma." },
  { name: "Millet Chocolates", emoji: "🍬", cats: "treats", tag: "New", price: "11.90", unit: "/ box of 12", c1: "#f0cfc0", c2: "#7a2a1e", desc: "Excepteur sint occaecat. Guilt-less chocolate bites with a millet crunch." },
];

const grid = document.getElementById("productGrid");
grid.innerHTML = products.map((p, i) => `
  <article class="card reveal" data-cats="${p.cats}" style="transition-delay:${(i % 4) * 80}ms">
    <div class="card__img">
      <span class="tag ${p.gold ? "tag--gold" : ""}">${p.tag}</span>
      <div class="photo" style="--c1:${p.c1};--c2:${p.c2}"><em>${p.emoji}</em></div>
    </div>
    <div class="card__body">
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="card__foot">
        <span class="price">RM ${p.price} <small>${p.unit}</small></span>
        <button class="add" aria-label="Add ${p.name} to cart">+</button>
      </div>
    </div>
  </article>`).join("");

// ===== Filters =====
const filterBtns = document.querySelectorAll("#filters button");
function applyFilter(f) {
  filterBtns.forEach(b => b.classList.toggle("active", b.dataset.filter === f));
  document.querySelectorAll(".card").forEach(c => {
    const show = f === "all" || c.dataset.cats.split(" ").includes(f);
    c.classList.toggle("hide", !show);
    if (show) { c.classList.remove("in"); requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add("in"))); }
  });
}
filterBtns.forEach(b => b.addEventListener("click", () => applyFilter(b.dataset.filter)));
document.querySelectorAll(".cat").forEach(c => c.addEventListener("click", () => {
  applyFilter(c.dataset.filter);
}));

// ===== Cart counter + toast =====
let count = 0;
const cart = document.querySelector(".cart"), toast = document.getElementById("toast");
grid.addEventListener("click", e => {
  if (!e.target.classList.contains("add")) return;
  document.getElementById("cartCount").textContent = ++count;
  cart.classList.remove("bump"); void cart.offsetWidth; cart.classList.add("bump");
  toast.classList.add("show"); clearTimeout(toast.t);
  toast.t = setTimeout(() => toast.classList.remove("show"), 1600);
});

// ===== 3D tilt on cards =====
grid.addEventListener("mousemove", e => {
  const card = e.target.closest(".card"); if (!card) return;
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
});
grid.addEventListener("mouseout", e => {
  const card = e.target.closest(".card");
  if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
});

// ===== Scroll reveal =====
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
}), { threshold: .15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// ===== Counters =====
const cio = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target, end = +el.dataset.count, suf = el.dataset.suffix || "";
  const t0 = performance.now();
  (function tick(t) {
    const k = Math.min((t - t0) / 1600, 1), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
    el.textContent = v.toLocaleString() + suf;
    if (k < 1) requestAnimationFrame(tick);
  })(t0);
  cio.unobserve(el);
}), { threshold: .6 });
document.querySelectorAll("[data-count]").forEach(el => cio.observe(el));

// ===== Sticky nav style + mobile menu =====
const nav = document.getElementById("nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 40), { passive: true });
const links = document.getElementById("navLinks");
document.getElementById("burger").addEventListener("click", () => links.classList.toggle("open"));
links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));

// ===== Falling millet grains =====
const grains = document.querySelector(".grains");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (let i = 0; i < 18; i++) {
    const g = document.createElement("i");
    const s = 0.6 + Math.random() * 0.8;
    g.style.left = Math.random() * 100 + "vw";
    g.style.transform = `scale(${s})`;
    g.style.animationDuration = 14 + Math.random() * 16 + "s";
    g.style.animationDelay = -Math.random() * 30 + "s";
    grains.appendChild(g);
  }
}

// ===== Testimonial slider =====
const slides = document.querySelector(".slides"), dots = document.getElementById("dots");
const n = slides.children.length; let idx = 0;
for (let i = 0; i < n; i++) {
  const b = document.createElement("button"); b.setAttribute("aria-label", "Review " + (i + 1));
  b.onclick = () => go(i); dots.appendChild(b);
}
function go(i) { idx = i; slides.style.transform = `translateX(-${i * 100}%)`; [...dots.children].forEach((d, j) => d.classList.toggle("active", j === i)); }
go(0); setInterval(() => go((idx + 1) % n), 5000);

document.getElementById("year").textContent = new Date().getFullYear();
