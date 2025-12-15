// Memberi tahu mahasiswa bahwa script berhasil di-load
alert('Selamat datang di website profil UMKM Carliind Collection!');

// 1. Nama UMKM (variabel const)
const namaUMKM = 'Carliind Collection';
console.log('Nama UMKM:', namaUMKM);

// 2. Jumlah produk awal, lalu modifikasi dengan operator (let)
let jumlahProduk = 3;
console.log('Jumlah produk awal:', jumlahProduk);

jumlahProduk += 2; // menambah 2 produk baru
console.log('Setelah penambahan produk:', jumlahProduk);

// 3. Variabel lain (contoh: jumlah produk berdasarkan jenis)
let produkMinuman = 4;
let produkMakanan = 1;
let totalProduk = produkMinuman + produkMakanan;

console.log('Jumlah produk minuman:', produkMinuman);
console.log('Jumlah produk makanan:', produkMakanan);
console.log('Total produk saat ini:', totalProduk);

// Menampilkan alert tambahan
alert('Total produk UMKM ' + namaUMKM + ' sekarang adalah: ' + totalProduk);
