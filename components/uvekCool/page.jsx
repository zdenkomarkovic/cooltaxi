import React from "react";
import { TfiMapAlt } from "react-icons/tfi";
import { CiCreditCard2 } from "react-icons/ci";
import { IoCarSportOutline } from "react-icons/io5";
import { FaPaw, FaWifi } from "react-icons/fa6";
import { PiPiggyBankLight } from "react-icons/pi";

const features = [
  {
    icon: TfiMapAlt,
    title: "Vožnje van grada",
    text: "Vozimo do okolnih sela, gradova, do Beograda i dalje u inostranstvo.",
  },
  {
    icon: CiCreditCard2,
    title: "Plaćanje karticom",
    text: "U našim vozilima postoji mogućnost plaćanja karticom.",
  },
  {
    icon: IoCarSportOutline,
    title: "Naša flota",
    text: "Naša flota se sastoji većinski od hibridnih i električnih vozila.",
  },
  {
    icon: PiPiggyBankLight,
    title: "Plaćanje preko računa",
    text: "Naše usluge možete platiti i preko računa.",
  },
  {
    icon: FaWifi,
    title: "Wi-Fi u vozilima",
    text: "U svim našim vozilima imate mogućnost korišćenja Wi-Fi interneta.",
  },
  {
    icon: FaPaw,
    title: "Pet friendly",
    text: "Vaši krzneni članovi porodice su dobrodošli.",
  },
];

const UvekCool = () => {
  return (
    <section className="section-y bg-white">
      <div className="container mx-auto px-4 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Zašto mi</p>
          <h2 className="section-title">
            Uvek birajte <span className="text-cool-green-dark">Cool</span>{" "}
            Taksi Niš
          </h2>
          <p className="section-lead mx-auto">
            Udobna vožnja, jasne cene i usluga prilagođena vama - od kratke
            vožnje po gradu do putovanja van zemlje.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card card-hover p-7">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-cool-green-dark">
                <Icon className="text-3xl" />
              </div>
              <h3 className="text-xl font-bold text-ink">{title}</h3>
              <p className="mt-2 leading-relaxed text-gray-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UvekCool;
