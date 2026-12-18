import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

describe("abuse case fields", () => {
  test("wrap long unbroken text", () => {
    const source = readFileSync(
      new URL("./account-abuse-case.tsx", import.meta.url),
      "utf8",
    );
    expect(source).toContain("whitespace-pre-wrap break-words");
  });
});
