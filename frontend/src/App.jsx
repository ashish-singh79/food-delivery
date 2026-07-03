// import { useState, useEffect } from "react";
// import { Route, Routes, useLocation } from "react-router-dom";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import Navbar from "./components/Navbar/Navbar";
// import Footer from "./components/Footer/Footer";
// import Loginpopup from "./components/Loginpopup/Loginpopup";

// import Home from "./Pagings/Home/Home";
// import Cart from "./Pagings/Cart/Cart";
// import Placeorder from "./Pagings/Placeorder/Placeorder";

// import ScrollTop from "./components/ScrollTop";
// import Ordersuccess from "./Pagings/OrderSuccess/Ordersuccess";



// const App = () => {
//   const [showlogin, setShowlogin] = useState(false);
//   const [user, setUser] = useState(null);
  
//   const [darkMode, setDarkMode] = useState(false);
//   const [search, setSearch] = useState("");
//   // const [finalSearch, setFinalSearch] = useState("");
//   const [category, setCategory] = useState("All");
//   const location = useLocation();

//  const resetFilters = () => {
//   setSearch("");
//   setCategory("All");
// };
  

  
//   // if (!user) {
//   //   return (
//   //     <>
//   //       <Loginpopup
//   //         setUser={setUser}
//   //         setShowlogin={setShowlogin}
//   //       />

//   //       <ToastContainer />
//   //     </>
//   //   );
//   // }

//   return (
//     <div
//       className={`min-h-screen transition-colors duration-300 ${
//         darkMode
//           ? "bg-gray-900 text-white"
//           : "bg-white text-black"
//       }`}
//     >
//       {/* Login Popup */}
//       {showlogin && (
//         <Loginpopup
//           setUser={setUser}
//       setShowlogin={setShowlogin}
//         />
//       )}
//       <ScrollTop />
   
//       {/* Full Width Navbar */}
//       <Navbar
//         setShowlogin={setShowlogin}
//         search={search}
//         setSearch={setSearch}
//          category={category}
//          setCategory={setCategory}
//          resetFilters={resetFilters}
//          darkMode={darkMode}
//         setDarkMode={setDarkMode}
//       />

//       {/* Centered Website Content */}
//       <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
       
//        <Routes>

//         <Route
    
//             path="/"
//             element={
//               <Home
//                 search={search}
//                 category={category}
//                  setCategory={setCategory}
//               />
//             }
//           />
          
 
     
//         <Route
//             path="/cart"
//             element={<Cart />}
//           /> 

//           <Route
//             path="/order"
//             element={<Placeorder />}
//           />
   
        
      
//         </Routes>
//       </main>

//       {/* Full Width Footer */}
//       <Footer />

//       <ToastContainer
//         position="top-right"
//         autoClose={3000}
//         theme={darkMode ? "dark" : "light"}
//       />
//     </div>
//   );
// };

// export default App; 


import { useState, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Loginpopup from "./components/Loginpopup/Loginpopup";

import Home from "./Pagings/Home/Home";
import Cart from "./Pagings/Cart/Cart";
import Placeorder from "./Pagings/Placeorder/Placeorder";
import Ordersuccess from "./Pagings/OrderSuccess/Ordersuccess";

import ScrollTop from "./components/ScrollTop";

const App = () => {
  const [showlogin, setShowlogin] = useState(false);
  // const [user, setUser] = useState(null);

  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const location = useLocation();

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
  };

  // restore user from localStorage token if needed later
   

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "bg-gray-900 text-white" : "bg-white text-black"
      }`}
    >
      {/* Login Popup */}
      {showlogin && (
        <Loginpopup setShowlogin={setShowlogin} />
      )}

      <ScrollTop />

      {/* Navbar */}
      <Navbar
        setShowlogin={setShowlogin}
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        resetFilters={resetFilters}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        
      />

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                search={search}
                category={category}
                setCategory={setCategory}
              />
            }
          />

          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<Placeorder />} />
          <Route path="/order-success" element={<Ordersuccess />} />
        </Routes>
      </main>

      <Footer />

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme={darkMode ? "dark" : "light"}
      />
    </div>
  );
};

export default App;