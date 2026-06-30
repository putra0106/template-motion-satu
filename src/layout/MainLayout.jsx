import OpeningSection from "../features/OpeningSection";
import HeroSection from "../features/HeroSection";
import useOpening from "../hooks/useOpening";
import WeddingLayout from "./WeddingLayout";

export default function MainLayout() {
  const { isOpen, openBtn, openAnimation, tamu } = useOpening();

  return (
    <div className="mx-auto min-h-screen w-full max-w-[430px] bg-white relative">
      {!isOpen && (
        <OpeningSection
          tamu={tamu}
          onOpen={openBtn}
          openAnimation={openAnimation}
        />
      )}
      {isOpen && <WeddingLayout isOpenAnimation={isOpen} />}
    </div>
  );
}
