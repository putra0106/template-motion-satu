import kingdom from "@/assets/kingdom.webp";

export default function Background() {
  return (
    <img
      src={kingdom}
      alt="background opening"
      className="absolute inset-0 w-full h-full object-cover z-0 scale"
    />
  );
}
