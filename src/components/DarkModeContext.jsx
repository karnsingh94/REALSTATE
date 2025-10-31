import React, { createContext, useContext, useState, useEffect } from "react";

const DarkModeContext = createContext();

export const DarkModeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState("dark");

  // toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode((prevMode) => prevMode === "dark" ? "light" : "dark");
  };

  // Add/remove "dark" class on <html> when darkMode changes
  useEffect(() => {
    const root = document.documentElement; // <html> tag
    if (darkMode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <DarkModeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
};

export const 
useDarkMode = () => useContext(DarkModeContext);