const React = require("react");
const { Button } = require("./Button");
const themeTokens = require("./theme");
require("./theme.css");

function InputField({
  label = "Label",
  lable,
  value = "",
  placeholder = "Placeholder",
  icon = false,
  disabled = false,
  state = "default", // default | error
}) {
  const resolvedLabel = lable ?? label;
  const key = disabled ? "disabled" : state === "error" ? "error" : "default";
  const t = themeTokens.component.input[key];
  const hasValue = Boolean(value);

  return React.createElement(
    "label",
    { style: { display: "grid", gap: themeTokens.size.space2, width: "320px" } },
    React.createElement(
      "span",
      {
        style: {
          color: themeTokens.color.textDefault,
          fontFamily: themeTokens.typography.family.body,
          fontSize: themeTokens.typography.size.bodySm,
        },
      },
      resolvedLabel
    ),
    React.createElement(
      "div",
      {
        style: {
          height: themeTokens.size.buttonHeightMd,
          borderRadius: themeTokens.size.radiusSm,
          border: `${themeTokens.size.border} solid ${t.border}`,
          background: t.bg,
          color: hasValue ? t.text : t.placeholder,
          padding: `0 ${themeTokens.size.space3}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: themeTokens.size.space2,
        },
      },
      React.createElement("span", null, hasValue ? value : placeholder),
      icon
        ? React.createElement(
            "span",
            { "aria-hidden": "true", style: { fontSize: "14px", lineHeight: 1 } },
            "⌕"
          )
        : null
    )
  );
}

const HEADER_VARIANTS = {
  desktop: "desktop",
  mobile: "mobile",
};

function Header({ platform = "desktop", open = false, logo = "Logo", items = ["Home", "Docs", "Contact"] }) {
  const isMobile = platform === "mobile";
  const t = isMobile ? themeTokens.component.header.mobile : themeTokens.component.header.desktop;
  return React.createElement(
    "header",
    {
      style: {
        width: isMobile ? "375px" : "100%",
        maxWidth: "1200px",
        height: isMobile && open ? "auto" : "84px",
        border: `${themeTokens.size.border} solid ${themeTokens.color.borderDefault}`,
        background: t.bg,
        color: t.text,
        padding: `${themeTokens.size.space3} ${themeTokens.size.space6}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: themeTokens.size.space4,
      },
    },
    React.createElement("strong", null, logo),
    isMobile
      ? React.createElement("button", { type: "button" }, open ? "Close" : "Menu")
      : React.createElement(
          "nav",
          { style: { display: "flex", gap: themeTokens.size.space4 } },
          ...items.map((item) => React.createElement("span", { key: item }, item))
        )
  );
}

const FOOTER_VARIANTS = {
  desktop: "desktop",
  mobile: "mobile",
};

function Footer({ platform = "desktop", title = "Company", links = ["Privacy", "Terms", "Support"] }) {
  const isMobile = platform === "mobile";
  const t = isMobile ? themeTokens.component.footer.mobile : themeTokens.component.footer.desktop;
  return React.createElement(
    "footer",
    {
      style: {
        width: isMobile ? "375px" : "100%",
        maxWidth: "1200px",
        border: `${themeTokens.size.border} solid ${themeTokens.color.borderDefault}`,
        background: t.bg,
        color: t.text,
        padding: themeTokens.size.space6,
        display: "grid",
        gap: themeTokens.size.space3,
      },
    },
    React.createElement("strong", null, title),
    React.createElement(
      "div",
      { style: { display: "flex", gap: themeTokens.size.space3, flexWrap: "wrap" } },
      ...links.map((link) => React.createElement("span", { key: link }, link))
    )
  );
}

function IconButton({ variant = "primary", disabled = false, size = "medium", icon = true, label = "" }) {
  return React.createElement(Button, {
    variant,
    disabled,
    size,
    icon,
    label,
  });
}

function ButtonGroup({ align = "start", buttons = ["One", "Two", "Three"], variant = "primary" }) {
  const justifyMap = {
    start: "flex-start",
    end: "flex-end",
    center: "center",
    justify: "space-between",
    stack: "stretch",
  };
  const isStack = align === "stack";
  return React.createElement(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: isStack ? "column" : "row",
        justifyContent: justifyMap[align] || "flex-start",
        alignItems: isStack ? "stretch" : "center",
        gap: themeTokens.size.space2,
        width: isStack ? "240px" : "auto",
      },
    },
    ...buttons.map((label) =>
      React.createElement(Button, {
        key: `${align}-${label}`,
        label,
        variant,
        size: "medium",
      })
    )
  );
}

