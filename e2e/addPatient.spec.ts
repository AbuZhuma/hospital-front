import { test, expect } from '@playwright/test';

test('добавление нового пациента', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.fill('input[placeholder="Имя"]', 'Иван');
  await page.fill('input[placeholder="Возраст"]', '30');
  await page.fill('input[placeholder="Email"]', 'ivan@test.com');
  await page.click('button:has-text("Добавить")');
  await expect(page.locator('text=Пациент добавлен')).toBeVisible();
});
