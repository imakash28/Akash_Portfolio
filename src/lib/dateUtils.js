// Shared date helpers for the Experience section — computed live so "1 yr 4 mos"-style
// durations for ongoing roles never go stale (no need to hand-edit them every month).

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// 'YYYY-MM-DD' or 'YYYY-MM' -> 'Jun 2025'
function formatMonthYear(dateStr) {
  const [year, month] = dateStr.split('-').map(Number);
  return `${MONTH_NAMES[month - 1]} ${year}`;
}

// Human date range, e.g. "Jun 2025 - Present" or "May 2023 - Nov 2024"
export function formatPeriod(startDate, endDate) {
  const start = formatMonthYear(startDate);
  const end = endDate ? formatMonthYear(endDate) : 'Present'; // null endDate = ongoing role
  return `${start} - ${end}`;
}

// Human duration, e.g. "1 yr 4 mos" or "7 mos" — computed from real dates, not hardcoded
export function formatDuration(startDate, endDate) {
  const [sy, sm] = startDate.split('-').map(Number);
  const end = endDate ? endDate.split('-').map(Number) : null;
  const [ey, em] = end || [new Date().getFullYear(), new Date().getMonth() + 1]; // "Present" -> today

  let totalMonths = (ey - sy) * 12 + (em - sm) + 1; // +1 so a same-month start/end counts as 1 mo, not 0
  if (totalMonths < 1) totalMonths = 1;

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts = [];
  if (years > 0) parts.push(`${years} yr${years > 1 ? 's' : ''}`);
  if (months > 0) parts.push(`${months} mo${months > 1 ? 's' : ''}`);
  return parts.join(' ') || '1 mo';
}