function CardGridIcon({ platform = "desktop", title = "Card Grid", items = ["Alpha", "Beta", "Gamma"] }) {
  const width = platform === "mobile" ? "375px" : "1200px";
  const cols = platform === "mobile" ? "1fr" : "repeat(3, minmax(0, 1fr))";
  return React.createElement(
    "section",
    {
      style: {
        width,
        border: `${themeTokens.size.border} solid ${themeTokens.color.borderDefault}`,
        background: themeTokens.color.bgDefault,
        padding: themeTokens.size.space4,
        display: "grid",
        gap: themeTokens.size.space3,
      },
    },
    React.createElement("h3", { style: { margin: 0 } }, title),
    React.createElement(
      "div",
      { style: { display: "grid", gridTemplateColumns: cols, gap: themeTokens.size.space3 } },
      ...items.map((item) =>
        React.createElement(
          "article",
          {
            key: item,
            style: {
              border: `${themeTokens.size.border} solid ${themeTokens.color.borderDefault}`,
              borderRadius: themeTokens.size.radiusSm,
              padding: themeTokens.size.space3,
              background: themeTokens.color.bgSecondary,
            },
          },
          React.createElement("div", { style: { fontSize: "20px" } }, "◻"),
          React.createElement("p", { style: { margin: `${themeTokens.size.space2} 0 0 0` } }, item)
        )
      )
    )
  );
}

function SelectedSection({
  label = "Action",
  lable,
  icon = false,
  disabled = false,
  buttonVariant = "primary",
  buttonSize = "medium",
  inputVariant = "default", // default | error
  headerVariant = "desktop", // desktop | mobile
  footerVariant = "desktop", // desktop | mobile
  cardVariant = "desktop", // desktop | mobile
}) {
  const resolvedLabel = lable ?? label;

  return React.createElement(
    "section",
    {
      style: {
        display: "grid",
        gap: themeTokens.size.space4,
        padding: themeTokens.size.space4,
        border: `${themeTokens.size.border} solid ${themeTokens.color.borderDefault}`,
        borderRadius: themeTokens.size.radiusMd,
      },
    },
    React.createElement(InputField, {
      label: resolvedLabel,
      placeholder: resolvedLabel,
      icon,
      disabled,
      state: inputVariant,
    }),
    React.createElement(Header, {
      platform: HEADER_VARIANTS[headerVariant] || "desktop",
      open: headerVariant === "mobile",
      logo: resolvedLabel,
      items: [resolvedLabel, "Docs", "Support"],
    }),
    React.createElement(
      "div",
      { style: { display: "flex", gap: themeTokens.size.space2, flexWrap: "wrap" } },
      React.createElement(Button, {
        label: resolvedLabel,
        icon,
        disabled,
        variant: buttonVariant,
        size: buttonSize,
      }),
      React.createElement(IconButton, {
        label: "",
        icon: icon || true,
        disabled,
        variant: buttonVariant,
        size: buttonSize,
      })
    ),
    React.createElement(ButtonGroup, {
      align: "start",
      variant: buttonVariant,
      buttons: [resolvedLabel, "Secondary", "Tertiary"],
    }),
    React.createElement(Footer, {
      platform: FOOTER_VARIANTS[footerVariant] || "desktop",
      title: resolvedLabel,
      links: ["Privacy", "Terms", "Support"],
    }),
    React.createElement(CardGridIcon, {
      platform: cardVariant,
      title: `${resolvedLabel} Cards`,
      items: [resolvedLabel, "Item 2", "Item 3"],
    })
  );
}

module.exports = {
  InputField,
  Header,
  Footer,
  IconButton,
  ButtonGroup,
  CardGridIcon,
  SelectedSection,
  HEADER_VARIANTS,
  FOOTER_VARIANTS,
  Button,
};
