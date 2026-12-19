import Link from "next/link";
import { destinationDetails } from "../../../constants";
import Breadcrumb from "../../../components/shared/breadcrumb/page";
import DestIcon from "../../../components/shared/destIcon/page";

export const metadata = {
  title: "Taxi Destinacije iz Niša - Beograd, Skoplje, Sofija, Zlatibor | Cool Taxi",
  description:
    "Taxi Niš ☎ 19711 - Pogledajte cene i informacije za najpopularnije destinacije iz Niša: Beograd, aerodromi, Skoplje, Sofija, Novi Sad, Vrnjačka Banja, Sokobanja, Zlatibor i Kopaonik. Fiksne cene, hibridna vozila.",
  alternates: {
    canonical: "https://www.taxinis.rs/destinacije",
  },
  openGraph: {
    title: "Taxi Destinacije iz Niša - Cool Taxi",
    description:
      "Cene i informacije za najpopularnije taxi destinacije iz Niša - Beograd, aerodromi, Skoplje, Sofija, Vrnjačka Banja, Zlatibor, Kopaonik i druge.",
    url: "https://www.taxinis.rs/destinacije",
    type: "website",
    images: [{ url: 'https://www.taxinis.rs/cool_logo.png', width: 1675, height: 1675, alt: 'Cool Taxi Niš' }],
      },
};

export default function DestinacijePage() {
  return (
    <>
      <Breadcrumb />
      <div className="bg-gradient-to-b from-mint to-white">
        <div className="container mx-auto px-4 pb-20 pt-10 lg:px-10 lg:pt-14">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Rute i cene</p>
            <h1 className="section-title !text-4xl lg:!text-6xl">
              Taxi <span className="text-cool-green-dark">destinacije</span>{" "}
              iz Niša
            </h1>
            <p className="section-lead mx-auto">
              Cool Taxi Niš vozi na svim popularnim relacijama - od kratkih
              vožnji po gradu do dužih putovanja do Beograda, aerodroma, banja
              i planina. Fiksne cene, hibridna vozila, dostupni 24/7.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinationDetails.map((dest) => (
              <Link
                key={dest.slug}
                href={`/destinacije/${dest.slug}`}
                className="card card-hover block p-6"
              >
                <div className="mb-4">
                  <DestIcon slug={dest.slug} />
                </div>
                <p className="text-xl font-bold text-ink">Taxi {dest.name}</p>
                <p className="mt-1 text-gray-600">
                  {dest.duration} • {dest.distance}
                </p>
                <p className="mt-4 font-semibold text-cool-green-dark">
                  Cena u cenovniku
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/cenovnik" className="btn btn-secondary">
              Pogledajte cenovnik za sve destinacije
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
