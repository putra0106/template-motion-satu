import { useState } from "react";
import { SHEET_API_URL } from "../lib/config";

// kirim data ke Google Apps Script Web App (lihat GOOGLE_SHEET_SETUP.md)
export default function useSheetSubmit() {
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  async function submit(sheetName, data) {
    if (!SHEET_API_URL) {
      console.warn(
        "VITE_SHEET_API_URL belum diisi. Lihat GOOGLE_SHEET_SETUP.md untuk setup.",
      );
      setStatus("error");
      return { ok: false, error: "SHEET_API_URL belum diatur" };
    }

    setStatus("loading");

    try {
      // mode "no-cors" + Content-Type "text/plain" supaya request dianggap
      // "simple request" oleh browser (Apps Script Web App tidak bisa
      // merespons preflight OPTIONS), jadi body di-parse manual di sisi Apps Script.
      await fetch(SHEET_API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ sheet: sheetName, ...data }),
      });

      setStatus("success");
      return { ok: true };
    } catch (error) {
      setStatus("error");
      return { ok: false, error: error.message };
    }
  }

  return { submit, status };
}
