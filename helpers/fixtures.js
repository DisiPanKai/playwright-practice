import { test as base, expect } from '@playwright/test';

const test = base.extend({
  page: async ({ page }, use) => {

    // Blocking popular ad networds
    await page.route(
      /doubleclick\.net|googlesyndication\.com|googleadservices\.com|adservice\.google\.com|taboola\.com|outbrain\.com/i,
      route => route.abort()
    );

    // Closing new tabs that opened like pop-up
    page.on('popup', popup => {
      popup.close().catch(() => {});
    });

    await use(page);
  },
});

export default { test, expect };
