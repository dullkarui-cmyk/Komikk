
const pages = document.getElementById("pages");

const params = new URLSearchParams(window.location.search);
let episode = parseInt(params.get("bagian")) || 1;

const totalSlides = 24;
const maxEpisode = 2;

function showPages() {
  pages.innerHTML = "";

  const folder = `komik/reborn/bagian-${episode}/`;

  for (let i = 1; i <= totalSlides; i++) {
    const number = String(i).padStart(2, "0");
    const img = document.createElement("img");

    img.className = "page-image";
    img.src = `${folder}slide-${number}.jpg`;
    img.alt = `Episode ${episode}, Slide ${i}`;
    img.loading = i <= 2 ? "eager" : "lazy";

    img.onerror = () => img.remove();

    pages.appendChild(img);
  }

  const title = document.querySelector(".reader-subtitle");
  if (title) title.textContent = `EPISODE ${episode}`;

  const current = document.querySelector("#currentEpisode");
  if (current) current.textContent = `EPISODE ${episode}`;

  const previous = document.querySelector("#prevEpisode");
  const next = document.querySelector("#nextEpisode");

  if (previous) {
    previous.disabled = episode <= 1;
    previous.onclick = () => changeEpisode(episode - 1);
  }

  if (next) {
    next.disabled = episode >= maxEpisode;
    next.onclick = () => changeEpisode(episode + 1);
  }
}

function changeEpisode(number) {
  if (number < 1 || number > maxEpisode) return;
  window.location.href = `reader.html?bagian=${number}`;
}

showPages();
