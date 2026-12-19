import {
  FaPlaneDeparture,
  FaHotTub,
  FaMountain,
  FaSkiing,
  FaGlobeEurope,
  FaCity,
  FaLandmark,
  FaMapMarkedAlt,
} from "react-icons/fa";

const icons = {
  beograd: FaLandmark,
  "beograd-aerodrom": FaPlaneDeparture,
  "vrnjacka-banja": FaHotTub,
  zlatibor: FaMountain,
  kopaonik: FaSkiing,
  "aerodrom-nis": FaPlaneDeparture,
  skoplje: FaGlobeEurope,
  sofija: FaGlobeEurope,
  sokobanja: FaHotTub,
  pirot: FaCity,
  "novi-sad": FaLandmark,
};

// Ikona destinacije u zaobljenom okviru (zamena za emoji)
export default function DestIcon({ slug, size = "h-14 w-14 text-2xl" }) {
  const Icon = icons[slug] || FaMapMarkedAlt;
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-2xl bg-ink text-accent ${size}`}
    >
      <Icon />
    </span>
  );
}
