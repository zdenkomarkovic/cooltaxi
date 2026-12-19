import { notFound } from "next/navigation";
import Link from "next/link";
import { FaPhoneAlt } from "react-icons/fa";
import { destinationDetails } from "../../../../constants";
import Breadcrumb from "../../../../components/shared/breadcrumb/page";
import DestIcon from "../../../../components/shared/destIcon/page";

export function generateStaticParams() {
  return destinationDetails.map((d) => ({ destinacija: d.slug }));
}

export async function generateMetadata({ params }) {
  const { destinacija } = await params;
  const dest = destinationDetails.find((d) => d.slug === destinacija);
  if (!dest) return {};

  return {
    title: dest.price
      ? `${dest.shortLabel} - Cena ${dest.price} RSD | Cool Taxi`
      : `${dest.shortLabel} | Cool Taxi`,
    description: dest.metaDescription,
    alternates: {
      canonical: `https://www.taxinis.rs/destinacije/${dest.slug}`,
    },
    openGraph: {
      title: dest.price
        ? `${dest.shortLabel} - Cena ${dest.price} RSD`
        : dest.shortLabel,
      description: dest.metaDescription,
      url: `https://www.taxinis.rs/destinacije/${dest.slug}`,
      type: "website",
      images: [{ url: 'https://www.taxinis.rs/cool_logo.png', width: 1675, height: 1675, alt: 'Cool Taxi Niš' }],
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
            offers: dest.price
              ? {
                  "@type": "Offer",
                  price: dest.price.replace(".", ""),
                  priceCurrency: "RSD",
                }
              : undefined,
          }),
        }}
      />

      <Breadcrumb />

      <div className="bg-gradient-to-b from-mint to-white">
        <div className="container mx-auto px-4 pb-20 pt-10 lg:px-10 lg:pt-14">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <div className="mx-auto mb-5 flex w-fit rounded-2xl shadow-soft">
                <DestIcon slug={dest.slug} size="h-16 w-16 text-3xl" />
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-ink lg:text-6xl">
                Taxi Niš{" "}
                <span className="text-cool-green-dark">{dest.name}</span>
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600 lg:text-xl">
                {dest.intro}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3 lg:gap-6">
              {[
                dest.price
                  ? { label: "Cena", value: `${dest.price} RSD` }
                  : { label: "Cena", value: "Cenovnik →", href: "/cenovnik" },
                { label: "Udaljenost", value: dest.distance },
                { label: "Trajanje", value: dest.duration },
              ].map((item) => {
                const content = (
                  <>
                    <p className="text-sm font-semibold uppercase tracking-wide text-cool-green-dark">
                      {item.label}
                    </p>
                    <p className="mt-1 text-base font-bold text-ink lg:text-2xl">
                      {item.value}
                    </p>
                  </>
                );
                return item.href ? (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="card card-hover px-2 py-5 text-center"
                  >
                    {content}
                  </Link>
                ) : (
                  <div key={item.label} className="card px-2 py-5 text-center">
                    {content}
                  </div>
                );
              })}
            </div>

            <div className="mx-auto mt-12 max-w-3xl space-y-5 text-lg leading-relaxed text-gray-700">
              {dest.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {!dest.price && (
                <p>
                  <Link
                    href="/cenovnik"
                    className="font-semibold text-cool-green-dark hover:underline"
                  >
                    Cenu vožnje pogledajte u cenovniku →
                  </Link>
                </p>
              )}
            </div>

            <div className="relative mt-14 overflow-hidden rounded-3xl bg-gradient-to-br from-cool-green-dark to-emerald-950 p-8 text-center text-white shadow-soft lg:p-12">
              <p className="text-2xl font-bold lg:text-3xl">
                Rezervišite taxi za {dest.name} odmah
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href="tel:19711"
                  className="btn bg-white text-xl text-cool-green-dark hover:bg-green-50"
                >
                  <FaPhoneAlt /> 19711
                </a>
                <a
                  href="viber://contact?number=%2B381659719711"
                  className="btn btn-viber text-xl"
                >
                  Viber 065/97 197 11
                </a>
              </div>
              <p className="mt-4 text-green-100">Dostupni smo 24/7</p>
            </div>

            <div className="mt-16">
              <h2 className="mb-6 text-center text-2xl font-bold text-ink lg:text-3xl">
                Ostale popularne destinacije
              </h2>
              <div className="grid gap-3 md:grid-cols-2">
                {relatedDestinations.map((rd) => (
                  <Link
                    key={rd.slug}
                    href={`/destinacije/${rd.slug}`}
                    className="card card-hover flex items-center justify-between gap-3 px-5 py-4"
                  >
                    <span className="flex items-center gap-3 font-semibold text-ink">
                      <DestIcon slug={rd.slug} size="h-10 w-10 text-lg" />
                      Taxi {rd.name}
                    </span>
                    <span className="whitespace-nowrap font-bold text-cool-green-dark">
                      Cena u cenovniku →
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-10 text-center">
                <Link
                  href="/cenovnik"
                  className="font-semibold text-cool-green-dark hover:underline"
                >
                  Pogledajte kompletan cenovnik za sve destinacije →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
