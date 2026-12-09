import React, { createContext, useContext, useState, useEffect } from 'react';
import { storageService } from '../services/storageService';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [settings, setSettings] = useState(() => storageService.getSettings());

  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    storageService.saveSettings(settings);
  }, [settings]);

  const toggleTheme = () => {
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const setTheme = (theme) => {
    setSettings((prev) => ({ ...prev, theme }));
  };

  const setFontSize = (fontSize) => {
    setSettings((prev) => ({ ...prev, fontSize }));
  };

  const setLineSpacing = (lineSpacing) => {
    setSettings((prev) => ({ ...prev, lineSpacing }));
  };

  return (
    <ThemeContext.Provider
      value={{
        theme: settings.theme,
        isDark: settings.theme === 'dark',
        fontSize: settings.fontSize || 'base',
        lineSpacing: settings.lineSpacing || 'normal',
        toggleTheme,
        setTheme,
        setFontSize,
        setLineSpacing,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
