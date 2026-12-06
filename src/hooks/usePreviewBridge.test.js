// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import { CMS_ORIGIN, handlePreviewMessage } from "./usePreviewBridge";

const db = { projects: [] };

describe("handlePreviewMessage", () => {
  it("memproses isi dari alamat CMS", () => {
    const onData = vi.fn();
    const ok = handlePreviewMessage({ origin: CMS_ORIGIN, data: { type: "cms:data", db } }, { onData, onFocus: vi.fn() });
    expect(ok).toBe(true);
    expect(onData).toHaveBeenCalledWith(db);
  });

  it("mengabaikan pesan dari situs lain", () => {
    const onData = vi.fn();
    const ok = handlePreviewMessage({ origin: "http://evil.test", data: { type: "cms:data", db } }, { onData, onFocus: vi.fn() });
    expect(ok).toBe(false);
    expect(onData).not.toHaveBeenCalled();
  });

  it("meneruskan permintaan fokus", () => {
    const onFocus = vi.fn();
    handlePreviewMessage({ origin: CMS_ORIGIN, data: { type: "cms:focus", focus: { section: "projects", id: "p3" } } }, { onData: vi.fn(), onFocus });
    expect(onFocus).toHaveBeenCalledWith({ section: "projects", id: "p3" });
  });

  it("alamat CMS bawaan memakai port 4321", () => {
    expect(CMS_ORIGIN).toBe("http://localhost:4321");
  });
});
