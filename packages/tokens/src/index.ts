/**
 * Nocturne Design Tokens - JavaScript / TypeScript export
 *
 * Typed access to the raw token values for use in JS-driven styling (styled
 * components, canvas, charts, React Native, theming APIs). These are the same
 * values expressed as CSS custom properties in tokens.css.
 */

export const palette = {
  black: "#07070b",
  ink900: "#05050a",
  ink850: "#0c0c14",
  ink800: "#10101a",
  ink700: "#21213244",
  ink600: "#2a2a3d",
  ink500: "#3d3d52",
  ink400: "#5a5a78",
  ink300: "#8a8aa0",
  ink200: "#c4c4d4",
  ink100: "#f4f4f8",
  yellow: "#fcee0a",
  yellowHot: "#fff700",
  yellowDim: "#b8ad07",
  cyan: "#00f0ff",
  cyanDim: "#00b3bf",
  magenta: "#ff003c",
  magentaDim: "#b80029",
  pink: "#ff2e88",
  violet: "#7a3cff",
  green: "#00ff9d",
  orange: "#ff8a00",
} as const;

export const color = {
  bg: palette.black,
  surface: palette.ink800,
  elevated: palette.ink600,
  overlay: palette.ink700,
  border: palette.ink500,
  borderStrong: palette.ink400,
  text: palette.ink100,
  textMuted: palette.ink200,
  textDim: palette.ink300,
  primary: palette.yellow,
  primaryHot: palette.yellowHot,
  primaryDim: palette.yellowDim,
  info: palette.cyan,
  danger: palette.magenta,
  success: palette.green,
  warning: palette.yellow,
  accentViolet: palette.violet,
  accentPink: palette.pink,
  accentOrange: palette.orange,
} as const;

export const font = {
  family: {
    sans: '"Rajdhani", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    display: '"Rajdhani", ui-sans-serif, system-ui, sans-serif',
    mono: '"JetBrains Mono", ui-monospace, "SF Mono", "Cascadia Code", monospace',
  },
  weight: { regular: 400, semibold: 600, bold: 700 },
  size: {
    xs: "0.7rem",
    sm: "0.8rem",
    base: "0.9rem",
    md: "1rem",
    lg: "1.15rem",
    xl: "1.35rem",
    "2xl": "1.6rem",
    "3xl": "2rem",
    "4xl": "2.5rem",
  },
  tracking: {
    tight: "-0.01em",
    normal: "0",
    wide: "0.05em",
    wider: "0.1em",
    widest: "0.2em",
    monoCap: "0.18em",
    logo: "0.3em",
  },
  leading: { none: "1", tight: "1.15", snug: "1.35", normal: "1.5" },
} as const;

export const space = {
  0: "0",
  1: "0.25rem",
  2: "0.5rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
  16: "4rem",
} as const;

export const radius = {
  none: "0",
  xs: "2px",
  sm: "3px",
  md: "4px",
  lg: "6px",
} as const;

export const shadow = {
  glowPrimary: "0 0 24px rgba(252, 238, 10, 0.45)",
  glowPrimarySoft: "0 0 24px rgba(252, 238, 10, 0.18)",
  glowInfo: "0 0 20px rgba(0, 240, 255, 0.45)",
  glowInfoSoft: "0 0 24px rgba(0, 240, 255, 0.18)",
  glowDanger: "0 0 24px rgba(255, 0, 60, 0.18)",
  glowSuccess: "0 0 24px rgba(0, 255, 157, 0.18)",
  glowViolet: "0 0 24px rgba(122, 60, 255, 0.18)",
} as const;

export const motion = {
  duration: { fast: "150ms", base: "200ms", slow: "300ms" },
  easing: {
    standard: "cubic-bezier(0.4, 0, 0.2, 1)",
    out: "cubic-bezier(0, 0, 0.2, 1)",
  },
} as const;

export const zIndex = {
  base: 0,
  raised: 10,
  sticky: 40,
  overlay: 50,
  modal: 60,
  toast: 80,
} as const;

export const breakpoint = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  content: "1400px",
} as const;

export const tokens = {
  palette,
  color,
  font,
  space,
  radius,
  shadow,
  motion,
  zIndex,
  breakpoint,
} as const;

export default tokens;
