import { createContext, useContext } from "react";

export const OPTIC_THEMES = {
  ember: {
    id: "ember",
    label: "Solar Ember",
    code: "OPTIC-01",
    primary: "#FF5A2C",
    secondary: "#22D3EE",
    pupilGlow: "rgba(255, 90, 44, 0.55)",
  },
  cyan: {
    id: "cyan",
    label: "Cyber Cyan",
    code: "OPTIC-02",
    primary: "#22D3EE",
    secondary: "#818CF8",
    pupilGlow: "rgba(34, 211, 238, 0.55)",
  },
  violet: {
    id: "violet",
    label: "Neural Violet",
    code: "OPTIC-03",
    primary: "#A855F7",
    secondary: "#38BDF8",
    pupilGlow: "rgba(168, 85, 247, 0.55)",
  },
  emerald: {
    id: "emerald",
    label: "Matrix Emerald",
    code: "OPTIC-04",
    primary: "#10B981",
    secondary: "#22D3EE",
    pupilGlow: "rgba(16, 185, 129, 0.55)",
  },
};

export const OpticThemeContext = createContext(null);

export const useOpticTheme = () => {
  const ctx = useContext(OpticThemeContext);
  if (!ctx) {
    throw new Error("useOpticTheme must be used inside OpticThemeProvider");
  }
  return ctx;
};
