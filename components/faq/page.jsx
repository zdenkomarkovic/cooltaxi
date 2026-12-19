"use client";

import React, { useState } from "react";
import Link from "next/link";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      question: "Koje su cene taxi vožnje u Nišu?",
      answer:
        "Cene taxi vožnje u Nišu - start 190 RSD, 70 RSD po kilometru. Cool Taxi Niš nudi transparentne cene bez skrivenih troškova.",
      link: "/cenovnik",
      linkText: "Pogledajte detaljni cenovnik",
    },
    {
      question: "Da li Cool Taxi radi 24/7?",
      answer:
        "Da, Cool Taxi Niš radi 24 sata dnevno, 7 dana u nedelji. Možete nas pozvati u bilo koje doba dana i noći i uvek smo prvi taxi na adresi.",
    },
    {
      question: "Koji su brojevi za poziv Cool Taxi Niš?",
      answer:
        "Možete nas pozvati na sledeće brojeve: 19711, 065/97 197 11 (MTS), 069/197 11 11 (Yettel), 060/32 197 11 (A1) ili putem Viber aplikacije.",
      link: "/taksi-nis-broj-telefona",
      linkText: "Svi brojevi telefona",
    },
    {
      question: "Da li imate aplikaciju za naručivanje?",
      answer:
        "Da, Cool Taxi Niš ima svoju mobilnu aplikaciju dostupnu na Google Play Store i App Store. Možete je preuzeti i naručiti vožnju direktno iz aplikacije.",
      link: "/blog",
      linkText: "Pročitajte više o našim uslugama",
    },
    {
      question: "Da li vozite do aerodroma?",
      answer:
        "Da, Cool Taxi Niš vozi do svih aerodroma u regionu. Aerodrom Beograd, aerodrom Skoplje, aerodrom Sofija",
    },
    {
      question: "Koja vozila koristite?",
      answer:
        "Cool Taxi Niš koristi isključivo hibridna i električna vozila novije proizvodnje, što osigurava udobnu, tihu i ekološki odgovornu vožnju.",
    },
    {
      question: "Da li naplaćujete prtljag?",
      answer:
        "Ne, Cool Taxi Niš ne naplaćuje prtljag. Možete nositi svoj prtljag bez dodatnih troškova.",
    },
    {
      question: "Da li možete rezervisati vožnju unapred?",
      answer:
        "Da, možete rezervisati vožnju unapred pozivom ili putem naše mobilne aplikacije.",
    },
    {
      question: "Koliko brzo stiže taxi u Nišu?",
      answer:
        "Cool Taxi Niš garantuje brzo stizanje na vašu adresu. U proseku, naši vozači stižu za 5-10 minuta u zavisnosti od lokacije i saobraćajne gužve. Mi smo prvi taxi koji stiže na poziv u Nišu.",
    },
    {
      question: "Kako pozvati taksi u Nišu?",
      answer:
        "Taksi u Nišu možete pozvati na nekoliko načina: pozivom na 19711, putem Viber aplikacije na 065/97 197 11, ili kroz našu Cool Taxi mobilnu aplikaciju dostupnu na Android i iOS uređajima.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section-y bg-white">
      <div className="container mx-auto px-4 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">FAQ</p>
          <h2 className="section-title">
            Često postavljena{" "}
            <span className="text-cool-green-dark">pitanja</span>
          </h2>
        </div>

        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faqData.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`card overflow-hidden ${
                  isOpen ? "border-cool-green/50 shadow-md" : ""
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cool-green lg:p-6"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className="text-lg font-semibold text-ink">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint text-xl font-bold text-cool-green-dark transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                <div
                  id={`faq-answer-${index}`}
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-5 pb-6 leading-relaxed text-gray-600 lg:px-6">
                    {faq.answer}
                    {faq.link && (
                      <div className="mt-3">
                        <Link
                          href={faq.link}
                          className="font-semibold text-cool-green-dark hover:underline"
                        >
                          {faq.linkText} →
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Strukturirani podaci za FAQ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqData.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />
    </section>
  );
};

export default FAQ;
