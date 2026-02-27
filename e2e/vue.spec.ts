import { test, expect } from '@playwright/test'

test('visits the app root and shows the game mode menu', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toHaveText('Tic Tac Toe')
  await expect(page.getByText('Choose how you want to play')).toBeVisible()
  await expect(page.getByRole('menuitem', { name: /single player/i })).toBeVisible()
  await expect(page.getByRole('menuitem', { name: /two player/i })).toBeVisible()
})

test('selecting two player shows the game board', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('menuitem', { name: /two player/i }).click()
  await expect(page.getByText("Player X's turn")).toBeVisible()
  await expect(page.getByRole('grid', { name: 'Tic tac toe board' })).toBeVisible()
})
