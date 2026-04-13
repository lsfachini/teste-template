import { useThemeStore } from '@app/stores/theme-store';
import React, { createContext, useContext } from 'react';
import type { IThemeContext } from './theme.interface';

const ThemeContext = createContext<IThemeContext | null>(null);

export const useTheme = (): IThemeContext => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [theme, setTheme] = useThemeStore();

  React.useEffect(() => {
    const el = document.documentElement;
    theme?.darkMode ? el.classList.add('dark') : el.classList.remove('dark');
  }, [theme?.darkMode]);

  const value: IThemeContext = React.useMemo(
    () => ({
      darkMode: !!theme?.darkMode,
      setDarkMode: (enabled: boolean) => setTheme({ ...theme, darkMode: enabled }),
    }),
    [theme, setTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
