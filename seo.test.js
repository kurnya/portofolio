import { describe, expect, it } from "vitest";
import { applySeo } from "./seo.js";

const html = `<title>%PAGE_TITLE%</title><meta name="description" content="%META_DESCRIPTION%" /><meta property="og:title" content="%OG_TITLE%" /><meta property="og:description" content="%OG_DESCRIPTION%" /><meta property="og:image" content="%OG_IMAGE%" />`;

describe("applySeo", () => {
  it("mengisi judul dan meta dari site.json", () => {
    const out = applySeo(html, { pageTitle: "Portofolio | Dimas", metaDescription: "Desk", ogTitle: "OG", ogDescription: "OGD", ogImage: "images/a.jpg" });
    expect(out).toContain("<title>Portofolio | Dimas</title>");
    expect(out).toContain('content="Desk"');
    expect(out).toContain('property="og:image" content="/images/a.jpg"');
    expect(out).not.toContain("%");
  });

  it("meloloskan karakter HTML", () => {
    const out = applySeo(html, { pageTitle: 'A & "B" <C>', metaDescription: "", ogTitle: "", ogDescription: "", ogImage: "" });
    expect(out).toContain("<title>A &amp; &quot;B&quot; &lt;C&gt;</title>");
  });

  it("judul OG kosong memakai judul halaman", () => {
    const out = applySeo(html, { pageTitle: "Judul", metaDescription: "", ogTitle: "", ogDescription: "", ogImage: "" });
    expect(out).toContain('property="og:title" content="Judul"');
  });
});
