# Rasa Nusantara — Aplikasi Katalog & Pemesanan Makanan

Tugas Praktikum Pemrograman Visual (PTM 7, soal no. 4).

Aplikasi React Native + Expo Router untuk melihat daftar makanan, mencari makanan,
melihat detail, dan melakukan **simulasi** pemesanan makanan.

---

## Cara Menjalankan

```bash
npm install
npx expo start          # lalu tekan w (web) / a (android) / i (ios)
```

Verifikasi statis:

```bash
npx tsc --noEmit        # typecheck — bersih
npx expo lint           # linting — bersih
```

---

## Struktur Rute (Expo Router / File-Based Routing)

```
src/app/
├── _layout.tsx              → ROOT Stack (pembungkus semua rute + KeranjangProvider)
├── (tabs)/
│   ├── _layout.tsx          → BOTTOM TAB navigator (4 menu utama)
│   ├── index.tsx            → "/"          Halaman Beranda
│   ├── katalog.tsx          → "/katalog"   Halaman Katalog Makanan
│   ├── keranjang.tsx        → "/keranjang" Halaman Keranjang
│   └── profil.tsx           → "/profil"    Halaman Profil
├── detail/
│   └── [id].tsx             → "/detail/:id"      Detail Makanan (dynamic route)
├── checkout.tsx             → "/checkout"        Simulasi Checkout
└── konfirmasi.tsx           → "/konfirmasi"      Pesanan Berhasil
```

### Bagaimana struktur file menentukan rute?

| File | Rute yang dihasilkan |
|---|---|
| `app/index.tsx` | `/` |
| `app/katalog.tsx` | `/katalog` |
| `app/detail/[id].tsx` | `/detail/m03` (parameter `id = "m03"`) |
| `app/(tabs)/_layout.tsx` | tidak menghasilkan rute — hanya layout navigator |
| `app/(tabs)/` (tanda kurung) | **route group**: nama folder tidak masuk URL |

Karena `(tabs)` adalah route group, `src/app/(tabs)/index.tsx` tetap menjadi rute `/`,
bukan `/tabs`. Inilah yang membuat Beranda menjadi halaman utama aplikasi.

---

## Penerapan Ketentuan Expo Router

### 1. File-Based Routing ✅
- Semua halaman berada di `src/app/`, satu file per halaman.
- `index.tsx` sebagai halaman utama pada rute `/` dan `(tabs)/`.

### 2. Stack Navigation ✅
`src/app/_layout.tsx` mendefinisikan Stack root:

| Layar | Konfigurasi |
|---|---|
| `(tabs)` | `headerShown: false` (tab punya header sendiri) |
| `detail/[id]` | title **"Detail Makanan"** |
| `checkout` | title **"Konfirmasi Pesanan"** |
| `konfirmasi` | title **"Pesanan Berhasil"**, tanpa tombol back |

Alur Stack yang diterapkan:
- Katalog → Detail makanan
- Detail makanan → Checkout
- Checkout → Konfirmasi pesanan

### 3. Tab Navigation ✅
`src/app/(tabs)/_layout.tsx` memakai `Tabs` dari `expo-router/js-tabs`
(Bottom Tab Navigator) dengan 4 menu: **Beranda, Katalog, Keranjang, Profil**.
Tab Keranjang menampilkan **badge jumlah item**.

> Catatan SDK 58: `Tabs` diimpor dari `expo-router/js-tabs`.
> Nesting Stack di dalam Tab tidak didukung pada versi ini, sehingga
> tab diletakkan **di dalam** Stack (Stack > Tab). Hasilnya halaman detail/checkout
> tampil penuh menutupi tab bar — perilaku nested navigation yang diharapkan.

### 4. Nested Navigation ✅
```
Stack (root)
└── (tabs)  ── Tab: Beranda | Katalog | Keranjang | Profil
    ├── detail/[id]
    ├── checkout
    └── konfirmasi
```

### 5. Navigasi dan Parameter ✅

**Navigasi dengan `router.push`** (`src/features/katalog/ui/kartu-makanan.tsx`):

```tsx
router.push({ pathname: '/detail/[id]', params: { id: makanan.id } });
```

**Mengambil parameter** (`src/app/detail/[id].tsx`):

```tsx
const { id } = useLocalSearchParams<{ id: string }>();
const makanan = getMakananById(id);
```

