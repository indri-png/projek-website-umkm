// =======================
// Modul galeri.js (ES6)
// =======================

// 1) Arrow Function
const tampilkanNama = (nama) => {
    const output = document.getElementById("nama-produk");
    output.textContent = `Produk: ${nama}`;
};

// 2) Default Parameter
const aktifkanHover = (element, kelas = "hover-aktif") => {
    element.classList.add(kelas);
};

// 3) Template Literal + 4) Destructuring
const saatKlik = ({ target }) => {
    const nama = target.dataset.produk;
    tampilkanNama(nama);
};

// Ambil semua gambar
// 5) ES6: querySelectorAll + forEach + let/const
const semuaGambar = document.querySelectorAll(".foto-produk");

semuaGambar.forEach((img) => {
    // Saat gambar diklik
    img.addEventListener("click", saatKlik);

    // Hover masuk
    img.addEventListener("mouseenter", () => aktifkanHover(img));

    // Hover keluar
    img.addEventListener("mouseleave", () => {
        img.classList.remove("hover-aktif");
    });
});
