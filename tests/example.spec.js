// @ts-check
import { test, expect } from '@playwright/test';

test("Navigace na Czechitas", async ({ page }) => {
  await page.goto("/prihlaseni");

  await page.getByRole('textbox', { name: 'Email' }).fill("da-app.master@czechitas.cz");
  await page.getByRole('textbox', { name: 'Heslo' }).fill("AppRoot12");
  await page.getByRole('button', { name: 'Přihlásit' }).click();

  await expect(page.locator("body > div > div > div > div > div > div > form > div:nth-child(2) > div > span > strong")).toBeVisible();

});
