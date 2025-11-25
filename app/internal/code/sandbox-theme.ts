import { SandpackTheme } from "@codesandbox/sandpack-react";

export const Dracula: SandpackTheme = {
  colors: {
    surface1: "#282a36",
    surface2: "#44475a",
    surface3: "#44475a",
    clickable: "#6272a4",
    base: "#f8f8f2",
    disabled: "#6272a4",
    hover: "#f8f8f2",
    accent: "#bd93f9",
    error: "#f8f8f2",
    errorSurface: "#44475a",
  },
  syntax: {
    plain: "#f8f8f2",
    comment: {
      color: "#6272a4",
      fontStyle: "italic",
    },
    keyword: "#ff79c6",
    tag: "#ff79c6",
    punctuation: "#ff79c6",
    definition: "#f8f8f2",
    property: "#50fa7b",
    static: "#bd93f9",
    string: "#f1fa8c",
  },
  font: {
    body: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
    mono: '"Fira Mono", "DejaVu Sans Mono", Menlo, Consolas, "Liberation Mono", Monaco, "Lucida Console", monospace',
    size: "13px",
    lineHeight: "20px",
  },
};

export const Custom: SandpackTheme = {
  colors: {
    surface1: "#f3e8ff",
    surface2: "#e9d5ff",
    surface3: "#eddefc",
    clickable: "#3b0764",
    base: "#ddd6fe",
    disabled: "#b6acbf",
    hover: "#6d28d9",
    accent: "#a855f7",
    error: "#ff453a",
    errorSurface: "#fff2fc",
  },
  syntax: {
    plain: "#311c42",
    comment: {
      color: "#b6acbf",
      fontStyle: "italic",
    },
    keyword: "#8300ff",
    tag: "#f472b6",
    punctuation: "#682145",
    definition: "#0061ff",
    property: "#0083ff",
    static: "#FF453A",
    string: "#bf5af2",
  },
  font: {
    body: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
    mono: '"Fira Mono", "DejaVu Sans Mono", Menlo, Consolas, "Liberation Mono", Monaco, "Lucida Console", monospace',
    size: "13px",
    lineHeight: "20px",
  },
};

// Derived from https://www.joshwcomeau.com/themes/dark.json
export const JoshComeauDark: SandpackTheme = {
  colors: {
    surface1: "#0F111A",
    surface2: "#1A1C25",
    surface3: "#3B3F51",
    clickable: "#8F93A2",
    base: "#8F93A2",
    disabled: "#525975",
    hover: "#FFFFFF",
    accent: "#80CBC4",
    error: "#FF5370",
    errorSurface: "#FF537020",
  },
  syntax: {
    plain: "#FFFFFF",
    comment: {
      color: "#6c8a99",
      fontStyle: "italic",
    },
    keyword: "#C792EA",
    tag: "#ff38a9",
    punctuation: "#b9c4d0",
    definition: "#ff38a9",
    property: "#a3ffea",
    static: "#b88cf2",
    string: "#ffd500",
  },
  font: {
    body: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
    mono: '"Fira Mono", "DejaVu Sans Mono", Menlo, Consolas, "Liberation Mono", Monaco, "Lucida Console", monospace',
    size: "13px",
    lineHeight: "20px",
  },
};

// Derived from https://www.joshwcomeau.com/themes/light.json
export const JoshComeauLight: SandpackTheme = {
  colors: {
    surface1: "#faf5ff",
    surface2: "#f3e8ff",
    surface3: "#e9d5ff",
    clickable: "#6F6F6F",
    base: "#000000",
    disabled: "#767676",
    hover: "#000000",
    accent: "#007ACC",
    error: "#cd3131",
    errorSurface: "#cd313120",
  },
  syntax: {
    plain: "#000000",
    comment: {
      color: "#467790",
      fontStyle: "italic",
    },
    keyword: "#0000ff",
    tag: "#DA0079",
    punctuation: "#000000",
    definition: "#DA0079",
    property: "#DA0079",
    static: "#bf00b8",
    string: "#651fff",
  },
  font: {
    body: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
    mono: '"Fira Mono", "DejaVu Sans Mono", Menlo, Consolas, "Liberation Mono", Monaco, "Lucida Console", monospace',
    size: "13px",
    lineHeight: "20px",
  },
};
