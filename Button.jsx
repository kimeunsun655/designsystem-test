const React = require("react");
const themeTokens = require("./theme");
require("./theme.css");

const BUTTON_VARIANTS = {
  primary: themeTokens.component.button.primary,
  neutral: themeTokens.component.button.neutral,
  subtle: themeTokens.component.button.subtle,
  danger: themeTokens.component.button.danger,
  "danger-subtle": themeTokens.component.button.dangerSubtle,
};

const BUTTON_SIZES = {
  medium: {
    height: themeTokens.size.buttonHeightMd,
    paddingX: themeTokens.size.space3,
    gap: themeTokens.size.space2,
    icon: themeTokens.size.iconSm,
    fontSize: themeTokens.typography.size.bodyMd,
  },
  small: {
    height: themeTokens.size.buttonHeightSm,
    paddingX: themeTokens.size.space2,
    gap: themeTokens.size.space2,
    icon: "16px",
    fontSize: themeTokens.typography.size.bodySm,
  },
};

function DefaultIcon({ size, color }) {
  return React.createElement(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      "aria-hidden": "true",
    },
    React.createElement("path", {
      d: "M5 12h14M12 5l7 7-7 7",
      stroke: color,
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    })
  );
}

function Button({
  label = "Button",
  lable,
  icon = false,
  disabled = false,
  variant = "primary",
  size = "medium",
  iconPosition = "left",
  onClick,
  type = "button",
}) {
  const resolvedLabel = lable ?? label;
  const variantTokens = BUTTON_VARIANTS[variant] || BUTTON_VARIANTS.primary;
  const sizeTokens = BUTTON_SIZES[size] || BUTTON_SIZES.medium;
  const isIconOnly = !resolvedLabel;
  const currentTokens = disabled ? themeTokens.component.button.disabled : variantTokens;

  const style = {
    "--btn-bg": currentTokens.bg,
    "--btn-border": currentTokens.border,
    "--btn-text": currentTokens.text,
    "--btn-bg-hover": variantTokens.bgHover,
    "--btn-height": isIconOnly
      ? size === "small"
        ? themeTokens.size.iconButtonSizeSm
        : themeTokens.size.iconButtonSizeMd
      : sizeTokens.height,
    "--btn-px": sizeTokens.paddingX,
    "--btn-gap": sizeTokens.gap,
    "--btn-icon-size": sizeTokens.icon,
    "--btn-font-size": sizeTokens.fontSize,
  };

  const iconNode =
    icon === false
      ? null
      : React.isValidElement(icon)
      ? icon
      : React.createElement(DefaultIcon, {
          size: "var(--btn-icon-size)",
          color: "currentColor",
        });

  return React.createElement(
    "button",
    {
      type,
      disabled,
      onClick,
      className: "sds-button",
      style,
    },
    iconNode && iconPosition === "left" ? iconNode : null,
    resolvedLabel ? React.createElement("span", null, resolvedLabel) : null,
    iconNode && iconPosition === "right" ? iconNode : null
  );
}

module.exports = {
  Button,
  BUTTON_VARIANTS,
  BUTTON_SIZES,
};
