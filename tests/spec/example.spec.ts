import { test } from "@playwright/test";

test.describe("example (reserved)", () => {
  test("skipped placeholder", () => {
    test.skip();
  });
});
