import { useState } from "react";
import { Send, CheckCircle2, TextAlignCenter } from "lucide-react";

import Ornament from "../components/ui/Ornament";
import Button from "../components/ui/Button";
import useScrollReveal from "../hooks/useScrollReveal";
import useSheetSubmit from "../hooks/useSheetSubmit";

const JUMLAH_TAMU_OPTIONS = [1, 2, 3, 4];

function SectionWrapper({ refProp, isVisible, children }) {
  return (
    <div
      ref={refProp}
      className={`reveal-up ${isVisible ? "is-visible" : ""} flex flex-col items-center gap-6 px-6 py-16`}>
      <Ornament />
      <h2
        className="text-3xl"
        style={{
          fontFamily: "var(--font-header)",
          color: "var(--color-gold)",
        }}>
        Konfirmasi Kehadiran
      </h2>
      {children}
    </div>
  );
}

export default function RsvpSection() {
  const [ref, isVisible] = useScrollReveal();
  const { submit, status } = useSheetSubmit();
  const [form, setForm] = useState({
    nama: "",
    konfirmasi: "Hadir",
    jumlahTamu: 1,
  });

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.nama.trim()) return;

    await submit("RSVP", form);
  }

  if (status === "success") {
    return (
      <SectionWrapper refProp={ref} isVisible={isVisible}>
        <div className="flex flex-col items-center gap-3 text-center">
          <CheckCircle2 size={40} style={{ color: "var(--color-gold)" }} />
          <p className="font-semibold" style={{ color: "var(--color-dark)" }}>
            Terima kasih, {form.nama}. Konfirmasi kehadiran kamu sudah kami
            terima.
          </p>
        </div>
      </SectionWrapper>
    );
  }

  return (
    <SectionWrapper refProp={ref} isVisible={isVisible}>
      <p
        className="text-sm italic text-center max-w-xs -mt-2"
        style={{ color: "var(--color-dark)" }}>
        Bagi tamu undangan yang akan hadir, silakan isi konfirmasi berikut.
      </p>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label
            className="text-xs tracking-widest uppercase"
            style={{ color: "var(--color-gold)" }}>
            Nama
          </label>
          <input
            required
            type="text"
            value={form.nama}
            onChange={(e) => updateField("nama", e.target.value)}
            placeholder="Tulis nama lengkap"
            className="invitation-input"
          />
        </div>

        <div className="flex flex-col gap-2">
          <span
            className="text-xs tracking-widest uppercase"
            style={{ color: "var(--color-gold)" }}>
            Konfirmasi Kehadiran
          </span>
          <div className="flex gap-3">
            {["Hadir", "Tidak Hadir"].map((option) => (
              <label
                key={option}
                className={`option-pill ${form.konfirmasi === option ? "is-active" : ""}`}>
                <input
                  type="radio"
                  name="konfirmasi"
                  value={option}
                  checked={form.konfirmasi === option}
                  onChange={() => updateField("konfirmasi", option)}
                  className="sr-only"
                />
                {option}
              </label>
            ))}
          </div>
        </div>

        {form.konfirmasi === "Hadir" && (
          <div className="flex flex-col gap-1">
            <label
              className="text-xs tracking-widest uppercase"
              style={{ color: "var(--color-gold)" }}>
              Jumlah Tamu
            </label>
            <select
              value={form.jumlahTamu}
              onChange={(e) =>
                updateField("jumlahTamu", Number(e.target.value))
              }
              className="invitation-input">
              {JUMLAH_TAMU_OPTIONS.map((n) => (
                <option key={n} value={n}>
                  {n} Orang
                </option>
              ))}
            </select>
          </div>
        )}

        {status === "error" && (
          <p className="text-xs text-center" style={{ color: "#b3261e" }}>
            Konfirmasi gagal terkirim. Pastikan VITE_SHEET_API_URL sudah diatur,
            lalu coba lagi.
          </p>
        )}

        <Button
          className="flex gap-10"
          content={status === "loading" ? "Mengirim..." : "Kirim Konfirmasi"}
          icon={<Send size={18} />}
        />
      </form>
    </SectionWrapper>
  );
}
