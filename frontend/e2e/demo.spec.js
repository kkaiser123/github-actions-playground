import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('shows the title', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'GitHub Actions Playground' })).toBeVisible()
})

test('shows the greeting from the backend', async ({ page }) => {
  await expect(page.getByTestId('message')).toHaveText('Hello from the Java backend!')
})

test('counts button clicks', async ({ page }) => {
  const button = page.getByRole('button')
  await button.click()
  await button.click()
  await expect(button).toHaveText('Clicked 3 times')
})
