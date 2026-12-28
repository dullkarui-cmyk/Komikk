// Upload manual: simpan gambar episode ke folder komik/reborn/bagian-1/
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
    img.alt = `Bagian 1, Slide ${index + 1}`;
    img.loading = index < 2 ? "eager" : "lazy";
    img.onerror = () => img.remove();
    pages.appendChild(img);
  });

  // Jika belum ada gambar, tampilkan petunjuk upload.
  setTimeout(() => {
    if (!pages.querySelector("img")) {
      pages.innerHTML = `<div class="empty-state"><strong>Komik belum diunggah.</strong>
      Tambahkan gambar bernama slide-01.jpg sampai slide-24.jpg ke folder
      <b>komik/reborn/bagian-1/</b>, lalu unggah ulang website.</div>`;
    }
  }, 700);
}
showPages();