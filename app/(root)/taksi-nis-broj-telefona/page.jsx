import Link from "next/link";
import Image from "next/image";
import { FaPhoneAlt, FaViber, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Breadcrumb from "../../../components/shared/breadcrumb/page";

export const metadata = {
  title: "Taksi Niš broj telefona - 19711, 065/97 197 11 | Cool Taxi",
  description:
    "Taksi Niš broj telefona: 19711, 065/97 197 11 (MTS, Viber), 069/197 11 11 (Yettel), 060/32 197 11 (A1). Cool Taxi Niš radi 24/7, pozovite ili pošaljite Viber poruku.",
  alternates: {
    canonical: "https://www.taxinis.rs/taksi-nis-broj-telefona",
  },
  openGraph: {
    title: "Taksi Niš broj telefona - Cool Taxi",
    description:
      "Svi brojevi telefona Cool Taxi Niš: 19711, MTS, Yettel i A1. Dostupni 24 sata dnevno, 7 dana u nedelji.",
    url: "https://www.taxinis.rs/taksi-nis-broj-telefona",
    type: "website",
    images: [
      {
        url: "https://www.taxinis.rs/cool_logo.png",
        width: 1675,
        height: 1675,
        alt: "Cool Taxi Niš",
      },
    ],
  },
};

const numbers = [
  {
    label: "Kratki broj",
    value: "19711",
    href: "tel:19711",
    note: "Najlakše za pamćenje, pozivom sa bilo koje mreže.",
  },
  {
    label: "MTS i Viber",
    value: "065/97 197 11",
    href: "tel:+381659719711",
    logo: "/mts-logo.png",
    note: "Na ovom broju možete poslati i Viber poruku.",
  },
  {
    label: "Yettel",
    value: "069/197 11 11",
    href: "tel:+381691971111",
    logo: "/yettel-logo.png",
    note: "Povoljno za pozive iz Yettel mreže.",
  },
  {
    label: "A1",
    value: "060/32 197 11",
    href: "tel:+381603219711",
    logo: "/a1-logo.png",
    note: "Povoljno za pozive iz A1 mreže.",
  },
];

const steps = [
  "Pozovite 19711 ili neki od mobilnih brojeva, ili pošaljite Viber poruku.",
  "Recite adresu polaska i, ako želite, odredište i broj putnika.",
  "Dispečer prihvata vožnju i najbliže slobodno vozilo dolazi na vašu adresu.",
  "Vožnju plaćate gotovinom ili karticom, a firme mogu i preko računa.",
];

const faqs = [
  {
    q: "Koji je broj telefona taksija u Nišu?",
    a: "Cool Taxi Niš možete pozvati na kratki broj 19711, kao i na 065/97 197 11 (MTS, Viber), 069/197 11 11 (Yettel) i 060/32 197 11 (A1).",
  },
  {
    q: "Da li taksi u Nišu radi non stop?",
    a: "Da, Cool Taxi Niš radi 24 sata dnevno, 7 dana u nedelji, uključujući praznike i noćne sate.",
  },
  {
    q: "Mogu li da naručim taksi preko Vibera?",
    a: "Da, možete poslati poruku na Viber broj 065/97 197 11. Naručivanje je moguće i preko mobilne aplikacije Cool Taxi Niš za Android i iPhone.",
  },
  {
    q: "Koliko košta vožnja taksijem u Nišu?",
    a: "Start vožnje je 190 RSD, a svaki kilometar košta 70 RSD. Prtljag se ne naplaćuje. Cene za duže relacije su u cenovniku.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Početna",
          item: "https://www.taxinis.rs",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Taksi Niš broj telefona",
          item: "https://www.taxinis.rs/taksi-nis-broj-telefona",
        },
      ],
    },
  ],
};

