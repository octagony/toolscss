import {
  ABSOLUTE_UNITS,
  FONT_RELATIVE_UNITS,
  LENGTH_PATTERN,
  ESCAPE_PATTERN,
} from "./constants.js";

const esc = (s) => s.replace(ESCAPE_PATTERN, (c) => "\\" + c);

function toPx(value, rootFontSize) {
  if (typeof value === "number") return value;

  const m = LENGTH_PATTERN.exec(String(value).trim());
  if (!m) return null;

  const n = parseFloat(m[1]);
  const unit = m[2] || "px";

  if (unit in ABSOLUTE_UNITS) return n * ABSOLUTE_UNITS[unit];
  if (FONT_RELATIVE_UNITS.includes(unit)) return n * rootFontSize;
  return null;
}
