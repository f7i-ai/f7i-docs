import {expect, test, type Locator, type Page} from '@playwright/test';

// The Hardware Setup section: a customer or installer reads it before and
// during an install of Factory AI sensors and gateways. It covers only
// Factory AI hardware (SKF Axios is end of life), starts with an overview of
// the whole journey, and tells the installer how to check connectivity
// themselves: in the Factory AI Installer app and with the lights.

const base = '/docs/predict/hardware-setup';
const categoryPath = '/docs/category/hardware-setup';
const sopPath = `${base}/sensor-gateway-install-sop`;
const troubleshootingPath = `${base}/troubleshooting`;
const guidePath = `${base}/sensor-install-guide`;
const installerApp = 'Install sensors with the Factory AI Installer app';

const pages = [
  categoryPath,
  sopPath,
  `${base}/installer-app`,
  guidePath,
  `${base}/gateways`,
  `${base}/modems`,
  troubleshootingPath,
];

const clean = (s: string) => s.replace(/​/g, '').trim();

test('the Hardware Setup page gives the whole journey, in order', async ({page}) => {
  await page.goto(categoryPath);
  await expect(page.getByRole('heading', {level: 1})).toHaveText('Hardware Setup');
  const headings = (await page.locator('main article h2').allInnerTexts()).map(clean);
  const steps = [
    '1. What does Factory AI need before the visit?',
    "2. What does the site's IT team need to do?",
    '3. Where do the gateways go?',
    '4. Where does each sensor go?',
    '5. How is each sensor fitted and recorded?',
    '6. How do I know everything is connected?',
    '7. What happens after the install?',
  ];
  const found = steps.map((step) => headings.indexOf(step));
  for (const [i, step] of steps.entries()) {
    expect(found[i], `heading "${step}"`).toBeGreaterThanOrEqual(0);
  }
  expect(found, 'steps in the order of an install').toEqual([...found].sort((a, b) => a - b));
});

test('each step of the journey links to the page with the detail', async ({page}) => {
  await page.goto(categoryPath);
  // For each step heading, the links in the text up to the next heading.
  const steps = await page.locator('main article .markdown').evaluate((root) => {
    const out: {step: string; links: string[]}[] = [];
    for (const el of Array.from(root.children)) {
      if (el.tagName === 'H2') out.push({step: el.textContent ?? '', links: []});
      else if (out.length) {
        out[out.length - 1].links.push(
          ...Array.from(el.querySelectorAll('a')).map((a) => a.getAttribute('href') ?? ''),
        );
      }
    }
    return out;
  });
  const journey = steps.filter((s) => /^\d\./.test(s.step));
  expect(journey).toHaveLength(7);
  for (const {step, links} of journey) {
    expect(links.filter((l) => l.startsWith('/docs/predict/')), `"${step}" links to its detail`)
      .not.toHaveLength(0);
  }
});

test('the sidebar opens the overview from Hardware Setup', async ({page}) => {
  await page.goto(guidePath);
  const sidebar = page.getByRole('navigation', {name: 'Docs sidebar'});
  await sidebar.getByRole('link', {name: 'Hardware Setup', exact: true}).last().click();
  await expect(page).toHaveURL(new RegExp(`${categoryPath}$`));
  await expect(page.getByRole('heading', {level: 1})).toHaveText('Hardware Setup');
});

for (const path of pages) {
  test(`${path} names only Factory AI hardware`, async ({page}) => {
    await page.goto(path);
    const main = page.locator('main');
    await expect(main.getByRole('heading', {level: 1})).toBeVisible();
    const text = await main.innerText();
    expect(text).not.toMatch(/axios/i);
    expect(text).not.toMatch(/monitron/i);
    expect(text).not.toMatch(/bluetooth/i);
    expect(text).not.toMatch(/\bPlanets?\b/);
    expect(text).not.toMatch(/\bSuns?\b/);
    // The site's IT team needs the real host for a firewall rule. Nothing
    // else may name the sensor maker.
    expect(text.replaceAll('iot.xube.io', '')).not.toMatch(/xube/i);
    expect(await page.title()).not.toMatch(/xube|axios|monitron/i);
  });
}

async function expectLight(scope: Locator, light: string, meaning: string) {
  // A case-sensitive match, so "Off" doesn't find "offline".
  const row = scope.locator('tr', {hasText: new RegExp(meaning)});
  await expect(row, `a row for "${meaning}"`).toHaveCount(1);
  await expect(row.locator('td').first()).toHaveText(light);
}

async function expectLightMeanings(page: Page) {
  const gateway = page.locator('main table', {hasText: 'Connected to the Factory AI backend'});
  await expect(gateway).toHaveCount(1);
  await expectLight(gateway, 'Flashing', 'Connecting, or powering on or rebooting');
  await expectLight(gateway, 'Solid', 'Connected to the Factory AI backend');
  await expectLight(gateway, 'Blue', 'Connected to a sensor that is sending data');
  await expectLight(gateway, 'No light', 'Off');

  const sensor = page.locator('main table', {hasText: 'Awake and measuring'});
  await expect(sensor).toHaveCount(1);
  await expectLight(sensor, 'Blue', 'Connected to a gateway and sending data');
  await expectLight(sensor, 'Green', 'Awake and measuring');
  await expectLight(sensor, 'No light', 'Hibernating');

  // The old LED colours belong to the end of life hardware.
  const text = await page.locator('main').innerText();
  expect(text).not.toMatch(/orange|amber/i);
}

test('the procedure shows what the gateway and sensor lights mean', async ({page}) => {
  await page.goto(sopPath);
  await expectLightMeanings(page);
});

test('troubleshooting shows what the gateway and sensor lights mean', async ({page}) => {
  await page.goto(troubleshootingPath);
  await expectLightMeanings(page);
});

for (const path of [sopPath, troubleshootingPath, guidePath]) {
  test(`${path} checks connectivity with the Installer app`, async ({page}) => {
    await page.goto(path);
    const main = page.locator('main');
    await expect(main.getByRole('link', {name: installerApp}).first()).toHaveAttribute(
      'href', new RegExp(`${base}/installer-app`),
    );
    // The app's own words for a sensor with no reading yet.
    await expect(main).toContainText("This sensor hasn't sent a reading yet");
  });
}

test('the procedure uses the Installer app, step by step', async ({page}) => {
  await page.goto(sopPath);
  const main = page.locator('main');
  for (const words of ['Scan tag', 'Choose from asset list', 'Take photo', 'Check iot.xube.io:8883']) {
    await expect(main, `on-screen words "${words}"`).toContainText(words);
  }
  await expect(main).toContainText('Version: 2.0');
  await expect(main).toContainText('2 December 2026');
});

test('the Sensor Install Guide has the installer check the sensor themselves', async ({page}) => {
  await page.goto(guidePath);
  const main = page.locator('main');
  await expect(main).not.toContainText('Factory AI will verify');
  await expect(main).toContainText('Scan tag');
  await expect(main).toContainText('Take photo');
});
