// import React, { useState, useContext,useEffect } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { assets } from "../../assets/assets";
// import { StoreContext } from "../../Contest/storecontacts";
// import Togglebtn from "../Tooglebtn/Tooglebtn";
// import { HiMenu } from "react-icons/hi";

// const Navbar = ({
//   setShowlogin,
//   search,
//   setSearch,
//    category,
//   setCategory,
//   resetFilters,
//   setFinalSearch,
//   darkMode,
//   setDarkMode,
//   user,
//   setUser,
// }) => {
//   const [mobileMenu, setMobileMenu] = useState(false);

//   const location = useLocation();

//   useEffect(() => {
//     setSearch("");
//     setMobileMenu(false);
//     // setFinalSearch("");
//   }, [location.pathname]);

  
//   const { getTotalcartamount } = useContext(StoreContext);

//   const handleSearch = (e) => {
//     if (e.key === "Enter") {
//       // setFinalSearch(search);
//          setMobileMenu(false);
//       document.getElementById("food-display")?.scrollIntoView({
//         behavior: "smooth",
//       });

//       // setSearch("");
//       // setFinalSearch("");
     
      
//     }
//   };

//   const activeLink = (path) =>
//     location.pathname === path
//       ? "text-red-500 border-b-2 border-red-500 pb-1"
//       : "";

//   return (
//     <nav className="sticky top-0 z-50 w-full bg-white dark:bg-slate-900 shadow-md">
//       <div className="flex h-20 w-full items-center justify-between px-6 lg:px-10">

//         {/* Logo */}
//         <Link to="/">
//           <img
//             src={assets.logo}
//             alt="logo"
//             className="w-36 cursor-pointer hover:scale-105 duration-300"
//           />
//         </Link>

//         {/* Desktop Menu */}
//         <ul className="hidden lg:flex items-center gap-8 font-medium text-gray-700 dark:text-gray-200">


//           <Link
//             to="/"
//             onClick={() => {
//             resetFilters();
//               window.scrollTo({ top: 0, behavior: "smooth" })
//             }}
//           >
//             Home
//           </Link>


//               <a
//                 href="#explore-menu"
//               onClick={() => 
//                   resetFilters() 
//                 }
//                 className="hover:text-red-500"
//                 >
//                 Menu
//               </a>

//           <a href="#app-download" onClick={() => 
//            resetFilters() 
//            }
//              className="hover:text-red-500">
//                  Mobile App
//           </a>

//           <a href="#footer"
//           onClick={() =>
//                resetFilters() 
//             }
//            className="hover:text-red-500">
//             Contact
//           </a>
//         </ul>

//         {/* Desktop Right */}
//         <div className="hidden lg:flex items-center gap-5">

//           <input
//             type="text"
//             placeholder="Search food..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             onKeyDown={handleSearch}
//             className="w-56 rounded-full border border-gray-300 px-5 py-2 outline-none focus:border-red-500"
//           />

//           <Togglebtn darkMode={darkMode} setDarkMode={setDarkMode} />

//           <div className="relative">
//             <Link to="/cart">
//               <img
//                 src={assets.basket_icon}
//                 alt="cart"
//                 className="w-7 hover:scale-110 duration-300"
//               />
//             </Link>

//             {getTotalcartamount() !== 0 && (
//               <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500"></div>
//             )}
//           </div>


//           {user ? (
//   <div className="text-green-600 font-semibold">
//     {user.fullName}
//   </div>
// ) : (
//   <button
//     onClick={() => setShowlogin(true)}
//     className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full"
//   >
//     Sign In
//   </button>
// )}

//           {/* <button
//             onClick={() => setShowlogin(true)}
//             className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full"
//           >
//             Sign In
//           </button> */}
//         </div>

//         {/* Mobile Right */}
//         <div className="flex items-center gap-4 lg:hidden">

//           <Togglebtn darkMode={darkMode} setDarkMode={setDarkMode} />

//           <Link to="/cart" className="relative">
//             <img src={assets.basket_icon} alt="cart" className="w-7" />

//             {getTotalcartamount() !== 0 && (
//               <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500"></div>
//             )}
//           </Link>

