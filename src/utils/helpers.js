
// RNG helpers
export const rand = (min = 0, max = 1) => Math.random() * (max - min) + min;
export const rint = (min, max) => Math.floor(rand(min, max + 1));
export const choice = (arr) => arr[rint(0, arr.length - 1)];

// Utility functions
export const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
export const formatPos = (i) => `${i + 1}º`;

// Local storage functions
export const saveGame = (state) => localStorage.setItem("vida-de-piloto-f1-save-v1", JSON.stringify(state));
export const loadGame = () => {
  try { 
    const s = localStorage.getItem("vida-de-piloto-f1-save-v1"); 
    return s ? JSON.parse(s) : null; 
  } catch { 
    return null; 
  }
};
export const clearSave = () => localStorage.removeItem("vida-de-piloto-f1-save-v1");
