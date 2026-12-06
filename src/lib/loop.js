// Jarak melingkar: item terakhir bersebelahan dengan item pertama.
export function loopDist(i, active, total) {
  if (total < 3) return i - active;
  let d = (((i - active) % total) + total) % total;
  if (d > total / 2) d -= total;
  return d;
}

// Kartu tujuan setelah baris diseret: satu kartu sesuai arah bila seretan > 50 px, selain itu kembali.
export function nextIndex(lefts, fromLeft, dx) {
  const cur = lefts.reduce((best, l, i) => (Math.abs(l - fromLeft) < Math.abs(lefts[best] - fromLeft) ? i : best), 0);
  if (Math.abs(dx) <= 50) return cur;
  return Math.min(lefts.length - 1, Math.max(0, cur + (dx < 0 ? 1 : -1)));
}
