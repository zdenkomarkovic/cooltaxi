"use client";
import React, { useEffect, useState } from "react";
import { IoIosArrowUp } from "react-icons/io";

const ButtonToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Nazad na vrh stranice"
      className={`scrollToTopButton ${
        isVisible ? "visible" : ""
      } fixed bottom-24 left-4 z-30 rounded-full border border-gray-200 bg-white p-2 text-ink shadow-soft hover:border-cool-green lg:left-8`}
      onClick={scrollToTop}
    >
      <IoIosArrowUp className="text-[26px]" />
    </button>
  );
};

export default ButtonToTop;
