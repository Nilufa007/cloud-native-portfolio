import { colors } from "./colors";

export const tokens = {
  radius: {
    card: "3xl",
    section: "2xl",
    button: "xl",
    badge: "full",
  },

  glass: {
    background: "rgba(255,255,255,.03)",
    backgroundHover: "rgba(255,255,255,.05)",
    border: "rgba(255,255,255,.08)",
    blur: "18px",
  },

  shadow: {
    card: "0 10px 35px rgba(0,0,0,.25)",
    glow: "0 24px 60px rgba(37,99,235,.25)",
  },

  transition: {
    default: "all .35s ease",
    fast: "all .2s ease",
  },

  gradient: {
    primary: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
    hero: `linear-gradient(135deg, #020617 0%, #08152D 45%, #030712 100%)`,
  },
};