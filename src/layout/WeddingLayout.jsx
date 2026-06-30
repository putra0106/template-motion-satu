import { useEffect, useState } from "react";
import DoaSection from "../features/DoaSection";
import HeroSection from "../features/HeroSection";
import MempelaiSection from "../features/MempelaiSection";
import EventSection from "../features/EventSection";
import GallerySection from "../features/GallerySection";
import RsvpSection from "../features/RsvpSection";
import WeddingGiftSection from "../features/WeddingGiftSection";
import WishesSection from "../features/WishesSection";

// HARUS sama dengan delay ".konten-setelah-hero" di CSS (9s = 9000ms)
const HERO_ANIMATION_DURATION = 9000;

export default function WeddingLayout({ isOpenAnimation }) {
  useEffect(() => {
    // selama belum dibuka ATAU animasi hero masih jalan → scroll dikunci
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    if (!isOpenAnimation) return;

    const timer = setTimeout(() => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }, HERO_ANIMATION_DURATION);

    return () => clearTimeout(timer);
  }, [isOpenAnimation]);

  // jaga-jaga: kalau komponen unmount, pastikan scroll gak ketinggalan terkunci
  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <>
      <HeroSection isOpen={isOpenAnimation} />

      <div className={isOpenAnimation ? "konten-setelah-hero" : "opacity-0"}>
        <DoaSection />
        <MempelaiSection />
        <EventSection />
        <GallerySection />
        <RsvpSection />
        <WeddingGiftSection />
        <WishesSection />
      </div>
    </>
  );
}
