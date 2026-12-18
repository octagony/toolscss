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
