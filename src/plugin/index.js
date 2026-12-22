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
  if (!m) {
    return null;
  }

  const n = parseFloat(m[1]);
  const unit = m[2] || "px";

  if (unit in ABSOLUTE_UNITS) {
    return n * ABSOLUTE_UNITS[unit];
  }

  if (FONT_RELATIVE_UNITS.includes(unit)) {
    return n * rootFontSize;
  }
  return null;
}

function normalizeBreakpoints(input, { rootFontSize, range }) {
  const list = [];
  let i = 0;

  for (const [name, raw] of Object.entries(input)) {
    const decl = raw && typeof raw === "object" ? raw : { value: raw };
    const px = toPx(decl.value, rootFontSize);

    let params;
    if (decl.query) {
      params = decl.query;
    } else if (px === null) {
      throw new Error("Breakpoint error");
    } else {
      params = range ? `(width >= ${decl.value})` : `(min-width: ${decl.value})`;
    }

    list.push({ name, params, px: px ?? 0, order: decl.order ?? i });
    i++;
  }

  list.sort((a, b) => a.px - b.px || a.order - b.order);
  return list;
}
