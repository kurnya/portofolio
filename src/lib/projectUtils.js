const LIVE_STATUSES = ["Online", "Aktif"];
const RELEASE_STATUSES = ["Release Tersedia", "Open Source"];

export function statusClass(status, tone) {
  if (tone) return { live: "live", rel: "rel" }[tone] ?? "";
  if (LIVE_STATUSES.includes(status)) return "live";
  if (RELEASE_STATUSES.includes(status)) return "rel";
  return "";
}

export function isPrivate(project) {
  return (project.links ?? []).length === 0;
}
