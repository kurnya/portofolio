// Mengubah isi content/*.json (bentuk CMS) menjadi data yang dipakai komponen website.
const BASE = import.meta.env.BASE_URL;

export const asset = (path) => (!path || /^(data:|https?:|blob:)/.test(path) ? path : `${BASE}${path.replace(/^\//, "")}`);

export function fromCms(db) {
  const tone = Object.fromEntries((db.statuses ?? []).map((s) => [s.label, s.tone]));
  const jobs = db.jobs ?? [];
  const job = jobs.find((j) => j.current) ?? jobs[0] ?? {};
  const p = db.profile;

  return {
    site: { brand: db.site.brand, tld: db.site.tld, url: db.site.url },
    navLinks: db.nav.map(({ href, label }) => ({ href, label })),
    profile: {
      name: p.name,
      headline: p.headline,
      summary: p.summary,
      highlightWord: p.highlightWord ?? "",
      image: asset(p.photo),
      badge: p.badge,
      email: p.email,
      graduation: { date: p.gradDate, gpa: p.gpa },
      chips: db.chips ?? [],
      work: {
        role: job.role ?? "",
        division: job.division ?? "",
        company: job.company ?? "",
        companyShort: job.companyShort ?? "",
        divisionLogo: asset(job.divisionLogo),
        companyLogo: asset(job.companyLogo),
        active: Boolean(job.current),
      },
    },
    aboutItems: db.about ?? [],
    educationItems: db.education ?? [],
    skills: db.skills ?? [],
    categories: db.categories ?? [],
    projects: (db.projects ?? [])
      .filter((x) => x.published !== false)
      .map((x) => ({ ...x, gallery: (x.gallery ?? []).map(asset), statusTone: tone[x.status] ?? "netral" })),
    certificates: (db.certificates ?? []).map((c) => ({ ...c, src: asset(c.image) })),
    contactLinks: db.contacts ?? [],
    texts: db.texts ?? {},
  };
}
