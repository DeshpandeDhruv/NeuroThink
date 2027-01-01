import { expect, test, type Page } from '@playwright/test'

const clickSquare = (page: Page, square: string) => page.locator(`#game-board-square-${square}`).click()

async function signUpAndOpenGame(page: Page, timeLabel: string) {
  await page.goto('/')
  await page.getByLabel('Email').fill('player@example.com')
  await page.getByLabel('Password').fill('knight-to-f3')
  await page.getByRole('button', { name: 'Sign up and play' }).click()
  await page.getByText(timeLabel, { exact: true }).click()
  await page.getByRole('button', { name: 'Start game' }).click()
  await expect(page.getByTestId('game-board')).toBeVisible()
}

test('keeps signed-out visitors away from the game', async ({ page }) => {
  await page.goto('/game?time=5-0&color=white')
  await expect(page).toHaveURL('/')
})

test('plays moves by click and drag, then resigns and rematches', async ({ page }, testInfo) => {
  await page.goto('/')
  await page.screenshot({ path: testInfo.outputPath('home.png'), fullPage: true })
  await signUpAndOpenGame(page, '5 min')
  const gameBoard = page.getByTestId('game-board')

  await clickSquare(page, 'e2')
  await page.screenshot({ path: testInfo.outputPath('selected.png') })
  await clickSquare(page, 'e4')
  await expect(page.getByText(/^Bot played/)).toBeAttached()

  await page.locator('#game-board-square-g1').dragTo(page.locator('#game-board-square-f3'), { steps: 8 })
  await expect(gameBoard).toHaveAttribute('data-position', /5N\d?/)
  await expect(page.getByText(/^Bot played/)).toBeAttached()
  await page.screenshot({ path: testInfo.outputPath('game.png') })

  const moveHistory = page.getByRole('region', { name: 'Moves played' })
  await expect(moveHistory.getByText('e4', { exact: true })).toBeVisible()
  await expect(moveHistory.getByText('Nf3', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Hide' }).click()
  await expect(moveHistory).toBeHidden()
  await page.getByRole('button', { name: 'Show' }).click()
  await expect(moveHistory).toBeVisible()

  await page.getByRole('button', { name: 'Offer draw' }).click()
  await expect(page.getByText(/declined the draw/)).toBeVisible()
  await page.getByRole('button', { name: 'Resign' }).click()
  await page.getByRole('button', { name: 'Yes, resign' }).click()
  await expect(page.getByRole('heading', { name: 'Bot won' })).toBeVisible()
  await page.screenshot({ path: testInfo.outputPath('result.png') })

  await page.getByRole('button', { name: 'Rematch' }).click()
  await expect(page.getByText(/^Bot played/)).toBeAttached()
  await expect(gameBoard).toHaveAttribute('data-position', / b /)
})

test('fits the lobby and game without sideways scrolling', async ({ page }, testInfo) => {
  await signUpAndOpenGame(page, '3 + 2')
  const hasSidewaysScroll = () => page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
  expect(await hasSidewaysScroll()).toBe(false)
  await page.goto('/play')
  expect(await hasSidewaysScroll()).toBe(false)
  await page.screenshot({ path: testInfo.outputPath('lobby.png'), fullPage: true })
})

test('logs out and back in from the header', async ({ page }) => {
  await signUpAndOpenGame(page, '5 min')
  await page.getByRole('button', { name: 'Log out' }).click()
  await page.getByRole('banner').getByRole('link', { name: 'Log in' }).click()
  await expect(page.getByLabel('Email')).toBeFocused()
  await page.getByLabel('Email').fill('player@example.com')
  await page.getByLabel('Password').fill('knight-to-f3')
  await page.getByRole('button', { name: 'Log in and play' }).click()
  await expect(page).toHaveURL('/play')
})
