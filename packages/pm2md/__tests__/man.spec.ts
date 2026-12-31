// SPDX-License-Identifier: Apache-2.0 OR MIT
//
// The manual page is written by hand, so these tests hold it to what
// `pm2md --help` prints, and to the version of the package.

import fs from "fs";
import path from "path";
import { init } from "../src/index";

const root = path.resolve(__dirname, "..");
const page = fs
  .readFileSync(path.join(root, "man", "pm2md.1"), "utf8")
  .replace(/\\-/g, "-");
const manifest = JSON.parse(
  fs.readFileSync(path.join(root, "package.json"), "utf8")
) as { version: string; man: string[]; files: string[] };

/** What the program prints for one option. */
function printed(option: string): string {
  const log = jest.spyOn(console, "log").mockImplementation(() => {});
  init([option]);
  const text = log.mock.calls.map((call) => call.join(" ")).join("\n");
  log.mockRestore();
  return text;
}

/** Every `-x` and `--long` in the lines, sorted and without repeats. */
function optionsIn(lines: string[]): string[] {
  const found = lines.join("\n").match(/(?<![\w-])--?[a-z][\w-]*/g) ?? [];
  return [...new Set(found)].sort();
}

describe("pm2md(1)", () => {
  test("is in the package", () => {
    expect(manifest.man).toEqual(["man/pm2md.1"]);
    expect(manifest.files).toContain("man/");
  });

  test("names the version of the package", () => {
    expect(page).toContain(`"pm2md ${manifest.version}"`);
    expect(printed("--version")).toBe(manifest.version);
  });

  test("has the options of --help, and no others", () => {
    const section = page.split("\n.SH ").find((s) => s.startsWith("OPTIONS\n"));
    const tags = [...(section ?? "").matchAll(/^\.TP\n(.*)$/gm)];
    // An entry of --help ends where two spaces start its description.
    const entries = [...printed("--help").matchAll(/^ +(-.*?)(?: {2}|$)/gm)];
    const listed = optionsIn(entries.map((m) => m[1]));
    expect(listed).toContain("--help");
    expect(optionsIn(tags.map((m) => m[1]))).toEqual(listed);
  });
});
