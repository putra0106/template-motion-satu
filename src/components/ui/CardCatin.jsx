import { Children } from "react";

export default function CardCatin({ fotoCatin, namaLengkapCatin, children }) {
  return (
    <div className="relative  min-h-screen flex flex-col items-center justify-center px-6 py-16 z-30 ">
      {/* bingkai oval + foto mempelai */}
      <div className="relative bg-white w-64 h-80 md:w-72 md:h-96 rounded-full overflow-hidden border-[6px] border-rose-50 shadow-xl ring-1 ring-rose-200/50">
        <img
          src={fotoCatin}
          alt="Foto Mempelai"
          className="w-full h-full object-cover"
        />
      </div>

      {/* nama mempelai */}
      <h2
        className="mt-8 font-serif text-3xl md:text-4xl  tracking-wide text-center mb-4"
        style={{ color: "var(--color-black)" }}>
        {namaLengkapCatin}
      </h2>
      <p
        className="mt-2 text-sm md:text-base  italic text-center"
        style={{ color: "var(--color-black)" }}>
        {children}
      </p>
    </div>
  );
}
