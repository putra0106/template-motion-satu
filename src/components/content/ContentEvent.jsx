import { useState } from "react";

import { dataEvent } from "../../lib/placeholder";
import { Mouse, Mail } from "lucide-react";
import Button from "../ui/Button";

export default function ContentEvent({
  namaTamu, // untuk opening
  content = false, // true = opening, false = hero
  onOpenInvitation, // saat tombol buka undangan di klik
  onOpenAnimation, // animasi saat tombol buka undangan di klik
}) {
  const [isContent, setIsContent] = useState(content);
  return (
    <div
      className={`${onOpenAnimation} relative z-[80] flex h-full min-h-screen flex-col items-center justify-center text-center gap-4`}
      style={{ color: "var(--color-dark)" }}>
      <span
        className="mb-3 text-xs md:text-sm tracking-[0.35em]"
        style={{ fontFamily: "var(--font-sub-header)" }}>
        Pernikahan
      </span>
      <h1
        className="text-6xl md:text-8xl leading-none "
        style={{ fontFamily: "var(--font-header)" }}>
        {dataEvent.panggilanWanite} & <br /> {dataEvent.panggilanPria}
      </h1>

      <p className="font-semibold text-lg">
        {dataEvent.date.replaceAll("-", " · ")}
      </p>
      {isContent ? (
        <div className="flex flex-col gap-3">
          <div>
            <p
              className="font-bold text-xl"
              style={{ fontFamily: "var(--font-sub-header)" }}>
              Kepada Yth.
            </p>
            <p className="text-base md:text-lg font-medium">{namaTamu}</p>
          </div>
          <Button
            content={"Buka Undangan"}
            icon={<Mail />}
            onClick={onOpenInvitation}
          />
        </div>
      ) : (
        <Mouse size={42} className="mouse-float" />
      )}
    </div>
  );
}
