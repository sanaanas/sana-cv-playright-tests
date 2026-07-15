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

test('Experience navigation link scrolls to Experience section', async ({ page }) => {
  await page.goto('https://sanaanas.github.io/sana-cv/');
  
  await page.getByRole('link', { name: 'Experience' }).first().click();

  await expect(page.locator('#experience')).toBeInViewport();
});

test('Contact navigation link scrolls to Contact section', async ({ page }) => {
  await page.goto('https://sanaanas.github.io/sana-cv/');
  
  await page.getByRole('link', { name: 'Contact' }).first().click();
  
  await expect(page.locator('#contact')).toBeInViewport();
});

test('mobile nav toggle opens menu', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  
  await page.goto('https://sanaanas.github.io/sana-cv/');
  // your steps here
  const toggle = await page.getByRole('button', { name: 'Toggle menu' });

  await toggle.click();
  
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
});

test('hamburger menu is not visible on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  
  await page.goto('https://sanaanas.github.io/sana-cv/');
  // your steps here
  await expect(page.getByRole('button', { name: 'Toggle menu' })).not.toBeVisible();
});

test('full navigation is visible on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  
  await page.goto('https://sanaanas.github.io/sana-cv/');
  // your steps here
  await expect(page.locator('nav')).toBeVisible();
});

test('LinkedIn and Github link opens in new tab', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  
  await page.goto('https://sanaanas.github.io/sana-cv/');
  // your steps here
  await expect(page.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('target', '_blank'); 
  await expect(page.getByRole('link', { name: 'GitHub' })).toHaveAttribute('target', '_blank');
});

test('Email link has correct href', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  
  await page.goto('https://sanaanas.github.io/sana-cv/');
  // your steps here
  await expect(page.getByRole('link', { name: 'sana.nawaz321@gmail.com' })).toHaveAttribute('href', 'mailto:sana.nawaz321@gmail.com');
});

test('Get in touch button scrolls to contact section', async ({ page }) => {
  await page.goto('https://sanaanas.github.io/sana-cv/');
  
  await page.getByRole('link', { name: 'Get in touch' }).first().click();

  await expect(page.locator('#contact')).toBeInViewport();
});

