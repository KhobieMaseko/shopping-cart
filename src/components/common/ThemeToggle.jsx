import React from 'react';
import { IconButton, Tooltip } from '@chakra-ui/react';
import { MoonIcon, SunIcon } from '@chakra-ui/icons';
import { useTheme } from '@/context/ThemeContext';

const ThemeToggle = () => {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <Tooltip
      label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      placement="bottom"
      hasArrow
    >
      <IconButton
        icon={darkMode ? <SunIcon /> : <MoonIcon />}
        onClick={toggleTheme}
        aria-label={`Toggle ${darkMode ? 'light' : 'dark'} mode`}
        variant="ghost"
        fontSize="xl"
        color={darkMode ? 'yellow.300' : 'gray.600'}
        _hover={{
          bg: 'transparent',
          transform: 'scale(1.1)',
          color: darkMode ? 'yellow.200' : 'gray.500'
        }}
        transition="all 0.2s"
      />
    </Tooltip>
  );
};

export default ThemeToggle;