**Navigasi mundur** dengan `router.back()`:

```tsx
router.push('/checkout');     // dari keranjang
<Router.back() />             // tombol back header
```

`router.replace()` dipakai pada halaman konfirmasi agar halaman checkout tidak
tersisa di riwayat (mencegah pengguna back ke pesanan yang sudah dibayar).

---

## Ketentuan Fitur Aplikasi

### 1. Halaman Beranda — `src/app/(tabs)/index.tsx` ✅

| Ketentuan | Implementasi |
|---|---|
| Nama aplikasi + info singkat | "Rasa Nusantara" + tagline |
| Minimal 5 rekomendasi | `REKOMENDASI_IDS` berisi **6 makanan**, ditampilkan grid 2 kolom |
| Kategori makanan | Kartu **Makanan Utama / Minuman / Snack** (menuju katalog terfilter) |
| Nama, harga, gambar | `KartuMakanan` menampilkan foto, nama, rating, kategori, dan harga |
| Pilih makanan → detail | Seluruh kartu dapat ditekan → `/detail/[id]` |

Bonus: kartu ringkasan keranjang dan kartu "Sorotan hari ini".

### 2. Halaman Katalog — `src/app/(tabs)/katalog.tsx` ✅

| Ketentuan | Implementasi |
|---|---|
| Minimal 10 makanan | **14 makanan** di `DAFTAR_MAKANAN` |
| Nama, kategori, harga, deskripsi, gambar | Semua ditampilkan di kartu varian `baris` |
| Menggunakan **FlatList** | `FlatList` dengan `ItemSeparatorComponent` |
| Cari berdasarkan nama | `TextInput` → `filterMakanan()` (nama + deskripsi, case-insensitive) |
| Pilih → detail | Tekan kartu → `/detail/[id]` |

Bonus: filter kategori, pengurutan (termurah/termahal/rating), empty state, dan
parameter `kategori` yang bisa dikirim dari Beranda.

### 3. Halaman Detail — `src/app/detail/[id].tsx` ✅

| Ketentuan | Implementasi |
|---|---|
| Info detail makanan | Layout hero + sheet konten |
| Gambar, nama, kategori, harga, deskripsi | Semua ditampilkan, plus rating & waktu siap |
| Tombol tambah ke keranjang | `TombolUtama` + stepper jumlah bila sudah ada di keranjang |
| Menerima parameter | `useLocalSearchParams<{ id: string }>()` dari katalog/beranda |

Bonus: menu serupa, kartu info (ID, harga satuan, jumlah di keranjang),
serta state "Makanan tidak ditemukan" bila ID tidak valid.

### 4. Halaman Keranjang — `src/app/(tabs)/keranjang.tsx` ✅

| Ketentuan | Implementasi |
|---|---|
| Daftar makanan yang ditambahkan | `FlatList` dari `items` |
| Nama, harga, jumlah, subtotal | Ditampilkan per baris (`subtotalItem`) |
| Tambah/kurangi jumlah | Tombol +/− (`ubahJumlah`, minimum 1) |
| Total seluruh pesanan | Subtotal + biaya layanan 5% → **Total** |
| Hapus makanan | Tombol trash per item + tombol "Kosongkan" |

### 5. Halaman Profil — `src/app/(tabs)/profil.tsx` ✅

| Ketentuan | Implementasi |
|---|---|
| Informasi profil | Kartu avatar (PN), nama, email, bio |
| Nama, email, info singkat | Semua ditampilkan + statistik keranjang/pesanan/favorit |
| Menu pengaturan / info aplikasi | Notifikasi (Switch), Riwayat pesanan, Menu favorit, Alamat, Bantuan, Tentang aplikasi |

Bonus: kartu info aplikasi menampilkan versi & Expo SDK secara dinamis dari
`expo-constants`.

### 6. Simulasi Checkout — `src/app/checkout.tsx` + `src/app/konfirmasi.tsx` ✅

| Ketentuan | Implementasi |
|---|---|
| Ringkasan pesanan | Daftar item (jumlah × harga = subtotal), tipe pesanan, pembayaran, waktu |
| Total harga pesanan | Subtotal + 5% layanan = Total Bayar |
| Tombol checkout | Tombol utama `Checkout • Rp…` |
| Pesan/halaman konfirmasi | `/konfirmasi` menampilkan ✓, **nomor pesanan**, dan tombol lanjutan |

