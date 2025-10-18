import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const themes = {
  theme1: {
    name: 'Pink Purple',
    primary: 'from-pink-500 to-purple-600',
    secondary: 'from-purple-500 to-pink-500',
    accent: 'pink-500',
    bg: 'from-slate-900 via-purple-900 to-slate-900',
    card: 'bg-slate-800/50',
    cardHover: 'hover:bg-slate-800/70',
    border: 'border-pink-500/20',
    text: 'text-pink-400',
    glow: 'shadow-pink-500/50'
  },
  theme2: {
    name: 'Orange Blue',
    primary: 'from-orange-500 to-red-600',
    secondary: 'from-blue-500 to-purple-500',
    accent: 'orange-500',
    bg: 'from-slate-900 via-orange-900/30 to-slate-900',
    card: 'bg-slate-800/50',
    cardHover: 'hover:bg-slate-800/70',
    border: 'border-orange-500/20',
    text: 'text-orange-400',
    glow: 'shadow-orange-500/50'
  },
  theme3: {
    name: 'Cyan Purple',
    primary: 'from-cyan-500 to-blue-600',
    secondary: 'from-purple-500 to-pink-500',
    accent: 'cyan-500',
    bg: 'from-slate-900 via-cyan-900/30 to-slate-900',
    card: 'bg-slate-800/50',
    cardHover: 'hover:bg-slate-800/70',
    border: 'border-cyan-500/20',
    text: 'text-cyan-400',
    glow: 'shadow-cyan-500/50'
  }
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('theme1');

  // Load theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('appTheme');
    if (savedTheme && themes[savedTheme]) {
      setCurrentTheme(savedTheme);
    }
  }, []);

  // Save theme to localStorage
  const changeTheme = (themeName) => {
    setCurrentTheme(themeName);
    localStorage.setItem('appTheme', themeName);
  };

  const theme = themes[currentTheme];

  return (
    <ThemeContext.Provider value={{ theme, currentTheme, changeTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
