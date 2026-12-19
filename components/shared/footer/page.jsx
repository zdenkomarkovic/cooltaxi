import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FaViber,
  FaPhoneAlt,
  FaInstagram,
  FaFacebook,
  FaTiktok,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

const socialClass =
  "flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-xl text-white transition-colors hover:bg-cool-green hover:text-ink";
const rowClass =
  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-lg text-gray-200 transition-colors hover:bg-white/10 hover:text-white";

const Footer = () => {
  return (
    <footer
      id="kontakt"
      className="footer bg-ink pb-8 pt-16 text-gray-300 lg:pt-24"
    >
      <div className="container mx-auto px-4 lg:px-10">
        <h2 className="text-3xl font-bold tracking-tight text-white lg:text-5xl">
          Kontakt <span className="text-cool-green">Cool Taxi</span> Niš
        </h2>
        <p className="mt-3 max-w-xl text-lg text-gray-400">
          Pozovite nas u bilo koje doba dana i noći - radimo 24/7.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <div className="flex flex-col gap-1">
              <a
                href="viber://contact?number=%2B381659719711"
                className={rowClass}
              >
                <FaViber className="h-9 w-9 rounded-full bg-[#7360f2] p-2 text-white" />
                <span>065/97 197 11</span>
                <Image
                  src={"/mts-logo.png"}
                  width={60}
                  height={30}
                  alt="Taxi Niš MTS kontakt telefon 065/97 197 11"
                  className="h-6 w-auto rounded bg-white p-1"
                />
              </a>
              <a href="tel:19711" className={rowClass}>
                <FaPhoneAlt className="h-9 w-9 rounded-full bg-white p-2 text-cool-green-dark" />
                <span>19711</span>
              </a>
              <a href="tel:+381691971111" className={rowClass}>
                <Image
                  src={"/yettel-logo.png"}
                  width={36}
                  height={36}
                  alt="Taksi Niš Yettel kontakt telefon 069/197 11 11"
                  className="h-9 w-9 rounded-full object-contain"
                />
                <span>069/197 11 11</span>
              </a>
              <a href="tel:+381603219711" className={rowClass}>
                <Image
                  src={"/a1-logo.png"}
                  width={36}
                  height={36}
                  alt="Taxi Niš A1 kontakt telefon 060/32 197 11"
                  className="h-9 w-9 rounded-full bg-white object-contain p-1"
                />
                <span>060/32 197 11</span>
              </a>
              <a href="mailto:office@cooltaxi.rs" className={rowClass}>
                <MdOutlineEmail className="h-9 w-9 rounded-full bg-white/10 p-2 text-white" />
                <span>office@cooltaxi.rs</span>
              </a>
              <p className={`${rowClass} hover:bg-transparent`}>
                <FaMapMarkerAlt className="h-9 w-9 rounded-full bg-white/10 p-2.5 text-white" />
                <span>Pantelejska 4, 18000 Niš</span>
              </p>
            </div>

            <div className="mt-6 flex gap-3">
              <a
                href="https://www.instagram.com/cool_taxi_nis/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cool Taxi Niš na Instagramu"
                className={socialClass}
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.facebook.com/cooltaxinis"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cool Taxi Niš na Facebooku"
                className={socialClass}
              >
                <FaFacebook />
              </a>
              <a
                href="https://www.tiktok.com/@cool.taxi.nis?lang=en"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cool Taxi Niš na TikToku"
                className={socialClass}
              >
                <FaTiktok />
              </a>
              <a
                href="https://www.google.com/maps/place/COOL+D.O.O./@43.3274182,21.9009889,17z/data=!3m1!4b1!4m6!3m5!1s0x4755b0c9362cd831:0x36b51b92ffce100!8m2!3d43.3274182!4d21.9035638!16s%2Fg%2F11h6s251pr?authuser=0&entry=ttu&g_ep=EgoyMDI0MTEyNC4xIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cool Taxi Niš na Google mapama"
                className={socialClass}
              >
                <FaMapMarkerAlt />
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10">
            <iframe
              title="Cool Taxi Niš na mapi - Pantelejska 4, Niš"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2902.3715611838543!2d21.900978876041638!3d43.32741337111941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4755b0c937d6957f%3A0x480d75a9e666ec8b!2sPantelejska%204%2C%20Ni%C5%A1%2018000!5e0!3m2!1sen!2srs!4v1732734920974!5m2!1sen!2srs"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full lg:h-full lg:min-h-[380px]"
            ></iframe>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-gray-400 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/destinacije" className="hover:text-white">
              Destinacije
            </Link>
            <Link href="/cenovnik" className="hover:text-white">
              Cenovnik
            </Link>
            <Link href="/blog" className="hover:text-white">
              Blog
            </Link>
            <Link href="/taksi-nis-broj-telefona" className="hover:text-white">
              Broj telefona
            </Link>
          </nav>
          <div className="flex flex-col gap-1 md:items-end">
            <p>
              &copy; {new Date().getFullYear()} Cool Taxi Niš. Sva prava
              zadržana.
            </p>
            <a
              href="https://www.manikamwebsolutions.com/"
              target="_blank"
              rel="noopener"
            >
              izrada sajta:{" "}
              <span className="font-semibold text-cool-green">
                ManikamWebSolutions
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
