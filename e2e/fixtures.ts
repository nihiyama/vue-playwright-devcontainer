import { test as base, chromium } from '@playwright/test'

export const test = base.extend({
  browser: async ({}, use) => {
    // Browserless(Chrome) に CDP で接続
    const browser = await chromium.connectOverCDP('ws://localhost:3000?token=changeme') // CDPはChromium系のみ
    await use(browser)
    await browser.close()
  },
})

export { expect } from '@playwright/test'
