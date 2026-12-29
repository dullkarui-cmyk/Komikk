// Gambar EPISODE 1 tetap disimpan di folder bagian-1 agar file lama tidak perlu dipindahkan.
const pages = document.getElementById("pages");
const folder = "komik/reborn/bagian-1/";
const totalSlides = 24;

function showPages() {
  const images = [];

  for (let i = 1; i <= totalSlides; i++) {
    const number = String(i).padStart(2, "0");
    images.push(`${folder}slide-${number}.jpg`);
  }

  pages.innerHTML = "";

  images.forEach((src, index) => {
    const img = document.createElement("img");
    img.className = "page-image";
    img.src = src;
    img.alt = `EPISODE 1, Slide ${index + 1}`;
    img.loading = index < 2 ? "eager" : "lazy";
    img.onerror = () => img.remove();
    pages.appendChild(img);
  });

  setTimeout(() => {
    if (!pages.querySelector("img")) {
      pages.innerHTML = `<div class="empty-state">
        <strong>Komik belum berhasil dimuat.</strong>
        Pastikan gambar bernama slide-01.jpg sampai slide-24.jpg berada di folder
        <b>komik/reborn/bagian-1/</b>.
      </div>`;
    }
  }, 1200);
}

showPages();
