// Navigasi episode REBORN. Setiap episode memakai folder episode-N dan slide-01.jpg s.d. slide-24.jpg.
const pages = document.getElementById("pages");
const totalSlides = 24;
const maxPart = 100; // Naikkan angka ini jika sudah menambahkan episode lebih dari 100.
const params = new URLSearchParams(location.search);
let currentPart = Math.max(1, Math.min(maxPart, Number(params.get("episode")) || 1));

const partFolder = n => `komik/reborn/bagian-${n}/`;
const partUrl = n => `reader.html? episode=${n}`;

function setNav(id, target) {
  const link = document.getElementById(id);
  if (target < 1 || target > maxPart) {
    link.href = "#";
    link.setAttribute("aria-disabled", "true");
  } else {
    link.href = partUrl(target);
    link.removeAttribute("aria-disabled");
  }
}

function showPages() {
  const folder = partFolder(currentPart);
  document.getElementById("partHeading").textContent =
    `Episode ${currentPart} · Geser ke bawah untuk membaca`;
  document.getElementById("partStatus").textContent = `REBORN · BAGIAN ${currentPart}`;
  document.getElementById("bottomLabel").textContent = `Episode ${currentPart}`;

  ["prevTop", "prevBottom"].forEach(id => setNav(id, currentPart - 1));
  ["nextTop", "nextBottom"].forEach(id => setNav(id, currentPart + 1));

  const select = document.getElementById("partSelect");
  select.innerHTML = "";
  for (let n = 1; n <= maxPart; n++) {
    const option = document.createElement("option");
    option.value = String(n);
    option.textContent = `Episode ${n}`;
    if (n === currentPart) option.selected = true;
    select.appendChild(option);
  }
  select.onchange = () => location.href = partUrl(Number(select.value));

  pages.innerHTML = "";
  let loaded = 0;
  for (let i = 1; i <= totalSlides; i++) {
    const number = String(i).padStart(2, "0");
    const img = document.createElement("img");
    img.className = "page-image";
    img.src = `${folder}slide-${number}.jpg`;
    img.alt = `Episode ${currentPart}, Slide ${i}`;
    img.loading = i <= 2 ? "eager" : "lazy";
    img.onload = () => { loaded++; };
    img.onerror = () => img.remove();
    pages.appendChild(img);
  }

  setTimeout(() => {
    if (!pages.querySelector("img")) {
      pages.innerHTML = `<div class="empty-state"><strong>Episode ${currentPart} belum tersedia.</strong>
      Pastikan gambar slide-01.jpg sampai slide-24.jpg sudah diunggah ke folder
      <b>${folder}</b>. Jika bagian ini belum dibuat, pilih bagian lain dari daftar.</div>`;
    }
  }, 1200);
}
showPages();
