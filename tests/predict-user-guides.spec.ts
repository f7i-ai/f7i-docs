import {expect, test, type Page} from '@playwright/test';

// The Predict user guides: what a person reads after training to use the
// app day to day. The app is agent-first (a left menu, a message box on every
// page, machines opening in a panel with charts and ready-made questions), so
// each guide leads with what the person wants to do and what to ask.

const base = '/docs/predict/user-guides';

const clean = (s: string) => s.replace(/​/g, '').trim();

// Slug, page title, and the question headings a reader scans for.
const guides: {slug: string; title: string; headings: string[]}[] = [
  {
    slug: 'quick-start',
    title: 'Quick start: your first 15 minutes with Predict',
    headings: [
      'How do I sign in?',
      'How do I check my machines?',
      'How do I open a machine?',
      'How do I read the charts?',
      'How do I ask the agent?',
      'What do I do when an alert arrives?',
      'What if a gateway goes offline?',
      'Where do I get help?',
    ],
  },
  {
    slug: 'resolving-issues',
    title: 'Check Status and respond to alerts',
    headings: [
      'What does the Status page show?',
      'What do the status words mean?',
      'How will I know about an alert?',
      'What do I do when an alert arrives?',
      'How do I close an alert?',
      'How do I report a failure the sensors missed?',
    ],
  },
  {
    slug: 'find-assets',
    title: 'Find a machine',
    headings: [
      'What is the fastest way to find a machine?',
      'How do I browse every machine and sensor?',
      'What do I see when I open a machine?',
    ],
  },
  {
    slug: 'analyse-data',
    title: 'Read the charts',
    headings: [
      'What do the two charts show?',
      'What should I look for?',
      'How do I change the dates?',
      'Can the agent read the chart for me?',
    ],
  },
  {
    slug: 'factory-chat',
    title: 'Ask the agent',
    headings: [
      'Where do I ask?',
      'What can I ask?',
      'What are the ready-made questions on a sensor?',
      'Can I talk instead of type?',
      'Can I attach a file?',
      'Where are my past conversations?',
    ],
  },
  {
    slug: 'history',
    title: 'Notes and date ranges',
    headings: [
      'Why add a note to a chart?',
      'How do I add a note?',
      'How do I look back in time?',
    ],
  },
  {
    slug: 'dashboard',
    title: 'Dashboard',
    headings: [
      'What is the Dashboard for?',
      'What do the tiles show?',
      'Can I change what is on it?',
    ],
  },
  {
    slug: 'user-management',
    title: 'Manage users',
    headings: [
      'Where do I manage users?',
      'How do I add a user?',
      'What do the roles mean?',
      'What are pending invitations?',
      'How do I remove a user?',
    ],
  },
  {
    slug: 'congratulations',
    title: 'Where to next and how to get help',
    headings: ['What should I do each day?', 'Where do I go next?', 'How do I get help?'],
  },
];

const article = (page: Page) => page.locator('main article .markdown');

for (const guide of guides) {
  test(`${guide.slug}: loads with its question headings`, async ({page}) => {
    const response = await page.goto(`${base}/${guide.slug}`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', {level: 1})).toHaveText(guide.title);
    const headings = (await article(page).locator('h2').allInnerTexts()).map(clean);
    for (const heading of guide.headings) {
      expect(headings, `heading "${heading}" on ${guide.slug}`).toContain(heading);
    }
  });

  test(`${guide.slug}: customer-safe wording and no broken pictures`, async ({page}) => {
    await page.goto(`${base}/${guide.slug}`);
    const text = await article(page).innerText();
    expect(text, 'no em or en dashes').not.toMatch(/[–—]/);
    expect(text).not.toMatch(/xube/i);
    // Wording from the old app that no longer matches anything on screen.
    for (const old of [
      'Factory AI Chat',
      'Ask Factory AI',
      'Resolve Issue',
      'Report Issue',
      'Drive Status',
      'Bearing Status',
      'left hand nav',
      'top right',
      'Congratulations',
      'tim@f7i.ai',
    ]) {
      expect(text, `old wording "${old}"`).not.toContain(old);
    }
    const broken = await article(page)
      .locator('img')
      .evaluateAll((imgs) =>
        imgs.filter((img) => !(img as HTMLImageElement).complete || (img as HTMLImageElement).naturalWidth === 0).length,
      );
    expect(broken, 'broken images').toBe(0);
  });
}

test('User Guides start with the quick start and end with where to get help', async ({page}) => {
  await page.goto(`${base}/quick-start`);
  const order = await page
    .locator(`nav.menu a.menu__link[href^="${base}/"]`)
    .evaluateAll((links) => links.map((a) => (a.getAttribute('href') ?? '').split('/').pop()));
  expect(order[0]).toBe('quick-start');
  expect(order[order.length - 1]).toBe('congratulations');
  expect(order.indexOf('user-management'), 'user-management is listed').toBeGreaterThanOrEqual(0);
  expect(order.indexOf('user-management')).toBeLessThan(order.indexOf('congratulations'));
  expect([...order].sort()).toEqual(guides.map((g) => g.slug).sort());
});

test('the guides name the menu labels people see in the app', async ({page}) => {
  await page.goto(`${base}/quick-start`);
  const quickStart = await article(page).innerText();
  for (const label of ['Status', 'Assets', 'Dashboard']) {
    expect(quickStart, `menu label ${label}`).toContain(label);
  }
  await page.goto(`${base}/resolving-issues`);
  await expect(article(page)).toContainText('Status');
  await page.goto(`${base}/find-assets`);
  await expect(article(page)).toContainText('Assets');
  await page.goto(`${base}/dashboard`);
  await expect(article(page)).toContainText('Dashboard');
});

test('the status words match the app', async ({page}) => {
  await page.goto(`${base}/resolving-issues`);
  const text = await article(page).innerText();
  for (const word of ['Healthy', 'Warning', 'Alarm', 'Offline', 'Initialising']) {
    expect(text, `status word ${word}`).toContain(word);
  }
});

test('Report failure lists the real fields and choices', async ({page}) => {
  await page.goto(`${base}/resolving-issues`);
  const text = await article(page).innerText();
  for (const field of [
    'Report failure',
    'Report undetected failure',
    'Sensors',
    'Failure mode',
    'Failure cause',
    'Action taken',
    'Comments',
    'Submit report',
    // A sample of the choices in each list.
    'Imbalance',
    'Misalignment',
    'Rotating Looseness',
    'Keep monitoring (undetermined)',
    'Change over',
    'Wear',
    'Lubricate',
    'No action (keep monitoring)',
  ]) {
    expect(text, `"${field}"`).toContain(field);
  }
});

test('the safety advice is to watch first and isolate only near moving parts', async ({page}) => {
  for (const slug of ['quick-start', 'resolving-issues']) {
    await page.goto(`${base}/${slug}`);
    const text = await article(page).innerText();
    expect(text).toMatch(/while it is running/i);
    expect(text).toMatch(/isolat/i);
    expect(text).toMatch(/wireless/i);
  }
});

test('help points to the shared support address', async ({page}) => {
  for (const slug of ['quick-start', 'congratulations', 'factory-chat']) {
    await page.goto(`${base}/${slug}`);
    await expect(article(page).locator('a[href="mailto:support@f7i.ai"]').first()).toBeVisible();
  }
});

test('the Sign In link in the top bar explains which address to use', async ({page}) => {
  await page.goto(`${base}/quick-start`);
  const signIn = page.locator('nav.navbar a', {hasText: 'Sign In'}).first();
  await expect(signIn).toHaveAttribute('href', '/docs/intro#quick-login');
});
