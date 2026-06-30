import React, { useState, useContext,useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../Contest/storecontacts";
import Togglebtn from "../Tooglebtn/Tooglebtn";
import { HiMenu } from "react-icons/hi";

const Navbar = ({
  setShowlogin,
  search,
  setSearch,
   category,
  setCategory,
  resetFilters,
  setFinalSearch,
  darkMode,
  setDarkMode,
}) => {
  const [mobileMenu, setMobileMenu] = useState(false);

  const location = useLocation();

  useEffect(() => {
    setSearch("");
    setMobileMenu(false);
    // setFinalSearch("");
  }, [location.pathname]);

  
  const { getTotalcartamount } = useContext(StoreContext);

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      // setFinalSearch(search);
         setMobileMenu(false);
      document.getElementById("food-display")?.scrollIntoView({
        behavior: "smooth",
      });

      // setSearch("");
      // setFinalSearch("");
     
      
    }
  };

  const activeLink = (path) =>
    location.pathname === path
      ? "text-red-500 border-b-2 border-red-500 pb-1"
      : "";

  return (
    <nav className="sticky top-0 z-50 w-full bg-white dark:bg-slate-900 shadow-md">
      <div className="flex h-20 w-full items-center justify-between px-6 lg:px-10">

        {/* Logo */}
        <Link to="/">
          <img
            src={assets.logo}
            alt="logo"
            className="w-36 cursor-pointer hover:scale-105 duration-300"
          />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8 font-medium text-gray-700 dark:text-gray-200">


          <Link
            to="/"
            onClick={() => {
            resetFilters();
              window.scrollTo({ top: 0, behavior: "smooth" })
            }}
          >
            Home
          </Link>


              <a
                href="#explore-menu"
              onClick={() => 
                  resetFilters() 
                }
                className="hover:text-red-500"
                >
                Menu
              </a>

          <a href="#app-download" onClick={() => 
           resetFilters() 
           }
             className="hover:text-red-500">
                 Mobile App
          </a>

          <a href="#footer"
          onClick={() =>
               resetFilters() 
            }
           className="hover:text-red-500">
            Contact
          </a>
        </ul>

        {/* Desktop Right */}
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

          <div className="relative">
            <Link to="/cart">
              <img
                src={assets.basket_icon}
                alt="cart"
                className="w-7 hover:scale-110 duration-300"
              />
            </Link>

            {getTotalcartamount() !== 0 && (
              <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500"></div>
            )}
          </div>

          <button
            onClick={() => setShowlogin(true)}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full"
          >
            Sign In
          </button>
        </div>

        {/* Mobile Right */}
        <div className="flex items-center gap-4 lg:hidden">

          <Togglebtn darkMode={darkMode} setDarkMode={setDarkMode} />

          <Link to="/cart" className="relative">
            <img src={assets.basket_icon} alt="cart" className="w-7" />

            {getTotalcartamount() !== 0 && (
              <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500"></div>
            )}
          </Link>

          <button onClick={() => setMobileMenu(true)}>
            <HiMenu className="text-3xl text-gray-800" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <>
          <div
            className="fixed inset-0 bg-black/40 lg:hidden"
            onClick={() => setMobileMenu(false)}
          />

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
                  onClick={() => { setMobileMenu(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  Home
                                              </Link>
                              {/* <a href="#home">
                                Home
                              </a>
                                */}
 
              <a href="#explore-menu" onClick={() =>{
                 resetFilters();
               setMobileMenu(false)}}>
                Menu
              </a>

              <a href="#app-download" onClick={() => setMobileMenu(false)}>
                Mobile App
              </a>

              <a href="#footer" onClick={() => setMobileMenu(false)}>
                Contact Us
              </a>

              <button
                onClick={() => {
                  setShowlogin(true);
                  setMobileMenu(false);
                }}
                className="bg-red-500 text-white py-2 rounded-full"
              >
                Sign In
              </button>
            </div>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;