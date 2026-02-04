import React from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { FaViber } from "react-icons/fa";
import Image from "next/image";

const Hero = () => {
  return (
    <div className="hero relative w-full h-screen">
      <Image
        src={"/B78A3898.jpg"}
        fill
        alt="Cool Taxi Niš - profesionalni taxi prevoz u Nišu"
        className="object-cover"
        priority
      />

      <div className="absolute inset-0 bg-black bg-opacity-40 z-10 "></div>

      {/* Mobile layout - sve na dnu */}
      <div className="flex md:hidden flex-col justify-end items-center h-full container mx-auto px-[8px] pb-[40px] gap-[20px]">
        <div className="text-gray-100 text-nowrap w-[230px] text-[17px] relative z-20 flex flex-col items-center">
          <a
            href="viber://contact?number=%2B381659719711"
            className="flex gap-3 items-center py-[5px] hover:scale-110 "
          >
            <FaViber className="bg-purple-600  rounded-full w-7 h-7 p-[5px]" />
            <span className="">065/97 197 11</span>
            <Image
              src={"/mts-logo.png"}
              width={60}
              height={30}
              alt="Cool Taxi Niš MTS kontakt telefon"
              className="bg-gray-100 p-1 rounded-sm w-[45px]"
            />
          </a>
          <div className="w-full h-[2px] bg-cool-green"></div>
          <a
            href="tel:+38119711"
            className="flex gap-3 items-center py-[5px] hover:scale-110 "
          >
            <FaPhoneAlt className="bg-gray-100 rounded-full w-7 h-7 p-[3px] text-cool-green" />
            <span className="">19711</span>
          </a>
          <div className="w-full h-[2px] bg-cool-green"></div>
          <a
            href="tel:+381691971111"
            className="flex gap-3 items-center py-[5px] hover:scale-110 "
          >
            <Image
              src={"/yettel-logo.png"}
              width={42}
              height={37}
              alt="Cool Taxi Niš Yettel kontakt telefon"
              className="rounded-lg w-[32px]"
            />
            <span className="">069/197 11 11</span>
          </a>
          <div className="w-full h-[2px] bg-cool-green"></div>
          <a
            href="tel:+381603219711"
            className="flex gap-3 items-center py-[5px] hover:scale-110 "
          >
            <Image
              src={"/a1-logo.png"}
              width={37}
              height={37}
              alt="Cool Taxi Niš A1 kontakt telefon"
              className="bg-gray-100 rounded-md w-[27px]"
            />
            <span className="">060/32 197 11</span>
          </a>
          <div className="w-full h-[2px] bg-cool-green"></div>
        </div>

        <div className="relative z-20">
          <h1 className="text-[32px] text-center px-[8px] leading-tight text-gray-100">
            Taxi Niš | Taksi Niš 24/7 -{" "}
            <span className="text-cool-green font-bold">Cool Taxi</span> taksi
            sa tradicijom
          </h1>
        </div>
      </div>

      {/* Desktop layout - brojevi levo, h1 desno */}
      <div className="hidden md:flex flex-row justify-between items-end h-full container mx-auto px-[40px] pb-[80px] gap-[40px]">
        <div className="text-gray-100 text-nowrap w-[300px] lg:w-[430px] text-[24px] relative z-20 flex flex-col lg:gap-1">
          <a
            href="viber://contact?number=%2B381659719711"
            className="flex gap-3 items-center pl-[10px] py-[5px] lg:py-[5px] hover:scale-110 "
          >
            <FaViber className="bg-purple-600  rounded-full w-10 h-10 lg:p-[5px]" />
            <span className="">065/97 197 11</span>
            <Image
              src={"/mts-logo.png"}
              width={60}
              height={30}
              alt="Cool Taxi Niš MTS kontakt telefon"
              className="bg-gray-100 p-2 rounded-lg lg:w-[60px]"
            />
          </a>
          <div className=" w-full mr-auto h-[2px] bg-cool-green"></div>
          <a
            href="tel:+38119711"
            className="flex gap-3 items-center pl-[10px] py-[5px] lg:py-[5px] mr-auto hover:scale-110 "
          >
            <FaPhoneAlt className="bg-gray-100 rounded-full w-9 h-9 p-[3px] text-cool-green" />
            <span className="">19711</span>
          </a>
          <div className="w-full mx-auto h-[2px] bg-cool-green"></div>
          <a
            href="tel:+381691971111"
            className="flex gap-3 items-center pl-[10px] py-[5px] lg:py-[5px] mr-auto hover:scale-110 "
          >
            <Image
              src={"/yettel-logo.png"}
              width={42}
              height={37}
              alt="Cool Taxi Niš Yettel kontakt telefon"
              className="rounded-lg lg:w-[42px]"
            />
            <span className="">069/197 11 11</span>
          </a>
          <div className="w-full mx-auto h-[2px] bg-cool-green"></div>
          <a
            href="tel:+381603219711"
            className="flex gap-3 items-center pl-[10px] py-[5px] lg:py-[5px] mr-auto hover:scale-110 "
          >
            <Image
              src={"/a1-logo.png"}
              width={37}
              height={37}
              alt="Cool Taxi Niš A1 kontakt telefon"
              className="bg-gray-100 rounded-lg lg:w-[37px]"
            />
            <span className="">060/32 197 11</span>
          </a>
          <div className="w-full mx-auto h-[2px] bg-cool-green"></div>
        </div>

        <div className="relative z-20 flex-1 flex items-end">
          <h1 className="text-[48px] lg:text-[72px] text-center px-[30px] leading-tight text-gray-100 w-full">
            Taxi Niš | Taksi Niš 24/7 -{" "}
            <span className="text-cool-green font-bold">Cool Taxi</span> taksi
            sa tradicijom
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Hero;