export default function BrojTelefonaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumb />
      <div className="bg-gradient-to-b from-mint to-white">
        <div className="container pb-20 pt-10 lg:pt-14">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Kontakt i naručivanje</p>
            <h1 className="section-title !text-4xl lg:!text-6xl">
              Taksi Niš <span className="text-cool-green-dark">broj telefona</span>
            </h1>
            <p className="section-lead mx-auto">
              Cool Taxi Niš je dostupan 24 sata dnevno, 7 dana u nedelji. Pozovite
              kratki broj 19711 ili neki od mobilnih brojeva, ili pošaljite Viber
              poruku.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="tel:19711" className="btn btn-primary text-lg">
                <FaPhoneAlt /> Pozovi 19711
              </a>
              <a
                href="viber://contact?number=%2B381659719711"
                className="btn btn-viber text-lg"
              >
                <FaViber /> Viber poruka
              </a>
            </div>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2">
            {numbers.map((n) => (
              <a
                key={n.value}
                href={n.href}
                className="card card-hover flex items-start gap-4 p-6"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-xl text-accent">
                  <FaPhoneAlt />
                </span>
                <span>
                  <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gray-500">
                    {n.label}
                    {n.logo && (
                      <Image
                        src={n.logo}
                        alt=""
                        width={40}
                        height={16}
                        className="h-4 w-auto"
                      />
                    )}
                  </span>
                  <span className="mt-1 block text-2xl font-bold text-ink">
                    {n.value}
                  </span>
                  <span className="mt-1 block text-gray-600">{n.note}</span>
                </span>
              </a>
            ))}
          </div>

          <div className="mx-auto mt-16 grid max-w-5xl gap-10 lg:grid-cols-2">
            <section>
              <h2 className="text-2xl font-bold text-ink">
                Kako naručiti taksi u Nišu
              </h2>
              <ol className="mt-5 space-y-4">
                {steps.map((s, i) => (
                  <li key={s} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-bold text-accent">
                      {i + 1}
                    </span>
                    <span className="text-gray-700">{s}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-gray-700">
                Naručivanje je moguće i preko mobilne aplikacije{" "}
                <strong>Cool Taxi Niš</strong>, dostupne na{" "}
                <a
                  className="font-semibold text-cool-green-dark underline"
                  href="https://play.google.com/store/apps/details?id=com.AMEGA.cnis&pcampaignid=web_share"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Play
                </a>{" "}
                i{" "}
                <a
                  className="font-semibold text-cool-green-dark underline"
                  href="https://apps.apple.com/us/app/cool-taxi-ni%C5%A1/id6478986375"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  App Store
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-ink">Cene i uslovi</h2>
              <ul className="mt-5 space-y-3 text-gray-700">
                <li>
                  <strong>Start vožnje:</strong> 190 RSD
                </li>
                <li>
                  <strong>Cena po kilometru:</strong> 70 RSD
                </li>
                <li>
                  <strong>Čekanje:</strong> 900 RSD po satu
                </li>
                <li>
                  <strong>Prtljag:</strong> ne naplaćuje se
                </li>
                <li>
                  <strong>Plaćanje:</strong> gotovinom, karticom ili preko računa
                </li>
              </ul>
              <p className="mt-6 text-gray-700">
                Za vožnje van grada pogledajte{" "}
                <Link
                  href="/cenovnik"
                  className="font-semibold text-cool-green-dark underline"
                >
                  cenovnik
                </Link>{" "}
                i{" "}
                <Link
                  href="/destinacije"
                  className="font-semibold text-cool-green-dark underline"
                >
                  taxi destinacije iz Niša
                </Link>
                .
              </p>
            </section>
          </div>

          <section className="mx-auto mt-16 max-w-5xl">
            <h2 className="text-2xl font-bold text-ink">
              Gde se nalazimo i kako nas kontaktirati
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="card flex items-start gap-4 p-6">
                <FaMapMarkerAlt className="mt-1 text-xl text-cool-green-dark" />
                <p className="text-gray-700">
                  <strong className="block text-ink">Adresa</strong>
                  Pantelejska 4, 18000 Niš
                </p>
              </div>
              <div className="card flex items-start gap-4 p-6">
                <FaEnvelope className="mt-1 text-xl text-cool-green-dark" />
                <p className="text-gray-700">
                  <strong className="block text-ink">E-pošta</strong>
                  <a href="mailto:office@cooltaxi.rs" className="hover:underline">
                    office@cooltaxi.rs
                  </a>
                </p>
              </div>
            </div>
          </section>

          <section className="mx-auto mt-16 max-w-3xl">
            <h2 className="text-2xl font-bold text-ink">Česta pitanja</h2>
            <div className="mt-5 space-y-4">
              {faqs.map((f) => (
                <div key={f.q} className="card p-6">
                  <h3 className="text-lg font-bold text-ink">{f.q}</h3>
                  <p className="mt-2 text-gray-700">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
