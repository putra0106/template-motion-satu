// assets
import langit from "@/assets/langit.webp";
import jalanIstana from "@/assets/jalanIstana.webp";
import istana from "@/assets/istana.webp";
import merpatiKiri from "@/assets/merpatiKiri.webp";
import merpatiKanan from "@/assets/merpatiKanan.webp";
import bungaKananAtas from "@/assets/bungaKananAtas.webp";
import bungaKananBawah from "@/assets/bungaKananBawah.webp";
import bungaKiriAtas from "@/assets/bungaKiriAtas.webp";
import bungaKiriBawah from "@/assets/bungaKiriBawah.webp";

// componetns
import ContentEvent from "../components/content/ContentEvent";

import { dataEvent } from "../lib/placeholder";
import { Mouse } from "lucide-react";
import SectionLayout from "../layout/SectionLayout";

export default function HeroSection({ isOpen }) {
  return (
    <SectionLayout>
      <div style={{ color: "var(--color-black)" }}>
        {/* Layer 1: Background langit — zoom out duluan */}
        <div
          className={`${isOpen ? "layer-zoom-bg" : ""} absolute inset-0 w-full h-full`}>
          <img
            src={langit}
            alt="background opening"
            className="sky-bg absolute inset-0 w-full h-full object-cover z-0"
          />
        </div>
        {/* Layer 2: Tangga + Istana — zoom out nyusul */}
        <div
          className={`${isOpen ? "layer-zoom-mid" : ""} absolute inset-0 w-full h-full`}>
          <img
            src={jalanIstana}
            alt="tangga istana"
            className={`${isOpen ? "fade-move-down-to-up-one" : "opacity-0"} absolute bottom-[-180px] w-full h-full object-cover z-40 scale-150`}
          />
          <img
            src={istana}
            alt="istana"
            className={`${isOpen ? "fade-move-down-to-up-two" : "opacity-0"} absolute bottom-0 inset-0 w-full h-full object-cover z-0`}
          />
        </div>
        {/* Layer 3: Merpati — zoom out paling akhir */}
        <div
          className={`${isOpen ? "layer-zoom-fg" : ""} absolute inset-0 w-full h-full`}>
          <img
            src={merpatiKiri}
            alt="merpati kiri"
            className={`${isOpen ? "fade-move-left-to-right" : "opacity-0"} absolute top-[-200px] left-[-100px] z-40 scale-25`}
          />
          <img
            src={merpatiKanan}
            alt="merpati kanan"
            className={`${isOpen ? "fade-move-right-to-left" : "opacity-0"} absolute top-[-150px] right-[-100px] z-50 scale-25`}
          />
        </div>
        {/* overlay putih setelah semua animasi masuk selesai */}
        <div
          className={`${isOpen ? "white-overlay-flash" : "opacity-0"} absolute inset-0 w-full h-full bg-white z-[60] pointer-events-none`}
        />
        {/* layer 4 : bunga — muncul setelah overlay putih, lalu bergoyang tertiup angin */}
        <div className="absolute z-[70] inset-0">
          {/* bunga kanan atas */}
          <img
            src={bungaKananAtas}
            alt=""
            className={`${isOpen ? "bunga-kanan-atas" : "opacity-0"} absolute top-[-100px] right-[-20px]`}
          />

          {/* bunga kanan bawah */}
          <img
            src={bungaKananBawah}
            alt=""
            className={`${isOpen ? "bunga-kanan-bawah" : "opacity-0"} absolute bottom-[-80px] right-[-10px]`}
          />

          {/* bunga kiri atas — scale dipindah ke wrapper biar gak ketimpa animasi rotate */}
          <div className="absolute top-[-200px] left-[-120px] scale-65">
            <img
              src={bungaKiriAtas}
              alt=""
              className={isOpen ? "bunga-kiri-atas" : "opacity-0"}
            />
          </div>

          {/* bunga kiri bawah */}
          <img
            src={bungaKiriBawah}
            alt=""
            className={`${isOpen ? "bunga-kiri-bawah" : "opacity-0"} absolute left-[-40px] bottom-[-100px]`}
          />
        </div>
      </div>
      {/* event conten */}
      <ContentEvent onOpenAnimation={isOpen ? "konten-hero" : "opacity-0"} />
    </SectionLayout>
  );
}
