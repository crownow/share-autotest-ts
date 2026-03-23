import BasePage, { test } from "../pages/base.page";
import { attachScreenshot } from "../support/attachScreenshot";

test.describe("Character creation", () => {
  test("female — named, Russia / Moscow, random attributes", async ({
    page,
    mainPage,
    createCharPage,
  }, testInfo) => {
    const flow = new BasePage(page, mainPage, createCharPage);
    test.setTimeout(60_000);
    try {
      await flow.loginNewUser();
      await mainPage.goto("/no-character");
      await createCharPage.selectGender("female");
      await createCharPage.fieldCharName("TestCharacter");
      await createCharPage.selectPreferredLoveInterest("female");
      await createCharPage.selectCountry("Russia");
      await createCharPage.selectCity("Moscow");
      await createCharPage.selectPersonality();
      await createCharPage.distributePointsRandomly();
      await createCharPage.selectRandomLifeStyle();
      await createCharPage.selectRandomHobby();
      await createCharPage.selectRandomEmotion();
      await createCharPage.selectRandomCommunication();
      await createCharPage.selectRandomKinks();
      await createCharPage.clickRandomBio();
      await createCharPage.selectPhotoAppearance();
      await page.waitForTimeout(5000);
      await createCharPage.clickCreateChar();
    } catch (err) {
      await attachScreenshot(page, testInfo, "create-char-female");
      throw err;
    }
  });

  test("male — random name, all genders, Argentina / Buenos Aires", async ({
    page,
    mainPage,
    createCharPage,
  }, testInfo) => {
    const flow = new BasePage(page, mainPage, createCharPage);
    test.setTimeout(60_000);
    try {
      await flow.loginNewUser();
      await mainPage.goto("/no-character");
      await createCharPage.selectGender("male");
      await createCharPage.clickRandomCharName();
      await createCharPage.selectPreferredLoveInterest("all genders");
      await createCharPage.selectCountry("Argentina");
      await createCharPage.selectCity("Buenos Aires");
      await createCharPage.selectPersonality();
      await createCharPage.distributePointsRandomly();
      await createCharPage.selectRandomLifeStyle();
      await createCharPage.selectRandomHobby();
      await createCharPage.selectRandomEmotion();
      await createCharPage.selectRandomCommunication();
      await createCharPage.selectRandomKinks();
      await createCharPage.clickRandomBio();
      await createCharPage.selectPhotoAppearance();
      await page.waitForTimeout(5000);
      await createCharPage.clickCreateChar();
    } catch (err) {
      await attachScreenshot(page, testInfo, "create-char-male");
      throw err;
    }
  });
});
