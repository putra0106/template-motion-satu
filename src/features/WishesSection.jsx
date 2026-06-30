import { useState } from "react";
import { Send } from "lucide-react";

import Ornament from "../components/ui/Ornament";
import Button from "../components/ui/Button";
import useScrollReveal from "../hooks/useScrollReveal";
import useSheetSubmit from "../hooks/useSheetSubmit";
import useSheetFetch from "../hooks/useSheetFetch";

export default function WishesSection() {
  const [ref, isVisible] = useScrollReveal();
  const { submit, status } = useSheetSubmit();
  const {
    data: ucapanList,
    status: fetchStatus,
    reload,
  } = useSheetFetch("Ucapan");

  const [form, setForm] = useState({
    nama: "",
    konfirmasi: "Hadir",
    ucapan: "",
  });

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.nama.trim() || !form.ucapan.trim()) return;

    const result = await submit("Ucapan", form);
    if (result.ok) {
      setForm({ nama: "", konfirmasi: "Hadir", ucapan: "" });
      // beri sedikit delay karena Apps Script butuh waktu untuk menulis baris baru
      setTimeout(reload, 1000);
    }
  }

  return (
    <div
      ref={ref}
      className={`reveal-up ${isVisible ? "is-visible" : ""} flex flex-col items-center gap-6 px-6 py-16`}>
      <Ornament />
      <h2
        className="text-3xl"
        style={{
          fontFamily: "var(--font-header)",
          color: "var(--color-gold)",
        }}>
        Ucapan & Doa
      </h2>
      <p
        className="text-sm italic text-center max-w-xs -mt-2"
        style={{ color: "var(--color-dark)" }}>
        Berikan ucapan dan doa terbaik untuk kami.
      </p>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm flex flex-col gap-4">
        <input
          required
          type="text"
          placeholder="Nama"
          value={form.nama}
          onChange={(e) => updateField("nama", e.target.value)}
          className="invitation-input"
        />

        <div className="flex gap-3">
          {["Hadir", "Tidak Hadir"].map((option) => (
            <label
              key={option}
              className={`option-pill ${form.konfirmasi === option ? "is-active" : ""}`}>
              <input
                type="radio"
                name="konfirmasiUcapan"
                value={option}
                checked={form.konfirmasi === option}
                onChange={() => updateField("konfirmasi", option)}
                className="sr-only"
              />
              {option}
            </label>
          ))}
        </div>

        <textarea
          required
          rows={3}
          placeholder="Tulis ucapan dan doa..."
          value={form.ucapan}
          onChange={(e) => updateField("ucapan", e.target.value)}
          className="invitation-input resize-none"
        />

        {status === "error" && (
          <p className="text-xs text-center" style={{ color: "#b3261e" }}>
            Ucapan gagal terkirim, silakan coba lagi.
          </p>
        )}

        <Button
          content={status === "loading" ? "Mengirim..." : "Kirim Ucapan"}
          icon={<Send size={18} />}
        />
      </form>

      <div className="w-full max-w-sm flex flex-col gap-3 mt-2 max-h-80 overflow-y-auto pr-1">
        {fetchStatus === "loading" && (
          <p className="text-xs text-center opacity-60">Memuat ucapan...</p>
        )}
        {fetchStatus === "error" && (
          <p className="text-xs text-center opacity-60">
            Belum bisa memuat ucapan. Pastikan VITE_SHEET_API_URL sudah diatur.
          </p>
        )}
        {fetchStatus === "success" && ucapanList.length === 0 && (
          <p className="text-xs text-center opacity-60">
            Belum ada ucapan, jadilah yang pertama.
          </p>
        )}
        {ucapanList.map((item, index) => (
          <div
            key={`${item.nama}-${index}`}
            className="rounded-xl px-4 py-3"
            style={{ backgroundColor: "rgba(227,206,139,0.15)" }}>
            <div className="flex items-center justify-between gap-2">
              <p
                className="font-semibold text-sm"
                style={{ color: "var(--color-dark)" }}>
                {item.nama}
              </p>
              <span
                className="text-[10px] uppercase tracking-wide shrink-0"
                style={{ color: "var(--color-gold)" }}>
                {item.konfirmasi}
              </span>
            </div>
            <p className="text-sm mt-1" style={{ color: "var(--color-dark)" }}>
              {item.ucapan}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
