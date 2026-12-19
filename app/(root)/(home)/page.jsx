import About from "../../../components/about/page";
import ButtonToTop from "../../../components/buttonToTop/page";
import Hero from "../../../components/Hero/page";
import FAQ from "../../../components/faq/page";
import PopularDestinations from "../../../components/popularDestinations/page";
import Recenzije from "../../../components/recenzije/page";
import UvekCool from "../../../components/uvekCool/page";
import React from "react";
import VideoPlayer from "../../../components/VideoPlayer";

export const metadata = {
  alternates: {
    canonical: "https://www.taxinis.rs",
  },
  title: "Taxi Niš | Taksi Niš 24/7 - Cool Taxi | Poziv 19711",
  description:
    "Taxi Niš ☎ 19711 - Najbrži taksi prevoz u Nišu 24/7! Cool Taxi sa hibridnim vozilima, fiksne cene, besplatan prtljag. Pozovite odmah 065/97 197 11. Prvi taxi na poziv!",
  openGraph: {
    title: "Taxi Niš | Taksi Niš 24/7 - Cool Taxi | Poziv 19711",
    description:
      "Najbrži taxi prevoz u Nišu! Hibridna vozila, fiksne cene, dostupni 24/7. Pozovite 19711 ili 065/97 197 11. Prvi taksi koji stiže!",
    url: "https://www.taxinis.rs",
    siteName: "Cool Taxi Niš",
    locale: "sr_RS",
    type: "website",
    images: [
      {
        url: "/cool_logo.png",
        width: 1675,
        height: 1675,
        alt: "Cool Taxi Niš",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/cool_logo.png"],
  },
};

const Home = () => {
  return (
    <div>
      <Hero />
      <ButtonToTop />

      <UvekCool />
      <About />
      <PopularDestinations />

      <Recenzije />
      <FAQ />
      <VideoPlayer />
    </div>
  );
};

export default Home;
