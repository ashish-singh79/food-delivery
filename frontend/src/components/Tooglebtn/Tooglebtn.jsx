import React from "react";

const Togglebtn = ({ darkMode, setDarkMode }) => {
  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors duration-300 ${
        darkMode ? "bg-green-500" : "bg-gray-300"
      }`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform duration-300 ${
          darkMode ? "translate-x-8" : "translate-x-1"
        }`}
      />
    </button>
  );
};

export default Togglebtn;