import { useEffect, useRef } from "react";

// Jembatan pratinjau CMS. Hanya aktif saat `npm run dev` dan website dibuka di dalam iframe CMS;
// di build produksi seluruh isinya terbuang, jadi website online tidak bisa disisipi isi.
export const CMS_ORIGIN = import.meta.env.VITE_CMS_ORIGIN || "http://localhost:4321";

export function handlePreviewMessage(event, { onData, onFocus }) {
  if (event.origin !== CMS_ORIGIN) return false;
  const msg = event.data;
  if (msg?.type === "cms:data" && msg.db) onData(msg.db);
  else if (msg?.type === "cms:focus" && msg.focus) onFocus(msg.focus);
  else return false;
  return true;
}

export function usePreviewBridge(handlers) {
  const ref = useRef(handlers);
  ref.current = handlers;

  useEffect(() => {
    if (!import.meta.env.DEV || window.parent === window) return undefined;
    document.documentElement.classList.add("cms-preview");
    const onMessage = (event) => handlePreviewMessage(event, ref.current);
    window.addEventListener("message", onMessage);
    window.parent.postMessage({ type: "cms:ready" }, CMS_ORIGIN);
    return () => window.removeEventListener("message", onMessage);
  }, []);
}
