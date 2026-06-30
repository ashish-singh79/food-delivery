import React from "react";

const Header = () => {
  return (
    <div
      className="relative mx-auto my-5 h-[36vw] bg-[url('/header_img.png')] bg-contain bg-no-repeat
      lg:h-[36vw] md:h-[38vw]"
    >
      <div
        className="absolute bottom-[10%] left-[6vw] flex max-w-[50%] flex-col items-start gap-[1.5vw]
        animate-fadeIn
        lg:max-w-[45%]
        max-[750px]:max-w-[55%]"
      >
        <h5 className="text-[max(3.5vw,22px)] font-normal text-white">
          Order your favourite food here
        </h5>

        <p className="text-[1vw] text-white max-[750px]:hidden">
          Choose from a diverse menu featuring a delectable array of dishes
          crafted with the finest ingredients. Our mission is to satisfy your
          cravings and enhance your dining experience, one delicious meal at a
          time.
        </p>

        <button
          className="rounded-full border-none bg-white px-[2.3vw] py-[1vw]
          text-[max(1vw,13px)] font-medium text-[#747474]
          transition-all duration-300 hover:scale-105 hover:bg-red-500 hover:text-white
          max-[750px]:px-[4vw] max-[750px]:py-[2vw]"
        >
          View Menu
        </button>
      </div>
    </div>
  );
};

export default Header;