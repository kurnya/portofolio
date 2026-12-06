import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { statusClass } from "../lib/projectUtils";
import Rich from "./Rich";
import { mobileMenuLinks } from "./SiteHeader";

describe("Rich", () => {
  it("teks di antara bintang menjadi <em>", () => {
    expect(renderToStaticMarkup(<Rich text="Project *pilihan.*" />)).toBe("Project <em>pilihan.</em>");
  });
  it("teks tanpa bintang tetap", () => {
    expect(renderToStaticMarkup(<Rich text="Punya ide project?" />)).toBe("Punya ide project?");
  });
});

describe("statusClass", () => {
  it("memakai warna dari data", () => {
    expect(statusClass("Apa saja", "live")).toBe("live");
    expect(statusClass("Apa saja", "rel")).toBe("rel");
    expect(statusClass("Online", "netral")).toBe("");
  });
});

describe("menu HP", () => {
  it("tidak menggandakan Kontak bila sudah ada di menu", () => {
    const links = mobileMenuLinks([{ href: "#about", label: "Tentang" }, { href: "#contact", label: "Kontak" }]);
    expect(links.filter((l) => l.href === "#contact")).toHaveLength(1);
  });
  it("menambahkan Kontak bila belum ada", () => {
    expect(mobileMenuLinks([{ href: "#about", label: "Tentang" }]).at(-1)).toEqual({ href: "#contact", label: "Kontak" });
  });
});
