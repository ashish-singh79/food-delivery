import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Loginpopup from "./components/Loginpopup/Loginpopup";
import ScrollTop from "./components/ScrollTop";

import Profile from "./Pagings/Profile/Profile";
import Home from "./Pagings/Home/Home";
import Cart from "./Pagings/Cart/Cart";
import Placeorder from "./Pagings/Placeorder/Placeorder";
import Myorder from "./Pagings/Myorders/Myorder";

const App = () => {
  const [showlogin, setShowlogin] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "bg-gray-900" : "bg-white"
      }`}
    >
      {/* Login Popup */}
      {showlogin && <Loginpopup setShowlogin={setShowlogin} />}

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
          <Route path="/myorders" element={<Myorder />} />
          <Route path="/profile" element={<Profile />} />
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