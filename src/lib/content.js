// Isi website dibaca dari content/*.json saat build (tetap statis di produksi).
const files = import.meta.glob("../../content/*.json", { eager: true, import: "default" });

export function loadContent() {
  const db = {};
  for (const [file, data] of Object.entries(files)) {
    db[file.split("/").pop().replace(/\.json$/, "")] = data;
  }
  return db;
}
