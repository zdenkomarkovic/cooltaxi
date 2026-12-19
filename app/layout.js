import localFont from "next/font/local";
import "./globals.css";
import ContactTracking from "../components/ContactTracking";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  title: "Taxi Niš | Taksi Niš 24/7 - Cool Taxi | Poziv 19711",
  description:
    "Taxi Niš ☎ 19711 - Cool Taxi, najbrži taksi prevoz u Nišu 24/7. Hibridna vozila, fiksne cene, besplatan prtljag. Pozovite odmah 065/97 197 11! Taxi sa tradicijom od 2000.",
  authors: [{ name: "Cool Taxi Niš" }],
  creator: "Cool Taxi Niš",
  publisher: "Cool Taxi Niš",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://www.taxinis.rs"),
  openGraph: {
    title: "Taxi Niš | Taksi Niš 24/7 - Cool Taxi | Poziv 19711",
    description:
      "Najbrži taxi prevoz u Nišu! Hibridna vozila, fiksne cene, dostupni 24/7. Pozovite 19711 ili 065/97 197 11. Prvi taksi koji stiže!",
    url: "https://www.taxinis.rs",
    siteName: "Cool Taxi Niš",
    images: [
      {
        url: "/cool_logo.png",
        width: 1675,
        height: 1675,
        alt: "Cool Taxi Niš Logo",
      },
    ],
    locale: "sr_RS",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Taxi Niš | Taksi Niš 24/7 - Cool Taxi | Poziv 19711",
    description:
      "Najbrži taxi prevoz u Nišu! Hibridna vozila, fiksne cene, dostupni 24/7. Pozovite 19711 ili 065/97 197 11.",
    images: ["/cool_logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/logo.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="sr">
      <head>
        {/* Preload kritičnih resursa */}
        <link rel="preload" href="/cool_logo.png" as="image" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
        <link rel="dns-prefetch" href="//www.google-analytics.com" />

        {/* Google Analytics */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-FQKQL1F4XC"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-FQKQL1F4XC');
            `,
          }}
        />

        {/* Performance optimizations */}
        <meta name="theme-color" content="#22c55e" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Cool Taxi Niš" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["TaxiService", "LocalBusiness"],
              name: "Cool Taxi Niš",
              alternateName: ["COOL D.O.O.", "Cool Taxi"],
              legalName: "Preduzeće za prevoz, trgovinu i posredovanje Cool d.o.o. Niš",
              description:
                "Vodeća taksi firma u Nišu od 2000. godine. Brz, pouzdan i ekološki prevoz 24/7.",
              url: "https://www.taxinis.rs",
              logo: "https://www.taxinis.rs/logo.png",
              image: "https://www.taxinis.rs/logo.png",
              telephone: ["+381659719711", "+381691971111", "+381603219711"],
              email: "office@cooltaxi.rs",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Pantelejska 4",
                addressLocality: "Niš",
                postalCode: "18000",
                addressCountry: "RS",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 43.3274182,
                longitude: 21.9035638,
              },
              hasMap:
                "https://www.google.com/maps/place/COOL+D.O.O./@43.3274182,21.9035638,17z/data=!3m1!4b1!4m6!3m5!1s0x4755b0c9362cd831:0x36b51b92ffce100!8m2!3d43.3274182!4d21.9035638!16s%2Fg%2F11h6s251pr",
              openingHours: "Mo-Su 00:00-23:59",
              priceRange: "$$",
              serviceType: "Taxi Service",
              foundingDate: "2000",
              areaServed: {
                "@type": "City",
                name: "Niš",
              },
              serviceArea: [
                { "@type": "Place", name: "Niš" },
                { "@type": "Place", name: "Prokuplje" },
                { "@type": "Place", name: "Leskovac" },
                { "@type": "Place", name: "Aerodrom Konstantin Veliki Niš" },
              ],
              sameAs: [
                "https://www.facebook.com/cooltaxinis",
                "https://www.instagram.com/cool_taxi_nis/",
                "https://www.tiktok.com/@cool.taxi.nis",
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Taxi Usluge",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Taxi prevoz u Nišu",
                      description: "Brzi i pouzdan taxi prevoz u Nišu",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Taxi do aerodroma",
                      description: "Prevoz do svih aerodroma u regionu",
                    },
                  },
                ],
              },
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-white text-ink`}
      >
        {children}
        <ContactTracking />
      </body>
    </html>
  );
}
