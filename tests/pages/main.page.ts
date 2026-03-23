import { Page } from "@playwright/test";
import NewUser from "../constants/users";

const TOAST_MS = 20_000;

export default class MainPage {
  private readonly user: NewUser;

  constructor(private readonly page: Page) {
    this.user = new NewUser("autotest", "qwerty");
  }

  async goto(path = ""): Promise<void> {
    const target = path ? (path.startsWith("/") ? path : `/${path}`) : "/";
    await this.page.goto(target);
    await this.page.waitForTimeout(800);
  }

  private async toastVisible(xpath: string): Promise<boolean> {
    try {
      await this.page.locator(`xpath=${xpath}`).waitFor({
        state: "visible",
        timeout: TOAST_MS,
      });
      return true;
    } catch {
      return false;
    }
  }

  async clickLogin(): Promise<void> {
    await this.page.getByText("Log In", { exact: true }).click();
    await this.page.waitForTimeout(800);
  }

  async clickLoginSignUp(): Promise<void> {
    await this.page.locator(`xpath=//a[text()="Log In"]`).click();
    await this.page.waitForTimeout(800);
  }

  async enterCredentialsNewUser(): Promise<void> {
    await this.page.getByPlaceholder("Email").fill(this.user.getUsername());
    await this.page.getByPlaceholder("Password").fill(this.user.getPassword());
    await this.page.waitForTimeout(800);
  }

  async enterCredentialsNewUserEmptyPass(): Promise<void> {
    await this.page.getByPlaceholder("Email").fill(this.user.getUsername());
    await this.page.getByPlaceholder("Password").fill("as");
  }

  async enterCredentialsAutotestUser(): Promise<void> {
    const username = process.env.AUTOTEST_USERNAME;
    const password = process.env.AUTOTEST_PASSWORD;
    if (!username?.trim() || !password?.trim()) {
      throw new Error("AUTOTEST_USERNAME / AUTOTEST_PASSWORD missing (.env)");
    }
    await this.page.getByPlaceholder("Email").fill(username);
    await this.page.getByPlaceholder("Password").fill(password);
    await this.page.waitForTimeout(800);
  }

  async enterCredentialsInvalidEmailFormat(): Promise<void> {
    await this.page.getByPlaceholder("Email").fill("not-a-valid-email");
    await this.page.getByPlaceholder("Password").fill("password123");
  }

  async clickSignUp(): Promise<void> {
    await this.page.locator(`xpath=//span[text()="Sign Up"]`).click();
  }

  async clickSignIn(): Promise<void> {
    await this.page.locator(`xpath=//span[text()="Sign In"]`).click();
    await this.page.waitForTimeout(800);
  }

  async clickLogOut(): Promise<void> {
    await this.page.locator(`xpath=//span[text()="Log out"]`).click();
  }

  async isSuccessMessageSignUpVisible(): Promise<boolean> {
    return this.toastVisible('//span[text()="Account created successfully"]');
  }

  async isSuccessMessageSignUpAlready(): Promise<boolean> {
    return this.toastVisible(
      '//div[text()="A user with this email address has already been registered"]',
    );
  }

  async isSuccessMessageSignInVisible(): Promise<boolean> {
    return this.toastVisible('//span[text()="Signed in successfully"]');
  }

  async isSuccessMessageInvalidCreds(): Promise<boolean> {
    return this.toastVisible('//div[text()="Invalid login credentials"]');
  }

  async isSuccessMessageLogOutVisible(): Promise<boolean> {
    return this.toastVisible('//span[text()="Signed out successfully"]');
  }

  async enterCredentialsInvalid(): Promise<void> {
    await this.page.getByPlaceholder("Email").fill("ewrwerew");
    await this.page.getByPlaceholder("Password").fill("wewerwer");
  }

  async isSuccessMessageInvalidFormat(): Promise<boolean> {
    return this.toastVisible(
      '//div[text()="Unable to validate email address: invalid format"]',
    );
  }

  async isSuccessMessageEmptyPass(): Promise<boolean> {
    return this.toastVisible(
      '//div[text()="Password should be at least 6 characters."]',
    );
  }

  async enterCredentialsExistTestUser(): Promise<void> {
    const username = process.env.EXIST_USERNAME;
    const password = process.env.EXIST_PASSWORD;
    if (!username?.trim() || !password?.trim()) {
      throw new Error("EXIST_USERNAME / EXIST_PASSWORD missing (.env)");
    }
    await this.page.getByPlaceholder("Email").fill(username);
    await this.page.getByPlaceholder("Password").fill(password);
    await this.page.waitForTimeout(800);
  }
}
