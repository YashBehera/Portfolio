export const COLORS = {
  primaryOrange: "#FF6B35",
  softWhite: "#FFFACD",
  white: "#FFFFFF",
  darkOverlay: "rgba(0, 0, 0, 0.5)",
  darkOverlayStrong: "rgba(0, 0, 0, 0.8)",
  monitorBlue: "#4A9DFF",
} as const;

export const TIMINGS = {
  soundBadgeDisplayDuration: 3500,
  controlsAutoHideDelay: 5000,
  fadeInDuration: 400,
  textEntranceDelay: 300,
  textStaggerAmount: 150,
} as const;

export const THREE_CONFIG = {
  particleCount: 60,
  particleSizeRange: [1, 3],
  particleSpeedRange: [0.3, 0.8],
  particlePositionRange: 200,
  blurAmount: 40,
  mouseInfluence: 0.5,
  cameraDistance: 100,
} as const;

export const BREAKPOINTS = {
  mobile: 480,
  tablet: 768,
  desktop: 1024,
  wide: 1440,
} as const;

export const RESPONSIVE_TEXT = {
  tagline: "clamp(10px, 1.2vw, 12px)",
  nameXL: "clamp(48px, 12vw, 96px)",
  subtitle: "clamp(14px, 2vw, 20px)",
} as const;
