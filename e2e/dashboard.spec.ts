import { expect, test } from '@playwright/test';

test.describe('PulseMarket Dashboard', () => {
  test('opens the English dashboard', async ({ page }) => {
    await page.goto('/en');

    await expect(page).toHaveURL(/\/en\/?$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('opens the Ukrainian dashboard', async ({ page }) => {
    await page.goto('/uk');

    await expect(page).toHaveURL(/\/uk\/?$/);

    await expect(page.locator('html')).toHaveAttribute('lang', 'uk');
  });

  test('displays all main dashboard sections', async ({ page }) => {
    await page.goto('/en');

    await expect(page).toHaveURL(/\/en\/?$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    const watchlist = page.getByTestId('watchlist');
    const marketChart = page.getByTestId('market-chart');
    const liveStats = page.getByTestId('live-stats');
    const recentTrades = page.getByTestId('recent-trades');
    const pauseButton = page.getByRole('button', {
      name: 'Pause Stream',
    });
    const reconnectButton = page.getByRole('button', {
      name: 'Reconnect',
    });

    await expect(watchlist).toBeVisible();

    await expect(marketChart).toBeVisible();

    await expect(liveStats).toBeVisible();

    await expect(recentTrades).toBeVisible();

    await expect(pauseButton).toBeVisible();

    await expect(reconnectButton).toBeVisible();
  });

  test('displays initial market data', async ({ page }) => {
    await page.goto('/en');

    await expect(page).toHaveURL(/\/en\/?$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    const watchlist = page.getByTestId('watchlist');
    const watchlistItems = watchlist.getByRole('listitem');

    const pairs = [
      'BTC/USDT',
      'ETH/USDT',
      'BNB/USDT',
      'SOL/USDT',
      'ADA/USDT',
      'DOGE/USDT',
    ];

    const recentTrades = page.getByTestId('recent-trades');

    const recentTradesTable = recentTrades.getByRole('table');

    const recentTradesTableHeadings = ['Time', 'Price', 'Quantity', 'Side'];

    const firstTableDataRow = recentTradesTable
      .locator('tbody')
      .getByRole('row')
      .first();

    const currentPriceCard = page
      .getByTestId('live-stats')
      .getByRole('listitem')
      .filter({ hasText: 'Current Price' });

    const usdtPrice = currentPriceCard.getByText('USDT', { exact: true });
    const priceValue = currentPriceCard.getByText(/^\d[\d,]*(?:\.\d+)?$/);

    await expect(watchlistItems).toHaveCount(6);

    for (const pair of pairs) {
      const currentPair = watchlist.getByRole('heading', {
        name: pair,
        exact: true,
      });

      await expect(currentPair).toBeVisible();
    }

    await expect(recentTradesTable.getByRole('columnheader')).toHaveText(
      recentTradesTableHeadings,
    );

    await expect(firstTableDataRow).toBeVisible();

    await expect(usdtPrice).toBeVisible();
    await expect(priceValue).toBeVisible();
  });
});
