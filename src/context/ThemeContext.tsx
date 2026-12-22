import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type UiMode = 'darkroom' | 'prism';

interface ThemeContextValue {
  uiMode: UiMode;
  toggleUiMode: () => void;
  setUiMode: (mode: UiMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = 'pixela-ui-mode';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [uiMode, setUiModeState] = useState<UiMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'darkroom' ? 'darkroom' : 'prism';
    } catch {
      return 'prism';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, uiMode);
    } catch {
      // ignore storage errors
    }

    const root = document.documentElement;
    const body = document.body;
    if (uiMode === 'prism') {
      root.style.backgroundColor = '#070709';
      root.style.color = '#ffffff';
      body.style.backgroundColor = '#070709';
      body.style.color = '#ffffff';
    } else {
      root.style.backgroundColor = '#0d0d0c';
      root.style.color = '#f2efe9';
      body.style.backgroundColor = '#0d0d0c';
      body.style.color = '#f2efe9';
    }
  }, [uiMode]);

  const toggleUiMode = () => {
    setUiModeState((prev) => (prev === 'darkroom' ? 'prism' : 'darkroom'));
  };

  return (
    <ThemeContext.Provider
      value={{ uiMode, toggleUiMode, setUiMode: setUiModeState }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useUiTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useUiTheme must be used within ThemeProvider');
  return ctx;
}
