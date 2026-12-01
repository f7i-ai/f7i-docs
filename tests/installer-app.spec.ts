import {expect, test} from '@playwright/test';

// The Factory AI Installer app page: an installer on site finds it under
// Hardware Setup, can follow it step by step, and never reads the sensor
// maker's name (the sensors are sold as Factory AI).

const pagePath = '/docs/predict/hardware-setup/installer-app';
const title = 'Install sensors with the Factory AI Installer app';

test('the page is in the Hardware Setup sidebar', async ({page}) => {
  await page.goto('/docs/predict/hardware-setup/sensor-install-guide');
  const sidebar = page.getByRole('navigation', {name: 'Docs sidebar'});
  const category = sidebar.locator('li.theme-doc-sidebar-item-category', {
    has: page.getByRole('link', {name: 'Hardware Setup', exact: true}),
  }).last(); // the innermost category: Predict's list holds it too
  await category.getByRole('link', {name: 'Factory AI Installer app'}).click();
  await expect(page).toHaveURL(new RegExp(`${pagePath}$`));
  await expect(page.getByRole('heading', {level: 1})).toHaveText(title);
});

test('the page walks through an install in order', async ({page}) => {
  await page.goto(pagePath);
  const headings = await page.locator('main h2').allInnerTexts();
  const steps = [
    'What do I need before I go to site?',
    'How do I sign in?',
    'How do I choose the site?',
    'How do I check the network before mounting a gateway?',
    "How do I tap the sensor's tag?",
    'How do I put a sensor on its row?',
    'How do I take photos?',
    'What works with no signal?',
    'How do I fix a scan made at the wrong site?',
    'How do I export the list?',
  ];
  const found = steps.map((step) => headings.findIndex((h) => h.replace(/​/g, '').trim() === step));
  for (const [i, step] of steps.entries()) {
    expect(found[i], `heading "${step}"`).toBeGreaterThanOrEqual(0);
  }
  expect(found, 'headings in install order').toEqual([...found].sort((a, b) => a - b));
});

test('the page shows the gateway port and how to replace a sensor', async ({page}) => {
  await page.goto(pagePath);
  const main = page.locator('main');
  await expect(main).toContainText('iot.xube.io');
  await expect(main).toContainText('8883');
  await expect(main).toContainText('Replace sensor …');
  await expect(main.getByRole('link', {name: 'Sensor Install Guide'}).first()).toHaveAttribute(
    'href', /\/docs\/predict\/hardware-setup\/sensor-install-guide/,
  );
});

test('the page says Xube only in the server name the gateways need', async ({page}) => {
  await page.goto(pagePath);
  expect(await page.title()).not.toMatch(/xube/i);
  const text = await page.locator('body').innerText();
  // The site's IT team needs the real host for a firewall rule. Nothing else
  // may name the sensor maker.
  expect(text).toContain('iot.xube.io');
  expect(text.replaceAll('iot.xube.io', '')).not.toMatch(/xube/i);
});

test('the SKF Axios procedure points Installer app sites to the new page', async ({page}) => {
  await page.goto('/docs/predict/hardware-setup/sensor-gateway-install-sop');
  const link = page.locator('main').getByRole('link', {name: title});
  await expect(link).toHaveAttribute('href', new RegExp(`${pagePath}$`));
});
