import React from 'react';
import { createContext, useContext, useState } from 'react';
import { useColorMode } from '@chakra-ui/react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const { colorMode, toggleColorMode } = useColorMode();
  const [darkMode, setDarkMode] = useState(colorMode === 'dark');

  const toggleTheme = () => {
    toggleColorMode();
    setDarkMode(!darkMode);
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
