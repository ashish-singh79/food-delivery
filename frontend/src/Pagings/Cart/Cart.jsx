import React, { useContext } from "react";
import { StoreContext } from "../../Contest/storecontacts";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const {
    cartItems,
    food_list,
    removeFromcart,
    getTotalcartamount,
  } = useContext(StoreContext);

  const navigate = useNavigate();

  return (
    <div className="mt-24 px-4 md:px-8 lg:px-12">

      {/* Cart Items */}
      <div>

        {/* Header */}
        <div className="grid grid-cols-[1.5fr_1.5fr_1fr_1fr_1fr_0.5fr] items-center text-[max(1vw,12px)] text-gray-500">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>

        <hr className="my-4 border-gray-200" />

        {food_list.map((item) => {
          if (cartItems[item._id] > 0) {
            return (
              <div key={item._id}>
                <div className="my-3 grid grid-cols-[1.5fr_1.5fr_1fr_1fr_1fr_0.5fr] items-center text-black">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 rounded-md"
                  />

                  <p>{item.name}</p>

                  <p>${item.price}</p>

                  <p>{cartItems[item._id]}</p>

                  <p>${item.price * cartItems[item._id]}</p>

                  <p
                    onClick={() => removeFromcart(item._id)}
                    className="cursor-pointer text-xl font-bold text-red-500 hover:text-red-700"
                  >
                    ×
                  </p>
                </div>

                <hr className="border-gray-200" />
              </div>
            );
          }
          return null;
        })}
      </div>

      {/* Bottom */}
      <div className="mt-20 flex flex-col-reverse gap-10 lg:flex-row lg:justify-between">

        {/* Cart Total */}
        <div className="flex flex-1 flex-col gap-5">

          <h2 className="text-3xl font-bold">
            Cart Totals
          </h2>

          <div>

            <div className="flex justify-between text-gray-600">
              <p>Subtotal</p>
              <p>${getTotalcartamount()}</p>
            </div>

            <hr className="my-3 border-gray-300" />

            <div className="flex justify-between text-gray-600">
              <p>Delivery Fee</p>
              <p>${getTotalcartamount() === 0 ? 0 : 2}</p>
            </div>

            <hr className="my-3 border-gray-300" />

            <div className="flex justify-between font-bold">
              <p>Total</p>

              <p>
                $
                {getTotalcartamount() === 0
                  ? 0
                  : getTotalcartamount() + 2}
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/order")}
            className="w-[220px] rounded-md bg-red-500 py-3 font-medium text-white transition duration-300 hover:bg-red-600 hover:shadow-lg"
          >
            PROCEED TO CHECKOUT
          </button>
        </div>

        {/* Promo Code */}
        <div className="flex-1">

          <p className="text-gray-600">
            If you have a promo code, enter it here.
          </p>

          <div className="mt-3 flex overflow-hidden rounded-md bg-gray-200">

            <input
              type="text"
              placeholder="Promo Code"
              className="flex-1 bg-transparent px-3 py-3 outline-none"
            />

            <button
              className="bg-black px-6 text-white transition hover:bg-gray-800"
            >
              Submit
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Cart;
