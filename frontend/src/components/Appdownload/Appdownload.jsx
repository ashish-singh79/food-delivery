


import React from "react";
import { assets } from "../../assets/assets";

const Appdownload = () => {
  return (
    <div
      id="app-download"
      className="mx-auto mt-[100px] text-center font-medium text-[clamp(20px,3vw,3vw)]"
    >
      <p>
        For Better Experience Download <br /> Tomato App
      </p>

      <div className="flex justify-center gap-[max(10px,2vw)] mt-[40px]">
        <img
          src={assets.play_store}
          alt=""
          className="w-[max(120px,30vw)] max-w-[180px] cursor-pointer transition duration-500 hover:scale-105"
        />

        <img
          src={assets.app_store}
          alt=""
          className="w-[max(120px,30vw)] max-w-[180px] cursor-pointer transition duration-500 hover:scale-105"
        />
      </div>
    </div>
  );
};

export default Appdownload;