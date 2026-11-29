
const { test: base, expect } = require('@playwright/test');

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

module.exports = { test, expect };
