import React, { useState, useContext, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../Contest/storecontacts";
import Togglebtn from "../Tooglebtn/Tooglebtn";
import { HiMenu } from "react-icons/hi";
import axios from "axios";
import { toast } from "react-toastify";

const Navbar = ({
  setShowlogin,
  search,
  setSearch,
  resetFilters,
  darkMode,
  setDarkMode,
  category,
}) => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const profileRef = useRef(null);

  const { getTotalcartamount, user, setUser } = useContext(StoreContext);

  // reset search + close menus on route change
  useEffect(() => {
    setSearch("");
    setMobileMenu(false);
    setShowProfileMenu(false);
  }, [location.pathname, setSearch]);

  // close profile dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    try {
      const baseURL = import.meta.env.VITE_API_URL;

      const response = await axios.post(
        `${baseURL}/api/auth/signout`,
        {},
        { withCredentials: true }
      );

      console.log("LOGOUT RESPONSE:", response.data);

      if (response.data.success) {
        setUser(null);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        setMobileMenu(false);
        setShowProfileMenu(false);
        toast.success(response.data.message || "Logout successful");
        navigate("/");
      } else {
        toast.error(response.data.message || "Logout failed");
      }
    } catch (error) {
      console.log("LOGOUT ERROR FULL:", error);
      console.log("LOGOUT ERROR RESPONSE:", error.response);
      console.log("LOGOUT ERROR DATA:", error.response?.data);
      console.log("LOGOUT ERROR STATUS:", error.response?.status);

      toast.error(error.response?.data?.message || "Logout failed");
    }
  };

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      setMobileMenu(false);

      document.getElementById("food-display")?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white dark:bg-slate-900 shadow-md">
      <div className="flex h-20 w-full items-center justify-between px-6 lg:px-10">
        {/* LOGO */}
        <Link to="/">
          <img
            src={assets.logo}
            alt="logo"
            className="w-36 cursor-pointer hover:scale-105 duration-300"
          />
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden lg:flex items-center gap-8 font-medium text-gray-700 dark:text-gray-200">
          <Link
            to="/"
            onClick={() => {
              resetFilters();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Home
          </Link>

          <a
            href="#explore-menu"
            onClick={resetFilters}
            className="hover:text-red-500"
          >
            Menu
          </a>

          <a
            href="#app-download"
            onClick={resetFilters}
            className="hover:text-red-500"
          >
            Mobile App
          </a>

          <a
            href="#footer"
            onClick={resetFilters}
            className="hover:text-red-500"
          >
            Contact
          </a>
        </ul>

        {/* DESKTOP RIGHT */}
        <div className="hidden lg:flex items-center gap-5">
          <input
            type="text"
            placeholder="Search food..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearch}
            className="w-56 rounded-full border border-gray-300 px-5 py-2 outline-none focus:border-red-500"
          />

          <Togglebtn darkMode={darkMode} setDarkMode={setDarkMode} />

          {/* CART */}
          <div className="relative">
            <Link to="/cart">
              <img src={assets.basket_icon} alt="cart" className="w-7" />
            </Link>

            {getTotalcartamount() !== 0 && (
              <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500"></div>
            )}
          </div>

          {/* USER / SIGN IN */}
          {user?.fullName ? (
            <div className="relative" ref={profileRef}>
              <div
                onClick={() => setShowProfileMenu((prev) => !prev)}
                className="flex items-center gap-2 cursor-pointer rounded-full border px-3 py-2 hover:shadow-md transition"
              >
                <img
                  src={assets.profile_icon}
                  alt="profile"
                  className="w-8 h-8 rounded-full"
                />
                <p className="font-medium text-gray-700 dark:text-white">
                  {user.fullName}
                </p>
              </div>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-44 rounded-lg bg-white shadow-lg border dark:bg-slate-800 z-50">
                  <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                    <li
                      onClick={() => {
                        navigate("/myorders");
                        setShowProfileMenu(false);
                      }}
                      className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer"
                    >
                      My Orders
                    </li>

                    <li
                      onClick={() => {
                        navigate("/profile");
                        setShowProfileMenu(false);
                      }}
                      className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer"
                    >
                      Profile
                    </li>

                    <li
                      className="px-4 py-2 hover:bg-red-100 dark:hover:bg-red-900 cursor-pointer text-red-500"
                      onClick={handleLogout}
                    >
                      Logout
                    </li>
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => setShowlogin(true)}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full"
            >
              Sign In
            </button>
          )}
        </div>

        {/* MOBILE RIGHT */}
        <div className="flex items-center gap-4 lg:hidden">
          <Togglebtn darkMode={darkMode} setDarkMode={setDarkMode} />

          <Link to="/cart" className="relative">
            <img src={assets.basket_icon} alt="cart" className="w-7" />
            {getTotalcartamount() !== 0 && (
              <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500"></div>
            )}
          </Link>

          <button onClick={() => setMobileMenu(true)}>
            <HiMenu className="text-3xl text-gray-800 dark:text-white" />
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileMenu && (
        <>
          {/* overlay */}
          <div
            className="fixed inset-0 bg-black/40 lg:hidden z-40"
            onClick={() => {
              setMobileMenu(false);
              setShowProfileMenu(false);
            }}
          />

          {/* menu */}
          <div className="absolute top-20 left-0 w-full bg-white dark:bg-slate-900 shadow-lg lg:hidden z-50">
            <div className="flex flex-col p-6 gap-5">
              <input
                type="text"
                placeholder="Search food..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={handleSearch}
                className="w-full rounded-full border px-5 py-2"
              />

              <Link
                to="/"
                onClick={() => {
                  setMobileMenu(false);
                  setShowProfileMenu(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Home
              </Link>

              <a
                href="#explore-menu"
                onClick={() => {
                  resetFilters();
                  setMobileMenu(false);
                  setShowProfileMenu(false);
                }}
              >
                Menu
              </a>

              <a
                href="#app-download"
                onClick={() => {
                  setMobileMenu(false);
                  setShowProfileMenu(false);
                }}
              >
                Mobile App
              </a>

              <a
                href="#footer"
                onClick={() => {
                  setMobileMenu(false);
                  setShowProfileMenu(false);
                }}
              >
                Contact Us
              </a>

              {/* USER / SIGN IN IN MOBILE */}
              {user?.fullName ? (
                <div className="relative">
                  <div
                    onClick={() => setShowProfileMenu((prev) => !prev)}
                    className="flex items-center gap-2 cursor-pointer rounded-full border px-3 py-2 hover:shadow-md transition"
                  >
                    <img
                      src={assets.profile_icon}
                      alt="profile"
                      className="w-8 h-8 rounded-full"
                    />
                    <p className="font-medium text-gray-700 dark:text-white">
                      {user.fullName}
                    </p>
                  </div>

                  {showProfileMenu && (
                    <div className="mt-2 w-full rounded-lg bg-white shadow-lg border dark:bg-slate-800 z-50">
                      <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                        <li
                          onClick={() => {
                            navigate("/myorders");
                            setShowProfileMenu(false);
                            setMobileMenu(false);
                          }}
                          className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer"
                        >
                          My Orders
                        </li>

                        <li
                          onClick={() =>{
                            navigate("/profile");
                            setMobileMenu(false);
                            setShowProfileMenu(false);
                          }}
                          className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer"
                        >
                          Profile
                        </li>

                        <li
                          className="px-4 py-2 hover:bg-red-100 dark:hover:bg-red-900 cursor-pointer text-red-500"
                          onClick={handleLogout}
                        >
                          Logout
                        </li>
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setShowlogin(true)}
                  className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;