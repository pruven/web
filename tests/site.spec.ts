import { test, expect } from '@playwright/test';

for (const width of [1440, 1024, 820, 768, 390]) {
  test(`both pages fit and load local assets at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: width < 640 ? 844 : 900 });
    const errors: string[] = [];
    const failedAssets: string[] = [];
    const external: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('response', (response) => {
      if (response.status() >= 400) failedAssets.push(response.url());
    });
    page.on('request', (request) => {
      if (
        !request
          .url()
          .startsWith(process.env.TEST_URL || 'http://localhost:4321') &&
        !request.url().startsWith('data:')
      )
        external.push(request.url());
    });
    for (const route of ['/', '/contact']) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      const requiredSections =
        route === '/'
          ? ['top', 'work', 'services', 'studio', 'process', 'contact']
          : ['contact'];
      for (const id of requiredSections) {
        const section = page.locator(`#${id}`);
        await expect(section).toBeVisible();
        await expect(section.getByRole('heading').first()).toBeVisible();
        const bounds = await section.boundingBox();
        expect(bounds?.height).toBeGreaterThan(100);
      }
      if (route === '/') {
        const hero = page.locator('#top');
        await expect(
          hero.getByRole('heading', { level: 1 }),
        ).toHaveAccessibleName('We make software.');
        const action = hero.getByRole('link', { name: 'Start a project' });
        await expect(action).toBeInViewport();
        const bounds = await action.boundingBox();
        expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(
          page.viewportSize()!.height,
        );
        await expect(hero.locator('.dh-wave-art')).toBeVisible();
      }
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      for (const element of await page
        .locator('main > section, .contact-page > section')
        .all()) {
        await element.scrollIntoViewIfNeeded();
        const bounds = await element.boundingBox();
        expect(bounds?.width).toBeGreaterThan(0);
      }
      await page.evaluate(() =>
        window.scrollTo({ top: 0, behavior: 'instant' }),
      );
      await page.screenshot({
        path: `test-results/redesign/${route === '/' ? 'home' : 'contact'}-${width}.png`,
        fullPage: true,
      });
    }
    expect(errors).toEqual([]);
    expect(failedAssets).toEqual([]);
    expect(external).toEqual([]);
  });
}

test('products retain their real destinations and installation commands', async ({
  page,
}) => {
  await page.goto('/');
  for (const id of ['studio', 'services', 'work', 'process', 'contact'])
    await expect(page.locator(`#${id}`)).toBeAttached();
  await expect(
    page.getByRole('link', { name: 'View Zeke', exact: true }),
  ).toHaveAttribute('href', 'https://zeke.pruven.top/');
  await expect(
    page.getByRole('link', { name: 'Open rtboard', exact: true }),
  ).toHaveAttribute('href', 'https://rtboard.pruven.top/');
  await expect(
    page.getByRole('link', { name: 'Source on GitHub', exact: true }),
  ).toHaveAttribute('href', 'https://github.com/pruven/rtboard');
  await expect(page.locator('#work pre')).toContainText(
    'bun --bun zeke install',
  );
});

test('mobile menu traps focus, closes with Escape and follows section links', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.locator('.menu-toggle');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.locator('#mobile-menu a').last().focus();
  await page.keyboard.press('Tab');
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page
    .getByRole('navigation', { name: 'Mobile', exact: true })
    .getByRole('link', { name: 'Services' })
    .click();
  await expect(page.locator('#mobile-menu')).toBeHidden();
  await expect(page).toHaveURL(/#services$/);
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
  await toggle.click();
  await page.setViewportSize({ width: 700, height: 900 });
  await expect(page.locator('#mobile-menu')).toBeHidden();
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
});

