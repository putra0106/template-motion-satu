import { useCallback, useEffect, useState } from "react";
import { SHEET_API_URL } from "../lib/config";

// ambil data (mis. daftar ucapan) dari Google Apps Script Web App
export default function useSheetFetch(sheetName) {
  const [data, setData] = useState([]);
  const [status, setStatus] = useState(() =>
    SHEET_API_URL ? "loading" : "error",
  );
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!SHEET_API_URL) return;

    let isCancelled = false;
    setStatus("loading");

    fetch(`${SHEET_API_URL}?sheet=${encodeURIComponent(sheetName)}`)
      .then((res) => res.json())
      .then((json) => {
        if (isCancelled) return;
        setData(Array.isArray(json.data) ? json.data : []);
        setStatus("success");
      })
      .catch((error) => {
        if (isCancelled) return;
        console.error("Gagal memuat data sheet:", error);
        setStatus("error");
      });

    return () => {
      isCancelled = true;
    };
  }, [sheetName, reloadKey]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  return { data, status, reload };
}
