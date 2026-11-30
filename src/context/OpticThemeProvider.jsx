import { useEffect, useState } from "react";
import { OPTIC_THEMES, OpticThemeContext } from "./opticThemeContext";

const THEME_KEYS = Object.keys(OPTIC_THEMES);

const OpticThemeProvider = ({ children }) => {
  const [themeKey, setThemeKey] = useState("ember");
  const [reticleEnabled, setReticleEnabled] = useState(true);
  const [eyeLocked, setEyeLocked] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-optic-theme", themeKey);
  }, [themeKey]);

  const cycleTheme = () => {
    setThemeKey((prev) => {
      const idx = THEME_KEYS.indexOf(prev);
      return THEME_KEYS[(idx + 1) % THEME_KEYS.length];
    });
  };

  const value = {
    themeKey,
    theme: OPTIC_THEMES[themeKey],
    themes: OPTIC_THEMES,
    setThemeKey,
    cycleTheme,
    reticleEnabled,
    setReticleEnabled,
    eyeLocked,
    setEyeLocked,
  };

  return (
    <OpticThemeContext.Provider value={value}>
      {children}
    </OpticThemeContext.Provider>
  );
};

export default OpticThemeProvider;
