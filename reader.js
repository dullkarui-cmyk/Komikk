// Navigasi episode REBORN. Setiap bagian memakai folder EPISODE-N dan slide-01.jpg s.d. slide-24.jpg.
const pages = document.getElementById("pages");
const totalSlides = 24;
const maxPart = 50; // Naikkan angka ini jika sudah menambahkan bagian lebih dari 30.
const params = new URLSearchParams(location.search);
let currentPart = Math.max(1, Math.min(maxPart, Number(params.get("EPISODE")) || 1));

const partFolder = n => `komik/reborn/bagian-${n}/`;
const partUrl = n => `reader.html?EPISODE=${n}`;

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
  document.getElementById("bottomLabel").textContent = `EPISODE ${currentPart}`;

  ["prevTop", "prevBottom"].forEach(id => setNav(id, currentPart - 1));
  ["nextTop", "nextBottom"].forEach(id => setNav(id, currentPart + 1));

  const select = document.getElementById("partSelect");
  select.innerHTML = "";
  for (let n = 1; n <= maxPart; n++) {
    const option = document.createElement("option");
    option.value = String(n);
    option.textContent = `EPISODE ${n}`;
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
      pages.innerHTML = `<div class="empty-state"><strong>Bagian ${currentPart} belum tersedia.</strong>
      Pastikan gambar slide-01.jpg sampai slide-24.jpg sudah diunggah ke folder
      <b>${folder}</b>. Jika bagian ini belum dibuat, pilih bagian lain dari daftar.</div>`;
    }
  }, 1200);
}
showPages();

// WATERMARK OTOMATIS KOMIKK
const watermarkStyle = document.createElement("style");

watermarkStyle.textContent = `
.page-image {
  position: relative;
}

#pages .watermark-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 5;
  background-image: repeating-linear-gradient(
    -35deg,
    transparent 0px,
    transparent 130px,
    rgba(255,255,255,0.20) 131px,
    rgba(255,255,255,0.20) 133px,
    transparent 134px,
    transparent 260px
  );
}

#pages .watermark-layer::after {
  content: "KOMIKK";
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255,255,255,0.25);
  font-size: clamp(24px, 7vw, 55px);
  font-weight: 900;
  letter-spacing: 8px;
  transform: rotate(-35deg);
}
`;

document.head.appendChild(watermarkStyle);
// Memasang watermark pada setiap gambar komik
const watermarkObserver = new MutationObserver(() => {
  document.querySelectorAll("#pages img.page-image").forEach(img => {
    if (img.parentElement.classList.contains("watermark-wrap")) return;

    const wrapper = document.createElement("div");
    wrapper.className = "watermark-wrap";

    img.parentNode.insertBefore(wrapper, img);
    wrapper.appendChild(img);

    const layer = document.createElement("div");
    layer.className = "watermark-layer";
    wrapper.appendChild(layer);
  });
});

watermarkObserver.observe(document.getElementById("pages"), {
  childList: true
#pages .watermark-wrap {
  position: relative;
  width: 100%;
  line-height: 0;
}

#pages .watermark-wrap img {
  display: block;
  width: 100%;
  height: auto;
}
});
