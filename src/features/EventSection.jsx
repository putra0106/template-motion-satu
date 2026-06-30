import { MapPin, CalendarPlus } from "lucide-react";

import Ornament from "../components/ui/Ornament";
import Button from "../components/ui/Button";
import CountdownTimer from "../components/ui/CountdownTimer";
import useScrollReveal from "../hooks/useScrollReveal";

import { akad, resepsi, dataEvent } from "../lib/placeholder";
import {
  formatTanggalLengkap,
  gabungTanggalJam,
  buildGoogleCalendarUrl,
} from "../lib/date";

function EventCard({ title, data }) {
  const mapsEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    `${data.tempat} ${data.alamat}`,
  )}&output=embed`;

  return (
    <div
      className="event-card w-full max-w-sm rounded-2xl border px-6 py-8 flex flex-col items-center gap-3 text-center"
      style={{
        borderColor: "var(--color-gold)",
        backgroundColor: "rgba(255,255,255,0.55)",
      }}>
      <Ornament />
      <h3
        className="text-3xl"
        style={{
          fontFamily: "var(--font-header)",
          color: "var(--color-gold)",
        }}>
        {title}
      </h3>

      <p className="font-semibold" style={{ color: "var(--color-dark)" }}>
        {formatTanggalLengkap(data.tanggal)}
      </p>
      <p className="text-sm" style={{ color: "var(--color-dark)" }}>
        {data.jamMulai} – {data.jamSelesai} WIB
      </p>

      <div
        className="h-px w-12"
        style={{ backgroundColor: "var(--color-gold)", opacity: 0.5 }}
      />

      <p className="font-medium" style={{ color: "var(--color-dark)" }}>
        {data.tempat}
      </p>
      <p
        className="text-sm opacity-80 leading-relaxed"
        style={{ color: "var(--color-dark)" }}>
        {data.alamat}
      </p>

      <div className="w-full h-36 rounded-xl overflow-hidden mt-1">
        <iframe
          title={`Lokasi ${title}`}
          src={mapsEmbedSrc}
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <a href={data.mapsUrl} target="_blank" rel="noreferrer" className="mt-2">
        <Button content="Buka Maps" icon={<MapPin size={18} />} />
      </a>
    </div>
  );
}

export default function EventSection() {
  const [ref, isVisible] = useScrollReveal();

  const akadMulai = gabungTanggalJam(akad.tanggal, akad.jamMulai);
  const akadSelesai = gabungTanggalJam(akad.tanggal, akad.jamSelesai);

  const calendarUrl = buildGoogleCalendarUrl({
    judul: `Pernikahan ${dataEvent.panggilanWanite} & ${dataEvent.panggilanPria}`,
    deskripsi: `Akad & Resepsi pernikahan ${dataEvent.panggilanWanite} & ${dataEvent.panggilanPria}`,
    lokasi: akad.alamat,
    mulai: akadMulai,
    selesai: akadSelesai,
  });

  return (
    <div
      ref={ref}
      className={`reveal-up ${isVisible ? "is-visible" : ""} flex flex-col items-center gap-8 px-6 py-16`}>
      <div className="flex flex-col items-center gap-3 text-center">
        <Ornament />
        <h2
          className="text-3xl"
          style={{
            fontFamily: "var(--font-header)",
            color: "var(--color-gold)",
          }}>
          Wedding Event
        </h2>
        <p
          className="text-sm italic max-w-xs"
          style={{ color: "var(--color-dark)" }}>
          Dengan memohon rahmat dan ridho Allah SWT, kami mengundang
          Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami.
        </p>
      </div>

      <div className="flex flex-col items-center gap-3">
        <span
          className="text-xs tracking-[0.3em] uppercase"
          style={{ color: "var(--color-gold)" }}>
          Menuju Hari Bahagia
        </span>
        <CountdownTimer target={akadMulai} />
      </div>

      <EventCard title="Akad Nikah" data={akad} />
      <EventCard title="Resepsi" data={resepsi} />

      <a href={calendarUrl} target="_blank" rel="noreferrer">
        <Button
          content="Tambah ke Kalender"
          icon={<CalendarPlus size={18} />}
        />
      </a>
    </div>
  );
}
