/* ============ EDIT HERE ============ */
const SETTINGS = {
  whatsapp: "916383829789",
  logo: "assets/images/makhana-house-logo.webp",
  email: "",     // shown in Contact + footer only when filled
  address: "",   // shown only when filled
  instagram: "", youtube: "", facebook: ""   // paste full URLs; empty = hidden
};
/* Confirmed prices (₹) and pack sizes */
const PRICE = { raw: 250, pouch: 130, tin: 189 };
const SIZE  = { raw: "200g", pouch: "", tin: "55g" };   // pouch size: add here once confirmed, e.g. "50g"
const IMG = "assets/images/";
const RAW_IMAGES = [
  { file: "raw-makhana-200g-yellow-pack.webp", label: "Yellow pack" },
  { file: "raw-makhana-200g-premium-teal-pack.webp", label: "Premium teal pack" }
];
/* pouch: image filename or null if no pouch exists for that flavour */
const FLAVOURS = [
  { name: "Barbeque",                tin: "tin-barbeque-55g.webp",               pouch: null },
  { name: "Peri Peri",               tin: "tin-peri-peri-55g.webp",              pouch: "pouch-peri-peri.webp" },
  { name: "Himalayan Salt & Pepper", tin: "tin-himalayan-salt-pepper-55g.webp",  pouch: "pouch-himalayan-salt-pepper.webp" },
  { name: "Cheddar Cheese",          tin: "tin-cheddar-cheese-55g.webp",         pouch: null },
  { name: "Onion & Cream",           tin: "tin-onion-cream-55g.webp",            pouch: "pouch-onion-cream.webp" },
  { name: "Tangy Tomato",            tin: "tin-tangy-tomato-55g.webp",           pouch: null },
  { name: "Achari",                  tin: "tin-achari-55g.webp",                 pouch: "pouch-achari.webp" }
];
/* =================================== */
const $ = id => document.getElementById(id);
const waLink = m => "https://wa.me/" + SETTINGS.whatsapp + "?text=" + encodeURIComponent(m);
const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const LABEL = { tin: "Tin bottle", pouch: "Pouch" };

/* logo */
const logoHTML = `<img src="${SETTINGS.logo}" width="1661" height="1002" alt="Makhana House – Pop. Crunch. Repeat.">`;
["logo", "flogo"].forEach(id => $(id).innerHTML = logoHTML);

/* raw collection */
(function () {
  let cur = 0;
  const el = $("raw");
  const msg = () => `Hi Makhana House, I am interested in Raw Makhana (${SIZE.raw}) – ₹${PRICE.raw}. Please share more details.`;
  el.innerHTML = `<div class="raw"><div><div class="pic"><img id="raw-img" src="${IMG}${RAW_IMAGES[0].file}" width="800" height="1000" alt="Makhana House Raw Makhana ${SIZE.raw} pouch" loading="lazy"></div>
   <div class="thumbs">${RAW_IMAGES.map((r, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}" aria-label="${r.label}"><img src="${IMG}${r.file}" alt="" loading="lazy"></button>`).join("")}</div></div>
   <div><h4>Raw Makhana</h4><p class="size">Pouch · ${SIZE.raw}</p><p class="price">₹${PRICE.raw}</p>
   <p>Plain, unflavoured makhana for snacking or your own recipes.</p><br>
   <a class="btn btn-plum" data-wa-live href="${waLink(msg())}" target="_blank" rel="noopener">Enquire on WhatsApp</a></div></div>`;
  el.addEventListener("click", e => {
    const b = e.target.closest(".thumbs button"); if (!b) return;
    cur = +b.dataset.i; $("raw-img").src = IMG + RAW_IMAGES[cur].file;
    el.querySelectorAll(".thumbs button").forEach((x, i) => x.setAttribute("aria-pressed", i === cur));
  });
})();

/* flavoured collection */
const grid = $("flavours");
function render(card, f, mode) {
  const price = PRICE[mode], size = SIZE[mode];
  card.dataset.mode = mode;
  const img = card.querySelector("img");
  img.src = IMG + f[mode]; img.alt = `Makhana House ${f.name} Makhana ${LABEL[mode].toLowerCase()}`;
  card.querySelector(".badge").textContent = LABEL[mode];
  card.querySelector(".size").textContent = size ? `${LABEL[mode]} · ${size}` : LABEL[mode];
  card.querySelector(".price").textContent = "₹" + price;
  card.querySelector(".btn").href = waLink(`Hi Makhana House, I am interested in ${f.name} Makhana (${LABEL[mode]}${size ? ", " + size : ""}) – ₹${price}. Please share more details.`);
  card.querySelectorAll(".opts button").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === mode));
}
FLAVOURS.forEach((f, i) => {
  const card = document.createElement("article"); card.className = "card";
  const opts = f.pouch
    ? `<div class="opts" role="group" aria-label="Packaging"><button type="button" data-mode="tin" aria-pressed="true">Tin bottle</button><button type="button" data-mode="pouch" aria-pressed="false">Pouch</button></div>`
    : `<div class="opts single">Tin bottle only</div>`;
  card.innerHTML = `<div class="pic"><img width="480" height="600" ${i > 3 ? 'loading="lazy"' : ""} alt=""><span class="badge"></span></div>
   <div class="body"><h4>${esc(f.name)} Makhana</h4>${opts}<p class="size"></p><p class="price"></p>
   <a class="btn btn-plum" target="_blank" rel="noopener">Enquire on WhatsApp</a></div>`;
  card.addEventListener("click", e => { const b = e.target.closest(".opts button"); if (b) render(card, f, b.dataset.mode); });
  grid.appendChild(card); render(card, f, "tin");
});

/* links, contact, social, menu */
document.querySelectorAll("[data-wa]").forEach(a => a.href = waLink(a.dataset.wa));
[["c-email", "f-email", SETTINGS.email, v => `<a href="mailto:${v}">${v}</a>`], ["c-addr", "f-addr", SETTINGS.address, v => v]].forEach(([a, b, v, fn]) => {
  if (v) [a, b].forEach(id => { $(id).innerHTML = fn(v); $(id).hidden = false; });
});
$("social").innerHTML = [["Instagram", SETTINGS.instagram], ["YouTube", SETTINGS.youtube], ["Facebook", SETTINGS.facebook]]
  .filter(s => s[1]).map(s => `<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join("");
$("yr").textContent = new Date().getFullYear();
const burger = $("burger"), menu = $("menu");
burger.onclick = () => burger.setAttribute("aria-expanded", menu.classList.toggle("open"));
menu.addEventListener("click", e => { if (e.target.closest("a")) { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });
