import { describe, expect, it } from "vitest";
import { fromCms } from "./cmsAdapter";
import { loadContent } from "./content";

const db = loadContent();

describe("fromCms", () => {
  it("membuang proyek draf", () => {
    const draft = { ...db, projects: db.projects.map((p, i) => (i === 0 ? { ...p, published: false } : p)) };
    const out = fromCms(draft);
    expect(out.projects).toHaveLength(db.projects.length - 1);
    expect(out.projects.some((p) => p.id === db.projects[0].id)).toBe(false);
  });

  it("mengisi statusTone dari statuses", () => {
    const out = fromCms(db);
    expect(out.projects.find((p) => p.status === "Online").statusTone).toBe("live");
    expect(out.projects.find((p) => p.status === "Server Lokal").statusTone).toBe("netral");
  });

  it("pekerjaan saat ini mengisi profile.work", () => {
    const jobs = [
      { ...db.jobs[0], id: "old", role: "Lama", current: false },
      { ...db.jobs[0], id: "now", role: "Baru", current: true },
    ];
    const out = fromCms({ ...db, jobs });
    expect(out.profile.work.role).toBe("Baru");
    expect(out.profile.work.active).toBe(true);
  });

  it("tanpa pekerjaan saat ini, kartu memakai yang pertama dan tidak aktif", () => {
    const out = fromCms({ ...db, jobs: [{ ...db.jobs[0], current: false }] });
    expect(out.profile.work.role).toBe(db.jobs[0].role);
    expect(out.profile.work.active).toBe(false);
  });

  it("path gambar diberi BASE_URL, data URI dan http tetap", () => {
    const projects = [{ ...db.projects[0], gallery: ["images/x.png", "data:image/webp;base64,AA", "https://a.b/c.png"] }];
    const out = fromCms({ ...db, projects });
    expect(out.projects[0].gallery).toEqual(["/images/x.png", "data:image/webp;base64,AA", "https://a.b/c.png"]);
    expect(out.profile.image).toBe("/images/profile/Profil-saya.jpg");
    expect(out.certificates[0].src).toBe("/" + db.certificates[0].image);
  });

  it("loadContent membaca 14 file content", () => {
    expect(Object.keys(db).sort()).toHaveLength(14);
    expect(db.projects).toHaveLength(12);
  });
});
