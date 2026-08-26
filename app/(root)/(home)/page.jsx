import About from "../../../components/about/page";
import Aplikacija from "../../../components/aplikacija/page";
import ButtonToTop from "../../../components/buttonToTop/page";
import Hero from "../../../components/Hero/page";
import FAQ from "../../../components/faq/page";
import PopularDestinations from "../../../components/popularDestinations/page";
import UvekCool from "../../../components/uvekCool/page";
import React from "react";
import VideoPlayer from "../../../components/VideoPlayer";

export const metadata = {
  title: "Taxi Niš | Taksi Niš 24/7 - Cool Taxi ☎ 19711",
  description:
    "Taxi Niš ☎ 19711 - Najbrži taksi prevoz u Nišu 24/7! Cool Taxi sa hibridnim vozilima, fiksne cene, besplatan prtljag. Pozovite odmah 065/97 197 11. Prvi taxi na poziv!",
  keywords:
    "taxi niš, taksi niš, taxi nis, taksi nis, cool taxi niš, taxi prevoz niš, taksi 24/7 niš, taxi aerodrom niš, taksi beograd niš, taxi niš cena, taksi niš telefon, jeftini taxi niš, najbolji taksi niš, prvi taxi niš, hibridni taxi niš, taxi aplikacija niš, 19711 taxi, 065 97 197 11, taxi niš cene, taksi cenovnik niš",
  openGraph: {
    title: "Taxi Niš | Taksi Niš 24/7 - Cool Taxi ☎ 19711",
    description:
      "Najbrži taxi prevoz u Nišu! Hibridna vozila, fiksne cene, dostupni 24/7. Pozovite 19711 ili 065/97 197 11. Prvi taksi koji stiže!",
    url: "https://www.taxinis.rs",
    type: "website",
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
      <Aplikacija />

      <FAQ />
      <VideoPlayer />
    </div>
  );
};

export default Home;
