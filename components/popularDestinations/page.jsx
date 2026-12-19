import React from "react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { destinationDetails } from "../../constants";
import DestIcon from "../shared/destIcon/page";

const blogLinks = [
  {
    href: "/blog/kako-izabrati-najbolji-taxi-nis",
    label: "Kako izabrati najbolji taxi u Nišu",
  },
  {
    href: "/blog/taxi-beogradski-aerodrom",
    label: "Taxi do Beogradskog aerodroma",
  },
  {
    href: "/blog/najbolje-banje-srbija-taxi",
    label: "Najbolje banje u Srbiji i taxi prevoz",
  },
  { href: "/blog/ekoloski-taxi-prevoz", label: "Ekološki taxi prevoz" },
  {
    href: "/blog/taxi-aerodrom-nis-konstantin-veliki",
    label: "Taxi do aerodroma Niš",
  },
  { href: "/blog/taxi-nis-skoplje-sofija", label: "Taxi Niš - Skoplje i Sofija" },
  {
    href: "/blog/cenovnik-taxi-nis-kako-se-racuna-cena",
    label: "Koliko košta taxi u Nišu",
  },
];

const PopularDestinations = () => {
  return (
    <section className="section-y bg-gray-50">
      <div className="container mx-auto px-4 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Rute i cene</p>
          <h2 className="section-title">
            Popularne{" "}
            <span className="text-cool-green-dark">taxi destinacije</span>
          </h2>
          <p className="section-lead mx-auto">
            Cool Taxi Niš - prvi taxi koji stiže na poziv. Pouzdan partner za
            sva vaša putovanja. Brz, siguran i ekološki prevoz 24/7.
          </p>
        </div>

        <div className="mt-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {destinationDetails.map((d) => (
              <Link
                key={d.slug}
                href={`/destinacije/${d.slug}`}
                className="card card-hover block p-6"
              >
                <div className="mb-4">
                  <DestIcon slug={d.slug} />
                </div>
                <p className="text-lg font-bold text-ink">Taxi {d.name}</p>
                <p className="mt-1 text-sm text-gray-600">
                  {d.duration} • {d.distance}
                </p>
                <p className="mt-3 font-semibold text-cool-green-dark">
                  Cena u cenovniku
                </p>
              </Link>
            ))}
          </div>
          <Link
            href="/cenovnik"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-cool-green-dark hover:underline"
          >
            Kompletan cenovnik <FaArrowRight className="text-sm" />
          </Link>
        </div>

        <div className="mt-16">
          <h3 className="mb-5 text-2xl font-bold text-ink">Saveti i vodiči</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {blogLinks.map((b) => (
              <Link
                key={b.href}
                href={b.href}
                className="card card-hover flex items-center justify-between gap-3 px-5 py-4 font-medium text-ink"
              >
                {b.label}
                <FaArrowRight className="shrink-0 text-sm text-cool-green" />
              </Link>
            ))}
          </div>
          <Link
            href="/blog"
            className="mt-5 inline-flex items-center gap-2 font-semibold text-cool-green-dark hover:underline"
          >
            Pročitajte blog <FaArrowRight className="text-sm" />
          </Link>
        </div>
      </div>

      {/* Strukturirani podaci za SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Popularne taxi destinacije iz Niša",
            description:
              "Cool Taxi Niš - prvi taxi koji stiže na poziv. Pouzdan taxi prevoz do svih destinacija. Brz, siguran i ekološki prevoz 24/7.",
            itemListElement: destinationDetails.map((d, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "Service",
                url: `https://www.taxinis.rs/destinacije/${d.slug}`,
                name: `Taxi ${d.name}`,
                description: d.shortLabel,
                provider: {
                  "@type": "LocalBusiness",
                  name: "Cool Taxi Niš",
                },
              },
            })),
          }),
        }}
      />
    </section>
  );
};

export default PopularDestinations;
