import React from "react";
import { FaPhoneAlt, FaViber, FaClock, FaRoute, FaSuitcase, FaAward } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

const numbers = [
  { href: "tel:19711", label: "19711", icon: "phone" },
  { href: "tel:+381659719711", label: "065/97 197 11", logo: "/mts-logo.png", alt: "Cool Taxi Niš MTS kontakt telefon" },
  { href: "tel:+381691971111", label: "069/197 11 11", logo: "/yettel-logo.png", alt: "Cool Taxi Niš Yettel kontakt telefon" },
  { href: "tel:+381603219711", label: "060/32 197 11", logo: "/a1-logo.png", alt: "Cool Taxi Niš A1 kontakt telefon" },
];

const facts = [
  { icon: FaClock, title: "24/7", text: "Dostupni svakog dana" },
  { icon: FaRoute, title: "190 RSD", text: "Start vožnje" },
  { icon: FaSuitcase, title: "0 RSD", text: "Prtljag se ne naplaćuje" },
  { icon: FaAward, title: "Od 2000.", text: "Iskustvo u Nišu" },
];

const Hero = () => {
  return (
    <>
      <section className="hero relative min-h-[100svh] w-full overflow-hidden">
        <Image
          src="/B78A3898.jpg"
          fill
          alt="Cool Taxi Niš - profesionalni taxi prevoz u Nišu"
          className="object-cover object-[65%_center]"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/40" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-black/70 via-black/20 to-transparent md:block" />

        <div className="container relative z-10 flex min-h-[100svh] flex-col justify-end pb-24 pt-28 lg:pb-32">
          <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cool-green" />
            Sa vama od 28. juna 2000.
          </span>

          <h1 className="max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-7xl">
            Taxi Niš | Taksi Niš 24/7 -{" "}
            <span className="text-cool-green">Cool Taxi</span> taksi sa
            tradicijom
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-200 lg:text-xl">
            Pozovite i vozilo stiže u proseku za 5-10 minuta. Hibridna i
            električna vozila, jasan cenovnik i fiksne cene za duže relacije.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="tel:19711" className="btn btn-primary text-lg">
              <FaPhoneAlt /> Pozovi 19711
            </a>
            <a
              href="viber://contact?number=%2B381659719711"
              className="btn btn-viber text-lg"
            >
              <FaViber className="text-xl" /> Viber poruka
            </a>
            <Link
              href="/cenovnik"
              className="btn border border-white/30 bg-white/10 text-lg text-white backdrop-blur hover:bg-white/20"
            >
              Cenovnik
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {numbers.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-3.5 py-2 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-white/20"
              >
                {n.logo ? (
                  <span className="flex h-6 items-center rounded bg-white px-1">
                    <Image
                      src={n.logo}
                      width={40}
                      height={20}
                      alt={n.alt}
                      className="h-4 w-auto object-contain"
                    />
                  </span>
                ) : (
                  <FaPhoneAlt className="text-cool-green" />
                )}
                {n.label}
              </a>
            ))}
            <Link
              href="/taksi-nis-broj-telefona"
              className="inline-flex items-center gap-2 px-2 py-2 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              Svi brojevi telefona
            </Link>
          </div>
        </div>
      </section>

      <div className="container relative z-20 -mt-12 lg:-mt-14">
        <div className="grid grid-cols-2 gap-4 rounded-3xl bg-white p-5 shadow-soft lg:grid-cols-4 lg:p-7">
          {facts.map(({ icon: Icon, title, text, href }) => {
            const Wrapper = href ? "a" : "div";
            const extra = href
              ? { href, target: "_blank", rel: "noopener noreferrer", "aria-label": "Cool Taxi Niš recenzije na Google mapama" }
              : {};
            return (
            <Wrapper key={title} className="flex items-center gap-3" {...extra}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-xl text-accent">
                <Icon />
              </span>
              <div>
                <p className="text-lg font-bold leading-tight text-ink lg:text-xl">
                  {title}
                </p>
                <p className="text-sm leading-snug text-gray-500">{text}</p>
              </div>
            </Wrapper>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Hero;
