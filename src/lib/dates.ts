const chicagoFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago",
  month: "short",
  day: "numeric",
  year: "numeric",
});

export function formatPlaybookDate(isoDate: string) {
  const date = new Date(`${isoDate}T12:00:00Z`);
  return `${chicagoFormatter.format(date)} CT`;
}

export function daysSince(isoDate: string) {
  const then = new Date(`${isoDate}T12:00:00Z`).getTime();
  const now = Date.now();
  return Math.max(0, Math.floor((now - then) / (1000 * 60 * 60 * 24)));
}

export function freshnessLabel(isoDate: string) {
  const days = daysSince(isoDate);
  if (days === 0) return "Updated today";
  if (days === 1) return "Updated yesterday";
  if (days < 7) return `Updated ${days} days ago`;
  return `Updated ${formatPlaybookDate(isoDate)}`;
}
