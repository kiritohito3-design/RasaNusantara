import type { KategoriMakanan, Makanan } from '../data/makanan';

/** Kategori aktif pada halaman katalog. `'Semua'` berarti tanpa filter kategori. */
export type FilterKategori = 'Semua' | KategoriMakanan;

/** Pilihan urutan daftar makanan. */
export type UrutanKatalog = 'default' | 'termurah' | 'termahal' | 'rating';

/**
 * Menyaring makanan berdasarkan kata kunci (nama / deskripsi) dan kategori.
 * Pencarian tidak membedakan huruf besar-kecil dan toleran spasi di awal/akhir.
 */
export function filterMakanan(
  daftar: Makanan[],
  kataKunci: string,
  kategori: FilterKategori = 'Semua',
): Makanan[] {
  const kunci = kataKunci.trim().toLowerCase();

  return daftar.filter((makanan) => {
    const cocokKategori = kategori === 'Semua' || makanan.kategori === kategori;
    const cocokKunci =
      kunci.length === 0 ||
      makanan.nama.toLowerCase().includes(kunci) ||
      makanan.deskripsi.toLowerCase().includes(kunci);

    return cocokKategori && cocokKunci;
  });
}

/** Mengurutkan salinan daftar makanan sesuai pilihan pengguna. */
export function urutkanMakanan(daftar: Makanan[], urutan: UrutanKatalog): Makanan[] {
  const hasil = [...daftar];

  switch (urutan) {
    case 'termurah':
      return hasil.sort((a, b) => a.harga - b.harga);
    case 'termahal':
      return hasil.sort((a, b) => b.harga - a.harga);
    case 'rating':
      return hasil.sort((a, b) => b.rating - a.rating);
    default:
      return hasil;
  }
}

/** Jumlah hasil pencarian untuk ditampilkan pada teks ringkasan. */
export function ringkasanHasil(jumlah: number, kataKunci: string): string {
  const kunci = kataKunci.trim();
  if (kunci.length === 0) return `${jumlah} menu tersedia`;
  return `${jumlah} hasil untuk "${kunci}"`;
}
