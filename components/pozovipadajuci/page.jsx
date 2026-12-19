"use client";
import React, { useEffect, useState } from "react";
import { FaPhoneAlt, FaViber } from "react-icons/fa";
import { AiOutlineClose } from "react-icons/ai";
import { usePathname } from "next/navigation";
import Image from "next/image";

const PozoviPadajuci = () => {
  const [showCallButton, setShowCallButton] = useState(true);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const heroSection = document.querySelector(".hero");
    const footerSection = document.querySelector(".footer");
    const visible = { hero: false, footer: false };
    const update = (entries) => {
      entries.forEach((entry) => {
        if (entry.target.classList.contains("hero"))
          visible.hero = entry.isIntersecting;
        if (entry.target.classList.contains("footer"))
          visible.footer = entry.isIntersecting;
      });
      setShowCallButton(!visible.hero && !visible.footer);
      if (visible.hero || visible.footer) setOpen(false);
    };

    const observer = new IntersectionObserver(update, { threshold: 0.1 });
    if (heroSection) observer.observe(heroSection);
    if (footerSection) observer.observe(footerSection);
    return () => observer.disconnect();
  }, [pathname]);

  const itemClass =
    "flex items-center gap-3 rounded-xl px-4 py-3 text-ink hover:bg-mint";

  return (
    <div
      className={`fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 transition-all duration-500 lg:right-8 ${
        showCallButton
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-10 opacity-0"
      }`}
    >
      {open && (
        <div className="w-64 rounded-2xl border border-gray-100 bg-white p-2 shadow-soft">
          <a
            href="viber://contact?number=%2B381659719711"
            className={itemClass}
          >
            <FaViber className="h-7 w-7 rounded-full bg-[#7360f2] p-1.5 text-white" />
            <span className="font-semibold">065/97 197 11</span>
            <Image
              src="/mts-logo.png"
              width={40}
              height={20}
              alt="MTS"
              className="ml-auto h-4 w-auto"
            />
          </a>
          <a href="tel:19711" className={itemClass}>
            <FaPhoneAlt className="h-7 w-7 rounded-full bg-mint p-1.5 text-cool-green-dark" />
            <span className="font-semibold">19711</span>
          </a>
          <a href="tel:+381691971111" className={itemClass}>
            <Image
              src="/yettel-logo.png"
              width={28}
              height={28}
              alt="Yettel"
              className="h-7 w-7 rounded-full object-contain"
            />
            <span className="font-semibold">069/197 11 11</span>
          </a>
          <a href="tel:+381603219711" className={itemClass}>
            <Image
              src="/a1-logo.png"
              width={28}
              height={28}
              alt="A1"
              className="h-7 w-7 rounded-full object-contain"
            />
            <span className="font-semibold">060/32 197 11</span>
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Zatvori kontakte" : "Pozovite nas"}
        className="flex items-center gap-3 rounded-full bg-cool-green-dark px-5 py-4 font-semibold text-white shadow-lg shadow-green-900/30 transition-transform hover:scale-105"
      >
        {open ? (
          <AiOutlineClose className="h-5 w-5" />
        ) : (
          <FaPhoneAlt className="h-5 w-5 animate-bounce" />
        )}
        <span>{open ? "Zatvori" : "Pozovite nas"}</span>
      </button>
    </div>
  );
};

export default PozoviPadajuci;
