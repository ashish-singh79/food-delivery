


import React, { useContext } from "react";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../Contest/storecontacts";

const Fooditem = ({ id, name, price, description, image }) => {
  const { cartItems, addTocart, removeFromcart } = useContext(StoreContext);

  return (
    <div className="w-full mx-auto rounded-[15px] shadow-[0_0_10px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl animate-fadeIn overflow-hidden bg-white dark:bg-gray-800">
      
      {/* Image */}
      <div className="relative">
        <img
          className="w-full h-66 object-cover"
          src={image}
          alt={name}
        />

        {!cartItems[id] ? (
          <img
            onClick={() => addTocart(id)}
            src={assets.add_icon_white}
            alt="Add"
            className="absolute bottom-4 right-4 w-[35px] cursor-pointer rounded-full transition-transform duration-200 hover:scale-110"
          />
        ) : (
          <div className="absolute bottom-4 right-4 flex items-center gap-2.5 rounded-full bg-white px-2 py-1 shadow-lg">
            <img
              onClick={() => removeFromcart(id)}
              src={assets.remove_icon_red}
              alt="Remove"
              className="w-[26px] cursor-pointer transition-transform duration-200 hover:scale-110"
            />

            <p className="font-semibold text-gray-800">
              {cartItems[id]}
            </p>

            <img
              onClick={() => addTocart(id)}
              src={assets.add_icon_green}
              alt="Add"
              className="w-[26px] cursor-pointer transition-transform duration-200 hover:scale-110"
            />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xl  font-medium  text-gray-800">
            {name}
          </p>

          <img
            src={assets.rating_starts}
            alt="Rating"
            className="w-[70px]"
          />
        </div>

        <p className="text-xs leading-5 text-gray-500">
          {description}
        </p>

        <p className="mt-3 text-2xl font-semibold text-red-500">
          ${price}
        </p>
      </div>
    </div>
  );
};

export default Fooditem;