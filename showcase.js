function tokenRow(label, value, swatch) {
  const item = document.createElement("div");
  item.className = "token-item";

  const left = document.createElement("span");
  left.textContent = label;
  const right = document.createElement("span");
  right.textContent = value;

  item.appendChild(left);
  if (swatch) {
    const color = document.createElement("span");
    color.className = "swatch";
    color.style.background = value;
    item.appendChild(color);
  }
  item.appendChild(right);
  return item;
}

const colorTokens = [
  ["--sds-color-background-brand-default", "var(--sds-color-background-brand-default)"],
  ["--sds-color-background-brand-hover", "var(--sds-color-background-brand-hover)"],
  ["--sds-color-background-neutral-tertiary", "var(--sds-color-background-neutral-tertiary)"],
  ["--sds-color-border-neutral-secondary", "var(--sds-color-border-neutral-secondary)"],
  ["--sds-color-background-danger-default", "var(--sds-color-background-danger-default)"],
  ["--sds-color-text-danger-on-danger", "var(--sds-color-text-danger-on-danger)"],
  ["--sds-color-background-disabled-default", "var(--sds-color-background-disabled-default)"],
];

const typeTokens = [
  ["--sds-typography-body-font-family", "var(--sds-typography-body-font-family)"],
  ["--sds-typography-body-size-medium", "var(--sds-typography-body-size-medium)"],
  ["--sds-typography-body-size-small", "var(--sds-typography-body-size-small)"],
  ["--sds-typography-heading-size-base", "var(--sds-typography-heading-size-base)"],
  ["--sds-typography-body-font-weight-regular", "var(--sds-typography-body-font-weight-regular)"],
  ["--sds-typography-body-font-weight-strong", "var(--sds-typography-body-font-weight-strong)"],
];

const sizeTokens = [
  ["--sds-size-space-200", "var(--sds-size-space-200)"],
  ["--sds-size-space-300", "var(--sds-size-space-300)"],
  ["--sds-size-space-400", "var(--sds-size-space-400)"],
  ["--sds-size-radius-200", "var(--sds-size-radius-200)"],
  ["--sds-size-stroke-border", "var(--sds-size-stroke-border)"],
  ["--sds-size-icon-small", "var(--sds-size-icon-small)"],
];

const colorRoot = document.getElementById("colorTokens");
const typeRoot = document.getElementById("typeTokens");
const sizeRoot = document.getElementById("sizeTokens");

colorTokens.forEach(([name, value]) => colorRoot.appendChild(tokenRow(name, value, true)));
typeTokens.forEach(([name, value]) => typeRoot.appendChild(tokenRow(name, value, false)));
sizeTokens.forEach(([name, value]) => sizeRoot.appendChild(tokenRow(name, value, false)));

const variantStyleMap = {
  primary:
    "--btn-bg: var(--sds-color-background-brand-default); --btn-border: var(--sds-color-border-brand-default); --btn-text: var(--sds-color-text-brand-on-brand); --btn-bg-hover: var(--sds-color-background-brand-hover);",
  neutral:
    "--btn-bg: var(--sds-color-background-neutral-tertiary); --btn-border: var(--sds-color-border-neutral-secondary); --btn-text: var(--sds-color-text-neutral-default); --btn-bg-hover: var(--sds-color-background-neutral-tertiary-hover);",
  subtle:
    "--btn-bg: var(--sds-color-background-default-secondary); --btn-border: var(--sds-color-border-default-default); --btn-text: var(--sds-color-text-default-default); --btn-bg-hover: var(--sds-color-background-default-secondary-hover);",
  danger:
    "--btn-bg: var(--sds-color-background-danger-default); --btn-border: var(--sds-color-border-danger-secondary); --btn-text: var(--sds-color-text-danger-on-danger); --btn-bg-hover: var(--sds-color-background-danger-hover);",
  "danger-subtle":
    "--btn-bg: var(--sds-color-background-default-default); --btn-border: var(--sds-color-border-neutral-default); --btn-text: var(--sds-color-text-danger-default); --btn-bg-hover: var(--sds-color-background-danger-tertiary-hover);",
};

function renderInteractiveButton() {
  const root = document.getElementById("interactiveButton");
  const label = document.getElementById("propLabel").value || "";
  const icon = document.getElementById("propIcon").checked;
  const disabled = document.getElementById("propDisabled").checked;
  const iconOnly = document.getElementById("propIconOnly").checked;
  const size = document.getElementById("propSize").value;
  const variant = document.getElementById("propVariant").value;

  const isSmall = size === "small";
  const height = isSmall ? "32px" : "40px";
  const px = isSmall ? "8px" : "12px";
  const iconSize = isSmall ? "16px" : "20px";
  const fontSize = isSmall ? "14px" : "16px";
  const baseStyle = `${variantStyleMap[variant]} --btn-height: ${height}; --btn-px: ${px}; --btn-gap: 8px; --btn-icon-size: ${iconSize}; --btn-font-size: ${fontSize};`;
  const iconMarkup = icon ? '<span aria-hidden="true">→</span>' : "";
  const labelMarkup = iconOnly ? "" : `<span>${label}</span>`;
  const widthRule = iconOnly ? "width: var(--btn-height);" : "";

  root.innerHTML = `<button class="sds-button" style="${baseStyle} ${widthRule}" ${disabled ? "disabled" : ""}>${iconMarkup}${labelMarkup}</button>`;
}

function renderInteractiveButtonGroup() {
  const group = document.getElementById("interactiveButtonGroup");
  const align = document.getElementById("propAlign").value;
  const variant = document.getElementById("propVariant").value;
  const disabled = document.getElementById("propDisabled").checked;

  const justifyMap = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
    justify: "space-between",
    stack: "stretch",
  };
  const isStack = align === "stack";
  group.style.flexDirection = isStack ? "column" : "row";
  group.style.justifyContent = justifyMap[align] || "flex-start";
  group.style.alignItems = isStack ? "stretch" : "center";
  group.innerHTML = ["First", "Second", "Third"]
    .map((txt) => {
      const style = `${variantStyleMap[variant]} --btn-height: 40px; --btn-px: 12px; --btn-gap: 8px; --btn-icon-size: 20px; --btn-font-size: 16px;`;
      return `<button class="sds-button" style="${style}" ${disabled ? "disabled" : ""}>${txt}</button>`;
    })
    .join("");
}

["propLabel", "propIcon", "propDisabled", "propVariant", "propIconOnly", "propSize", "propAlign"].forEach((id) => {
  const el = document.getElementById(id);
  const rerender = () => {
    renderInteractiveButton();
    renderInteractiveButtonGroup();
  };
  el.addEventListener("input", rerender);
  el.addEventListener("change", rerender);
});

renderInteractiveButton();
renderInteractiveButtonGroup();
