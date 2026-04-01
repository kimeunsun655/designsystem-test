const themeTokens = require("./theme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        text: {
          DEFAULT: themeTokens.color.textDefault,
          warning: themeTokens.color.textWarning,
        },
        border: {
          DEFAULT: themeTokens.color.borderDefault,
          warning: themeTokens.color.borderWarning,
        },
        bg: {
          DEFAULT: themeTokens.color.bgDefault,
          secondary: themeTokens.color.bgSecondary,
          warningSoft: themeTokens.color.bgWarningSoft,
        },
      },
      fontFamily: {
        sans: [themeTokens.typography.family.body, "sans-serif"],
        heading: [themeTokens.typography.family.heading, "sans-serif"],
        code: [themeTokens.typography.family.code, "monospace"],
      },
      fontSize: {
        "body-sm": themeTokens.typography.size.bodySm,
        "body-md": themeTokens.typography.size.bodyMd,
        heading: themeTokens.typography.size.heading,
        subheading: themeTokens.typography.size.subheading,
        subtitle: themeTokens.typography.size.subtitle,
        "title-page": themeTokens.typography.size.titlePage,
        "title-hero": themeTokens.typography.size.titleHero,
        code: themeTokens.typography.size.code,
      },
      fontWeight: {
        regular: themeTokens.typography.weight.regular,
        strong: themeTokens.typography.weight.strong,
        heading: themeTokens.typography.weight.heading,
      },
      spacing: {
        2: themeTokens.size.space2,
        3: themeTokens.size.space3,
        4: themeTokens.size.space4,
        8: themeTokens.size.space8,
        16: themeTokens.size.space16,
      },
      borderRadius: {
        sm: themeTokens.size.radiusSm,
        md: themeTokens.size.radiusMd,
        xl: themeTokens.size.radiusXl,
        full: themeTokens.size.radiusFull,
      },
      borderWidth: {
        DEFAULT: themeTokens.size.border,
      },
    },
  },
  plugins: [],
};
