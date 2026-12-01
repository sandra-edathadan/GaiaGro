import type { Report } from "./data";

const DAY = 86_400_000;

export const isOpen = (report: Report) => report.status !== "Resolved" && report.status !== "Rejected";

export function resolutionRate(reports: Report[]) {
  return reports.length === 0 ? 0 : reports.filter((r) => r.status === "Resolved").length / reports.length;
}

export function averageResolutionDays(reports: Report[]) {
  const durations = reports.filter((r) => r.status === "Resolved" && r.resolvedAt).map((r) => (r.resolvedAt! - r.createdAt) / DAY);
  return durations.length ? durations.reduce((sum, days) => sum + days, 0) / durations.length : 0;
}

export function averageResponseHours(reports: Report[]) {
  const durations = reports.map((report) => {
    const response = report.timeline.find((entry) => entry.status !== "Submitted");
    return response ? (response.at - report.createdAt) / 3_600_000 : null;
  }).filter((hours): hours is number => hours !== null);
  return durations.length ? durations.reduce((sum, hours) => sum + hours, 0) / durations.length : 0;
}

export function reportCsv(reports: Report[]) {
  const escape = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`;
  const rows = [
    ["Reference", "Title", "Category", "Area", "Status", "Latitude", "Longitude", "Upvotes", "Created", "Resolved"],
    ...reports.map((r) => [r.id, r.title, r.category, r.area, r.status, r.lat, r.lng, r.upvotes, new Date(r.createdAt).toISOString(), r.resolvedAt ? new Date(r.resolvedAt).toISOString() : ""]),
  ];
  return rows.map((row) => row.map(escape).join(",")).join("\n");
}
