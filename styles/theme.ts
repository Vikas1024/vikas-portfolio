export const theme = {
  colors: {
    // Backgrounds
    background: "#020617",
    backgroundSecondary: "#071224",

    // Cards
    surface: "#0F172A",
    surfaceHover: "#162338",

    // Borders
    border: "rgba(255,255,255,.08)",

    // Brand
    primary: "#22D3EE",
    primaryHover: "#67E8F9",

    accent: "#7C3AED",

    // Text
    text: "#F8FAFC",
    muted: "#94A3B8",

    // Status
    success: "#22C55E",
    warning: "#F59E0B",
    danger: "#EF4444",
  },

  radius: {
    sm: "8px",
    md: "12px",
    lg: "18px",
    xl: "24px",
    pill: "9999px",
  },

  shadow: {
    glow: "0 0 50px rgba(34,211,238,.25)",
    card: "0 20px 60px rgba(0,0,0,.35)",
  },

  transition: {
    normal: "300ms ease",
    slow: "500ms ease",
  },
} as const;
