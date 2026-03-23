import { Page, test as base, expect } from "@playwright/test";
import MainPage from "./main.page";
import RelationshipPage from "./relationship.page";
import CreateCharPage from "./create.char";

type Fixtures = {
  mainPage: MainPage;
  relationshipPage: RelationshipPage;
  createCharPage: CreateCharPage;
};

export class BasePage {
  constructor(
    public readonly page: Page,
    public readonly mainPage: MainPage,
    public readonly createCharPage: CreateCharPage,
  ) {}

  async loginAutotestUser(): Promise<void> {
    await this.mainPage.goto();
    await this.mainPage.clickLogin();
    await this.mainPage.clickLoginSignUp();
    await this.mainPage.enterCredentialsAutotestUser();
    await this.mainPage.clickSignIn();

    const ok = await this.mainPage.isSuccessMessageSignInVisible();
    if (!ok) {
      await this.page.screenshot({ path: "error-screenshot-login.png" });
    }
    expect(ok).toBe(true);
    await this.page.close();
  }

  async loginNewUser(): Promise<void> {
    await this.mainPage.goto();
    await this.mainPage.clickLogin();
    await this.mainPage.enterCredentialsNewUser();
    await this.mainPage.clickSignUp();

    const ok = await this.mainPage.isSuccessMessageSignUpVisible();
    if (!ok) {
      await this.page.screenshot({ path: "error-screenshot-signup.png" });
    }
    expect(ok).toBe(true);
  }

  async loginExistUser(): Promise<void> {
    await this.mainPage.goto();
    await this.mainPage.clickLogin();
    await this.mainPage.clickLoginSignUp();
    await this.mainPage.enterCredentialsExistTestUser();
    await this.mainPage.clickSignIn();

    const ok = await this.mainPage.isSuccessMessageSignInVisible();
    if (!ok) {
      await this.page.screenshot({ path: "error-screenshot-login.png" });
    }
    expect(ok).toBe(true);
    await this.page.close();
  }
}

export const test = base.extend<Fixtures>({
  mainPage: async (
    { page }: { page: Page },
    use: (p: MainPage) => Promise<void>,
  ) => {
    await use(new MainPage(page));
  },
  relationshipPage: async (
    { page }: { page: Page },
    use: (p: RelationshipPage) => Promise<void>,
  ) => {
    await use(new RelationshipPage(page));
  },
  createCharPage: async (
    { page }: { page: Page },
    use: (p: CreateCharPage) => Promise<void>,
  ) => {
    await use(new CreateCharPage(page));
  },
});

export default BasePage;
