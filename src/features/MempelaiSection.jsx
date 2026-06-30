import { useState } from "react";
import Background from "../components/ui/Background";
import SectionLayout from "../layout/SectionLayout";
import { dataEvent } from "../lib/placeholder";
import Ornament from "../components/ui/Ornament";

// asset
import bride from "@/assets/bride.webp";
import groom from "@/assets/groom.webp";
import CardCatin from "../components/ui/CardCatin";

export default function MempelaiSection() {
  return (
    <SectionLayout>
      <Ornament />
      <h2
        className="text-3xl tracking-wide mt-10"
        style={{
          fontFamily: "var(--font-header)",
          color: "var(--color-gold)",
        }}>
        Bridge & Groom
      </h2>

      {/* catin wanita */}
      <CardCatin fotoCatin={bride} namaLengkapCatin={dataEvent.pengantinWanita}>
        Putri ke 7 dari <br />
        <br />
        Alm Bapak {dataEvent.ayahCatinWanita} & <br /> Ibu{" "}
        {dataEvent.ibuCatinWanita}
      </CardCatin>

      <CardCatin fotoCatin={groom} namaLengkapCatin={dataEvent.pengantinPria}>
        Putra ke 1 dari <br />
        <br />
        Alm Bapak {dataEvent.ayahCatinPria} & <br /> Ibu{" "}
        {dataEvent.ibuCatinPria}
      </CardCatin>
    </SectionLayout>
  );
}
