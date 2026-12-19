import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

const css = readFileSync(join(process.cwd(), "app", "globals.css"), "utf8");

type Variables = { primary: string; secondary: string; tertiary: string };
type Token = keyof Variables;

function readVariable(body: string, name: Token): string {
  const line = body.split("\n").find((l) => l.trim().startsWith(`--${name}:`));
  if (!line) throw new Error(`variable not found: ${name}`);
  return line.split(":")[1].trim().replace(";", "");
}

function themeVariables(theme: string): Variables {
  const marker = `[data-theme="${theme}"]`;
  const start = css.indexOf(marker);
  if (start === -1) throw new Error(`theme block not found: ${theme}`);
  const body = css.slice(css.indexOf("{", start), css.indexOf("}", start));
  return {
    primary: readVariable(body, "primary"),
    secondary: readVariable(body, "secondary"),
    tertiary: readVariable(body, "tertiary"),
  };
}

function luminance(hex: string): number {
  const linear = (v: number) =>
    v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const r = linear(parseInt(hex.slice(1, 3), 16) / 255);
  const g = linear(parseInt(hex.slice(3, 5), 16) / 255);
  const b = linear(parseInt(hex.slice(5, 7), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const l1 = luminance(a);
  const l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const cases: { theme: string; fg: Token; bg: Token; min: number }[] = [
  { theme: "tedoy", fg: "primary", bg: "tertiary", min: 4.5 },
  { theme: "tedoy", fg: "secondary", bg: "tertiary", min: 3 },
  { theme: "tedoy", fg: "secondary", bg: "primary", min: 3 },
  { theme: "vengo", fg: "primary", bg: "tertiary", min: 4.5 },
  { theme: "vengo", fg: "primary", bg: "secondary", min: 4.5 },
  { theme: "vengo", fg: "secondary", bg: "primary", min: 3 },
  { theme: "compaygato", fg: "primary", bg: "tertiary", min: 4.5 },
  { theme: "compaygato", fg: "secondary", bg: "tertiary", min: 3 },
  { theme: "compaygato", fg: "secondary", bg: "primary", min: 3 },
];

it.each(cases)(
  "$theme: $fg on $bg has at least $min:1 contrast",
  ({ theme, fg, bg, min }) => {
    const variables = themeVariables(theme);
    expect(contrast(variables[fg], variables[bg])).toBeGreaterThanOrEqual(min);
  },
);
