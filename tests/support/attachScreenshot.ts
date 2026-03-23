import type { Page, TestInfo } from "@playwright/test";

export async function attachScreenshot(
  page: Page,
  testInfo: TestInfo,
  slug: string,
): Promise<void> {
  const filePath = `error-screenshot-${slug}.png`;
  try {
    await page.screenshot({ path: filePath });
    await testInfo.attach("Screenshot", {
      path: filePath,
      contentType: "image/png",
    });
  } catch {}
}
