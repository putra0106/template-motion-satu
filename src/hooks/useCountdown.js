import { useEffect, useState } from "react";

export default function useCountdown(targetDate) {
  const target = new Date(targetDate).getTime();

  const calc = () => {
    const diff = target - Date.now();
    const isFinished = diff <= 0;

    return {
      days: isFinished ? 0 : Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: isFinished ? 0 : Math.floor(diff / (1000 * 60 * 60)) % 24,
      minutes: isFinished ? 0 : Math.floor(diff / (1000 * 60)) % 60,
      seconds: isFinished ? 0 : Math.floor(diff / 1000) % 60,
      isFinished,
    };
  };

  const [timeLeft, setTimeLeft] = useState(calc);

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(calc()), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return timeLeft;
}
