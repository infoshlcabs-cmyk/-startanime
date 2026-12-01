export function compactHours(min: number | null): string {
  if (min == null || !Number.isFinite(min) || min <= 0) return "0";
  const hours = min / 60;
  if (hours >= 10) return `${Math.round(hours)}H`;
  const rounded = Math.round(hours * 10) / 10;
  return `${rounded}H`;
}

export function formatRuntime(min: number | null): string | null {
  if (min == null || !Number.isFinite(min) || min <= 0) return null;
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return h === 1 ? "1 hour" : `${h} hours`;
  return `${h} h ${m} min`;
}

export function formatStatus(status: string | null): string {
  switch (status) {
    case "FINISHED":
      return "Finished";
    case "RELEASING":
      return "Airing";
    case "NOT_YET_RELEASED":
      return "Not yet released";
    case "HIATUS":
      return "On hiatus";
    case "CANCELLED":
      return "Cancelled";
    default:
      return "Status unlisted";
  }
}

export function formatFormat(format: string | null): string {
  switch (format) {
    case "TV":
      return "TV";
    case "TV_SHORT":
      return "TV short";
    case "MOVIE":
      return "Movie";
    case "OVA":
      return "OVA";
    case "ONA":
      return "ONA";
    case "SPECIAL":
      return "Special";
    default:
      return format || "Entry";
  }
}

export function formatDate(iso: string | null): string | null {
  if (!iso) return null;
  const [y, m, d] = iso.split("-").map(Number);
  if (!y) return null;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  if (!m) return String(y);
  if (!d) return `${months[m - 1]} ${y}`;
  return `${d} ${months[m - 1]} ${y}`;
}

export function updatedLabel(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];
  return `${d} ${months[(m || 1) - 1]} ${y}`;
}
