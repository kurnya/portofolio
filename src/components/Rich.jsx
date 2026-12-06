// Teks di antara *bintang* ditampilkan miring berwarna, seperti pada judul bagian.
export default function Rich({ text = "" }) {
  return text
    .split(/(\*[^*]+\*)/)
    .map((part, i) => (part.length > 2 && part.startsWith("*") && part.endsWith("*") ? <em key={i}>{part.slice(1, -1)}</em> : part));
}
