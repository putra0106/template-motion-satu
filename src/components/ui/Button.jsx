export default function Button({ content, onClick, icon }) {
  return (
    <button
      className="flex gap-2 px-6 py-2 rounded-full shadow-lg font-bold text-white cursor-pointer"
      style={{
        backgroundColor: "var(--color-btn)",
        fontFamily: "var(--font-sub-header)",
      }}
      onClick={onClick}>
      {icon} {content.toUpperCase()}
    </button>
  );
}
