

// import axios from "axios";
// import React, { useState, useContext } from "react";
// import { assets } from "../../assets/assets";
// import { toast } from "react-toastify";
// import { StoreContext } from "../../Contest/storecontacts";

// const Loginpopup = ({ setShowlogin }) => {
//   const { setUser } = useContext(StoreContext);

//   const [currState, setCurrState] = useState("Login");
//   const [loading, setLoading] = useState(false);

//   const [data, setData] = useState({
//     fullName: "",
//     email: "",
//     password: "",
//   });

//   const onChangeHandler = (event) => {
//     const { name, value } = event.target;

//     setData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handlerSubmit = async (event) => {
//     event.preventDefault();

//     if (loading) return;
//     setLoading(true);

//     try {
//       const baseURL = import.meta.env.VITE_API_URL;

//       const isSignup = currState === "Sign Up";

//       const url = isSignup
//         ? `${baseURL}/api/auth/signup`
//         : `${baseURL}/api/auth/signin`;

//       const payload = isSignup
//         ? { ...data, role: "user" }
//         : { email: data.email, password: data.password };

//       const response = await axios.post(url, payload, {
//         withCredentials: true,
//       });

//       console.log("AUTH RESPONSE:", response.data);

//       // 🔥 success check
//       if (response.data.success || response.data.user) {
//         setUser(response.data.user);
//         setShowlogin(false);

//         toast.success(
//           response.data.message ||
//             (isSignup ? "Signup successful" : "Login successful")
//         );

//         setData({
//           fullName: "",
//           email: "",
//           password: "",
//         });
//       } else {
//         toast.error(response.data.message || "Invalid credentials");
//       }
//     } catch (error) {
//       console.log("AUTH ERROR:", error);
//       toast.error(error.response?.data?.message || "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 backdrop-blur-sm">
//       <form
//         onSubmit={handlerSubmit}
//         className="w-[90%] max-w-[380px] rounded-xl bg-white p-7 text-gray-500 shadow-2xl"
//       >
//         {/* Title */}
//         <div className="mb-6 flex items-center justify-between">
//           <h2 className="text-2xl font-bold text-black">{currState}</h2>

//           <img
//             onClick={() => setShowlogin(false)}
//             src={assets.cross_icon}
//             alt="Close"
//             className="w-4 cursor-pointer"
//           />
//         </div>

//         {/* Inputs */}
//         <div className="flex flex-col gap-5">
//           {currState === "Sign Up" && (
//             <input
//               type="text"
//               name="fullName"
//               placeholder="Your Name"
//               value={data.fullName}
//               onChange={onChangeHandler}
//               required
//               className="border p-3 rounded-md"
//             />
//           )}

//           <input
//             type="email"
//             name="email"
//             placeholder="Your Email"
//             value={data.email}
//             onChange={onChangeHandler}
//             required
//             className="border p-3 rounded-md"
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={data.password}
//             onChange={onChangeHandler}
//             required
//             className="border p-3 rounded-md"
//           />
//         </div>

//         {/* Button */}
//         <button
//           type="submit"
//           disabled={loading}
//           className="mt-6 w-full rounded-md bg-red-500 py-3 text-white disabled:opacity-70"
//         >
//           {loading
//             ? "Processing..."
//             : currState === "Sign Up"
//             ? "Create Account"
//             : "Login"}
//         </button>

//         {/* Switch */}
//         <p className="mt-5 text-center text-sm">
//           {currState === "Login" ? (
//             <>
//               Create account?{" "}
//               <span
//                 onClick={() => setCurrState("Sign Up")}
//                 className="cursor-pointer text-red-500"
//               >
//                 Click here
//               </span>
//             </>
//           ) : (
//             <>
//               Already have account?{" "}
//               <span
//                 onClick={() => setCurrState("Login")}
//                 className="cursor-pointer text-red-500"
//               >
//                 Login here
//               </span>
//             </>
//           )}
//         </p>
//       </form>
//     </div>
//   );
// };

// export default Loginpopup;

import axios from "axios";
import React, { useState, useContext } from "react";
import { assets } from "../../assets/assets";
import { toast } from "react-toastify";
import { StoreContext } from "../../Contest/storecontacts";

const Loginpopup = ({ setShowlogin }) => {
  const { setUser } = useContext(StoreContext);

  const [currState, setCurrState] = useState("Login");
  const [loading, setLoading] = useState(false);

  const [data, setData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const onChangeHandler = (event) => {
    const { name, value } = event.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlerSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;
    setLoading(true);

    try {
      const baseURL = import.meta.env.VITE_API_URL;
      const isSignup = currState === "Sign Up";

      const url = isSignup
        ? `${baseURL}/api/auth/signup`
        : `${baseURL}/api/auth/signin`;

      const payload = isSignup
        ? { ...data, role: "user" }
        : { email: data.email, password: data.password };

      const response = await axios.post(url, payload, {
        withCredentials: true,
      });

      console.log("AUTH RESPONSE:", response.data);

      if (response.data.success) {
        // ===== IMPORTANT FIX =====
        // token ko localStorage me save karo
        if (response.data.token) {
          localStorage.setItem("token", response.data.token);
        }

        // user ko localStorage me save karo
        if (response.data.user) {
          localStorage.setItem("user", JSON.stringify(response.data.user));
          setUser(response.data.user);
        }

        setShowlogin(false);

        toast.success(
          response.data.message ||
            (isSignup ? "Signup successful" : "Login successful")
        );

        setData({
          fullName: "",
          email: "",
          password: "",
        });
      } else {
        toast.error(response.data.message || "Invalid credentials");
      }
    } catch (error) {
      console.log("AUTH ERROR:", error);
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <form
        onSubmit={handlerSubmit}
        className="w-[90%] max-w-[380px] rounded-xl bg-white p-7 text-gray-500 shadow-2xl"
      >
        {/* Title */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-black">{currState}</h2>

          <img
            onClick={() => setShowlogin(false)}
            src={assets.cross_icon}
            alt="Close"
            className="w-4 cursor-pointer"
          />
        </div>

        {/* Inputs */}
        <div className="flex flex-col gap-5">
          {currState === "Sign Up" && (
            <input
              type="text"
              name="fullName"
              placeholder="Your Name"
              value={data.fullName}
              onChange={onChangeHandler}
              required
              className="rounded-md border p-3"
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={data.email}
            onChange={onChangeHandler}
            required
            className="rounded-md border p-3"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={data.password}
            onChange={onChangeHandler}
            required
            className="rounded-md border p-3"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-md bg-red-500 py-3 text-white disabled:opacity-70"
        >
          {loading
            ? "Processing..."
            : currState === "Sign Up"
            ? "Create Account"
            : "Login"}
        </button>

        {/* Switch */}
        <p className="mt-5 text-center text-sm">
          {currState === "Login" ? (
            <>
              Create account?{" "}
              <span
                onClick={() => setCurrState("Sign Up")}
                className="cursor-pointer text-red-500"
              >
                Click here
              </span>
            </>
          ) : (
            <>
              Already have account?{" "}
              <span
                onClick={() => setCurrState("Login")}
                className="cursor-pointer text-red-500"
              >
                Login here
              </span>
            </>
          )}
        </p>
      </form>
    </div>
  );
};

export default Loginpopup;