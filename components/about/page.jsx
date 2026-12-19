import React from "react";
import Link from "next/link";
import { FaCheck } from "react-icons/fa";

const benefits = [
  {
    title: "Brza i sigurna usluga",
    text: "Naši vozači su licencirani profesionalci sa odličnim poznavanjem grada. Bez obzira na gužve ili vreme dana, uvek stižemo brzo i bezbedno.",
  },
  {
    title: "Ekološki prevoz",
    text: "Naša hibridna i električna vozila dokaz su naše posvećenosti zaštiti životne sredine.",
  },
  {
    title: "Dostupnost 24/7",
    text: "Bez obzira na doba dana, tu smo da vam pružimo najpouzdaniji taxi prevoz u Nišu.",
  },
  {
    title: "Udobnost i pouzdanost",
    text: "Garantujemo udobnu vožnju i pravovremeni dolazak na željenu lokaciju.",
  },
];

const stats = [
  { value: "2000.", label: "Sa vama od 28. juna" },
  { value: "24/7", label: "Dostupni svakog dana" },
  { value: "190 RSD", label: "Start vožnje" },
];

const About = () => {
  return (
    <section className="section-y bg-ink text-gray-300">
      <div className="container mx-auto px-4 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-cool-green">
              O nama
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-white lg:text-6xl">
              <span className="text-cool-green">Cool</span> Taxi Niš
            </h2>
            <p className="mt-6 text-xl leading-relaxed text-gray-200">
              Taxi sa tradicijom, vodeća taksi firma u Nišu koja vas pouzdano
              prevozi od 28. juna 2000. godine.
            </p>

            <dl className="mt-10 grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center"
                >
                  <dt className="text-xl font-bold text-white lg:text-2xl">
                    {s.value}
                  </dt>
                  <dd className="mt-1 text-xs text-gray-400 lg:text-sm">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-5 text-lg leading-relaxed">
            <p>
              Dobrodošli u{" "}
              <span className="font-semibold text-cool-green">Cool Taxi</span>.
              Sa više od dve decenije iskustva, izgradili smo reputaciju
              zasnovanu na profesionalizmu, tačnosti i brizi o našim putnicima.
              Ako tražite{" "}
              <span className="font-semibold text-white">taxi u Nišu</span>,
              Cool Taxi je pravi izbor za vas - uvek dostupni, ekološki
              osvešćeni i spremni da odgovorimo na sve vaše potrebe.
            </p>
            <p>
              Naša flota se sastoji od vozila{" "}
              <span className="font-semibold text-white">novije proizvodnje</span>
              , i to isključivo{" "}
              <span className="font-semibold text-white">
                hibridna i električna vozila
              </span>
              . Zahvaljujući njima, vaša vožnja nije samo tiha i udobna, već i
              ekološki odgovorna. Smanjenjem emisije štetnih gasova aktivno
              doprinosimo čistijem vazduhu u našem gradu. Saznajte više o našim{" "}
              <Link
                href="/blog"
                className="font-semibold text-cool-green underline underline-offset-2 hover:text-white"
              >
                uslugama i novostima na našem blogu
              </Link>
              .
            </p>
          </div>
        </div>

        <h3 className="mb-8 mt-16 text-2xl font-bold text-white lg:text-3xl">
          Zašto odabrati Cool Taxi
        </h3>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <li
              key={b.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-cool-green text-ink">
                <FaCheck className="text-sm" />
              </span>
              <p className="font-bold text-white">{b.title}</p>
              <p className="mt-2 text-base leading-relaxed text-gray-400">
                {b.text}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-14 max-w-4xl space-y-5 text-lg leading-relaxed">
          <p>
            Kada god vam je potreban{" "}
            <span className="font-semibold text-white">taxi u Nišu</span>, naša
            firma je tu da odgovori na sve vaše potrebe - bilo da idete na
            posao, u šoping, na aerodrom ili se vraćate kući. Kao pouzdan{" "}
            <span className="font-semibold text-white">
              taxi prevoznik u Nišu
            </span>
            , nudimo <span className="font-semibold text-white">prvi taxi</span>{" "}
            koji stiže na poziv, sa{" "}
            <span className="font-semibold text-white">taxi cenama</span> koje
            su transparentne i povoljne. Pogledajte naš{" "}
            <Link
              href="/cenovnik"
              className="font-semibold text-cool-green underline underline-offset-2 hover:text-white"
            >
              detaljni cenovnik taxi vožnje
            </Link>{" "}
            za sve destinacije iz Niša.
          </p>
          <p>
            Naša misija je jasna - pružiti najbolji taxi prevoz u Nišu uz
            vrhunsku uslugu, ekološku odgovornost i zadovoljstvo naših
            putnika. Vaša sigurnost i udobnost su naš prioritet, a naš grad i
            njegovi ljudi - naša najveća motivacija.
          </p>
          <p className="text-xl font-bold text-white">
            Cool Taxi - jer vožnja može biti sigurna, ekološka i prijatna!
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
