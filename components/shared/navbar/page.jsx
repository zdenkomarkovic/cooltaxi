"use client";

import { navbarLinks } from "../../../constants/index";

import React, { useState } from "react";

import { RxHamburgerMenu } from "react-icons/rx";
import { AiOutlineClose } from "react-icons/ai";
import { FaPhoneAlt } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-md">
      <nav
        aria-label="Glavna navigacija"
        className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-10"
      >
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/logo.png"
            width={40}
            height={40}
            alt="Cool Taxi Niš logo"
            className="h-10 w-10 rounded-full"
          />
          <span className="text-lg font-bold tracking-tight text-ink">
            Cool <span className="text-cool-green-dark">Taxi</span> Niš
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navbarLinks.map((link, i) => (
            <Link
              key={i}
              href={link.route}
              target={link.target}
              rel={link.rel}
              className="font-medium text-gray-700 transition-colors hover:text-cool-green-dark"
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
            className="rounded-lg p-2 text-ink hover:bg-gray-100"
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
          <div className="container mx-auto flex flex-col px-4 py-3">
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
