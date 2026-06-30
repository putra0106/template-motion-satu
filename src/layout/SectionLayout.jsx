// section layout untuk kalau backgroundnnya pake gambar
export default function SectionLayout({ children }) {
  return (
    <section className="relative w-full min-h-screen overflow-hidden mx-auto flex items-center justify-center flex-col">
      {" "}
      {children}
    </section>
  );
}