//           <button onClick={() => setMobileMenu(true)}>
//             <HiMenu className="text-3xl text-gray-800" />
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {mobileMenu && (
//         <>
//           <div
//             className="fixed inset-0 bg-black/40 lg:hidden"
//             onClick={() => setMobileMenu(false)}
//           />

//           <div className="absolute top-20 left-0 w-full bg-white dark:bg-slate-900 shadow-lg lg:hidden z-50">
//             <div className="flex flex-col p-6 gap-5">

//               <input
//                 type="text"
//                 placeholder="Search food..."
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 onKeyDown={handleSearch}
//                 className="w-full rounded-full border px-5 py-2"
//               />
//                   <Link 
//                   to="/"
//                   onClick={() => { setMobileMenu(false);
//                   window.scrollTo({ top: 0, behavior: "smooth" });
//                   }}
//                 >
//                   Home
//               </Link>
//                               {/* <a href="#home">
//                                 Home
//                               </a>
//                                 */}
 
//               <a href="#explore-menu" onClick={() =>{
//                  resetFilters();
//                setMobileMenu(false)}}>
//                 Menu
//               </a>

//               <a href="#app-download" onClick={() => setMobileMenu(false)}>
//                 Mobile App
//               </a>

//               <a href="#footer" onClick={() => setMobileMenu(false)}>
//                 Contact Us
//              < a />  
//                <button
//                  onClick={() => {
//                    setShowlogin(true);
//                 setMobileMenu(false);
//                  }}
//                  className="bg-red-500 text-white py-2 rounded-full" >
//                     Sign In 
//               </button> 
//             </div>
//           </div>
//         </>
      
//     </nav>
//   );
// };
// export default Navbar;


// import React, { useState, useContext, useEffect } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { assets } from "../../assets/assets";
// import { StoreContext } from "../../Contest/storecontacts";
// import Togglebtn from "../Tooglebtn/Tooglebtn";
// import { HiMenu } from "react-icons/hi";

// const Navbar = ({
//   setShowlogin,
//   search,
//   setSearch,
//   category,
//   setCategory,
//   resetFilters,
//   setFinalSearch,
//   darkMode,
//   setDarkMode,
//   user,
//   setUser,
// }) => {
//   const [mobileMenu, setMobileMenu] = useState(false);
//   const location = useLocation();

//   const { getTotalcartamount } = useContext(StoreContext);

//   useEffect(() => {
//     setSearch("");
//     setMobileMenu(false);
//   }, [location.pathname]);

//   const handleSearch = (e) => {
//     if (e.key === "Enter") {
//       setMobileMenu(false);

//       document.getElementById("food-display")?.scrollIntoView({
//         behavior: "smooth",
//       });
//     }
//   };

//   return (
//     <nav className="sticky top-0 z-50 w-full bg-white dark:bg-slate-900 shadow-md">
//       <div className="flex h-20 w-full items-center justify-between px-6 lg:px-10">

//         {/* Logo */}
//         <Link to="/">
//           <img
//             src={assets.logo}
//             alt="logo"
//             className="w-36 cursor-pointer hover:scale-105 duration-300"
//           />
//         </Link>

//         {/* Desktop Menu */}
//         <ul className="hidden lg:flex items-center gap-8 font-medium text-gray-700 dark:text-gray-200">
//           <Link
//             to="/"
//             onClick={() => {
//               resetFilters();
//               window.scrollTo({ top: 0, behavior: "smooth" });
//             }}
//           >
//             Home
//           </Link>

//           <a href="#explore-menu" onClick={resetFilters} className="hover:text-red-500">
//             Menu
//           </a>

//           <a href="#app-download" onClick={resetFilters} className="hover:text-red-500">
//             Mobile App
//           </a>

//           <a href="#footer" onClick={resetFilters} className="hover:text-red-500">
//             Contact
//           </a>
//         </ul>

//         {/* Desktop Right */}
//         <div className="hidden lg:flex items-center gap-5">

//           <input
//             type="text"
//             placeholder="Search food..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             onKeyDown={handleSearch}
//             className="w-56 rounded-full border border-gray-300 px-5 py-2 outline-none focus:border-red-500"
//           />

//           <Togglebtn darkMode={darkMode} setDarkMode={setDarkMode} />

//           <div className="relative">
//             <Link to="/cart">
//               <img src={assets.basket_icon} alt="cart" className="w-7" />
//             </Link>

//             {getTotalcartamount() !== 0 && (
//               <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500"></div>
//             )}
//           </div>

//           {user ? (
//             <div className="text-green-600 font-semibold">
//               {user.fullName}
//             </div>
//           ) : (
//             <button
//               onClick={() => setShowlogin(true)}
//               className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full"
//             >
//               Sign In
//             </button>
//           )}
//         </div>

//         {/* Mobile Right */}
//         <div className="flex items-center gap-4 lg:hidden">
//           <Togglebtn darkMode={darkMode} setDarkMode={setDarkMode} />

//           <Link to="/cart" className="relative">
//             <img src={assets.basket_icon} alt="cart" className="w-7" />

//             {getTotalcartamount() !== 0 && (
//               <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500"></div>
//             )}
//           </Link>

//           <button onClick={() => setMobileMenu(true)}>
//             <HiMenu className="text-3xl text-gray-800" />
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {mobileMenu && (
//         <>
//           <div
//             className="fixed inset-0 bg-black/40 lg:hidden"
//             onClick={() => setMobileMenu(false)}
//           />

//           <div className="absolute top-20 left-0 w-full bg-white dark:bg-slate-900 shadow-lg lg:hidden z-50">
//             <div className="flex flex-col p-6 gap-5">

//               <input
//                 type="text"
//                 placeholder="Search food..."
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 onKeyDown={handleSearch}
//                 className="w-full rounded-full border px-5 py-2"
//               />

//               <Link
//                 to="/"
//                 onClick={() => {
//                   setMobileMenu(false);
//                   window.scrollTo({ top: 0, behavior: "smooth" });
//                 }}
//               >
//                 Home
//               </Link>

//               <a
//                 href="#explore-menu"
//                 onClick={() => {
//                   resetFilters();
//                   setMobileMenu(false);
//                 }}
//               >
//                 Menu
//               </a>

//               <a
//                 href="#app-download"
//                 onClick={() => setMobileMenu(false)}
//               >
//                 Mobile App
//               </a>

//               <a
//                 href="#footer"
//                 onClick={() => setMobileMenu(false)}
//               >
//                 Contact Us
//               </a>

//               {/* {!user && ( */}
//                 <button
//                   onClick={() => {
//                     setShowlogin(true);
//                     setMobileMenu(false);
//                   }}
//                   className="bg-red-500 text-white py-2 rounded-full"
//                 >
//                   Sign In
//                 </button>
//               {/* )} */}
//             </div>
//           </div>
//         </>
//       )}
//     </nav>
//   );
// };

// export default Navbar;


import React, { useState, useContext, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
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
  
}) => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const location = useLocation();

  const { getTotalcartamount, user, setUser } = useContext(StoreContext);

  // reset search + close menu on route change
  useEffect(() => {
    setSearch("");
    setMobileMenu(false);
  }, [location.pathname, setSearch]);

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
      setMobileMenu(false);
      toast.success(response.data.message || "Logout successful");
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

          <a href="#explore-menu" onClick={resetFilters} className="hover:text-red-500">
            Menu
          </a>

          <a href="#app-download" onClick={resetFilters} className="hover:text-red-500">
            Mobile App
          </a>

          <a href="#footer" onClick={resetFilters} className="hover:text-red-500">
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

{user?.fullName ? (
  <div className="relative group">
    <div className="flex items-center gap-2 cursor-pointer rounded-full border px-3 py-2 hover:shadow-md transition">
      <img
        src={assets.profile_icon}
        alt="profile"
        className="w-8 h-8 rounded-full"
      />
      <p className="font-medium text-gray-700 dark:text-white">
        {user.fullName}
      </p>
    </div>

    <div className="absolute right-0 mt-2 hidden w-44 rounded-lg bg-white shadow-lg border group-hover:block dark:bg-slate-800 z-50">
      <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
        <li className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer">
          My Orders
        </li>
        <li className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer">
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
  </div>
) : (
  <button
    onClick={() => setShowlogin(true)}
    className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full"
  >
    Sign In
  </button>
)}

          {/* LOGIN / USER */}
          {/* {user ? (
            <div className="text-green-600 font-semibold">
              {user.fullName}
            </div>
          ) : (
            <button
              onClick={() => setShowlogin(true)}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full"
            >
              Sign In
            </button>
          )} */}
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
            <HiMenu className="text-3xl text-gray-800" />
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileMenu && (
        <>
          {/* overlay */}
          <div
            className="fixed inset-0 bg-black/40 lg:hidden"
            onClick={() => setMobileMenu(false)}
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
                }}
              >
                Menu
              </a>

              <a href="#app-download" onClick={() => setMobileMenu(false)}>
                Mobile App
              </a>

              <a href="#footer" onClick={() => setMobileMenu(false)}>
                Contact Us
              </a>

{user?.fullName ? (
  <div className="relative group">
    <div className="flex items-center gap-2 cursor-pointer rounded-full border px-3 py-2 hover:shadow-md transition">
      <img
        src={assets.profile_icon}
        alt="profile"
        className="w-8 h-8 rounded-full"
      />
      <p className="font-medium text-gray-700 dark:text-white">
        {user.fullName}
      </p>
    </div>

    <div className="absolute right-0 mt-2 hidden w-44 rounded-lg bg-white shadow-lg border group-hover:block dark:bg-slate-800 z-50">
      <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
        <li className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer">
          My Orders
        </li>
        <li className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer">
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