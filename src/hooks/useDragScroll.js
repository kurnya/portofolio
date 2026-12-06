import { useEffect } from "react";
import { nextIndex } from "../lib/loop";

// Baris yang bisa digeser (kartu proyek di HP) juga bisa diseret dengan mouse. Sentuhan tetap native.
export function useDragScroll(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let start = null;
    let moved = false;

    const down = (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0 || el.scrollWidth <= el.clientWidth) return;
      start = { x: e.clientX, left: el.scrollLeft };
      moved = false;
    };
    const move = (e) => {
      if (!start) return;
      const dx = e.clientX - start.x;
      if (!moved && Math.abs(dx) < 5) return;
      if (!moved) {
        moved = true;
        el.classList.add("dragging");
      }
      el.scrollLeft = start.left - dx;
    };
    const up = (e) => {
      if (!start) return;
      const { x, left } = start;
      start = null;
      if (!moved) return;
      el.classList.remove("dragging");
      const first = el.children[0];
      const lefts = [...el.children].map((c) => c.offsetLeft - first.offsetLeft);
      el.scrollTo({ left: lefts[nextIndex(lefts, left, e.clientX - x)], behavior: "smooth" });
    };
    // Klik setelah menyeret tidak dianggap klik tombol di kartu.
    const click = (e) => {
      if (!moved) return;
      e.stopPropagation();
      e.preventDefault();
      moved = false;
    };

    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    el.addEventListener("click", click, true);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      el.removeEventListener("click", click, true);
    };
  }, [ref]);
}
