import { expect, test } from './fixtures.js'

// See here how to get started:
// https://playwright.dev/docs/intro
test('visits the app root url', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toHaveText('You did it!')
})

test('Verify clicking button displays true', async ({ page }) => {
  // Navigate to the page
  await page.goto('/')

  // Click the button with text "click me"
  await page.click('text=click me')

  // Verify that "true" is displayed on the page
  await expect(page.locator('text=true')).toBeVisible()
})
