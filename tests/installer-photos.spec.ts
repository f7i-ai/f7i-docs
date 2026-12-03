import {expect, test, type Page} from '@playwright/test';

// Photos and GIFs of the Factory AI Installer app (F7I-921): someone doing
// their own install sees the screen each step talks about.

const base = '/docs/predict/hardware-setup';

// Each picture, by its file name, and the heading it is under.
const appPictures: [heading: string, files: string[]][] = [
  ['How do I sign in?', ['sign-in.gif', 'choose-workspace.png']],
  ['How do I choose the site?', ['your-sites.png', 'site-list.png']],
  ['How do I check the network before mounting a gateway?', ['check-network.gif', 'network-tab.png']],
  ['How do I put a sensor on its row?', ['match-by-number.gif', 'choose-from-list.gif', 'saved-banner.png', 'replace-sensor.gif']],
  ['How do I take photos?', ['photos.gif', 'photos-done.png', 'list-after.png']],
  ['How do I export the list?', ['menu.png']],
];
const sopPictures = ['match-by-number.gif', 'photos.gif', 'list-after.png'];
const guidePictures = ['match-by-number.gif'];
const overviewPictures = ['match-by-number.gif'];

type Picture = {src: string; alt: string; width: number; shown: number; heading: string};

async function pictures(page: Page, path: string): Promise<Picture[]> {
  await page.goto(path);
  const all = page.locator('main .phones img');
  for (let i = 0; i < await all.count(); i++) {
    await all.nth(i).scrollIntoViewIfNeeded();
    await expect.poll(() => all.nth(i).evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth)).toBeTruthy();
  }
  return page.locator('main').evaluate((main) => {
    let heading = '';
    const found: {src: string; alt: string; width: number; shown: number; heading: string}[] = [];
    for (const e of Array.from(main.querySelectorAll('h2, .phones img'))) {
      if (e instanceof HTMLImageElement) {
        found.push({src: e.currentSrc, alt: e.alt, width: e.naturalWidth, shown: e.getBoundingClientRect().width, heading});
      } else heading = (e.textContent ?? '').replace(/​/g, '').trim();
    }
    return found;
  });
}

// The build adds a hash to the file's name: sign-in-1a2b….gif.
const is = (file: string) => {
  const [name, ext] = file.split('.');
  return new RegExp(`/${name}-[0-9a-f]+\\.${ext}$`);
};

test('the app page shows the screen each step talks about', async ({page}) => {
  const shown = await pictures(page, `${base}/installer-app`);
  for (const [heading, files] of appPictures) {
    const here = shown.filter((p) => p.heading === heading);
    for (const file of files) expect(here.some((p) => is(file).test(p.src)), `${file} under "${heading}"`).toBe(true);
  }
});

for (const [path, files] of [
  [`${base}/sensor-gateway-install-sop`, sopPictures],
  [`${base}/sensor-install-guide`, guidePictures],
  ['/docs/category/hardware-setup', overviewPictures],
] as const) {
  test(`${path} shows the app`, async ({page}) => {
    const shown = await pictures(page, path);
    for (const file of files) expect(shown.some((p) => is(file).test(p.src)), file).toBe(true);
  });
}

for (const path of [`${base}/installer-app`, `${base}/sensor-gateway-install-sop`]) {
  test(`every picture on ${path} says in words what it shows, and fits a phone`, async ({page}) => {
    await page.setViewportSize({width: 375, height: 800});
    const shown = await pictures(page, path);
    expect(shown.length).toBeGreaterThan(0);
    for (const p of shown) {
      expect(p.alt.length, `words for ${p.src}`).toBeGreaterThan(20);
      // Only as the server name the gateways need.
      expect(p.alt.replaceAll('iot.xube.io', '')).not.toMatch(/xube/i);
      expect(p.shown).toBeLessThanOrEqual(343);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  });
}

test('no picture on the app page is heavy to load on site', async ({page}) => {
  for (const p of await pictures(page, `${base}/installer-app`)) {
    const size = (await (await page.request.get(p.src)).body()).length;
    expect(size, p.src).toBeLessThan(1_500_000);
  }
});
