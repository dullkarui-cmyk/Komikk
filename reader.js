// Gambar disimpan di folder komik/reborn/bagian-N agar tetap cocok dengan folder yang sudah diunggah.
// Nama yang tampil di website menggunakan EPISODE, bukan Bagian.
const pages = document.getElementById("pages");
const totalSlides = 24;
const maxEpisodes = 30; // Tambah angka ini jika jumlah episode melebihi 30.
const params = new URLSearchParams(location.search);
const currentEpisode = Math.max(1, Math.min(maxEpisodes, Number(params.get("episode")) || 1));

// Folder fisik tetap bernama bagian-N supaya Episode 1 yang sudah diunggah tidak perlu dipindah.
const imageFolder = episode => `komik/reborn/bagian-${episode}/`;
const episodeUrl = episode => `reader.html?episode=${episode}`;

function setNav(id, target) {
  const link = document.getElementById(id);
  if (target < 1 || target > maxEpisodes) {
    link.href = "#";
    link.setAttribute("aria-disabled", "true");
  } else {
    link.href = episodeUrl(target);
    link.removeAttribute("aria-disabled");
  }
}

function showPages() {
  const folder = imageFolder(currentEpisode);
  const label = `EPISODE ${currentEpisode}`;
  document.getElementById("episodeHeading").textContent = `${label} · Geser ke bawah untuk membaca`;
  document.getElementById("episodeStatus").textContent = `REBORN · ${label}`;
  document.getElementById("bottomLabel").textContent = label;

  ["prevTop", "prevBottom"].forEach(id => setNav(id, currentEpisode - 1));
  ["nextTop", "nextBottom"].forEach(id => setNav(id, currentEpisode + 1));

  const select = document.getElementById("episodeSelect");
  for (let n = 1; n <= maxEpisodes; n++) {
    const option = document.createElement("option");
    option.value = String(n);
    option.textContent = `EPISODE ${n}`;
    option.selected = n === currentEpisode;
    select.appendChild(option);
  }
  select.onchange = () => { location.href = episodeUrl(Number(select.value)); };

  pages.innerHTML = "";
  for (let i = 1; i <= totalSlides; i++) {
    const number = String(i).padStart(2, "0");
    const img = document.createElement("img");
    img.className = "page-image";
    img.src = `${folder}slide-${number}.jpg`;
    img.alt = `${label}, Slide ${i}`;
    img.loading = i <= 2 ? "eager" : "lazy";
    img.onerror = () => img.remove();
    pages.appendChild(img);
  }

  setTimeout(() => {
    if (!pages.querySelector("img")) {
      pages.innerHTML = `<div class="empty-state"><strong>${label} belum tersedia.</strong>
      Pastikan gambar slide-01.jpg sampai slide-24.jpg sudah diunggah ke folder
      <b>${folder}</b>.</div>`;
    }
  }, 1200);
}
showPages();
