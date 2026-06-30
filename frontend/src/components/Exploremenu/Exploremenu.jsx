
import React from "react";
import { menu_list } from "../../assets/assets";

const Exploremenu = ({ category, setCategory }) => {
  return (
    <div id="explore-menu" className="flex flex-col gap-5">

      {/* Title */}
      <h1 className="text-3xl font-medium text-[#262626]">
        Explore our menu
      </h1>

      {/* Text */}
      <p className="max-w-full md:max-w-[60%] text-[#808080] text-sm md:text-base">
        Choose from a diverse menu featuring a delectable array of dishes. Our
        mission is to satisfy your cravings and elevate your dining experience
        one delicious meal at a time.
      </p>

      {/* Menu list */}
      <div className="flex items-center gap-6 overflow-x-auto scrollbar-hide py-4">

        {menu_list.map((item, index) => (
          <div
            key={index}
            onClick={() =>
              setCategory((prev) =>
                prev === item.menu_name ? "All" : item.menu_name
              )
            }
            className="flex flex-col items-center text-center cursor-pointer"
          >

            {/* Image */}
            <img
              src={item.menu_image}
              alt={item.menu_name}
              className={`w-[80px] md:w-[7.5vw] min-w-[80px] rounded-full transition duration-200 border-2 ${
                category === item.menu_name
                  ? "border-orange-500 scale-105"
                  : "border-transparent"
              }`}
            />

            {/* Text */}
            <p className="mt-2 text-[#747474] text-[14px] md:text-[max(1.7vw,16px)]">
              {item.menu_name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Exploremenu;
