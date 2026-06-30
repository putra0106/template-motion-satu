# Setup Google Sheet untuk RSVP & Ucapan

Form **RSVP** dan **Ucapan & Doa** di undangan ini mengirim data ke Google
Sheet lewat **Google Apps Script Web App** (gratis, tanpa server sendiri).

## 1. Buat Google Sheet

1. Buat Spreadsheet baru di [sheets.google.com](https://sheets.google.com).
2. Buat 2 sheet (tab) dengan nama **persis**:
   - `RSVP` — baris pertama (header): `Waktu | Nama | Konfirmasi | Jumlah Tamu`
   - `Ucapan` — baris pertama (header): `Waktu | Nama | Konfirmasi | Ucapan`

## 2. Tempel script

1. Di Spreadsheet, buka **Extensions → Apps Script**.
2. Hapus isi default, lalu tempel script berikut:

```javascript
function doPost(e) {
  var body = JSON.parse(e.postData.contents);
  var sheetName = body.sheet || "RSVP";
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(sheetName);

  if (sheetName === "RSVP") {
    sheet.appendRow([new Date(), body.nama, body.konfirmasi, body.jumlahTamu]);
  } else if (sheetName === "Ucapan") {
    sheet.appendRow([new Date(), body.nama, body.konfirmasi, body.ucapan]);
  }

  return ContentService.createTextOutput(
    JSON.stringify({ ok: true })
  ).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  var sheetName = (e.parameter && e.parameter.sheet) || "Ucapan";
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(sheetName);
  var rows = sheet.getDataRange().getValues();
  rows.shift(); // buang baris header

  var data = rows
    .filter(function (row) {
      return row[1]; // ada nama
    })
    .reverse() // terbaru di atas
    .map(function (row) {
      return {
        waktu: row[0],
        nama: row[1],
        konfirmasi: row[2],
        jumlahTamu: row[3],
        ucapan: row[3] || "",
      };
    });

  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, data: data })
  ).setMimeType(ContentService.MimeType.JSON);
}
```

3. Klik **Save** (ikon disket).

## 3. Deploy sebagai Web App

1. Klik **Deploy → New deployment**.
2. Pilih tipe **Web app**.
3. Isi:
   - **Execute as**: Me (akun kamu)
   - **Who has access**: Anyone
4. Klik **Deploy**, lalu izinkan akses (Authorize access) kalau diminta.
5. Salin **Web app URL** yang muncul (formatnya
   `https://script.google.com/macros/s/xxxxxxxx/exec`).

## 4. Pasang URL ke project

1. Salin file `.env.example` jadi `.env`.
2. Isi:
   ```
   VITE_SHEET_API_URL=https://script.google.com/macros/s/xxxxxxxx/exec
   ```
3. Restart `npm run dev`.

## Catatan

- Setiap kali kamu **edit script** Apps Script, kamu harus buat
  **deployment baru** (Deploy → Manage deployments → Edit → New version)
  supaya perubahan ikut terpakai.
- Form RSVP & Ucapan dikirim dengan mode `no-cors`, jadi browser tidak bisa
  membaca respons dari Apps Script — tapi data tetap masuk ke sheet selama
  request berhasil terkirim (status sukses ditampilkan setelah `fetch`
  selesai tanpa error jaringan).
- Daftar ucapan yang tampil di halaman wishes diambil lewat `doGet`, jadi
  pastikan deployment "Who has access" tetap **Anyone**.
