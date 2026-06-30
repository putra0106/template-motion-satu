// assets
import bungaKananAtas from "@/assets/bungaKananAtas.webp";
import bungaKananBawah from "@/assets/bungaKananBawah.webp";
import bungaKiriBawah from "@/assets/bungaKiriBawah.webp";
import bungaKiriAtas from "@/assets/bungaKiriAtas.webp";

// data
import { dataEvent } from "../lib/placeholder";

// custom hook
import useGuest from "../hooks/useOpening";

// react hook
import { useEffect } from "react";

// componentes
import Button from "../components/ui/Button";
import { Mail } from "lucide-react";
import ContentEvent from "../components/content/ContentEvent";
import Background from "../components/ui/Background";

export default function OpeningSection({ tamu, onOpen, openAnimation }) {
  return (
    <div
      className={` absolute inset-0 z-50 overflow-hidden ${openAnimation ? "opening-out" : ""}`}>
      {/* Background  kerajaan*/}
      <Background />
      {/* overlay putih setelah semua animasi masuk selesai */}
      <div
        className={` absolute inset-0 w-full h-full bg-white z-10 pointer-events-none opacity-50`}
      />

      {/* bunga atas */}
      <img
        src={bungaKananAtas}
        alt=""
        className=" absolute  z-20 top-[-100px] right-[-20px]"
      />

      {/* bunga bawah */}
      <img
        src={bungaKananBawah}
        alt=""
        className=" absolute  z-20 bottom-[-80px] right-[-10px]"
      />
      {/* bunga kanans */}
      {/* bunga kiri */}
      <img
        src={bungaKiriAtas}
        alt=""
        className=" absolute  z-20 top-[-130px] left-[-90px] scale-75"
      />

      {/* bunga kiri */}
      <img
        src={bungaKiriBawah}
        alt=""
        className=" absolute  z-20 left-[-40px] bottom-[-100px]"
      />

      {/* Content */}
      <ContentEvent namaTamu={tamu} content={true} onOpenInvitation={onOpen} />
    </div>
  );
}
