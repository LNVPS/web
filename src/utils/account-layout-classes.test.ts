import { describe, expect, test } from "bun:test";
import {
  ACCOUNT_CONTENT_CLASS,
  ACCOUNT_LAYOUT_CLASS,
  ACCOUNT_NAV_CLASS,
} from "./account-layout-classes";

describe("account layout classes", () => {
  test("stack the nav above the content below the md breakpoint", () => {
    expect(ACCOUNT_LAYOUT_CLASS).toContain("flex-col md:flex-row");
    expect(ACCOUNT_NAV_CLASS).toContain("w-full md:w-56");
    expect(ACCOUNT_NAV_CLASS).toContain("order-last md:order-first");
    expect(ACCOUNT_CONTENT_CLASS).toContain("w-full md:flex-1");
  });
});
