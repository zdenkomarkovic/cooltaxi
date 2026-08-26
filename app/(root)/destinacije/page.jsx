import Link from "next/link";
import { destinationDetails } from "../../../constants";
import Breadcrumb from "../../../components/shared/breadcrumb/page";

export const metadata = {
  title: "Taxi Destinacije iz Niša - Beograd, Kopaonik, Zlatibor | Cool Taxi",
  description:
    "Taxi Niš ☎ 19711 - Pogledajte cene i informacije za najpopularnije destinacije iz Niša: Beograd, Aerodrom, Vrnjačka Banja, Zlatibor i Kopaonik. Fiksne cene, hibridna vozila.",
  keywords:
    "taxi niš destinacije, taksi niš beograd, taxi niš aerodrom, taxi niš vrnjačka banja, taxi niš zlatibor, taxi niš kopaonik, taxi nis, taksi nis",
  alternates: {
    canonical: "https://www.taxinis.rs/destinacije",
  },
  openGraph: {
    title: "Taxi Destinacije iz Niša - Cool Taxi",
    description:
      "Cene i informacije za najpopularnije taxi destinacije iz Niša - Beograd, Aerodrom, Vrnjačka Banja, Zlatibor i Kopaonik.",
    url: "https://www.taxinis.rs/destinacije",
    type: "website",
  },
};

export default function DestinacijePage() {
  return (
    <>
      <Breadcrumb />
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl lg:text-6xl font-bold text-center mb-6">
            Taxi <span className="text-cool-green">destinacije</span> iz Niša
          </h1>
          <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Cool Taxi Niš vozi na svim popularnim relacijama - od kratkih
            vožnji po gradu do dužih putovanja do Beograda, aerodroma, banja i
            planina. Fiksne cene, hibridna vozila, dostupni 24/7.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {destinationDetails.map((dest) => (
              <Link
                key={dest.slug}
                href={`/destinacije/${dest.slug}`}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow border-2 border-transparent hover:border-cool-green"
              >
                <div className="text-4xl mb-4 text-center">{dest.icon}</div>
                <p className="text-xl font-bold mb-2 text-center text-gray-900">
                  Taxi {dest.name}
                </p>
                <p className="text-gray-600 text-center mb-4">
                  {dest.duration} • {dest.distance}
                </p>
                <p className="text-cool-green font-bold text-center text-lg">
                  {dest.price} RSD
                </p>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/cenovnik"
              className="inline-block border-2 border-cool-green text-cool-green px-8 py-3 rounded-lg hover:bg-cool-green hover:text-white transition-all font-semibold"
            >
              Pogledajte cenovnik za sve destinacije
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
