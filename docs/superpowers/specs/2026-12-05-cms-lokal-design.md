# Rancangan: CMS Lokal Portofolio

Status: **draf, menunggu persetujuan**. Belum ada kode website yang diubah.

## 1. Tujuan
Semua konten portofolio bisa diatur lewat form di laptop, tanpa mengedit kode, tanpa biaya tambahan.

**Bukan tujuan:** akses dari HP, multi-user, login, database server.

## 2. Pendekatan
| Opsi | Untung | Rugi |
|---|---|---|
| Pages CMS / Sveltia | Tidak perlu membuat sendiri | Online, perlu login/token |
| Supabase + admin sendiri | Perubahan bisa langsung tampil | Paling rumit, paket gratis bisa di-pause |
| **CMS lokal buatan sendiri (dipilih)** | Gratis, tanpa login dan hosting | Hanya dari laptop |

## 3. Isi situs saat ini
| Konten | Jumlah | Lokasi sekarang |
|---|---|---|
| Proyek | 12 (3 unggulan, 16 screenshot) | data.js |
| Kategori | 4 | Projects.jsx |
| Warna status | 5 status | projectUtils.js + data.js |
| Profil dan pekerjaan | 1 | data.js |
| Chip hero | 4 | data.js |
| Tentang | 3 | data.js |
| Kelompok keahlian | 4 | data.js |
| Pendidikan | 4 | data.js |
| Sertifikat | 7 | data.js |
| Tautan kontak | 2 | data.js |
| Menu navigasi | 5 | data.js |
| Judul section, teks tombol | beberapa | tertulis di komponen |
| SEO dan Open Graph | 1 | index.html |

## 4. Master data
Disimpan di `content/*.json`. Urutan item = urutan tampil. `*` = wajib.

| File | Field |
|---|---|
| projects.json | id*, title*, category* (ke categories), status* (ke statuses), eyebrow*, highlight* (maks 120), description*, impact, note, tags[], links[]{label*, href*}, gallery[] (path gambar), featured, published |
| categories.json | id*, slug* (unik), label* |
| statuses.json | id*, label* (unik), tone* (live, rel, netral) |
| profile.json | name*, headline*, summary*, highlightWord, badge, email*, photo*, role*, division, company*, companyShort, divisionLogo, companyLogo, workActive, gradDate, gpa |
| chips.json | id*, label*, icon* (code, lock, spark, star), tone* (lime, violet, solid) |
| about.json | id*, title*, text* |
| skills.json | id*, name*, tools[] |
| education.json | id*, program*, years*, title, school, status, note |
| certificates.json | id*, title*, issuer*, year*, desc, image* |
| contacts.json | id*, label*, href*, icon* (github, whatsapp, mail) |
| nav.json | id*, label*, href* |
| site.json | brand*, tld, url*, pageTitle*, metaDescription, ogTitle, ogDescription, ogImage |
| texts.json | judul 5 section, ctaPrimary, ctaSecondary |

Teknologi (tags) tidak dibuat sebagai master terpisah; saran pengisian diambil dari tag yang sudah dipakai.

## 5. Aturan
- Kategori atau status yang masih dipakai proyek tidak bisa dihapus.
- Proyek unggulan tampil besar hanya jika punya minimal 1 screenshot.
- `published = false` berarti draf dan tidak tampil di situs.
- Gambar diunggah ke `public/images/<jenis>/`, diperkecil (lebar maks 1600 px) dan diubah ke WebP.
- URL tautan harus diawali `https://`, `mailto:`, atau `#`.
- Menyimpan hanya menulis file lokal. Online setelah commit, push, dan `npm run deploy`.

## 6. Perubahan pada website
- `data.js` diganti pemuatan `content/*.json`.
- `shotMap`, `secondaryAction`, `tertiaryAction`, `clinicShots`, `fintrackShots`, `rahsaShots` dihapus; galeri melekat di proyek.
- `FILTERS` dan daftar status dibaca dari master.
- Field yang tidak dipakai (`cover`, `variant`) dibuang.
- `index.html` mengambil SEO dari site.json saat build.

## 7. Temuan yang perlu diputuskan
1. Menu mobile menampilkan "Kontak" dua kali: `navLinks` sudah berisi Kontak, `SiteHeader.jsx` menambahkannya lagi.
2. Gambar sertifikat total sekitar 14 MB; sebaiknya dikompres.
3. Proyek Sistem Mutasi Sparepart menautkan editor Apps Script di situs publik.
4. Pendidikan SMP dan SD menaruh nama sekolah di field `program`.

## 8. Diserahkan ke pembuat
Struktur folder `cms/`, pustaka server Node, dan detail tampilan mengikuti prototipe.
