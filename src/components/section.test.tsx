import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { PageHeader } from "./section";

describe("PageHeader", () => {
  test("lets a long unbroken description wrap instead of widening the page", () => {
    const html = renderToStaticMarkup(
      <PageHeader title="Report" description={"x".repeat(200)} />,
    );
    expect(html).toContain("min-w-0");
    expect(html).toContain("break-words");
  });
});
