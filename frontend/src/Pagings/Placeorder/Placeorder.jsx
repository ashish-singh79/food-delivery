// import React, { useContext } from "react";
// import { StoreContext } from "../../Contest/storecontacts";
// import { useNavigate } from "react-router-dom";
// const Placeorder = () => {
//   const { getTotalcartamount } = useContext(StoreContext);
//    const navigate = useNavigate();
//   return (
//     <form className="mt-24 flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">

//       {/* Left Side */}
//       <div className="w-full max-w-xl">

//         <p className="mb-8 text-3xl font-semibold text-gray-800 dark:text-white">
//           Delivery Information
//         </p>

//         <div className="mb-4 flex flex-col gap-4 sm:flex-row">
//           <input
//             type="text"
//             placeholder="First Name"
//             className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
//           />

//           <input
//             type="text"
//             placeholder="Last Name"
//             className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
//           />
//         </div>

//         <input
//           type="email"
//           placeholder="Email Address"
//           className="mb-4 w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
//         />

//         <input
//           type="text"
//           placeholder="Street"
//           className="mb-4 w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
//         />

//         <div className="mb-4 flex flex-col gap-4 sm:flex-row">
//           <input
//             type="text"
//             placeholder="City"
//             className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
//           />

//           <input
//             type="text"
//             placeholder="State"
//             className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
//           />
//         </div>

//         <div className="mb-4 flex flex-col gap-4 sm:flex-row">
//           <input
//             type="text"
//             placeholder="Zip Code"
//             className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
//           />

//           <input
//             type="text"
//             placeholder="Country"
//             className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
//           />
//         </div>

//         <input
//           type="text"
//           placeholder="Phone"
//           className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
//         />
//       </div>

//       {/* Right Side */}
//       <div className="w-full max-w-md">

//         <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">

//           <h2 className="mb-6 text-2xl font-bold text-gray-800 dark:text-white">
//             Cart Totals
//           </h2>

//           <div className="space-y-4">

//             <div className="flex justify-between text-gray-600 dark:text-gray-300">
//               <p>Subtotal</p>
//               <p>${getTotalcartamount()}</p>
//             </div>

//             <hr />

//             <div className="flex justify-between text-gray-600 dark:text-gray-300">
//               <p>Delivery Fee</p>
//               <p>${getTotalcartamount() === 0 ? 0 : 2}</p>
//             </div>

//             <hr />

//             <div className="flex justify-between text-lg font-bold text-gray-800 dark:text-white">
//               <p>Total</p>

//               <p>
//                 $
//                 {getTotalcartamount() === 0
//                   ? 0
//                   : getTotalcartamount() + 2}
//               </p>
//             </div>

//           </div>

//           <button
//           onClick={() =>{
//             navigate("/");
//           } }
//            className="mt-8 w-full rounded-lg bg-green-600 py-3 font-semibold text-white transition duration-300 hover:bg-green-700 hover:shadow-lg"
//           >
           
          
//             PROCEED TO PAYMENT
//           </button>

//         </div>

//       </div>

//     </form>
//   );
// };

// export default Placeorder;

// import React, { useContext, useState } from "react";
// import { StoreContext } from "../../Contest/storecontacts";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-toastify";

// const Placeorder = () => {
//   const { getTotalcartamount, cartItems, food_list, setCartItems } =
//     useContext(StoreContext);

//   const navigate = useNavigate();
//   const url = import.meta.env.VITE_API_URL;

//   // agar tum token localStorage me save karte ho
//   const token = localStorage.getItem("token");

//   const [data, setData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     street: "",
//     city: "",
//     state: "",
//     zipcode: "",
//     country: "",
//     phone: "",
//   });

//   const onChangeHandler = (event) => {
//     const name = event.target.name;
//     const value = event.target.value;
//     setData((prev) => ({ ...prev, [name]: value }));
//   };

//   const placeOrder = async (e) => {
//     e.preventDefault();

//     try {
//       if (!token) {
//         toast.error("Please login first");
//         return;
//       }

//       let orderItems = [];

//       food_list.forEach((item) => {
//         if (cartItems[item._id] > 0) {
//           let itemInfo = { ...item };
//           itemInfo.quantity = cartItems[item._id];
//           orderItems.push(itemInfo);
//         }
//       });

//       if (orderItems.length === 0) {
//         toast.error("Your cart is empty");
//         return;
//       }

//       const orderData = {
//         address: data,
//         items: orderItems,
//         amount: getTotalcartamount() + 2,
//       };

//       const response = await axios.post(
//         `${url}/api/order/place-order`,
//         orderData,
//         {
//           headers: { token },
//           withCredentials: true,
//         }
//       );

//       if (!response.data.success) {
//         toast.error(response.data.message || "Failed to create order");
//         return;
//       }

//       const { razorpayOrder, orderId, key, userId } = response.data;

