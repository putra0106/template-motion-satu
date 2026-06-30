import Ornament from "../components/ui/Ornament";

export default function DoaSection() {
  return (
    <div
      style={{ color: "var(--color-dark )" }}
      className="flex flex-col items-center gap-6 px-6 py-12 max-w-xl mx-auto text-center">
      {/* ornamen */}
      <Ornament />

      <h2
        className="text-3xl tracking-wide"
        style={{
          fontFamily: "var(--font-header)",
          color: "var(--color-gold)",
        }}>
        A & L
      </h2>

      <p className="text-2xl md:text-3xl leading-[2.3] px-2">
        وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا
        لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَّوَدَّةً وَّرَحْمَةً ۗ
        اِنَّ فِيْ ذٰلِكَ لَاٰيٰتٍ لِّقَوْمٍ يَّتَفَكَّرُوْنَ
      </p>

      <p
        className="text-sm md:text-base italic leading-relaxed opacity-80 max-w-md"
        style={{ fontFamily: "var(--font-sub-header)" }}>
        "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan
        pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan
        merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan
        sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda
        (kebesaran Allah) bagi kaum yang berpikir."
      </p>

      <span
        className="text-xs tracking-[0.25em] uppercase"
        style={{ color: "var(--color-gold)" }}>
        — QS. Ar-Rum: 21 —
      </span>
    </div>
  );
}
