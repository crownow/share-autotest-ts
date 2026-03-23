import path from "path";
import dotenv from "dotenv";
import { chromium } from "@playwright/test";

dotenv.config({ path: path.resolve(__dirname, ".env") });

async function globalSetup(): Promise<void> {
  const baseUrl = String(process.env.BASE_URL ?? "").trim();
  if (!baseUrl) {
    console.warn(
      "[globalSetup] BASE_URL is not set; skipping storage reset (see .env.example).",
    );
    return;
  }

  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(baseUrl);
  await page.evaluate(() => {
    localStorage.clear();
    sessionStorage.clear();
  });
  await context.clearCookies();
  await browser.close();
}

export default globalSetup;
