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
    <div className="mt-24 min-h-screen px-4 py-6 md:px-8 lg:px-12 bg-white dark:bg-slate-900 transition-colors duration-300">

      <div className="rounded-3xl bg-white dark:bg-slate-900 shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-4 md:p-6">
        <h2 className="mb-6 text-3xl font-bold text-gray-900 dark:text-white">
          Your Cart 
        </h2>

        
        <div className="grid grid-cols-[1.2fr_1.5fr_1fr_1fr_1fr_0.5fr] items-center rounded-2xl bg-slate-700 px-4 py-4 text-sm md:text-base text-white font-medium">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>

        <div className="mt-4 flex flex-col gap-4">
          {food_list.map((item) => {
            if (cartItems[item._id] > 0) {
              return (
                <div
                  key={item._id}
                  className="rounded-2xl bg-slate-700 px-4 py-4 text-white shadow-sm"
                >
                  <div className="grid grid-cols-[1.2fr_1.5fr_1fr_1fr_1fr_0.5fr] items-center gap-2 text-sm md:text-base">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 rounded-lg"
                    />

                    <p className="font-medium">{item.name}</p>

                    <p>₹{item.price}</p>

                    <p>{cartItems[item._id]}</p>

                    <p>₹{item.price * cartItems[item._id]}</p>

                    <p
                      onClick={() => removeFromcart(item._id)}
                      className="cursor-pointer text-xl font-bold text-red-400 hover:text-red-300"
                    >
                      ×
                    </p>
                  </div>
                </div>
              );
            }
            return null;
          })}

          {getTotalcartamount() === 0 && (
            <div className="rounded-2xl bg-slate-700 px-4 py-6 text-center text-white">
              Your cart is empty.
            </div>
          )}
        </div>
      </div>

      <div className="mt-10 flex flex-col-reverse gap-8 lg:flex-row lg:justify-between">
       
        <div className="flex flex-1 flex-col gap-5 rounded-3xl bg-white dark:bg-slate-900 shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-6">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Cart Totals
          </h2>

          <div className="rounded-2xl bg-slate-700 px-5 py-5 text-white">
            <div className="flex justify-between">
              <p>Subtotal</p>
              <p>₹{getTotalcartamount()}</p>
            </div>

            <hr className="my-3 border-slate-500" />

            <div className="flex justify-between">
              <p>Delivery Fee</p>
              <p>₹{getTotalcartamount() === 0 ? 0 : 2}</p>
            </div>

            <hr className="my-3 border-slate-500" />

            <div className="flex justify-between text-lg font-semibold">
              <p>Total</p>
              <p>
                ₹
                {getTotalcartamount() === 0
                  ? 0
                  : getTotalcartamount() + 2}
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/order")}
            className="w-full max-w-[260px] rounded-xl bg-red-500 py-3 font-medium text-white transition duration-300 hover:bg-red-600 hover:shadow-lg"
          >
            PROCEED TO CHECKOUT
          </button>
        </div>

    
        <div className="flex-1 rounded-3xl bg-white dark:bg-slate-900 shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-6">
          <p className="text-gray-700 dark:text-gray-300 text-lg">
            If you have a promo code, enter it here.
          </p>

          <div className="mt-4 flex overflow-hidden rounded-2xl bg-slate-700">
            <input
              type="text"
              placeholder="Promo Code"
              className="flex-1 bg-transparent px-4 py-4 text-white placeholder:text-gray-300 outline-none"
            />

            <button className="bg-red-500 px-6 text-white transition hover:bg-red-600">
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;