Saat checkout ditekan: keranjang dikosongkan, nomor pesanan dibuat
(`RN-XXXXXX`), lalu `router.replace('/konfirmasi?nomor=...')`.

---

## Arsitektur: Logika Dipisah dari Tampilan

```
src/
├── app/                        → RUTE saja (file tipis, menyusun UI + hook)
├── components/                 → komponen bersama (ikon, tombol, harga, lencana)
├── theme/tokens.ts             → warna, radius, spacing, tipografi, shadow
└── features/
    ├── katalog/
    │   ├── data/makanan.ts              → data statis + selector
    │   ├── logic/filter-makanan.ts      → pencarian, filter, pengurutan (PURE)
    │   ├── logic/format.ts              → formatRupiah (PURE)
    │   └── ui/kartu-makanan.tsx         → kartu makanan (view-only)
    └── keranjang/
        ├── logic/keranjang.ts           → subtotal, total, tambah/kurang/hapus (PURE)
        └── hooks/use-keranjang.tsx      → Context + Provider state keranjang
```

Fungsi di `logic/` tidak mengimpor React sama sekali — mudah diuji dan dipakai ulang.
Komponen di `ui/` hanya menerima props dan tidak menyimpan state bisnis.

### State keranjang

`KeranjangProvider` diletakkan di root `_layout.tsx` sehingga semua halaman
(tab maupun stack) berbagi state yang sama. State disimpan di memori
(hilang saat aplikasi ditutup) — sesuai sifat simulasi.

```tsx
const { items, jumlahItem, subtotal, tambah, kurangi, hapus, kosongkan } = useKeranjang();
```

---

## Data Makanan

14 makanan di `src/features/katalog/data/makanan.ts`:

| Kategori | Jumlah | Contoh |
|---|---|---|
| Makanan Utama | 6 | Nasi Goreng Kampung, Sate Ayam Madura, Rendang Daging Sapi |
| Minuman | 4 | Kopi Susu Gula Aren, Es Teh Manis Jumbo, Jus Alpukat |
| Snack | 4 | Pisang Goreng Keju, Tahu Gejrot, Martabak Manis Mini |

Gambar menggunakan URL publik Unsplash agar tidak perlu file aset lokal.

---

## Screenshot Halaman

| Halaman | File |
|---|---|
| Beranda | `docs/screenshots/01-beranda.png` |
| Katalog | `docs/screenshots/02-katalog.png` |
| Detail Makanan | `docs/screenshots/03-detail.png` |
| Keranjang | `docs/screenshots/04-keranjang.png` |
| Checkout | `docs/screenshots/05-checkout.png` |
| Konfirmasi Pesanan | `docs/screenshots/06-konfirmasi.png` |
| Profil | `docs/screenshots/07-profil.png` |

---

## Alur Pengujian yang Sudah Diverifikasi

1. Beranda menampilkan 6 rekomendasi + 3 kategori + nama/harga/gambar ✅
2. Cari "ko" di Katalog → **2 hasil** (Kopi Susu, Kerupuk) ✅
3. Tekan kartu → `/detail/m09`, parameter `id` terbaca benar ✅
4. Tambah 2× ke keranjang → badge tab = **2** ✅
5. Keranjang: Rp56.000 + 5% (Rp2.800) = **Rp58.800** ✅
6. Checkout → ringkasan + total Rp58.800 ✅
7. Tekan Checkout → `/konfirmasi` dengan nomor pesanan `RN-XXXXXX` ✅
8. `router.back()` dari detail kembali ke Katalog ✅

---

## Catatan Teknis

- **Expo SDK 58**, React Native 0.88, React 19.
- `Tabs` diimpor dari `expo-router/js-tabs` (bukan `from 'expo-router'` — sudah deprecated).
- Ikon memakai `expo-symbols` dengan peta `{ ios, android, web }`; di web ikon
  Material Symbols di-render lewat font yang di-load otomatis.
- `npx expo lint` pertama kali akan memasang ESLint + menulis `eslint.config.js`
  secara otomatis.
- Template bawaan (`app-tabs`, `hint-row`, `web-badge`, dll.) sudah dihapus karena
  tidak lagi dipakai setelah UI diganti.
