import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";

const APP = resolve(import.meta.dirname, "..");
const ROOT = resolve(APP, "..");

// Assembled dynamically so this guard test itself produces zero raw G2 matches.
const FORBIDDEN_MARKERS = [
  ["jp", "go", "dds"].join("-"),
  ["jp", "go", "dds"].join("_"),
  ["jp", "go", "digital", "design", "system"].join("-"),
  ["dds", "lock"].join("."),
  ["dds", "css"].join("."),
  ["dads", ""].join("-"),
  ["dds", "ext", ""].join("-"),
  ["jpGo", "Digital", "DesignSystem"].join(""),
];

const FORBIDDEN_RE = new RegExp(
  FORBIDDEN_MARKERS.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"),
);

const LEGACY_TOKEN_RE = /--color-(?:neutral|primitive)-/;

const LIGHT_TOKENS = {
  paper: "#f6f3ec",
  surface: "#fffdf7",
  ink: "#172c29",
  muted: "#415e57",
  action: "#00655b",
  "action-hover": "#005047",
  "on-action": "#fffdf7",
  focus: "#8e381e",
  line: "#71867e",
} as const;

const DARK_TOKENS = {
  paper: "#101918",
  surface: "#1b2926",
  ink: "#f0f5ee",
  muted: "#b4c8bf",
  action: "#8ee0c5",
  "action-hover": "#a9eedd",
  "on-action": "#0d241d",
  focus: "#ffac84",
  line: "#899e94",
} as const;

const LIGHT_STATUS_TOKENS = {
  ok: "#00655b",
  warn: "#7d4700",
  critical: "#9b2226",
} as const;

const DARK_STATUS_TOKENS = {
  ok: "#8ee0c5",
  warn: "#f6c478",
  critical: "#ff9c97",
} as const;

const BINARY_EXT_RE =
  /\.(?:png|webp|jpe?g|gif|ico|gz|tar|tgz|wasm|pdf|woff2?|ttf|otf|zip|bin|dmg|exe|so|dylib|a|o|jar|class|pack|idx|svg|icns)$/i;

