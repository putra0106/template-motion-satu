// assets galeri (sementara pakai aset yang sudah ada, ganti dengan foto asli nanti)
import gallerySatu from "../assets/gallerySatu.webp";
import galleryDua from "../assets/galleryDua.webp";
import galleryTiga from "../assets/galleryTiga.webp";
import galleryEmpat from "../assets/galleryEmpat.webp";
import galleryLima from "../assets/galleryLima.webp";
import galleryEnam from "../assets/galleryEnam.webp";

const dataEvent = {
  // nama lengkap
  pengantinWanita: "Lulu Luhung Rengganis",
  pengantinPria: "Ananda Putra Azriel Arkariko",

  //   nama panggilan:
  panggilanWanite: "Lulu",
  panggilanPria: "Ariel",

  // orang tua wanite
  ibuCatinWanita: "Unay Sunarsih",
  ayahCatinWanita: "Iing Sapari",

  // orang tua laki
  ibuCatinPria: "Sitta Wildanun Azizia",
  ayahCatinPria: "Isman Pibriko",

  //   acara
  date: "22-02-2026",
  tempat: "Gedung GSG Baitul Makmur",
};

// detail acara akad & resepsi — TODO: ganti dengan data asli
const akad = {
  tanggal: "2026-02-22", // format YYYY-MM-DD
  jamMulai: "08:00",
  jamSelesai: "10:00",
  tempat: "Gedung GSG Baitul Makmur",
  alamat: "Jl. Contoh Raya No. 123, Kec. Contoh, Kota Bandung, Jawa Barat",
  // ganti dengan link "Bagikan" dari Google Maps lokasi acara kamu
  mapsUrl: "https://maps.app.goo.gl/contohLinkMaps",
};

const resepsi = {
  tanggal: "2026-02-22",
  jamMulai: "11:00",
  jamSelesai: "14:00",
  tempat: "Gedung GSG Baitul Makmur",
  alamat: "Jl. Contoh Raya No. 123, Kec. Contoh, Kota Bandung, Jawa Barat",
  mapsUrl: "https://maps.app.goo.gl/contohLinkMaps",
};

// rekening untuk kado pernikahan — TODO: ganti dengan nomor rekening asli
const rekening = [
  {
    bank: "BCA",
    atasNama: dataEvent.panggilanWanite,
    noRekening: "1234567890",
  },
  {
    bank: "Mandiri",
    atasNama: dataEvent.panggilanPria,
    noRekening: "0987654321",
  },
];

// galeri foto — TODO: ganti dengan foto asli (taruh di src/assets/gallery lalu import di sini)
const galeriFoto = [
  gallerySatu,
  galleryDua,
  galleryTiga,
  galleryEmpat,
  galleryLima,
  galleryEnam,
];

export { dataEvent, akad, resepsi, rekening, galeriFoto };
