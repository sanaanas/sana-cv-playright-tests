// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://sanaanas.github.io/sana-cv/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Sana Nawaz/);
});

test('Skils navigation link scrolls to skills section', async ({ page }) => {
  await page.goto('https://sanaanas.github.io/sana-cv/');
  
  await page.getByRole('link', { name: 'Skills' }).first().click();

  await expect(page.locator('#skills')).toBeInViewport();
  
});

test('Project navigation link scrolls to Projects section', async ({ page }) => {
  await page.goto('https://sanaanas.github.io/sana-cv/');
  
  await page.getByRole('link', { name: 'Projects' }).first().click();

  await expect(page.locator('#projects')).toBeInViewport();
  
});

test('mobile nav toggle opens menu', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  
  await page.goto('https://sanaanas.github.io/sana-cv/');
  // your steps here
  const toggle = await page.getByRole('button', { name: 'Toggle menu' });

  await toggle.click();
  
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');

});