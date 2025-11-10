import { useState } from "react";

function ThemeSwitcher() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div
      className={`h-screen flex flex-col items-center justify-center ${
        isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
      }`}
    >
      <h1 className="text-2xl mb-4">Theme Switcher</h1>
      <button
        onClick={toggleTheme}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        {isDark ? "Switch to Light Mode 🌞" : "Switch to Dark Mode 🌙"}
      </button>
    </div>
  );
}

export default ThemeSwitcher;
