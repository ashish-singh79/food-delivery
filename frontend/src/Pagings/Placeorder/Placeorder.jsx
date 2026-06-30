import React, { useContext } from "react";
import { StoreContext } from "../../Contest/storecontacts";
import { useNavigate } from "react-router-dom";
const Placeorder = () => {
  const { getTotalcartamount } = useContext(StoreContext);
   const navigate = useNavigate();
  return (
    <form className="mt-24 flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">

      {/* Left Side */}
      <div className="w-full max-w-xl">

        <p className="mb-8 text-3xl font-semibold text-gray-800 dark:text-white">
          Delivery Information
        </p>

        <div className="mb-4 flex flex-col gap-4 sm:flex-row">
          <input
            type="text"
            placeholder="First Name"
            className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
          />

          <input
            type="text"
            placeholder="Last Name"
            className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
          />
        </div>

        <input
          type="email"
          placeholder="Email Address"
          className="mb-4 w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
        />

        <input
          type="text"
          placeholder="Street"
          className="mb-4 w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
        />

        <div className="mb-4 flex flex-col gap-4 sm:flex-row">
          <input
            type="text"
            placeholder="City"
            className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
          />

          <input
            type="text"
            placeholder="State"
            className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
          />
        </div>

        <div className="mb-4 flex flex-col gap-4 sm:flex-row">
          <input
            type="text"
            placeholder="Zip Code"
            className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
          />

          <input
            type="text"
            placeholder="Country"
            className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
          />
        </div>

        <input
          type="text"
          placeholder="Phone"
          className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
        />
      </div>

      {/* Right Side */}
      <div className="w-full max-w-md">

        <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">

          <h2 className="mb-6 text-2xl font-bold text-gray-800 dark:text-white">
            Cart Totals
          </h2>

          <div className="space-y-4">

            <div className="flex justify-between text-gray-600 dark:text-gray-300">
              <p>Subtotal</p>
              <p>${getTotalcartamount()}</p>
            </div>

            <hr />

            <div className="flex justify-between text-gray-600 dark:text-gray-300">
              <p>Delivery Fee</p>
              <p>${getTotalcartamount() === 0 ? 0 : 2}</p>
            </div>

            <hr />

            <div className="flex justify-between text-lg font-bold text-gray-800 dark:text-white">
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
          onClick={() =>{
            navigate("/");
          } }
           className="mt-8 w-full rounded-lg bg-green-600 py-3 font-semibold text-white transition duration-300 hover:bg-green-700 hover:shadow-lg"
          >
           
          
            PROCEED TO PAYMENT
          </button>

        </div>

      </div>

    </form>
  );
};

export default Placeorder;