import { Page } from "@playwright/test";
import {
  COMMUNICATION_TRAITS,
  EMOTIONS,
  HOBBIES,
  KINKS,
  LIFE_STYLES,
  PERSONALITIES,
} from "../fixtures/characterOptions";

const nameSuffix = String(Date.now());

export default class CreateCharPage {
  constructor(private readonly page: Page) {}

  async selectGender(gender: "male" | "female"): Promise<void> {
    await this.page.locator('xpath=//span[text()="Select gender..."]').click();
    await this.page.waitForTimeout(1000);
    const option = `//div[@data-radix-popper-content-wrapper]//div[@role="option"]//span[normalize-space(text())="${gender}"]`;
    await this.page.locator(`xpath=${option}`).click();
    await this.page.waitForTimeout(1000);
  }

  async fieldCharName(charName: string): Promise<void> {
    await this.page
      .locator('xpath=//div/input[@placeholder="Character name..."]')
      .fill(`${charName}+${nameSuffix}`);
    await this.page.waitForTimeout(1000);
  }

  async clickRandomCharName(): Promise<void> {
    await this.page
      .locator(
        "xpath=//div/input[@placeholder='Character name...']/parent::div/button",
      )
      .click();
    await this.page.waitForTimeout(1000);
  }

  async selectPreferredLoveInterest(
    preferredGender: "male" | "female" | "all genders",
  ): Promise<void> {
    await this.page.getByText("Select preferred love interest...").click();
    await this.page.waitForTimeout(1000);
    const option = `//div[@data-radix-popper-content-wrapper]//div[@role="option"]//span[normalize-space(text())="${preferredGender}"]`;
    await this.page.locator(`xpath=${option}`).click();
    await this.page.waitForTimeout(1000);
  }

  async selectCountry(country: string): Promise<void> {
    await this.page.getByText("Select country...").click();
    const filter = this.page.getByPlaceholder("Filter...", { exact: true });
    await filter.click();
    await filter.fill(country);
    await this.page.getByText(country).click();
    await this.page.waitForTimeout(1000);
  }

  async selectCity(city: string): Promise<void> {
    await this.page.getByText("Select city...").click();
    const filter = this.page.getByPlaceholder("Filter...", { exact: true });
    await filter.click();
    await filter.fill(city);
    await this.page.getByText(city).click();
    await this.page.waitForTimeout(1000);
  }

  async selectPersonality(): Promise<void> {
    await this.page.getByText("Select personality...", { exact: true }).click();
    await this.page.waitForTimeout(1000);
    const pick =
      PERSONALITIES[Math.floor(Math.random() * PERSONALITIES.length)]!;
    await this.page
      .locator("div[data-radix-popper-content-wrapper]")
      .getByText(pick, { exact: true })
      .click();
    await this.page.waitForTimeout(1000);
  }

  async distributePointsRandomly(): Promise<void> {
    const selectors: Record<string, string> = {
      appearance: '//div/div/span[text()="appearance"]/following::button[2]',
      strength: '//div/div/span[text()="strength"]/following::button[2]',
      happiness: '//div/div/span[text()="happiness"]/following::button[2]',
      smartness: '//div/div/span[text()="smartness"]/following::button[2]',
      health: '//div/div/span[text()="health"]/following::button[2]',
    };
    const keys = Object.keys(selectors);
    for (let i = 0; i < 40; i++) {
      const key = keys[Math.floor(Math.random() * keys.length)]!;
      await this.page.locator(`xpath=${selectors[key]}`).click();
      await this.page.waitForTimeout(100);
    }
  }

  async selectRandomLifeStyle(): Promise<void> {
    await this.page.getByText("Select Lifestyle...", { exact: true }).click();
    await this.page.waitForTimeout(1000);
    const pick = LIFE_STYLES[Math.floor(Math.random() * LIFE_STYLES.length)]!;
    await this.page
      .locator("div[data-radix-popper-content-wrapper]")
      .getByText(pick, { exact: true })
      .click();
    await this.page.waitForTimeout(1000);
  }

  async selectRandomHobby(): Promise<void> {
    await this.page.getByText("Select Hobbies...", { exact: true }).click();
    await this.page.waitForTimeout(1000);
    const pick = HOBBIES[Math.floor(Math.random() * HOBBIES.length)]!;
    await this.page
      .locator("div[data-radix-popper-content-wrapper]")
      .getByText(pick, { exact: true })
      .click();
    await this.page.waitForTimeout(1000);
  }

  async selectRandomEmotion(): Promise<void> {
    await this.page.getByText("Select Emotions...", { exact: true }).click();
    await this.page.waitForTimeout(1000);
    const pick = EMOTIONS[Math.floor(Math.random() * EMOTIONS.length)]!;
    await this.page
      .locator("div[data-radix-popper-content-wrapper]")
      .getByText(pick, { exact: true })
      .click();
    await this.page.waitForTimeout(1000);
  }

  async selectRandomCommunication(): Promise<void> {
    await this.page
      .getByText("Select Communication...", { exact: true })
      .click();
    await this.page.waitForTimeout(1000);
    const pick =
      COMMUNICATION_TRAITS[
        Math.floor(Math.random() * COMMUNICATION_TRAITS.length)
      ]!;
    await this.page
      .locator("div[data-radix-popper-content-wrapper]")
      .getByText(pick, { exact: true })
      .click();
    await this.page.waitForTimeout(1000);
  }

  async selectRandomKinks(): Promise<void> {
    const chosen = new Set<string>();
    while (chosen.size < 3) {
      chosen.add(KINKS[Math.floor(Math.random() * KINKS.length)]!);
    }
    for (const kink of chosen) {
      await this.page.getByText(kink, { exact: true }).click();
      await this.page.waitForTimeout(500);
    }
    await this.page.waitForTimeout(1000);
  }

  async clickRandomBio(): Promise<void> {
    await this.page
      .locator(
        'xpath=//div/span[text()="Please generate bio..."]/following::button[1]',
      )
      .click();
    await this.page.waitForTimeout(1000);
  }

  async selectPhotoAppearance(): Promise<void> {
    const customize = '//span[text()="Customize"]';
    const next = '//span[text()="Next"]';
    const apply = '//span[text()="Apply"]';
    await this.page.locator(`xpath=${customize}`).click();
    await this.page.waitForTimeout(1000);
    for (let i = 0; i < 8; i++) {
      try {
        await this.page.locator(`xpath=${next}`).click();
        await this.page.waitForTimeout(500);
      } catch {
        break;
      }
    }
    await this.page.locator(`xpath=${apply}`).click();
    await this.page.waitForTimeout(1000);
  }

  async clickCreateChar(): Promise<void> {
    await this.page.locator('xpath=//span[text()="Create Character"]').click();
    await this.page.waitForTimeout(1000);
  }
}
