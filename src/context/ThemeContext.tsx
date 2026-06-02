import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { COLORS } from '../constants/theme';

type ThemeType = 'light' | 'dark';

interface ThemeContextType {
  theme: ThemeType;
  colors: typeof COLORS;
  isDark: boolean;
  toggleTheme: () => void;
  animationsEnabled: boolean;
  setAnimationsEnabled: (enabled: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [theme, setTheme] = useState<ThemeType>('light');
  const [animationsEnabled, setAnimationsEnabled] = useState(true);

  useEffect(() => {
    if (systemColorScheme) {
      setTheme(systemColorScheme);
    }
  }, [systemColorScheme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const isDark = theme === 'dark';

  // Dynamic colors based on theme
  const dynamicColors = {
    ...COLORS,
    background: isDark ? '#020617' : '#FFFFFF', // Slate 950 for dark
    surface: isDark ? '#0F172A' : '#F8FAFC', // Slate 900 for dark
    card: isDark ? '#1E293B' : '#FFFFFF', // Slate 800 for dark
    text: isDark ? '#F8FAFC' : '#0F172A',
    textSecondary: isDark ? '#94A3B8' : '#475569',
    textMuted: isDark ? '#64748B' : '#94A3B8',
    border: isDark ? '#1E293B' : '#E2E8F0',
    divider: isDark ? '#0F172A' : '#F1F5F9',
    gradients: {
      ...COLORS.gradients,
      glass: isDark 
        ? ['rgba(30, 41, 59, 0.7)', 'rgba(15, 23, 42, 0.3)'] 
        : ['rgba(255, 255, 255, 0.7)', 'rgba(255, 255, 255, 0.3)'],
      surface: isDark
        ? ['#0F172A', '#020617']
        : ['#F8FAFC', '#F1F5F9'],
    }
  };

  return (
    <ThemeContext.Provider 
      value={{ 
        theme, 
        colors: dynamicColors, 
        isDark, 
        toggleTheme,
        animationsEnabled,
        setAnimationsEnabled
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
