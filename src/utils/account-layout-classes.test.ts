import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";

const read = (path: string) => {
  const url = new URL(path, import.meta.url);
  return existsSync(url) ? readFileSync(url, "utf8") : "";
};

const accountShell = [
  "../pages/account-layout.tsx",
  "./account-layout-classes.ts",
  "../components/account-nav.tsx",
]
  .map(read)
  .join("\n");

describe("account layout on phones", () => {
  test("stacks the nav and content below the md breakpoint", () => {
    expect(accountShell).toContain("flex-col md:flex-row");
    expect(accountShell).toContain("w-full md:w-56");
    expect(accountShell).toContain("order-last md:order-first");
    expect(accountShell).toContain("w-full md:flex-1");
  });

  test("the nav has no fixed width on phones", () => {
    expect(accountShell).not.toMatch(/"[^"]*(?<![:\w-])w-56[^"]*"/);
  });
});
