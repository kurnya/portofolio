import { useEffect } from "react";

/**
 * Baris kartu tanpa ujung. Anak baris berisi tiga set kartu yang sama: salinan, asli, salinan.
 * Setelah berhenti menggeser di salah satu salinan, posisi dipindah ke set asli tanpa animasi.
 */
export function useLoopScroll(ref, enabled, count, resetKey) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return undefined;

    const scrollable = () => el.scrollWidth > el.clientWidth;
    const setWidth = () => {
      const kids = el.children;
      return kids.length >= count * 3 ? kids[count].offsetLeft - kids[0].offsetLeft : 0;
    };
    const center = () => {
      const w = setWidth();
      if (scrollable() && w) el.scrollLeft = w;
    };
    const jump = () => {
      if (!scrollable() || el.classList.contains("dragging")) return;
      const w = setWidth();
      if (!w) return;
      let left = el.scrollLeft;
      if (left < w - 5) left += w;
      else if (left >= w * 2 - 5) left -= w;
      else return;
      el.style.scrollSnapType = "none";
      el.style.scrollBehavior = "auto";
      el.scrollLeft = left;
      requestAnimationFrame(() => {
        el.style.scrollSnapType = "";
        el.style.scrollBehavior = "";
      });
    };

    let t = 0;
    const onScroll = () => {
      clearTimeout(t);
      t = setTimeout(jump, 140);
    };
    center();
    const ro = new ResizeObserver(center);
    ro.observe(el);
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(t);
      ro.disconnect();
      el.removeEventListener("scroll", onScroll);
    };
  }, [ref, enabled, count, resetKey]);
}
