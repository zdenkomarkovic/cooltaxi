"use client";

import { navbarLinks } from "../../../constants/index";

import React, { useEffect, useState } from "react";

import { RxHamburgerMenu } from "react-icons/rx";
import { AiOutlineClose } from "react-icons/ai";
import { FaPhoneAlt } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Na početnoj je navigacija prozirna preko fotografije, dok se ne skroluje
  const transparent = pathname === "/" && !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        transparent
          ? "border-b border-transparent bg-transparent"
          : "border-b border-gray-100 bg-white/90 shadow-sm backdrop-blur-md"
      }`}
    >
      <nav
        aria-label="Glavna navigacija"
        className="container flex h-16 items-center justify-between lg:h-[72px]"
      >
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/logo.png"
            width={44}
            height={44}
            alt="Cool Taxi Niš logo"
            className="h-10 w-10 rounded-full lg:h-11 lg:w-11"
          />
          <span
            className={`text-lg font-bold tracking-tight transition-colors ${
              transparent ? "text-white" : "text-ink"
            }`}
          >
            Cool{" "}
            <span className={transparent ? "text-cool-green" : "text-cool-green-dark"}>
              Taxi
            </span>{" "}
            Niš
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navbarLinks.map((link, i) => (
            <Link
              key={i}
              href={link.route}
              target={link.target}
              rel={link.rel}
              className={`font-medium transition-colors ${
                transparent
                  ? "text-white/90 hover:text-white"
                  : "text-gray-700 hover:text-cool-green-dark"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:19711"
            className="btn btn-primary !px-5 !py-2.5"
            aria-label="Pozovite Cool Taxi na 19711"
          >
            <FaPhoneAlt className="text-sm" /> 19711
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="tel:19711"
            className="btn btn-primary !px-4 !py-2 text-sm"
            aria-label="Pozovite Cool Taxi na 19711"
          >
            <FaPhoneAlt className="text-xs" /> 19711
          </a>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={open ? "Zatvori meni" : "Otvori meni"}
            className={`rounded-lg p-2 transition-colors ${
              transparent ? "text-white hover:bg-white/10" : "text-ink hover:bg-gray-100"
            }`}
          >
            {open ? (
              <AiOutlineClose className="h-6 w-6" />
            ) : (
              <RxHamburgerMenu className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-gray-100 bg-white shadow-soft lg:hidden">
          <div className="container flex flex-col py-3">
            {navbarLinks.map((link, i) => (
              <Link
                key={i}
                href={link.route}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-lg font-medium text-gray-800 hover:bg-mint hover:text-cool-green-dark"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