//       const options = {
//         key: key,
//         amount: razorpayOrder.amount,
//         currency: razorpayOrder.currency,
//         name: "Food Delivery",
//         description: "Order Payment",
//         order_id: razorpayOrder.id,
//         handler: async function (paymentResponse) {
//           try {
//             const verifyResponse = await axios.post(
//               `${url}/api/order/verify`,
//               {
//                 ...paymentResponse,
//                 orderId,
//                 userId,
//               },
//               {
//                 withCredentials: true,
//               }
//             );

//             if (verifyResponse.data.success) {
//               toast.success("Payment successful");
//               setCartItems({});
//               navigate("/myorders");
//             } else {
//               toast.error(
//                 verifyResponse.data.message || "Payment verification failed"
//               );
//             }
//           } catch (error) {
//             console.log(error);
//             toast.error("Error verifying payment");
//           }
//         },
//         prefill: {
//           name: `${data.firstName} ${data.lastName}`,
//           email: data.email,
//           contact: data.phone,
//         },
//         notes: {
//           address: `${data.street}, ${data.city}`,
//         },
//         theme: {
//           color: "#16a34a",
//         },
//       };

//       const razorpay = new window.Razorpay(options);

//       razorpay.on("payment.failed", function (response) {
//         console.log(response.error);
//         toast.error("Payment failed");
//       });

//       razorpay.open();
//     } catch (error) {
//       console.log(error);
//       toast.error("Something went wrong while placing order");
//     }
//   };

//   return (
//     <form
//       onSubmit={placeOrder}
//       className="mt-24 flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between"
//     >
//       {/* Left Side */}
//       <div className="w-full max-w-xl">
//         <p className="mb-8 text-3xl font-semibold text-gray-800 dark:text-white">
//           Delivery Information
//         </p>

//         <div className="mb-4 flex flex-col gap-4 sm:flex-row">
//           <input
//             name="firstName"
//             onChange={onChangeHandler}
//             value={data.firstName}
//             type="text"
//             placeholder="First Name"
//             required
//             className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
//           />

//           <input
//             name="lastName"
//             onChange={onChangeHandler}
//             value={data.lastName}
//             type="text"
//             placeholder="Last Name"
//             required
//             className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
//           />
//         </div>

//         <input
//           name="email"
//           onChange={onChangeHandler}
//           value={data.email}
//           type="email"
//           placeholder="Email Address"
//           required
//           className="mb-4 w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
//         />

//         <input
//           name="street"
//           onChange={onChangeHandler}
//           value={data.street}
//           type="text"
//           placeholder="Street"
//           required
//           className="mb-4 w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
//         />

//         <div className="mb-4 flex flex-col gap-4 sm:flex-row">
//           <input
//             name="city"
//             onChange={onChangeHandler}
//             value={data.city}
//             type="text"
//             placeholder="City"
//             required
//             className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
//           />

//           <input
//             name="state"
//             onChange={onChangeHandler}
//             value={data.state}
//             type="text"
//             placeholder="State"
//             required
//             className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
//           />
//         </div>

//         <div className="mb-4 flex flex-col gap-4 sm:flex-row">
//           <input
//             name="zipcode"
//             onChange={onChangeHandler}
//             value={data.zipcode}
//             type="text"
//             placeholder="Zip Code"
//             required
//             className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
//           />

//           <input
//             name="country"
//             onChange={onChangeHandler}
//             value={data.country}
//             type="text"
//             placeholder="Country"
//             required
//             className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
//           />
//         </div>

//         <input
//           name="phone"
//           onChange={onChangeHandler}
//           value={data.phone}
//           type="text"
//           placeholder="Phone"
//           required
//           className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
//         />
//       </div>

//       {/* Right Side */}
//       <div className="w-full max-w-md">
//         <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
//           <h2 className="mb-6 text-2xl font-bold text-gray-800 dark:text-white">
//             Cart Totals
//           </h2>

//           <div className="space-y-4">
//             <div className="flex justify-between text-gray-600 dark:text-gray-300">
//               <p>Subtotal</p>
//               <p>₹{getTotalcartamount()}</p>
//             </div>

//             <hr />

//             <div className="flex justify-between text-gray-600 dark:text-gray-300">
//               <p>Delivery Fee</p>
//               <p>₹{getTotalcartamount() === 0 ? 0 : 2}</p>
//             </div>

//             <hr />

//             <div className="flex justify-between text-lg font-bold text-gray-800 dark:text-white">
//               <p>Total</p>
//               <p>₹{getTotalcartamount() === 0 ? 0 : getTotalcartamount() + 2}</p>
//             </div>
//           </div>

//           <button
//             type="submit"
//             className="mt-8 w-full rounded-lg bg-green-600 py-3 font-semibold text-white transition duration-300 hover:bg-green-700 hover:shadow-lg"
//           >
//             PROCEED TO PAYMENT
//           </button>
//         </div>
//       </div>
//     </form>
//   );
// };

// export default Placeorder;