function srgbToLinear(c: number): number {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hex: string): number {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

test("G2: zero forbidden legacy design-system references across tracked non-md files", () => {
  const tracked = execFileSync("git", ["ls-files", "-z"], {
    cwd: ROOT,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  })
    .split("\0")
    .filter((rel) => rel && !rel.endsWith(".md") && !BINARY_EXT_RE.test(rel));

  const hits: string[] = [];
  for (const rel of tracked) {
    const full = resolve(ROOT, rel);
    if (!existsSync(full)) continue;
    const buf = readFileSync(full);
    if (buf.subarray(0, 4096).includes(0)) continue;
    const text = buf.toString("utf8");
    if (FORBIDDEN_RE.test(text)) hits.push(rel);
  }
  assert.deepEqual(hits, []);
});

test("declares canonical AWAI-4144 tokens, 44px targets, 3px focus ring, reduced-motion, and forced-colors", () => {
  const targets = [
    "src/ongakuka/view.cljk",
    "app/src/style.css",
    ...(existsSync(resolve(APP, "dist/page.css")) ? ["app/dist/page.css"] : []),
  ];

  for (const rel of targets) {
    const text = readFileSync(resolve(ROOT, rel), "utf8");
    for (const [k, v] of Object.entries(LIGHT_TOKENS)) {
      assert.match(text, new RegExp(`--${k}:\\s*${v}`, "i"), `${rel} missing light --${k}: ${v}`);
    }
    for (const [k, v] of Object.entries(DARK_TOKENS)) {
      assert.match(text, new RegExp(`--${k}:\\s*${v}`, "i"), `${rel} missing dark --${k}: ${v}`);
    }
    assert.match(
      text,
      /--rule:\s*color-mix\(in srgb,\s*var\(--line\) 22%,\s*transparent\)/,
      `${rel} missing --rule`,
    );
    assert.match(text, /--radius:\s*\.875rem/, `${rel} missing --radius`);
    assert.ok(text.includes("44px"), `${rel} missing 44px target`);
    assert.match(text, /outline:\s*3px solid var\(--focus\)/, `${rel} missing 3px focus outline`);
    assert.ok(text.includes("prefers-reduced-motion: reduce"), `${rel} missing prefers-reduced-motion`);
    assert.ok(text.includes("forced-colors: active"), `${rel} missing forced-colors`);
    assert.equal(LEGACY_TOKEN_RE.test(text), false, `${rel} contains legacy neutral/primitive color token`);
  }
});

test("satisfies WCAG 2.2 AA contrast for canonical light and dark color pairs", () => {
  const textPairs: ReadonlyArray<readonly [string, string, string]> = [
    ["light ink/paper", LIGHT_TOKENS.ink, LIGHT_TOKENS.paper],
    ["light ink/surface", LIGHT_TOKENS.ink, LIGHT_TOKENS.surface],
    ["light muted/paper", LIGHT_TOKENS.muted, LIGHT_TOKENS.paper],
    ["light muted/surface", LIGHT_TOKENS.muted, LIGHT_TOKENS.surface],
    ["light on-action/action", LIGHT_TOKENS["on-action"], LIGHT_TOKENS.action],
    ["light on-action/action-hover", LIGHT_TOKENS["on-action"], LIGHT_TOKENS["action-hover"]],
    ["light action/paper", LIGHT_TOKENS.action, LIGHT_TOKENS.paper],
    ["light action/surface", LIGHT_TOKENS.action, LIGHT_TOKENS.surface],
    ["light focus/paper", LIGHT_TOKENS.focus, LIGHT_TOKENS.paper],
    ["light focus/surface", LIGHT_TOKENS.focus, LIGHT_TOKENS.surface],
    ["light ok/surface", LIGHT_STATUS_TOKENS.ok, LIGHT_TOKENS.surface],
    ["light warn/surface", LIGHT_STATUS_TOKENS.warn, LIGHT_TOKENS.surface],
    ["light critical/surface", LIGHT_STATUS_TOKENS.critical, LIGHT_TOKENS.surface],
    ["light critical/paper", LIGHT_STATUS_TOKENS.critical, LIGHT_TOKENS.paper],
    ["dark ink/paper", DARK_TOKENS.ink, DARK_TOKENS.paper],
    ["dark ink/surface", DARK_TOKENS.ink, DARK_TOKENS.surface],
    ["dark muted/paper", DARK_TOKENS.muted, DARK_TOKENS.paper],
    ["dark muted/surface", DARK_TOKENS.muted, DARK_TOKENS.surface],
    ["dark on-action/action", DARK_TOKENS["on-action"], DARK_TOKENS.action],
    ["dark on-action/action-hover", DARK_TOKENS["on-action"], DARK_TOKENS["action-hover"]],
    ["dark action/paper", DARK_TOKENS.action, DARK_TOKENS.paper],
    ["dark action/surface", DARK_TOKENS.action, DARK_TOKENS.surface],
    ["dark focus/paper", DARK_TOKENS.focus, DARK_TOKENS.paper],
    ["dark focus/surface", DARK_TOKENS.focus, DARK_TOKENS.surface],
    ["dark ok/surface", DARK_STATUS_TOKENS.ok, DARK_TOKENS.surface],
    ["dark warn/surface", DARK_STATUS_TOKENS.warn, DARK_TOKENS.surface],
    ["dark critical/surface", DARK_STATUS_TOKENS.critical, DARK_TOKENS.surface],
    ["dark critical/paper", DARK_STATUS_TOKENS.critical, DARK_TOKENS.paper],
  ];
  for (const [label, fg, bg] of textPairs) {
    assert.ok(contrastRatio(fg, bg) >= 4.5, `${label} contrast ${contrastRatio(fg, bg).toFixed(2)} < 4.5`);
  }

  const uiBorderPairs: ReadonlyArray<readonly [string, string, string]> = [
    ["light line/paper", LIGHT_TOKENS.line, LIGHT_TOKENS.paper],
    ["light line/surface", LIGHT_TOKENS.line, LIGHT_TOKENS.surface],
    ["dark line/paper", DARK_TOKENS.line, DARK_TOKENS.paper],
    ["dark line/surface", DARK_TOKENS.line, DARK_TOKENS.surface],
  ];
  for (const [label, fg, bg] of uiBorderPairs) {
    assert.ok(contrastRatio(fg, bg) >= 3.0, `${label} contrast ${contrastRatio(fg, bg).toFixed(2)} < 3.0`);
  }
});

test("rendered static output and shell index use standalone page.css and light/dark theme-color", () => {
  const indexHtml = readFileSync(resolve(APP, "src/index.html"), "utf8");
  assert.ok(indexHtml.includes('name="color-scheme" content="light dark"'));
  assert.ok(indexHtml.includes('content="#f6f3ec" media="(prefers-color-scheme: light)"'));
  assert.ok(indexHtml.includes('content="#101918" media="(prefers-color-scheme: dark)"'));

  const staticPath = resolve(APP, "dist/ongakuka-static.html");
  assert.ok(existsSync(staticPath), "dist/ongakuka-static.html must exist");
  const staticHtml = readFileSync(staticPath, "utf8");
  assert.ok(staticHtml.includes('href="page.css"'));
  assert.ok(!staticHtml.includes("<style>"));
  assert.ok(staticHtml.includes('class="ong-table"'));
  assert.ok(staticHtml.includes('name="color-scheme" content="light dark"'));
  assert.ok(staticHtml.includes('content="#f6f3ec" media="(prefers-color-scheme: light)"'));
  assert.ok(staticHtml.includes('content="#101918" media="(prefers-color-scheme: dark)"'));
  assert.equal(FORBIDDEN_RE.test(staticHtml), false, "rendered static output contains forbidden legacy marker");
});
