import Image from "next/image";
import React from "react";
import { FaCheck } from "react-icons/fa";

const steps = [
  "Klikom na dugme preuzmite našu aplikaciju i instalirajte je na telefonu.",
  "Sasvim jednostavno naručite vožnju i pratite gde se nalazi vozilo i kojom brzinom dolazi.",
  "U svakom trenutku znate gde je vaše vozilo i koliko mu treba da dođe do vas.",
  "Izađite da sačekate vozilo tek kada vidite da se približilo.",
];

const Aplikacija = () => {
  return (
    <section className="section-y bg-white">
      <div className="container mx-auto px-4 lg:px-10">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-cool-green-dark to-emerald-950 p-8 text-white shadow-soft lg:p-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cool-green/30 blur-3xl" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-green-200">
                Mobilna aplikacija
              </p>
              <h2 className="text-3xl font-bold tracking-tight lg:text-5xl">
                Cool Taksi Niš aplikacija
              </h2>
              <ul className="mt-8 space-y-4">
                {steps.map((step) => (
                  <li key={step} className="flex gap-3 text-lg text-green-50">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20">
                      <FaCheck className="text-xs" />
                    </span>
                    {step}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-center gap-4">
              <a
                href="https://play.google.com/store/apps/details?id=com.AMEGA.cnis&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
                className="block transition-transform hover:scale-105"
              >
                <Image
                  src={"/Google_Play.svg"}
                  width={250}
                  height={80}
                  alt="Cool Taxi Niš Android aplikacija - preuzmite na Google Play"
                  className="h-[72px] w-[240px]"
                  loading="lazy"
                />
              </a>
              <a
                href="https://apps.apple.com/us/app/cool-taxi-ni%C5%A1/id6478986375"
                target="_blank"
                rel="noopener noreferrer"
                className="block transition-transform hover:scale-105"
              >
                <Image
                  src={"/App_Store.svg"}
                  width={250}
                  height={80}
                  alt="Cool Taxi Niš iOS aplikacija - preuzmite na App Store"
                  className="h-[72px] w-[240px]"
                  loading="lazy"
                />
              </a>
              <p className="text-center text-sm text-green-100">
                Preuzmite Cool Taxi aplikaciju za Android ili iPhone
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Aplikacija;
