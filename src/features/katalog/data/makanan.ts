/**
 * Data statis katalog makanan.
 * Gambar memakai URL publik (Unsplash) supaya tidak perlu file aset lokal.
 */

export type KategoriMakanan = 'Makanan Utama' | 'Minuman' | 'Snack';

export type Makanan = {
  id: string;
  nama: string;
  kategori: KategoriMakanan;
  harga: number;
  deskripsi: string;
  gambar: string;
  /** Rating 1-5 untuk tampilan bintang di kartu */
  rating: number;
  /** Estimasi waktu penyajian dalam menit */
  waktuSiap: number;
  /** Label singkat, mis. "Paling Laris" */
  label?: string;
};

export const KATEGORI: KategoriMakanan[] = ['Makanan Utama', 'Minuman', 'Snack'];

export const DAFTAR_MAKANAN: Makanan[] = [
  {
    id: 'm01',
    nama: 'Nasi Goreng Kampung',
    kategori: 'Makanan Utama',
    harga: 28000,
    deskripsi:
      'Nasi goreng dengan bumbu kampung, telur mata sapi, ayam suwir, dan kerupuk. Dimasak dengan api besar sehingga aromanya khas.',
    gambar:
      'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=70',
    rating: 4.8,
    waktuSiap: 15,
    label: 'Paling Laris',
  },
  {
    id: 'm02',
    nama: 'Mie Ayam Bakso',
    kategori: 'Makanan Utama',
    harga: 25000,
    deskripsi:
      'Mie kuning kenyal dengan topping ayam kecap, bakso sapi, sawi hijau, dan kuah kaldu yang gurih.',
    gambar:
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=70',
    rating: 4.7,
    waktuSiap: 12,
  },
  {
    id: 'm03',
    nama: 'Sate Ayam Madura',
    kategori: 'Makanan Utama',
    harga: 32000,
    deskripsi:
      'Sepuluh tusuk sate ayam bakar arang dengan bumbu kacang kental, kecap manis, dan irisan bawang merah.',
    gambar:
      'https://images.unsplash.com/photo-1529563021893-cc83c992d75d?auto=format&fit=crop&w=800&q=70',
    rating: 4.9,
    waktuSiap: 20,
    label: 'Favorit',
  },
  {
    id: 'm04',
    nama: 'Rendang Daging Sapi',
    kategori: 'Makanan Utama',
    harga: 45000,
    deskripsi:
      'Daging sapi yang dimasak perlahan dengan santan dan rempah pilihan selama berjam-jam hingga empuk dan berwarna gelap.',
    gambar:
      'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=70',
    rating: 4.9,
    waktuSiap: 10,
    label: 'Chef Choice',
  },
  {
    id: 'm05',
    nama: 'Gado-Gado Jakarta',
    kategori: 'Makanan Utama',
    harga: 22000,
    deskripsi:
      'Sayuran segar rebus dengan tahu, tempe, telur, dan siraman saus kacang yang creamy serta kerupuk.',
    gambar:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=70',
    rating: 4.6,
    waktuSiap: 10,
  },
  {
    id: 'm06',
    nama: 'Soto Betawi',
    kategori: 'Makanan Utama',
    harga: 30000,
    deskripsi:
      'Soto dengan kuah santan susu, potongan daging sapi, kentang, tomat, dan emping. Disajikan dengan nasi.',
    gambar:
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=70',
    rating: 4.7,
    waktuSiap: 15,
  },
  {
    id: 'm07',
    nama: 'Es Teh Manis Jumbo',
    kategori: 'Minuman',
    harga: 8000,
    deskripsi:
      'Teh tubruk dengan es batu dan gula batu. Gelas jumbo, cocok menemani makanan berat.',
    gambar:
      'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=70',
    rating: 4.6,
    waktuSiap: 3,
    label: 'Paling Laris',
  },
  {
    id: 'm08',
    nama: 'Es Jeruk Peras',
    kategori: 'Minuman',
    harga: 12000,
    deskripsi:
      'Jeruk peras segar tanpa pemanis buatan, ditambah sedikit gula cair dan es batu.',
    gambar:
      'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=70',
    rating: 4.5,
    waktuSiap: 5,
  },
  {
    id: 'm09',
    nama: 'Kopi Susu Gula Aren',
    kategori: 'Minuman',
    harga: 22000,
    deskripsi:
      'Espresso dengan susu segar dan gula aren cair. Manisnya pas, aroma kopinya kuat.',
    gambar:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=70',
    rating: 4.8,
    waktuSiap: 7,
    label: 'Baru',
  },
  {
    id: 'm10',
    nama: 'Jus Alpukat',
    kategori: 'Minuman',
    harga: 18000,
    deskripsi:
      'Alpukat mentega diblender dengan susu dan sedikit gula, disajikan dengan topping cokelat.',
    gambar:
      'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=70',
    rating: 4.7,
    waktuSiap: 6,
  },
  {
    id: 'm11',
    nama: 'Pisang Goreng Keju',
    kategori: 'Snack',
    harga: 15000,
    deskripsi:
      'Pisang kepok goreng dengan balutan tepung renyah, ditaburi keju cheddar dan susu kental manis.',
    gambar:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=70',
    rating: 4.8,
    waktuSiap: 8,
  },
  {
    id: 'm12',
    nama: 'Tahu Gejrot',
    kategori: 'Snack',
    harga: 10000,
    deskripsi:
      'Tahu pong goreng disiram kuah gula merah, asam, kecap, dan cabai rawit. Pedas manis menyegarkan.',
    gambar:
      'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=800&q=70',
    rating: 4.5,
    waktuSiap: 6,
    label: 'Pedas',
  },
  {
    id: 'm13',
    nama: 'Keripik Singkong Balado',
    kategori: 'Snack',
    harga: 12000,
    deskripsi:
      'Keripik singkong iris tipis dengan bumbu balado padang yang pedas dan sedikit manis.',
    gambar:
      'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=800&q=70',
    rating: 4.4,
    waktuSiap: 2,
  },
  {
    id: 'm14',
    nama: 'Martabak Manis Mini',
    kategori: 'Snack',
    harga: 20000,
    deskripsi:
      'Empat potong martabak manis mini dengan isian kacang, cokelat, dan susu. Dimasak saat dipesan.',
    gambar:
      'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=70',
    rating: 4.9,
    waktuSiap: 12,
    label: 'Favorit',
  },
];

/** Makanan yang tampil di halaman Beranda sebagai rekomendasi. */
export const REKOMENDASI_IDS = ['m03', 'm01', 'm09', 'm11', 'm04', 'm02'];

export function getSemuaMakanan(): Makanan[] {
  return DAFTAR_MAKANAN;
}

export function getMakananById(id: string | undefined): Makanan | undefined {
  if (!id) return undefined;
  return DAFTAR_MAKANAN.find((item) => item.id === id);
}

export function getRekomendasi(): Makanan[] {
  return REKOMENDASI_IDS.map((id) => getMakananById(id)).filter(
    (item): item is Makanan => item !== undefined,
  );
}

export function getMakananByKategori(kategori: KategoriMakanan): Makanan[] {
  return DAFTAR_MAKANAN.filter((item) => item.kategori === kategori);
}
