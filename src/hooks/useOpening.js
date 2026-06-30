import { useEffect, useState } from "react";

const DEFAULT_GUEST = "Tamu Undangan";

export default function useOpening() {
  const [tamu, setTamu] = useState(DEFAULT_GUEST);
  const [isOpen, setIsOpen] = useState(false);
  const [openAnimation, setOpenAnimation] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nameParam = params.get("to");

    if (nameParam) {
      setTamu(decodeURIComponent(nameParam));
    }
  }, []);

  // opening btn
  const openBtn = () => {
    setOpenAnimation(true); // cover mulai fade-out
    setIsOpen(true); // Hero mulai entrance, di waktu yang sama
  };

  return { tamu, openBtn, isOpen, openAnimation };
}
