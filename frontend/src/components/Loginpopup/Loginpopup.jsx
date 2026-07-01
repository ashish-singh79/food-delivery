import axios from "axios";
import React, { useState } from "react";
import { assets } from "../../assets/assets";
import { toast } from "react-toastify";

const Loginpopup = ({ setShowlogin, setUser }) => {
  const [currState, setCurrState] = useState("Login");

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
  console.log("VITE_API_URL =", import.meta.env.VITE_API_URL);
  const baseURL = import.meta.env.VITE_API_URL;
   console.log("BASE URL =", baseURL);
console.log("TYPE =", typeof baseURL);
console.log("LOGIN URL =", `${baseURL}/api/auth/signin`);

  try {
    let url = "";

    if (currState === "Sign Up") {
      url =`${baseURL}/api/auth/signup`;
    } else {
      url = `${baseURL}/api/auth/signin`;
    }

    // ✅ payload should be OUTSIDE axios
    const payload =
      currState === "Sign Up"
        ? { ...data, role: "user" }
        : { email: data.email, password: data.password };

    // ✅ correct axios call
    const response = await axios.post(url, payload, {
      withCredentials: true,
    });

    toast.success(response.data.message || "Success");
    setUser(response.data.user);
    setShowlogin(false);

  } catch (error) {
    console.log(error);
    toast.error(error.response?.data?.message || "Something went wrong");
  }
};

console.log("test change");
  
  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <form
        onSubmit={handlerSubmit}
        className="animate-fadeIn w-[90%] max-w-[380px] rounded-xl bg-white p-7 text-gray-500 shadow-2xl"
      >
        {/* Title */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-black">{currState}</h2>

          <img
            onClick={() => setShowlogin(false)}
            src={assets.cross_icon}
            alt="Close"
            className="w-4 cursor-pointer transition duration-200 hover:rotate-90"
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
              className="rounded-md border border-gray-300 p-3 outline-none transition focus:border-red-500"
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={data.email}
            onChange={onChangeHandler}
            autoComplete="username"
            required
            className="rounded-md border border-gray-300 p-3 outline-none transition focus:border-red-500"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={data.password}
            onChange={onChangeHandler}
            autoComplete="current-password"
            required
            className="rounded-md border border-gray-300 p-3 outline-none transition focus:border-red-500"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="mt-6 w-full rounded-md bg-red-500 py-3 text-white transition duration-300 hover:bg-red-600"
        >
          {currState === "Sign Up" ? "Create Account" : "Login"}
        </button>

        {/* Terms */}
        <div className="mt-4 flex items-start gap-2 text-sm">
          <input type="checkbox" required className="mt-1" />

          <p>
            By continuing, I agree to the terms of use & privacy policy.
          </p>
        </div>

        {/* Switch */}
        <p className="mt-5 text-center text-sm">
          {currState === "Login" ? (
            <>
              Create a new account?{" "}
              <span
                onClick={() => setCurrState("Sign Up")}
                className="cursor-pointer font-semibold text-red-500 hover:underline"
              >
                Click here
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                onClick={() => setCurrState("Login")}
                className="cursor-pointer font-semibold text-red-500 hover:underline"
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
