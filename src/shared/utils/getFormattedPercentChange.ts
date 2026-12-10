const formatter = new Intl.NumberFormat('en-US', {
  style: 'percent',
  signDisplay: 'exceptZero',
  maximumFractionDigits: 2,
});

export const getFormattedPercentChange = (change: number) =>
  formatter.format(change / 100);
