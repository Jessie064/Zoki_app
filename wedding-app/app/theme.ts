/**
 * theme.ts
 * ─────────────────────────────────────────────────────
 * Centralised design tokens for Zoki Kasal.
 * Import { COLORS, FONTS, SHADOWS } from "@/app/theme"
 * in any screen or component.
 */

export const COLORS = {
  // Brand
  rose: "#C85B7A",
  rose2: "#E07A97",
  rose3: "#F2A4BB",
  roseSoft: "#FDF2F5",
  roseSoft2: "#FAE8EF",
  roseGlow: "rgba(200,91,122,0.15)",

  plum: "#7B4FA8",
  plum2: "#9B6FC8",
  plumSoft: "#F3EFF9",

  gold: "#C9A84C",
  gold2: "#B8932E",
  goldSoft: "#FDF8EC",

  cream: "#FBF8F4",
  cream2: "#F5F0E8",
  cream3: "#EDE6DA",

  sage: "#5A8F7B",
  sageSoft: "#EDF6F2",

  ink: "#1E1B2E",
  ink2: "#38344E",

  text: "#4A4660",
  text2: "#7B7792",
  text3: "#A9A5BE",

  white: "#FFFFFF",
  border: "#EBE6F2",
  border2: "#DDD8EC",

  // Gradient start/end (use with expo-linear-gradient)
  gradStart: "#C85B7A",
  gradEnd: "#7B4FA8",
};

export const FONTS = {
  serif: "serif",     // swap for a custom font if loaded
  sans: "System",
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const SHADOWS = {
  sm: {
    shadowColor: "#1E1B2E",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 2,
  },
  md: {
    shadowColor: "#1E1B2E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 20,
    elevation: 4,
  },
  lg: {
    shadowColor: "#1E1B2E",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.14,
    shadowRadius: 48,
    elevation: 8,
  },
  glow: {
    shadowColor: "#C85B7A",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.32,
    shadowRadius: 32,
    elevation: 10,
  },
};
