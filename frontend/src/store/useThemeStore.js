import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("nastream-theme") || "coffee",
  setTheme: (theme) => {
    localStorage.setItem("nastream-theme", theme);
    set({ theme });
  },
}));
