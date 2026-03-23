import { test } from "@playwright/test";

test.describe("relationship (reserved)", () => {
  test("skipped until scenarios land", () => {
    test.skip();
  });
});
