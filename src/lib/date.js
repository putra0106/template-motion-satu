const HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const BULAN = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

// "2026-02-22" -> "Minggu, 22 Februari 2026"
export function formatTanggalLengkap(tanggal) {
  const d = new Date(`${tanggal}T00:00:00`);
  return `${HARI[d.getDay()]}, ${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`;
}

// gabungkan tanggal ("2026-02-22") + jam ("08:00") jadi Date lokal
export function gabungTanggalJam(tanggal, jam) {
  return new Date(`${tanggal}T${jam}:00`);
}

function formatUntukCalendar(date) {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}

// bangun link "Tambah ke Google Calendar"
export function buildGoogleCalendarUrl({
  judul,
  deskripsi,
  lokasi,
  mulai,
  selesai,
}) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: judul,
    details: deskripsi,
    location: lokasi,
    dates: `${formatUntukCalendar(mulai)}/${formatUntukCalendar(selesai)}`,
  });

  return `https://www.google.com/calendar/render?${params.toString()}`;
}