test('contact offers both booking options', async ({ page }) => {
  await page.goto('/contact');
  const contact = page.locator('#contact');
  await expect(contact.getByRole('heading', { level: 1 })).toHaveAccessibleName(
    'Tell us what you’re building.',
  );
  await expect(
    contact.getByRole('link', { name: 'Start a project' }),
  ).toHaveAttribute('href', 'https://cal.com/lossstheaven/15min');
  await expect(
    contact.getByRole('link', { name: /Say hello/ }),
  ).toHaveAttribute('href', 'https://cal.com/lossstheaven/hello');
});

test('product content and booking destinations work without JavaScript', async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(process.env.TEST_URL || 'http://localhost:4321');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('#work pre')).toContainText(
    'bun add --dev @pruven/zeke',
  );
  await expect(page.locator('[data-count="2"]')).toHaveText('2');
  await expect(page.locator('.header-cta')).toHaveAttribute(
    'href',
    'https://cal.com/lossstheaven/15min',
  );
  await context.close();
});

test('installation commands copy and announce clipboard failure', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text: string) => {
          (window as Window & { copied?: string }).copied = text;
        },
      },
      configurable: true,
    });
  });
  await page.goto('/');
  const copy = page.getByRole('button', {
    name: 'Copy Zeke installation commands',
  });
  await copy.click();
  await expect(page.locator('[data-copy-status]')).toContainText(
    'commands copied',
  );
  await expect(page.locator('[data-copy-status]')).toBeInViewport();
  expect(
    (await page.locator('[data-copy-status]').boundingBox())!.height,
  ).toBeGreaterThan(14);
  expect(
    await page.evaluate(() => (window as Window & { copied?: string }).copied),
  ).toBe('bun add --dev @pruven/zeke\nbun --bun zeke install');
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async () => {
          throw new Error('Unavailable');
        },
      },
    });
  });
  await copy.click();
  await expect(page.locator('[data-copy-status]')).toContainText(
    'Select the commands',
  );
  await expect(page.locator('[data-copy-status]')).toBeInViewport();
  expect(
    (await page.locator('[data-copy-status]').boundingBox())!.height,
  ).toBeGreaterThan(14);
});

test('reduced motion keeps the entire page visible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const visuals = page.locator('[data-visual-motion]');
  await expect(visuals).not.toHaveCount(0);
  for (const visual of await visuals.all()) {
    await expect(visual).toHaveAttribute('data-motion-state', 'still');
    await expect(visual.locator('[data-visual-pause]')).toBeHidden();
  }
  for (const heading of await page.locator('h1,h2,h3').all()) {
    await heading.scrollIntoViewIfNeeded();
    await expect(heading).toBeVisible();
    await expect(heading).toHaveCSS('opacity', '1');
  }
  expect(
    await page.evaluate(
      () =>
        document
          .getAnimations()
          .filter((animation) => animation.playState === 'running').length,
    ),
  ).toBe(0);
});

for (const width of [1440, 390]) {
  test(`dithered wave can pause and respects reduced motion at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const wave = page.locator('#hero-wave');
    const control = wave.getByRole('button');
    await expect(wave).toHaveAttribute('data-motion-state', 'playing');
    await control.click();
    await expect(control).toHaveAttribute('aria-pressed', 'true');
    await expect(wave.locator('.dh-wave-tide').first()).toHaveCSS(
      'animation-play-state',
      'paused',
    );
    await control.click();
    await expect(wave).toHaveAttribute('data-motion-state', 'playing');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(control).toBeHidden();
    await expect(wave.locator('.dh-wave-tide').first()).toHaveCSS(
      'animation-name',
      'none',
    );
  });
}

test('wave colors inherit the decoration accent instead of the hero accent', async ({
  page,
}) => {
  await page.goto('/');
  const wave = page.locator('#hero-wave');
  const middleStop = wave.locator('.dh-wave-mid');
  await expect(middleStop).toHaveCSS('stop-color', 'rgb(52, 93, 245)');
  await wave.evaluate((element) =>
    element.style.setProperty('--dh-accent', '#12735f'),
  );
  await expect(middleStop).toHaveCSS('stop-color', 'rgb(18, 115, 95)');
});
