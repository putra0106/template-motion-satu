import { useState } from "react";
import { Gift, Copy, Check } from "lucide-react";

import Ornament from "../components/ui/Ornament";
import Button from "../components/ui/Button";
import useScrollReveal from "../hooks/useScrollReveal";
import { rekening } from "../lib/placeholder";

export default function WeddingGiftSection() {
  const [ref, isVisible] = useScrollReveal();
  const [isOpen, setIsOpen] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);

  async function handleCopy(noRekening, index) {
    try {
      await navigator.clipboard.writeText(noRekening);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (error) {
      console.error("Gagal menyalin nomor rekening:", error);
    }
  }

  return (
    <div
      ref={ref}
      className={`reveal-up ${isVisible ? "is-visible" : ""} flex flex-col items-center gap-6 px-6 py-16 text-center`}>
      <Ornament />
      <h2
        className="text-3xl"
        style={{
          fontFamily: "var(--font-header)",
          color: "var(--color-gold)",
        }}>
        Kado Pernikahan
      </h2>
      <p
        className="text-sm italic max-w-xs"
        style={{ color: "var(--color-dark)" }}>
        Doa restu dari Bapak/Ibu/Saudara/i merupakan karunia yang sangat berarti
        bagi kami. Namun jika memberi adalah ungkapan tanda kasih, kami akan
        senang hati menerimanya.
      </p>

      {!isOpen && (
        <Button
          content="Kirim Kado"
          icon={<Gift size={18} />}
          onClick={() => setIsOpen(true)}
        />
      )}

      {isOpen && (
        <div className="flex flex-col gap-3 w-full max-w-sm">
          {rekening.map((rek, index) => (
            <div
              key={rek.bank}
              className="rounded-xl border px-5 py-4 flex items-center justify-between gap-3"
              style={{ borderColor: "var(--color-gold)" }}>
              <div className="text-left">
                <p className="font-bold" style={{ color: "var(--color-dark)" }}>
                  {rek.bank}
                </p>
                <p
                  className="text-sm tracking-wide"
                  style={{ color: "var(--color-dark)" }}>
                  {rek.noRekening}
                </p>
                <p
                  className="text-xs opacity-70"
                  style={{ color: "var(--color-dark)" }}>
                  a.n {rek.atasNama}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(rek.noRekening, index)}
                className="flex items-center gap-1 text-xs px-3 py-2 rounded-full shrink-0 cursor-pointer"
                style={{ backgroundColor: "var(--color-btn)", color: "white" }}>
                {copiedIndex === index ? (
                  <Check size={14} />
                ) : (
                  <Copy size={14} />
                )}
                {copiedIndex === index ? "Disalin" : "Salin"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
