export const tokens = {
  // Extracted from the Stitch exports with homepage/code.html as the source of truth:
  // primary #001f4c, primary container #003375, primary fixed #d8e2ff, darkest navy #001a42
  // background/surface palette #fbf9f9, #f5f3f3, #efeded, #ffffff, outline #c4c6d2, text #1b1c1c, muted text #434750
  // hero overlay uses a deep black/navy tint around 50%, navbar glass uses white at 80% opacity with 20px blur
  // typography is Inter throughout; hero headline 60-70px, section titles 48px, subheads 24-32px, body 14-16px, labels 10-12px uppercase
  // weights used: 400, 500, 600, 700, 800/900; editorial tracking is tight on headings and wide on labels
  // section rhythm uses 48px horizontal page padding, 96-128px vertical section padding, 32px card padding, 80px navbar height, 1920px max container in exports
  // radii are consistently hard-edge 0px except pills; ambient shadow appears as 0 24px 48px -12px rgba(0, 31, 76, 0.08)
  colors: {
    primary: '#001f4c',
    primaryDark: '#001a42',
    primaryLight: '#d8e2ff',
    accent: '#003375',
    accentDark: '#001f4c',
    background: '#fbf9f9',
    surface: '#ffffff',
    surfaceAlt: '#f5f3f3',
    textPrimary: '#1b1c1c',
    textSecondary: '#434750',
    textInverse: '#ffffff',
    border: '#c4c6d2',
    borderLight: 'rgba(196, 198, 210, 0.18)',
    success: '#16a34a',
    warning: '#f59e0b',
    info: '#2563eb',
    muted: '#6b7280',
    dark: '#0d234f',
    overlay: 'rgba(0, 0, 0, 0.5)',
    chatBubble: '#F1F3F5',
    chatBubbleText: '#1a1a1a',
    chatBubbleBorder: '#E5E7EB',
    chatDot: '#9CA3AF',
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
    fontFamilyHeading: "'Inter', sans-serif",
    fontFamilyMono: "'IBM Plex Mono', 'SFMono-Regular', Consolas, monospace",
    sizes: {
      xs: '12px',
      sm: '14px',
      base: '16px',
      lg: '18px',
      xl: '20px',
      '2xl': '24px',
      '3xl': '30px',
      '4xl': '36px',
      '5xl': '48px',
      hero: '70px',
    },
    weights: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeights: {
      tight: '1.1',
      normal: '1.5',
      relaxed: '1.75',
    },
  },
  spacing: {
    scale: {
      1: '4px',
      2: '8px',
      3: '12px',
      4: '16px',
      5: '20px',
      6: '24px',
      8: '32px',
      10: '40px',
      12: '48px',
      16: '64px',
      20: '80px',
      24: '96px',
      32: '128px',
    },
    sectionPaddingY: '128px',
    sectionPaddingX: '48px',
    containerMaxWidth: '1920px',
    cardPadding: '32px',
    navHeight: '80px',
  },
  radii: {
    sm: '0px',
    md: '0px',
    lg: '0px',
    xl: '0px',
    full: '9999px',
  },
  shadows: {
    card: '0 24px 48px -12px rgba(0, 31, 76, 0.08)',
    cardHover: '0 32px 64px -16px rgba(0, 31, 76, 0.14)',
    nav: '0 10px 30px rgba(0, 31, 76, 0.08)',
  },
  transitions: {
    fast: '150ms ease',
    default: '250ms ease',
    slow: '400ms ease',
  },
};

export default tokens;
