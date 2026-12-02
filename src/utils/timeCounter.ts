// Live relationship duration counter in Asia/Kolkata timezone.

export interface DurationBreakdown {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
  kolkataNowFormatted: string;
}

function getKolkataParts(date: Date) {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const map: Record<string, number> = {};
  for (const p of parts) {
    if (p.type !== "literal") {
      map[p.type] = Number(p.value);
    }
  }

  return {
    year: map.year,
    month: map.month, // 1..12
    day: map.day,
    hour: map.hour === 24 ? 0 : map.hour,
    minute: map.minute,
    second: map.second,
  };
}

function daysInMonth(year: number, month1Based: number): number {
  return new Date(Date.UTC(year, month1Based, 0)).getUTCDate();
}

export function calculateRelationshipDuration(
  startIsoDate = "2018-01-25",
  now: Date = new Date()
): DurationBreakdown {
  const [sy, sm, sd] = startIsoDate.split("-").map(Number);
  const current = getKolkataParts(now);

  let years = current.year - sy;
  let months = current.month - sm;
  let days = current.day - sd;
  const hours = current.hour;
  const minutes = current.minute;
  const seconds = current.second;

  if (days < 0) {
    months -= 1;
    const prevMonth = current.month === 1 ? 12 : current.month - 1;
    const prevMonthYear = current.month === 1 ? current.year - 1 : current.year;
    days += daysInMonth(prevMonthYear, prevMonth);
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  // Exact total days elapsed in Asia/Kolkata
  const startUtcMs = Date.UTC(sy, sm - 1, sd, 0, 0, 0);
  const currentKolkataUtcMs = Date.UTC(
    current.year,
    current.month - 1,
    current.day,
    current.hour,
    current.minute,
    current.second
  );
  const totalDays = Math.max(0, Math.floor((currentKolkataUtcMs - startUtcMs) / 86400000));

  const kolkataNowFormatted = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(now);

  return {
    years: Math.max(0, years),
    months: Math.max(0, months),
    days: Math.max(0, days),
    hours,
    minutes,
    seconds,
    totalDays,
    kolkataNowFormatted,
  };
}