import React, { useContext, useState } from "react";
import { StoreContext } from "../../Contest/storecontacts";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Placeorder = () => {
  const { getTotalcartamount, cartItems, food_list, setCartItems } =
    useContext(StoreContext);

  const navigate = useNavigate();
  const url = import.meta.env.VITE_API_URL;

  const token = localStorage.getItem("token");

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const placeOrder = async (e) => {
    e.preventDefault();

    try {
      if (!token) {
        toast.error("Please login first");
        navigate("/");
        return;
      }

      let orderItems = [];

      food_list.forEach((item) => {
        if (cartItems[item._id] > 0) {
          let itemInfo = { ...item };
          itemInfo.quantity = cartItems[item._id];
          orderItems.push(itemInfo);
        }
      });

      if (orderItems.length === 0) {
        toast.error("Your cart is empty");
        return;
      }

      const orderData = {
        address: data,
        items: orderItems,
        amount: getTotalcartamount() + 2,
      };

      const response = await axios.post(
        `${url}/api/order/place-order`,
        orderData,
        {
          headers: { token },
          withCredentials: true,
        }
      );

      if (!response.data.success) {
        toast.error(response.data.message || "Failed to create order");
        return;
      }

      const { razorpayOrder, orderId, key, userId } = response.data;

      const options = {
        key: key,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: "Food Delivery",
        description: "Order Payment",
        order_id: razorpayOrder.id,
        handler: async function (paymentResponse) {
          try {
            const verifyResponse = await axios.post(
              `${url}/api/order/verify`,
              {
                ...paymentResponse,
                orderId,
                userId,
              },
              {
                headers: { token }, // IMPORTANT FIX
                withCredentials: true,
              }
            );

            if (verifyResponse.data.success) {
              toast.success("Payment successful");
              setCartItems({});
              navigate("/myorders");
            } else {
              toast.error(
                verifyResponse.data.message || "Payment verification failed"
              );
            }
          } catch (error) {
            console.log(error);
            toast.error("Error verifying payment");
          }
        },
        prefill: {
          name: `${data.firstName} ${data.lastName}`,
          email: data.email,
          contact: data.phone,
        },
        notes: {
          address: `${data.street}, ${data.city}`,
        },
        theme: {
          color: "#16a34a",
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        console.log(response.error);
        toast.error("Payment failed");
      });

      razorpay.open();
    }catch (error) {
  console.log("PLACE ORDER ERROR:", error);
  console.log("ERROR RESPONSE:", error.response?.data);
  toast.error(
    error.response?.data?.message || "Something went wrong while placing order"
  );
}
}

  return (
    <form
      onSubmit={placeOrder}
      className="mt-24 flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between"
    >
      {/* Left Side */}
      <div className="w-full max-w-xl">
        <p className="mb-8 text-3xl font-semibold text-gray-800 dark:text-white">
          Delivery Information
        </p>

        <div className="mb-4 flex flex-col gap-4 sm:flex-row">
          <input
            name="firstName"
            onChange={onChangeHandler}
            value={data.firstName}
            type="text"
            placeholder="First Name"
            required
            className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
          />

          <input
            name="lastName"
            onChange={onChangeHandler}
            value={data.lastName}
            type="text"
            placeholder="Last Name"
            required
            className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
          />
        </div>

        <input
          name="email"
          onChange={onChangeHandler}
          value={data.email}
          type="email"
          placeholder="Email Address"
          required
          className="mb-4 w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
        />

        <input
          name="street"
          onChange={onChangeHandler}
          value={data.street}
          type="text"
          placeholder="Street"
          required
          className="mb-4 w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
        />

        <div className="mb-4 flex flex-col gap-4 sm:flex-row">
          <input
            name="city"
            onChange={onChangeHandler}
            value={data.city}
            type="text"
            placeholder="City"
            required
            className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
          />

          <input
            name="state"
            onChange={onChangeHandler}
            value={data.state}
            type="text"
            placeholder="State"
            required
            className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
          />
        </div>

        <div className="mb-4 flex flex-col gap-4 sm:flex-row">
          <input
            name="zipcode"
            onChange={onChangeHandler}
            value={data.zipcode}
            type="text"
            placeholder="Zip Code"
            required
            className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
          />

          <input
            name="country"
            onChange={onChangeHandler}
            value={data.country}
            type="text"
            placeholder="Country"
            required
            className="w-full rounded-md border border-gray-300 p-3 text-[15px] outline-none focus:border-red-500"
          />
        </div>

        <input
          name="phone"
          onChange={onChangeHandler}
          value={data.phone}
          type="text"
          placeholder="Phone"
          required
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
              <p>₹{getTotalcartamount()}</p>
            </div>

            <hr />

            <div className="flex justify-between text-gray-600 dark:text-gray-300">
              <p>Delivery Fee</p>
              <p>₹{getTotalcartamount() === 0 ? 0 : 2}</p>
            </div>

            <hr />

            <div className="flex justify-between text-lg font-bold text-gray-800 dark:text-white">
              <p>Total</p>
              <p>₹{getTotalcartamount() === 0 ? 0 : getTotalcartamount() + 2}</p>
            </div>
          </div>

          <button
            type="submit"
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