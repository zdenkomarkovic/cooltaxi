import { notFound } from "next/navigation";
import Link from "next/link";
import { FaPhoneAlt } from "react-icons/fa";
import { destinationDetails } from "../../../../constants";
import Breadcrumb from "../../../../components/shared/breadcrumb/page";

export function generateStaticParams() {
  return destinationDetails.map((d) => ({ destinacija: d.slug }));
}

export async function generateMetadata({ params }) {
  const { destinacija } = await params;
  const dest = destinationDetails.find((d) => d.slug === destinacija);
  if (!dest) return {};

  return {
    title: `${dest.shortLabel} - Cena ${dest.price} RSD | Cool Taxi`,
    description: dest.metaDescription,
    keywords: `taxi niš ${dest.name.toLowerCase()}, taksi niš ${dest.name.toLowerCase()}, taxi nis ${dest.name.toLowerCase()}, prevoz niš ${dest.name.toLowerCase()}, cena taxi ${dest.name.toLowerCase()}`,
    alternates: {
      canonical: `https://www.taxinis.rs/destinacije/${dest.slug}`,
    },
    openGraph: {
      title: `${dest.shortLabel} - Cena ${dest.price} RSD`,
      description: dest.metaDescription,
      url: `https://www.taxinis.rs/destinacije/${dest.slug}`,
      type: "website",
    },
  };
}

export default async function DestinacijaPage({ params }) {
  const { destinacija } = await params;
  const dest = destinationDetails.find((d) => d.slug === destinacija);

  if (!dest) {
    notFound();
  }

  const relatedDestinations = destinationDetails.filter(
    (d) => d.slug !== dest.slug
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Taxi prevoz",
            name: dest.shortLabel,
            description: dest.metaDescription,
            provider: {
              "@type": "LocalBusiness",
              name: "Cool Taxi Niš",
              telephone: "+38119711",
              url: "https://www.taxinis.rs",
            },
            areaServed: [
              { "@type": "City", name: "Niš" },
              { "@type": "Place", name: dest.name },
            ],
            offers: {
              "@type": "Offer",
              price: dest.price.replace(".", ""),
              priceCurrency: "RSD",
            },
          }),
        }}
      />

      <Breadcrumb />

      <div className="container mx-auto px-4 lg:px-10 py-10 lg:py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl lg:text-6xl font-bold text-center mb-6">
            <span className="text-cool-green">{dest.icon} </span>
            Taxi Niš <span className="text-cool-green">{dest.name}</span>
          </h1>

          <p className="text-lg lg:text-xl text-gray-700 text-center mb-10">
            {dest.intro}
          </p>

          <div className="grid grid-cols-3 gap-3 lg:gap-6 mb-10">
            <div className="border-2 border-cool-green rounded-xl text-center py-4 px-2 bg-gray-50">
              <p className="text-cool-green font-semibold text-sm lg:text-lg">
                Cena
              </p>
              <p className="text-lg lg:text-3xl font-bold text-gray-900">
                {dest.price} RSD
              </p>
            </div>
            <div className="border-2 border-cool-green rounded-xl text-center py-4 px-2 bg-gray-50">
              <p className="text-cool-green font-semibold text-sm lg:text-lg">
                Udaljenost
              </p>
              <p className="text-lg lg:text-3xl font-bold text-gray-900">
                {dest.distance}
              </p>
            </div>
            <div className="border-2 border-cool-green rounded-xl text-center py-4 px-2 bg-gray-50">
              <p className="text-cool-green font-semibold text-sm lg:text-lg">
                Trajanje
              </p>
              <p className="text-lg lg:text-3xl font-bold text-gray-900">
                {dest.duration}
              </p>
            </div>
          </div>

          <div className="space-y-5 text-gray-800 text-[17px] lg:text-[20px] leading-relaxed mb-12">
            {dest.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="bg-gray-900 rounded-2xl p-8 lg:p-12 text-center mb-16">
            <p className="text-gray-100 text-xl lg:text-2xl font-bold mb-4">
              Rezervišite taxi za {dest.name} odmah
            </p>
            <a
              href="tel:+38119711"
              className="inline-flex items-center gap-3 bg-cool-green text-white px-8 py-4 rounded-lg text-xl lg:text-2xl font-bold hover:scale-105 transition-transform"
            >
              <FaPhoneAlt /> 19711
            </a>
            <p className="text-gray-300 mt-4">
              ili pozovite Viber na 065/97 197 11 - dostupni smo 24/7
            </p>
          </div>

          <div className="border-t pt-10">
            <h2 className="text-2xl lg:text-3xl font-bold mb-6 text-center">
              Ostale popularne destinacije
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {relatedDestinations.map((rd) => (
                <Link
                  key={rd.slug}
                  href={`/destinacije/${rd.slug}`}
                  className="flex items-center justify-between bg-white border-2 border-gray-100 hover:border-cool-green rounded-xl p-5 shadow-sm hover:shadow-md transition-all"
                >
                  <span className="font-semibold text-gray-900">
                    {rd.icon} Taxi {rd.name}
                  </span>
                  <span className="text-cool-green font-bold">
                    {rd.price} RSD →
                  </span>
                </Link>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link
                href="/cenovnik"
                className="text-cool-green font-semibold hover:underline"
              >
                Pogledajte kompletan cenovnik za sve destinacije →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
