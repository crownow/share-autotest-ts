import { Page } from "@playwright/test";

export class RelationshipPage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto("/people");
    await this.page.waitForLoadState("domcontentloaded");
  }

  async clickPetRelationship(): Promise<void> {
    await this.page.getByText("pet", { exact: true }).click();
  }

  async isLoaded(): Promise<boolean> {
    await this.page.waitForLoadState("domcontentloaded");
    return true;
  }
}

export default RelationshipPage;
