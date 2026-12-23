import { test, expect } from '@playwright/test'

test.describe('Frontend', () => {
  test('shows a homepage, also before one is created', async ({ page }) => {
    const response = await page.goto('/')

    expect(response?.status()).toBe(200)
    await expect(page).toHaveTitle(/DD.Starter/)
    await expect(page.locator('h1').first()).toBeVisible()
  })

  test('answers 404 for an unknown address, in a folder too', async ({ page }) => {
    for (const path of ['/no-such-page', '/no-such-folder/no-such-page', '/posts/no-such-post']) {
      const response = await page.goto(path)
      expect(response?.status(), path).toBe(404)
    }
  })

  test('asks for sign-in at the admin panel', async ({ page }) => {
    await page.goto('/admin')
    await expect(page.locator('input[type="email"]').first()).toBeVisible()
  })
})
