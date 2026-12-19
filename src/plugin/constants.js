export const PLUGIN_NAME = "toolscss-variants";
export const MARKER = "toolscss:variants";
export const BP_CUSTOM_PROP_PREFIX = "--toolscss-bp-";
export const DEFAULT_BREAKPOINTS = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
};
export const DEFAULT_STATES = {
  hover: "&:hover",
  focus: "&:focus-visible",
  "focus-within": "&:focus-within",
  active: "&:active",
  disabled: "&:disabled",
  checked: "&:checked",
};
export const DEFAULT_EXTENSIONS = [
  ".html",
  ".js",
  ".ts",
  ".jsx",
  ".tsx",
  ".vue",
  ".svelte",
  ".php",
];
export const IGNORED_DIRS = ["node_modules"];
export const DEFAULT_ROOT_FONT_SIZE = 16;
export const DEFAULT_RANGE_SYNTAX = true;

export const ABSOLUTE_UNITS = Object.freeze({
  px: 1,
  pt: 96 / 72,
  pc: 16,
  in: 96,
  cm: 96 / 2.54,
  mm: 96 / 25.4,
  q: 96 / 101.6,
});

export const FONT_RELATIVE_UNITS = Object.freeze(["em", "rem"]);

export const LENGTH_PATTERN = /^(-?[\d.]+)([a-z]*)$/;

export const ESCAPED_CHARS = Object.freeze([":", "/", ".", "[", "]", "%", "#", "(", ")", ",", "+"]);

export const ESCAPE_PATTERN = new RegExp(`[${ESCAPED_CHARS.map((c) => "\\" + c).join("")}]`, "g");

const NAME_CHARS = "a-zA-Z0-9_-";
const VALUE_CHARS = `${NAME_CHARS}./\\[\\]%#(),+`;

export const VARIANT_TOKEN = new RegExp(`[${NAME_CHARS}]+(?::[${VALUE_CHARS}]+)+`, "g");
