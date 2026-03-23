import { expect } from "@playwright/test";
import BasePage, { test } from "../pages/base.page";
import { attachScreenshot } from "../support/attachScreenshot";

test.describe("Authentication", () => {
  test("sign up — success", async ({ page, mainPage }, testInfo) => {
    await mainPage.goto();
    await mainPage.clickLogin();
    await mainPage.enterCredentialsNewUser();
    await mainPage.clickSignUp();
    const ok = await mainPage.isSuccessMessageSignUpVisible();
    if (!ok) await attachScreenshot(page, testInfo, "signup");
    expect(ok).toBe(true);
  });

  test("sign in — success", async ({ page, mainPage }, testInfo) => {
    await mainPage.goto();
    await mainPage.clickLogin();
    await mainPage.clickLoginSignUp();
    await mainPage.enterCredentialsAutotestUser();
    await mainPage.clickSignIn();
    const ok = await mainPage.isSuccessMessageSignInVisible();
    if (!ok) await attachScreenshot(page, testInfo, "login");
    expect(ok).toBe(true);
  });

  test("sign out — success", async ({
    page,
    mainPage,
    createCharPage,
  }, testInfo) => {
    const flow = new BasePage(page, mainPage, createCharPage);
    await flow.loginNewUser();
    await page.waitForTimeout(2000);
    await mainPage.clickLogOut();
    const ok = await mainPage.isSuccessMessageLogOutVisible();
    if (!ok) await attachScreenshot(page, testInfo, "logout");
    expect(ok).toBe(true);
  });

  test("sign up — email already registered", async ({
    page,
    mainPage,
  }, testInfo) => {
    await mainPage.goto();
    await mainPage.clickLogin();
    await mainPage.enterCredentialsAutotestUser();
    await mainPage.clickSignUp();
    const ok = await mainPage.isSuccessMessageSignUpAlready();
    if (!ok) await attachScreenshot(page, testInfo, "signup-already");
    expect(ok).toBe(true);
  });

  test("sign in — unknown user", async ({ page, mainPage }, testInfo) => {
    await mainPage.goto();
    await mainPage.clickLogin();
    await mainPage.clickLoginSignUp();
    await mainPage.enterCredentialsNewUser();
    await mainPage.clickSignIn();
    const ok = await mainPage.isSuccessMessageInvalidCreds();
    if (!ok) await attachScreenshot(page, testInfo, "login-invalid");
    expect(ok).toBe(true);
  });

  test("sign up — invalid email format", async ({
    page,
    mainPage,
  }, testInfo) => {
    await mainPage.goto();
    await mainPage.clickLogin();
    await mainPage.enterCredentialsInvalidEmailFormat();
    await mainPage.clickSignUp();
    const ok = await mainPage.isSuccessMessageInvalidFormat();
    if (!ok) await attachScreenshot(page, testInfo, "signup-bad-email");
    expect(ok).toBe(true);
  });

  test("sign in — invalid password", async ({ page, mainPage }, testInfo) => {
    await mainPage.goto();
    await mainPage.clickLogin();
    await mainPage.clickLoginSignUp();
    await mainPage.enterCredentialsInvalid();
    await mainPage.clickSignIn();
    const ok = await mainPage.isSuccessMessageInvalidCreds();
    if (!ok) await attachScreenshot(page, testInfo, "signin-invalid");
    expect(ok).toBe(true);
  });

  test("sign up — password too short", async ({ page, mainPage }, testInfo) => {
    await mainPage.goto();
    await mainPage.clickLogin();
    await mainPage.enterCredentialsNewUserEmptyPass();
    await mainPage.clickSignUp();
    const ok = await mainPage.isSuccessMessageEmptyPass();
    if (!ok) await attachScreenshot(page, testInfo, "empty-pass");
    expect(ok).toBe(true);
  });
});
