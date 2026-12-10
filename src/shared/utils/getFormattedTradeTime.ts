const formatter = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  fractionalSecondDigits: 3,
  hourCycle: 'h23',
  timeZone: 'Europe/Kyiv',
});

export const getFormattedTradeTime = (timestamp: number) =>
  formatter.format(timestamp);
