"use client";

import { priceList } from "../../../constants";
import React, { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";
import Breadcrumb from "../../../components/shared/breadcrumb/page";

const tariffs = [
  { label: "Start", value: "190 RSD" },
  { label: "Tarifa 1", value: "70 RSD po kilometru" },
  { label: "Čekanje", value: "900 RSD / 1h" },
  { label: "Prtljag", value: "0 RSD - ne naplaćuje se" },
];

const Cenovnik = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPriceList = priceList.filter((route) =>
    route.pravac.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Breadcrumb />
      <div className="bg-gradient-to-b from-mint to-white">
        <div className="container mx-auto px-4 pb-16 pt-10 lg:px-10 lg:pt-14">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Cene i tarife</p>
            <h1 className="section-title !text-4xl lg:!text-6xl">
              Cenovnik <span className="text-cool-green-dark">Cool</span> Taxi
              Niš
            </h1>
            <p className="section-lead mx-auto">
              Fiksne cene za vožnje van Niša, bez skrivenih troškova. Za vožnje
              u gradu važi taksimetar.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
            <div className="card overflow-hidden">
              <div className="border-b border-gray-100 p-4 lg:p-5">
                <label className="relative block">
                  <span className="sr-only">Pretraži destinaciju</span>
                  <IoSearchOutline className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xl text-gray-400" />
                  <input
                    type="text"
                    placeholder="Pretraži destinaciju..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-12 pr-4 text-lg outline-none transition-colors focus:border-cool-green focus:bg-white"
                  />
                </label>
              </div>
              <div className="max-h-[640px] overflow-y-auto">
                <table className="w-full text-left text-base lg:text-lg">
                  <thead className="sticky top-0 bg-ink text-sm uppercase tracking-wide text-gray-200">
                    <tr>
                      <th className="w-14 px-4 py-3 text-center font-semibold">
                        RB.
                      </th>
                      <th className="px-4 py-3 font-semibold">
                        Česte destinacije
                      </th>
                      <th className="px-4 py-3 text-right font-semibold">
                        Cena
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPriceList.map((route, i) => (
                      <tr
                        key={route.pravac}
                        className="border-b border-gray-100 transition-colors odd:bg-white even:bg-gray-50/70 hover:bg-mint"
                      >
                        <td className="px-4 py-3 text-center text-gray-500">
                          {i + 1}
                        </td>
                        <td className="px-4 py-3 font-medium text-ink">
                          Niš - {route.pravac}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-right font-bold text-cool-green-dark">
                          {route.cena}{" "}
                          <span className="text-sm font-semibold text-gray-500">
                            RSD
                          </span>
                        </td>
                      </tr>
                    ))}
                    {filteredPriceList.length === 0 && (
                      <tr>
                        <td
                          colSpan={3}
                          className="px-4 py-10 text-center text-gray-500"
                        >
                          Nema rezultata. Pozovite nas na 19711 za cenu vožnje.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
              <div className="grid grid-cols-2 gap-4">
                {tariffs.map((t) => (
                  <div key={t.label} className="card p-5">
                    <p className="text-sm font-semibold uppercase tracking-wide text-cool-green-dark">
                      {t.label}
                    </p>
                    <p className="mt-1 font-bold text-ink">{t.value}</p>
                  </div>
                ))}
              </div>
              <a href="tel:19711" className="btn btn-primary w-full text-lg">
                <FaPhoneAlt /> Pozovi 19711
              </a>
              <p className="text-sm leading-relaxed text-gray-500">
                <strong className="text-gray-700">Napomena:</strong> Trudimo se
                da sve cene budu tačne i ažurne, ali zadržavamo pravo na
                izmene. Za najnovije informacije molimo vas da nas kontaktirate.
              </p>
            </aside>
          </div>

          <section className="mx-auto mt-16 max-w-3xl">
            <h2 className="text-2xl font-bold text-ink lg:text-3xl">
              Kako se obračunava cena taksija u Nišu
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-700">
              Vožnja u gradu obračunava se po taksimetru: start 190 RSD, a
              zatim 70 RSD po pređenom kilometru. Čekanje se naplaćuje 900 RSD
              po satu, a prtljag se ne naplaćuje. Za vožnje van Niša važe fiksne
              cene iz tabele iznad, koje su poznate unapred i ne zavise od
              saobraćaja.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-gray-700">
              Taxi možete pozvati 24 sata dnevno na broj 19711, na 065/97 197 11
              (Viber) ili preko Cool Taxi aplikacije.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Cenovnik;
