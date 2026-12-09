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

// Pages are prerendered at build time, so a relative label ("yesterday")
// would freeze at whatever was true on deploy day. Always show the date.
export function freshnessLabel(isoDate: string) {
  return `Updated ${formatPlaybookDate(isoDate)}`;
}
