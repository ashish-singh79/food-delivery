import React from "react";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <footer
      id="footer"
      className="mt-24 flex flex-col items-center gap-5 bg-[#323232] px-[8vw] pt-20 pb-5 text-[#d9d9d9]"
    >
      {/* Footer Content */}
      <div className="grid w-full grid-cols-1 gap-10 md:grid-cols-[2fr_1fr_1fr] md:gap-20">
        
        {/* Left */}
        <div className="flex flex-col items-start gap-5">
          <img
            src={assets.logo}
            alt="Tomato Logo"
            className="w-36"
          />

          <p className="leading-7 text-gray-300">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Quibusdam magnam molestiae iusto totam laudantium. Provident ex
            esse, delectus, doloribus id atque soluta, ut ullam cumque
            aliquam reprehenderit quos sunt eius.
          </p>

          <div className="flex gap-4">
            <img
              src={assets.facebook_icon}
              alt="Facebook"
              className="w-10 cursor-pointer transition-transform duration-300 hover:scale-110"
            />

            <img
              src={assets.twitter_icon}
              alt="Twitter"
              className="w-10 cursor-pointer transition-transform duration-300 hover:scale-110"
            />

            <img
              src={assets.linkedin_icon}
              alt="LinkedIn"
              className="w-10 cursor-pointer transition-transform duration-300 hover:scale-110"
            />
          </div>
        </div>

        {/* Center */}
        <div className="flex flex-col items-start gap-5">
          <h2 className="text-2xl font-semibold text-white">
            COMPANY
          </h2>

          <ul className="space-y-3">
            <li className="cursor-pointer transition-colors hover:text-red-400">
              Home
            </li>
            <li className="cursor-pointer transition-colors hover:text-red-400">
              About
            </li>
            <li className="cursor-pointer transition-colors hover:text-red-400">
              Delivery
            </li>
            <li className="cursor-pointer transition-colors hover:text-red-400">
              Privacy Policy
            </li>
          </ul>
        </div>

        {/* Right */}
        <div className="flex flex-col items-start gap-5">
          <h2 className="text-2xl font-semibold text-white">
            GET IN TOUCH
          </h2>

          <ul className="space-y-3">
            <li className="cursor-pointer">
              +1-212-456-7890
            </li>

            <li className="cursor-pointer">
              contact@tomato.com
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <hr className="my-5 h-[2px] w-full border-none bg-gray-500" />

      {/* Copyright */}
      <p className="text-center text-sm text-gray-400">
        Copyright © 2024 Tomato.com - All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;