import React from "react";
import { FaStar, FaQuoteLeft, FaArrowRight } from "react-icons/fa";

const MAPS_URL =
  "https://www.google.com/maps/place/COOL+D.O.O./@43.3274182,21.9035638,17z/data=!3m1!4b1!4m6!3m5!1s0x4755b0c9362cd831:0x36b51b92ffce100!8m2!3d43.3274182!4d21.9035638!16s%2Fg%2F11h6s251pr";

// Prave recenzije sa Google profila (ocena 5/5), tekst preuzet bez izmena sadrzaja.
const REVIEW_URL =
  "https://search.google.com/local/writereview?placeid=ChIJMdgsNsmwVUcRAOH8L7lRawM";

const reviews = [
  {
    name: "Goran Andrejević Stoilkov",
    text: "Profesionalno, pouzdano, pristupačne cene za prevoz van grada Niša! Toplo preporučujem!!!",
  },
  {
    name: "Dusan Petkovic",
    text: "Odlična usluga! Posebno bih istakao profesionalizam i izuzetnu ljubaznost vozača! Ta kombinacija profesionalnog pristupa i izražene empatije se retko gde sreće!",
  },
  {
    name: "Sladjana Romanovic",
    text: "Jedini taksi koji zadovoljava vaše potrebe, vozači prve lige. Sve najbolje i sve pohvale.",
  },
  {
    name: "Aleksandar Cirkovic",
    text: "Najbolji u gradu, vreme čekanja manje od dva minuta, ljubazni vozači.",
  },
];

const Recenzije = () => {
  return (
    <section className="section-y bg-mint">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Recenzije</p>
          <h2 className="section-title">Šta kažu naši putnici</h2>
          <p className="section-lead">
            Recenzije koje su nam putnici ostavili na Google mapama.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r) => (
            <figure key={r.name} className="card flex flex-col p-6">
              <FaQuoteLeft className="text-2xl text-accent" aria-hidden="true" />
              <div
                className="mt-3 flex gap-1 text-accent"
                role="img"
                aria-label="5 od 5 zvezdica"
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 leading-relaxed text-gray-700">
                {r.text}
              </blockquote>
              <figcaption className="mt-5 text-sm font-semibold text-ink">
                {r.name}
                <span className="block font-normal text-gray-500">
                  Google recenzija
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
          <a
            href={REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <FaStar className="text-accent" />
            Ostavite recenziju
          </a>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-cool-green-dark hover:underline"
          >
            Pogledajte sve recenzije na Google mapama
            <FaArrowRight className="text-sm" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Recenzije;
