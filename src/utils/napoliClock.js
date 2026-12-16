export function getTiranaStatus(date = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Tirane',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const getPart = (type) => parts.find((p) => p.type === type)?.value || '';

  const weekday = getPart('weekday'); // Mon, Tue, Wed, Thu, Fri, Sat, Sun
  const hourStr = getPart('hour');
  const minuteStr = getPart('minute');
  const hour = Number.parseInt(hourStr, 10);
  const minute = Number.parseInt(minuteStr, 10);
  const totalMinutes = hour * 60 + minute;

  let isOpen = false;
  if (weekday === 'Tue' || weekday === 'Wed' || weekday === 'Thu') {
    isOpen = totalMinutes >= 18 * 60 && totalMinutes < 23 * 60;
  } else if (weekday === 'Fri' || weekday === 'Sat' || weekday === 'Sun') {
    isOpen = totalMinutes >= 12 * 60 && totalMinutes < 24 * 60;
  }

  return {
    time: `${hourStr}:${minuteStr}`,
    isOpen,
    statusLabel: isOpen ? 'OPEN' : 'CLOSED',
  };
}
